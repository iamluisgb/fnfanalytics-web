---
title: Registrar un tratamiento fitosanitario
author: luis
reviewed_on: 2026-11-13
cuadrante: how-to
modulo: activities
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>2026-11-13</b>
</p>

Apunta un tratamiento en el parte y el cuaderno sale solo: la ficha 6
(actuaciones fitosanitarias en parcela) pide producto, plaga, dosis, técnica y
superficie tratada de cada aplicación, y FnF comprueba cada línea contra el
Registro Oficial de Productos Fitosanitarios del MAPA. Si el producto no está
vigente, no está autorizado en tu cultivo o te pasas de dosis, te lo dice al
guardar: avisa, nunca bloquea, porque el tratamiento ya está hecho. Si trabajas
con órdenes en papel, los campos son los de la ficha R-005 ([orden de
tratamiento](https://fnfanalytics.com/plantillas/parte-de-tratamiento-fitosanitario));
en el campo solo se escribe la cantidad aplicada, el resto se apunta aquí.

## Antes de empezar

- El cultivo dado de alta con su familia del registro del MAPA
  («Campo → Cultivos») y enlazado a su recinto
  ([Importar tus parcelas desde SIGPAC](importar-parcelas-sigpac.md)): el
  cuaderno cita la parcela por el recinto del cultivo tratado.
- El producto en «Almacén → Productos», con su nº de registro: sin él la app
  no puede comprobar los usos autorizados.
- Si el tratamiento salió de una orden del asesor, tenla a mano: el nombre del
  producto, la plaga y la dosis vienen de ahí.

## Pasos

1. **Abre el parte** — en el menú «Partes», pulsa «Nuevo parte» y elige
    «Escribir». La pantalla pide lo de siempre: qué labor, dónde, quién y
    cuándo.

    ![El alta rápida del parte, con labor, cultivo, fecha y productos](../img/guias/registrar-tratamiento-fitosanitario-parte-rapido.png)

2. **Elige la labor de tratamiento** — en «Labor», la tuya que sea un
    tratamiento fitosanitario. Al elegirla aparecen «Caldo (l/ha)» y la sección
    «Producto» se abre sola.

    <!-- verificar: cada explotación nombra sus labores («Tratamiento
    fitosanitario», «Fumigar»…); lo que abre el caldo y los campos de la ficha
    6 es que la labor sea del tipo «Tratamiento fitosanitario» -->

3. **Marca cultivo, fecha y superficie** — «Cultivo» (uno o varios), «Fecha
    inicio» y «Fecha fin». Si no tocas «Superficie trabajada», se rellena con
    la de los cultivos elegidos (en la pantalla rápida lo verás como
    «Supuesta: todo el cultivo»).

4. **Añade los productos** — en «Producto», «Añadir producto» por cada uno
    (es normal que un tratamiento lleve varios). Elige el fitosanitario y
    apunta «Cantidad» con su unidad y «Dosis» (kg/ha, l/ha o ud./ha). Si tu
    explotación lleva existencias, «Sale de» y «Lote» descuentan del almacén.

5. **Rellena lo que la ficha 6 pide de cada producto** — «Plaga, enfermedad o
    mala hierba» (el campo sugiere las más frecuentes), «Superficie tratada»:
    «Total (toda la parcela)», «Parcial (más del 10 %)» o «Focos o rodales
    (menos del 10 %)», «Técnica», «Eficacia» y «Por orden del asesor» si viene
    de la orden del técnico. Estos campos viven en el formulario completo:
    desde la pantalla rápida, «Más campos: formulario completo».

    <!-- captura: línea de producto con plaga, superficie tratada y técnica -->

6. **Apunta el caldo, el equipo y quién aplicó** — «Caldo (l/ha)» (el «Caldo
    aplicado total» se calcula solo), una línea de «Maquinaria» con el equipo
    de aplicación y la «Mano de obra» de quien lo hizo.

7. **Pulsa «Guardar parte»** — verás «Registrado: …» con la labor, el cultivo,
    quién y las horas, y «Deshacer» por si te equivocaste. Al lado salen los
    avisos: se explican abajo, y ninguno impide guardar. En la ficha del parte
    («Partes» → el parte) cada línea enseña su nº de registro y sus avisos del
    MAPA.

    <!-- captura: mensaje Registrado con el aviso de la plaga pendiente -->

## Si algo va mal

- **«Falta la plaga de [producto]: el cuaderno la pide. Añádela editando el
  parte.»** → edita el parte y rellena «Plaga, enfermedad o mala hierba»: la
  ficha 6 la exige en todos los fitosanitarios.
- **«El tratamiento no dice con qué máquina se aplicó: el cuaderno lo
  pide.»** → añade la línea de «Maquinaria» editando el parte.
- **«El parte se ha guardado, pero según el registro del MAPA: [producto] no
  está autorizado en [familia].»** → comprueba la familia del cultivo en
  «Campo → Cultivos» (debe ser la del registro del MAPA; si dudas, la «sin
  especificar» del grupo) y que el producto elegido es el que se aplicó.
- **«…no está vigente en el registro del MAPA.»** → el producto se retiró del
  registro: revisa su nº de registro en «Almacén → Productos» y usa el
  sustituto.
- **«Dosis de [X] l/ha: el máximo autorizado en [cultivo] es [Y] l/ha.»** →
  dosis por encima del máximo; revísala. Solo se puede comprobar si apuntas la
  «Dosis» con su unidad o la «Concentración».
- **«No se puede comprobar la dosis en [cultivo]: el MAPA la da por hectolitro
  de caldo y el parte no tiene el caldo.»** → apunta «Caldo (l/ha)».
- **«El parte se ha guardado, pero [producto] queda en [N] [unidad] en
  [almacén].»** → el almacén está descuadrado; el parte se guarda igual.
  Apunta la entrada que falta o haz un recuento.
- **«Producto, línea 1: …»** → un error en una línea (un lote que no es de
  ese producto, algo de otra empresa) impide guardar; sale junto al campo, y
  la línea no se pierde en silencio.
- **En el campo no hay cobertura** → el móvil guarda el parte en su cola y lo
  sube solo ([Trabajar sin cobertura](trabajar-sin-cobertura.md)).

## Relacionado

- [Importar tus parcelas desde SIGPAC](importar-parcelas-sigpac.md)
- [Registrar una fertilización](registrar-fertilizacion.md)
- [Dictar un parte por voz](dictar-parte-voz.md)
- [Registrar un parte con foto del papel](parte-por-foto.md)
- [Exportar el cuaderno a SIEX](exportar-cuaderno-siex.md)
