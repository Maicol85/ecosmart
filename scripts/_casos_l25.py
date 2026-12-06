#!/usr/bin/env python3
r"""Inserta los casos del lote 25 en scripts/test_clinico.mjs, con guardian.

/!\ EL GUARDIAN NO ES DECORACION. El cuerpo de un caso es un TEMPLATE LITERAL, asi que un acento
grave de mas -incluso dentro de un comentario mio- cierra la cadena antes de tiempo, y lo que queda
a veces es JS VALIDO: `node --check` pasa y el caso queda registrado con un numero en vez de una
funcion. El runner lo reporta como «el caso no declara NINGUNA condicion». Es lo que PANT-31 pago
con una corrida entera, y por eso aca se cuentan los acentos graves del cuerpo y se ABORTA antes de
escribir nada si no son exactamente CERO -los dos que cada caso necesita los pone este script-.
/!\ Y SE VERIFICA QUE LA COLA DEL RUNNER SIGA DESPUES DEL ULTIMO CASO: insertar «antes del proximo
caso()» sobre el ultimo se lleva puesto el try/catch que cierra Chrome, y el sintoma es un suite que
corre, no imprime nada y sale con codigo 0 — el peor rojo posible, porque parece verde. Lo pago PR6.
"""
import io, os, sys, re

RAIZ = '/Users/maicoldossantos/Desktop/APLICACIONES/ecosmart'
RUNNER = os.path.join(RAIZ, 'scripts', 'test_clinico.mjs')
FUENTE = sys.argv[1]
AG = chr(96)                      # el acento grave, construido y no escrito

txt = io.open(FUENTE, encoding='utf-8').read()
bloques = re.findall(r'@@CASO@@(TC-[0-9]+)@@(.*?)@@\n(.*?)@@FIN@@', txt, re.S)
assert bloques, 'no se encontro ningun caso en ' + FUENTE
print('casos en la fuente: %d' % len(bloques))

for cid, nom, cuerpo in bloques:
    n = cuerpo.count(AG)
    assert n == 0, 'GUARDIAN: %s trae %d acento(s) grave(s) en su cuerpo. Abortado.' % (cid, n)
    assert '@@' not in cuerpo, 'GUARDIAN: %s trae un marcador @@ en su cuerpo' % cid
print('guardian: cero acentos graves en los %d cuerpos' % len(bloques))

s = io.open(RUNNER, encoding='utf-8').read()
orig = s
for cid, nom, cuerpo in bloques:
    assert ("caso('" + cid + "'") not in s, 'GUARDIAN: %s ya existe en el runner' % cid

# el ancla: el ultimo caso del archivo. Se inserta DESPUES de el, antes de la cola.
m = list(re.finditer(r"\ncaso\('TC-[0-9]+'", s))
assert m, 'no se encontro ningun caso() en el runner'
ult = m[-1].start()
# el final de ese caso: la linea que es exactamente el acento grave mas `);`. NO es `});`:
# el cuerpo es un template literal, asi que el caso cierra con AG + ');'. Medido en el runner.
cierre = '\n' + AG + ');\n'
fin = s.find(cierre, ult)
assert fin > 0, 'no se encontro el cierre del ultimo caso'
corte = fin + len(cierre)
cola = s[corte:]
assert 'cdp.close()' in cola, 'GUARDIAN: la cola del runner no esta despues del ultimo caso'

nuevo = ''
for cid, nom, cuerpo in bloques:
    nuevo += "\ncaso('" + cid + "', '" + nom.replace("'", "\\'") + "', " + AG + "\n" + cuerpo + AG + ");\n"

s = s[:corte] + nuevo + cola
io.open(RUNNER, 'w', encoding='utf-8').write(s)
print('insertados %d caso(s). delta bytes: %d' % (len(bloques), len(s) - len(orig)))
