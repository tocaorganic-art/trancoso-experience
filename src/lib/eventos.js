// Eventos de funil no GA4, Google Ads e Meta Pixel. Nunca enviar nome, e-mail, telefone ou mensagem.

// Conversão do Google Ads para clique no WhatsApp. O rótulo é o que já estava no site
// (Layout.jsx antigo). Confirmar no Google Ads em qual conta esta ação de conversão existe.
export const GOOGLE_ADS_IDS = ["AW-17589027735", "AW-17649743667"];
export const CONVERSAO_WHATSAPP = "AW-17649743667/Px_YCKCb3s4bELPuhuBB";

export function medirLead(win, formData = {}) {
  win.gtag?.("event", "generate_lead", { tipo_evento: formData.tipoEvento || "nao_informado" });
}

// Só contato com um número ou link oficial; "wa.me/?text=" é compartilhamento.
export function medirCliqueWhatsApp(win, evento) {
  const href = evento.target?.closest?.("a[href]")?.getAttribute("href") || "";
  if (!/^https:\/\/(wa\.me\/(\d|message\/)|api\.whatsapp\.com\/send\?phone=)/.test(href)) return;
  const texto = new URL(href).searchParams.get("text") || "";
  const origem = (texto.match(/\[(?:SEO-)?TE-[A-Z0-9-]+\]/) || [])[0] || "";
  win.gtag?.("event", "whatsapp_click", { origem, marca: "Toca Experience" });
  win.gtag?.("event", "conversion", { send_to: CONVERSAO_WHATSAPP, value: 1.0, currency: "BRL" });
  win.fbq?.("track", "Contact", { content_name: origem || "whatsapp" });
  win.dataLayer?.push?.({ event: "whatsapp_click", origem });
}
