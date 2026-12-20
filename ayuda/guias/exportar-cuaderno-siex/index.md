---
title: Exportar el cuaderno a SIEX
author: luis
reviewed_on: 2026-11-14
cuadrante: how-to
modulo: fields
---

<p class="doc-meta">Autor: <b>luis</b> · Revisado: <b>13-nov-2026</b></p>

Sacar el cuaderno de explotación de FnF para presentarlo en SIEX, el sistema de
información de explotaciones agrarias del FEGA donde vive el cuaderno digital.
FnF no se conecta a SIEX: te da el cuaderno montado —una pantalla para
revisarlo, cada ficha en CSV en el formato que pide el cuaderno digital y la
hoja imprimible— y la carga en SIEX la haces tú o tu asesor.

## Antes de empezar

- Los partes de la campaña apuntados: tratamientos, fertilizaciones y, para
  la ficha 14, las entradas de almacén confirmadas.
- Los recintos SIGPAC enlazados con sus cultivos
  ([Importar parcelas desde SIGPAC](importar-parcelas-sigpac.md)): las fichas
  6 y 13 citan cada parcela por su Nº ID.

## Pasos

1. **Abre «Campo → Cuaderno de explotación»** — si perteneces a varias
    explotaciones, sale una pantalla para elegir de cuál lo quieres.

2. **Comprueba la campaña** — sale la campaña agrícola en curso, del
    1 de octubre al 30 de septiembre (si tu explotación cierra en otro mes,
    pídenos que lo cambiemos). La norma no fija el rango: si quieres otro,
    cambia «Desde» y «Hasta» y pulsa «Ver».

3. **Repasa lo marcado como «falta»** — todo lo que el cuaderno exige y aún
    no está en la app sale marcado en rojo: es tu lista de pendientes. El caso
    más frecuente es el aviso «N de M filas sin Nº ID de parcela: sus cultivos
    no están enlazados con ningún recinto SIGPAC» — pulsa «Enlazar los
    recintos» y enlaza cada cultivo con el suyo; esas filas van al final de
    la ficha 6 hasta que lo hagas.

    ![La cabecera del cuaderno, con las fechas de campaña, los botones y los CSV por ficha](../img/guias/exportar-cuaderno-siex-cuaderno.png)

4. **Baja las fichas en CSV** — en «Descargar en CSV» tienes las fichas 3
    (parcelas, parte A), 4 (parcelas, parte B), 6 (actuaciones
    fitosanitarias), 13 (programa de fertilización) y 14 (entradas de
    productos). El fichero va en UTF-8 con punto y coma como separador: se
    abre bien en Excel en español. Las fichas 1, 2 y 5 (datos generales,
    carnés, equipos y asesoramiento) no tienen CSV: se ven en pantalla y
    salen al imprimir.

5. **Si también lo quieres en papel: «Imprimir»** — sale el cuaderno entero
    en A4 apaisado, con el titular, el NIF y la campaña en la cabecera y los
    huecos subrayados para rellenarlos a boli.

    <!-- captura: cuaderno impreso en A4 apaisado, con los huecos subrayados -->

6. **Cárgalo en SIEX** — entra en la web del cuaderno digital de tu comunidad
    con tu certificado o Cl@ve y apunta o importa las fichas de una en una.

    <!-- verificar: FnF no tiene integración con SIEX ni flujo documentado de
    carga; el cuaderno de FnF sigue el modelo de Extremadura, y los pasos
    exactos en la web de cada comunidad (importación masiva o captura manual)
    no están verificados. Confírmalo con el asesor o con FnF antes de
    presentarlo -->

## Si algo va mal

- **«No hay recintos cargados. Sin la ficha 3 no se puede presentar el
  cuaderno»** → importa los recintos
  ([Importar parcelas desde SIGPAC](importar-parcelas-sigpac.md)).
- **«Esta explotación no tiene perfil normativo. Sin él, las fichas 1 y 5 no
  se pueden completar»** → pídeselo al equipo de FnF: se crea una sola vez
  desde el panel de administración.
- **Una fila de la ficha 6 o 13 sin «Nº ID»** → su cultivo no está enlazado
  con ningún recinto, o su finca tiene varios y la app no adivina cuál: es un
  hueco a propósito, no un error. Enlázalo en «Recintos SIGPAC» y vuelve a
  abrir el cuaderno.
- **«Nadie ha aplicado fitosanitarios en este periodo»** en la ficha de
  carnés → es correcto si no hubo tratamientos: esa ficha lista a quien
  aplicó, no a la plantilla entera.
- **Faltan el nº de registro o la sustancia activa de un producto** → el
  producto no tiene el dato en su ficha: pásaselo a FnF con los datos de la
  etiqueta.
- **El CSV sale con los acentos raros** → si tu Excel no está en español,
  ábrelo con «Archivo → Abrir» eligiendo UTF-8 y el punto y coma como
  separador.

## Relacionado

- [Importar parcelas desde SIGPAC](importar-parcelas-sigpac.md)
- [Registrar un tratamiento fitosanitario](registrar-tratamiento-fitosanitario.md)
- [Registrar una fertilización](registrar-fertilizacion.md)
- [Llevar el almacén: entradas y salidas](almacen-entradas-salidas.md)
- [Invitar a tu asesor o a un trabajador](invitar-asesor-trabajador.md)
