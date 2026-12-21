import test from "node:test";
import assert from "node:assert/strict";

const janela = () => { const chamadas = []; return { chamadas, gtag: (...a) => chamadas.push(a), fbq() {} }; };

test("lead gravado vira generate_lead no GA4, sem dado pessoal e sem conversão para ID de exemplo", async () => {
  const { medirLead } = await import("../src/lib/eventos.js");
  const w = janela();
  medirLead(w, { tipoEvento: "casamento", nome: "Ana", email: "a@b.com", telefone: "73999" });
  assert.deepEqual(w.chamadas, [["event", "generate_lead", { tipo_evento: "casamento" }]]);
  assert.doesNotMatch(JSON.stringify(w.chamadas), /Ana|a@b\.com|73999|XXXX/);
});

test("clique em link de WhatsApp vira whatsapp_click; outros links não", async () => {
  const { medirCliqueWhatsApp } = await import("../src/lib/eventos.js");
  const w = janela();
  const clique = (href) => ({ target: { closest: () => ({ getAttribute: () => href }) } });
  medirCliqueWhatsApp(w, clique("https://wa.me/5521999999999"));
  medirCliqueWhatsApp(w, clique("https://wa.me/?text=compartilhar"));
  medirCliqueWhatsApp(w, clique("/sobre"));
  assert.deepEqual(w.chamadas.map((c) => c[1]), ["whatsapp_click", "conversion"]);
});

test("sem gtag carregado não quebra", async () => {
  const { medirLead } = await import("../src/lib/eventos.js");
  assert.doesNotThrow(() => medirLead({}, {}));
});
