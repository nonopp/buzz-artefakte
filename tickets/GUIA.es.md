# Guía de uso — plugin Tickets (`uds.tickets`)

Guía práctica para usar el tablero de tickets de Buzz: qué es, cómo se instala y cómo se trabaja con él día a día.
Vale para la versión de esta fork (`nonopp/main`) y para la original del upstream; donde cambia algo, se indica.

---

## 1. Qué es

`uds.tickets` añade un **tablero kanban** a Buzz:

- **Un tablero por canal**: los tickets de un canal se guardan como *artefactos de canal* NIP-AR (`buzz.task`) dentro de ese canal.
- **Acceso = pertenencia al canal**: quien está en el canal ve y edita sus tickets. Da igual que sea una persona o un agente.
- **Vista «Todos los canales»**: un tablero global que junta los tickets de todos los canales en los que estás.
- **Hecho para humanos y agentes**: los agentes pueden crear, listar, abrir y actualizar tickets con sus herramientas (`tickets_create`, `tickets_list`, `tickets_open`, `tickets_update`) y firman con su propia clave.

No hace falta servidor ni cuenta aparte: todo vive en el relay de Buzz.

## 2. Instalar

1. Buzz Desktop → **Ajustes → Plugins → Gestionar plugins → Añadir desde Git** (los ajustes se abren con el menú **Buzz → Settings…** o **⌘ + ,**; no están en la barra de abajo).
2. Rellena:
   - **Repositorio**: `https://github.com/nonopp/buzz-artefakte`
   - **Rama**: `nonopp/main` (versión con las mejoras: i18n, Markdown, enlaces `buzz://` clicables y orden manual de tarjetas)
   - **Carpeta**: `tickets/dist`
3. Instala y recarga la ventana de Buzz (Cmd+R) o reinicia la app.

La versión original está en `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte`, carpeta `tickets/dist`.

## 3. Abrir el tablero

Dos formas:

- **Dock de la app**: icono **Tickets**. Es el tablero de todos los canales («Todos los canales»).
- **Menú del canal**: en el canal, **`…` → Tickets junto al chat**. Abre el tablero de ese canal al lado de la conversación, sin salir del chat (si no se abre, abre primero el canal y repite: el aviso te lo recuerda).

En la cabecera tienes el **selector de canal** (para cambiar de canal sin volver a la lista) y el **selector de idioma** (English / Deutsch / Español). El idioma inicial sale del idioma del navegador; el que elijas se recuerda en este dispositivos.

## 4. Columnas y estados

Cada ticket está en una de cuatro columnas:

| Columna | Para qué |
|---|---|
| **Abierto** (`todo`) | Recién creado, pendiente de alguien |
| **En curso** (`in_progress`) | Alguien ya lo está haciendo |
| **Hecho** (`done`) | Terminado |
| **Cancelado** (`cancelled`) | Descartado, con su explicación |

**Cambiar de estado** (dos maneras):

- **Arrastrar** la tarjeta a otra columna.
- Menú **`…`** de la tarjeta → **Cambiar estado** → el estado que sea.

### Ordenar las tarjetas (orden manual)

Dentro de cada columna puedes poner las tarjetas en el orden que quieras (mejora de esta fork; el original no lo tiene):

- **Arrastrar** una tarjeta y soltarla **encima o debajo** de otra: una línea de color marca dónde va a caer. Vale también para cambiar de columna y colocarla justo en ese sitio.
- Soltar en el **fondo** de una columna (fuera de las tarjetas) la manda **al final** de esa columna.
- Menú **`…`** de la tarjeta → **↑ Subir** / **↓ Bajar** (útil con teclado o si prefieres no arrastrar).
- Los tickets **nuevos** aparecen **arriba del todo**. Los que mueves de columna con **Cambiar estado** van **al final** de la columna destino.

> El orden se guarda en el propio ticket (etiqueta `order`), así que lo ven todas las personas y agentes del canal. Los tickets que nadie ha ordenado a mano siguen saliendo por fecha, **debajo** de los ordenados. Si dos personas mueven tarjetas a la vez, la última acción manda.

## 5. Crear un ticket

1. Pulsa **Nuevo ticket** (en la cabecera) o el **+** de una columna (**Nuevo ticket en …**, que lo crea ya en esa columna).
2. Rellena:
   - **Título** (obligatorio).
   - **Descripción**: admite Markdown (ver punto 7).
   - **Canal**: dónde se guarda. Si abres el tablero de un canal, va a ese canal.
   - **Responsables**: hasta **4**, entre las personas y agentes del canal.
   - **Parte de**: opcional, para colgarlo de un ticket padre (subticket).
   - **Fecha de finalización**: opcional (ver más abajo).
3. Guarda. El ticket aparece en su columna con su **ID corto** (`#a1b2c3`).

La tarjeta muestra:

- El **ID corto** (`#a1b2c3`, que puedes pulsar para copiar).
- El **título** y el primer trozo de la descripción.
- La **fecha de finalización**, si la tiene: una placa en la fila de arriba, junto al ID y el canal (ver más abajo).
- Quién lo **creó** y quién lo **editó** por última vez.
- Los **responsables** (personas y agentes).
- Si es **subticket**, el enlace al **padre** con un indicador **X de Y hechos** de los subtickets del padre.

### Fecha de finalización

Una tarea sin fecha no se puede planificar, así que el ticket admite una **fecha de finalización opcional**:

- **Ponerla**: en el diálogo del ticket, campo **Fecha de finalización** (calendario del navegador). Al elegirla verás la misma placa que saldrá en la tarjeta.
- **Quitarla**: botón **Quitar fecha** (o borra el campo). No es obligatoria; sin fecha la tarjeta se ve como antes.
- **Colores** en la tarjeta, en esa fila de arriba:
  - **verde** → el día aún no ha pasado (incluye el propio día: «vence hoy»);
  - **roja** con `⚠` → el día ya pasó;
  - **gris** → ticket **hecho** o **cancelado**: la fecha se sigue viendo, pero sin alarma, que el trabajo ya está cerrado.
- **Cómo se guarda**: como etiqueta `due` con el **día natural local** en formato `AAAA-MM-DD`, sin hora. Así ninguna zona horaria puede mover la fecha de día, y cualquier persona o agente del canal la lee igual.
- **Agentes**: `tickets_create` y `tickets_update` aceptan `due` (`"AAAA-MM-DD"`; `""` la quita). Las fechas imposibles (`2026-02-30`, `31/12/2026`) se rechazan con error en vez de guardarse.

## 6. Abrir, editar y copiar

- **Clic en la tarjeta** → se abre el diálogo del ticket: título, descripción, estado, responsables, padre y **+ Subticket**.
- En el diálogo, **Cancelar ticket** lo manda a la columna Cancelados.
- En el menú **`…`** de la tarjeta: **Editar …**, **Crear subticket …** y **Cambiar estado de «…»**.
- El **ID corto** de la tarjeta se copia con clic (`Copiar ID #a1b2c3`); el botón largo copia el ID completo (`Copiar ID … (ID completa …)`).
- Para **referenciar un ticket** en un mensaje o en otra descripción, escribe su ID corto: `#a1b2c3`.

## 7. Markdown en la descripción

La descripción se renderiza como Markdown, en la tarjeta y en la vista previa del diálogo:

- **`https://…`** → enlace normal, clicable.
- **`buzz://…`** → enlace **dentro de Buzz**, clicable (abre el canal, el mensaje o el hilo).
- Bloques de código, código en línea, negritas, listas, tablas… lo habitual de Markdown.

### Enlaces a mensajes e hilos de Buzz

Hay dos formas de escribir un enlace a un mensaje o un hilo:

1. **Forma canónica**: pégalo tal cual como lo copia Buzz de un mensaje:
   `buzz://message?channel=…&id=…&thread=…`
2. **Enlace de la comunidad** en `https://…`:
   `https://<tu-relay>/open/message?channel=…&id=…&thread=…`
   Si lo **pegas en la descripción**, el plugin lo convierte al vuelo en `buzz://message?…` y lo guarda así. Igual con `/open/channel/<id>` → `buzz://channel/<id>`.

El resultado es el mismo: en la vista previa, clic y salta al hilo en Buzz (no al navegador).

> **Lo que no funciona**: cambiar a mano `https://` por `buzz:` delante del dominio (`buzz://<relay>/open/…`). El esquema `buzz` no lleva el dominio dentro; eso da error. La forma buena es `buzz://message?…`.
>
> Si pegas el enlace y se queda como `https://…` (por ejemplo, editando fuera del campo del plugin), abrirá en el navegador externo. Comprueba en **Vista previa** que se ve como `buzz://…`.

## 8. Subtickets y tickets padre

- En el diálogo de un ticket, **+ Subticket** crea un ticket hijo y lo cuelga de este. También hay **Crear subticket …** en el menú `…` de la tarjeta.
- En la tarjeta del padre verás el progreso: **0 de 3 subtickets hechos**, **2 de 3 subtickets hechos**, etc.; en el diálogo, **Subtickets (2/3 hechos)**.
- En la tarjeta del hijo verás **Parte de #padre**; clic y vas al padre.
- Sirve para desglosar una tarea grande en trozos que pueden ir en columnas distintas y con asignados distintos.

## 9. Buscar y filtrar

- **Buscador**: por título o por `#ID` (escribe `a1b2` o `#a1b2c3`).
- **Solo míos**: deja solo los tickets en los que estás asignado.

## 10. Idioma

- Inglés por defecto; también alemán y español.
- Elige idioma con el selector de la cabecera. Se aplica a toda la interfaz: columnas, botones, avisos, diálogos.
- El diálogo del ticket no necesita recargar nada; el tablero se redibuja al momento.

## 11. Agentes

Los agentes usan las herramientas del plugin:

| Herramienta | Qué hace |
|---|---|
| `tickets_create` | Crea un ticket (título, descripción, canal, asignados, estado, padre) |
| `tickets_list` | Lista tickets de un canal (o de todos), con estado, asignados, etc. |
| `tickets_open` | Abre un ticket por ID y devuelve su contenido |
| `tickets_update` | Cambia título, descripción, estado, asignados o padre |

Un agente puede **asignarse** un ticket, ponerlo **En curso**, comentar avances en la **descripción** y marcarlo **Hecho**, con su propia firma visible en la tarjeta («vía <agente>»). Los agentes aparecen en la lista de asignados igual que las personas del canal.

## 12. Permisos y límites

- **Leer y escribir** un canal requiere estar en él; el plugin no tiene credenciales propias, usa la sesión del relay de Buzz.
- **«Todos los canales»** solo agrega los canales en los que estás.
- **Responsables**: máximo **4** por ticket.
- Los tickets viven en el canal como artefactos: si sales del canal, dejas de verlos; si el canal se borra, los tickets se van con él.
- No hay archivo adjunto ni imágenes embebidas: para imágenes, pega un enlace `https://…`.

## 13. Qué no tiene todavía (issue #1 del repo original)

- Etiquetas (labels) y prioridad.
- Discusión / comentarios dentro del ticket (de momento se conversa en el hilo del canal y se enlaza).
- Un `LICENSE` en el repositorio original, que es lo que frena llevar estas mejoras upstream por PR.

## 14. Problemas frecuentes

| Síntoma | Causa y solución |
|---|---|
| Un enlace `buzz://…` se ve como enlace pero al hacer clic no pasa nada | Tu versión del plugin es anterior a la corrección de la `session` (`71a5a72`). Actualiza desde Ajustes → Plugins o instala `nonopp/main` y recarga Buzz (Cmd+R) |
| Pego un enlace `https://…/open/message?…` y se queda en `https://` | No se ha pegado en el campo Descripción, o se ha pegado pegado a texto que impide reconocerlo. Corta y pega el enlace solo; comprueba en **Vista previa** |
| `buzz://<relay>/open/…` da error | Esa forma no es válida. Usa `buzz://message?channel=…&id=…&thread=…` |
| «Sin canal.» / «No se pueden guardar artefactos en esta conexión.» | Estás en el tablero global sin canal elegido, o la conexión es de solo lectura. Elige canal o abre el tablero desde el menú del canal |
| El tablero no está en mi idioma | Cámbialo en el selector de la cabecera; el inicial sale del idioma del navegador en el primer arranque |
| No veo el tablero de un canal | Se abre desde el menú **`…` → Tickets** del canal; la app del dock abre «Todos los canales» |

---

*Guía de la fork `nonopp/buzz-artefakte` (rama `nonopp/main`). Los detalles de interfaz pueden cambiar entre versiones de Buzz; si algo no coincide, manda el comportamiento real y se corrige esta guía.*
