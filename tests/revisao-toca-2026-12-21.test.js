import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (c) => readFileSync(new URL(c, import.meta.url), "utf8");
const clique = (href) => ({ target: { closest: () => ({ getAttribute: () => href }) } });

test("clique no WhatsApp mede GA4, conversão do Google Ads e Contact no Pixel", async () => {
  const { medirCliqueWhatsApp } = await import("../src/lib/eventos.js");
  const gtag = [], fbq = [], dataLayer = [];
  const win = { gtag: (...a) => gtag.push(a), fbq: (...a) => fbq.push(a), dataLayer };
  const rotulo = "AW-17589027735/rotuloDeTeste";
  medirCliqueWhatsApp(win, clique("https://wa.me/5573998283579?text=%5BSEO-TE-EVENTOS%5D%20Oi"), rotulo);
  assert.deepEqual(gtag[0], ["event", "whatsapp_click", { origem: "[SEO-TE-EVENTOS]", marca: "Toca Experience" }]);
  assert.equal(gtag[1][1], "conversion");
  assert.equal(gtag[1][2].send_to, rotulo);
  assert.deepEqual(fbq[0], ["track", "Contact", { content_name: "[SEO-TE-EVENTOS]" }]);
  assert.equal(dataLayer[0].event, "whatsapp_click");
});

test("compartilhamento e link interno não contam como contato", async () => {
  const { medirCliqueWhatsApp } = await import("../src/lib/eventos.js");
  const fbq = [];
  const win = { gtag: () => {}, fbq: (...a) => fbq.push(a) };
  medirCliqueWhatsApp(win, clique("https://wa.me/?text=compartilhar"));
  medirCliqueWhatsApp(win, clique("/Cotacao"));
  assert.equal(fbq.length, 0);
});

test("Layout não tem <script> em JSX (React 18 não executa) e botão flutuante é link", () => {
  const layout = ler("../src/Layout.jsx");
  assert.doesNotMatch(layout, /<script[^>]*dangerouslySetInnerHTML/);
  assert.doesNotMatch(layout, /gtag_report_conversion/);
  const botao = ler("../src/components/layout/FloatingWhatsAppButton.jsx");
  assert.match(botao, /<a\s/);
  assert.doesNotMatch(botao, /gtag_report_conversion/);
  assert.doesNotMatch(ler("../src/pages/Home.jsx"), /gtag_report_conversion/);
});

test("sitemap sem rota que vira 404 nem rota privada noindex", () => {
  const sitemap = ler("../public/sitemap.xml");
  assert.doesNotMatch(sitemap, /CampanhaReveillon/);
  assert.doesNotMatch(sitemap, /balneario-camboriu-2026/);
  const prerender = ler("../scripts/prerender-head.js");
  assert.doesNotMatch(prerender, /path: "\/CampanhaReveillon"/);
  assert.match(prerender, /balneario-camboriu-2026[^\n]*robots: "noindex, nofollow"/);
});

test("CampanhaReveillon redireciona 301 para EventosAnoNovo", () => {
  const redirects = JSON.parse(ler("../firebase.json")).hosting.redirects;
  assert.ok(redirects.some((r) => r.source === "/CampanhaReveillon" && r.destination === "/EventosAnoNovo" && r.type === 301));
  assert.ok(redirects.some((r) => r.source === "/" && r.type === 302), "entrada fixa até 03/01/2027 continua");
});

test("Google Ads só da conta ativa AW-17589027735; sem rótulo, nenhuma conversão", async () => {
  const { medirConversaoAds, GOOGLE_ADS_ID } = await import("../src/lib/eventos.js");
  assert.equal(GOOGLE_ADS_ID, "AW-17589027735");
  const gtag = [];
  const win = { gtag: (...a) => gtag.push(a) };
  medirConversaoAds(win, "");
  medirConversaoAds(win, "AW-17649743667/Px_YCKCb3s4bELPuhuBB");
  assert.equal(gtag.length, 0);
  for (const f of ["../src/pages/Obrigado.jsx", "../src/components/tracking/GoogleAnalytics4.jsx", "../src/lib/eventos.js"]) {
    assert.doesNotMatch(ler(f), /AW-17649743667\//);
  }
});

test("clique no WhatsApp usa por padrão a ação criada na conta ativa", async () => {
  const { CONVERSAO_WHATSAPP } = await import("../src/lib/eventos.js");
  assert.equal(CONVERSAO_WHATSAPP, "AW-17589027735/HyRzCMzL5NEdEJeHjcNB");
});
