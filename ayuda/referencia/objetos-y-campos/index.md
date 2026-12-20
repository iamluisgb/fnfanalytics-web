---
title: Objetos y campos
author: luis
reviewed_on: 2026-11-14
cuadrante: referencia
modulo: docs
---

<p class="doc-meta">Autor: <b>luis</b> · Revisado: <b>14-nov-2026</b> · <span>Generado con tools/generar_referencia.py — no editar a mano</span></p>

Los datos que guarda la app, tal como salen de la ontología: cada objeto con sus campos, su etiqueta en español y sus notas. Los campos sin etiqueta aparecen con su nombre técnico en `código`: es deuda pendiente, no un estilo.


## Explotaciones y parcelas (`fields`)

### Empresa — `Company`

CIF/NIF: Con letra, sin puntos ni guiones

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `name` | Razón social | CharField |  |
| `nif` | CIF/NIF | CharField | Con letra, sin puntos ni guiones |
| `email` | Correo electrónico | CharField | único |
| `phone_number` | Teléfono | CharField | opcional |
| `website` | Página web | CharField | opcional |
| `address` | Dirección | CharField |  |
| `town` | Municipio | CharField |  |
| `postal_code` | Código postal | FloatField |  |
| `province` | Provincia | CharField |  |
| `country` | País | CharField |  |
| `register` | Nº de registro | CharField | Registro de explotaciones o de industrias, si procede |
| `picture` | Logotipo | FileField | opcional |
| `representative_name` | Representante (nombre) | CharField |  |
| `representative_nif` | Representante (NIF) | CharField |  |
| `nivel_inventario` | nivel de inventario | PositiveSmallIntegerField | Valores: Apagado — ni menú ni movimientos · Solo entradas — registro de albaranes y Ficha 14 · Completo — existencias, consumo y trazabilidad |
| `controla_lotes` | `controla_lotes` | BooleanField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |
| `members` | Usuarios | ManyToManyField → User | relación N:M |

### Finca — `Farm`

Superficie (ha): En hectáreas.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `name` | Nombre | CharField |  |
| `area` | Superficie (ha) | FloatField | En hectáreas. |
| `type` | Tipo de tenencia | CharField | Valores: Arrendada · Propiedad · Estructura |
| `responsible` (`responsible_id`) | Responsable | ForeignKey → User |  |
| `is_active` | Activa | BooleanField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Familia de cultivos — `Family`

Cultivos del MAPA: Uno por línea, como los escribe el registro del MAPA.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `name` | Nombre | CharField |  |
| `observation` | Observaciones | TextField | opcional |
| `cultivos_mapa` | Cultivos del MAPA | TextField | Uno por línea, como los escribe el registro del MAPA. opcional |
| `usos_sigpac` | Usos SIGPAC | CharField | Códigos separados por espacios: VI, OV, TA, FY… opcional |

### Cultivo — `Crop`

Superficie (ha): En hectáreas.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `farm` (`farm_id`) | Finca | ForeignKey → Farm |  |
| `name` | Nombre | CharField |  |
| `area` | Superficie (ha) | FloatField | En hectáreas. |
| `family` (`family_id`) | Familia | ForeignKey → Family | La del registro del MAPA: con ella se comprueban los tratamientos. |
| `variety` | Variedad | CharField |  |
| `closure` | Fecha de cierre | DateTimeField | Se rellena cuando el cultivo deja de explotarse opcional |
| `is_active` | Activo | BooleanField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Acceso a empresa — `Membership`

Acceso de un usuario a una empresa: qué explotaciones puede ver cada persona.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `user` (`user_id`) | Usuario | ForeignKey → User |  |
| `profile` (`profile_id`) | perfil | ForeignKey → Profile |  |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Perfil normativo — `PerfilNormativo`

Nº operador de explotación: Nº de Operador de la Explotación (ROPO), ficha 5

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | OneToOneField → Company | único |
| `comunidad` | `comunidad` | CharField | Valores: Extremadura · Andalucía |
| `superficie_declarada` | Superficie declarada (ha) | FloatField | opcional |
| `n_registro_autonomico` | Nº registro autonómico | CharField | opcional |
| `n_registro_nacional` | Nº registro nacional | CharField | opcional |
| `n_operador_explotacion` | Nº operador de explotación | CharField | Nº de Operador de la Explotación (ROPO), ficha 5 opcional |
| `asesoramiento` | `asesoramiento` | CharField | Valores: Asesor externo · El titular es asesor y se asesora a sí mismo · Todos los cultivos exentos de asesoramiento |
| `asesor_propio` (`asesor_propio_id`) | `asesor_propio` | ForeignKey → Worker | opcional |
| `asesor_nombre` | `asesor_nombre` | CharField | opcional |
| `asesor_nif` | `asesor_nif` | CharField | opcional |
| `asesor_ropo` | Nº ROPO (asesor) | CharField | opcional |
| `asesor_entidad` | `asesor_entidad` | CharField | Agrupación o entidad (ATRIA, ADV, ASaVe...), ficha 5 opcional |
| `exige_registro_tratamientos` | `exige_registro_tratamientos` | BooleanField |  |
| `exige_cuaderno_fertilizacion` | `exige_cuaderno_fertilizacion` | BooleanField | Obligatorio en zona vulnerable a nitratos, ecológico y producción integrada. |
| `exige_cuaderno_digital` | `exige_cuaderno_digital` | BooleanField |  |
| `cuaderno_digital_desde` | `cuaderno_digital_desde` | DateField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Recinto SIGPAC — `Recinto`

N ID: N de orden dentro de la explotacion.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `numero_id` | N ID | PositiveIntegerField | N de orden dentro de la explotacion. |
| `farm` (`farm_id`) | Finca | ForeignKey → Farm | opcional |
| `provincia` | `provincia` | PositiveSmallIntegerField |  |
| `municipio` | `municipio` | PositiveSmallIntegerField |  |
| `agregado` | `agregado` | PositiveSmallIntegerField |  |
| `zona` | `zona` | PositiveSmallIntegerField |  |
| `poligono` | Polígono | PositiveIntegerField |  |
| `parcela` | `parcela` | PositiveIntegerField |  |
| `recinto` | `recinto` | PositiveIntegerField |  |
| `uso_sigpac` | Uso SIGPAC | CharField | TA, OV, VI, FY… según el SIGPAC. opcional |
| `superficie` | Superficie (ha) | FloatField | La del recinto, que es la que declara el cuaderno. opcional |
| `cultivo_declarado` | Cultivo declarado (SIGPAC) | CharField | opcional |
| `variedad` | `variedad` | CharField | opcional |
| `rexa` | REXA | CharField | opcional |
| `regimen_agua` | Secano / Regadio | CharField | opcional Valores: Secano · Regadio |
| `exposicion` | Aire libre / protegido | CharField | opcional Valores: Aire libre · Protegido |
| `asesoramiento_gip` | Sistema de asesoramiento en GIP | CharField | opcional |
| `anio_alta` | Año de alta | PositiveSmallIntegerField | opcional |
| `anio_baja` | Año de baja | PositiveSmallIntegerField | opcional |
| `lic_zepa` | LIC / ZEPA | BooleanField | opcional |
| `zona_vulnerable` | Zona vulnerable a nitratos | BooleanField | opcional |
| `distancia_pozos` | Distancia a pozos o tomas superficiales (m) | FloatField | opcional |
| `distancia_rios` | Distancia a rios o embalses de consumo humano (m) | FloatField | opcional |
| `estacion_control` | Estacion de control de referencia | CharField | opcional |
| `regimen_tenencia` | Régimen de tenencia | CharField | opcional Valores: Propiedad · Arrendamiento · Aparceria · Otros |
| `geometria` | Geometría | JSONField | Polígono en GeoJSON (WGS84) opcional |
| `is_active` | Activo | BooleanField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |
| `crops` | Cultivos que hay dentro | ManyToManyField → Crop | opcional relación N:M |

## Partes de trabajo (`activities`)

### Tipo de labor — `TypeActivity`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `name` | Nombre | CharField |  |
| `observation` | Observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Labor — `Activity`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `name` | Nombre | CharField |  |
| `is_active` | Activa | BooleanField |  |
| `type` (`type_id`) | Tipo de labor | ForeignKey → TypeActivity |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Parte de trabajo — `Task`

Volumen de caldo: Litros por hectárea

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `user` (`user_id`) | Creado por | ForeignKey → User | opcional |
| `profile` (`profile_id`) | perfil | ForeignKey → Profile | opcional |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `worked_area` | Superficie trabajada (ha) | FloatField | opcional |
| `init_date` | Fecha de inicio | DateField |  |
| `end_date` | Fecha de fin | DateField |  |
| `activity` (`activity_id`) | Labor | ForeignKey → Activity |  |
| `is_completed` | Completado | BooleanField |  |
| `observation` | Observaciones | TextField | opcional |
| `spray_volume_ha` | Volumen de caldo | FloatField | Litros por hectárea opcional |
| `grupo` | Grupo | UUIDField | no editable |
| `cliente_id` | Id del móvil | UUIDField | no editable único |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |
| `crops` | Cultivos | ManyToManyField → Crop | relación N:M |

### Mano de obra del parte — `PartWorker`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `task` (`task_id`) | Parte | ForeignKey → Task |  |
| `init_date` | Fecha de inicio | DateField |  |
| `end_date` | Fecha de fin | DateField |  |
| `init_hour` | Hora de inicio | TimeField |  |
| `end_hour` | Hora de fin | TimeField |  |
| `rest` | Descanso | TimeField | opcional |
| `worker` | Trabajadores | ManyToManyField → Worker | relación N:M |

### Maquinaria del parte — `PartMachinery`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `task` (`task_id`) | Parte | ForeignKey → Task |  |
| `time` | Tiempo (h) | TimeField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |
| `machine` | Máquinas | ManyToManyField → Machine | relación N:M |

### Producto aplicado — `PartProduct`

Orden del asesor: Marcado si viene de la orden del asesor técnico

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `task` (`task_id`) | Parte | ForeignKey → Task |  |
| `product` (`product_id`) | Producto | ForeignKey → Product |  |
| `quantity` | Cantidad | FloatField |  |
| `unit` | Unidad | CharField | Valores: l — litros · ml — mililitros · kg — kilogramos · g — gramos · ud — unidades · m — metros · m² — metros cuadrados |
| `almacen` (`almacen_id`) | Almacén del que sale | ForeignKey → Almacen | opcional |
| `lote` (`lote_id`) | Lote | ForeignKey → Lote | opcional |
| `dosis` | Dosis | FloatField | opcional |
| `dosis_unit` | Unidad de dosis | CharField | opcional |
| `concentration` | Concentración | FloatField | opcional |
| `concentration_unit` | Unidad de concentración | CharField | opcional |
| `pest_disease` | Plaga o enfermedad | CharField | opcional |
| `superficie_tratada` | Superficie tratada | CharField | opcional Valores: Total (toda la parcela) · Parcial (más del 10 %) · Focos o rodales (menos del 10 %) |
| `orden_asesor` | Orden del asesor | BooleanField | Marcado si viene de la orden del asesor técnico opcional |
| `eficacia` | Eficacia | CharField | opcional Valores: Buena · Regular · Mala |
| `tecnica` | Técnica de aplicación | CharField | opcional Valores: Inyección · Inmersión · Espolvoreo · Granulado · Pulverización · Atomización · Cebo · Agua de riego · Otros |
| `otras_medidas` | Otras medidas | CharField | opcional |
| `tipo_fertilizacion` | Tipo de fertilización | CharField | opcional Valores: Fertirrigación · Abonado de fondo · Abonado de cobertera |
| `albaran` | Albarán | CharField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Servicio externo — `ExternalService`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `task` (`task_id`) | Parte | ForeignKey → Task |  |
| `supplier` (`supplier_id`) | Proveedor | ForeignKey → Supplier |  |
| `time_hour` | Horas | IntegerField | opcional |
| `time_min` | Minutos | IntegerField | opcional |
| `cost_by_hour` | Coste por hora (€) | FloatField | opcional |
| `cost_by_ha` | Coste por ha (€) | FloatField |  |
| `total_cost` | Coste total (€) | FloatField |  |
| `observation` | Observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Palet — `Pallet`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `date` | Fecha | DateField |  |
| `pallet` | Nº de palés | IntegerField | opcional |
| `weight` | Peso (kg) | IntegerField | opcional |
| `observation` | Observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |
| `crops` | Cultivos | ManyToManyField → Crop | relación N:M |

### Caja — `Box`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `Pallet` (`Pallet_id`) | Palet | ForeignKey → Pallet |  |
| `name` | Nombre | CharField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

## Trabajadores y proveedores (`contacts`)

### Trabajador — `Worker`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `name` | Nombre y apellidos | CharField |  |
| `nif` | NIF/NIE | CharField |  |
| `qualification` | Categoría profesional | CharField | Valores: Básico · Cualificado · Fumigador · Asesor · Tractorista (uso interno, no es carné oficial) |
| `anio_alta` | Año de alta | PositiveSmallIntegerField | opcional |
| `anio_baja` | Año de baja | PositiveSmallIntegerField | opcional |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `email` | Correo electrónico | CharField | opcional único |
| `phone_number` | Teléfono | CharField | opcional |
| `address` | Dirección | CharField | opcional |
| `town` | Municipio | CharField | opcional |
| `postal_code` | Código postal | FloatField | opcional |
| `province` | Provincia | CharField | opcional |
| `country` | País | CharField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Proveedor — `Supplier`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `name` | Nombre | CharField |  |
| `nif` | CIF/NIF | CharField |  |
| `email` | Correo electrónico | CharField | único |
| `phone_number` | Teléfono | CharField | opcional |
| `address` | Dirección | CharField | opcional |
| `town` | Municipio | CharField | opcional |
| `postal_code` | Código postal | FloatField | opcional |
| `province` | Provincia | CharField | opcional |
| `country` | País | CharField | opcional |

## Costes (`costs`)

### Coste de trabajador — `WorkerCost`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `worker` (`worker_id`) | trabajador | ForeignKey → Worker |  |
| `price` | precio | FloatField |  |
| `date` | fecha | DateField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Coste de maquinaria — `MachineryCost`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `machine` (`machine_id`) | máquina | ForeignKey → Machine |  |
| `price` | precio | FloatField |  |
| `date` | fecha | DateField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Coste de producto — `ProductCost`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `price` | precio | FloatField |  |
| `date` | fecha | DateField |  |
| `origen` | `origen` | CharField | Valores: A mano · Precio medio ponderado de los albaranes · Media de las compras de 12 meses |
| `entrada` (`entrada_id`) | `entrada` | ForeignKey → Entrada | opcional |
| `detalle` | `detalle` | CharField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

## Maquinaria (`machinery`)

### Máquina — `Machine`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company | opcional |
| `name` | nombre | CharField |  |
| `vehicle_registration` | matrícula | CharField | opcional |
| `brand` | marca | CharField | opcional |
| `es_equipo_aplicacion` | `es_equipo_aplicacion` | BooleanField |  |
| `tipo_identificacion` | `tipo_identificacion` | CharField | opcional Valores: Nº ROMA · Nº censo de maquinaria de aplicación · Nº de bastidor · Nº de serie · Sin identificación (p. ej. mochila) |
| `identificacion` | `identificacion` | CharField | opcional |
| `fecha_adquisicion` | `fecha_adquisicion` | DateField | opcional |
| `fecha_ultima_inspeccion` | `fecha_ultima_inspeccion` | DateField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Mantenimiento — `Maintenance`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `machine` (`machine_id`) | máquina | ForeignKey → Machine |  |
| `type` | tipo | CharField |  |
| `date` | fecha | DateField |  |
| `cost` | coste | FloatField |  |
| `observations` | observaciones | CharField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Trabajador de mantenimiento — `MaintenanceWorker`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `Maintenance` (`Maintenance_id`) | mantenimiento | ForeignKey → Maintenance |  |
| `init_hour` | hora de inicio | TimeField |  |
| `end_hour` | hora de fin | TimeField |  |
| `rest` | descanso | TimeField | opcional |
| `worker` | trabajadores | ManyToManyField → Worker | relación N:M |

### Consumo — `Consumption`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `machine` (`machine_id`) | máquina | ForeignKey → Machine |  |
| `date` | fecha | DateField |  |
| `counter` | contador | FloatField | opcional |
| `unit_count` | unidad del contador | CharField | opcional |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `quantity` | cantidad | FloatField |  |
| `unit_product` | unidad del producto | CharField |  |

## Almacén y productos (`warehouse`)

### Tipo de producto — `TypeProduct`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `name` | nombre | CharField |  |
| `observation` | observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Producto — `Product`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `name` | nombre | CharField |  |
| `type` (`type_id`) | tipo | ForeignKey → TypeProduct |  |
| `manufacturer` | fabricante | CharField | opcional |
| `composition` | composición | TextField | opcional |
| `registration` | nº de registro | CharField | opcional |
| `unit` | unidad | CharField | Valores: l — litros · ml — mililitros · kg — kilogramos · g — gramos · ud — unidades · m — metros · m² — metros cuadrados |
| `allowed` | autorizado | BooleanField | opcional |
| `link` | enlace | CharField | opcional |
| `titular` | `titular` | CharField | opcional |
| `fecha_inscripcion` | `fecha_inscripcion` | DateField | opcional |
| `fecha_caducidad` | `fecha_caducidad` | DateField | opcional |
| `funciones` | `funciones` | CharField | opcional |
| `sustancias` | `sustancias` | CharField | opcional |
| `tipo_preparado` | `tipo_preparado` | CharField | opcional |
| `riqueza_n` | % N | FloatField | opcional |
| `riqueza_p` | % P2O5 | FloatField | opcional |
| `riqueza_k` | % K2O | FloatField | opcional |
| `observaciones` | `observaciones` | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Catálogo — `Catalog`

Catálogo de una empresa: qué productos tiene dados de alta.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Almacén — `Almacen`

código: Referencia corta para los albaranes (p. ej. NAVE-1)

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `name` | nombre | CharField |  |
| `codigo` | código | CharField | Referencia corta para los albaranes (p. ej. NAVE-1) opcional |
| `tipo` | `tipo` | CharField | Valores: Nave o almacén general · Armario o local de fitosanitarios · Almacén de finca · Móvil (remolque, cuba, furgoneta) |
| `farm` (`farm_id`) | finca | ForeignKey → Farm | Finca donde está, si está en una opcional |
| `es_principal` | es el principal | BooleanField | El que se propone por defecto al apuntar una entrada o un consumo. |
| `is_active` | activo | BooleanField |  |
| `address` | dirección | CharField | opcional |
| `town` | municipio | CharField | opcional |
| `province` | provincia | CharField | opcional |
| `postal_code` | código postal | CharField | opcional |
| `latitud` | `latitud` | DecimalField | opcional |
| `longitud` | `longitud` | DecimalField | opcional |
| `referencia_sigpac` | `referencia_sigpac` | CharField | opcional |
| `responsable` (`responsable_id`) | `responsable` | ForeignKey → User | opcional |
| `telefono` | teléfono | CharField | opcional |
| `guarda_fitosanitarios` | `guarda_fitosanitarios` | BooleanField |  |
| `cerrado_con_llave` | `cerrado_con_llave` | BooleanField | opcional |
| `ventilacion` | ventilación | BooleanField | opcional |
| `separado_de_alimentos` | `separado_de_alimentos` | BooleanField | opcional |
| `cubeto_retencion` | cubeto de retención | BooleanField | opcional |
| `material_absorbente` | `material_absorbente` | BooleanField | opcional |
| `senalizacion` | señalización | BooleanField | opcional |
| `agua_o_lavaojos` | `agua_o_lavaojos` | BooleanField | opcional |
| `extintor` | `extintor` | BooleanField | opcional |
| `botiquin` | botiquín | BooleanField | opcional |
| `epi_disponible` | EPI disponible | BooleanField | opcional |
| `capacidad` | `capacidad` | CharField | Superficie o volumen, en texto libre (p. ej. 12 m²) opcional |
| `inventario_desde` | `inventario_desde` | DateField | La fija el primer recuento cerrado. opcional |
| `observation` | observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Lote — `Lote`

caducidad: La del envase.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `codigo` | código | CharField | opcional |
| `caducidad` | `caducidad` | DateField | La del envase. opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |

### Movimiento — `Movimiento`

cantidad: Con signo: positiva entra, negativa sale

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `almacen` (`almacen_id`) | almacén | ForeignKey → Almacen |  |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `lote` (`lote_id`) | `lote` | ForeignKey → Lote | opcional |
| `tipo` | `tipo` | CharField | Valores: Entrada · Consumo en parte · Traspaso: salida · Traspaso: entrada · Ajuste de recuento · Baja, merma o retirada · Devolución a proveedor |
| `cantidad` | `cantidad` | FloatField | Con signo: positiva entra, negativa sale |
| `unit` | unidad | CharField | Valores: l — litros · ml — mililitros · kg — kilogramos · g — gramos · ud — unidades · m — metros · m² — metros cuadrados |
| `fecha` | `fecha` | DateField |  |
| `coste_unitario` | `coste_unitario` | FloatField | opcional |
| `task` (`task_id`) | parte | ForeignKey → Task | opcional |
| `entrada` (`entrada_id`) | albarán de entrada | ForeignKey → Entrada | opcional |
| `traspaso` (`traspaso_id`) | `traspaso` | ForeignKey → Traspaso | opcional |
| `recuento` (`recuento_id`) | `recuento` | ForeignKey → Recuento | opcional |
| `user` (`user_id`) | apuntado por | ForeignKey → User |  |
| `observation` | observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |

### Recuento — `Recuento`

fecha: El día en que se contó.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `almacen` (`almacen_id`) | almacén | ForeignKey → Almacen |  |
| `fecha` | `fecha` | DateField | El día en que se contó. |
| `cerrado` | `cerrado` | BooleanField |  |
| `user` (`user_id`) | contado por | ForeignKey → User | opcional |
| `observation` | observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Línea de recuento — `RecuentoLinea`

según el libro: Foto del saldo en el momento de abrir el recuento

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `recuento` (`recuento_id`) | `recuento` | ForeignKey → Recuento |  |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `lote` (`lote_id`) | `lote` | ForeignKey → Lote | opcional |
| `cantidad_teorica` | según el libro | FloatField | Foto del saldo en el momento de abrir el recuento |
| `cantidad_contada` | contado | FloatField | opcional |
| `unit` | unidad | CharField | opcional Valores: l — litros · ml — mililitros · kg — kilogramos · g — gramos · ud — unidades · m — metros · m² — metros cuadrados |

### Entrada de almacén — `Entrada`

nº de albarán: O el de la factura

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `almacen` (`almacen_id`) | almacén | ForeignKey → Almacen |  |
| `supplier` (`supplier_id`) | proveedor | ForeignKey → Supplier | opcional |
| `fecha` | `fecha` | DateField |  |
| `albaran` | nº de albarán | CharField | O el de la factura opcional |
| `documento` | foto del albarán | FileField | opcional |
| `confirmada` | `confirmada` | BooleanField |  |
| `user` (`user_id`) | apuntada por | ForeignKey → User | opcional |
| `observation` | observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Línea de entrada — `EntradaLinea`

precio por unidad: Sin IVA.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `entrada` (`entrada_id`) | `entrada` | ForeignKey → Entrada |  |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `lote` (`lote_id`) | `lote` | ForeignKey → Lote | opcional |
| `cantidad` | `cantidad` | FloatField |  |
| `unit` | unidad | CharField | opcional Valores: l — litros · ml — mililitros · kg — kilogramos · g — gramos · ud — unidades · m — metros · m² — metros cuadrados |
| `precio_unitario` | precio por unidad | FloatField | Sin IVA. opcional |

### Traspaso — `Traspaso`

Mover producto de un almacén a otro.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company |  |
| `origen` (`origen_id`) | `origen` | ForeignKey → Almacen |  |
| `destino` (`destino_id`) | `destino` | ForeignKey → Almacen |  |
| `fecha_salida` | fecha de salida | DateField |  |
| `fecha_recepcion` | fecha de recepción | DateField | opcional |
| `estado` | `estado` | CharField | Valores: Borrador · En tránsito · Recibido |
| `responsable` (`responsable_id`) | `responsable` | ForeignKey → User | opcional |
| `observation` | observaciones | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Línea de traspaso — `TraspasoLinea`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `traspaso` (`traspaso_id`) | `traspaso` | ForeignKey → Traspaso |  |
| `product` (`product_id`) | producto | ForeignKey → Product |  |
| `lote` (`lote_id`) | `lote` | ForeignKey → Lote | opcional |
| `cantidad_enviada` | enviado | FloatField |  |
| `cantidad_recibida` | recibido | FloatField | opcional |
| `unit` | unidad | CharField | opcional Valores: l — litros · ml — mililitros · kg — kilogramos · g — gramos · ud — unidades · m — metros · m² — metros cuadrados |

### Carga de usos del MAPA — `CargaUsos`

Una carga del CSV de usos: de qué fecha es la fuente y cuánto trajo.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `fecha_fuente` | `fecha_fuente` | DateField |  |
| `fichero` | `fichero` | CharField |  |
| `filas` | `filas` | PositiveIntegerField |  |
| `productos` | `productos` | PositiveIntegerField |  |
| `created` | Fecha de alta | DateTimeField | se rellena sola |

### Uso autorizado — `UsoAutorizado`

Una fila de la tabla de usos de la ficha oficial de un producto.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `carga` (`carga_id`) | `carga` | ForeignKey → CargaUsos |  |
| `clave` | `clave` | CharField |  |
| `num_registro` | `num_registro` | CharField |  |
| `id_producto` | `id_producto` | PositiveIntegerField |  |
| `vigente` | `vigente` | BooleanField |  |
| `cultivo` | `cultivo` | CharField |  |
| `plaga` | `plaga` | CharField | opcional |
| `plaga_comun` | `plaga_comun` | CharField | opcional |
| `plaga_cientifico` | `plaga_cientifico` | CharField | opcional |
| `arrastrado` | `arrastrado` | CharField | opcional |
| `dosis_min` | `dosis_min` | FloatField | opcional |
| `dosis_max` | `dosis_max` | FloatField | opcional |
| `dosis_unidad` | `dosis_unidad` | CharField | opcional |
| `dosis_base` | `dosis_base` | CharField | opcional |
| `dosis_min_norm` | `dosis_min_norm` | FloatField | opcional |
| `dosis_max_norm` | `dosis_max_norm` | FloatField | opcional |
| `dosis_unidad_norm` | `dosis_unidad_norm` | CharField | opcional |
| `caldo_min` | `caldo_min` | FloatField | opcional |
| `caldo_max` | `caldo_max` | FloatField | opcional |
| `caldo_unidad` | `caldo_unidad` | CharField | opcional |
| `max_aplicaciones` | `max_aplicaciones` | PositiveSmallIntegerField | opcional |
| `intervalo_dias` | `intervalo_dias` | PositiveSmallIntegerField | opcional |
| `plazo_seguridad_dias` | `plazo_seguridad_dias` | PositiveSmallIntegerField | opcional |
| `condiciones` | `condiciones` | TextField | opcional |
| `pagina` | `pagina` | PositiveSmallIntegerField | opcional |

### Novedad del registro — `Novedad`

Lo que cambió en una revisión del registro del MAPA (deploy/actualizar_mapa.sh).

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `ejecucion` | `ejecucion` | CharField | único |
| `tipo` | `tipo` | CharField | Valores: Revisión semanal del registro · Revisión mensual de usos |
| `ok` | `ok` | BooleanField |  |
| `error` | `error` | TextField | opcional |
| `detalle` | `detalle` | JSONField |  |
| `created` | `created` | DateTimeField | se rellena sola |
| `modified` | `modified` | DateTimeField | se rellena sola |

## Partes por voz (`voz`)

### Dictado — `Dictado`

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Empresa | ForeignKey → Company |  |
| `origen` | Origen | CharField | Valores: Dictado · Foto de un parte en papel |
| `user` (`user_id`) | Quién dictó | ForeignKey → User |  |
| `audio` | Audio | FileField | opcional |
| `imagen` | Foto | FileField | opcional |
| `hoja` (`hoja_id`) | Hoja | ForeignKey → Dictado | opcional |
| `grabado` | Grabado | DateTimeField |  |
| `estado` | Estado | CharField | Valores: Pendiente de procesar · Borrador listo para confirmar · Confirmado: ya es un parte · Descartado · No se pudo procesar |
| `transcripcion` | Transcripción | TextField | opcional |
| `borrador` | Borrador | TextField | opcional |
| `error` | Error | TextField | opcional |
| `intentos` | Intentos | PositiveSmallIntegerField |  |
| `proximo_intento` | Próximo intento | DateTimeField | opcional |
| `task` (`task_id`) | Parte | ForeignKey → Task | opcional |
| `confirmado_por` (`confirmado_por_id`) | Confirmado por | ForeignKey → User | opcional |
| `confirmado` | Confirmado | DateTimeField | opcional |
| `correcciones` | Correcciones | TextField | opcional |
| `purgado` | Purgado | DateTimeField | opcional |
| `cliente_id` | Id del móvil | UUIDField | no editable único |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Envío desde el móvil — `EnvioDelMovil`

Una petición que llegó desde la cola del móvil (relanzamiento/30 §F4).

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `user` (`user_id`) | Quién | ForeignKey → User |  |
| `tipo` | Tipo | CharField | Valores: Dictado · Foto · Parte escrito |
| `cliente_id` | Id del móvil | UUIDField |  |
| `resultado` | Respuesta | PositiveSmallIntegerField |  |
| `espera_ms` | Espera en el móvil (ms) | PositiveBigIntegerField | opcional |
| `intentos` | Intento nº | PositiveSmallIntegerField | opcional |
| `created` | Llegó | DateTimeField | se rellena sola |

## Usuarios y accesos (`users`)

### Perfil de usuario — `Profile`

Profile model.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `user` (`user_id`) | usuario | OneToOneField → User | único |
| `website` | web | CharField | opcional |
| `biography` | biografía | TextField | opcional |
| `phone_number` | teléfono | CharField | opcional |
| `picture` | foto | FileField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### App BI — `AppBI`

Enlace de la empresa a su cuadro de mando de BI (la app Shiny), con su nombre y descripción.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | empresa | ForeignKey → Company | opcional |
| `name` | nombre | CharField |  |
| `link` | enlace | CharField |  |
| `description` | descripción | TextField | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |
| `modified` | Última modificación | DateTimeField | se rellena sola |

### Invitación — `Invitacion`

Nombre: Opcional: si lo sabes, le aparece ya escrito.

| Campo | Etiqueta | Tipo | Notas |
|---|---|---|---|
| `id` | ID | AutoField | clave primaria automática |
| `company` (`company_id`) | Explotación | ForeignKey → Company |  |
| `email` | Correo | CharField |  |
| `nombre` | Nombre | CharField | Opcional: si lo sabes, le aparece ya escrito. opcional |
| `token` | código | CharField | no editable único |
| `invitado_por` (`invitado_por_id`) | Invita | ForeignKey → User | opcional |
| `caduca` | Caduca | DateTimeField |  |
| `enviada` | Enviada | DateTimeField | opcional |
| `aceptada` | Aceptada | DateTimeField | opcional |
| `usuario` (`usuario_id`) | Cuenta | ForeignKey → User | opcional |
| `created` | Fecha de alta | DateTimeField | se rellena sola |

