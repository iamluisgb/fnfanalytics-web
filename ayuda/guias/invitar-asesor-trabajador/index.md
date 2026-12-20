---
title: Invitar a tu asesor o a un trabajador
author: luis
reviewed_on: 2026-11-13
cuadrante: how-to
modulo: users
---

<p class="doc-meta">
  Autor: <b>luis</b> · Revisado: <b>2026-11-13</b>
</p>

Cómo entra otra persona —tu asesor, un encargado, un trabajador— a la
explotación en FnF Analytics. El alta es por invitación: hoy las invitaciones
las crea el equipo de FnF cuando se las pides, y la persona entra con un
enlace que le llega por correo. Dentro, quien entra ve la explotación entera:
aún no hay roles ni vistas recortadas.

## Antes de empezar

- Tu cuenta ya tiene que estar dentro de la explotación
  ([Dar de alta tu explotación](alta-explotacion.md)).
- El correo de la persona que vas a invitar: es con el que entrará siempre.

## Pasos

1. **Pide la invitación** — escribe a <hola@fnfanalytics.com> con el correo de
    la persona y tu explotación (el nombre le ayuda a que su pantalla de alta
    venga con su nombre ya escrito).

    <!-- verificar: hoy no hay ningún botón «invitar» dentro de la app; la
    invitación se crea desde el admin de FnF (InvitacionAdmin) o con el comando
    `manage.py invitar`. Si aparece un flujo en la app, esta guía cambia -->

2. **Avisa a la persona** — le llega un correo con asunto «Te invitan a
    [tu explotación] en FnF Analytics» y dentro el enlace. Vale 7 días. Si no
    lo ve, que mire el correo no deseado; también se le puede pasar el enlace
    por WhatsApp.

    <!-- captura: correo «Te invitan a…» con el enlace personal -->

3. **Que lo abra y cree su cuenta** — verá «Únete a [tu explotación]» con su
    correo ya puesto. Solo pone «Tu nombre y apellidos» y «Crea una contraseña»
    (al menos 8 caracteres, que no sea solo números, ni una palabra común, ni
    su nombre o su correo), marca «Acepto el aviso legal y la política de
    privacidad» y pulsa «Crear la cuenta y entrar». Entra directamente.

4. **Si ya tenía cuenta** — tu asesor ya lleva otras explotaciones en FnF con
    ese correo: verá «Ya tienes una cuenta con [su correo]. Entra con ella y te
    añadimos a [tu explotación]». Pulsa «Entrar y unirme» y la explotación se
    añade a su cuenta; no crea una nueva.

5. **Ten claro qué ve** — dentro, todos los invitados ven lo mismo que tú:
    partes, cuaderno, almacén, costes… No hay hoy un rol de asesor o de
    trabajador que recorte nada.

    <!-- verificar: el modelo de invitación documenta que «cuando existan los
    roles (doc 27), la invitación llevará el rol»; hoy Membership solo une
    usuario y explotación, sin rol -->

6. **Da de alta al trabajador en «Equipo → Trabajadores»** — ojo: esto es otra
    cosa que la cuenta. El cuaderno (ficha 1.2) pide nombre, NIF, categoría
    profesional (Básico, Cualificado, Fumigador o Asesor) y los años de alta y
    baja de cada persona que trabaja en la explotación, tenga o no cuenta en la
    app. Pulsa «Nuevo trabajador», rellénalo y «Guardar trabajador». Su nombre
    será el que se proponga al apuntar partes, dictarlos o hacerlos por foto.

    ![La lista «Equipo → Trabajadores», con el botón «Nuevo trabajador»](../img/guias/invitar-asesor-trabajador-trabajadores.png)

7. **Pasa los datos de tu asesor** — lo que el cuaderno llama ficha 5
    (régimen de asesoramiento, nombre y NIF del asesor, su nº ROPO y la entidad
    —ATRIA, ADV, ASaVe…—) se completa con el equipo de FnF: pásaselos por
    correo junto con la petición de invitación.

    <!-- verificar: la ficha 5 vive en el admin de Django (PerfilNormativo), a
    propósito fuera de la app; hoy no hay pantalla para que el titular la edite -->

## Si algo va mal

- **La persona no ve el correo** → que mire el correo no deseado; si sigue sin
  llegar, pide a FnF que la reenvíe (cada reenvío vale 7 días más).
- **«Esta invitación ha caducado»** → pasaron los 7 días. Pide otra; la
  pantalla misma lo dice: «Pide a quien te invitó que te mande otra».
- **«Esta invitación es para otra cuenta»** → abrió el enlace con otra cuenta
  metida: la pantalla le propone «Salir» y abrirlo de nuevo.
- **«Esta invitación ya se usó»** → ya entró una vez: que use su correo y su
  contraseña.
- **«[Nombre] figura como asesor de la explotación pero su carné es
  '[Categoría]', no 'Asesor'.»** → el régimen dice que el titular se asesora a
  sí mismo pero su ficha de «Trabajadores» lleva otra categoría: corrígela
  editando el trabajador.
- **Un trabajador deja de trabajar con vosotros** → no lo borres: en su ficha
  de «Trabajadores», pon el «Año de baja». Sus partes se quedan y deja de
  proponerse en el alta rápida, los dictados y las fotos.

## Relacionado

- [Dar de alta tu explotación](alta-explotacion.md)
- [Dictar un parte por voz](dictar-parte-voz.md)
- [Registrar un parte con foto del papel](parte-por-foto.md)
- [Exportar el cuaderno a SIEX](exportar-cuaderno-siex.md)
