import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { OFERTAS } from "@/components/layout/TudoQueFazemos";

// Bloco igual nos sites do ecossistema (30/12/2026, o Tony escolheu "bloco em todas"):
// cinco portas, pela necessidade de quem chega. Aqui entra na home; nas outras páginas
// continua o bloco completo (TudoQueFazemos).
const PORTAS = [
  { precisa: "Ver o que acontece", marca: "Trancoso Agenda", href: "https://agendatrancoso.com.br/agenda" },
  { precisa: "Festas e Réveillon", marca: "Trancoso Eventos", href: "https://trancosoeventos.com.br/reveillon-trancoso" },
  // Este site não linka o domínio .com.br do Concierge (auditoria de 16/12): a porta abre o WhatsApp
  { precisa: "Casa, equipe e transfer", marca: "Toca Concierge, pelo WhatsApp", href: whatsappUrl("TE-CONCIERGE", "Oi! Quero ajuda com casa, equipe e transfer."), novaAba: true },
  { precisa: "Som, DJ e casamento", marca: "Toca Experience", atual: true },
  { precisa: "Chamar um profissional", marca: "Trancoso Resolve", href: "https://www.trancosoresolve.com.br/?entrar=resolve" },
];

const ZAP = OFERTAS.filter((oferta) => oferta.codigo);
const LINHA = "flex min-h-[64px] items-center justify-between gap-3 rounded-2xl px-4 py-3";

export default function BlocoEcossistema() {
  return (
    <section id="tudo-o-que-fazemos" aria-labelledby="tudo-o-que-fazemos-titulo" className="border-t border-gray-200/60 bg-[#F3E3D0] px-6 py-12 text-gray-900">
      <div className="mx-auto max-w-2xl">
        <h2 id="tudo-o-que-fazemos-titulo" className="text-2xl font-bold md:text-3xl">Tudo o que a Toca faz</h2>
        <p className="mt-2 text-[15px]">O que você precisa agora?</p>
        <ul className="mt-6 grid gap-2">
          {PORTAS.map((porta) => {
            const miolo = (
              <span className="min-w-0">
                <span className="block text-base font-bold leading-tight">{porta.precisa}</span>
                <span className="block text-sm text-gray-700">{porta.marca}</span>
              </span>
            );
            return (
              <li key={porta.marca}>
                {porta.atual ? (
                  <div aria-current="page" className={`${LINHA} border-2 border-gray-900 bg-white`}>
                    {miolo}
                    <span className="shrink-0 text-xs font-bold">Você está aqui</span>
                  </div>
                ) : (
                  <a href={porta.href} {...(porta.novaAba ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${LINHA} bg-white/70 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-900`}>
                    {miolo}
                    <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm font-semibold">Pedir no WhatsApp</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {ZAP.map((oferta) => (
            <a key={oferta.codigo} href={whatsappUrl(oferta.codigo, `Oi! Quero um orçamento de ${oferta.nome.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-gray-900/30 bg-white px-4 text-sm font-bold">
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {oferta.nome}
            </a>
          ))}
        </div>
        <a href="https://www.tocaconcierge.app/" className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4">
          Atende villas e viajantes como concierge? Conheça o Toca Concierge.
        </a>
      </div>
    </section>
  );
}
