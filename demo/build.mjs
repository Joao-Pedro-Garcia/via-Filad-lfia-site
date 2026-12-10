/* =========================================================================
   Gera a DEMONSTRAÇÃO PROTEGIDA do site, para mostrar ao cliente antes da venda.

   Uso (dentro da pasta demo/):
     npm install                      (só na primeira vez)
     node build.mjs [saída] [dias]    padrão: ../dist-demo, expira em 30 dias

   O resultado:
   - faixa "Demonstração", marca-d'água e prévia do pedido sem envio ao WhatsApp;
   - todo o JavaScript (cardápio incluído) num único arquivo ofuscado;
   - CSS e HTML compactados;
   - expira na data calculada e não funciona salvo no computador;
   - bloqueio de clique direito, seleção, cópia, salvar, imprimir e atalhos.
   O site oficial (index.html na raiz) não é alterado.
   ========================================================================= */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JavaScriptObfuscator from "javascript-obfuscator";
import CleanCSS from "clean-css";
import { minify as minifyHTML } from "html-minifier-terser";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = path.resolve(process.argv[2] || path.join(ROOT, "dist-demo"));
const DAYS = Number(process.argv[3] || 30);

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const expira = new Date(Date.now() + DAYS * 864e5).toISOString().slice(0, 10);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "assets/img"), { recursive: true });

// imagens: só as usadas pelo site
const used = new Set();
const scan = read("index.html") + read("assets/js/menu-data.js") + read("assets/js/app.js");
for (const m of scan.matchAll(/assets\/img\/([\w.-]+\.(?:webp|png|jpg))/g)) used.add(m[1]);
// app.js gera as versões -sm a partir das imagens dos itens
for (const f of [...used]) { const sm = f.replace(/(-sm)?\.webp$/, "-sm.webp"); if (fs.existsSync(path.join(ROOT, "assets/img", sm))) used.add(sm); }
for (const f of used) fs.copyFileSync(path.join(ROOT, "assets/img", f), path.join(OUT, "assets/img", f));

// JavaScript: proteção primeiro, depois dados, site e modo demonstração
const js = [
  read("demo/protect.js").replace("__EXPIRA__", expira),
  read("assets/js/menu-data.js"),
  read("assets/js/app.js"),
  read("demo/demo.js"),
].join("\n;\n");
const obf = JavaScriptObfuscator.obfuscate(js, {
  compact: true,
  selfDefending: true,
  stringArray: true,
  stringArrayEncoding: ["base64"],
  stringArrayThreshold: 0.75,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  splitStrings: true,
  splitStringsChunkLength: 8,
  identifierNamesGenerator: "hexadecimal",
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.3,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.15,
  numbersToExpressions: true,
  transformObjectKeys: true,
  unicodeEscapeSequence: false,
  target: "browser",
}).getObfuscatedCode();
fs.writeFileSync(path.join(OUT, "assets/a.js"), obf);

// CSS: site + modo demonstração, compactado
const css = new CleanCSS({ level: 1 }).minify(read("assets/css/style.css") + "\n" + read("demo/demo.css"));
if (css.errors.length) throw new Error(css.errors.join("\n"));
fs.writeFileSync(path.join(OUT, "assets/a.css"), css.styles);

// HTML
let html = read("index.html");
const swap = (a, b) => {
  if (html.split(a).length !== 2) throw new Error("Trecho não encontrado em index.html: " + a);
  html = html.replace(a, b);
};
swap("<title>Via Filadélfia — Restaurante &amp; Pizzaria</title>",
  '<title>Via Filadélfia — Demonstração</title><meta name="robots" content="noindex, nofollow">');
swap('<link rel="stylesheet" href="assets/css/style.css">', '<link rel="stylesheet" href="assets/a.css">');
swap('<script src="assets/js/menu-data.js"></script>', "");
swap('<script src="assets/js/app.js" defer></script>', '<script src="assets/a.js" defer></script>');
html = await minifyHTML(html, {
  collapseWhitespace: true,
  conservativeCollapse: true,
  removeComments: true,
  minifyCSS: true,
  keepClosingSlash: true,
  caseSensitive: true,
});
fs.writeFileSync(path.join(OUT, "index.html"), html);

console.log(`Demonstração protegida gerada em ${OUT}`);
console.log(`Imagens: ${used.size} · JS ${Math.round(obf.length / 1024)} KB · expira em ${expira}`);
