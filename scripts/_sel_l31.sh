#!/bin/bash
# LOTE 31 — verificacion DIRIGIDA: los 158 casos que tocan lo que este lote cambio (los globos ⓘ
# y su tarjeta, el panel de orientacion, el panel de Evidencia con su maximizar, Escape y los
# dialogos), en grupos chicos y EN SERIE.
#
# /!\ POR QUE NO ES LA SUITE COMPLETA: las dos pasadas completas de esta sesion se colgaron, y la
# causa esta medida -- el `node` de un lote se quedo 107 minutos con CERO Chrome vivos y el tope
# del corredor no lo corto. Aca el tope SE VERIFICA: si el kill no alcanza, se dice.
# /!\ Y NO SE MATA CHROME ENTRE GRUPOS a ciegas: ese `pkill` entre lotes es el sospechoso de
# dejar al grupo siguiente esperando un navegador que no existe.
set -u
cd "$(dirname "$0")/.."
TAM=${TAM:-12}
TOPE=${TOPE:-420}
LOG=${LOG:-/tmp/l31_sel.log}
IDS=$(tr '\n' ' ' < /tmp/l31_sel.txt)
TOT=$(echo "$IDS" | wc -w | tr -d ' ')
MD5A=$(md5 -q index.html)
: > "$LOG"
echo "VERIFICACION DIRIGIDA - lote 31" | tee -a "$LOG"
echo "  casos: $TOT   ·   grupo: $TAM   ·   tope: ${TOPE}s" | tee -a "$LOG"
echo "  md5 de index.html ANTES: $MD5A" | tee -a "$LOG"
G=0; i=0; GRUPO=""
corre() {
  G=$((G+1))
  echo "--- GRUPO $G ---" | tee -a "$LOG"
  node scripts/test_clinico.mjs --solo "$GRUPO" >> "$LOG" 2>&1 &
  P=$!
  T=0
  while kill -0 "$P" 2>/dev/null; do
    sleep 5; T=$((T+5))
    if [ "$T" -ge "$TOPE" ]; then
      echo "  /!\\ GRUPO $G CORTADO a los ${TOPE}s" | tee -a "$LOG"
      kill -9 "$P" 2>/dev/null
      sleep 3
      if kill -0 "$P" 2>/dev/null; then
        echo "  /!\\ Y EL kill -9 NO ALCANZO: el proceso $P sigue vivo" | tee -a "$LOG"
      fi
      break
    fi
  done
  wait "$P" 2>/dev/null
  pkill -f "Google Chrome for Testing" 2>/dev/null
  sleep 3
  GRUPO=""
}
for ID in $IDS; do
  if [ -z "$GRUPO" ]; then GRUPO="$ID"; else GRUPO="$GRUPO,$ID"; fi
  i=$((i+1))
  if [ $((i % TAM)) -eq 0 ]; then corre; fi
done
if [ -n "$GRUPO" ]; then corre; fi
MD5B=$(md5 -q index.html)
echo "" | tee -a "$LOG"
echo "  md5 DESPUES: $MD5B" | tee -a "$LOG"
if [ "$MD5A" = "$MD5B" ]; then echo "  -> IGUAL" | tee -a "$LOG"; else echo "  -> /!\\ CAMBIO" | tee -a "$LOG"; fi
python3 - "$LOG" <<'PYEOF'
import re, sys
s = open(sys.argv[1], encoding='utf-8', errors='replace').read()
ok = sum(int(m) for m in re.findall(r'RESULTADO: (\d+)/\d+', s))
tot = sum(int(m) for m in re.findall(r'RESULTADO: \d+/(\d+)', s))
rojos = sorted(set(re.findall(r'^\s*(TC-[A-Z0-9-]+).*✗', s, re.M)))
print('  TOTAL: %d/%d' % (ok, tot))
print('  rojos (%d): %s' % (len(rojos), ', '.join(rojos) if rojos else 'ninguno'))
print('  grupos cortados:', len(re.findall(r'GRUPO \d+ CORTADO', s)))
PYEOF
