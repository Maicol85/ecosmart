/* Siembra: un cineloop y una segunda vista. Archivo aparte por los acentos graves. */
(() => {
  const jpg = new Uint8Array([255,216,255,217]);
  const R2D = { ux:3, uy:3, dx:0.05, dy:0.05, x0:0, y0:0, x1:600, y1:500, tipo:1 };
  const mk = (n,c) => ({ nombre:n, cuadros:(c||1),
    d:{ frags: Array.from({length:(c||1)}, () => jpg), cols:600, filas:500, msCuadro:40, regiones:[R2D] } });
  _cineAbrir([mk('L1.dcm', 8)], 'bib');
  const r = { abrio: true };
  try {
    const cont = document.getElementById('cine-paneles');
    const VB = _vNueva('b-','B'); _vMontarPanel(cont,'b-'); _vistaB = VB; _vCablear(VB);
    VB.datos = { loops: [mk('L2.dcm', 6)], i:0, cuadro:0, timer:null };
    _vActivarMedicion(VB);
    r.dosVistas = _vTodas().length;
  } catch (e) { r.errB = e.message; }
  try { document.getElementById('cine-medir').click(); } catch (e) {}
  return r;
})()
