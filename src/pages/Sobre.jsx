import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, MessageCircle } from "lucide-react";
import InstitucionalHeader from "@/components/institucional/InstitucionalHeader";

const SECOES = [
  {
    titulo: "O que fazemos",
    texto:
      "A Toca Experience reúne DJs, produtores e uma equipe de produção para criar experiências musicais e eventos completos em Trancoso, Caraíva, Arraial d'Ajuda e Porto Seguro. O trabalho vai do som à direção artística: curadoria musical para casamentos e festas privadas, locação de equipamentos Pioneer e Funktion-One com instalação e suporte técnico, eventos corporativos, concierge privativo com chef, barman e logística, além da produção fonográfica dos nossos artistas, disponível nas principais plataformas de streaming.",
  },
  {
    titulo: "Para quem",
    texto:
      "Atendemos casais que escolhem Trancoso para o destination wedding, famílias que alugam casas na praia, marcas que realizam lançamentos e confraternizações, hotéis e restaurantes que precisam de música ambiente e viajantes que querem reservar uma experiência sob medida. Cada projeto começa com uma conversa sobre o evento e termina com um roteiro claro de horários, equipamentos e equipe.",
  },
  {
    titulo: "Quem constrói",
    texto:
      "A Toca Experience é liderada pelos DJs e produtores Tony Monteiro e Enzo Furtado, que assinam a curadoria musical e a direção artística dos eventos. Tony Monteiro acumula lançamentos em Afro House e Organic House e apresentações em festivais e clubs no Brasil e no exterior. Enzo Furtado assina sets de Organic House com influência tropical e é presença constante na cena de Trancoso. A operação é da TOCA EXPERIENCE INOVA SIMPLES (I.S.), CNPJ 68.662.845/0001-86, com base em Trancoso, Porto Seguro/BA.",
  },
  {
    titulo: "Como trabalhamos",
    texto:
      "Cada proposta é montada a partir do que o evento pede, com valores detalhados por serviço, sem pacotes fechados. Respondemos pedidos de orçamento em até um dia útil pelo WhatsApp ou pelo formulário do site.",
  },
];

export default function Sobre() {
  return (
    <div className="bg-toca-suave">
      <InstitucionalHeader
        rotulo="Sobre"
        titulo="Sobre a Toca Experience"
        subtitulo="Música, produção e hospitalidade em Trancoso desde 2015."
      />

      <div className="container mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <div className="space-y-9 rounded-2xl border border-gray-200 bg-white p-7 sm:p-10">
          {SECOES.map((secao) => (
            <section key={secao.titulo}>
              <h2 className="mb-2 font-brand text-xl font-bold text-toca-obsidiana">{secao.titulo}</h2>
              <p className="text-[15px] leading-relaxed text-toca-ink">{secao.texto}</p>
            </section>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to={createPageUrl("Cotacao")}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
            style={{ backgroundColor: "var(--ds-color-action)", color: "var(--ds-color-on-action)" }}
          >
            Solicitar proposta
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href="https://wa.me/5521972824659"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-toca-obsidiana/20 px-6 text-sm font-bold text-toca-obsidiana hover:bg-toca-obsidiana/5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}