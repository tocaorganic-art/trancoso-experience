import React from "react";

// Cabeçalho comum das páginas institucionais (Sobre, Contato).
export default function InstitucionalHeader({ rotulo, titulo, subtitulo }) {
  return (
    <header className="bg-toca-obsidiana py-14 sm:py-20">
      <div className="container mx-auto max-w-3xl px-6">
        <p className="text-xs font-bold tracking-[0.2em] text-toca-areia/70">{rotulo}</p>
        <h1 className="mt-3 font-brand text-3xl font-black leading-tight text-toca-areia sm:text-4xl">
          {titulo}
        </h1>
        {subtitulo && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-toca-areia/80">{subtitulo}</p>
        )}
      </div>
    </header>
  );
}