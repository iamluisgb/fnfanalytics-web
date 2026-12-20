---
title: Qué pasa con tu dictado
author: luis
reviewed_on: 2026-11-13
cuadrante: explicacion
modulo: voz
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b>
</p>

Pulsas «Terminar» y a los pocos segundos tienes un borrador para revisar. Entre
una cosa y la otra hay un recorrido: la grabación baja a la cola, se convierte
en texto, un modelo propone el parte y una persona —tú— lo confirma. Esta
página cuenta ese recorrido por dentro, porque la mejor razón para fiarte del
dictado no es que funcione, sino saber qué pasa con tu voz en cada paso. La
idea que gobierna todo: **nada se registra solo**, y **el modelo no inventa**.

## El recorrido, de la voz al borrador

**La grabación nace con su sello.** Cada grabación recibe en el móvil un
identificador único que viaja con ella. Con cobertura, sube enseguida; sin
cobertura, se queda guardada en la cola del móvil y sale sola en cuanto hay
red. Como el sello va dentro, un envío repetido —se cortó la red a mitad de
subida, el móvil reintentó— nunca crea dos partes: el servidor reconoce el
sello y devuelve el mismo dictado.

La hora del parte es la de la **grabación**, no la de la subida: un audio
grabado a las ocho de la mañana y subido a mediodía sigue siendo un parte de
las ocho.

**La subida no transcribe nada.** Lo único que hace la subida es dejar el
audio en la cola del servidor. Lo recoge un temporizador, de uno en uno, y
hace dos llamadas: primero pasa el audio a texto; para que los nombres de tu
casa salgan bien escritos, la transcripción recibe de antemano los nombres
propios de tu empresa (productos, máquinas, parcelas y personas). Después, un
modelo lee ese texto junto con **el catálogo de tu empresa** —labores,
cultivos, trabajadores, máquinas y productos que tienes dados de alta— y
propone el borrador.

**Y llega la comprobación que no es del modelo.** Todo lo propuesto se vuelve
a comprobar en el servidor, identificador por identificador, contra el
catálogo real de tu empresa. Un id que no está dado de alta se tira aunque el
modelo lo jure, y las horas y las cantidades se normalizan sin adornos. El
resultado es un borrador que aparece en «Por revisar» («◷ Por revisar», o
«✓ Sin dudas» si no tiene nada que preguntar), esperando a una persona.

La foto de un parte en papel hace el mismo camino y cae en la misma bandeja,
con las mismas reglas.

## Por qué fiarte del borrador

- **El modelo no inventa: elige.** Su única opción es escoger entre lo dado
  de alta en tu empresa. Lo que no encaja queda **en blanco** y se te
  pregunta: «No encuentro “Aerovital” entre tus productos». Un hueco es la
  verdad; un dato adivinado, no. Y esa regla se cumple dos veces: la del
  modelo y la del servidor que tira cualquier id ajeno al catálogo.

- **Lo oído va junto al dato.** Cuando lo que se entendió difiere del nombre
  del catálogo, se enseña al lado: «oído: “el T4”» junto a la máquina. Así
  sabes por qué conviene mirar esa fila sin tener que adivinarlo.

- **Lo que la app pone por sí solo, se confiesa.** Si no dijiste el
  horario, el borrador lleva uno de casa (de 08:00 a 14:30) para que no
  tengas que teclearlo, y la fila lo dice claro: «Horas puestas por la app ·
  confírmalas». Si hablaste en primera persona y no dijiste quién, quedas
  propuesto tú: «Propuesto: quien dictó». Si no dijiste la superficie, se
  supone la de los cultivos elegidos: «Supuesta: todo el cultivo».

- **La unidad no se supone.** Si dijiste «15 litros» de un producto que el
  catálogo lleva en kg, no se convierte a lo loco: sale el aviso
  «dicho en l; el catálogo lo lleva en kg». Una cantidad en la unidad
  equivocada sería un dato falso en el cuaderno, y eso se pregunta, no se
  resuelve solo.

Y al final del recorrido, la puerta: **nada se registra sin tu «Guardar
parte»**. Guardar manda al alta de siempre, la misma pantalla que si
teclearas el parte a mano, y se apunta qué corregiste respecto a lo
propuesto (qué campos cambiaron, no los valores): es la auditoría del
dictado.

## Si algo falla por el camino

- **El servicio puede fallar, y no se pierde nada.** Cuando la transcripción
  o el modelo fallan, el dictado se reintenta solo a los **1, 5, 30 y 120
  minutos** — cinco intentos en total. Si tras el último sigue sin salir,
  queda en «No se pudo leer» y ya no se reintenta solo. Si la culpa es
  nuestra (el servicio caído o saturado, la clave caducada), el audio se
  queda guardado en la bandeja: le das a «Volver a intentar» cuando esté
  arreglado. Y un audio sin voz no se reintenta ni una vez: «No se entendió
  nada en el audio».

- **Hay un tope diario: 100 envíos por persona en 24 horas** (audios y
  fotos juntos). Al llegar a él, la app te lo dice así: «Se mandará solo más
  tarde». La cola del móvil lo reintenta después; lo grabado no se pierde.

## Lo que se guarda y lo que se tira

Al pulsar «Guardar parte», el audio se borra —son voces de personas
concretas— y queda la transcripción como justificante del asiento, que la
normativa (RD 1311/2012) pide conservar **tres años**. Pasado ese plazo, el
texto se borra y queda el esqueleto: fechas, estado y qué campos se
corrigieron, sin valores.

Y lo pendiente no se apila para siempre: un dictado que nadie confirma en
**30 días** se descarta solo («Caducado: nadie lo confirmó en 30 días»).

## Relacionado

- [Dictar un parte por voz](../guias/dictar-parte-voz.md)
- [Registrar un parte con foto del papel](../guias/parte-por-foto.md)
