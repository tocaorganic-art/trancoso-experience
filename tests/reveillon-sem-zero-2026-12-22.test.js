import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (c) => readFileSync(new URL(c, import.meta.url), "utf8");
const pagina = ler("../src/pages/EventosAnoNovo.jsx");

test("título e metas do Réveillon não mostram contagem de eventos", () => {
  assert.doesNotMatch(pagina, /totalEventos/);
  assert.doesNotMatch(pagina, /Eventos Exclusivos|Eventos Premium|eventos premium/);
  assert.match(pagina, /document\.title = TITULO_REVEILLON;/);
});

test("título da página é o mesmo do prerender", () => {
  const prerender = ler("../scripts/prerender-head.js");
  const titulo = pagina.match(/TITULO_REVEILLON = "([^"]+)"/)[1];
  const descricao = pagina.match(/DESCRICAO_REVEILLON = "([^"]+)"/)[1];
  const rota = prerender.split("\n").find((l) => l.includes('path: "/EventosAnoNovo"'));
  assert.ok(rota.includes(`title: "${titulo}"`));
  assert.ok(rota.includes(`description: "${descricao}"`));
});

test("lista vazia mostra programação no Trancoso Eventos e WhatsApp com código TE", () => {
  assert.match(pagina, /eventosFiltrados\.length === 0 \?/);
  assert.match(pagina, /LINK_INGRESSOS = "https:\/\/trancosoeventos\.com\.br\/"/);
  assert.match(pagina, /whatsappUrl\(\s*"TE-REVEILLON"/);
  assert.match(pagina, /cupom TOCAEXPERIENCE/);
});

test("mapa, filtros e números só aparecem com eventos na lista", () => {
  assert.match(pagina, /\(isLoading \|\| eventos\.length > 0\) && \(<>/);
  assert.match(pagina, /eventos\.length > 0 && \(\s*<div className="mt-12 grid/);
  assert.match(pagina, /eventSchemas\.length === 0\) return undefined/);
});

test("datas de destaque são do Réveillon 2026/2027", () => {
  assert.match(pagina, /isReveillon = \(data\) => data === "2026-12-31"/);
  assert.doesNotMatch(pagina, /"2025-12-31"/);
});
