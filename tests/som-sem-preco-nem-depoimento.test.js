import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const PAGINAS_DE_SOM = ["src/pages/LocacaoSom.jsx", "src/pages/AluguelEquipamentos.jsx"];
const PAGINAS_DE_EVENTO = [
  "src/Layout.jsx",
  "src/pages/CasamentosTrancoso.jsx",
  "src/pages/EventosCorporativos.jsx",
  "src/pages/DestinationWedding.jsx",
];

// Tony, 24/12/2026: os preços e os depoimentos das páginas de som não são reais.
test("páginas de som não mostram preço em reais nem depoimentos", () => {
  for (const pagina of PAGINAS_DE_SOM) {
    const texto = ler(pagina);
    assert.doesNotMatch(texto, /R\$\s?\d/, `${pagina} tem preço`);
    assert.doesNotMatch(texto, /DEPOIMENTOS|O Que Dizem/, `${pagina} tem depoimento`);
  }
});

// Tony, 24/12/2026: casamento, corporativo e destination wedding também saem.
test("páginas de casamento e corporativo não anunciam preço, nem no schema", () => {
  for (const pagina of PAGINAS_DE_EVENTO) {
    const texto = ler(pagina);
    assert.doesNotMatch(texto, /R\$\s?\d/, `${pagina} tem preço`);
    assert.doesNotMatch(texto, /"price"|priceRange|lowPrice|highPrice/, `${pagina} tem preço no schema`);
  }
});

test('a página corporativa não mostra casos que não aconteceram', () => {
  const src = readFileSync(new URL('../src/pages/EventosCorporativos.jsx', import.meta.url), 'utf8');
  assert.doesNotMatch(src, /Cases de Sucesso|Tech Summit|Lançamento Resort Luxury|Confraternização Fim de Ano/);
});
