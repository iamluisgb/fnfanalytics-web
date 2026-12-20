---
title: ¿Es FnF un ERP agrícola?
author: luis
reviewed_on: 2026-12-20
cuadrante: explicacion
modulo: docs
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>20-dic-2026</b>
</p>

Si comparas FnF con un ERP agrícola, la respuesta corta es: **cubre la operativa de campo y no
la administración de la empresa**. Lo que pasa en la explotación — parcelas, partes, almacén,
maquinaria, trabajadores y costes — está dentro y tiene sus modelos en la
[referencia de objetos](../referencia/objetos-y-campos.md). La contabilidad, las nóminas y la
facturación de venta están fuera, y no hay planes de meterlas.

## Lo que cubre hoy

| Módulo | Qué hay en FnF |
|---|---|
| Parcelas y cultivos | Recintos [SIGPAC](../guias/importar-parcelas-sigpac.md) importados o dibujados, fincas, familias del registro del MAPA y **cultivos con variedad** (`Crop.variety`). |
| Partes de trabajo | [`Task`](../referencia/objetos-y-campos.md) con mano de obra (`PartWorker`), maquinaria (`PartMachinery`), producto aplicado (`PartProduct`) y servicios externos (`ExternalService`). Por voz, por foto del papel, con o sin cobertura. |
| Cuaderno digital | Las fichas del CUE y la [exportación a SIEX](../guias/exportar-cuaderno-siex.md), con el perfil normativo de la explotación y la línea de lo obligatorio y cuándo ([qué es obligatorio](que-es-obligatorio.md)). |
| Almacén | `Almacen`, `Product`, **`Lote` con caducidad**, `Movimiento` con 7 tipos (entrada, consumo en parte, traspaso de salida y de entrada, ajuste de recuento, baja o merma, devolución a proveedor), `Recuento`, `Traspaso` y `Entrada` de almacén con proveedor, nº de albarán y foto del documento. Ver [llevar el almacén](../guias/almacen-entradas-salidas.md). |
| Proveedores y compras | Ficha de `Supplier` y entradas de almacén con su precio por unidad sin IVA. No hay pedidos a proveedor ni facturas de compra (ver más abajo). |
| Maquinaria | `Machine`, `Maintenance` con su trabajador (`MaintenanceWorker`), consumos (`Consumption`) y las horas de cada máquina en el parte ([registrar horas de maquinaria](../guias/horas-de-maquinaria.md)). |
| Equipo | `Worker` con NIF, categoría profesional y año de alta; sus horas en cada parte y su coste (`WorkerCost`). |
| Costes | `WorkerCost`, `MachineryCost` y `ProductCost` alimentan el [coste por hectárea](../guias/coste-por-hectarea.md) y el reparto entre cultivos. |
| Cosecha | `Pallet` con nº de palés y peso, y `Box` (caja) colgando del palet, ligados a los cultivos. Es el registro de la recogida; no lleva el destino ni el lote de salida. |
| Varias explotaciones | `Membership`: una cuenta puede llevar varias empresas, y el panel de cartera es para asesores y cooperativas ([tu primera cartera](../tutoriales/tu-primera-cartera.md)). |
| Datos para fuera | Exportación BI con su token (`AppBI`) y la [API de BI](../referencia/developer-bi-api.md); MCP para conectar Claude o ChatGPT ([conectar tu asistente](../guias/conectar-asistente-ia.md)). |

## Lo que no hace (y no es un olvido)

- **Contabilidad y tesorería.** FnF no lleva asientos, bancos ni impuestos; el coste que calcula
  es de explotación, para decidir, no para presentar.
- **Nóminas.** Tiene las horas y el coste hora de cada trabajador, pero no la nómina.
- **Ventas y facturación.** No hay `Cliente`, ni albarán de salida, ni liquidación de
  cooperativa. Por eso el coste por hectárea es un coste, no un margen: no hay ingresos que
  restar. El margen se calcula fuera, con la [API de BI](../referencia/developer-bi-api.md) si hace falta.
- **Pedidos a proveedor.** Hay entradas de almacén con su albarán, no órdenes de compra.

## En camino, todavía no

- **Roles y permisos.** Hoy quien entra en una explotación ve y edita todo (costes incluidos);
  el modelo está preparado y la página de [roles y permisos](../referencia/roles-y-permisos.md) dice lo que hay
  y lo que falta.
- **Satélite y sensores.** La portada enseña el vigor por parcela (NDVI) como ejemplo y avisa de
  que **algunas conexiones están en desarrollo**. La ayuda no documenta todavía ni el NDVI ni las
  sondas porque no hay pantalla que explicar.

## Cómo se comprueba cada «sí»

Cada fila de arriba es una tabla de
[Objetos y campos](../referencia/objetos-y-campos.md) — el nombre en inglés es el del modelo en el código — o
una guía que se puede seguir de principio a fin. Si algo no sale en esas dos listas, no está en
el producto: esta página no promete nada que no esté ahí.
