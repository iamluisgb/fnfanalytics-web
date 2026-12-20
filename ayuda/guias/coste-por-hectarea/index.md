---
title: Ver el coste por hectárea de una parcela
author: luis
reviewed_on: 2026-11-13
cuadrante: how-to
modulo: costs
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b>
</p>

El coste por hectárea no se guarda: se calcula. La app apunta lo que pasó
(partes con horas, máquinas y productos) y mantiene los precios (el €/h de cada
persona y cada máquina, el €/unidad de cada producto); el panel hace la
multiplicación y la división. Esta guía es para ver el número y comprobar que
lo que hay debajo está bien.

## Antes de empezar

- Partes apuntados con labor, cultivo y superficie (menú «Partes»).
- Precios en «Costes»: lo que no tiene precio cuenta 0 €.
- Tu empresa con el panel dado de alta: si al abrir «BI» la tabla está vacía,
  aún no hay panel para tu empresa.
  <!-- verificar: cómo se da de alta el enlace del panel (AppBI): hoy lo configura FnF; ¿hay alguna pantalla o es solo admin? -->

## Pasos

1. **Abre el panel.** En el menú lateral, «BI». Sale una tabla con las apps de
    tus empresas («Nombre» y «Descripción»): abre la del panel de costes. Se
    abre en otra pestaña.

    <!-- captura: menú lateral con «BI» resaltado y la tabla de apps -->

2. **Elige la finca y la campaña.** El panel enseña el €/ha por cultivo y por
    grupo de labores (abonado, aclareo, cosecha…), con la evolución frente a la
    campaña anterior.
    <!-- verificar: nombres exactos de pantallas y filtros del panel; vive en otro repositorio y puede haber cambiado -->

3. **Sabe qué entra en el cálculo.** Para cada parte, el panel coge y deriva:

    - las horas de cada persona (hora inicio, hora fin y descanso), por su €/h;
    - las horas de cada máquina, por su €/h;
    - los productos aplicados (la cantidad), por su precio: si apuntas albaranes,
     el precio medio ponderado de lo que hay en el almacén; si no, el de «Costes»;
    - los servicios externos, con su coste por ha o su coste total;
    - y aparte, los mantenimientos (lo que costó el taller) y el gasoil de los
     consumos.

    Nada de esto se almacena: en cada parte se usa el precio que valía ese día
    (el último cuya fecha no sea posterior a la del parte).

4. **Comprueba la división.** El €/ha sale de dividir el coste del parte entre
    su «Superficie trabajada». Si esa superficie no cuadra con la suma de las
    superficies de sus cultivos, el €/ha se mueve (y el panel avisa de hectáreas
    descuadradas).

5. **El coste por cultivo.** Un parte puede tocar varios cultivos: el coste se
    reparte entre ellos según la superficie de cada uno.
    <!-- verificar: la regla exacta de reparto vive en el panel, no en la app -->

6. **Cuida los precios en la app.** «Costes» → «Mano de obra», «Maquinaria» o
    «Productos»: cada fila dice su estado («✓ Al día», «◷ Sin actualizar»,
    «✕ Sin precio»). Abre la fila y, en «Nuevo precio», escribe el «Precio» y
    desde cuándo vale («Vale desde») → «Guardar precio». El precio anterior no
    se borra: queda en el histórico.

    ![La ficha de precios, con su gráfica en escalón y el formulario «Nuevo precio»](../img/guias/coste-por-hectarea-tarifas.png)

## Si algo va mal

- **«✕ Sin precio»** → esas horas o cantidades cuentan 0 € en el panel, y el
  coste sale a la baja sin avisar. Ponle precio (paso 6).
- **«◷ Sin actualizar»** → la tarifa tiene más de 12 meses; el informe se sigue
  calculando con ese precio viejo.
- **«Ya hay un precio con esa fecha: edítalo en el histórico de abajo.»** → no
  puede haber dos precios del mismo elemento con la misma fecha; edita el que
  ya está.
- **«Escribe el precio, con coma o punto para los decimales.»** o **«Falta la
  fecha desde la que vale.»** → el «Nuevo precio» no se guardó: faltan campos.
- **El precio de un producto cambia solo** → si apuntas albaranes, el precio
  sale de ellos: el próximo albarán lo vuelve a calcular (el puesto a mano
  solo vale hasta entonces).

## Relacionado

- [Registrar horas de maquinaria](horas-de-maquinaria.md) · [Llevar el almacén: entradas y salidas](almacen-entradas-salidas.md) · [Dictar un parte por voz](dictar-parte-voz.md)
