---
title: Cómo se calcula el coste por hectárea
author: luis
reviewed_on: 2026-11-13
cuadrante: explicacion
modulo: costs
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b>
</p>

El coste por hectárea no vive en ningún sitio: no hay una casilla donde se
guarde ni un número que se congele al apuntar el parte. La app guarda dos
cosas — **lo que pasó** (horas, máquinas, productos, servicios) y **lo que
vale cada cosa** (el €/h de cada persona y cada máquina, el €/unidad de cada
producto) — y el número sale solo, de multiplicar y dividir. Esta página
explica de dónde sale; para verlo en pantalla está la
[guía del coste](../guias/coste-por-hectarea.md).

## La cuenta, en claro

Cada parte de trabajo aporta lo mismo al coste:

- **la mano de obra:** las horas de cada persona (de su hora de inicio, su
  hora de fin y su descanso) × su €/h;
- **la maquinaria:** las horas de cada máquina × su €/h;
- **los productos:** la cantidad de cada uno × su € por unidad;
- **los servicios externos:** el coste por hectárea o el coste total que
  apuntaste con el proveedor.

Todo eso sumado es el coste del parte. Y el €/ha sale de dividirlo:

> coste por hectárea = coste del parte / superficie trabajada

La superficie trabajada la escribes tú en el parte: es el divisor, así que
manda tanto como los precios. Aparte quedan dos gastos que no van en esa
cuenta: los mantenimientos (lo que costó el taller) y el gasoil de los
consumos, que el panel enseña por su lado, colgados de la máquina.

## El precio de cada cosa también tiene fecha

Un precio no es un número suelto: es un número **con la fecha desde la que
vale**. Cuando se mira un parte, se usa «el último precio cuya fecha no sea
posterior» a la del parte. Si tu tractorista cobraba 9 €/h hasta febrero y
10 €/h desde marzo, un parte de enero se valora a 9 y uno de abril a 10 —
aunque mires el informe hoy, dentro de un año.

Los productos, además, pueden sacar el precio solos de los albaranes. Si
llevas existencias, cada albarán recalcula el **precio medio ponderado** de
lo que queda en el almacén: con 100 l a 5 €, gastados 80, y una compra de
100 l a 7 €, el precio pasa a (20 × 5 + 100 × 7) / 120 = 6,67 €/l — ni el
último precio (7 €) ni la media de las compras (6 €) cuentan lo que de
verdad hay. Si solo apuntas entradas, se usa la media ponderada de las
compras de los últimos 12 meses. Y un precio puesto a mano manda hasta el
siguiente albarán, que lo vuelve a calcular.

Por eso el precio de un producto cambia con el tiempo sin que nadie lo
toque: cada precio vale desde una fecha, y cada albarán añade uno nuevo.

## Por qué no se guarda el resultado

Podría ser más fácil guardar el €/ha en cada parte y listo. El problema es
que sería una foto congelada: si mañana corriges una tarifa, o apuntas un
albarán con fecha atrasada, la historia seguiría diciendo lo mismo de mal.
Como el número siempre se deriva de los hechos y de los precios, **corregir
un precio corrige el informe entero**: cambia el €/h de una máquina desde
febrero y todos sus partes desde febrero se recalculan solos. El parte dice
qué pasó; lo que costó lo dicen los precios, y cada uno se puede arreglar
por su lado.

## Dónde se ve, y la parte honesta

La app apunta los hechos y mantiene los precios, pero el €/ha se **ve** en
el panel: el menú «BI» lleva al panel de tu explotación (hoy lo conecta
FnF; la app no tiene aún pantalla para darlo de alta). El panel recoge de la
app todo lo de tu explotación — solo lo tuyo — y ahí hace la multiplicación
y la división.

Y aquí va lo que menos gusta contar: **si algo no tiene precio, entra a
0 €**. Las horas de una máquina sin tarifa, los productos sin precio, una
persona recién contratada a la que no le pusiste €/h: nada de eso se queda
fuera del informe — entra valorado a cero, y el coste sale **a la baja sin
que nada te lo grite en la cara**. El panel solo enseña un aviso plegado de
«Calidad del dato» con los contadores. Por eso la lista de «Costes» marca
cada fila con su estado («✓ Al día», «◷ Sin actualizar», «✕ Sin precio»):
la defensa de verdad contra un informe que miente por abajo es mirar esa
lista de vez en cuando y que no quede ninguna «✕».

## Relacionado

- [Cómo se reparte el coste entre cultivos](como-se-reparte-el-coste.md)
- [Ver el coste por hectárea de una parcela](../guias/coste-por-hectarea.md)
- [Registrar horas de maquinaria](../guias/horas-de-maquinaria.md)
