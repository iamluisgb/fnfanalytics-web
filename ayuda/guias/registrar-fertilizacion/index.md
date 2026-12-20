---
title: Registrar una fertilización
author: luis
reviewed_on: 2026-11-13
cuadrante: how-to
modulo: activities
---

<p class="doc-meta">Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b></p>

Apunta un abonado como parte de trabajo, con lo que el cuaderno pide de la
fertilización desde enero de 2026: el tipo de fertilización, la dosis y las
unidades de N, P₂O₅ y K₂O (ficha 13 · programa de fertilización; obligatorio
en zonas vulnerables a nitratos, ecológica y producción integrada, recomendado
en el resto). Del mismo parte salen el coste por hectárea y el descuento de
existencias del almacén.

## Antes de empezar

- Un cultivo dado de alta (menú «Campo · Cultivos»).
- Una labor de abonado. Las labores las añadimos nosotros: si te falta,
  escribe a hola@fnfanalytics.com y la creamos.
- El abono en el catálogo (menú «Almacén · Productos»), dado de alta como
  fertilizante y con su riqueza (% N, % P₂O₅, % K₂O): de la riqueza salen las
  unidades fertilizantes de la ficha 13.

## Pasos

1. **Pulsa «Nuevo parte»** (el «＋» de la cabecera, o el botón de la lista de
    «Partes») y elige **«Escribir»**. Se abre la pantalla «Nuevo parte» con lo
    esencial: labor, cultivo, quién y cuándo.

    ![El cuadro «Nuevo parte» con Dictar · Subir papel · Escribir · Repetir el último](../img/guias/dictar-parte-voz-elegir.png)

2. **Entra en «Más campos: formulario completo»**, el enlace de abajo. El
    «Tipo de fertilización» que pide la ficha 13 solo se pregunta ahí: la
    pantalla rápida apunta el abono y la cantidad, pero no el tipo.

3. **Rellena la cabecera «Operación»**: Empresa, Labor (la de abonado),
    Cultivo, Superficie trabajada (ha), Fecha inicio y Fecha fin, y Notas si
    quieres. Al elegir una labor de abonado, la sección «Producto» se abre
    sola y aparece el caldo. Con varias empresas, los desplegables esperan a
    que elijas una («Elige antes una empresa»).

    <!-- captura: la sección «Operación» del formulario completo -->

4. **Apunta el caldo solo si va en caldo**: «Caldo aplicado por ha» (l/ha);
    el «Caldo aplicado total» de al lado se calcula solo (l/ha × ha) y no se
    guarda. En un abonado de fondo granulado lo puedes dejar a cero.

5. **Pulsa «Añadir producto»** y elige el abono. Al marcar un fertilizante,
    la línea enseña lo de la ficha 13: «Dosis», «Tipo de fertilización» y
    «Unidades fertilizantes». La unidad se marca sola con la del catálogo.

6. **Apunta la Cantidad con su Unidad.** La Dosis (kg/ha, l/ha o ud./ha) se
    calcula con la cantidad y la superficie: corrígela a mano si el abonado no
    fue uniforme.

7. **Elige el «Tipo de fertilización»**: «Fertirrigación», «Abonado de fondo»
    o «Abonado de cobertera». Con «Fertirrigación» aparece también la
    «Concentración» (lo que va en cada 100 l de caldo).

    <!-- captura: una línea de producto con los campos de la ficha 13 abiertos -->

8. **Mira las «Unidades fertilizantes»**: N, P₂O₅ y K₂O se calculan solas
    (dosis × riqueza del abono / 100). Si salen «—», al abono le falta la
    riqueza en su ficha de «Almacén · Productos»: sin ella, la ficha 13 del
    cuaderno sale con huecos.

9. **Di de dónde sale el abono** si tu empresa lleva existencias: «Sale de»
    elige el almacén y «Lote» el lote. Al guardar, el abonado descuenta esas
    existencias.

    <!-- verificar: el «Lote» que ofrece el desplegable al elegir almacén sale de parte.js (el lote que caduca antes); confirmar el orden con datos reales -->

10. **Pulsa «Guardar parte».** Sale «Registrado: …» con «Deshacer» por si te
    equivocaste, y el parte queda en la lista de «Partes».

    ![La lista «Partes», con los partes guardados](../img/guias/registrar-fertilizacion-listado-partes.png)

## Si algo va mal

- **«Ese lote no es de X.» / «Ese lote no consta en ese almacén.»** → el lote
  tiene que ser de ese producto y haber pasado por ese almacén. Elige el
  correcto o déjalo «— sin lote —».
- **«La fecha de fin no puede ser anterior a la de inicio.»** → corrige las
  fechas de la cabecera.
- **«El parte se ha guardado, pero X queda en N kg en Y.»** → apuntaste más
  abono del que constaba en el almacén. El parte se guarda igual (el aviso no
  bloquea: el abonado ya está hecho); arregla las existencias apuntando la
  entrada que falta o haciendo un recuento en «Almacén · Stock».
- **La ficha 13 sale con «Falta» en el tipo** → el parte se apuntó desde la
  pantalla rápida o por dictado, que no preguntan el tipo. Abre el parte en
  «Partes», dale a editar y elígelo: la edición sí lo ofrece.
- **La ficha 13 sale con «Falta» en la riqueza o las unidades** → al abono le
  falta la riqueza (% N, % P₂O₅, % K₂O) o el parte no lleva dosis. Complétalo
  en «Almacén · Productos» y en la línea del parte.

<!-- verificar: el nº de albarán de la ficha 13 hoy sale de PartProduct.albaran, un campo que ya no se pinta en ningún formulario (la idea es que nazca del lote de la entrada de almacén). Hasta que exista ese enlace, la columna de albarán de un abonado nuevo sale con «Falta» y no hay forma de llenarla desde la app. -->

## Relacionado

- [Registrar un tratamiento fitosanitario](registrar-tratamiento-fitosanitario.md)
- [Dictar un parte por voz](dictar-parte-voz.md)
- [Llevar el almacén: entradas y salidas](almacen-entradas-salidas.md)
- [Exportar el cuaderno a SIEX](exportar-cuaderno-siex.md)
- [Ver el coste por hectárea](coste-por-hectarea.md)
