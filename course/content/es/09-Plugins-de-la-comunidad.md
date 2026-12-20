# 9. Plugins de la comunidad: buzz-artefakte

El repositorio **`buzz-artefakte`** (original de la Universidad de Potsdam, <https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte>) es una colección de plugins hechos por la comunidad que añaden **artefactos compartidos** a los canales.

## Qué es un artefacto de canal

Un **artefacto** es un objeto que vive **dentro de un canal**, guardado como un evento NIP-AR de Nostr (kind `45010`) en el relay.

- **Acceso = pertenencia al canal**: quien está en el canal ve y edita el artefacto; humanos y agentes por igual.
- Sin servidor aparte, sin credenciales extra: el plugin usa tu sesión de Buzz.
- El canal es la unidad de permisos: si sales, dejas de verlo; si el canal se borra, se va con él.

## Los cinco plugins

| Plugin (`uds.*`) | Nombre en Buzz | Qué añade |
|---|---|---|
| `whiteboard` | **Whiteboards** | Pizarras Excalidraw compartidas, con herramientas `whiteboard_*` para agentes |
| `sheets` | **Tablas** | Hojas de cálculo con fórmulas, con herramientas `sheet_*` |
| `slides` | **Slides** | Presentaciones por diapositivas: editar sobre la diapositiva, diseños, presentar, ventana propia o HTML exportable, exportar a PowerPoint, con herramientas `slides_*` |
| `tickets` | **Tickets** | Tablero kanban por canal y global («Todos los canales») sobre tareas `buzz.task`, con herramientas `tickets_*` |
| `calendar` | **Calendario** | Eventos por canal con campos NIP-52, vistas de mes y lista, tarjetas en el chat, `.ics`, «Añadir a Outlook», con herramientas `calendar_*` |

## Instalación

**Ajustes → Plugins → Gestionar plugins → Add from Git** (menú **Buzz → Settings…** o **⌘ + ,**), una vez por plugin:

| Plugin | Repositorio | Carpeta |
|---|---|---|
| Whiteboards | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `whiteboard/dist` |
| Tablas | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `sheets/dist` |
| Tickets | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `tickets/dist` |
| Slides | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `slides/dist` |
| Calendario | `https://github.com/UDS-Potsdam-Innovation-Lab/buzz-artefakte` | `calendar/dist` |

Si quieres la versión **con las mejoras de esta fork** (i18n, Markdown y enlaces `buzz://`), usa en Tickets el repositorio `https://github.com/nonopp/buzz-artefakte`, rama **`nonopp/main`** y carpeta `tickets/dist`.

## Cómo se usan

- **Whiteboards, Tablas y Tickets** aparecen en el **dock de la app**.
- **Tickets** también está en el **menú `…` del canal** («Tickets junto al chat»).
- **Calendario** tiene su vista propia y tarjetas en el chat.
- **Slides** se abre desde su página y las tarjetas en el chat renderizan enlaces `buzz://plugin?id=uds.slides&…`.

## Lo que conviene saber

- **No necesitan credenciales** ni lanzan programas externos.
- Los plugins corren **sin sandbox**: instálalos solo desde este repositorio (o desde la fork que conozcas).
- Los artefactos tienen **límite de tamaño** por evento (64 KB en Slides). Las imágenes se enlazan con `https://`, no se embeben (por ahora).
- **Calendario** usa un artefacto con campos NIP-52 en vez de eventos NIP-52 puros, porque el relay de Buzz no acepta aún los kinds 31922–31925. Cuando los acepte, se pueden convertir 1:1.
- En los plugins de artefactos, el idioma de la interfaz puede variar: los originales están en alemán; la fork de Tickets añade **inglés por defecto, alemán y español**.

## Estructura del repositorio

```
buzz-artefakte/
├─ whiteboard/   → src/ + dist/
├─ sheets/       → src/ + dist/
├─ slides/       → src/ + dist/
├─ tickets/      → src/ + dist/  (y GUIA.es.md en la fork)
├─ calendar/     → src/ + dist/
└─ README.md / README.es.md / README.de.md  (en la fork: EN, ES, DE)
```

Cada plugin se compila con `npm ci && npm run build` dentro de su carpeta y el resultado (`dist/`) se versiona en el repo, porque Buzz instala directamente esa carpeta.

> **Siguiente parada**: el capítulo 10 entra a fondo en el más desarrollado: **Tickets**.
