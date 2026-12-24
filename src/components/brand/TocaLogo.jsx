import React from "react";

/**
 * Marca Toca Experience (kit oficial em /public/brand).
 * Regras:
 * - horizontal secundária preserva SEMPRE ícone + nome juntos, sem slogan, fundo transparente e proporção do arquivo oficial do kit de 16/12/2026;
 * - ícone sozinho existe apenas para favicon / app icon;
 * - fundo claro: positivo; fundo escuro: negativo; foto escura: mono branco;
 * - a largura vem de `width` (px) ou de classes utilitárias; a altura é sempre automática.
 * Não há conversão automática para ícone nem redução de largura mínima.
 */
const HORIZONTAL = {
  positivo: { src: "/brand/logo-horizontal-transparente-claro.svg", w: 1340, h: 532 },
  // kit oficial: lockup escuro com fundo espresso #241D16, igual ao da barra de navegação
  negativo: { src: "/brand/logo-horizontal-negativo.png", w: 1600, h: 700 },
  mono: { src: "/brand/logo-horizontal-mono-branco.png", w: 1369, h: 562 },
};

const ICONE = {
  positivo: "/brand/icone-positivo.png",
  negativo: "/brand/icone-negativo.png",
  mono: "/brand/icone-negativo.png",
};

const PROPORCAO_ICONE = "1 / 1";

export default function TocaLogo({
  variant = "negativo",
  layout = "horizontal",
  width,
  iconSize = 32,
  className = "",
  priority = false,
}) {
  const carregamento = priority ? "eager" : "lazy";

  // Ícone sozinho: reservado a favicon / app icon.
  if (layout === "icone") {
    return (
      <img
        src={ICONE[variant]}
        alt="Toca Experience"
        width={iconSize}
        height={iconSize}
        className={"block object-contain " + className}
        style={{
          width: iconSize,
          height: "auto",
          aspectRatio: PROPORCAO_ICONE,
          objectFit: "contain",
          flexShrink: 0,
        }}
        loading={carregamento}
        decoding="async"
      />
    );
  }

  const larguraAtributo = width || 220;
  const arte = HORIZONTAL[variant] || HORIZONTAL.negativo;
  return (
    <img
      src={arte.src}
      alt="Toca Experience"
      width={larguraAtributo}
      height={Math.round((larguraAtributo * arte.h) / arte.w)}
      className={"block max-w-full object-contain " + className}
      style={{
        ...(width ? { width } : null),
        height: "auto",
        maxWidth: "100%",
        maxHeight: "none",
        overflow: "visible",
        aspectRatio: arte.w + " / " + arte.h,
        objectFit: "contain",
        flexShrink: 0,
      }}
      loading={carregamento}
      decoding="async"
    />
  );
}