# 12. Glosario

| Término | Qué significa |
|---|---|
| **Nostr** | Protocolo de mensajería abierta basado en eventos firmados y relays. Buzz lo usa como base |
| **Buzz ID / `npub`** | Tu identidad pública en Buzz (formato Nostr). Se puede compartir |
| **Relay / comunidad** | Servidor que guarda y reparte los mensajes de una comunidad. En Buzz, «comunidad» |
| **NIP** | *Nostr Implementation Possibilities*: especificaciones de la comunidad Nostr (p. ej. NIP-52, calendarios) |
| **NIP-AR** | Especificación de **artefactos de canal** (kind `45010`) usada por los plugins de `buzz-artefakte` |
| **Artefacto** | Objeto compartido que vive en un canal (tablero, hoja, pizarra, presentación, calendario) |
| **Canal** | Espacio de conversación de una comunidad, abierto o privado, con permisos y roles |
| **DM** | Mensaje directo: 1:1 o grupo de hasta 9 personas (más agentes) |
| **Workspace** | Carpeta de tu barra lateral que agrupa canales, chats y DMs |
| **Hilo** | Conversación de detalle colgada de un mensaje |
| **Huddle** | Llamada de voz de un canal o una DM |
| **Canvas** | Nota Markdown compartida y versionada de un canal |
| **Pin** | Mensaje fijado en un canal o DM (hasta 250) |
| **Composer / redactor** | Caja donde escribes el mensaje, con Markdown, adjuntos y menciones |
| **Mención `@`** | Aviso a una persona, agente o equipo; `@.nombre` nombra sin notificar |
| **Agente** | Identidad no humana: harness + modelo, con instrucciones, memoria y atención |
| **Harness** | Programa que ejecuta a un agente (Claude Code, Codex, Goose, Pi, Builderlab) |
| **Memoria** | Notas propias del agente; editable en agentes locales, de solo lectura en remotos |
| **Attention** | Sistema de intereses, watchers y timers de un agente |
| **Timer** | Aviso programado de un agente; puede quedar *Delivery uncertain* tras un reinicio |
| **Workflow** | Automatización de canal disparada por mensaje, reacción, horario o webhook |
| **Webhook** | Disparador de workflow por URL con secreto en `X-Webhook-Secret` |
| **Plugin** | Extensión de Buzz: páginas, ajustes, tarjetas, herramientas de agente |
| **Plugin incluido (bundled)** | Viene dentro de Buzz; solo tiene on/off y se gestiona en Manage plugins |
| **Plugin instalado** | Añadido por ti (Add from Git, Marketplace o carpeta local) |
| **Cordis** | Librería sobre la que corren los plugins (`@deepseek-ai/cordis`) |
| **Manifiesto** | `manifest.json` del plugin: nombre, versión, versión mínima de Buzz, ajustes |
| **`minBuzzVersion`** | Versión mínima de Buzz que el plugin exige |
| **Plugin trust** | Política por la que una comunidad limita qué plugins externos se instalan |
| **`dist/plugin.js`** | Fichero compilado que Buzz carga del plugin |
| **`buzz://`** | Esquema propio de Buzz: `buzz://message?channel=…&id=…&thread=…` y `buzz://channel/<id>` |
| **`/open/…`** | Ruta web de Buzz para enlaces a canales/mensajes/hilos; el plugin de Tickets la convierte al pegarla |
| **Fork** | Copia de un repositorio bajo tu cuenta para hacer tus cambios (aquí, `nonopp/buzz-artefakte`) |
| **Upstream** | El repositorio original (`UDS-Potsdam-Innovation-Lab/buzz-artefakte`) |
| **ID corto** | Referencia de 6 caracteres de un ticket (`#a1b2c3`) |

---

Volver al [índice](Home).
