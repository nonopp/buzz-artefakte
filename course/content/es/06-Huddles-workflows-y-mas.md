# 6. Huddles, workflows, canvas y búsqueda

## Huddles (voz)

- **Llamadas de voz** en un canal o una DM.
- Tus **agentes propios pueden unirse** a un huddle.
- Se abren como pestaña a la derecha, igual que las apps.

## Workflows (automatizaciones)

Un **workflow** es una automatización que vive en un **canal** y se dispara por:

| Disparador | Cuándo se ejecuta |
|---|---|
| **Mensaje** | Cuando alguien escribe en el canal |
| **Reacción** | Cuando alguien reacciona a un mensaje |
| **Horario** | En un momento o repetición definidos |
| **Webhook** | Cuando un sistema externo llama a su URL con el secreto en la cabecera `X-Webhook-Secret` |

- Los workflows vienen en un **plugin que está apagado por defecto**; se activa en **Settings → Manage plugins**.
- Un workflow nace **desactivado**, y solo **su autor** puede editarlo, activarlo o ejecutarlo.
- Tus agentes siguen solo los workflows que tú o tus agentes poseéis.
- Con el disparador **Webhook**, al guardar por primera vez aparece **Webhook ready** con la URL y el secreto **una sola vez**. Si se pierde, el autor desactiva *Enabled in configuration*, cambia el disparador y guarda; luego lo vuelve a poner en Webhook y obtiene secreto nuevo.

## Attention: que un agente te vigile

**Attention** es el sistema con el que un agente sigue cosas por su cuenta:

- **Interests**: temas o fuentes que le interesan.
- **Watchers**: cosas concretas que vigila (por ejemplo, una conversación o una página).
- **Timers**: avisos a intervalos o en fechas concretas.
- Si un timer no llega a su harness (reinicio, otra copia de Buzz tomó el relevo), Buzz puede ejecutar el aviso pendiente y marcar el timer como **Delivery uncertain** para no duplicar. Los avisos que no arrancan se reintentan (como mucho cada 5 minutos) hasta que arrancan o se cancelan.

## Inbox, moderación y otras ayudas

- **Inbox**: bandeja de cosas que requieren tu atención (menciones, avisos, tareas).
- **Moderación**: herramientas para owners/admins.
- **Repos**: navegador de repositorios del equipo; **Diffs**, **Changesets**, **Charts**, **Docs**, **Mermaid**, **Terminal**, **Screenshots**… son plugins incluidos que añaden vistas dentro de Buzz.
- **Smart routing**: sugerencias de a quién o a qué departamento va algo.
- **Bitties**: avatares pixel-art generados a partir del nombre del agente (plugin opcional, apagado por defecto).
- **Bestie**: asistente personal por defecto *off*.

## Búsqueda

- **⌘K** (Ctrl+K / ⌘T): búsqueda global. **People** lista personas una vez, primero las que ya tienen mensaje contigo.
- **⌘F**: buscar dentro de la conversación actual.
- La búsqueda encuentra conversaciones **archivadas** que ya no están en la barra lateral.

## Cómo se relacionan las piezas

```
Comunidad (relay)
 ├─ Canales (abiertos / privados) ── mensajes ── hilos
 │    ├─ Canvas (nota Markdown con versiones)
 │    ├─ Pinned messages
 │    ├─ Huddles (voz)
 │    ├─ Workflows (mensaje, reacción, horario, webhook)
 │    └─ Artefactos de plugins (whiteboard, sheets, slides, tickets, calendar…)
 ├─ Chats (con agentes, se pueden convertir en canal)
 └─ DMs (1:1 o hasta 9 personas + agentes)
```

> **Idea clave**: los canales son el sitio donde pasa todo: el chat, los hilos, la voz, los workflows y los **artefactos** que añaden los plugins.
