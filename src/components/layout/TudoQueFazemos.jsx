import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { whatsappUrl } from "@/lib/whatsapp";

// Resumo de tudo o que vendemos, antes do rodapé de todas as páginas (26/12/2026, pedido do Tony).
// Sem preço, cliente ou avaliação. Cliques no WhatsApp são medidos por src/lib/eventos.js.
export const OFERTAS = [
  { nome: "Réveillon Ayumar", texto: "Quatro noites no Fly Club Trancoso. Vendas oficiais Ayumar, cupom TOCAEXPERIENCE.", rotulo: "Ver ingressos", href: "https://trancosoeventos.com.br/ingressos/ayumar" },
  { nome: "Casa em Trancoso", texto: "Casa para a sua temporada e para a virada, sob consulta.", codigo: "TE-CASA" },
  { nome: "Festa em casa", texto: "Garçom, barman, chef, copa, som e DJ onde você estiver.", codigo: "TE-EQUIPE" },
  { nome: "Transfer", texto: "Do aeroporto de Porto Seguro até a sua casa, sob consulta.", codigo: "TE-TRANSFER" },
  { nome: "Som, DJ e banda", texto: "Aluguel de som, CDJ e iluminação, com montagem.", rotulo: "Ver aluguel de som", pagina: "LocacaoSom" },
  { nome: "Casamentos e empresas", texto: "Produção de casamento e de evento corporativo.", rotulo: "Ver eventos", pagina: "Eventos" },
  { nome: "Agenda de Trancoso e Caraíva", texto: "O que rola hoje e no fim de semana.", rotulo: "Ver agenda", href: "https://agendatrancoso.com.br/agenda" },
  { nome: "Trancoso Resolve", texto: "Diarista, eletricista, piscineiro, cozinheiro e outros profissionais.", rotulo: "Achar profissional", href: "https://www.trancosoresolve.com.br/?entrar=resolve" },
];

const BOTAO = "mt-4 inline-flex min-h-[48px] items-center justify-center self-start rounded-full px-5 text-sm font-bold";
const COR = { backgroundColor: "#E8571A", color: "#241D16" };

export default function TudoQueFazemos() {
  return (
    <section id="tudo-o-que-fazemos" aria-labelledby="tudo-o-que-fazemos-titulo" className="border-t border-gray-200/60 bg-[#F3E3D0] px-6 py-12 text-gray-900">
      <div className="container mx-auto max-w-6xl">
        <h2 id="tudo-o-que-fazemos-titulo" className="text-2xl font-bold md:text-3xl">Tudo o que a Toca faz</h2>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-gray-700">O ingresso é só o começo. Casa, festa, transfer e serviços no mesmo atendimento.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OFERTAS.map((oferta) => (
            <li key={oferta.nome} className="flex flex-col rounded-3xl bg-white p-5 shadow-sm">
              <h3 className="text-lg font-bold">{oferta.nome}</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-gray-700">{oferta.texto}</p>
              {oferta.pagina ? (
                <Link to={createPageUrl(oferta.pagina)} className={BOTAO} style={COR}>{oferta.rotulo}</Link>
              ) : (
                <a
                  href={oferta.codigo ? whatsappUrl(oferta.codigo, `Oi! Quero um orçamento de ${oferta.nome.toLowerCase()}.`) : oferta.href}
                  {...(oferta.codigo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={BOTAO}
                  style={COR}
                >
                  {oferta.codigo ? "Pedir no WhatsApp" : oferta.rotulo}
                </a>
              )}
            </li>
          ))}
        </ul>
        <a href="https://www.tocaconcierge.app/" className="mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold underline underline-offset-4">
          Atende villas e viajantes como concierge? Conheça o Toca Concierge.
        </a>
      </div>
    </section>
  );
}
