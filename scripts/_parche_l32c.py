#!/usr/bin/env python3
"""LOTE 32 - TAREA 5: el visor toma los rangos de los dueños que la app YA tiene.
CERO numeros nuevos. Guardian: cada ancla empareja EXACTAMENTE una vez."""
import sys, io
P='index.html'
s=io.open(P,encoding='utf-8',newline='').read()

A1="""  'pul.vmaxEp':'vp_vmax'
};
function _dopBanda(campo) {
  const k = _DOP_BANDA_DE[campo];
  if (!k) return null;
  try {
    if (typeof DCM_RANGO !== 'undefined' && DCM_RANGO[k]) return DCM_RANGO[k];
    if (typeof CHM_RANGO !== 'undefined' && CHM_RANGO[k]) return CHM_RANGO[k];
  } catch (e) {}
  return null;
}"""

B1="""  'pul.vmaxEp':'vp_vmax',
  /* ══ LOTE 32 - TAREA 5 — CUATRO CAMPOS QUE EL CAJÓN ACEPTABA SIN NINGUNA BANDA ═════════
     DECISIÓN DE MAICOL (10/12/2026), y lo que la decidió fue la medición: la orden proponía
     techos nuevos —ondas E y A en 300 cm/s, THP mitral en 660 ms, THP tricuspídeo en 570— y la
     app YA TIENE un dueño con fuente para cada uno de esos cuatro campos, todos más estrictos.
     Escribir los números nuevos habría sido un SEGUNDO dueño del mismo techo sobre el mismo
     campo, y más flojo que el primero. Así que no entra un solo número: entran cuatro cables.
     «Subir los techos en los dueños existentes» quedó declarado en `docs/PENDIENTES.md` → L32-c,
     pendiente de su decisión, y acá **no se tocó ninguno**.

     ⚠️ Y EL MOTIVO POR EL QUE `mit.pht` ESTABA AFUERA SE SOSTIENE, lo que cambia es el cable.
     La nota de arriba dice que tomaría la banda del PHT AÓRTICO —`ia_pht` [50–1500]— y que una
     mitral normal tiene un tiempo de hemipresión de 30 a 60 ms: el que rechazaba la medición
     legítima era el PISO de 50, no el techo. El dueño correcto de ese campo es
     `EM_BANDA_PLAUS.thp` = [20, 600] ms, cuyo piso es 20 justamente «porque el llenado
     restrictivo acorta la bajada de la E… y ahí el valor es real». Con ese par la objeción
     desaparece y la regla de la casa —prestar sólo donde la pregunta es la MISMA— se cumple
     campo por campo. */
  'mit.pht':'thp',              // dueño: EM_BANDA_PLAUS.thp [20,600] ms — el del campo `thp`
  'tri.thpVt':'et_thp',         // dueño: ET_CRIT.thp.banda [50,400] ms — el del campo `et_thp`
  'tri.ondaE':'dt_onda_e',      // dueño: CHM_RANGO [5,200] cm/s — ídem
  'tri.ondaA':'dt_onda_a'       // dueño: CHM_RANGO [5,200] cm/s — ídem
};
/* ⚠️ LOS DOS CAMPOS CUYO DUEÑO NO VIVE EN NINGUNA DE LAS DOS TABLAS QUE `_dopBanda` consulta.
   Se nombran uno por uno con su tabla, en vez de encadenar más respaldos genéricos: así se lee
   de dónde sale cada par sin tener que adivinar el orden de caída. La tabla se resuelve DENTRO
   de la función flecha para que este `const` no dependa de que el otro bloque `<script>` ya haya
   evaluado —la zona muerta de un `const` no da `undefined`: LANZA—. */
const _DOP_BANDA_OTRA = {
  thp:    () => (typeof EM_BANDA_PLAUS !== 'undefined' && EM_BANDA_PLAUS) ? EM_BANDA_PLAUS.thp : null,
  et_thp: () => (typeof ET_CRIT !== 'undefined' && ET_CRIT && ET_CRIT.thp) ? ET_CRIT.thp.banda : null
};
function _dopBanda(campo) {
  const k = _DOP_BANDA_DE[campo];
  if (!k) return null;
  try {
    if (typeof DCM_RANGO !== 'undefined' && DCM_RANGO[k]) return DCM_RANGO[k];
    if (typeof CHM_RANGO !== 'undefined' && CHM_RANGO[k]) return CHM_RANGO[k];
    const otra = _DOP_BANDA_OTRA[k];
    if (otra) { const b = otra(); if (b) return b; }
  } catch (e) {}
  return null;
}"""

n=s.count(A1)
if n!=1: sys.exit('ABORTA: ancla empareja %d veces'%n)
s=s.replace(A1,B1,1)
io.open(P,'w',encoding='utf-8',newline='').write(s)
print('OK: TAREA 5 aplicada (4 cables, 0 numeros nuevos)')
