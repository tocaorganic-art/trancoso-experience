import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (c) => readFileSync(new URL(c, import.meta.url), "utf8");

test("identidade 24/12/2026: paleta oficial nos tokens e no Tailwind", () => {
  const tokens = ler("../shared-components/tokens/tokens.css");
  for (const hex of ["#E8571A", "#C1440E", "#6B7C3A", "#241D16", "#0A0A0A", "#F3E3D0"]) {
    assert.match(tokens, new RegExp(hex, "i"), hex);
  }
  // botão laranja com texto espresso
  assert.match(tokens, /--ds-color-action: var\(--ds-color-laranja\)/);
  assert.match(tokens, /--ds-color-on-action: var\(--ds-color-espresso\)/);
  const tailwind = ler("../tailwind.config.js");
  for (const hex of ["#E8571A", "#C1440E", "#6B7C3A", "#241D16", "#0A0A0A", "#F3E3D0"]) {
    assert.match(tailwind, new RegExp(hex, "i"), hex);
  }
});

test("identidade 24/12/2026: Nunito nos títulos, Inter no corpo", () => {
  const tokens = ler("../shared-components/tokens/tokens.css");
  assert.match(tokens, /--ds-font-ui: 'Inter'/);
  assert.match(tokens, /--ds-font-editorial: 'Nunito'/);
  const index = ler("../src/index.css");
  assert.match(index, /family=Inter:/);
  assert.match(index, /family=Nunito:/);
  assert.doesNotMatch(index, /family=Manrope/);
});

test("identidade 24/12/2026: sem nome pessoal nem perfil pessoal no Layout e na barra social", () => {
  for (const f of ["../src/Layout.jsx", "../src/components/layout/FloatingSocialBar.jsx"]) {
    const conteudo = ler(f);
    assert.doesNotMatch(conteudo, /tonyismusic/i, f);
    assert.doesNotMatch(conteudo, /Tony Monteiro/, f);
  }
});

test("identidade 24/12/2026: logo oficial, favicon e entrada preservados", () => {
  const logo = ler("../src/components/brand/TocaLogo.jsx");
  assert.match(logo, /logo-horizontal-transparente-claro\.svg/);
  assert.match(logo, /logo-horizontal-negativo\.png/);
  const index = ler("../index.html");
  assert.match(index, /rel="icon" href="\/brand\/favicon\.ico"/);
  assert.match(index, /name="theme-color" content="#241D16"/);
  const redirects = JSON.parse(ler("../firebase.json")).hosting.redirects;
  assert.ok(redirects.some((r) => r.source === "/" && r.type === 302), "redirect da raiz preservado");
});
