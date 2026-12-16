// WhatsApp oficial unico da Toca Experience, com codigo de origem por botao.
export const WHATSAPP_OFICIAL = "5573998283579";
export const WHATSAPP_EXIBICAO = "(73) 99828-3579";

export function whatsappUrl(codigo, mensagem) {
  const texto = `[${codigo}] ${mensagem}`;
  return `https://wa.me/${WHATSAPP_OFICIAL}?text=${encodeURIComponent(texto)}`;
}
