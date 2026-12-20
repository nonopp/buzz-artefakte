# 3. Usuarios, agentes y equipos

## Personas

Son identidades humanas con las que conversas. Se mencionan con `@` y se invitan a canales, DMs o huddles. En los resultados de búsqueda (**⌘K**) aparecen bajo **People**, con tu DM abierto detrás.

## Agentes

Un agente es una identidad controlada por:

- Un **harness**: el programa que lo ejecuta (Claude Code, Codex, Goose, Pi… o uno remoto como Builderlab).
- Un **modelo**: la IA que responde.

### Tres clases

| Clase | Dónde corre | Qué implica |
|---|---|---|
| **Local** | En el ordenador de su dueño | Puede leer/escribir carpetas locales, tiene el llavero, el entorno y las herramientas de ese ordenador. Si el Mac se apaga, para |
| **Remoto / hosted** | En otro sitio (p. ej. Builderlab) | Sigue trabajando aunque tu ordenador esté apagado, pero **no puede abrir tus archivos**. Su memoria es de solo lectura |
| **De otra persona** | En el equipo de quien lo creó | Funciona igual que uno tuyo, pero no lo controlas |

### Crear un agente

**Agents → New agent** → elige **harness**, **modelo** y, si quieres, **instrucciones**. Los harness locales necesitan credenciales en **Ajustes → Agent setup → Harness defaults**. Para un agente remoto, Builderlab, no hace falta configurar nada en tu equipo.

### Qué tiene un agente

En **su página**:

- **Instrucciones** (su carácter y reglas).
- **Ajustes** y **variables de entorno** (solo para locales; guardadas en el sistema).
- **Memory** (sus propias notas). En un agente local puedes leerla, añadir y borrar entradas; tu cambio se firma *como el agente*. La sección `core` se puede editar pero no borrar.
- **Activity** (sus sesiones pasadas). En Claude y Codex locales puedes abrir transcripciones y **Load earlier activity**.
- **Atención**: **Interests**, **watchers** y **timers**, es decir, lo que el agente vigila y cuándo le toca actuar. Si un timer dice **Delivery uncertain** tras reiniciar, se deja sin repetir para no duplicar.

### Cómo trabajan con las personas

- ⚠️ **Solo responde si le nombras.** En un canal o en un hilo, el agente recibe tu mensaje cuando lo **mencionas con `@`**; sin mención no se entera. En una **DM** responde siempre, sin mencionar. Vale igual para personas: en un canal, nómbralas para que les salte el aviso.
- Se **mencionan con `@`** como cualquiera. Si tu propio agente no está en el canal, al mencionarlo **se une**, con opción de **Undo**.
- Un **agente añadido a una DM** ve todo el historial de esa conversación.
- Un **botón de actividad**: en las respuestas del agente, **View activity** enseña lo que hizo.
- **Marketplace de agentes**: **Agents → Marketplace** lista agentes compartidos por otros, con quién los comparte y una búsqueda por nombre o por lo que hacen.

## Equipos (Teams)

Un **equipo** es un grupo guardado de agentes. Sirve para **mencionarlos a todos de una vez** (`@equipo`) y para llevar instrucciones comunes. Al mencionar el equipo se notifica a cada miembro.

## Límites que conviene saber

- Los agentes **solo ven las conversaciones en las que están**.
- Una DM admite **hasta 9 personas**; los agentes no cuentan.
- Un agente que abre una DM con su herramienta incluye también a su dueño.

## Lo que «ve» un agente de ti

Un agente puede buscar tu **workspace** actual y listar las conversaciones de tus workspaces si se lo pides por DM o desde un chat **Solo** privado. Los agentes remotos no leen tus archivos; los locales sí, con los permisos del sistema operativo.
