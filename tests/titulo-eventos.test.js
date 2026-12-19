import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const layout = readFileSync(new URL("../src/Layout.jsx", import.meta.url), "utf8");
const titles = layout.slice(layout.indexOf("const pageTitles"), layout.indexOf("document.title"));

test("titulo da rota Eventos e da empresa, sem nome pessoal", () => {
  assert.match(titles, /"Eventos": "Eventos em Trancoso 2026\/2027 \| Agenda e Produção \| Toca Experience"/);
  assert.doesNotMatch(titles, /Tony Monteiro/);
  assert.match(layout, /document\.title = pageTitles\[currentPageName\] \|\| "Toca Experience \| Eventos e Experiências em Trancoso";/);
});
