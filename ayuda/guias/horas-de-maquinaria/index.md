---
title: Registrar horas de maquinaria
author: luis
reviewed_on: 2026-11-13
cuadrante: how-to
modulo: machinery
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b>
</p>

El coste de una máquina sale de sus horas: horas apuntadas en los partes × el
€/h que tenga en «Costes». Aquí va cómo apuntar las horas (en la pantalla, por
voz o desde la hoja de papel del tractorista), el cuentahoras al repostar
(«Consumos») y las reparaciones («Mantenimientos»).

## Antes de empezar

- La máquina dada de alta: «Maquinaria» → «Parque».

## Pasos

1. **Da de alta la máquina (una sola vez).** «Maquinaria» → «Parque» →
    «Nueva máquina». Escribe el «Nombre» (como la llamáis: «T4», «el
    atomizador»), la «Marca» y la «Matrícula» → «Guardar máquina». La sección
    «Equipo de aplicación» es solo para atomizadores, pulverizadores y demás
    equipos que aplican productos: llevan su identificación (Nº ROMA, censo,
    bastidor o serie) y la «Última inspección», que el cuaderno pide.

    ![El «Parque», con las máquinas de la explotación y su identificación](../img/guias/horas-de-maquinaria-parque.png)

2. **Apunta las horas en el parte.** «Partes» → «Nuevo parte» y, en la fila
    «Maquinaria», «+ Añadir máquina»: elige la máquina y sus «Horas» →
    «Guardar parte». En el formulario completo del parte es la sección
    «Maquinaria» → «Añadir máquina», con la «Duración por día»: en un parte de
    varios días, es lo que trabajó la máquina cada día. En la ficha del parte,
    la sección «Maquinaria» enseña equipo, marca, matrícula y horas.

    <!-- captura: sección «Maquinaria» del parte con una línea de máquina y su duración -->

3. **O díctalas.** En un dictado vale «una hora y media con el John Deere»: la
    app casa la máquina por nombre o marca (el atomizador, la cuba o la mochila
    son máquinas aparte del tractor). Revisa las horas en «Por revisar» →
    «Guardar parte».

4. **O sácalas de la hoja del tractorista.** La hoja «Parte de tractorista»
    (R-004, descargable en fnfanalytics.com/plantillas) es de un tractorista,
    una máquina y un día: se escribe el número de la labor y el horómetro al
    empezar y al acabar —las horas salen de restar—, y el gasoil una sola vez,
    al repostar. Hazle una foto («Está en papel: foto») y revísala en «Por
    revisar» → «Revisar parte en papel».

    <!-- captura: hoja R-004 con el horómetro de inicio y fin de cada labor -->

5. **Apunta el cuentahoras al repostar.** «Maquinaria» → «Consumos» →
    «Nuevo consumo»: «Máquina», «Fecha», «Combustible», la «Cantidad» en litros
    y el «Contador», lo que marca el cuentahoras al repostar → «Guardar
    consumo». Es lo que lee el informe de Consumos del panel.

6. **Las reparaciones, aparte.** «Maquinaria» → «Mantenimientos» → «Nuevo
    mantenimiento»: «Máquina», «Qué se hizo», «Fecha», «Coste» (piezas y
    taller, sin la mano de obra propia) y, si la hizo gente tuya, «Añadir
    trabajador» con su «Quién», «Desde», «Hasta» y «Descanso» → «Guardar
    mantenimiento».

7. **Ponle precio.** Las horas valen lo que diga «Costes» → «Maquinaria»:
    abre la máquina y dale un «Nuevo precio» (€/h). Sin él, sus horas cuentan
    0 € en el panel: ver [Ver el coste por hectárea](coste-por-hectarea.md).

## Si algo va mal

- **«Sin maquinaria asignada» en la ficha del parte** → la línea quedó sin
  máquina (o se marcó «— Quitar —»): esas horas no cuentan para ninguna.
- **«El tratamiento no dice con qué máquina se aplicó: el cuaderno lo
  pide.»** → un fitosanitario sin máquina: el parte se guarda, pero el
  cuaderno necesita el equipo; edítalo y añádela.
- **Las horas cuentan 0 €** → la máquina está «✕ Sin precio» en «Costes» →
  «Maquinaria»: sus partes del último año entran a 0 € en el panel.
- **El informe de Consumos sale vacío** → sin «Consumos» apuntados no hay
  lecturas del cuentahoras que leer.

## Relacionado

- [Ver el coste por hectárea](coste-por-hectarea.md) · [Dictar un parte por voz](dictar-parte-voz.md) · [Registrar un parte con foto del papel](parte-por-foto.md) · [Registrar un tratamiento fitosanitario](registrar-tratamiento-fitosanitario.md)
