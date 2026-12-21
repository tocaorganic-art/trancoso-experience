// Eventos de funil no GA4, Google Ads e Meta Pixel. Nunca enviar nome, e-mail, telefone ou mensagem.

// Conta ativa do Google Ads (Tony confirmou em 21/12/2026). A AW-17649743667 saiu do site.
export const GOOGLE_ADS_ID = "AW-17589027735";
// Rótulos das ações de conversão da conta ativa, no formato "AW-17589027735/rotulo".
// "Clique no WhatsApp do site" foi criada em 21/12/2026 (categoria Contato, uma por clique).
// O .env.local pode trocar os rótulos; lead vazio = nenhuma conversão de lead vai ao Google Ads.
const env = import.meta.env || {};
export const CONVERSAO_WHATSAPP = env.VITE_GADS_CONVERSAO_WHATSAPP || "AW-17589027735/HyRzCMzL5NEdEJeHjcNB";
export const CONVERSAO_LEAD = env.VITE_GADS_CONVERSAO_LEAD || "";

export function medirConversaoAds(win, sendTo) {
  if (!sendTo || !sendTo.startsWith(`${GOOGLE_ADS_ID}/`)) return;
  win.gtag?.("event", "conversion", { send_to: sendTo, value: 1.0, currency: "BRL" });
}

export function medirLead(win, formData = {}) {
  win.gtag?.("event", "generate_lead", { tipo_evento: formData.tipoEvento || "nao_informado" });
}

// Só contato com um número ou link oficial; "wa.me/?text=" é compartilhamento.
export function medirCliqueWhatsApp(win, evento, conversao = CONVERSAO_WHATSAPP) {
  const href = evento.target?.closest?.("a[href]")?.getAttribute("href") || "";
  if (!/^https:\/\/(wa\.me\/(\d|message\/)|api\.whatsapp\.com\/send\?phone=)/.test(href)) return;
  const texto = new URL(href).searchParams.get("text") || "";
  const origem = (texto.match(/\[(?:SEO-)?TE-[A-Z0-9-]+\]/) || [])[0] || "";
  win.gtag?.("event", "whatsapp_click", { origem, marca: "Toca Experience" });
  medirConversaoAds(win, conversao);
  win.fbq?.("track", "Contact", { content_name: origem || "whatsapp" });
  win.dataLayer?.push?.({ event: "whatsapp_click", origem });
}
