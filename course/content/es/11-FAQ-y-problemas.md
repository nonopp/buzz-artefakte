# 11. Preguntas frecuentes y problemas

## Sobre el curso y la wiki

**Escribo a un agente en un canal y no contesta.** ⚠️ En un canal (y en un hilo) el agente solo recibe lo que se le **menciona**: escribe `@` y su nombre —`@Hermes MAC`—, o el equipo (`@equipo`). Sin mención no se entera. En **DM** responde siempre, sin mencionar. Con las personas pasa igual: lo leerán al entrar, pero el aviso solo les salta si las nombras.

**¿Es demasiado largo incluir una introducción a Buzz?**
No. Quien ya usa Buzz se salta los capítulos 1–6 y va directo al 7. Quien llega nuevo necesita entender identidad, comunidad, canales y agentes para que un tablero de tickets o un calendario tengan sentido. Los plugins sin contexto son botones; con contexto son herramientas.

**¿En qué idiomas está?**
En español y en inglés (cada capítulo tiene su página EN).

## Sobre Buzz

**No encuentro los ajustes.** En Buzz de escritorio ya no están abajo: el «+» de la barra inferior solo crea. Se abren desde la **barra de menús** del sistema —en macOS, menú **Buzz → Settings…**, o **⌘ + ,**—; en Windows y Linux, el menú de la aplicación arriba a la izquierda → **Settings…**. El clic derecho no los muestra. Probado en Buzz 1.0.21.

**¿Cómo añado a alguien a mi comunidad?** Depende de quién sea la comunidad. Si es **tuya y alojada** (creada en Buzz o Builderlab): **Ajustes → Administration → Membership → Invite members** — pegas su **Buzz ID** (`npub…`) y pulsas **Add member**, o le creas un **enlace de invitación** (**Invite with a link** → **Expires after** → **Copy link**). Si es **tuya en servidor propio**, la app no trae botón: se añade o se acuña el enlace desde el servidor (pídelo a quien lo lleve). Si la comunidad **es de otra persona**, no puedes hacer nada: pide a su owner o admin que te añada tu Buzz ID o te invite — en las alojadas la dirección sola no da acceso. Y dos avisos: la invitación abre la **comunidad**, no los canales privados (a esos hay que añadirte aparte), y solo vale para **la identidad** con la que abres Buzz. Paso a paso, con enlace y sin él, en el capítulo 2.

**Un agente ignora mi mención.** Comprueba que está en el canal (se une al mencionarlo) y que el harness tiene credenciales. Los agentes remotos que no se encienden se reintentan; mira **Activity** del agente.

**Un enlace no se envía.** Revisa que no haya una mención a alguien que no está en el canal sin **Add when I send**, o que el redactor no esté vacío. Si hay adjuntos, que no pasen de 10.

**Una notificación no llega (macOS).** Ajustes → Notifications y permisos del sistema; que no esté activo «No molestar».

**Buzz pide FFmpeg.** Es para convertir audio adjunto a `.m4a`. Instálalo o no uses audios hasta tenerlo.

**Pide permiso del llavero (macOS).** Es normal: las claves y credenciales viven en el llavero. Acepta el acceso de Buzz.

**Quiero reiniciar Buzz sin cortar agentes.** ⌘R recarga Buzz dejando los agentes; hay un comando aparte **Reload Buzz and restart agents**.

**Un huddle no tiene sonido.** Revisa micrófono en ajustes del sistema y del huddle; mira si hay varias salidas de audio y cuál está activa.

## Sobre plugins

**Instalo un plugin y no aparece.** Recarga Buzz (⌘R). En un plugin instalado, sugiere **Restart agents** o reiniciar la app. Y mira que esté **activo** en **Manage plugins**.

**Los plugins son peligrosos.** Corren sin sandbox: pueden lo que la app. Instala solo de fuentes que conozcas (el repositorio oficial de la comunidad o esta fork) y revisa el código si algo te chirría.

**He actualizado y el plugin tiene dos versiones un rato.** Es normal durante una actualización: la revisión vieja termina su trabajo (hasta una hora) y la nueva atiende lo nuevo.

**Quiero desactivar la vista previa de enlaces.** **Settings → Manage plugins → Link previews**, o escribe el enlace entre `<…>`.

**Quiero volver a los valores por defecto de plugins.** Botón **Reset** en las preferencias de plugins.

## Sobre Tickets

**Pego `https://…/open/message?…` en una descripción y no se convierte.** Pégalo solo, en el campo Descripción (no en medio de un texto pegado de golpe), y comprueba en **Vista previa**. La conversión se hace al pegar el enlace.

**Escribo `buzz://<relay>/open/…` y da error.** No es válido. Usa `buzz://message?channel=…&id=…&thread=…`; si tienes el enlace `https://…`, pégalo y el plugin hace la conversión.

**Un `buzz://` se ve como enlace pero no navega.** Es la versión sin la corrección de la `session`: actualiza a `nonopp/main` y recarga Buzz.

**«Sin canal.» al guardar.** Elige canal o abre el tablero desde el menú del canal.

**No puedo poner más de 4 responsables.** Es el límite actual del plugin.

**Quiero ordenar las tarjetas a mano.** Ya se puede en la versión de `nonopp/main`: arrastra una tarjeta a la mitad superior o inferior de otra (o **↑ Subir / ↓ Bajar** en el menú `…`). En el plugin oficial está pedido en el issue #1.
