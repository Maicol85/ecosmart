/* Cuerpo de la sonda de capturas del lote 24. Vive aparte a proposito: los acentos graves son
   codigo aca y no se escapan por el template literal de la sonda. Sin un dato de ningun
   paciente: los nombres son sembrados. */
async function cuerpo(page, anchoCelda) {
  return await page.evaluate((cel) => {
    // Semilla: ocho slots con una imagen de un pixel, y el ancho de celda que la orden pide.
    const px = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACwAAAAAAQABAAACAkQBADs=';
    imgSlotCount = 8;
    imgSlots = [];
    for (let i = 0; i < 8; i++) imgSlots.push({ dataURL: px, label: 'Imagen ' + (i + 1), noPdf: i % 2 === 1 });
    const g = document.getElementById('img-grid');
    if (g) g.style.gridTemplateColumns = 'repeat(auto-fill, minmax(' + cel + 'px, 1fr))';
    try { imgRender(); } catch (e) {}
    try { imgPdfRender(); } catch (e) {}
    const c = g ? g.querySelector('.img-slot') : null;
    return { celdas: g ? g.querySelectorAll('.img-slot').length : 0, w: c ? Math.round(c.getBoundingClientRect().width) : 0 };
  }, anchoCelda);
}
module.exports = { cuerpo };
