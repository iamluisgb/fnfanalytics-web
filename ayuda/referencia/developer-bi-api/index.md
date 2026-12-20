---
title: Para desarrolladores — API de BI
author: luis
reviewed_on: 2026-11-14
cuadrante: referencia
modulo: bi
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>14-nov-2026</b>
</p>

La interfaz para máquinas de FnF Analytics: un punto de acceso HTTPS de solo
lectura que alimenta los cuadros de mando de BI externos (Shiny). Los cuadros
de mando viven fuera del servidor de la app y la base de datos solo escucha en
local, así que en vez de conectarse por SQL leen de aquí. Hay una API REST
pública prevista; hoy esta fuente de BI es la única interfaz para máquinas.

URL base: `https://app.fnfanalytics.com/api/bi/`

## Autenticación

Aquí no hay cuentas de usuario: hay **un token por cuadro de mando**, y cada
token ve solo su empresa. Se manda en la cabecera `Authorization`:

```http
Authorization: Bearer <token>
```

| Regla | Detalle |
|---|---|
| Quién da el token | FnF, a petición de la empresa: escribe a [hola@fnfanalytics.com](mailto:hola@fnfanalytics.com). El token vive en el servidor, no en la app. |
| Alcance | Cada token está atado a una empresa y todas las consultas filtran por ella. Un token nunca puede leer filas de otra empresa. |
| Comparación | En tiempo constante y contra todos los tokens, sin salir antes: el tiempo de respuesta no delata con qué token has acertado. |
| Sin token, sin acceso | Sin un token válido, todos los puntos de acceso responden `401` con `{"detail": "No autorizado."}`. No hay acceso anónimo. |

## Puntos de acceso

Los dos son solo `GET` (cualquier otro método da `405`) y van comprimidos con
gzip si tu cliente manda `Accept-Encoding: gzip`.

| Método | Ruta | Devuelve |
|---|---|---|
| GET | `/api/bi/dataset/` | Todos los conjuntos de datos que necesita el cuadro de mando, en una sola llamada. |
| GET | `/api/bi/servicios-externos/` | Solo la tabla `servicios_externos`: alimenta la descarga en CSV de «Servicios externos» del cuadro de mando. |

### Formato de la respuesta

JSON por columnas: cada clave aparece una vez y las columnas mantienen
exactamente el orden en que las devuelve la base de datos. Esto es parte del
contrato: el lado de R renombra las columnas **por posición**, así que una
columna cambiada de sitio rompe el cuadro de mando sin avisar.

```json
{
  "generated_at": "2026-11-13T10:15:02",
  "datasets": {
    "tareas": {
      "columns": ["id", "init_date", "..."],
      "types":   {"id": "number", "init_date": "date"},
      "nrow": 2610,
      "data":    {"id": [1, 2], "init_date": ["2021-01-04", "2021-01-05"]}
    }
  }
}
```

Tipos que puede traer `types`: `bool`, `datetime`, `date`, `time`, `number`,
`string`, y `null` para una columna que todavía no tiene ningún valor. Los
valores son JSON nativo: fecha y hora como `AAAA-MM-DD HH:MM:SS`, fechas como
`AAAA-MM-DD`, horas como `HH:MM:SS` y decimales como números de coma flotante.

## Conjuntos de datos

Cada conjunto sale de una consulta SQL contra las tablas de producción. Todas
filtran por la empresa del token; el catálogo común de productos y labores
(`actividades`, `precios_producto`, y `productos` a través de los consumos de
maquinaria) incluye también la empresa general, donde se dan de alta los
elementos compartidos. `tareas` y `mano_obra` empiezan el `2021-01-01`; sus
variantes `_full` no tienen fecha de inicio y existen para que cada consumidor
reciba exactamente lo que dice su consulta.

| Conjunto | Tabla de origen | Notas |
|---|---|---|
| `tareas` | `activities_task` | Desde el 1-ene-2021. |
| `mano_obra` | `activities_partworker` | Mano de obra de esas tareas. |
| `tareas_full` | `activities_task` | Sin fecha de inicio. |
| `mano_obra_full` | `activities_partworker` | Sin fecha de inicio. |
| `mano_obra_trabajador` | `activities_partworker_worker` | Trabajadores de cada línea de mano de obra. |
| `precios_mano_obra` | `costs_workercost` | Tarifas de los trabajadores de la empresa. |
| `maquinaria` | `activities_partmachinery` | Líneas de maquinaria de las tareas. |
| `maquinaria_maquina` | `activities_partmachinery_machine` | Máquinas de cada línea. |
| `precios_maquinaria` | `costs_machinerycost` | Tarifas de las máquinas de la empresa. |
| `producto` | `activities_partproduct` | Líneas de producto de las tareas. |
| `precios_producto` | `costs_productcost` | La empresa **y** la empresa general (catálogo común). |
| `servicio` | `activities_externalservice` | Servicios externos de las tareas. |
| `actividades` | `activities_activity` | La empresa y la empresa general. |
| `fincas` | `fields_farm` | Fincas de la empresa. |
| `subfamilias` | `fields_family` | Catálogo común: la tabla entera, sin filtro. |
| `cultivos` | `fields_crop` | Cultivos de la empresa. |
| `tareas_cultivos` | `activities_task_crops` | Cultivos de cada tarea. |
| `maquinas` | `machinery_machine` | `id, name` de las máquinas de la empresa. |
| `mantenimientos` | `machinery_maintenance` | Solo algunas columnas. |
| `partes_mantenimiento` | `machinery_maintenanceworker` | Mano de obra de esos mantenimientos. |
| `partes_mantenimiento_trabajador` | `machinery_maintenanceworker_worker` | Trabajadores de cada uno. |
| `consumos` | `machinery_consumption` | Consumos de combustible y producto. |
| `productos` | `warehouse_product` | Productos que aparecen en los consumos. |
| `trabajadores` | `contacts_worker` | `id, name` de los trabajadores de la empresa. |

`servicios_externos` (con su propio punto de acceso) une tareas, labores,
cultivos, fincas, familias y proveedores, agrupado por tarea y con lo más
reciente primero.

## El enlace al cuadro de mando dentro de la app

Cada empresa tiene guardados el nombre, el enlace y la descripción de cada
cuadro de mando externo. La entrada «BI» del menú de la app lista esos
enlaces: llevan a la aplicación Shiny, que a su vez se autentica en
`/api/bi/` con el token de la empresa.

## Relacionado

- [Cómo se calcula el coste por hectárea](../explicacion/como-se-calcula-el-coste.md): de dónde salen los conjuntos de precios.
- [Roles y permisos](roles-y-permisos.md): quién ve qué dentro de la app.
