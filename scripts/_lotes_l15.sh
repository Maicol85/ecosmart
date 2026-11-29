#!/bin/bash
# Banda relacionada del lote 15 (2026-11-29): la FALLOT reparada, el VISOR y su pantalla completa,
# la MEDICION y sus capas, EVIDENCIA y el INFORME, mas la banda del PENDRIVE -TC-181 a TC-197-.
# La orden dice expresamente NO correr la suite completa.
#
# ⚠️ LA SELECCION SALE DEL PATRON DEL PROPIO CUERPO DE CADA CASO Y NO DE UNA LISTA A OJO, que es la
# regla que esta casa fija desde la tanda CUADROS: un caso que toca la biblioteca y que nadie
# recordo anotar no entra, y entonces el numero no dice nada. A eso se le suma la banda del
# pendrive POR NOMBRE, porque es la que la orden pide correr entera.
# ⚠️ Y SE CORRE EN LOTES: la bateria entera corre los mil casos en UNA pagina, asi que un caso que
# deja un overlay abierto se lo deja a los que siguen.
set -u
cd "$(dirname "$0")/.."
TAM=${TAM:-45}
LOG=${LOG:-/tmp/l15_lotes.log}

IDS=$(python3 - <<'PYEOF'
import re
s = open('scripts/test_clinico.mjs', encoding='utf-8').read()
partes = re.split(r"\ncaso\(", s)
PAT = [
 # ── LA BIBLIOTECA DEL ESTUDIO Y SU TIRA ──
 'cine-strip', 'cineStripRender', 'data-strip-i', 'data-cine-id', 'cine-abrir', 'cine-borrar',
 'cine-alpdf', '_bibBorrar', '_bibAlSlot', '_bibVaAlSlot', '_bibBtn', '_bibGuardarJpeg',
 '_bibDndObservar', '_bibCinesN', 'img-pdf-grid', 'img-grid', 'imgRender', 'imgCuentaPintar',
 'imgSlots', 'imgRemove', 'imgBorrarBib', 'imgPersistir', 'imgRestaurar', 'imgVaciar',
 '_imgEnPdf', 'noPdf', '_srcKey', '_dcmId', '_docId', 'infMinCapturas',
 # ── EL VISOR Y LA APERTURA DE CADA TIPO ──
 'cineAbrirGuardado', '_cineAbrir', '_cineLoopDeDisco', '_cineDesdeRegistro', '_cineRegistro',
 'medFijaAbrirGuardada', 'medImagenAbrir', 'videoAbrir', '_docVer', 'cineCerrar', 'cine-ov',
 'cine-num', 'cine-play', 'cineToggle', 'cineIr', 'cineLoop', 'cineCuadro', '_cineDetener',
 'cine-medir', 'cine-med', 'cine-recorte', 'cine-cv', 'cine-slider', 'cine-maxi', 'cine-fs',
 'cineFsToggle', 'cineFsPausaToggle', 'cineMaxToggle', 'cinePanelToggle', 'vistaBAbrir',
 'vistaCerrarUna', '_vistaA', '_cinePendientes', '_cinePuedeGuardar', '_cinePendientesPersistir',
 'CeiboCine', 'CeiboImg', 'CeiboVideo', 'dcmImgImportar', 'mediosImportar', 'imgCompressLoad',
 # ── LA MEDICION, que es lo que el sintoma 4 toca ──
 'medHerramienta', '_medHerr', '_medTrazo', '_medAreaDown', '_medAreaMove', '_medAreaUp',
 '_medPuntoCanvas', '_medPunto', '_medEl', '_medAutoCalibrar', 'medCambioDeImagen',
 '_medCalibrando', '_medCalib', 'medRetroIndice', '_dcmImgRegionMedible', '_medFijas',
 '_strainAceptar', 'medStrainElegirVista', '_simpAceptar', 'medSimpsonIntegrar', 'medReset',
 'medApagar', 'medToggle', '_medPintar', '_medEstado', 'medPorCuadro',
 # ── LO QUE EL LOTE 15 TOCA ──
 # la Fallot reparada y su compuerta
 'tdfConclusion', 'tdfSync', 'tdf_civ', 'tdf_func_vd', 'tdf_grad_tsvd', 'tdf_ejercicio',
 'tdf_sintomas', 'tdf_ep_stent', 'tdf_vtdvdi', 'tdf_vtsvdi', 'tdf-concl', 'tdf_incluir_chk',
 'vp_gmax', 'vp_vmax', 'calcVP', 'ip_grado', 'tsvd_diametro', 'Fallot', 'TDF_CONDUCTAS',
 # la pantalla completa, el modo solo video y las capas del visor
 'cineFsSync', 'cineFsActiva', 'cineSolo', '_cineIcoFs', '_cineCapaMontar', '_cineCapaDestino',
 '_cineCapasReubicar', '_cineCapaEncima', '_cineFsDespertar', '_cineFsSenial', 'cine-ctrl',
 '_medCalPedirMm', '_medCalPedirVel', '_medCalCartel', '_medEscalaCartel', '_medInfoAbrir',
 '_medInfoBoton', 'avisoProp', 'pedirProp', 'preguntaProp', '_vPickerLoop', 'anahiCartel',
 'data-med-calmm', 'data-med-aviso', 'med-info-ov', 'data-vpicker', 'data-borr-conf',
 # la orientacion por hallazgos y lo que lee
 'oriFilas', 'oriSync', 'oriAbrir', 'oriCerrar', 'ori-btn', 'ORI_CAT', 'ORI_FUENTES',
 '_viMasaDevereux', '_oriGeom', 'calcGeometriaVI', 'feviClasificar', 'viDimCat', 'calcVI',
 'sglClasificar', 'vdDisfPresente', '_diastResult', 'eaGradoCalculado', 'im_grado', 'ia_grado',
 'it_grado', 'ESPEJOS_VIVOS', 'indic-btn', 'indicAbrir', 'IND_SECS', 'VINFO', 'vInfoClic',
 'informe_texto', 'cuad-btn', 'frases-btn',
]
ids = []
for p in partes[1:]:
    m = re.match(r"'(TC-[A-Z0-9-]+)'", p)
    if not m: continue
    cuerpo = p
    if any(x in cuerpo for x in PAT): ids.append(m.group(1))
# la banda del PENDRIVE entera, por nombre: es la que la orden pide correr
for n in range(181, 198):
    t = 'TC-%d' % n
    if ("caso('%s'" % t) in s and t not in ids: ids.append(t)
# y los cuatro del lote 14, mas los cinco del BIB-1 que lo precede
# TC-753 entra POR NOMBRE: es el que compara el sello del pie con el que CLAUDE.md publica, y este
# lote vuelve a sellar, asi que es el que dice si la documentacion quedo al dia.
for t in ['TC-1089', 'TC-1090', 'TC-1091', 'TC-1092', 'TC-753',
          'TC-1085', 'TC-1086', 'TC-1087', 'TC-1088']:
    if t not in ids: ids.append(t)
# orden del ARCHIVO, sin duplicados
orden = [m.group(1) for m in re.finditer(r"\ncaso\('(TC-[A-Z0-9-]+)'", s)]
vis = set(); out = []
for t in orden:
    if t in ids and t not in vis: vis.add(t); out.append(t)
print(' '.join(out))
PYEOF
)
N=$(echo $IDS | wc -w | tr -d ' ')
echo "  casos de riesgo seleccionados por el patron de su propio cuerpo: $N" | tee "$LOG"
echo "  md5 de index.html al abrir: $(md5 -q index.html | cut -c1-8)" | tee -a "$LOG"

# ** TOPE POR LOTE, y no es precaucion teorica: la PRIMERA pasada de esta tanda se quedo CLAVADA
#    en el lote 4, que trae TC-238 -uno de los tres casos que CLAUDE.md declara como «esperaban
#    una promesa que solo un clic resuelve, asi que no salian rojos: cortaban su lote»-. Un `node`
#    al 0 % de CPU que no imprime nada es indistinguible de uno lento. Con el tope, el lote se
#    corta, SE DICE en el log y la corrida sigue con el siguiente.
#    Es el mecanismo que la tanda EQ dejo escrito en `_lotes_eq_1419.sh`.
TOPE=${LOTE_TOPE:-420}

echo "$IDS" | tr ' ' '\n' | grep -c . > /dev/null
LISTA=$(mktemp)
echo "$IDS" | tr ' ' '\n' | grep . > "$LISTA"
TOTAL=$(grep -c . "$LISTA")

# Para RETOMAR una corrida cortada: LOTE_DESDE=8 bash scripts/_lotes_pr12.sh
DESDE=${LOTE_DESDE:-1}
HASTA=${LOTE_HASTA:-999}
I=1; LOTE=0; EJEC=0
while [ "$I" -le "$TOTAL" ]; do
  LOTE=$((LOTE + 1))
  J=$((I + TAM - 1))
  [ "$J" -gt "$TOTAL" ] && J=$TOTAL
  if [ "$LOTE" -lt "$DESDE" ]; then I=$((J + 1)); continue; fi
  if [ "$LOTE" -gt "$HASTA" ]; then break; fi
  SEL=$(sed -n "${I},${J}p" "$LISTA" | paste -sd, -)
  NSEL=$(sed -n "${I},${J}p" "$LISTA" | grep -c .)
  # ** EL CONTADOR SE TOMA POR OFFSET DE LINEAS Y NO POR EL ROTULO DEL LOTE, y es un arreglo del
  #    2026-11-28: el `sed -n "/-- LOTE N:/,$p"` llegaba hasta el FINAL del archivo, asi que el
  #    lote 1 contaba todo lo que vino despues y publicaba «132 de 45». Se lee cuanto media el log
  #    antes de arrancar el lote y se cuenta solo lo que se agrego.
  ANTES=$(wc -l < "$LOG" | tr -d ' ')
  echo "" | tee -a "$LOG"
  echo "  -- LOTE $LOTE: casos $I a $J ($NSEL) --" | tee -a "$LOG"
  node scripts/test_clinico.mjs --solo "$SEL" >> "$LOG" 2>&1 &
  NPID=$!
  ESP=0
  while kill -0 "$NPID" 2>/dev/null; do
    sleep 5
    ESP=$((ESP + 5))
    if [ "$ESP" -ge "$TOPE" ]; then
      echo "  LOTE $LOTE CORTADO POR TIEMPO a los ${ESP} s - el ultimo caso impreso es el que se colgo" | tee -a "$LOG"
      # ** MATA EL GRUPO Y NO SOLO AL PADRE, y es un arreglo del 2026-11-28: con un TERM al pid
      #    el `node` seguia vivo, terminaba su lote a su ritmo y SEGUIA IMPRIMIENDO mientras el
      #    corredor ya habia arrancado el lote siguiente -de ahi los renglones interleaveados y
      #    los casos contados dos veces-. Un TERM, dos segundos, y despues KILL.
      kill "$NPID" 2>/dev/null
      sleep 2
      kill -9 "$NPID" 2>/dev/null
      pkill -f "remote-debugging-port=0 --user-data" 2>/dev/null
      sleep 1
      break
    fi
  done
  wait "$NPID" 2>/dev/null
  # ** LOS CHROME HUERFANOS AHOGAN LA CORRIDA, y el sintoma se lee como «esto tarda». El arnes del
  #    suite deja su arbol de Chrome con el servidor escuchando al terminar cada lote, y se van
  #    acumulando: medido en esta tanda, los cuatro primeros lotes tardaron unos seis minutos cada
  #    uno y el septimo mas de una hora, con catorce Chrome vivos. Matandolos, diez casos vuelven a
  #    tardar 83 s -8,3 s por caso-, que es lo normal.
  #    NO alcanza al Chrome del medico: ese no corre con --user-data-dir en el temporal. Es la
  #    misma linea que `_mut_pr8.py` ya tenia y que a este corredor le faltaba.
  pkill -f "remote-debugging-port=0 --user-data" 2>/dev/null
  # ** EL CONTADOR POR LOTE: una CLASE con dos glifos UTF-8 multibyte no empareja con el grep -E
  #    de macOS en locale C, asi que se cuentan por separado con el caracter completo.
  NN=$(tail -n "+$((ANTES + 1))" "$LOG" | grep -cE '^  TC-.* (✓|✗)$')
  EJEC=$((EJEC + NN))
  echo "  ejecutados en el lote: $NN de $NSEL" | tee -a "$LOG"
  I=$((J + 1))
done
rm -f "$LISTA"

echo "" | tee -a "$LOG"
echo "  md5 de index.html al cerrar: $(md5 -q index.html | cut -c1-8)" | tee -a "$LOG"
echo "  -- TOTALES (ejecutados: $EJEC de $TOTAL)" | tee -a "$LOG"
grep -oE "RESULTADO: [0-9]+/[0-9]+" "$LOG" | awk -F'[ /]' '{ok+=$2; n+=$3} END{printf "  %d/%d\n", ok, n}' | tee -a "$LOG"
echo "  -- ROJOS" | tee -a "$LOG"
grep -E "^  TC-.*✗" "$LOG" | sed 's/^ *//' | cut -c1-110 | sort -u | tee -a "$LOG"
