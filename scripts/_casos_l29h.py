#!/usr/bin/env python3
"""Lote 29 - TC-1162 tenia que caer por CONDICION y caia por EXCEPCION. MISMO GUARDIAN.

El A/B contra el arbol base lo destapo: el caso llamaba a _thpPorPendiente sin guarda, asi que
contra un arbol que no lo trae tiraba un ReferenceError -- y el arnes publica la excepcion y
DESCARTA las condiciones que ya se habian empujado. Una excepcion no dice QUE fallo, que es lo
que esta casa exige de un A/B. Con la guarda y su denominador declarado, el caso cae por sus
condiciones y se lee el motivo.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
R = []

R.append(('1162-guarda',
  """      const r0 = _medRegs()[0];
      const esp = _thpPorPendiente(Math.abs(_dcmImgVelocidadEn(r0, eA.y)), 0,
                                   Math.abs(_dcmImgVelocidadEn(r0, eB.y)),
                                   _dcmImgMsEntre(r0, eA.x, eB.x));""",
  """      const r0 = _medRegs()[0];
      /* /!\\ LA GUARDA ES PARA EL A/B, Y EL A/B LA DESTAPO: contra un arbol que no trae la cuenta
         esto tiraba un ReferenceError, y el arnes publica la excepcion y DESCARTA las condiciones
         que ya se empujaron -- o sea que el caso caia sin decir QUE fallo. */
      const hayCuenta = (typeof window._thpPorPendiente === 'function');
      ex.push(['DENOMINADOR: este arbol trae el dueno unico de la cuenta del THP', hayCuenta,
        hayCuenta ? 'si' : 'no existe _thpPorPendiente']);
      const esp = hayCuenta
        ? _thpPorPendiente(Math.abs(_dcmImgVelocidadEn(r0, eA.y)), 0,
                           Math.abs(_dcmImgVelocidadEn(r0, eB.y)),
                           _dcmImgMsEntre(r0, eA.x, eB.x))
        : { ok: false, thp: null };"""))

R.append(('1162-redon',
  """      const redon = String(Math.round(Number(vAo)));""",
  """      const redon = (vAo == null || !isFinite(Number(vAo))) ? 'x' : String(Math.round(Number(vAo)));"""))


def main():
    s = io.open(P, encoding='utf-8').read()
    fallo = False
    for nombre, viejo, nuevo in R:
        n = s.count(viejo)
        if n != 1:
            sys.stderr.write('ABORTA: "%s" aparece %d veces\n' % (nombre, n))
            fallo = True
            continue
        if '`' in nuevo:
            sys.stderr.write('GUARDIAN: acento grave en "%s"\n' % nombre)
            fallo = True
            continue
        s = s.replace(viejo, nuevo, 1)
    if fallo:
        sys.stderr.write('NADA SE ESCRIBIO.\n')
        return 1
    io.open(P, 'w', encoding='utf-8').write(s)
    print('OK: %d correccion(es)' % len(R))
    return 0


sys.exit(main())
