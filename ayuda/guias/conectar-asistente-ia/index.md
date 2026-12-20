---
title: Conectar FnF con Claude o ChatGPT
author: luis
reviewed_on: 2026-11-14
cuadrante: how-to
modulo: fnf_mcp
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>14-nov-2026</b>
</p>

Conecta tu asistente de IA a FnF y pregúntale por tus partes, tu almacén, tu
cuaderno o tus costes con los datos de tu explotación: «¿qué tratamientos
hicimos en el almendro en octubre?», «¿cuánto me cuesta la hectárea de viña?».
Tú eliges qué empresas ve y qué puede hacer. El asistente nunca crea ni cambia
nada por su cuenta: los partes que propone quedan en la bandeja y los confirma
una persona.

FnF se conecta como un servidor MCP (Model Context Protocol), el estándar con el
que los asistentes de inteligencia artificial se conectan a otras aplicaciones.
En Claude se llama «conector»; en ChatGPT, «app» o «plugin».

## Antes de empezar

- Un usuario de FnF con acceso a las empresas que quieres consultar.
- Una cuenta de Claude o de ChatGPT. En los planes de empresa de los dos, el
  conector lo añade primero quien administra la cuenta (lo explica cada sección).
- La dirección del servidor MCP de FnF, que es la misma para todos:

    ```
    https://app.fnfanalytics.com/mcp
    ```

## Pasos en Claude

Sirve para claude.ai, la app de escritorio y la del móvil. Con la cuenta
gratuita puedes tener un conector personalizado; con Pro y Max, los que quieras.

1. **Abre los conectores.** En Claude, «Customize» → «Connectors» (si tienes
   Claude en español, los mismos menús traducidos).
2. **Añade el de FnF.** Pulsa «+ Add» → «Add custom connector». Ponle de nombre
   `FnF` y pega la dirección del servidor. Pulsa «Continue» las veces que te lo
   pida, deja las opciones de inicio de sesión como vienen y pulsa «Add».
3. **Conecta.** Pulsa «Connect» junto al conector. Se abre FnF: entra con tu
   usuario y sigue en [Dar permiso en FnF](#dar-permiso-en-fnf).
4. **Úsalo en una conversación.** En el chat, el botón «+» de abajo a la
   izquierda → «Connectors» y activa FnF. Después, pregunta con normalidad.

**Planes Team y Enterprise:** el conector lo añade un propietario de la cuenta
en «Organization settings» → «Connectors», con la misma dirección. Después,
cada persona lo encuentra en «Customize» → «Connectors» y pulsa «Connect» con
su propio usuario de FnF.

<!-- verificar: rótulos de Claude en español; los de arriba son los de la ayuda de Claude (en inglés), 14-nov-2026 -->

## Pasos en ChatGPT

Se añade desde la web (chatgpt.com), también con la cuenta gratuita. Una vez
añadido, FnF sale en «Complementos».

1. **Añade el servidor.** En chatgpt.com, en el menú de la izquierda,
   «Complementos» → «+» → «Añadir servidor MCP personalizado».
2. **Rellénalo.** Nombre `FnF` y, si quieres, una «Descripción». En
   «Conexión», deja «URL del servidor» y pega la dirección. En «Autenticación»,
   deja «OAuth» (no hace falta tocar «Ajustes avanzados de OAuth»).
3. **Acepta el aviso.** Marca «Lo entiendo y quiero continuar» y pulsa «Crear
   como complemento».
4. **Conecta.** Se abre FnF: entra con tu usuario y sigue en
   [Dar permiso en FnF](#dar-permiso-en-fnf).
5. **Úsalo en una conversación.** En «Complementos» → FnF, pulsa «Probar en
   el chat». Para quitarlo o cambiarlo, «Gestionar» en esa misma pantalla.

**Planes Business, Enterprise y Edu:** puede que tu administrador tenga que
permitirlo antes para toda la organización, en la configuración del espacio de
trabajo.

<!-- verificar: rótulos del formulario comprobados en pantalla el 14-nov-2026 («Conexión», «URL del servidor», «Autenticación», «Lo entiendo y quiero continuar», «Crear como complemento»); «Complementos», «Probar en el chat» y «Gestionar» comprobados con una cuenta gratuita; falta el texto exacto de «Añadir servidor MCP personalizado» y si en Business el administrador tiene que permitirlo -->

## Dar permiso en FnF

Es la misma pantalla para Claude y ChatGPT: «Claude quiere conectarse a FnF»
(o el nombre del asistente).

1. **Elige las empresas.** «Todas mis empresas» (también las que se añadan más
   adelante) o «Solo algunas», y marca cuáles.
2. **Elige qué puede hacer.**
    - «Leer», siempre: consultar partes, almacén y cuaderno.
    - «Proponer»: dejar partes en la bandeja para que alguien los confirme.
    - «Costes»: ver precios y costes. Quien tenga la conexión verá lo que
      pagas y cobras: márcalo solo si lo necesitas.
3. **Pulsa «Permitir».** Vuelves al asistente, ya conectado.

El asistente nunca ve más de lo que ve tu usuario en FnF.

## Quitar la conexión

En FnF, menú «Asistentes de IA» → «Mis conexiones» → «Quitar» junto a la
conexión. Desde ese momento el asistente no puede pedir nada más. Si además
quieres que desaparezca del asistente, quítalo también allí (en Claude,
«Customize» → «Connectors» → «Remove»).

## Si algo va mal

- **«No se puede conectar. Este enlace ha caducado o no es válido.»** → la
  pantalla de permiso estuvo abierta demasiado tiempo. Vuelve al asistente y
  empieza otra vez la conexión.
- **El asistente dice que no tiene datos de una empresa** → esa empresa no está
  entre las que marcaste. Quita la conexión y vuelve a conectar eligiendo
  «Todas mis empresas» o marcándola.
- **No te enseña costes** → no marcaste «Costes». Igual que arriba: quita y
  vuelve a conectar con ese permiso.
- **«Aplicación no verificada»** en la pantalla de permiso → sigue solo si
  acabas de pedir tú la conexión desde tu asistente. Si no, pulsa «Cancelar».
- **Usas Claude Code, Cursor, n8n u otro programa sin inicio de sesión** → en
  FnF, «Asistentes de IA» → «Nueva conexión», elige empresas, permisos y
  caducidad y pulsa «Crear conexión». Copia la clave (solo se enseña una vez)
  y mándala en la cabecera `Authorization: Bearer`. Para Claude Code, la
  pantalla te da la orden lista para pegar.

## Relacionado

- [Ver el coste por hectárea](coste-por-hectarea.md) ·
  [Roles y permisos](../referencia/roles-y-permisos.md) ·
  [Cómo se calcula el coste por hectárea](../explicacion/como-se-calcula-el-coste.md)
