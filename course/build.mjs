// Curso de Buzz: empaqueta las páginas Markdown de la wiki (content/es, content/en)
// como un plugin de Buzz. Ejecutar `npm install` una vez y luego `npm run build`.
import { build } from "esbuild";
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const dirs = { es: join(root, "content/es"), en: join(root, "content/en") };
// Las páginas ES y EN se emparejan por número de capítulo (los nombres cambian de idioma).
const keyOf = (file) => {
  const base = file.replace(/\.md$/, "").replace(/^EN-/, "");
  return /^\d/.test(base) ? base.match(/^\d+/)[0] : base;
};

// La línea "*Language: …*" es de la wiki; dentro del plugin el idioma se elige con el selector.
const clean = (text) => text.replace(/^\*Language:[^\n]*\*\n+/m, "").trim() + "\n";

const pages = new Map(); // clave -> { es: {slug, md}, en: {slug, md} }
for (const lang of ["es", "en"]) {
  for (const file of readdirSync(dirs[lang]).filter((f) => f.endsWith(".md") && !f.startsWith("_"))) {
    const slug = file.replace(/\.md$/, "");
    const key = keyOf(file);
    if (!pages.has(key)) pages.set(key, { key });
    pages.get(key)[lang] = { slug, md: clean(readFileSync(join(dirs[lang], file), "utf8")) };
  }
}
const ordered = [...pages.values()].sort((a, b) => (a.key === "Home" ? -1 : b.key === "Home" ? 1 : 0) || (Number(a.key) - Number(b.key)));

const imports = [];
const rows = [];
let i = 0;
for (const p of ordered) {
  const row = { key: p.key, slugs: {}, md: {} };
  for (const lang of ["es", "en"]) {
    if (!p[lang]) continue;
    const id = `m${i++}`;
    imports.push(`import ${id} from "../content/${lang}/${p[lang].slug}.md";`);
    row.slugs[lang] = p[lang].slug;
    row.md[lang] = id;
  }
  rows.push(row);
}
mkdirSync(join(root, "src"), { recursive: true });
writeFileSync(join(root, "src/content.gen.js"),
  "// Generado por build.mjs a partir de content/es y content/en. No editar a mano.\n" +
  imports.join("\n") + "\n\nexport const PAGES = [\n" +
  rows.map((r) => `  { key: ${JSON.stringify(r.key)}, slugs: ${JSON.stringify(r.slugs)}, md: { ${Object.entries(r.md).map(([k, v]) => `${k}: ${v}`).join(", ")} } },`).join("\n") +
  "\n];\n");

const result = await build({
  entryPoints: [join(root, "src/plugin.js")],
  bundle: true,
  format: "esm",
  outfile: join(root, "dist/plugin.js"),
  loader: { ".md": "text", ".css": "text" },
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
  legalComments: "none",
  metafile: true,
});
const bytes = Object.values(result.metafile.outputs)[0].bytes;
console.log(`dist/plugin.js: ${(bytes / 1048576).toFixed(2)} MiB (${rows.length} páginas, límite 8 MiB)`);
if (bytes > 8 * 1024 * 1024) process.exit(1);
