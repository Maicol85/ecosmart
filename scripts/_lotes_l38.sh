#!/bin/bash
# LOTE 38 — re-corrida de SOLO LOS LOTES AFECTADOS, en serie.
#
# Orden del medico: «re-corre solo los lotes afectados para medir el total real».
# Los afectados se calcularon y no se estimaron: son los lotes que contienen (a) los casos que
# este lote TOCO --TC-1024, TC-1144, TC-1191-- y (b) TODOS los que usan la puerta 'bib' de
# _cineAbrir, que es lo que el cambio de L37-e mueve, mas los dos que la mutacion M5 encontro
# sensibles (TC-251, TC-256). Con TAM=20 y 1201 casos distintos son 61 lotes, y los afectados:
#
#   lote 11 -> TC-256
#   lote 15 -> TC-249, TC-251
#   lote 52 -> TC-1024, TC-1028
#   lote 55 -> TC-1083
#   lote 56 -> TC-1107, TC-1108, TC-1109, TC-1110, TC-1111
#   lote 58 -> TC-1135, TC-1144
#   lote 60 -> TC-1187, TC-1188, TC-1190, TC-1191, TC-1192
#
# /!\ NO REIMPLEMENTA EL CORREDOR: invoca scripts/_lotes_l34.sh, que es el que tiene los dos
# topes, el matado de arbol, el censo de Chrome por PID y la comparacion de md5 lote por lote.
# Ese archivo es de OTRA SESION y no se toca: aca solo se lo llama con LOTE_DESDE / LOTE_HASTA.
# /!\ UN LOG POR RANGO, porque el corredor VACIA su log al arrancar: con uno solo, cada rango
# borraria el del anterior y el total saldria del ultimo.
set -u
cd "$(dirname "$0")/.."
SAL=${SAL:-/tmp}
# /!\ EL LOTE 39 ENTRA POR TC-753, y el calculo inicial no lo tenia: ese caso BAJA CLAUDE.md y
# docs/PENDIENTES.md por fetch y exige, entre otras cosas, que «Estado vigente» tenga EXACTAMENTE
# tres secciones de tanda y que el sello del pie coincida con el que CLAUDE.md publica. Este lote
# toca los dos archivos, asi que lo afecta aunque no toque un solo caso suyo. Se corre AL FINAL,
# cuando la seccion del lote 38 ya esta escrita: correrlo antes mide un archivo a medio terminar.
RANGOS=${RANGOS:-"11:11 15:15 52:52 55:56 58:58 60:60"}
RANGOS2=${RANGOS2:-"39:39"}
echo "== LOTE 38 - re-corrida de los lotes afectados =="
echo "   md5 de index.html ANTES: $(md5 -q index.html)"
for R in $RANGOS; do
  D=${R%%:*}; H=${R##*:}
  echo "---- rango $D..$H ----"
  LOG="$SAL/l38_lotes_${D}_${H}.log" LOTE_DESDE="$D" LOTE_HASTA="$H" TAM=20 \
    bash scripts/_lotes_l34.sh 2>&1 | grep -E "RESULTADO|CORTADO|md5 DE index|cierre del lote|lotes con"
done
echo "   md5 de index.html DESPUES: $(md5 -q index.html)"
echo "== suma de los rangos =="
python3 - "$SAL" <<'PY'
import glob, io, re, sys
ok = tot = 0
for f in sorted(glob.glob(sys.argv[1] + '/l38_lotes_*.log')):
    for l in io.open(f, encoding='utf-8', errors='replace'):
        m = re.match(r'^  RESULTADO: (\d+)/(\d+)', l)
        if m:
            ok += int(m.group(1)); tot += int(m.group(2))
print('   %d/%d en los lotes re-corridos' % (ok, tot))
PY
