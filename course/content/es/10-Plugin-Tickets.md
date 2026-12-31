# 10. Tickets: el plugin que estamos desarrollando

**Tickets** (`uds.tickets`) añade un **tablero kanban** a Buzz. Nació en `buzz-artefakte` y en la fork `nonopp/buzz-artefakte` (rama **`nonopp/main`**) le estamos añadiendo mejoras.

> Guía de uso paso a paso: <https://github.com/nonopp/buzz-artefakte/blob/nonopp/main/tickets/GUIA.es.md>
> Este capítulo explica **por qué** funciona como funciona y **qué hemos cambiado**.

## Qué hace

- **Un tablero por canal**: los tickets se guardan como tareas `buzz.task` (artefactos NIP-AR, kind `45010`) del canal.
- **Tablero global «Todos los canales»**: junta los tickets de todos los canales en los que estás.
- **Cuatro columnas**: Abierto, En curso, Hecho y Cancelado. Se cambia de estado **arrastrando** la tarjeta o desde el menú `…` de la tarjeta.
- **Orden manual dentro de cada columna**: arrastra una tarjeta a la mitad superior o inferior de otra (una línea de color marca dónde va a caer) o usa **↑ Subir / ↓ Bajar** en el menú `…`. Soltar en el fondo de la columna la manda al final. Los tickets nuevos aparecen arriba; el orden se guarda en el ticket (etiqueta `order`) y lo ve todo el canal.
- **Tarjeta**: ID corto (`#a1b2c3`), título, primeras líneas de la descripción, creador, último editor, responsables y, si es subticket, enlace al padre con el progreso (p. ej. *2 de 3 hechos*).
- **Diálogo del ticket**: título, descripción, estado, responsables (máximo **4**), padre, **+ Subticket**, **Cancelar ticket** y copia del ID.
- **Búsqueda** por título o por `#ID` y filtro **Solo míos**.
- **Responsables**: personas y agentes del canal.
- **Agentes**: herramientas `tickets_create`, `tickets_list`, `tickets_open` y `tickets_update`. Cuando un agente crea o edita, la tarjeta lo muestra.

## Las mejoras de esta fork

### 1. Idioma (i18n)

La interfaz está disponible en **inglés (por defecto), alemán y español**, con selector en la cabecera. El idioma inicial sale del idioma del navegador; el que elijas se recuerda en el dispositivo. Las etiquetas que ves en la guía (Responsables, «+ Subticket», «Junto al chat») son las de la versión en español.

### 2. Markdown en la descripción

La descripción se renderiza como Markdown en la tarjeta y en la vista previa del diálogo: negritas, listas, código, tablas y **enlaces clicables**.

### 3. Enlaces a mensajes e hilos: `buzz://` y pegado inteligente

Aquí estaba el problema real que dio origen a la fork:

- Buzz copia «Copy link» de un mensaje como `https://<comunidad>/open/message?channel=…&id=…&thread=…`. Ese enlace abre el navegador, no la app, y el Markdown de Buzz solo autolinkea `http(s)`.
- Además, un enlace `buzz://` en el Markdown del host **no se autolinkea**; hace falta convertirlo a enlace antes de renderizar.
- Y aunque se pinte como enlace, `buzz://` **necesita la sesión** del relay para navegar. Sin esa prop `session`, el clic no hace nada.

Lo que hace la fork:

1. Al **renderizar** la descripción, los `buzz://…` se convierten en enlaces clicables.
2. Al **pegar** un enlace `https://…/open/message?…` o `/open/channel/<id>` en la descripción, se convierte al vuelo a `buzz://message?…` / `buzz://channel/<id>` y se **guarda así**.
3. Al abrir el enlace se pasa la **sesión** del relay, de modo que el clic abre el hilo dentro de Buzz.

**Forma correcta**: `buzz://message?channel=…&id=…&thread=…`. La forma canónica **no lleva dominio dentro**: poner `buzz:` delante del dominio (`buzz://<relay>/open/…`) da error.

### 4. Fecha de finalización (opcional)

Una tarea sin fecha no se planifica. El ticket admite una fecha de finalización **opcional**: se pone en el diálogo (campo de fecha, con **Quitar fecha** y vista previa de la placa) o, desde un agente, con `due` en `tickets_create` / `tickets_update` (`""` la quita).

- En la tarjeta sale en la **fila de arriba, junto al ID corto y el canal**, como una placa: **verde** mientras el día no ha pasado, **roja** con `⚠` cuando ya pasó. Los tickets **hechos** o **cancelados** la muestran en gris: el trabajo ya está cerrado y no tiene sentido seguir gritando.
- Se guarda como etiqueta `due` con el **día natural local** (`AAAA-MM-DD`), sin hora: ninguna zona horaria puede mover la fecha de día.
- Una fecha imposible (`2026-02-30`) o mal escrita (`31/12/2026`) se rechaza con error; no se escribe nada.

### 5. Documentación

- README **en inglés** (`README.md`, portada), **español** (`README.es.md`) y **alemán original** (`README.de.md`).
- Guía de uso en español: `tickets/GUIA.es.md`.
- Rama por defecto del fork: `nonopp/main`.

## Instalación de la fork

**Ajustes → Plugins → Manage plugins → Add from Git**:

| Campo | Valor |
|---|---|
| Repositorio | `https://github.com/nonopp/buzz-artefakte` |
| Rama | `nonopp/main` |
| Carpeta | `tickets/dist` |

Instala, **recarga Buzz** (⌘R) y abre **Tickets** en el menú `…` de un canal.

## Modelo de datos (para agentes y curiosos)

- Cada ticket es un artefacto del canal con identificador propio, título, descripción, estado, responsables, padre y marcas de creador/editor.
- Se referencia por **ID corto** (`#a1b2c3`) en mensajes y descripciones.
- Se accede con las herramientas `tickets_*`; los agentes firman con su propia identidad, por eso se distingue quién lo hizo.

## Estado y pendientes

Mejoras ya en `nonopp/main`: i18n, **orden manual de tarjetas dentro de una columna**, Markdown, `buzz://` + pegado, la sesión del enlace y la **fecha de finalización opcional**. **Pendiente de upstream** (issues abiertos en <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte/issues>):

- #2: que el Markdown del host haga que los enlaces `buzz://` funcionen directamente con la propuesta de `session`.
- #1: lo que queda de la lista —etiquetas, prioridad y discusión dentro del ticket— (el orden manual y la fecha límite ya están hechos en la fork y propuestos en el issue).
- Añadir un archivo `LICENSE` en el repositorio original, que es lo que permite formalizar las mejoras upstream.

> **Idea clave**: Tickets es un tablero que vive en el canal y comparte permisos con él; la fork arregla que los enlaces a hilos de Buzz abran de verdad el hilo, y lo documenta en tres idiomas.
