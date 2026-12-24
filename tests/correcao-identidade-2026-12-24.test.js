import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (c) => readFileSync(new URL(c, import.meta.url), "utf8");

test("correcao 24/12/2026: fundo claro #FAF6EE no corpo, em /Eventos e no rodape", () => {
  assert.match(ler("../src/index.css"), /background-color: #FAF6EE/);
  assert.match(ler("../src/pages/Eventos.jsx"), /bg-\[#FAF6EE\]/);
  const layout = ler("../src/Layout.jsx");
  assert.match(layout, /<footer[^>]*backgroundColor: "#FAF6EE"/);
});

test("correcao 24/12/2026: logo do rodape oficial, sem corte nem distorcao", () => {
  const layout = ler("../src/Layout.jsx");
  assert.match(layout, /overflow-visible/);
  assert.match(layout, /TocaLogo variant="positivo" className="h-auto w-\[200px\] max-w-full object-contain sm:w-\[220px\]"/);
  const logo = ler("../src/components/brand/TocaLogo.jsx");
  assert.match(logo, /logo-horizontal-transparente-claro\.svg", w: 1340, h: 532/);
  assert.match(logo, /maxWidth: "100%"/);
  assert.match(logo, /maxHeight: "none"/);
  assert.match(logo, /objectFit: "contain"/);
});

test("correcao 24/12/2026: selo oficial do ecossistema no rodape", () => {
  const layout = ler("../src/Layout.jsx");
  assert.match(layout, /\/brand\/selo-parte-do-ecossistema\.svg/);
  const selo = ler("../public/brand/selo-parte-do-ecossistema.svg");
  assert.match(selo, /viewBox="0 0 900 220"/);
  assert.match(selo, /Parte do ecossistema/);
});

test("correcao 24/12/2026: sem marca parceira nem perfil pessoal no rodape", () => {
  const layout = ler("../src/Layout.jsx");
  assert.doesNotMatch(layout, /Friend's Party/i);
  assert.doesNotMatch(layout, /tonyismusic/i);
  const redirects = JSON.parse(ler("../firebase.json")).hosting.redirects;
  assert.ok(redirects.some((r) => r.source === "/" && r.type === 302), "redirect da raiz preservado");
});
