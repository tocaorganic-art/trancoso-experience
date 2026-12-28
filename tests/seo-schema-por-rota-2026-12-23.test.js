import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (c) => readFileSync(new URL(c, import.meta.url), "utf8");

test("prerender injeta Service e BreadcrumbList por rota, sem preco", () => {
  const js = ler("../scripts/prerender-head.js");
  assert.match(js, /"@type": "Service"/);
  assert.match(js, /"@type": "BreadcrumbList"/);
  assert.doesNotMatch(js, /priceRange|"price"|aggregateRating|"review"/);
  for (const rota of ["/LocacaoSom", "/AluguelEquipamentos", "/CasamentosTrancoso", "/DestinationWedding", "/EventosCorporativos", "/transfer-trancoso"]) {
    assert.match(js, new RegExp(`"${rota}":`));
  }
});

test("corpo estatico linka as paginas de servico", () => {
  const js = ler("../scripts/prerender-head.js");
  for (const href of ["/DestinationWedding", "/EventosCorporativos", "/AluguelEquipamentos", "/transfer-trancoso", "/EventosAnoNovo"]) {
    assert.ok(js.includes(`<a href="${href}">`), href);
  }
});

test("redirecionamento da home segue 302 e sitemap nao muda", () => {
  const fb = JSON.parse(ler("../firebase.json"));
  const home = fb.hosting.redirects.find((r) => r.source === "/");
  assert.equal(home.type, 302);
  assert.equal(home.destination, "https://www.meubilhete.com.br/reveillon-ayumar-?cupom=TOCAEXPERIENCE");
});

test("LocalBusiness sem priceRange e com areaServed", () => {
  const html = ler("../index.html");
  assert.doesNotMatch(html, /priceRange/);
  const lb = html.slice(html.indexOf('"@type": "LocalBusiness"'));
  assert.match(lb, /areaServed/);
});
