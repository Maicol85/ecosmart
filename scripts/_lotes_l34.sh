#!/bin/bash
# LA SUITE COMPLETA del lote 34, en lotes, EN SERIE.
#
# ══ LOTE 34 - TAREA 6 — ESTE CORREDOR CIERRA L31-e ═══════════════════════════════════════════
# El del lote 31 (`_lotes_l31.sh`) conserva el defecto que colgo DOS corridas de esa tanda: un
# `node` quieto mas de dos horas, con CERO Chrome vivos, en estado `S` y NO detenido, y el tope
# de 900 s NO lo corto. Lo que lo deja pasar son cinco cosas, y las cinco se arreglan aca:
#
#   1. UN SOLO TOPE. 900 s por lote alcanza para un lote lento, pero no mira si el lote esta
#      AVANZANDO. Aca hay DOS: 900 s de pared y 300 s sin que el log crezca un byte. El segundo
#      es el que caza al proceso quieto, que es el sintoma real.
#   2. `kill -9 $PID` MATA AL PADRE Y DEJA EL ARBOL. El `node` lanza Chrome, que lanza sus
#      ayudantes: matar al padre deja nietos escuchando y el `wait` puede quedarse esperando.
#      Aca se mata de abajo hacia arriba -los hijos por su PPID, recursivo, y despues el padre-.
#   3. NADIE VERIFICA QUE EL KILL ATERRIZO. Aca se comprueba con `kill -0` despues del TERM y
#      despues del KILL, y si el proceso sigue vivo se DICE en el log en vez de seguir como si
#      nada.
#   4. `pkill -f "Google Chrome for Testing"` MATA TODOS LOS CHROME DE LA MAQUINA, incluido uno
#      que el medico tenga abierto. Aca se fotografian los PID de Chrome ANTES del lote y se
#      matan SOLO los que aparecieron durante el: la diferencia de los dos censos.
#      /!\ Y NO SE USA `pgrep -f`: se matchea a si mismo. El censo sale de `ps` filtrando por
#      que el primer token del comando sea una ruta absoluta, que es lo que deja afuera al
#      propio `awk` del filtro.
#   5. EL md5 SE COMPARA SOLO AL PRINCIPIO Y AL FINAL. Aca se compara DESPUES DE CADA LOTE: si
#      el archivo cambio a mitad de la pasada, los lotes que siguen no miden el mismo arbol y
#      hay que saberlo en el lote en que paso, no dos horas despues.
#
# /!\ EN SERIE Y CON LA MAQUINA SOLA: medir en Chrome mientras corre otra cosa da una medicion
# falsa y plausible.
# /!\ SE CORRE EN LOTES porque la bateria corre los casos en UNA pagina: un caso que deja un
# overlay abierto se lo deja a los que siguen, y con lotes el danio queda acotado y se puede
# decir CUAL lote lo produjo.
set -u
cd "$(dirname "$0")/.."
TAM=${TAM:-20}
LOG=${LOG:-/tmp/l34_lotes.log}
TOPE=${TOPE:-900}              # segundos de pared por lote
TOPE_QUIETO=${TOPE_QUIETO:-300}  # segundos sin que el log crezca
LOTE_DESDE=${LOTE_DESDE:-1}
LOTE_HASTA=${LOTE_HASTA:-999}
CORTADOS=""
CAMBIOS_MD5=""
CORRIDOS=0

# ── censo de Chrome por PID. Sin `pgrep -f`, que se matchea a si mismo ───────────────────────
chrome_pids() {
  ps -axo pid=,command= 2>/dev/null \
    | awk '$2 ~ /^\// && index($0, "Google Chrome for Testing") > 0 { print $1 }'
}
# ── mata un arbol de abajo hacia arriba y VERIFICA que aterrizo ──────────────────────────────
matar_arbol() {
  local p="$1" h hijos
  hijos=$(ps -axo pid=,ppid= 2>/dev/null | awk -v P="$p" '$2 == P { print $1 }')
  for h in $hijos; do matar_arbol "$h"; done
  kill -TERM "$p" 2>/dev/null
  sleep 1
  if kill -0 "$p" 2>/dev/null; then kill -9 "$p" 2>/dev/null; sleep 1; fi
  if kill -0 "$p" 2>/dev/null; then
    echo "  /!\\ EL KILL NO ATERRIZO en el PID $p -- sigue vivo" | tee -a "$LOG"
    return 1
  fi
  return 0
}

correr_lote() {
  local L="$1" GRUPO="$2" ETIQ="$3"
  CORRIDOS=$((CORRIDOS+1))
  echo "--- LOTE $L $ETIQ ---" | tee -a "$LOG"
  local CHR_ANTES CHR_DESPUES
  CHR_ANTES=$(chrome_pids | sort | tr '\n' ' ')
  # /!\ se anota cuantos `RESULTADO` hay ANTES del lote, para poder decir si ESTE lo imprimio.
  local NRES_ANT
  NRES_ANT=$(grep -cE "^  RESULTADO" "$LOG")
  node scripts/test_clinico.mjs --solo "$GRUPO" >> "$LOG" 2>&1 &
  local PID=$! T=0 QUIETO=0 TAMLOG TAMLOG_ANT
  TAMLOG_ANT=$(wc -c < "$LOG" | tr -d ' ')
  while kill -0 "$PID" 2>/dev/null; do
    sleep 5; T=$((T+5))
    TAMLOG=$(wc -c < "$LOG" | tr -d ' ')
    if [ "$TAMLOG" = "$TAMLOG_ANT" ]; then QUIETO=$((QUIETO+5)); else QUIETO=0; TAMLOG_ANT=$TAMLOG; fi
    if [ "$QUIETO" -ge "$TOPE_QUIETO" ]; then
      echo "  /!\\ LOTE $L CORTADO: ${TOPE_QUIETO}s sin que el log crezca (pared ${T}s)" | tee -a "$LOG"
      matar_arbol "$PID"; CORTADOS="$CORTADOS $L(quieto)"; break
    fi
    if [ "$T" -ge "$TOPE" ]; then
      echo "  /!\\ LOTE $L CORTADO POR TIEMPO DE PARED a los ${TOPE}s" | tee -a "$LOG"
      matar_arbol "$PID"; CORTADOS="$CORTADOS $L(pared)"; break
    fi
  done
  wait "$PID" 2>/dev/null
  # -- el renglon de cierre del lote: a stdout Y al log --------------------------------------
  # /!\ ACA **NO** VA `| tee -a "$LOG"`, Y ES LA DIFERENCIA CON EL RESUMEN FINAL: esta linea
  #     LEE del log, asi que apendear su salida ahi DUPLICA el renglon `RESULTADO: n/m` y el
  #     resumen final -que SUMA todas sus apariciones- publicaria el DOBLE. Lo que se escribe
  #     es el mismo dato con OTRO rotulo, que el regex del resumen no empareja.
  # /!\ Y SE COMPRUEBA QUE ESTE LOTE HAYA IMPRIMIDO EL SUYO: con un lote cortado el `tail -1`
  #     devuelve el RESULTADO del lote ANTERIOR, asi que sin esta guarda el log afirmaria que
  #     un lote que se corto cerro con el numero de otro.
  local NRES_DES R
  NRES_DES=$(grep -cE "^  RESULTADO" "$LOG")
  if [ "$NRES_DES" -gt "$NRES_ANT" ]; then
    R=$(grep -E "^  RESULTADO" "$LOG" | tail -1)
    echo "$R"
    echo "  >> cierre del lote $L -- ${R#  RESULTADO: }" >> "$LOG"
  else
    echo "  >> cierre del lote $L -- SIN RESULTADO: el lote no lo imprimio" | tee -a "$LOG"
  fi
  # ── Chrome: SOLO los que nacieron en este lote ──
  CHR_DESPUES=$(chrome_pids | sort | tr '\n' ' ')
  local p
  for p in $CHR_DESPUES; do
    case " $CHR_ANTES " in
      *" $p "*) ;;                       # ya estaba antes: no es de este lote
      *) matar_arbol "$p" >/dev/null 2>&1 ;;
    esac
  done
  sleep 2
  # ── md5 DESPUES DE CADA LOTE ──
  local MD5L
  MD5L=$(md5 -q index.html)
  if [ "$MD5L" != "$MD5A" ]; then
    echo "  /!\\ EL md5 DE index.html CAMBIO EN EL LOTE $L: $MD5A -> $MD5L" | tee -a "$LOG"
    CAMBIOS_MD5="$CAMBIOS_MD5 $L"
  fi
}

IDS=$(python3 -c "
import re
s = open('scripts/test_clinico.mjs', encoding='utf-8').read()
ids = re.findall(r\"caso\('(TC-[A-Z0-9-]+)'\", s)
vis = []
for x in ids:
    if x not in vis: vis.append(x)
print(' '.join(vis))
")
TOT=$(echo "$IDS" | wc -w | tr -d ' ')

MD5A=$(md5 -q index.html)
: > "$LOG"
echo "SUITE COMPLETA - lote 34" | tee -a "$LOG"
echo "  casos distintos: $TOT   ·   tamanio de lote: $TAM" | tee -a "$LOG"
echo "  topes: ${TOPE}s de pared y ${TOPE_QUIETO}s sin que el log crezca" | tee -a "$LOG"
echo "  md5 de index.html ANTES: $MD5A" | tee -a "$LOG"
if [ -d /Volumes/DISK_IMG ]; then
  N=$(ls /Volumes/DISK_IMG/DICOM/GEMS_IMG 2>/dev/null | wc -l | tr -d ' ')
  if [ -f /Volumes/DISK_IMG/DICOMDIR ]; then
    echo "  pendrive DISK_IMG: DICOMDIR legible, GEMS_IMG con $N archivos" | tee -a "$LOG"
  else
    echo "  pendrive DISK_IMG: MONTADO pero SIN DICOMDIR legible" | tee -a "$LOG"
  fi
else
  echo "  pendrive DISK_IMG: NO MONTADO -- los casos que dependen de el NO prueban nada" | tee -a "$LOG"
fi
echo "" | tee -a "$LOG"

i=0; L=0
GRUPO=""
for ID in $IDS; do
  if [ -z "$GRUPO" ]; then GRUPO="$ID"; else GRUPO="$GRUPO,$ID"; fi
  i=$((i+1))
  if [ $((i % TAM)) -eq 0 ]; then
    L=$((L+1))
    if [ "$L" -ge "$LOTE_DESDE" ] && [ "$L" -le "$LOTE_HASTA" ]; then correr_lote "$L" "$GRUPO" ""; fi
    GRUPO=""
  fi
done
if [ -n "$GRUPO" ]; then
  L=$((L+1))
  if [ "$L" -ge "$LOTE_DESDE" ] && [ "$L" -le "$LOTE_HASTA" ]; then correr_lote "$L" "$GRUPO" "(ultimo)"; fi
fi

MD5B=$(md5 -q index.html)
echo "" | tee -a "$LOG"
echo "  md5 de index.html DESPUES: $MD5B" | tee -a "$LOG"
if [ "$MD5A" = "$MD5B" ]; then echo "  -> IGUAL" | tee -a "$LOG"; else echo "  -> /!\\ CAMBIO" | tee -a "$LOG"; fi
echo "  lotes en total: $L   ·   lotes CORRIDOS en esta pasada: $CORRIDOS" | tee -a "$LOG"
echo "  lotes cortados:${CORTADOS:- ninguno}" | tee -a "$LOG"
echo "  lotes con el md5 cambiado:${CAMBIOS_MD5:- ninguno}" | tee -a "$LOG"
echo "" | tee -a "$LOG"
# /!\ EL `| tee -a "$LOG"` ES LO QUE ARREGLA EL DEFECTO QUE COLGO LA ESPERA DEL LOTE 36: sin
#     el, el TOTAL salia SOLO por stdout, y con el corredor lanzado con `nohup` desde un shell
#     que despues cierra, ese stdout no aterriza en ningun lado -- el log terminaba sin su
#     renglon final y una espera que grepeaba `  TOTAL: ` giraba para siempre. El resumen LEE
#     el log entero ANTES de imprimir, y ni `TOTAL: n/m` ni el renglon de rojos emparejan los
#     regex de arriba, asi que apendearlo no se cuenta a si mismo.
python3 - "$LOG" <<'PYEOF' | tee -a "$LOG"
import re, sys
s = open(sys.argv[1], encoding='utf-8', errors='replace').read()
ok = sum(int(m) for m in re.findall(r'RESULTADO: (\d+)/\d+', s))
tot = sum(int(m) for m in re.findall(r'RESULTADO: \d+/(\d+)', s))
rojos = sorted(set(re.findall(r'^\s*(TC-[A-Z0-9-]+).*✗', s, re.M)))
print('  TOTAL: %d/%d' % (ok, tot))
print('  rojos (%d): %s' % (len(rojos), ', '.join(rojos) if rojos else 'ninguno'))
PYEOF
