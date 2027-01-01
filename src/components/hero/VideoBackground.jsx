import React from "react";

export default function VideoBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden"
      style={{ backgroundColor: "var(--ds-color-obsidiana)" }}>
      <img
        src="/media/959573c6d_IMG_1921.webp"
        alt="Experiência exclusiva em Trancoso"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        style={{ objectPosition: 'center 40%' }}
        loading="eager"
        fetchPriority="high"
        width="1920"
        height="1080"
      />

      {/* Overlay gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-200/80 via-gray-100/70 to-gray-200/90" />
      
      {/* Efeito de brilho animado */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-orange-300/30 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-pink-300/30 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}