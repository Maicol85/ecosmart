#!/usr/bin/env python3
"""Lote 29 - los CUATRO casos maduros que la SUITE COMPLETA puso en rojo. MISMO GUARDIAN.

Los cuatro son CONSECUENCIA AUTORIZADA del lote, y ninguno es un defecto del producto: los cuatro
afirmaban un INVENTARIO o un CONTEO que esta tanda cambia a proposito. Ninguna condicion se
afloja; TRES quedan MAS FUERTES, porque ahora nombran lo nuevo explicitamente.

Y los cuatro los destapo la SUITE COMPLETA y no el A/B ni la lectura, que es la razon por la que
esta casa la corre entera antes de cerrar.
"""
import io, sys

P = 'scripts/test_clinico.mjs'
R = []


def Q(nombre, viejo, nuevo):
    R.append((nombre, viejo, nuevo))


# ── TC-262: el inventario exhaustivo de filas gana la del TDE tricuspideo ──────────────────
Q('262-inventario',
  """        tri: ["Onda S' tricuspídeo",'TRIV (TDI)','Vmax IT','G. Máx AD-VD',
              'VTI diastólico tricuspídeo','Gradiente medio ET','THP tricuspídeo',
              'Vmax ET','Grad Máx ET','Diam VCI'],""",
  """        /* ADAPTADO EN EL LOTE 29 (TAREA 3): la tricuspide gana su fila «TDE», que antes NO
           existia en el visor -- su campo en el informe, dt_tde, ya existia-. Es consecuencia
           autorizada y la lista es exhaustiva por los DOS lados, asi que se pone roja tanto si
           esa fila desaparece como si aparece otra que nadie declaro. El rotulo es «TDE», el
           MISMO que el de la mitral: la app los llama igual en las dos valvulas y lo que los
           distingue es la tabla en la que esta la fila, igual que «Vena contracta». */
        tri: ["Onda S' tricuspídeo",'TRIV (TDI)','Vmax IT','G. Máx AD-VD',
              'VTI diastólico tricuspídeo','Gradiente medio ET','THP tricuspídeo','TDE',
              'Vmax ET','Grad Máx ET','Diam VCI'],""")

# ── TC-1121: los pares declarados pasan de 33 a 34 ─────────────────────────────────────────
Q('1121-A1',
  """      ex.push(['(A1) los campos de los 33 pares declarados EXISTEN en el formulario',
        Object.keys(_MED_APP_DECL).length === 33 && faltan.length === 0,
        'n=' + Object.keys(_MED_APP_DECL).length + ' faltan=' + (faltan.join(',') || 'ninguno')]);
      ex.push(['(A2) los 33 resuelven por el dueno unico _medAppCampo',""",
  """      /* ADAPTADO EN EL LOTE 29 (TAREA 3): los pares pasan de 33 a 34 con tri.tde -> dt_tde, el
         TDE tricuspideo, cuya fila en el visor es nueva y cuyo campo en el informe ya existia. Es
         consecuencia autorizada, y la condicion queda MAS FUERTE: se exige el par NUEVO por
         nombre, no solo el conteo, asi que tambien se rompe si el par se pierde o cambia de
         campo. La unidad del par se verifico leyendo el la etiqueta del campo -- «TDE tricuspideo
         (ms)» -- que es la condicion de P13-e, y lo mide TC-1164 (A1). */
      ex.push(['(A1) los campos de los 34 pares declarados EXISTEN en el formulario, el TDE tricuspideo incluido',
        Object.keys(_MED_APP_DECL).length === 34 && faltan.length === 0 &&
        _MED_APP_DECL['tri.tde'] === 'dt_tde',
        'n=' + Object.keys(_MED_APP_DECL).length + ' faltan=' + (faltan.join(',') || 'ninguno') +
        ' triTde=' + String(_MED_APP_DECL['tri.tde'])]);
      ex.push(['(A2) los 34 resuelven por el dueno unico _medAppCampo',""")

# ── TC-1141: las filas de cero decimales pasan de ocho a nueve ─────────────────────────────
Q('1141-A2',
  """      const CERO_DECLARADAS = {
        'ao.pht': 'ia_pht', 'mit.pht': 'thp', 'mit.triv': 'triv', 'mit.tde': 'tde',
        'mit.vmaxAlias': 'pisa_val', 'tri.trivTdi': 'dt_triv', 'tri.thpVt': 'et_thp',
        'pul.tap': 'tvia' };""",
  """      /* ADAPTADO EN EL LOTE 29 (TAREA 3): pasan de OCHO a NUEVE con tri.tde -> dt_tde, la fila
         del TDE tricuspideo, que es nueva en el visor. Y es coherente con lo que el lote 25
         decidio para esta familia: los TIEMPOS en milisegundos se publican como ENTEROS, que es
         la forma correcta y la que todo ecografo usa -- la novena es un tiempo en ms, igual que
         siete de las ocho que ya estaban. La lista sigue siendo exhaustiva por los dos lados. */
      const CERO_DECLARADAS = {
        'ao.pht': 'ia_pht', 'mit.pht': 'thp', 'mit.triv': 'triv', 'mit.tde': 'tde',
        'mit.vmaxAlias': 'pisa_val', 'tri.trivTdi': 'dt_triv', 'tri.thpVt': 'et_thp',
        'tri.tde': 'dt_tde', 'pul.tap': 'tvia' };""")

Q('1141-A2b',
  """      ex.push(['(A2) las filas de CERO decimales son EXACTAMENTE las ocho declaradas',""",
  """      ex.push(['(A2) las filas de CERO decimales son EXACTAMENTE las nueve declaradas',""")

# ── TC-753 (D3): deja de fijar CUALES son las tres ultimas ─────────────────────────────────
Q('753-D3',
  """  q('(D3) y CLAUDE.md ya NO las tiene, con las tres ultimas en su lugar',
    cl.indexOf('«PANT-19»') === -1 && cl.indexOf('«VAL-PPT»') === -1
      && cl.indexOf('«PANT-22»') === -1
      && cl.indexOf('El lote 25') > -1 && cl.indexOf('El lote 24') > -1
      && cl.indexOf('El lote 23') > -1,
    'PANT19=' + (cl.indexOf('«PANT-19»') > -1) + ' PANT22=' + (cl.indexOf('«PANT-22»') > -1) +
    ' l25=' + (cl.indexOf('El lote 25') > -1) + ' l23=' + (cl.indexOf('El lote 23') > -1));""",
  """  /* /!\\ ADAPTADO EN EL LOTE 29: ESTA CONDICION FIJABA **CUALES** ERAN LAS TRES ULTIMAS, Y ESO
     CAMBIA EN CADA MUDANZA POR DEFINICION -- es el mismo error que este caso ya documenta DOS
     veces mas arriba, para el sello y para el md5. Decia «El lote 25», «El lote 24» y «El lote
     23», o sea las tres de la mudanza del lote 25; el lote 29 hizo la siguiente y saco esas
     cuatro secciones, asi que el caso se ponia ROJO sin que nada se hubiera roto.
     Hoy se exige el INVARIANTE, que vale para siempre y sin tocar el caso: que lo archivado NO
     este en CLAUDE.md, y que queden EXACTAMENTE TRES secciones de tanda en «Estado vigente».
     Se cuentan las lineas que EMPIEZAN con el encabezado de una seccion de tanda, no las
     apariciones del texto: el relato de una tanda nombra a las otras, asi que contar apariciones
     daria cualquier cosa. Falla por los dos lados: si aparece una cuarta y si queda una sola. */
  const seccTandas = (function () {
    const ls = String(cl).split(String.fromCharCode(10));
    let n = 0;
    for (let i = 0; i < ls.length; i++) if (ls[i].indexOf('**El lote ') === 0) n++;
    return n;
  })();
  q('(D3) y CLAUDE.md ya NO las tiene, con EXACTAMENTE tres secciones de tanda en su lugar',
    cl.indexOf('«PANT-19»') === -1 && cl.indexOf('«VAL-PPT»') === -1
      && cl.indexOf('«PANT-22»') === -1
      && cl.indexOf(String.fromCharCode(10) + '**El lote 23 ') === -1
      && cl.indexOf(String.fromCharCode(10) + '**El lote 26 ') === -1
      && seccTandas === 3,
    'PANT19=' + (cl.indexOf('«PANT-19»') > -1) + ' PANT22=' + (cl.indexOf('«PANT-22»') > -1) +
    ' l23=' + (cl.indexOf(String.fromCharCode(10) + '**El lote 23 ') > -1) +
    ' l26=' + (cl.indexOf(String.fromCharCode(10) + '**El lote 26 ') > -1) +
    ' secciones=' + seccTandas);""")

Q('753-D2',
  """  q('(D2) el historial archivado trae las tandas que salieron de CLAUDE.md',
    hist !== null && hist.indexOf('PANT-19') > -1 && hist.indexOf('VAL-PPT') > -1
      && hist.indexOf('CONG-2A') > -1 && hist.indexOf('PANT-22') > -1,
    'PANT-19=' + (hist !== null && hist.indexOf('PANT-19') > -1) +
    ' PANT-22=' + (hist !== null && hist.indexOf('PANT-22') > -1));""",
  """  /* /!\\ ADAPTADO EN EL LOTE 29: la TERCERA mudanza. Salieron los lotes 26, 25, 24 y 23, asi que
     se exige ADEMAS que el archivo los traiga -- la condicion queda MAS FUERTE y sigue siendo el
     denominador de que el movimiento ocurrio de verdad. */
  q('(D2) el historial archivado trae las tandas que salieron de CLAUDE.md',
    hist !== null && hist.indexOf('PANT-19') > -1 && hist.indexOf('VAL-PPT') > -1
      && hist.indexOf('CONG-2A') > -1 && hist.indexOf('PANT-22') > -1
      && hist.indexOf('**El lote 23 ') > -1 && hist.indexOf('**El lote 26 ') > -1,
    'PANT-19=' + (hist !== null && hist.indexOf('PANT-19') > -1) +
    ' PANT-22=' + (hist !== null && hist.indexOf('PANT-22') > -1) +
    ' l23=' + (hist !== null && hist.indexOf('**El lote 23 ') > -1) +
    ' l26=' + (hist !== null && hist.indexOf('**El lote 26 ') > -1));""")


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
    print('OK: %d adaptacion(es)' % len(R))
    return 0


sys.exit(main())
