---
title: Roles y permisos
author: luis
reviewed_on: 2026-11-13
cuadrante: referencia
modulo: users
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b>
</p>

Cómo se decide hoy quién ve qué en FnF Analytics. La respuesta corta: **no hay
roles todavía**. Quien entra en una explotación, la ve entera — partes, cuaderno,
almacén, costes, maquinaria, equipo — y puede tocar todo. Lo único que recorta lo
que se ve es a qué explotaciones perteneces, no quién eres dentro de ellas.

El acceso se concede por invitación (un enlace personal que caduca a los 7 días)
y las invitaciones y las explotaciones las crea hoy el equipo de FnF. El modelo
de invitación ya está preparado para llevar el rol cuando los roles existan;
hoy no lo lleva nadie.

## Cómo se guarda el acceso

El modelo `Membership` («acceso a empresa») es la tabla que une a una persona con
una explotación. No tiene ningún campo de rol ni de permiso: o estás dentro, o
no estás.

| Campo | Qué es |
|---|---|
| `user` | La cuenta con la que entra. |
| `profile` | Su perfil (teléfono, foto, biografía). |
| `company` | La explotación a la que pertenece. |
| `created` / `modified` | Fecha de alta y última modificación. |

Consecuencias de cómo está montado:

- Una misma persona puede pertenecer a varias explotaciones (y cambia entre
  ellas al entrar).
- Todas las vistas de la app filtran los datos por las explotaciones de tu
  `Membership`: nunca ves datos de una explotación ajena, pero dentro de la
  tuya lo ves todo.
- Sin sesión iniciada no se ve nada: todas las pantallas exigen entrar.

## Quién puede hacer qué hoy

| Quién | Qué puede hacer hoy |
|---|---|
| Miembro de la explotación (cualquier cuenta dentro, sea el titular, el asesor o el encargado) | Ver y editar todo de sus explotaciones: partes, partes por voz, palés y cajas, mapa, campo (fincas, cultivos, recintos SIGPAC, cuaderno), almacén, maquinaria, equipo, costes y el menú BI. Su perfil propio. |
| Persona con invitación sin aceptar | Nada todavía: el enlace solo vale 7 días y añade su correo a la explotación al aceptarlo. |
| Trabajador de «Equipo → Trabajadores» | Nada: es una ficha de datos (nombre, NIF, categoría profesional, año de alta) para el cuaderno y los costes, **no es una cuenta** — no entra en la app ni recibe nada. Que un trabajador quiera entrar es una invitación como otra cualquiera. |
| Equipo de FnF (`is_staff`) | El panel de administración de Django (ruta aparte, configurable): crear explotaciones, crear y reenviar invitaciones, dar de alta clientes con su explotación y su invitación en un paso, editar apps BI y consultar el historial de quién cambió qué. Nadie más ve ese panel. |
| Superusuario de FnF | Todo lo anterior, y «ver la app como este usuario» (django-hijack) para depurar incidencias sin pedirle la contraseña a nadie. Solo superusuarios, y nunca suplantando a otro superusuario. |
| Panel de BI (la app externa) | No es una persona: es un token que solo lee los datos de su explotación (ver [Para desarrolladores — API de BI](developer-bi-api.md)). |

## Lo que ve todo miembro (igual para todos)

El menú lateral es el mismo para cada miembro de la explotación. Las dos
excepciones dependen de **la explotación**, no de la persona: «Stock» y
«Entradas» solo aparecen si la explotación lleva existencias o inventario.

| Menú | Qué hay dentro |
|---|---|
| Inicio | Novedades del registro. |
| Partes | Partes de trabajo, también los dictados y fotos pendientes de revisar. |
| Palés y cajas | Registro de palés y cajas. |
| Mapa | El mapa de recintos. |
| Campo | Fincas, cultivos, recintos SIGPAC y cuaderno de explotación. |
| Almacén | Stock, entradas y productos. |
| Maquinaria | Parque, mantenimientos y consumos. |
| Equipo | Trabajadores y proveedores. |
| Costes | Mano de obra, maquinaria y productos. |
| BI | Los enlaces a los paneles de la explotación. |
| Cuenta → Mi perfil | Tus datos personales. |

## Los roles, cuando lleguen

Hoy la palabra «asesor» o «encargado» no cambia nada: el asesor que entra ve lo
mismo que el titular. Los roles están planificados — la invitación que hoy solo
dice correo y explotación llevará también el rol, y desde ahí cada menú podrá
recortarse por persona. Esta página se reescribirá cuando eso exista; hasta
entonces, lo dicho arriba es lo que hay.

## Relacionado

- [Invitar a tu asesor o a un trabajador](../guias/invitar-asesor-trabajador.md) — cómo entra hoy otra persona a la explotación.
- [Para desarrolladores — API de BI](developer-bi-api.md) — el otro acceso que existe: el token del panel BI.
