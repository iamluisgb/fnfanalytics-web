---
title: Importar tus parcelas desde SIGPAC
author: luis
reviewed_on: 2026-11-13
cuadrante: how-to
modulo: fields
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>2026-11-13</b>
</p>

Tus parcelas entran en FnF como «recintos SIGPAC»: es la unidad con la que el
cuaderno de explotación cita cada parcela, por su Nº ID y su referencia. Sin
ellos, los tratamientos salen sin parcela en el cuaderno. No necesitas ningún
fichero: pinchas cada parcela en el mapa y la app pregunta al visor público del
SIGPAC (FEGA) por su referencia, superficie, uso y cultivo declarado en la PAC.
Si ya tienes la descarga del SIGPAC o un KML de Google Earth, puedes subir el
fichero; y sin mapa ni fichero, tecleas la referencia a mano.

## Antes de empezar

- Tu explotación ya está dada de alta
  ([Dar de alta tu explotación](alta-explotacion.md)).
- Recomendado: las fincas creadas en «Campo → Fincas» y los cultivos en
  «Campo → Cultivos». Al dar de alta cada recinto se le asigna su finca, y el
  enlace con el cultivo es lo que hace que el cuaderno diga en qué parcela se
  trató.

## Pasos

1. **Abre «Campo → Recintos SIGPAC»** — si no hay ninguno, la pantalla lo
    dice («No hay recintos cargados») con los dos caminos principales. Si ya
    tienes recintos, los mismos caminos están arriba: «Añadir en el mapa»,
    «Subir un fichero», «Teclear la referencia» y «Ficha 4».

    ![La pantalla «Recintos SIGPAC», con el mapa y los caminos para darlos de alta](../img/guias/importar-parcelas-sigpac-recintos-sigpac.png)

2. **Pincha tus parcelas en el mapa** — pulsa «Añadir en el mapa». Acerca el
    mapa y toca cada parcela: el SIGPAC dice qué recinto hay ahí (referencia,
    superficie y uso) y aparece en el panel «Elegidos». Toca otra vez para
    quitarla; las que ya tienes salen en gris. «Dónde estoy» centra el mapa en
    tu posición, y si lo prefieres escribe la referencia (el ejemplo que ves:
    «6:83:12:45:1»; vale la corta de la PAC) y pulsa «Buscar».

    <!-- captura: mapa de alta con dos recintos en el panel Elegidos -->

3. **Asigna la finca** — en el panel, «Finca» se aplica a todos los elegidos:
    «La de todos los elegidos. Si son de fincas distintas, da de alta una finca
    cada vez». También puedes dejarlos «— Sin finca —».

4. **Pulsa «Dar de alta»** — la app pide al SIGPAC lo que falte de cada una:
    polígono, superficie, uso y lo declarado en la PAC. Al terminar verás
    «Dados de alta N: recintos X y Y. Ahora di qué hay plantado en cada uno.»,
    y vuelves a la lista de recintos.

5. **¿Prefieres un fichero?** — «Subir un fichero» admite el ZIP del shapefile
    o el GeoJSON de la descarga del SIGPAC, un KML o KMZ de Google Earth (se
    busca qué recinto hay dentro de cada plantación) o un CSV con las
    referencias; hasta 10 MB y 300 parcelas. «Leer el fichero» te lleva a
    «Revisar el fichero»: cada fila dice si es nueva, «ya es el recinto N»,
    «repetida» o «sin recinto SIGPAC»; eliges la finca fila a fila y «Dar de
    alta los marcados».

    <!-- captura: tabla de Revisar el fichero con una fila nueva marcada -->

6. **¿Sin mapa ni fichero?** — «Teclear la referencia» abre «Nuevo recinto»
    con los siete números de la declaración de la PAC («Agregado y zona casi
    siempre son 0»). Si dejas «Superficie y uso (ficha 3)» en blanco, al pulsar
    «Guardar recinto» se piden al SIGPAC.

7. **Di qué hay plantado** — en «Recintos SIGPAC», la sección «Por enlazar»
    propone el cultivo de cada recinto por lo que declara el SIGPAC o por su
    uso: «Enlazar [cultivo]» en un toque, o «Elegir el cultivo» / «Elegir
    otros» para marcarlo a mano en la pantalla del recinto y «Guardar recinto».
    Es el paso que decide en qué parcela sale cada tratamiento del cuaderno.

8. **Completa la ficha 4** — «Ficha 4» abre la tabla de lo que el cuaderno
    pide y el SIGPAC no da: secano o regadío, tenencia, LIC/ZEPA, zona
    vulnerable… Cada columna se rellena de una vez a toda la finca, y
    «Rellenar zona vulnerable y LIC/ZEPA» consulta lo que publica la Agencia
    Europea de Medio Ambiente sobre el polígono de cada recinto.

## Si algo va mal

- **«El SIGPAC no contesta ahora. Prueba en un momento.»** → es un servicio
  público sin garantía; reinténtalo más tarde. Si un recinto quedó sin
  polígono, ábrelo y pulsa «Volver a pedir al SIGPAC» (guarda lo que hay y
  sustituye superficie y uso por las del SIGPAC).
  <!-- verificar: el aviso al dar de alta dice «pulsa «Traer del SIGPAC» más
  tarde», pero el botón de la pantalla del recinto se llama «Volver a pedir al
  SIGPAC»; el texto del aviso y el del botón no coinciden -->
- **«Ahí no hay ningún recinto SIGPAC.»** → pinchaste fuera de una parcela
  SIGPAC: acerca el mapa y prueba en el interior.
- **«Esa referencia no se entiende. Escribe provincia, municipio, polígono,
  parcela y recinto, por ejemplo 6:83:12:45:1.»** → faltan números o sobran;
  la corta de la PAC (cinco números) también vale.
- **«El SIGPAC no conoce [referencia]. Se han guardado igual: revisa la
  referencia.»** → un número está mal; se guarda para no perder el trabajo,
  pero el recinto quedará sin polígono hasta corregirla.
- **«No has elegido ningún recinto.» / «No has marcado ningún recinto.»** →
  marca al menos uno en el mapa o en la revisión del fichero.
- **Fichero: «El fichero pesa más de 10 MB…», «Ese tipo de fichero no se
  entiende…» o «El fichero trae N parcelas; el máximo son 300»** → quédate
  con tus parcelas (no el municipio entero) y sirve un GeoJSON, KML, KMZ, ZIP
  de shapefile o CSV.
- **«Sube el fichero otra vez: la revisión anterior ya no está.»** → la
  revisión vive en la sesión y caduca; vuelve a subir el fichero.
- **Recintos dados de alta pero «sin cultivo»** → los tratamientos de esos
  cultivos salen «sin parcela» en el cuaderno: vuelve al paso 7 y enlázalos.
- **¿Prefieres que lo hagamos nosotros?** — la propia pantalla te lo ofrece:
  escribe a <hola@fnfanalytics.com> con tu declaración de la PAC.

## Relacionado

- [Dar de alta tu explotación](alta-explotacion.md)
- [Registrar un tratamiento fitosanitario](registrar-tratamiento-fitosanitario.md)
- [Registrar una fertilización](registrar-fertilizacion.md)
- [Exportar el cuaderno a SIEX](exportar-cuaderno-siex.md)
