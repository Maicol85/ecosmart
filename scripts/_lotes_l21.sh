#!/bin/bash
# LA SUITE COMPLETA del LOTE 21, en lotes. La orden de este prompt la pide ENTERA.
#
# /!\ LA SELECCION SALE DEL PATRON DEL PROPIO CUERPO DE CADA CASO Y NO DE UNA LISTA A OJO, que es
# la regla que esta casa fija desde la tanda CUADROS: un caso que toca el visor y que nadie
# recordo anotar no entra, y entonces el numero no dice nada.
# /!\ Y SE CORRE EN LOTES: la bateria corre los casos en UNA pagina, asi que un caso que deja un
# overlay abierto se lo deja a los que siguen. Con lotes el dano queda acotado y se puede decir
# CUAL lote lo produjo.
# /!\ Y SE MATAN LOS CHROME HUERFANOS ENTRE LOTES: el arnes deja su arbol de Chrome con el
# servidor escuchando al terminar y se van acumulando -PR9 midio cuatro minutos por caso donde
# una corrida aislada tarda diecisiete segundos-.
set -u
cd "$(dirname "$0")/.."
TAM=${TAM:-45}
LOG=${LOG:-/tmp/l21_lotes.log}
# /!\ TOPE POR LOTE, y es la leccion que la tanda EQ pago con hora y media clavada en el lote 18:
# un `await` sobre una promesa que solo un clic resuelve NO pone el caso en rojo, CUELGA la pasada,
# y un `node` que no imprime nada es indistinguible de uno lento. Con tope, el sintoma es un lote
# cortado que el log nombra, y la pasada sigue.
TOPE=${TOPE:-900}
# Para retomar una corrida cortada sin rehacer lo ya medido (lo que PR9 agrego a su corredor).
LOTE_DESDE=${LOTE_DESDE:-1}
LOTE_HASTA=${LOTE_HASTA:-999}
# Lista explicita de lotes a correr, separados por coma (vacio = todos los del rango).
LOTE_LISTA=${LOTE_LISTA:-}

IDS=$(python3 - <<'PYEOF2'
import io, re
s = io.open('scripts/test_clinico.mjs', encoding='utf-8').read()
# El patron COMPLETO del id -- TC-<numero> y TC-GR-<numero>--: contar solo los numericos deja
# quince casos sin ejecutar y el total parece cerrar (la leccion de PANT-20).
ids = re.findall(r"caso(?:Abierto)?\('(TC-(?:GR-)?[0-9]+)'", s)
vistos, fuera = set(), []
for x in ids:
    if x not in vistos:
        vistos.add(x); fuera.append(x)
print(' '.join(fuera))
PYEOF2
)
echo "casos seleccionados: $(echo $IDS | wc -w | tr -d ' ')" | tee "$LOG"
i=0; lote=0
BUF=""
for id in $IDS; do
  BUF="$BUF $id"; i=$((i+1))
  if [ $((i % TAM)) -eq 0 ]; then
    lote=$((lote+1))
    if { [ -z "$LOTE_LISTA" ] && [ "$lote" -ge "$LOTE_DESDE" ] && [ "$lote" -le "$LOTE_HASTA" ]; } || { [ -n "$LOTE_LISTA" ] && echo ",$LOTE_LISTA," | grep -q ",$lote,"; }; then
      echo "== LOTE $lote ==" | tee -a "$LOG"
      node scripts/test_clinico.mjs --solo "$(echo $BUF | tr ' ' ',')" > "/tmp/_l21_lote$lote.out" 2>&1 &
      ESPERA=$!
      echo $ESPERA > /tmp/_l21_pid
      SEG=0
      while kill -0 "$ESPERA" 2>/dev/null && [ "$SEG" -lt "$TOPE" ]; do sleep 5; SEG=$((SEG+5)); done
      if kill -0 "$ESPERA" 2>/dev/null; then
        echo "  !! LOTE $lote CORTADO POR TIEMPO a los $TOPE s — no cuenta" | tee -a "$LOG"
        kill -9 "$ESPERA" 2>/dev/null
        [ -f /tmp/_l21_pid ] && kill -9 "$(cat /tmp/_l21_pid)" 2>/dev/null
      fi
      cat "/tmp/_l21_lote$lote.out" >> "$LOG"
      grep -E "RESULTADO" "/tmp/_l21_lote$lote.out" | tail -1
      pkill -f "chrome.*--remote-debugging-port" 2>/dev/null; sleep 1
    else
      echo "== LOTE $lote (salteado) ==" | tee -a "$LOG"
    fi
    BUF=""
  fi
done
if [ -n "$BUF" ]; then
  lote=$((lote+1))
  if { [ -z "$LOTE_LISTA" ] && [ "$lote" -ge "$LOTE_DESDE" ] && [ "$lote" -le "$LOTE_HASTA" ]; } || { [ -n "$LOTE_LISTA" ] && echo ",$LOTE_LISTA," | grep -q ",$lote,"; }; then
    echo "== LOTE $lote ==" | tee -a "$LOG"
    node scripts/test_clinico.mjs --solo "$(echo $BUF | tr ' ' ',')" > "/tmp/_l21_lote$lote.out" 2>&1 &
    ESPERA=$!
    echo $ESPERA > /tmp/_l21_pid
    SEG=0
    while kill -0 "$ESPERA" 2>/dev/null && [ "$SEG" -lt "$TOPE" ]; do sleep 5; SEG=$((SEG+5)); done
    if kill -0 "$ESPERA" 2>/dev/null; then
      echo "  !! LOTE $lote CORTADO POR TIEMPO a los $TOPE s — no cuenta" | tee -a "$LOG"
      kill -9 "$ESPERA" 2>/dev/null
      [ -f /tmp/_l21_pid ] && kill -9 "$(cat /tmp/_l21_pid)" 2>/dev/null
    fi
    cat "/tmp/_l21_lote$lote.out" >> "$LOG"
    grep -E "RESULTADO" "/tmp/_l21_lote$lote.out" | tail -1
    pkill -f "chrome.*--remote-debugging-port" 2>/dev/null
  else
    echo "== LOTE $lote (salteado) ==" | tee -a "$LOG"
  fi
fi
echo "== FIN ==" | tee -a "$LOG"
grep -E "^  RESULTADO" "$LOG"
