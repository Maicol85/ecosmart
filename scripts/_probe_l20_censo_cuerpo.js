/* LOTE 20 - el censo de controles con id, en los dos arboles.
   /!\ TRAE SU DETECTOR DE QUE SON DOS ARBOLES: sin el, dos corridas sobre el MISMO archivo dan
   numeros identicos y eso se lee igual que un control negativo bien hecho -es el defecto que
   PANT-37 pago con `_probe_ec2dos.mjs`-. Lo que lo delata son los TRES botones de este lote. */
(() => {
  const q = (s) => Array.prototype.slice.call(document.querySelectorAll(s));
  const hay = (id) => !!document.getElementById(id);
  return {
    conId:     q('input[id], select[id], textarea[id], button[id]').length,
    inputs:    q('input[id]').length,
    selects:   q('select[id]').length,
    textareas: q('textarea[id]').length,
    botones:   q('button[id]').length,
    labMap:    (typeof LAB_XLS_MAP === 'object' && LAB_XLS_MAP) ? Object.keys(LAB_XLS_MAP).length : -1,
    globos:    (typeof VINFO === 'object' && VINFO) ? Object.keys(VINFO).length : -1,
    /* el detector: los tres del lote 20 */
    esteArbol: {
      volverFijo:  hay('cine-volver-fijo'),
      hdrFs:       hay('cine-hdr-cine-fs'),
      visorSlot:   hay('img-visor-slot'),
      fnOcultar:   typeof cineOcultar === 'function',
      fnVolverSync: typeof cineVolverSync === 'function',
    },
  };
})()
