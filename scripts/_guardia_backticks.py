#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Guardia de acentos graves dentro del cuerpo de los casos de scripts/test_clinico.mjs.

POR QUE EXISTE. El cuerpo de cada caso es un TEMPLATE LITERAL, asi que un acento grave
sin escapar adentro lo cierra antes de tiempo y el archivo deja de parsear con un
SyntaxError que apunta a la linea del `caso(`, no a la del culpable --decenas de lineas
mas arriba--. Es la trampa que este repositorio paga tanda tras tanda: el lote 37 la
pago NUEVE veces en una sola sesion, siempre escribiendo nombres de funcion entre
acentos graves en mis propios comentarios.

    python3 scripts/_guardia_backticks.py            # solo reporta; sale 1 si hay alguno
    python3 scripts/_guardia_backticks.py --limpiar  # los saca

/!\\ IGNORA LOS ESCAPADOS, Y ESA MITAD ES OBLIGATORIA. Hay casos --TC-15, TC-292, TC-299,
TC-477, TC-532 y una veintena mas-- que usan \\` a proposito dentro de sus comentarios, y
eso es JS valido: el escape los deja pasar como texto. Una version anterior de este
guardia no los distinguia y "limpio" 24 casos ajenos, cambiandoles el texto sin ningun
motivo; el daño se revirtio con `git checkout` y de ahi sale esta nota. Si este archivo
se vuelve a tocar, el filtro de escapados se conserva.

/!\\ Y NO REEMPLAZA A `node --check`: este guardia encuentra la causa mas comun, no
todas. Un apostrofo escapado (\\') dentro del cuerpo tambien rompe, y ese solo se ve al
CORRER el caso, porque llega al navegador como comilla y parte la cadena ahi.
"""
import io
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(AQUI, 'test_clinico.mjs')

# un caso es:  caso('TC-nnnn', '...', ` CUERPO `);   -- y tambien casoAbierto(...)
PAT = re.compile(r"(caso(?:Abierto)?\('TC-\d+',.*?, `)(.*?)(`\);)", re.S)
# cualquier par escapado se descarta ANTES de contar: \` es valido y \\ no escapa al que sigue
ESCAPADOS = re.compile(r'\\.')


def main():
    limpiar = '--limpiar' in sys.argv
    s = io.open(P, encoding='utf-8').read()
    malos = []
    limpiados = []

    def revisar(m):
        cab, cuerpo, cola = m.group(1), m.group(2), m.group(3)
        tc = re.search(r'TC-\d+', cab).group(0)
        n = ESCAPADOS.sub('', cuerpo).count('`')
        if n:
            malos.append((tc, n))
            if limpiar:
                # se saca SOLO el que no esta escapado, dejando los \` intactos
                fuera = []
                i = 0
                while i < len(cuerpo):
                    c = cuerpo[i]
                    if c == '\\' and i + 1 < len(cuerpo):
                        fuera.append(cuerpo[i:i + 2]); i += 2; continue
                    if c != '`':
                        fuera.append(c)
                    i += 1
                cuerpo = ''.join(fuera)
                limpiados.append(tc)
        return cab + cuerpo + cola

    s2 = PAT.sub(revisar, s)
    if malos:
        for tc, n in malos:
            print('  %s: %d acento(s) grave(s) SIN escapar en su cuerpo' % (tc, n))
    else:
        print('  ningun acento grave sin escapar dentro de un cuerpo de caso.')
    if limpiados:
        io.open(P, 'w', encoding='utf-8').write(s2)
        print('  limpiados: ' + ', '.join(limpiados))
    return 1 if (malos and not limpiar) else 0


if __name__ == '__main__':
    sys.exit(main())
