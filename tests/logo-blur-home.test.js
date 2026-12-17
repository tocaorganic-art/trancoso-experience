import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("..", import.meta.url));
const ler = (p) => readFileSync(join(raiz, p), "utf8");

test("logo do kit oficial, proporcao natural, sem corte e sem caixa de fundo no claro", () => {
  const logo = ler("src/components/brand/TocaLogo.jsx");
  assert.match(logo, /logo-horizontal-negativo\.png", w: 1600, h: 700/);
  assert.match(logo, /logo-horizontal-transparente-claro\.svg", w: 1340, h: 532/);
  assert.match(logo, /objectFit: "contain"/);
  const svg = ler("public/brand/logo-horizontal-transparente-claro.svg");
  assert.match(svg, /viewBox="92 84 1340 532"/);
  assert.doesNotMatch(svg, /<rect width="1600" height="700"/);
});

test("home sem overlay borrado bloqueante", () => {
  const popup = ler("src/components/layout/NewsletterPopup.jsx");
  assert.doesNotMatch(popup, /backdrop-blur|fixed inset-0/);
  assert.match(popup, /aria-label="Fechar cadastro de novidades"/);
  assert.doesNotMatch(ler("src/Layout.jsx"), /backdrop-blur-\[18px\]/);
});

test("spotify e acento corrigidos", () => {
  assert.match(ler("src/components/music/SpotifyArtistPlayer.jsx"), /height="352"/);
  assert.match(ler("src/components/presave/PreSaveBanner.jsx"), /já está no ar/);
});
