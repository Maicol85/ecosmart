#!/bin/bash
# LA SUITE COMPLETA del lote 29, en lotes. La orden lo pide asi: «Suite completa (los 26 lotes),
# EN SERIE, sin tocar Chrome en paralelo. Baseline: los 29 rojos conocidos del lote 28.»
#
# /!\ EN SERIE Y CON LA MAQUINA SOLA: medir en Chrome mientras corre otra cosa da una medicion
# falsa y plausible. Esta tanda ya pago el `nohup` cuyo log quedo en cero bytes.
#
# /!\ SE CORRE EN LOTES: la bateria corre los casos en UNA pagina, asi que un caso que deja un
# overlay abierto se lo deja a los que siguen. Con lotes el danio queda acotado y se puede decir
# CUAL lote lo produjo.
# /!\ Y SE MATAN LOS CHROME HUERFANOS ENTRE LOTES: el arnes deja su arbol de Chrome con el
# servidor escuchando al terminar y se van acumulando -PR9 midio cuatro minutos por caso donde
# una corrida aislada tarda diecisiete segundos-.
# /!\ TOPE POR LOTE, la leccion que la tanda EQ pago con hora y media clavada en el lote 18: un
# `await` sobre una promesa que solo un clic resuelve NO pone el caso en rojo, CUELGA la pasada.
set -u
cd "$(dirname "$0")/.."
TAM=${TAM:-45}
LOG=${LOG:-/tmp/l29_lotes.log}
TOPE=${TOPE:-900}
LOTE_DESDE=${LOTE_DESDE:-1}
LOTE_HASTA=${LOTE_HASTA:-999}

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
echo "SUITE COMPLETA - lote 29" | tee -a "$LOG"
echo "  casos distintos: $TOT   ·   tamanio de lote: $TAM   ·   tope por lote: ${TOPE}s" | tee -a "$LOG"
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
    if [ "$L" -ge "$LOTE_DESDE" ] && [ "$L" -le "$LOTE_HASTA" ]; then
      echo "--- LOTE $L ---" | tee -a "$LOG"
      if [ -f /Volumes/DISK_IMG/DICOMDIR ]; then echo "  (pendrive ok)" >> "$LOG"; fi
      node scripts/test_clinico.mjs --solo "$GRUPO" >> "$LOG" 2>&1 &
      PID=$!
      T=0
      while kill -0 "$PID" 2>/dev/null; do
        sleep 5; T=$((T+5))
        if [ "$T" -ge "$TOPE" ]; then
          echo "  /!\\ LOTE $L CORTADO POR TIEMPO a los ${TOPE}s" | tee -a "$LOG"
          kill -9 "$PID" 2>/dev/null; break
        fi
      done
      wait "$PID" 2>/dev/null
      grep -E "^  RESULTADO" "$LOG" | tail -1
      pkill -f "Google Chrome for Testing" 2>/dev/null; sleep 2
    fi
    GRUPO=""
  fi
done
if [ -n "$GRUPO" ]; then
  L=$((L+1))
  if [ "$L" -ge "$LOTE_DESDE" ] && [ "$L" -le "$LOTE_HASTA" ]; then
    echo "--- LOTE $L (ultimo) ---" | tee -a "$LOG"
    node scripts/test_clinico.mjs --solo "$GRUPO" >> "$LOG" 2>&1 &
    PID=$!
    T=0
    while kill -0 "$PID" 2>/dev/null; do
      sleep 5; T=$((T+5))
      if [ "$T" -ge "$TOPE" ]; then
        echo "  /!\\ LOTE $L CORTADO POR TIEMPO a los ${TOPE}s" | tee -a "$LOG"
        kill -9 "$PID" 2>/dev/null; break
      fi
    done
    wait "$PID" 2>/dev/null
    pkill -f "Google Chrome for Testing" 2>/dev/null; sleep 2
  fi
fi

MD5B=$(md5 -q index.html)
echo "" | tee -a "$LOG"
echo "  md5 de index.html DESPUES: $MD5B" | tee -a "$LOG"
if [ "$MD5A" = "$MD5B" ]; then echo "  -> IGUAL" | tee -a "$LOG"; else echo "  -> /!\\ CAMBIO" | tee -a "$LOG"; fi
echo "  lotes corridos: $L" | tee -a "$LOG"
echo "" | tee -a "$LOG"
python3 - "$LOG" <<'PYEOF'
import re, sys
s = open(sys.argv[1], encoding='utf-8', errors='replace').read()
ok = sum(int(m) for m in re.findall(r'RESULTADO: (\d+)/\d+', s))
tot = sum(int(m) for m in re.findall(r'RESULTADO: \d+/(\d+)', s))
rojos = sorted(set(re.findall(r'^\s*(TC-[A-Z0-9-]+).*✗', s, re.M)))
print('  TOTAL: %d/%d' % (ok, tot))
print('  rojos (%d): %s' % (len(rojos), ', '.join(rojos) if rojos else 'ninguno'))
cort = re.findall(r'LOTE (\d+) CORTADO', s)
print('  lotes cortados por tiempo:', ', '.join(cort) if cort else 'ninguno')
PYEOF
