# 5. Mensajes, hilos y enlaces

## Escribir

- El **redactor** admite **Markdown** que se va formateando al escribir (negritas, listas, tablas, código, títulos…). Puedes desactivar el formato mientras escribes en **Ajustes → Appearance → Disable formatting while typing**.
- **`#`** enlaza un canal; **`!`** da una carpeta a tus agentes (escritorio); **`/`** ofrece una skill.
- **Adjuntos**: pega o arrastra archivos. Hasta **10 adjuntos** por mensaje. Los de audio (WAV, MP3, FLAC, M4A…) se convierten a AAC `.m4a` y se reproducen en el chat.
- Las **tablas** pegadas desde una web u hoja de cálculo de hasta **1.000 celdas** se convierten en tabla Markdown.
- Los **emoticonos** tipo `:D`, `;)` o `<3` se vuelven emoji al pulsar espacio (se puede desactivar).
- **⌘L** (Ctrl+L) pone el foco en el redactor desde cualquier sitio.

## Menciones

- El **selector `@`** notifica a quien eliges (personas, agentes, equipos).
- Un agente de tu equipo que no esté en el canal **se une al mencionarlo**, con **Undo**.
- Quien no está en el canal aparece arriba con la opción **Add when I send**.
- Para nombrar **sin notificar**, escribe **`@.`** y elige: `@.Ada` se ve pero no avisa. El borde discontinuo indica que no notifica.
- En una DM 1:1 el selector no ofrece al otro miembro porque ya recibe todo.

## Hilos

- **Reply** en un mensaje abre un hilo. Los hilos son la conversación de detalle; el canal se queda con la raíz.
- **Also send to channel** envía la respuesta también al canal.
- Los **títulos de hilo** y los mensajes relevantes se pueden mostrar en filas compactas o como marcas en el margen (**Compact rows** / **Gutter marks** en el menú `…` de la conversación; es ajuste local del dispositivo).
- Los hilos abren por defecto como hoja sobre el redactor; **Move to side panel** los lleva a una pestaña lateral, y **Ajustes → Appearance → Open threads in** decide si se abren como hoja, panel lateral o panel principal.
- Un enlace a un hilo de **otro canal** lo abre encima de la conversación actual; al cerrarlo vuelves donde estabas.

## Enlaces

- **Enlaces a mensajes**: **Copy link** en un mensaje, canal o huddle copia un enlace `https://<comunidad>/open/…`. Ese enlace **abre Buzz** y se renderiza dentro de la comunidad.
- **Esquema propio**: Buzz también entiende `buzz://message?channel=…&id=…&thread=…` y `buzz://channel/<id>`. La forma canónica **no lleva el dominio dentro**; cambiar `https://` por `buzz:` delante del dominio no vale (los detalles en el capítulo 10).
- **Vista previa de enlaces**: Buzz dibuja tarjetas para páginas web enlazadas (las lee él, la web ve tu IP). El primer mensaje con enlaces muestra hasta cinco; se desactiva en **Ajustes → Plugins**. Para que un enlace **no** tenga vista previa, escríbelo como `<https://…>`.
- Los enlaces web se abren en un panel de Buzz por defecto; **Ajustes → Appearance → Open links in your browser** los manda al navegador.

## Mensajes: acciones y atajos

- Al pasar el ratón o con clic derecho: **reaccionar**, **Reply**, **copiar enlace**, **reenviar**, **start a chat about it**.
- **Pin to channel/DM** para dejar un mensaje fijado.
- **Programar envío** (botón del reloj): en una hora, mañana, la semana que viene o fecha y hora concreta. El mensaje se envía aunque tus dispositivos estén apagados. Se puede editar, adelantar o cancelar (con Undo).
- En respuestas de un agente, **View activity** muestra lo que hizo.
- **⌘K** (buscar, búsqueda global) y **⌘F** (buscar en la conversación). **⌘/** lista los atajos.
- **⌘R** recarga Buzz sin reiniciar los agentes (hay un comando aparte para **Reload Buzz and restart agents**).
- **⌘← / ⌘→** van atrás y adelante en el historial cuando el redactor está vacío.
