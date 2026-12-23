#!/bin/bash
# LOTE 49 — LA BATERIA COMPLETA, en lotes y en serie.
#
# /!\ NO REIMPLEMENTA EL CORREDOR: invoca scripts/_lotes_l34.sh, que es el que tiene los dos topes
#     (900 s de pared y 300 s sin que el log crezca), el matado de arbol, el censo de Chrome por PID
#     y la comparacion de md5 LOTE POR LOTE. Ese archivo es de OTRA SESION y no se toca.
# /!\ SE CORRE CON LA DOCUMENTACION YA ESCRITA: TC-753 baja CLAUDE.md y docs/PENDIENTES.md por fetch
#     y exige que «Estado vigente» tenga EXACTAMENTE tres secciones de tanda y que el sello del pie
#     coincida con el que CLAUDE.md publica. Correrlo antes mide un archivo a medio terminar.
set -u
cd "$(dirname "$0")/.."
SAL=${SAL:-/tmp}
echo "== LOTE 49 - bateria completa =="
echo "   md5 de index.html ANTES: $(md5 -q index.html)"
LOG="$SAL/l49_lotes.log" TAM=${TAM:-20} bash scripts/_lotes_l34.sh 2>&1 | tail -40
echo "   md5 de index.html DESPUES: $(md5 -q index.html)"
echo "   log completo: $SAL/l49_lotes.log"
