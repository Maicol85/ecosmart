(async () => {
  const R = {}; const esp = ms => new Promise(r => setTimeout(r, ms));
  let visto = 0;
  const centinela = () => { visto++; };
  try { showTab('informe'); } catch (e) {}
  await esp(200);
  /* CONTROL: con nada abierto, el centinela ve el Escape */
  document.addEventListener('keydown', centinela, false);
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  await esp(60);
  R.control = visto;
  /* las cuatro capas que de verdad abren, y el cierre que hoy hace TC-1091 */
  try { avisoProp('p', 'p'); } catch (e) {}
  try { _medCalPedirVel('m'); } catch (e) {}
  try { _vPickerLoop(_vistaA, [{ nombre: 'a.dcm', cuadros: 4 }]); } catch (e) {}
  try { preguntaProp('p', ['p'], 'Si'); } catch (e) {}
  await esp(200);
  R.capas = document.querySelectorAll('[data-cine-capa]').length;
  try { const ok = document.getElementById('med-info-ok'); if (ok) ok.click(); } catch (e) {}
  Array.prototype.forEach.call(document.querySelectorAll('[data-cine-capa]'), n => {
    const b = n.querySelector('button'); if (b) { try { b.click(); } catch (e) {} } });
  await esp(250);
  R.capasTras = document.querySelectorAll('[data-cine-capa]').length;
  document.querySelectorAll('[data-cine-capa]').forEach(n => n.remove());
  /* cuantos Escape se come lo que quedo vivo */
  visto = 0;
  for (let i = 0; i < 5; i++) {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await esp(60);
  }
  R.vioDe5 = visto;
  document.removeEventListener('keydown', centinela, false);
  return R;
})()
