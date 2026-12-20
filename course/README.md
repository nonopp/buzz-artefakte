# Curso de Buzz (plugin `uds.course`)

La wiki del fork ([nonopp/buzz-artefakte/wiki](https://github.com/nonopp/buzz-artefakte/wiki)) empaquetada como plugin de Buzz: una pestaña **Curso de Buzz** en el dock con los capítulos en español e inglés, sin salir de la app.

- `content/es/` y `content/en/` — copia de las páginas de la wiki (fuente de verdad: la wiki).
- `src/plugin.js` — registra la página `main`; lista de capítulos, render con el Markdown del host y navegación entre enlaces de la wiki interceptados con `openLink`.
- `build.mjs` — empareja ES/EN por número de capítulo, genera `src/content.gen.js` y empaqueta en `dist/plugin.js` (límite 8 MiB).

```bash
npm install
npm run build
```

Instalar en Buzz: Settings → Plugins → Add from Git → `https://github.com/nonopp/buzz-artefakte`, rama `nonopp/main`, carpeta `course/dist`.
