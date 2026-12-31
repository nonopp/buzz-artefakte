# buzz-artefakte

*Idioma: [English](README.md) · Español · [Deutsch](README.de.md)*

Plugins de Buzz para artefactos compartidos en canales. Se guardan como artefactos de canal
NIP-AR (kind 45010). El acceso va ligado a la pertenencia al canal: quien está en el canal los ve y
los edita, sean personas o agentes.

| Carpeta | Plugin | Contenido |
|---|---|---|
| `whiteboard/` | `uds.whiteboard` «Pizarras» | Pizarras Excalidraw, herramientas de agente `whiteboard_*` |
| `sheets/` | `uds.sheets` «Tablas» | Tablas con fórmulas, herramientas de agente `sheet_*` |
| `slides/` | `uds.slides` «Diapositivas» | Presentaciones como artefactos de diapositivas: edición directa sobre la diapositiva, diseños y temas, presentar, ventana propia o archivo HTML, exportar a PowerPoint, herramientas de agente `slides_*` |
| `tickets/` | `uds.tickets` «Tickets» | Tablero kanban por canal y para todos los canales («Todos los canales») sobre Buzz-Tasks (`buzz.task`), herramientas de agente `tickets_*` |
| `calendar/` | `uds.calendar` «Calendario» | Citas por canal con campos NIP-52 (`uds.calendar.event`, confirmaciones `uds.calendar.rsvp`), vista de mes y de lista, tarjetas de cita en el chat, .ics y «Añadir a Outlook», herramientas de agente `calendar_*` |

Los plugins ya compilados están versionados en `whiteboard/dist`, `sheets/dist`, `tickets/dist` y `calendar/dist`.

## Instalación

Buzz Desktop → **Settings…** (menú **Buzz → Settings…** o **⌘ + ,**; no está en la barra de abajo) → Plugins → Gestionar plugins → Añadir desde Git, una vez por plugin:

| Plugin | Repositorio | Carpeta |
|---|---|---|
| Pizarras | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |
| Tablas | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |
| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |
| Diapositivas | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |
| Calendario | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `calendar/dist` |

Los plugins no necesitan credenciales ni lanzan programas. Después aparecen «Pizarras», «Tablas» y
«Tickets» en el dock de la app. Tickets está además en el menú del canal, junto al chat.

Los plugins se ejecutan en Buzz sin sandbox. Instálalos solo desde este repositorio.

## Compilación

```sh
cd whiteboard && npm ci && npm run build   # escribe whiteboard/dist
cd sheets && npm ci && npm run build       # escribe sheets/dist
cd tickets && npm ci && npm run build      # escribe tickets/dist
cd slides && npm ci && npm run build       # escribe slides/dist
cd calendar && npm ci && npm run build     # escribe calendar/dist
```

Tras cambiar algo en `src/`, versiona también la compilación; si no, los demás reciben la versión antigua.

Nota: el paquete de Excalidraw incluye una configuración pública de Firebase de excalidraw.com
(`apiKey` en `whiteboard/dist/plugin.js`). Es de Excalidraw, no nuestra, y no se usa.

## Pruebas de UI

Ver `whiteboard/test/README.md` (controles reales de Buzz, relay simulado, Playwright).
La ruta a este checkout sale de `ARTEFAKTE_DIR` (por defecto `~/.buzz/REPOS/buzz-artefakte`).

## Diapositivas: almacenamiento y límites

Una presentación es un artefacto NIP-AR (`type` `uds.slides.deck`) en el canal, con contenido JSON
comprimido con deflate (`{theme, slides:[{id, layout, title, body, …, notes}]}`), límite de 64 KB por evento.
Las imágenes solo se enlazan por https (más adelante, subida al almacén). Los cambios simultáneos se
fusionan diapositiva a diapositiva. Buzz no da ventana propia a los plugins: «Ventana propia» intenta
`window.open` y, si no, guarda una presentación HTML independiente (flechas, F = pantalla completa,
N = notas, Imprimir = PDF).

## Calendario: por qué artefactos y no eventos NIP-52

El relay de Buzz no acepta los kinds NIP-52 31922–31925 («restricted: unknown event kind»,
`crates/buzz-relay/src/handlers/ingest.rs` en block/buzz). Por eso las citas viven como artefactos NIP-AR
en el canal, con las mismas etiquetas que NIP-52 (`start`, `end`, `start_tzid`, `location`, `t`, `r`;
participantes como `participant`, para que el relay no genere menciones con ellos) y `nip52` = `31923`
(con hora) o `31922` (todo el día). En cuanto el relay acepte NIP-52, se convierten 1:1. Tarjetas de cita
en el chat: los mensajes con un enlace `buzz://plugin?id=uds.calendar&…` los dibuja el plugin como tarjeta
con confirmaciones.

## Tickets: mejoras de esta fork (rama `nonopp/main`)

Cambios propios sobre la versión original (issues #1 y #2 en el repositorio de origen):

- **i18n**: interfaz en **inglés por defecto**, alemán y español. El idioma sale de `navigator.language` (`detectLocale`) y se puede cambiar con un selector en el tablero.
- **Markdown en las descripciones**: la descripción se renderiza como Markdown en la tarjeta y en la vista previa del diálogo. Los `https://` ya salen clicables.
- **Enlaces `buzz://` clicables**: el Markdown del host solo autolinkea `http(s)`/`mailto`, así que el plugin convierte los `buzz://…` sueltos en enlaces Markdown antes de renderizar (sin tocar bloques de código ni enlaces ya hechos) y le pasa la `session` del relay al componente `Markdown`, que es lo que exige el host para navegar a `buzz://`.
- **Orden manual de las tarjetas dentro de una columna** (issue #1 del original): arrastra una tarjeta a la mitad superior o inferior de otra (una línea de color indica dónde va a caer) o usa **↑ Subir / ↓ Bajar** en el menú de la tarjeta. Soltarla en el fondo de la columna la manda al final. Los tickets nuevos aparecen arriba; el cambio de estado desde el menú los añade al final de la columna destino. La posición se guarda como etiqueta `order` en el propio ticket, así que todo el canal ve el mismo orden; los tickets que nadie ha ordenado siguen saliendo por fecha, por debajo de los ordenados: sin migración, sin eventos extra y cada movimiento cuesta una escritura (la columna solo se renumera cuando se agota el hueco).
- **Fecha de finalización opcional** (issue #1 del original, `due`): campo de fecha en el diálogo del ticket (con **Quitar fecha** y vista previa de la placa) y argumento `due` en `tickets_create`/`tickets_update` (`""` la quita). En la tarjeta del kanban aparece en la **fila de arriba, junto al ID corto y el canal**, como una placa: **verde** mientras el día no ha pasado, **roja** con un `⚠` cuando ya pasó; los tickets **hechos y cancelados** la dejan en gris neutro para no dar falsas alarmas por trabajo ya terminado. Se guarda como etiqueta `due` con el **día natural local** (`AAAA-MM-DD`) —sin hora, así ninguna zona horaria lo desplaza— y una fecha inválida se rechaza con error en vez de escribirse.
- **`https://…/open/…` → `buzz://` al pegar**: si pegas en la descripción un enlace de la comunidad como
  `https://<relay>/open/message?channel=…&id=…&thread=…`, se guarda como
  `buzz://message?channel=…&id=…&thread=…` (y `/open/channel/<id>` → `buzz://channel/<id>`), igual que hace el composer de Buzz.
  La forma canónica del esquema es `buzz://message?channel=…&id=…&thread=…`: sustituir `https://` por `buzz:` delante del dominio **no** vale (`buzz://<dominio>/open/…` da error: el esquema no lleva el dominio dentro).

Para instalar esta versión: Add from Git con `https://github.com/nonopp/buzz-artefakte`, **rama `nonopp/main`**, carpeta `tickets/dist`.

Guía de uso: [`tickets/GUIA.es.md`](tickets/GUIA.es.md)

## Curso de Buzz: wiki y plugin `uds.course`

La [wiki del fork](https://github.com/nonopp/buzz-artefakte/wiki) es un curso práctico de Buzz y plugins en español e inglés: 12 capítulos (qué es Buzz, identidad y comunidades, usuarios/agentes/equipos, canales y mensajes, workflows, plugins oficiales y de la comunidad, el plugin Tickets, FAQ y glosario).

La misma wiki se puede leer dentro de Buzz con el plugin `uds.course` (carpeta `course/dist`): añade la pestaña **Curso de Buzz** con el índice de capítulos, selector Español/English y navegación entre las páginas. El contenido vive en `course/content/es` y `course/content/en`; `npm run build` regenera el paquete y aborta si supera los 8 MiB.

## Registro de cambios, licencia y sincronía con el upstream

- [`CHANGELOG.md`](CHANGELOG.md) — todos los cambios de la fork con su commit (la lista autoritativa es `git log master..nonopp/main`).
- **Licencia**: el upstream no tiene fichero `LICENSE` (pedido en el issue #1 del upstream, MIT o Apache-2.0). Hasta que los autores añadan uno, todos los derechos son suyos: esta fork se publica para usarla y leerla, no para relicenciarla, y no se mandan PRs al upstream.
- `tools/sync-upstream.sh` (en seco) avisa si el upstream ha avanzado; `tools/sync-upstream.sh --apply` hace fast-forward de `master`, rebasa `nonopp/main` encima y reconstruye `tickets` y `course`. Nunca hace push: `git push fork nonopp/main` sigue siendo a mano.

---

*Traducción al español del original alemán (ahora [`README.de.md`](README.de.md)). Ante cualquier discrepancia manda el original alemán.*
