import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

const SECOES = [
  {
    titulo: "Cobertura",
    texto:
      "Transfer para Trancoso, na Bahia, com Porto Seguro como origem. Caraíva e Arraial d'Ajuda entram sob consulta: confirme a disponibilidade para a sua data e o seu trajeto pelo WhatsApp antes de fechar qualquer outro item da viagem.",
  },
  {
    titulo: "Sem valor tabelado",
    texto:
      "Não trabalhamos com tabela fixa de transfer. O valor varia conforme o número de pessoas, a bagagem, o horário, a data e o movimento da temporada. Preço sob consulta pelo WhatsApp, com a proposta montada para o seu caso.",
  },
  {
    titulo: "O que informar no pedido",
    texto:
      "Para receber a proposta, informe a data, o horário previsto, o ponto de partida, o destino, o número de passageiros e a quantidade de bagagem. Com esses dados, a equipe responde com a opção de transfer e, se você quiser, monta junto casa, equipe e o restante da experiência.",
  },
];

const DUVIDAS = [
  {
    pergunta: "Como peço um transfer para Trancoso?",
    resposta:
      "Pelo botão de WhatsApp desta página. A mensagem já sai com o código de origem do site, e a equipe responde no horário de atendimento, todos os dias das 8h às 20h.",
  },
  {
    pergunta: "Vocês atendem Caraíva e Arraial d'Ajuda?",
    resposta:
      "Sob consulta. A disponibilidade depende da data e do trajeto, então confirme pelo WhatsApp antes de contar com o deslocamento.",
  },
  {
    pergunta: "Porto Seguro entra como destino de hospedagem?",
    resposta:
      "Nesta página, Porto Seguro entra como origem do transfer para Trancoso. Para hospedagem e os demais serviços, fale com a equipe e peça a proposta do seu roteiro.",
  },
];

export default function TransferTrancoso() {
  return (
    <div className="bg-toca-suave">
      <div className="container mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <p className="mb-3 text-sm font-bold uppercase tracking-wide text-toca-ink/70">Transfer</p>
        <h1 className="mb-4 font-brand text-3xl font-bold text-toca-obsidiana sm:text-4xl">
          Transfer para Trancoso sob consulta
        </h1>
        <p className="mb-9 text-[15px] leading-relaxed text-toca-ink">
          Chegue em Trancoso sem se preocupar com o deslocamento: a Toca Experience organiza o
          seu transfer sob consulta, com Porto Seguro como origem e Caraíva e Arraial
          d&apos;Ajuda sob consulta.
        </p>

        <div className="space-y-9 rounded-2xl border border-gray-200 bg-white p-7 sm:p-10">
          {SECOES.map((secao) => (
            <section key={secao.titulo}>
              <h2 className="mb-2 font-brand text-xl font-bold text-toca-obsidiana">{secao.titulo}</h2>
              <p className="text-[15px] leading-relaxed text-toca-ink">{secao.texto}</p>
            </section>
          ))}
          <section>
            <h2 className="mb-2 font-brand text-xl font-bold text-toca-obsidiana">Dúvidas frequentes</h2>
            <div className="space-y-5">
              {DUVIDAS.map((duvida) => (
                <div key={duvida.pergunta}>
                  <h3 className="mb-1 text-[15px] font-bold text-toca-obsidiana">{duvida.pergunta}</h3>
                  <p className="text-[15px] leading-relaxed text-toca-ink">{duvida.resposta}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl(
              "SEO-TE-TRANSFER-TRANCOSO",
              "Oi! Quero transfer para Trancoso. Pode me passar a proposta sob consulta?"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
            style={{ backgroundColor: "var(--ds-color-action)", color: "var(--ds-color-on-action)" }}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Pedir transfer no WhatsApp
          </a>
          <Link
            to={createPageUrl("Cotacao")}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-toca-obsidiana/20 px-6 text-sm font-bold text-toca-obsidiana hover:bg-toca-obsidiana/5"
          >
            Solicitar proposta completa
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
