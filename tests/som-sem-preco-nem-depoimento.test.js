import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const PAGINAS_DE_SOM = ["src/pages/LocacaoSom.jsx", "src/pages/AluguelEquipamentos.jsx"];

// Tony, 24/12/2026: os preços e os depoimentos das páginas de som não são reais.
test("páginas de som não mostram preço em reais nem depoimentos", () => {
  for (const pagina of PAGINAS_DE_SOM) {
    const texto = ler(pagina);
    assert.doesNotMatch(texto, /R\$\s?\d/, `${pagina} tem preço`);
    assert.doesNotMatch(texto, /DEPOIMENTOS|O Que Dizem/, `${pagina} tem depoimento`);
  }
});
