// Eventos de funil no GA4. Nunca enviar nome, e-mail, telefone ou mensagem.
export function medirLead(win, formData = {}) {
  win.gtag?.("event", "generate_lead", { tipo_evento: formData.tipoEvento || "nao_informado" });
}

// Só contato com um número ou link oficial; "wa.me/?text=" é compartilhamento.
export function medirCliqueWhatsApp(win, evento) {
  const href = evento.target?.closest?.("a[href]")?.getAttribute("href") || "";
  if (/^https:\/\/(wa\.me\/(\d|message\/)|api\.whatsapp\.com\/send\?phone=)/.test(href)) {
    const texto = new URL(href).searchParams.get("text") || "";
    const origem = (texto.match(/\[TE-[A-Z-]+\]/) || [])[0] || "";
    win.gtag?.("event", "whatsapp_click", { origem, marca: "Toca Experience" });
  }
}
