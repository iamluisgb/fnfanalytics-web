---
title: Cómo se reparte el coste entre cultivos
author: luis
reviewed_on: 2026-11-13
cuadrante: explicacion
modulo: costs
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b>
</p>

Muchos partes tocan un solo cultivo y no hay nada que repartir. Pero una
faena puede tocar varios — un tratamiento que cubre el nectarino y la viña
de la misma finca, un abonado a toda una parcela — y entonces toca decidir
cuánto del coste se lleva cada uno. El informe pregunta «¿cuánto me cuesta
cada cultivo?», y para responderla el coste del parte se reparte entre los
cultivos que tocó. Esta página explica cómo se reparte y qué puede
descuadrarlo.

## La app no reparte: da las piezas

El reparto no está en el código de la app, y no es un descuido: es la misma
filosofía del [cálculo del coste](como-se-calcula-el-coste.md). La app
guarda los hechos y nada de euros: el parte lleva **los cultivos que toca**
y su **«Superficie trabajada (ha)»**, y cada cultivo lleva la superficie
con la que lo diste de alta. Con eso, y con los precios, la app prepara el
paquete de datos de tu explotación y se lo sirve al panel de BI (el menú
«BI»). El reparto lo hace el panel, que es un programa aparte, uno por
explotación: la app le da los ingredientes, y la regla con la que los
combina vive allí.

## La regla: cada cultivo, a lo que ocupa

El coste del parte se reparte **proporcionalmente a la superficie de cada
cultivo**. Un tratamiento de 1.200 € que tocó 6 ha de nectarino y 4 ha de
viña queda así:

> nectarino: 1.200 × 6 / 10 = 720 € · viña: 1.200 × 4 / 10 = 480 €

Y si lo miras por hectárea, los dos cultivos salen a 120 €/ha: cuando las
superficies cuadran, repartir por superficie es lo mismo que decir «este
parte costó 120 €/ha a todo lo que tocó». ¿Y por qué repartir y no contar
el parte entero en cada cultivo? Porque entonces la suma de la finca saldría
doble: el reparto hace que la suma de los cultivos dé exactamente el coste
del parte.

## La pieza que puede descuadrarlo: la superficie trabajada

La «Superficie trabajada» del parte la escribes tú, y hoy **la app no la
compara con la suma de las superficies de los cultivos** del parte. Es un
hueco conocido, y conviene entender qué hace cuando falla, porque no falla
igual en todas partes:

- en un parte de **un solo cultivo**, la superficie trabajada es solo el
  divisor: si trató 8 ha y apuntas 10, el €/ha sale a la baja;
- en un parte de **varios cultivos** el descuadre hace el doble de daño:
  la superficie trabajada divide (el €/ha del parte) y las superficies de
  los cultivos reparten. Si un parte descuadra, el coste se reparte sobre
  unas proporciones que no son las reales, y el €/ha de cada cultivo se
  mueve — no solo el total, cada cultivo por su lado.

El panel se defiende lo suyo: su aviso de «Calidad del dato» cuenta los
partes con la superficie descuadrada (los que tocan varios cultivos, que
son los que más lo sufren). Pero el aviso está en el panel, plegado; al
guardar el parte, la app no comprueba nada. Mientras el hueco no se cierre,
la defensa es tuya: al apuntar, que la superficie trabajada sea la suma de
lo que tocaste de verdad.

## Lo que no se reparte

Los gastos que no cuelgan de un parte no entran en el reparto: los
mantenimientos y el gasoil de los consumos van por máquina, no por cultivo,
y el panel los enseña aparte. Lo que sí se reparte es todo lo del parte —
mano de obra, maquinaria, productos y servicios externos — porque el parte
es el que sabe qué cultivos tocó.

## Relacionado

- [Cómo se calcula el coste por hectárea](como-se-calcula-el-coste.md)
- [Ver el coste por hectárea de una parcela](../guias/coste-por-hectarea.md)
- [Registrar horas de maquinaria](../guias/horas-de-maquinaria.md)
