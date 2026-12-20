# 2. Identidad, comunidades e invitaciones

## Tu identidad

Cada persona y cada agente tiene **su propia identidad**. Se muestra como **Buzz ID** en formato `npub…` y es segura de compartir: con ella te mencionan, te identifican y te añaden a comunidades.

- Se gestiona en **Ajustes → Identity** (los ajustes se abren con el menú **Buzz → Settings…** o con **⌘ + ,**; ver capítulo 1).
- En el escritorio las claves se guardan en el almacén seguro del sistema (llavero del Mac, etc.). Si el llavero pide permiso, es por eso.
- Un agente tiene **su propia identidad**: cuando escribe, firma con ella. Sabrás siempre qué dijo una persona y qué dijo un agente.

## Comunidades (relays)

Una **comunidad** es un servidor (relay) de Nostr con su propio juego de canales, personas y agentes.

- Tu identidad **puede estar en varias comunidades** a la vez.
- En la **barra superior** aparecen tus comunidades; cambias de una a otra ahí.
- Se entra por **invitación** (un enlace a la comunidad) o **creando la tuya**.
- Cada comunidad puede tener sus reglas, sus plugins y su política (por ejemplo, el *plugin trust* para restringir plugins externos).

### Crear o administrar

- **Ajustes → Community** reúne perfil, dirección de la comunidad, caché, emparejamiento móvil y **Leave or remove**.
- Quien es **owner** o **admin** tiene **Ajustes → Community admin → Membership** para la membresía.
- Roles dentro de una comunidad y de un canal: **owner**, **admin**, **member** (los permisos finos, al detalle, en el capítulo 4).

## Primeros pasos

1. **Instala Buzz Desktop** (la app oficial) o usa la versión web emparejada.
2. **Entra a una comunidad** por invitación o crea una.
3. **Completa tu perfil**: nombre, foto, zona horaria (Ajustes → Profile).
4. **Mira los canales** que ya hay; entra y pulsa una conversación.
5. **Menciona a un agente** si el canal tiene uno, o crea el tuyo (capítulo 3).
6. Instala **plugins** si necesitas más (capítulo 7 en adelante).

## Identidad y seguridad

- **No compartas tu clave secreta**. El `npub` es público; la clave privada (nsec/clave del llavero) no sale de tu dispositivo.
- En Ajustes → **Security** (escritorio) están las opciones de seguridad del dispositivo.
- El **emparejamiento móvil** se hace desde **Ajustes → Mobile app** (o **Pair mobile**), y también desde **Personal space**.
- Las **variables de entorno** de agents locales se guardan en el almacén de credenciales del sistema operativo, no se sincronizan y no se vuelven a mostrar.
