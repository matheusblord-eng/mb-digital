// Depois do build, coloca o HTML já montado dentro do index.html
// e acrescenta as perguntas frequentes em dados estruturados (FAQPage).
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const htmlPath = path.join(root, "dist", "index.html");
const serverEntry = path.join(root, "dist-ssr", "entry-server.js");

const { render, faqs } = await import(pathToFileURL(serverEntry).href);

let html = fs.readFileSync(htmlPath, "utf8");
const appHtml = render();

if (!html.includes('<div id="root"></div>')) {
  throw new Error('Não achei <div id="root"></div> em dist/index.html');
}
html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};
html = html.replace(
  "</head>",
  `  <script type="application/ld+json">${JSON.stringify(faqLd).replace(/</g, "\\u003c")}</script>\n  </head>`
);

fs.writeFileSync(htmlPath, html);
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`Pré-renderizado: ${appHtml.length} caracteres de HTML, ${faqs.length} perguntas no FAQPage.`);
