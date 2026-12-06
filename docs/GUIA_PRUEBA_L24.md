# Guía de prueba — LOTE 24 (el tacho, el visor, el cine de un cuadro y la aurícula)

Para probar en la **Mac** y en **Windows**. Pasos cortos; cada uno dice qué tiene que pasar.
**Paciente inventado**: usá «PRUEBA L24» y documento `99999999`. **No uses un paciente real.**

Sello de este árbol: **`v20261205-2328`** · md5 `d751bfc1`.

---

## A · El tacho que elimina y la ✕ que saca del PDF (TAREA 1)

1. Pestaña **🖼️ Imágenes**. Cargá **ocho** imágenes (arrastralas, o con «➕ Agregar imagen»).
   → Cada celda tiene arriba a la izquierda una pastilla **«＋ PDF»** chica y arriba a la derecha
   un **🗑 rojo**. **No** hay ninguna ✕ roja en la celda.
2. Tocá la pastilla de cinco de ellas. → Pasan a **«✓ PDF»** en verde y aparecen arriba, en
   «📄 Imágenes que van al PDF».
3. **Tocá el 🗑 de una que diga «✓ PDF».** → Sale el cartel **«¿Eliminar 1 imagen de la
   biblioteca?»**. **Esto es lo que antes abría el visor.** Tocá «Cancelar»: no se borra nada.
4. Tocá el 🗑 otra vez y «Eliminar». → La imagen se va de abajo **y** de arriba.
5. Arriba, en «Imágenes que van al PDF», tocá la **✕** de una celda. → Es **chica y gris**, su
   título dice que **sólo la saca del PDF**, **no pregunta nada**, y la imagen **sigue abajo**.
6. Angostá la ventana hasta que las celdas queden lo más chicas posible. → La pastilla y el 🗑
   **nunca se tocan**, y el 🗑 sigue respondiendo al toque.
7. En una tablet o un celular, tocá el 🗑 cerca de su borde. → Responde igual: el área de toque es
   de 44 px aunque el dibujo sea de 22.

---

## B · Un solo botón «Visor abierto», y la ✕ que cierra de verdad (TAREA 2)

8. Abrí una imagen en el visor, tocá **📏 Medir** y marcá una distancia.
9. Tocá **«Cerrar»** del visor. → Aparece **un solo** botón «🎞️ Visor abierto · 1 vista».
10. Andá a la pestaña **Imágenes** y bajá hasta «🎞️ Archivos del estudio». → El botón está **ahí**,
    y el **flotante del borde de abajo YA NO SE VE**. **Nunca los dos a la vez.**
11. Desplazá la página hasta que ese renglón se vaya de la pantalla. → El **flotante vuelve**.
12. Tocá el botón. → Vuelve el visor, con la medición y la calibración donde las dejaste.
13. Cerralo otra vez y tocá la **✕** que está pegada al botón. → Sale un cartel propio:
    **«¿Cerrar el visor y descartar lo medido?»**. «Cancelar» no descarta nada.
14. Tocá la ✕ y «Cerrar el visor». → **No queda ningún botón** «Visor abierto»: la sesión se
    descartó de verdad.
15. Abrí el visor, cerralo **sin medir nada**, y tocá la ✕. → **No pregunta**: descarta directo.

---

## C · El cine que llegó con un solo cuadro (TAREA 3)

> ⚠️ **ESTO HAY QUE PROBARLO CON EL ECÓGRAFO**, y es el paso que de verdad falta. Todo lo demás se
> midió contra el conector falso.

16. Con **CeiboLink 1.5.1** conectado, mandá un **cine** desde el ecógrafo.
17. Abrí **«Ver lo que espera»** y mirá la celda de ese archivo.
    → **Si el icono es 🎬** y el pie dice **«1 cuadro · revisá el ecógrafo»**, el aviso funcionó:
    al tocar la imagen sale el cartel **«Llegó un solo cuadro del cine. Revisá el ecógrafo.»**, sin
    ningún botón de convertir.
    → **Si el icono es 📷**, el puente mandó el archivo como **imagen fija** y la aplicación **no
    puede distinguirlo** de una foto normal: el aviso no sale, y eso está declarado en
    `docs/PENDIENTES.md` → **L24-c**. **Anotá cuál de los dos viste**: es el dato que falta.
18. Mandá un cine que **sí** se reproduzca. → **Ningún** cartel nuevo, y se reproduce como siempre.

---

## D · El volumen biplano de la aurícula izquierda (TAREA 4)

19. En el visor, con un cineloop, elegí **«Volumen AI»** y trazá la **A4C** y la **A2C**.
20. Mirá la tabla. → Las dos filas monoplanares dan **lo mismo que antes**; la del **Biplano** da
    un valor **más chico** —hasta un 5,6 % menos, según cuánto difieran los dos ejes largos—.
21. Abrí el **ⓘ** del panel. → La nota del eje dice que se usa el **más CORTO** de los dos y cita
    la **Tabla 11**, **sin ningún folio**.
22. ⚠️ **Mirá la pastilla de la aurícula en el formulario.** Si el volumen indexado estaba **justo
    por encima de 34 ml/m²**, puede pasar de **«levemente dilatada»** a **«de dimensiones
    normales»**. Es la consecuencia esperada del cambio, está cuantificada en
    `docs/fuentes/FUENTES.md` → «El lote 24», y **los cortes de banda no se movieron**.
23. Trazá un **Simpson** biplano del ventrículo. → Ahí el eje sigue siendo el **más largo**: son
    dos reglas distintas del mismo documento.
