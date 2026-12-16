import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const ler = (c) => readFileSync(new URL(c, import.meta.url), "utf8");
test("Concierge fora de sitemap, meta e schema", () => {
  assert.doesNotMatch(ler("../public/sitemap.xml"), /Concierge/);
  assert.doesNotMatch(ler("../index.html"), /Toca Concierge/);
  assert.doesNotMatch(ler("../scripts/prerender-head.js"), /path: "\/Concierge"/);
});
test("whatsapp_click leva origem TE", async () => {
  const { medirCliqueWhatsApp } = await import("../src/lib/eventos.js");
  const chamadas = [];
  const win = { gtag: (...a) => chamadas.push(a) };
  medirCliqueWhatsApp(win, { target: { closest: () => ({ getAttribute: () => "https://wa.me/5573998283579?text=%5BTE-PROPOSTA%5D%20Oi" }) } });
  assert.equal(chamadas[0][2].origem, "[TE-PROPOSTA]");
  assert.equal(chamadas[0][2].marca, "Toca Experience");
});
