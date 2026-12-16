import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { CalendarCheck, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import InstitucionalHeader from "@/components/institucional/InstitucionalHeader";
import { WHATSAPP_EXIBICAO, whatsappUrl } from "@/lib/whatsapp";

const CONTATOS = [
  {
    id: "whatsapp",
    titulo: "WhatsApp",
    valor: WHATSAPP_EXIBICAO,
    href: whatsappUrl('TE-CONTATO', 'Oi! Vim pela pagina de contato da Toca Experience.'),
    Icon: MessageCircle,
    externo: true,
  },
  {
    id: "email",
    titulo: "E-mail",
    valor: "eventos@tocaexperience.com.br",
    href: "mailto:eventos@tocaexperience.com.br",
    Icon: Mail,
    externo: false,
  },
  {
    id: "instagram",
    titulo: "Instagram",
    valor: "@tonyismusic",
    href: "https://www.instagram.com/tonyismusic",
    Icon: Instagram,
    externo: true,
  },
];

export default function Contato() {
  return (
    <div className="bg-toca-suave">
      <InstitucionalHeader
        rotulo="Contato"
        titulo="Fale com a Toca Experience"
        subtitulo="Orçamentos, parcerias e dúvidas sobre eventos em Trancoso e no litoral sul da Bahia."
      />

      <div className="container mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {CONTATOS.map(({ id, titulo, valor, href, Icon, externo }) => (
            <a
              key={id}
              href={href}
              {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-toca-laranja"
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-toca-terracota" aria-hidden="true" />
              <span>
                <span className="block text-xs font-bold uppercase tracking-wider text-toca-ink/60">
                  {titulo}
                </span>
                <span className="mt-1 block break-words text-sm font-semibold text-toca-obsidiana">
                  {valor}
                </span>
              </span>
            </a>
          ))}

          <div className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-toca-terracota" aria-hidden="true" />
            <span>
              <span className="block text-xs font-bold uppercase tracking-wider text-toca-ink/60">
                Onde estamos
              </span>
              <span className="mt-1 block text-sm font-semibold text-toca-obsidiana">
                Trancoso, Porto Seguro/BA
              </span>
            </span>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-7 sm:p-8">
          <h2 className="font-brand text-xl font-bold text-toca-obsidiana">
            Precisa de um orçamento?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-toca-ink">
            Conte a data, o local e o tipo do evento no formulário. A resposta chega pelo WhatsApp ou
            pelo e-mail informado, normalmente em até um dia útil.
          </p>
          <Link
            to={createPageUrl("Cotacao")}
            className="mt-5 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
            style={{ backgroundColor: "var(--ds-color-action)", color: "var(--ds-color-on-action)" }}
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Abrir o formulário de proposta
          </Link>
        </div>
      </div>
    </div>
  );
}