#!/usr/bin/env python3
"""Barrido de mutaciones del lote 48 -- guardar sin duplicar.

Corre SIEMPRE en un worktree aparte y NUNCA sobre el arbol vivo: el md5 del vivo se mide
antes y despues y el barrido aborta si cambio. Cada mutacion revierte una pieza del lote
-- o aplica el arreglo DE MAS-- y tiene que poner en rojo el caso que le toca.
"""
import hashlib, os, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def md5(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()

# (nombre, ancla, reemplazo, caso que tiene que caer, por que)
MUT = [
 # ── PUNTO 1 · el atado ──────────────────────────────────────────────────────────────────
 ('M01 revierte el atado del guardado NUEVO (volvia a quedar en null)',
  "      if (_ok) { window._ettEditandoId = nuevoInforme.id; _guardLimpioTrasGuardar();",
  "      if (_ok) { window._ettEditandoId = null; _guardLimpioTrasGuardar();",
  'TC-1235', '(A2): el estudio nuevo queda sin ficha y el guardado siguiente duplica'),

 ('M02 revierte el atado de «Reescribir»',
  "        if (_okO) { window._ettEditandoId = _reg.id; _guardLimpioTrasGuardar();",
  "        if (_okO) { window._ettEditandoId = null; _guardLimpioTrasGuardar();",
  'TC-1235', '(D2): tras reescribir la app se olvida de la ficha'),

 ('M03 revierte el atado de «Guardar como segundo estudio»',
  "        if (_okN) { window._ettEditandoId = nuevoInforme.id; _guardLimpioTrasGuardar();",
  "        if (_okN) { window._ettEditandoId = null; _guardLimpioTrasGuardar();",
  'TC-1235', '(E2): el atado no pasa a la ficha nueva'),

 ('M04 el atado se escribe aunque el guardado FALLE',
  "      if (_ok) { window._ettEditandoId = nuevoInforme.id; _guardLimpioTrasGuardar();",
  "      window._ettEditandoId = nuevoInforme.id;\n      if (_ok) { _guardLimpioTrasGuardar();",
  'TC-1238', '(D3): queda atado a una ficha que no existe'),

 # ── PUNTO 2 · la pregunta unica ─────────────────────────────────────────────────────────
 ('M05 revierte la pregunta: vuelve a salir SOLO con el estudio abierto desde Guardados',
  "  const _fIdx = _hayPaciente ? _guardFichaIdx(informes, nuevoInforme) : -1;",
  "  const _fIdx = (_hayPaciente && window._ettEditandoId != null)\n    ? informes.findIndex(x => x && x.id === window._ettEditandoId) : -1;",
  'TC-1236', '(A3): con el atado retirado por M01 volverian a quedar tres fichas'),

 ('M06 la pregunta deja de mirar el mismo paciente y la misma fecha',
  "    const m = _dupIndice(informes);\n    const r = _dupBuscar(m, inf);\n    return (typeof r === 'number' && r >= 0) ? r : -1;",
  "    return -1;",
  'TC-1236', '(A3): un estudio nuevo guardado dos veces vuelve a duplicar'),

 ('M07 DE MAS: pregunta tambien con un paciente DISTINTO de la misma fecha',
  "function _guardFichaIdx(informes, inf) {\n  try {",
  "function _guardFichaIdx(informes, inf) {\n  try {\n    if ((informes || []).length) return 0;",
  'TC-1236', '(B1): preguntaria sobre la ficha de otra persona'),

 ('M08 «Cancelar» deja de ser inocuo: tambien guarda',
  "    ov2.querySelector('#save-cancel').onclick=()=>{ ov2.remove(); if (onDone) onDone(false); };",
  "    ov2.querySelector('#save-cancel').onclick=()=>{ ov2.remove();\n      informes.unshift(nuevoInforme); _guardarConSemaforo(informes, k => { if (onDone) onDone(k); }); };",
  'TC-1235', '(C1): cancelar cambiaria la base'),

 ('M09 «Reescribir» deja de conservar el uuid — desconecta las imagenes',
  "        uuid: _uuidValido(informes[idx].uuid) ? informes[idx].uuid : nuevoInforme.uuid };",
  "        uuid: nuevoInforme.uuid };",
  'TC-1235', '(D1): las imagenes del estudio quedan colgadas de un uuid que ya no esta'),

 ('M10 «Reescribir» deja de conservar el estudioId — mata el QR ya impreso',
  "        estudioId: informes[idx].estudioId || nuevoInforme.estudioId,",
  "        estudioId: nuevoInforme.estudioId,",
  'TC-1235', '(D1): el QR de un PDF entregado deja de resolver'),

 ('M11 «Guardar como segundo estudio» pasa a pisar en vez de agregar',
  "    ov2.querySelector('#save-new').onclick=()=>{\n      ov2.remove();\n      informes.unshift(nuevoInforme);",
  "    ov2.querySelector('#save-new').onclick=()=>{\n      ov2.remove();\n      informes[_fIdx] = nuevoInforme;",
  'TC-1235', '(E1): no quedarian dos fichas'),

 ('M12 se pierde la guarda de «otro paciente»: el atado sobrevive al cambio de paciente',
  "  if (inf && !_dupMismoPaciente(informes[i], inf)) { window._ettEditandoId = null; return -1; }",
  "",
  'TC-1236', '(C3): «Reescribir» pisaria la ficha del paciente anterior con los datos del nuevo'),

 ('M13 la guarda de «otro paciente» compara cadenas en vez de identidad',
  "  if (inf && !_dupMismoPaciente(informes[i], inf)) { window._ettEditandoId = null; return -1; }",
  "  if (inf && String(informes[i].nombre) !== String(inf.nombre)) { window._ettEditandoId = null; return -1; }",
  'TC-1236', '(D1): corregir una tilde soltaria el atado y duplicaria la ficha'),

 ('M14 el atado deja de verificar que la ficha siga en la base',
  "  if (i < 0) { window._ettEditandoId = null; return -1; }",
  "  if (i < 0) { return 0; }",
  'TC-1235', '(C1/D1): ofreceria reescribir una ficha que no existe'),

 # ── PUNTO 3 · el aviso de otra fecha ────────────────────────────────────────────────────
 ('M15 saca el aviso de que el paciente ya tiene estudios en otra fecha',
  "                 if (_otras && _otras.n > 0) _guardAvisoOtraFecha(_otras.n, _otras.ultima); }",
  "                 }",
  'TC-1237', '(B2): el medico no se entera de que ese paciente ya estaba'),

 ('M16 el aviso cuenta tambien los estudios de la MISMA fecha',
  "    const prev = (informes || []).filter(x => x && x.id !== inf.id\n                                           && String(x.fecha_estudio || '').trim() !== f\n                                           && _dupMismoPaciente(x, inf));",
  "    const prev = (informes || []).filter(x => x && x.id !== inf.id\n                                           && _dupMismoPaciente(x, inf));",
  'TC-1237', '(A3): contaria la ficha que la pregunta del punto 2 ya cubre'),

 ('M17 el aviso cuenta al homonimo con otro documento',
  "                                           && _dupMismoPaciente(x, inf));",
  "                                           && String(x.nombre||'') === String(inf.nombre||''));",
  'TC-1237', '(A2): le diria al medico que su paciente tiene estudios que son de otra persona'),

 ('M18 el aviso se calcula DESPUES de insertar, asi que se cuenta a si mismo',
  "    const _otras = _hayPaciente ? _guardOtrasFechas(informes, nuevoInforme) : null;",
  "    const _otras = _hayPaciente ? _guardOtrasFechas(informes, { id: -1, nombre: nuevoInforme.nombre, ci: nuevoInforme.ci, fecha_estudio: '' }) : null;",
  'TC-1237', '(C1): avisaria sobre un paciente sin fichas previas'),

 # ── PUNTO 4 · la marca de cambios ───────────────────────────────────────────────────────
 ('M19 revierte la condicion de «Nuevo estudio»: vuelve a preguntar siempre',
  "  if (!_guardHayCambios()) { neContinuarSinGuardar(); return; }\n  _neAbrir('nuevo');",
  "  _neAbrir('nuevo');",
  'TC-1238', '(A5): el cartel vuelve a salir sobre un estudio recien guardado'),

 ('M20 DE MAS: «Nuevo estudio» deja de preguntar aunque se haya tocado un campo',
  "function _guardHayCambios() {\n  try {\n    if (_guardSucio) return true;",
  "function _guardHayCambios() {\n  try {\n    return false;\n    if (_guardSucio) return true;",
  'TC-1238', '(B4): se perderia trabajo sin avisar'),

 ('M21 la marca se limpia ANTES de saber si el guardado funciono',
  "      if (_ok) { window._ettEditandoId = nuevoInforme.id; _guardLimpioTrasGuardar();",
  "      _guardLimpioTrasGuardar();\n      if (_ok) { window._ettEditandoId = nuevoInforme.id;",
  'TC-1238', '(D2): un guardado fallido dejaria «Nuevo estudio» borrando sin preguntar'),

 ('M22 el listener deja de filtrar: cualquier campo del documento cuenta',
  "    if (_CAMPOS_FUERA_DEL_ESTUDIO.test(el.id)) return false;\n    return true;",
  "    return true;",
  'TC-1238', '(C1): mover un ajuste de Config contaria como tocar el estudio'),

 ('M23 el listener se desengancha: nada vuelve a prender la marca',
  "  document.addEventListener('input', _guardSucioDesdeEvento, true);\n  document.addEventListener('change', _guardSucioDesdeEvento, true);",
  "",
  'TC-1238', '(B3): editar un campo no volveria a activar el aviso'),

 ('M24 «Nuevo estudio» deja de limpiar la marca, asi que cruza de estudio a estudio',
  "  if (typeof _guardLimpioTrasGuardar === 'function') { try { _guardLimpioTrasGuardar(); } catch (e) {} }",
  "",
  'TC-1238', '(A5): el estudio nuevo arrancaria con la marca del anterior'),

 ('M25 la marca deja de mirar las imagenes',
  "    if (typeof _imgEditado !== 'undefined' && _imgEditado) return true;",
  "",
  'TC-1238', '(A1): tocar solo imagenes no contaria como cambio'),

 # ── LA NORMALIZACION ────────────────────────────────────────────────────────────────────
 ('M26 revierte la normalizacion del nombre (vuelve a minusculas a secas)',
  "function _dupNombreNorm(s) {\n  return String(s == null ? '' : s)\n    .normalize('NFD').replace(/[\\u0300-\\u036f]/g, '')\n    .replace(/[\\s\\u00a0]+/g, ' ')\n    .trim().toLowerCase();\n}",
  "function _dupNombreNorm(s) {\n  return String(s == null ? '' : s).trim().toLowerCase();\n}",
  'TC-1239', '(A1/B1/C1): la tilde y el espacio doble vuelven a ser tres pacientes'),

 ('M27 la normalizacion se come tambien los espacios, no solo los repetidos',
  "    .replace(/[\\s\\u00a0]+/g, ' ')\n    .trim().toLowerCase();",
  "    .replace(/[\\s\\u00a0]+/g, '')\n    .trim().toLowerCase();",
  'TC-1239', '(A2): dos nombres distintos podrian normalizar igual'),

 ('M28 la clave de nombre deja de usar el dueno y vuelve a su copia',
  "  let nom = _dupNombreNorm(i.nombre);",
  "  let nom = String(i.nombre || '').trim().toLowerCase();",
  'TC-1239', '(B1): la clave se separa del dueno y las dos opiniones divergen'),

 ('M29 DE MAS: la regla del documento se rompe y los homonimos se unen',
  "  if (ca && cb) return da === db;",
  "  if (ca && cb) return true;",
  'TC-1239', '(D1): dos pacientes con documentos distintos pasarian por uno'),

 ('M30 el documento deja de normalizarse',
  "  let ci = _dupDocNorm(i.ci);",
  "  let ci = String(i.ci || '').trim();",
  'TC-1239', '(A3/C3): un documento con puntos deja de encontrar al mismo sin ellos'),
]

def main():
    vivo = os.path.join(RAIZ, 'index.html')
    antes = md5(vivo)
    wt = tempfile.mkdtemp(prefix='l48mut-')
    shutil.rmtree(wt, ignore_errors=True)
    subprocess.run(['git', '-C', RAIZ, 'worktree', 'add', '-f', '--detach', wt],
                   check=True, capture_output=True)
    try:
        shutil.copy(vivo, os.path.join(wt, 'index.html'))
        shutil.copy(os.path.join(RAIZ, 'scripts', 'test_clinico.mjs'),
                    os.path.join(wt, 'scripts', 'test_clinico.mjs'))
        orig = open(os.path.join(wt, 'index.html'), encoding='utf-8').read()
        muertas = sobrevivio = 0
        solo = sys.argv[1] if len(sys.argv) > 1 else None
        for nom, anc, rep, caso, por in MUT:
            if solo and not nom.startswith(solo):
                continue
            n = orig.count(anc)
            if n != 1:
                print('  %-66s ANCLA %s (%d)' % (nom, 'AUSENTE' if n == 0 else 'AMBIGUA', n))
                sobrevivio += 1
                continue
            open(os.path.join(wt, 'index.html'), 'w', encoding='utf-8').write(orig.replace(anc, rep, 1))
            r = subprocess.run(['node', 'scripts/test_clinico.mjs', '--solo', caso],
                               cwd=wt, capture_output=True, text=True)
            sal = r.stdout + r.stderr
            if 'RESULTADO' not in sal:
                print('  %-66s NO CORRIO' % nom)
                sobrevivio += 1
            elif '\u2717' in sal or 'CON FALLAS' in sal:
                print('  %-66s MUERTA   (%s %s)' % (nom, caso, por))
                muertas += 1
            else:
                print('  %-66s SOBREVIVIO (%s quedo verde)' % (nom, caso))
                sobrevivio += 1
        open(os.path.join(wt, 'index.html'), 'w', encoding='utf-8').write(orig)
        print('')
        print('  %d muertas / %d sobrevivieron' % (muertas, sobrevivio))
    finally:
        subprocess.run(['git', '-C', RAIZ, 'worktree', 'remove', '--force', wt],
                       capture_output=True)
        shutil.rmtree(wt, ignore_errors=True)
    despues = md5(vivo)
    print('  md5 del arbol vivo: %s -> %s  %s' % (antes, despues,
          'intacto' if antes == despues else '*** CAMBIO: ABORTAR ***'))
    return 0 if antes == despues else 2

sys.exit(main())
