#!/bin/bash
# Lotes de RIESGO del LOTE 20. La orden dice expresamente «solo los de lo tocado, no la suite
# completa».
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
LOG=${LOG:-/tmp/l20_lotes.log}
# /!\ TOPE POR LOTE, y es la leccion que la tanda EQ pago con hora y media clavada en el lote 18:
# un `await` sobre una promesa que solo un clic resuelve NO pone el caso en rojo, CUELGA la pasada,
# y un `node` que no imprime nada es indistinguible de uno lento. Con tope, el sintoma es un lote
# cortado que el log nombra, y la pasada sigue.
TOPE=${TOPE:-900}
# Para retomar una corrida cortada sin rehacer lo ya medido (lo que PR9 agrego a su corredor).
LOTE_DESDE=${LOTE_DESDE:-1}
LOTE_HASTA=${LOTE_HASTA:-999}

IDS=$(python3 - <<'PYEOF'
import re
s = open('scripts/test_clinico.mjs', encoding='utf-8').read()
partes = re.split(r"\ncaso\(", s)
PAT = [
 # El visor: su apertura, su cierre, su tamanio, su pantalla completa y sus dos vistas
 'cine-ov', 'cine-modal', '_cineAbrir', 'cineCerrar', 'cineOcultar', 'cineVolver', 'cineDescartar',
 'cineMaxToggle', 'cineFsToggle', 'cineFsActiva', 'cineFsSync', 'cineSolo', 'cineToggle',
 'cineIr', 'cineLoop', 'cineCuadro', 'cineCapturar', 'cine-medir', 'cine-cerrar', 'cine-add-b',
 'cine-maxi', 'cine-hdr-cine-fs', 'cine-volver-fijo', 'img-visor-slot', '_cineOculto',
 'vistaBAbrir', 'vistaBCerrar', 'vistaCerrarUna', '_vistaB', '_vNueva', '_vMontarPanel',
 '_vCablear', '_vActivarMedicion', '_vPanelHTML', '_vSlotSync', '_vMaxSync', '_vReencajar',
 'resetVisor',
 # La medicion y sus cajones
 'medHerramienta', 'medToggle', 'medApagar', 'medReset', 'medCerrarVisor', 'medCambioDeImagen',
 '_medCalib', '_medLineas', '_medAreas', '_medVels', '_medTiempos', '_medVtis', '_medPorCuadro',
 '_medOn', '_medHerr', '_medGrupo', '_medPintar', '_medEstado', '_medCalPedirMm', '_medCalFalta',
 '_dopRender', '_d2Render', '_dopLimpiar', '_d2Limpiar', '_dopCapturar', '_d2Capturar',
 'dop-cajon', 'd2-cajon', 'medCircTocar', '_medCircRefrescar',
 # Las cuatro sesiones de medicion
 '_simp', '_simpIniciar', '_strain', '_lars', '_larsCalcular', '_LARS_PASOS', '_LARS_NOTAS',
 '_vd', '_aiv', '_medSoltarSesiones', '_vEpocaVigente', '_vSellarEpoca',
 # La tira de archivos del estudio
 'cineStripRender', 'cine-strip', '_bibBorrar', '_bibGuardarJpeg',
 # Las cuatro puertas del cambio de estudio
 'limpiarCampos', 'cerrarSesionReal', 'cerrarSesion', 'cargarEstudioPorId', 'editarInforme',
 '_estudioEpoca', 'nuevoEstudio',
]
ids = []
for p in partes[1:]:
    m = re.match(r"'(TC-[A-Za-z0-9-]+)'", p)
    if not m: continue
    cuerpo = p
    if any(x in cuerpo for x in PAT): ids.append(m.group(1))
print(' '.join(ids))
PYEOF
)
N=$(echo $IDS | wc -w | tr -d ' ')
echo "casos seleccionados: $N" | tee "$LOG"
i=0; lote=0
BUF=""
for id in $IDS; do
  BUF="$BUF $id"; i=$((i+1))
  if [ $((i % TAM)) -eq 0 ]; then
    lote=$((lote+1))
    if [ "$lote" -ge "$LOTE_DESDE" ] && [ "$lote" -le "$LOTE_HASTA" ]; then
      echo "== LOTE $lote ==" | tee -a "$LOG"
      ( node scripts/test_clinico.mjs --solo "$(echo $BUF | tr ' ' ',')" 2>&1 & echo $! > /tmp/_l20_pid ) | tee -a "$LOG" | grep -E "RESULTADO" | tail -2 &
      ESPERA=$!
      SEG=0
      while kill -0 "$ESPERA" 2>/dev/null && [ "$SEG" -lt "$TOPE" ]; do sleep 5; SEG=$((SEG+5)); done
      if kill -0 "$ESPERA" 2>/dev/null; then
        echo "  !! LOTE $lote CORTADO POR TIEMPO a los $TOPE s — no cuenta" | tee -a "$LOG"
        kill -9 "$ESPERA" 2>/dev/null
        [ -f /tmp/_l20_pid ] && kill -9 "$(cat /tmp/_l20_pid)" 2>/dev/null
      fi
      pkill -f "chrome.*--remote-debugging-port" 2>/dev/null; sleep 1
    else
      echo "== LOTE $lote (salteado) ==" | tee -a "$LOG"
    fi
    BUF=""
  fi
done
if [ -n "$BUF" ]; then
  lote=$((lote+1))
  if [ "$lote" -ge "$LOTE_DESDE" ] && [ "$lote" -le "$LOTE_HASTA" ]; then
    echo "== LOTE $lote ==" | tee -a "$LOG"
    ( node scripts/test_clinico.mjs --solo "$(echo $BUF | tr ' ' ',')" 2>&1 & echo $! > /tmp/_l20_pid ) | tee -a "$LOG" | grep -E "RESULTADO" | tail -2 &
    ESPERA=$!
    SEG=0
    while kill -0 "$ESPERA" 2>/dev/null && [ "$SEG" -lt "$TOPE" ]; do sleep 5; SEG=$((SEG+5)); done
    if kill -0 "$ESPERA" 2>/dev/null; then
      echo "  !! LOTE $lote CORTADO POR TIEMPO a los $TOPE s — no cuenta" | tee -a "$LOG"
      kill -9 "$ESPERA" 2>/dev/null
      [ -f /tmp/_l20_pid ] && kill -9 "$(cat /tmp/_l20_pid)" 2>/dev/null
    fi
    pkill -f "chrome.*--remote-debugging-port" 2>/dev/null
  else
    echo "== LOTE $lote (salteado) ==" | tee -a "$LOG"
  fi
fi
echo "== FIN ==" | tee -a "$LOG"
grep -E "^  RESULTADO" "$LOG"
