import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (c) => readFileSync(new URL(c, import.meta.url), "utf8");

test("telefone unico 3579 e sem priceRange no SEO publico", () => {
  for (const arquivo of ["../index.html", "../src/Layout.jsx", "../src/components/seo/ServiceSchemaMarkup.jsx"]) {
    const conteudo = ler(arquivo);
    assert.doesNotMatch(conteudo, /99773-1321|997731321/);
    assert.doesNotMatch(conteudo, /priceRange/);
  }
  assert.match(ler("../index.html"), /\+5573998283579/);
});

test("canonical sem www e LocalBusiness sem duplicar via JS", () => {
  const layout = ler("../src/Layout.jsx");
  assert.doesNotMatch(layout, /www\.tocaexperience\.com\.br/);
  assert.doesNotMatch(layout, /"@type": "LocalBusiness"/);
  assert.match(ler("../index.html"), /rel="canonical" href="https:\/\/tocaexperience\.com\.br\/"/);
});

test("robots sem rotas internas e llms.txt presente", () => {
  const robots = ler("../public/robots.txt");
  assert.doesNotMatch(robots, /Admin|Dashboard|SEODashboard|PromptManus/);
  assert.match(robots, /Sitemap: https:\/\/tocaexperience\.com\.br\/sitemap\.xml/);
  assert.match(ler("../public/llms.txt"), /tocaexperience\.com\.br\/transfer-trancoso/);
});

test("pagina transfer sem valor, com codigo SEO-TE e no sitemap", () => {
  const pagina = ler("../src/pages/TransferTrancoso.jsx");
  assert.match(pagina, /SEO-TE-TRANSFER-TRANCOSO/);
  assert.doesNotMatch(pagina, /R\$|priceRange/);
  assert.equal((pagina.match(/<h1/g) || []).length, 1);
  assert.match(ler("../public/sitemap.xml"), /tocaexperience\.com\.br\/transfer-trancoso/);
  assert.match(ler("../scripts/prerender-head.js"), /path: "\/transfer-trancoso"/);
});
