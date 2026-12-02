/* Cuerpo de `_probe_l23anchos.mjs`. En su propio archivo a proposito: asi los acentos graves
   son codigo y no caracteres que cierran un template literal. */
(async () => {
  const esp = ms => new Promise(r => setTimeout(r, ms));
  const o = {};
  const txt = n => String((n && n.textContent) || '');
  try { sessionStorage.setItem('ett_auth', '1'); } catch (e) {}
  try { if (typeof cerrarAvisoEco === 'function') cerrarAvisoEco(); } catch (e) {}
  const lo = document.getElementById('login-overlay'); if (lo) lo.style.display = 'none';
  /* ⚠️ EL TEMA DE ESTA APP NO ES `prefers-color-scheme`: es la clase `light-mode` que pone
     `loadTheme()` leyendo `localStorage.ett_theme`. La sonda lo SIEMBRA y DEVUELVE cual quedo
     puesto — es el hallazgo de metodo de PANT-34, que midio dos veces el tema oscuro. */
  /* ⚠️ LOS VALORES SON `light` Y `dark`, Y LA CLASE VA EN `documentElement` Y NO EN `body`:
     medido, `loadTheme` hace `document.documentElement.classList.add('light-mode')`. La primera
     corrida de esta sonda midio DOS VECES el tema oscuro por mirar el `body`. */
  try { localStorage.setItem('ett_theme', TEMA);
        if (typeof loadTheme === 'function') loadTheme(); } catch (e) {}
  o.tema = document.documentElement.classList.contains('light-mode') ? 'dia' : 'noche';
  window.__clnkBaseTest = BASE;
  window.toast = function () {}; window.alert = function () {};
  window.confirm = function () { return true; };
  const CTRL = async b => {
    const r = await fetch(BASE + '/_control', { method: 'POST',
      headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
    return r.json();
  };
  try { localStorage.setItem('ett_view_mode', 'avanzado');
        if (typeof applyViewMode === 'function') applyViewMode(); } catch (e) {}
  try { localStorage.removeItem('ett_ceibolink_token'); clnkToggle(true); } catch (e) {}
  /* Dos direcciones -el cable y el Wi-Fi-, que es el caso que mas ocupa en pantalla. */
  await CTRL({ reset: true, version: '1.5.1', equipos: 2,
    conexion: { puerto_dicom: 4242, aet_puente: 'PUENTE', direcciones: [
      { direccion: '192.168.50.10', interfaz: 'en7', probable: true, tipo: 'cable', enlace: true,
        mascara: '255.255.255.0',
        ecografo: { ip: '192.168.50.11', mascara: '255.255.255.0', puerta: '192.168.50.10',
                    nota: 'La puerta de enlace solo hace falta si el ecografo no te deja guardar sin ella: pone la direccion de esta computadora. No es una salida a internet y no hace falta ningun router.' },
        destino: { aet: 'PUENTE', puerto: 4242, direccion: '192.168.50.10' } },
      { direccion: '10.20.30.40', interfaz: 'en0', probable: false, tipo: 'wifi', enlace: true,
        mascara: '255.255.0.0',
        ecografo: { ip: '10.20.30.41', mascara: '255.255.0.0', puerta: '10.20.30.40',
                    nota: 'La puerta de enlace solo hace falta si el ecografo no te deja guardar sin ella.' },
        destino: { aet: 'PUENTE', puerto: 4242, direccion: '10.20.30.40' } }],
      aviso: null, carpeta_compartida: null } });
  showTab('config'); if (window.cfgOnShow) cfgOnShow();
  await esp(700);
  /* ⚠️ EL GLOBO DEL CODIGO SE MIDE **ANTES** DE VINCULAR, que es cuando su bloque se ve: su
     ranura vive dentro de «Vincular este navegador», y `clnkRender` esconde ese bloque en
     cuanto hay token. Medirlo despues daria «SIN NODO» — que es la conducta CORRECTA, pero
     entonces el 44x44 no se mide en ninguna parte. */
  const gc0 = document.querySelector('[data-vinfo="clnk-codigo"]');
  o.globoCodigoSinVincular = gc0
    ? Math.round(gc0.getBoundingClientRect().width) + 'x' +
      Math.round(gc0.getBoundingClientRect().height)
    : 'SIN NODO';
  const cod = document.getElementById('cfg-clnk-codigo');
  if (cod) { cod.value = CODIGO; cod.dispatchEvent(new Event('input', { bubbles: true }));
             await clnkVincular(); }
  await esp(1200);
  o.vinculado = clnkVinculado();
  if (!o.vinculado) { o.err = 'no se pudo vincular'; return o; }
  try { window._clnkConexFirma = ''; window._clnkEqFirma = ''; } catch (e) {}
  await clnkLeerEstado(true);
  await esp(900);
  const det = document.getElementById('cfg-clnk-det-conexion');
  if (det) { try { det.open = true; } catch (e) {} }
  const dq = document.getElementById('cfg-clnk-det-equipos');
  if (dq) { try { dq.open = true; } catch (e) {} }
  await esp(200);

  /* ── la tarjeta y sus bloques ────────────────────────────────────────────────────────── */
  const c = document.getElementById('cfg-clnk-conexion');
  const secs = c ? Array.prototype.slice.call(c.querySelectorAll('[data-clnk-q1-dir]')) : [];
  o.secciones = secs.length;
  o.bloques = c ? c.querySelectorAll('[data-clnk-bloque]').length : -1;
  const dentro = n => { if (!n) return false;
    const r = n.getBoundingClientRect();
    return r.left >= -1 && r.right <= window.innerWidth + 1 && r.width > 0; };
  o.bloquesDentro = c ? Array.prototype.filter.call(
    c.querySelectorAll('[data-clnk-bloque]'), dentro).length : -1;
  /* el ancho de un bloque y de la tarjeta */
  const b1 = c ? c.querySelector('[data-clnk-bloque="ecografo"]') : null;
  o.anchoBloque = b1 ? Math.round(b1.getBoundingClientRect().width) : -1;
  const card = document.getElementById('cfg-card-clnk');
  o.anchoTarjeta = card ? Math.round(card.getBoundingClientRect().width) : -1;

  /* ── el panel de comprobacion ───────────────────────────────────────────────────────── */
  const bf = document.getElementById('cfg-clnk-comprob-fila');
  o.botonVisible = !!(bf && bf.getBoundingClientRect().width > 0);
  const bb = document.getElementById('cfg-clnk-comprob-btn');
  o.botonAlto = bb ? Math.round(bb.getBoundingClientRect().height) : -1;
  o.botonDentro = dentro(bb);
  if (bb) bb.click();
  await esp(1300);
  const p = document.getElementById('cfg-clnk-comprob');
  const pasos = p ? Array.prototype.slice.call(p.querySelectorAll('[data-clnk-paso]')) : [];
  o.pasos = pasos.length;
  o.simbolos = pasos.map(x => x.getAttribute('data-clnk-paso-simbolo')).join('');
  o.pasosDentro = pasos.filter(dentro).length;
  o.conteo = p ? txt(p.querySelector('[data-clnk-comprob-conteo]')) : '';

  /* ── los cuatro globos: 44x44 y dentro de la pantalla ───────────────────────────────── */
  o.globos = {};
  ['clnk-ping', 'clnk-codigo', 'clnk-cuarentena', 'clnk-puerta'].forEach(k => {
    const g = document.querySelector('[data-vinfo="' + k + '"]');
    if (!g) { o.globos[k] = 'SIN NODO'; return; }
    const r = g.getBoundingClientRect();
    o.globos[k] = Math.round(r.width) + 'x' + Math.round(r.height) +
                  (dentro(g) ? '' : ' FUERA');
  });

  /* ── el contraste del simbolo de cada estado, con el dueno que esta casa ya tiene ───── */
  const lum = cl => {
    const m = String(cl).match(/[0-9]+([.][0-9]+)?/g) || [];
    const f = m.slice(0, 3).map(x => { const v = Number(x) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
  };
  const contr = (a, b) => { const la = lum(a), lb = lum(b);
    return Math.round(((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)) * 100) / 100; };
  const fondo = p ? getComputedStyle(p.querySelector('[data-clnk-comprob]')).backgroundColor
                  : 'rgb(0,0,0)';
  o.contraste = {};
  pasos.forEach(x => {
    const e = x.getAttribute('data-clnk-paso-estado');
    if (o.contraste[e]) return;
    o.contraste[e] = contr(getComputedStyle(x.querySelector('span')).color, fondo);
  });
  o.peorContraste = Math.min.apply(null, Object.keys(o.contraste).map(k => o.contraste[k]));

  /* ── textos recortados y desplazamiento horizontal ──────────────────────────────────── */
  let rec = 0;
  if (c) Array.prototype.forEach.call(c.querySelectorAll('code, span, div, li, b'), n => {
    if (n.children.length) return;
    if (n.scrollWidth > n.clientWidth + 1 && n.clientWidth > 0) rec++;
  });
  if (p) Array.prototype.forEach.call(p.querySelectorAll('code, span, div, li, b'), n => {
    if (n.children.length) return;
    if (n.scrollWidth > n.clientWidth + 1 && n.clientWidth > 0) rec++;
  });
  o.recortados = rec;
  o.scrollXdoc = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  /* ── y los chips de siempre, que esta tanda no toca ─────────────────────────────────── */
  o.chips = c ? c.querySelectorAll('[data-clnk-copiar]:not([data-clnk-copiar-rot])').length : -1;
  return o;
})()
