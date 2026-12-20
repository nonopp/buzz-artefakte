# 7. Qué es un plugin y cómo se instala

## Qué es

Un **plugin** es una extensión que se añade a Buzz **sin modificar la aplicación**. Puede aportar:

- **Páginas y paneles** dentro de la app (una pestaña en la barra lateral, una vista dentro de un canal, un panel lateral).
- **Ajustes** propios.
- **Tarjetas** dentro de los mensajes o del chat (por ejemplo, un ticket o un evento).
- **Herramientas para agentes**: funciones que un agente puede llamar (`tickets_create`, `pin`…).
- **Comportamiento**: escuchar eventos, procesar mensajes, reaccionar.

La app pone la navegación, los ajustes, la instalación y los límites de error: si la página de un plugin falla, el resto de Buzz sigue vivo.

## Dónde viven

- **Plugins incluidos (bundled)**: vienen dentro de Buzz y son los que hacen gran parte de la app (Channels, Agents, Inbox, GitHub, harnesses de agentes…). Se activan y desactivan en **Settings → Manage plugins**.
- **Plugins instalados**: los añades tú. Se guardan **uno por carpeta** en la carpeta de plugins de tu perfil. Cada uno se compila a un único fichero JS con sus ajustes y su manifiesto (`dist/plugin.js`, `dist/manifest.json`).

## Instalar un plugin

### 1. Desde Git (lo habitual)

**Ajustes → Plugins → Gestionar plugins → Add from Git** (los ajustes se abren con el menú **Buzz → Settings…** o **⌘ + ,**; ver capítulo 1) y rellena:

| Campo | Qué poner |
|---|---|
| **Repositorio** | URL del repo, p. ej. `https://github.com/nonopp/buzz-artefakte` |
| **Rama** | opcional; si no la pones, la rama por defecto. Para nuestra fork de Tickets: `nonopp/main` |
| **Carpeta** | la carpeta que contiene `plugin.js`/`manifest.json`, p. ej. `tickets/dist` |

### 2. Desde el Marketplace de la comunidad

**Gestionar plugins → Marketplace** lista plugins de otras personas. Ver un listado no instala nada; hace falta **Add**, que instala el commit que revisaste.

### 3. Desde una instalación anterior

Si reinstalas una página de instalación que ya tenías, Buzz conserva el interruptor on/off como elección tuya.

### 4. Desinstalar y actualizar

- **Remove** quita la instalación y su interruptor. Un plugin incluido que reemplazaba una instalación sigue la elección.
- **Update** descarga el último commit de la fuente y reinicia el plugin. Si el plugin tenía sesiones de agente trabajando, ese trabajo no se corta: la revisión nueva entra en las sesiones nuevas y la vieja vive hasta que acaba su último turno (como mucho una hora).
- Si un plugin no está **activo**, se actualiza igual pero no aparece hasta **Restart agents** o reiniciar Buzz.

## Permisos y confianza

- **Los plugins corren sin sandbox**: pueden lo que pueda la app. Instala solo desde fuentes que conozcas. **Solo desde este repositorio** es una buena regla para los de la comunidad.
- Un plugin puede **restringirse** a una lista de plugins aprobados (plugin trust), declarar **variables de entorno** (`agentEnv`) para un proceso que lanza, o exigir una **versión mínima de Buzz** (`minBuzzVersion`).
- Si el plugin trae un **link de instalación** o se instala por política, Buzz enseña la concesión para revisarla antes de dar acceso a variables.
- Los ajustes de plugin no se tocan a mano en la base de datos: se cambian desde su página de ajustes o desde la API del plugin.

## Anatomía de un plugin (para quien quiera programar)

- Se escribe en **TypeScript/React** y corre sobre **Cordis** (`@deepseek-ai/cordis`): el plugin declara en `inject` los servicios que necesita (`pages`, `react`, `shortcuts`, `commands`, `notifications`…) y su `apply(ctx)` se ejecuta cuando están listos.
- Todo lo que registra (páginas, comandos, atajos, temporizadores, listeners) **se limpia solo** cuando el plugin se apaga o se sustituye.
- El API es de **vista previa**: los detalles cambian entre versiones de Buzz; el código de los plugins incluidos en `src/bundled/` es la mejor referencia.
- Se compila con `npm ci && npm run build` y el resultado se sube al repo (las carpetas `dist/` de `buzz-artefakte` están versionadas).

## Comprobar que funciona

1. Instálalo y **recarga Buzz** (⌘R) si no aparece.
2. Busca su **página** en la barra lateral o su entrada en el **menú `…`** del canal.
3. Si es un plugin de agentes, pídele a un agente que use una de sus herramientas o revisa su actividad.
