import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { whatsappUrl } from "@/lib/whatsapp";

export default function Eventos() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 via-gray-100 to-gray-300 text-gray-800">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 py-8">
        <div className="container mx-auto px-6">
          <Link to={createPageUrl("Home")}>
            <Button variant="ghost" className="text-white/70 hover:text-white mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" /> Voltar
            </Button>
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm mb-4">
              <Calendar className="w-4 h-4" />
              Eventos Exclusivos
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Eventos
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Casamentos, celebrações e experiências inesquecíveis
            </p>
          </motion.div>
        </div>
      </div>
      <main className="container mx-auto max-w-5xl px-6 py-12">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            { titulo: "Réveillon em Trancoso", texto: "Programação de Ano Novo, festas e experiências da virada.", pagina: "EventosAnoNovo", rotulo: "Ver Réveillon" },
            { titulo: "Casamentos", texto: "DJ, som, iluminação e produção para casamentos em Trancoso e região.", pagina: "CasamentosTrancoso", rotulo: "Ver casamentos" },
            { titulo: "Eventos corporativos", texto: "Produção completa para empresas, lançamentos e celebrações.", pagina: "EventosCorporativos", rotulo: "Ver corporativo" },
            { titulo: "Locação de som", texto: "Equipamentos, montagem e operação com equipe local.", pagina: "LocacaoSom", rotulo: "Ver locação" },
          ].map((item) => (
            <article key={item.pagina} className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">{item.titulo}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-gray-700">{item.texto}</p>
              <Link
                to={createPageUrl(item.pagina)}
                className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-sm font-bold"
                style={{ backgroundColor: "#E8571A", color: "#241D16" }}
              >
                {item.rotulo}
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-3xl bg-gray-900 p-7 text-center">
          <h2 className="text-xl font-bold text-white">Quer montar seu evento?</h2>
          <p className="mx-auto mt-2 max-w-xl text-[15px] leading-relaxed text-gray-300">
            Conte a data, o local e o tipo do evento. A equipe responde pelo WhatsApp oficial.
          </p>
          <a
            href={whatsappUrl('TE-EVENTOS', 'Oi! Quero falar sobre um evento com a Toca Experience.')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-sm font-bold"
            style={{ backgroundColor: "#E8571A", color: "#241D16" }}
          >
            Falar no WhatsApp
          </a>
        </div>
      </main>
    </div>
  );
}