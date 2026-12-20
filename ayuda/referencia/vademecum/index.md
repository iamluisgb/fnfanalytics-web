---
title: Vademécum y validaciones
author: luis
reviewed_on: 2026-11-13
cuadrante: referencia
modulo: warehouse
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b>
</p>

El vademécum es el catálogo de productos fitosanitarios del **Registro Oficial
de Productos Fitosanitarios del MAPA**, integrado en la app. Cada producto sabe
su nº de registro y si sigue vigente; y de cada ficha oficial están cargados
sus **usos autorizados**: en qué cultivo, contra qué plaga, con qué dosis
máxima, con qué plazo de seguridad. Cuando apuntas un tratamiento, la app
compara cada línea con ese registro y te avisa — al guardar y en la ficha del
parte — de lo que no encaja. Avisa, nunca bloquea: el tratamiento ya está
hecho y el cuaderno tiene que decir la verdad.

## Qué hay en el vademécum

Los datos llegan por cargas (`CargaUsos`: fecha de la fuente, fichero, filas,
productos). Cada fila de la tabla de usos de una ficha oficial es un
`UsoAutorizado`:

| Dato | Qué trae |
|---|---|
| Nº de registro | El del MAPA. Se casa con el «nº de registro» del producto de tu almacén por una clave normalizada: «ES-00725» → «ES725»; y si no hay registro, por el IdProducto del enlace a la ficha oficial |
| Vigente | Si el registro está vigente o revocado |
| Cultivo | Con el nombre del MAPA («Melocotonero»). Tu cultivo lo casa su familia: «Frutales de hueso» vale para el melocotonero |
| Plaga | El nombre de la ficha y, separado, el nombre común y el científico («repilo» → «Repilo del olivo») |
| Dosis | Mínimo–máximo como la escribe la ficha (p. ej. «0,15–0,33 %») y normalizada para comparar (g/hL, L/ha, kg/ha). Base: por hectárea, por hectolitro de caldo, u «otra» (trampas, ppm, tabletas: no se compara) |
| Caldo | Volumen mínimo–máximo de caldo si la ficha lo fija |
| Límites | Nº máximo de aplicaciones · intervalo de días entre aplicaciones · plazo de seguridad en días · condiciones (el texto entero de la ficha) |

Si no hay ninguna carga, o el producto no casa con ninguna fila, no hay
comprobación posible — y «sin datos» **no** significa «no autorizado»: la app
dice que no puede comprobarlo, no que esté prohibido.

## Qué comprueba la app al registrar un tratamiento

Solo se comprueban las líneas de productos **fitosanitarios** (el tipo de
producto «Fitosanitario»); fertilizantes y materiales no generan estos
avisos. Los avisos del MAPA salen al guardar como mensaje («El parte se ha
guardado, pero según el registro del MAPA: …») y, con su nivel
(grave/informativo), en la ficha del parte; al guardar solo llegan los
graves.

| Qué comprueba | Cuándo salta el aviso | Bloquea o avisa | Texto |
|---|---|---|---|
| Que el producto esté vigente | El fitosanitario tiene el registro revocado en el catálogo | **Avisa** | «[Producto] no está vigente en el registro del MAPA.» |
| Que el uso esté autorizado en tu cultivo | Ninguna fila del vademécum casa el producto con los cultivos del MAPA que valen para la familia de tu cultivo | **Avisa** | «[Producto] no está autorizado en [familia].» |
| Dosis máxima por hectárea | La dosis de la línea supera el máximo (con un margen del 1 % para el redondeo), comparando unidades (l/ha, ml/ha, kg/ha, g/ha) | **Avisa** | «Dosis de [X] l/ha: el máximo autorizado en [cultivo] es [Y] l/ha.» |
| Concentración máxima por hectolitro de caldo | La concentración (o la dosis dividida por el caldo) supera el máximo en ml/hL o g/hL | **Avisa** | «Concentración de [X] ml/hL: el máximo autorizado en [cultivo] es [Y] ml/hL.» |
| Dosis no comprobable | El MAPA da la dosis por hectolitro de caldo y el parte no tiene ni concentración ni caldo para convertirla | **Avisa** (informativo; en la ficha del parte) | «No se puede comprobar la dosis en [cultivo]: el MAPA la da por hectolitro de caldo y el parte no tiene el caldo.» |
| La plaga de la ficha 6 | Una línea de fitosanitario se guarda sin plaga (el cuaderno la pide) | **Avisa** | «Falta la plaga de [producto]: el cuaderno la pide. Añádela editando el parte.» |
| La máquina del tratamiento | El parte lleva fitosanitarios y ninguna máquina | **Avisa** | «El tratamiento no dice con qué máquina se aplicó: el cuaderno lo pide.» |
| Existencias | La línea deja el almacén en negativo (se gastó más de lo que consta que entró). Una vez por producto y almacén | **Avisa** | «El parte se ha guardado, pero [producto] queda en [N] [unidad] en [almacén]. Falta apuntar alguna entrada, o hay que hacer un recuento.» |
| Lote coherente con la línea | El lote elegido no es del producto de la línea, o no consta en el almacén elegido | **Bloquea** (error del formulario junto al campo; el parte no se guarda) | «Ese lote no es de [producto].» / «Ese lote no consta en ese almacén.» |
| Línea de tu explotación | Trabajador, máquina, producto, lote, almacén o proveedor de otra empresa en el parte | **Bloquea** (error de la línea) | — |

La comparación de dosis se hace contra los usos de **tu plaga** cuando el
nombre escrito casa con el del vademécum («repilo» vale para «Repilo del
olivo»); si no casa ninguno, se compara con el máximo del cultivo completo,
que nunca da un aviso falso.

## Avisar, nunca bloquear

Es una decisión tomada (27-sep-2026): un tratamiento que ya se hizo no deja de
ser cierto porque el registro diga que no toca, y bloquear el parte enseñaría
a mentir en las cantidades — justo el dato que va al cuaderno. Lo único que
impide guardar son las validaciones de integridad de la línea de arriba
(lote–producto–almacén, datos de otra empresa): el resto son avisos que se
corrigen editando el parte. Los negativos de almacén se ven en «Existencias»
y se arreglan apuntando la entrada que falta o con un recuento.

## Los avisos del almacén

En las pantallas de almacén hay avisos propios, calculados por explotación.
Ninguno bloquea nada:

| Aviso | Qué dice |
|---|---|
| Saldo negativo | «[Producto] queda en [N] [unidad] en [almacén]: se ha gastado más de lo que consta que entró.» |
| Almacén sin recuento | «[Almacén] no se ha contado nunca: hasta que no se haga el primer recuento, su saldo no significa nada.» |
| Traspaso encallado | «El traspaso de [origen] a [destino] lleva [N] días por el camino: ese producto no está contado en ningún almacén.» |
| Lote caducado o a punto | «El lote [código] de [producto] caducó/caduca el [fecha] y todavía queda producto.» |
| Registro revocado con existencias | «[Producto] tiene el registro revocado y quedan [N] [unidad] en [almacén].» |

Y las entradas avisan de lo que les falta para valer en una inspección: el nº
de albarán (ficha 14), el proveedor con su CIF, la foto del albarán y al menos
un producto.

## Relacionado

- [Registrar un tratamiento fitosanitario](../guias/registrar-tratamiento-fitosanitario.md) — cómo se apunta un tratamiento y qué avisos salen al guardar.
- [Registrar una fertilización](../guias/registrar-fertilizacion.md) — los fertilizantes no pasan por el vademécum; su comprobación es la ficha 13.
- [Tipos de parte](tipos-de-parte.md) — la ficha 6 del cuaderno y la hoja R-005.
