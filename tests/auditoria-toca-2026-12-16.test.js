import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const ler = (p) => readFileSync(join(raiz, p), "utf8");

function arquivos(dir) {
  return readdirSync(join(raiz, dir)).flatMap((nome) => {
    const rel = join(dir, nome);
    return statSync(join(raiz, rel)).isDirectory() ? arquivos(rel) : [rel];
  });
}

test("WhatsApp oficial com codigo TE-PROPOSTA na Cotacao", async () => {
  const { whatsappUrl } = await import("../src/lib/whatsapp.js");
  const url = whatsappUrl("TE-PROPOSTA", "Oi! Quero uma proposta.");
  assert.match(url, /^https:\/\/wa\.me\/5573998283579\?text=/);
  assert.match(decodeURIComponent(url), /\[TE-PROPOSTA\]/);
  assert.match(ler("src/pages/Cotacao.jsx"), /TE-PROPOSTA/);
});

test("sem numero antigo, link curto ou marcas excluidas no codigo publico", () => {
  const texto = [...arquivos("src"), ...arquivos("scripts"), ...arquivos("shared-components")]
    .filter((p) => /\.(jsx|js|html|css)$/.test(p))
    .map(ler)
    .join("\n");
  assert.doesNotMatch(texto, /5521972824659|97282-4659|wa\.me\/message/);
  assert.doesNotMatch(texto, /Friend's Party|Friend’s Party|Warung Tour|Day One/);
  assert.doesNotMatch(texto, /https?:\/\/(www\.)?tocaconcierge\.com\.br/);
});

test("rotas quebradas redirecionam e Eventos tem conteudo", () => {
  const app = ler("src/App.jsx");
  assert.match(app, /path="\/Concierge" element=\{<Navigate to="\/Cotacao" replace \/>\}/);
  assert.match(app, /path="\/AnoNovoTrancoso" element=\{<Navigate to="\/EventosAnoNovo" replace \/>\}/);
  assert.match(ler("src/pages/Eventos.jsx"), /TE-EVENTOS/);
  assert.doesNotMatch(ler("src/components/layout/MainNav.jsx"), /label: "CONCIERGE"/);
});

test("funcoes de backend usam a central, nunca o numero pessoal", () => {
  const texto = arquivos(join("base44", "functions"))
    .filter((p) => p.endsWith(".ts"))
    .map(ler)
    .join("\n");
  assert.doesNotMatch(texto, /5521972824659|97282-4659/);
});
