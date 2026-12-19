#!/usr/bin/env node
/**
 * prerender-head.js — injeta <title>, description, canonical, og e robots
 * por rota no dist, para o crawler receber o head correto sem executar JS.
 * Rodar depois do `vite build`.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '..', 'dist');
const BASE = 'https://tocaexperience.com.br';
const ROUTES = [
  { path: "/Eventos", title: "Eventos em Trancoso 2026/2027 | Agenda e Produção | Toca Experience", description: "Agenda de eventos em Trancoso 2026/2027: festas, shows, casamentos e eventos corporativos. Produção, som e iluminação pela Toca Experience, desde 2015." },
  { path: "/EventosAnoNovo", title: "Réveillon em Trancoso 2026/2027 | Festas e Programação | Toca Experience", description: "Réveillon Trancoso 2026/2027: programação das festas da virada, line-up e experiências com casa, equipe e transfer. Produção Toca Experience." },
  { path: "/CampanhaReveillon", title: "Campanha Réveillon Trancoso 2026/2027 | Toca Experience", description: "Campanha do Réveillon Trancoso 2026/2027: ingressos avulsos ou experiência completa com hospedagem, equipe e transfer. Orçamento sob consulta." },
  { path: "/LocacaoSom", title: "Locação de Som e Iluminação em Trancoso | Toca Experience", description: "Locação de som, iluminação e estrutura para eventos em Trancoso, Porto Seguro e Caraíva. Equipe técnica própria, projeto e operação no local." },
  { path: "/AluguelEquipamentos", title: "Aluguel de Equipamentos para Eventos em Trancoso | Toca Experience", description: "Aluguel de equipamentos de som, luz, palco e energia para eventos em Trancoso. Entrega, montagem e operação com equipe local." },
  { path: "/CasamentosTrancoso", title: "Casamento em Trancoso | Produção Completa | Toca Experience", description: "Casamento em Trancoso do início ao fim: projeto, som, iluminação, equipe e coordenação no Quadrado, nas praias e em villas. Fale com a Toca Experience." },
  { path: "/DestinationWedding", title: "Destination Wedding in Trancoso, Brazil | Toca Experience", description: "Destination wedding in Trancoso, Bahia: full production, sound, lighting and on-site team for ceremonies on the beach, in villas and at the Quadrado." },
  { path: "/EventosCorporativos", title: "Eventos Corporativos em Trancoso | Toca Experience", description: "Eventos corporativos em Trancoso: convenções, lançamentos e confraternizações com produção, som, iluminação e equipe técnica própria." },
  { path: "/Discografia", title: "Discografia e Lançamentos Musicais | Toca Experience", description: "Discografia da Toca Experience: lançamentos, artistas e projetos musicais gravados e produzidos em Trancoso, Bahia, com curadoria de música para eventos." },
  { path: "/Curadoria", title: "Curadoria de Experiências em Trancoso | Toca Experience", description: "Curadoria de experiências em Trancoso: festas, música, praias, restaurantes e roteiros selecionados pela equipe da Toca Experience." },
  { path: "/Ethos", title: "Ethos e Valores do Ecossistema | Toca Experience", description: "O jeito Toca Experience de produzir: respeito ao território de Trancoso, equipe local, música ao vivo e hospitalidade de alto padrão." },
  { path: "/Cotacao", title: "Cotação de Evento em Trancoso | Toca Experience", description: "Peça cotação de evento em Trancoso: informe data, número de convidados, local e formato desejado e receba proposta completa da Toca Experience." },
  { path: "/About", title: "Sobre a Toca Experience | Desde 2015 em Trancoso", description: "A Toca Experience nasceu em 2015 em Trancoso, na música e sonorização, e hoje reúne Toca Experience, Trancoso Agenda, Trancoso Eventos e Trancoso Resolve." },
  { path: "/Contact", title: "Contato | Toca Experience Trancoso", description: "Fale com a Toca Experience em Trancoso: eventos, casamentos, locação de som e experiências. Atendimento em português, espanhol e inglês." },
  { path: "/experiencias/balneario-camboriu-2026", title: "Balneário Camboriú 2026 | Experiência Toca", description: "Experiência Toca em Balneário Camboriú 2026: programação, estrutura e como participar do evento com a equipe Toca Experience." },
  { path: "/transfer-trancoso", title: "Transfer em Trancoso sob consulta | Toca Experience", description: "Transfer para Trancoso sob consulta, com Porto Seguro como origem e Caraíva e Arraial d'Ajuda sob consulta. Sem valor tabelado: preço sob consulta pelo WhatsApp." },
  { path: "/PoliticaPrivacidade", title: "Política de Privacidade | Toca Experience", description: "Como a Toca Experience trata dados pessoais, cookies, consentimento e direitos dos titulares, em conformidade com a Lei Geral de Proteção de Dados." },
  { path: "/TermosServico", title: "Termos de Serviço | Toca Experience", description: "Termos de uso dos sites, serviços, reservas e experiências da Toca Experience em Trancoso, Bahia, incluindo regras de contratação e cancelamento." }
];
const NOINDEX = ["/BlogPost", "/EventCardShowcase", "/ResultadosBusca", "/Obrigado", "/ConciergeProposta"];

const src = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function codigoSeo(routePath) {
  const slug = routePath.replace(/^\//, '').replace(/[^a-zA-Z0-9]+/g, '-').toUpperCase();
  return `SEO-TE-${slug}`;
}

function corpoEstatico(route) {
  const h1 = route.title.split('|')[0].trim();
  const texto = encodeURIComponent(`[${codigoSeo(route.path)}] Quero um orçamento`);
  return `<a href="#conteudo">Pular para o conteúdo</a><main id="conteudo"><h1>${h1}</h1><p>${route.description}</p><p>A Toca Experience produz eventos, música e experiências em Trancoso, no sul da Bahia, reunindo casas, equipe, som, iluminação, DJ, transfer e pacotes sob consulta para Réveillon, casamentos, eventos corporativos e celebrações privadas, sempre com atendimento em português, espanhol e inglês e operação local do início ao fim.</p><nav aria-label="Navegação principal"><a href="/Eventos">Eventos em Trancoso</a> <a href="/CasamentosTrancoso">Casamentos</a> <a href="/LocacaoSom">Som e iluminação</a> <a href="/Cotacao">Cotação</a> <a href="/About">Sobre a Toca Experience</a> <a href="/Contact">Contato</a></nav><p><a href="https://wa.me/5573998283579?text=${texto}">Falar no WhatsApp</a></p><footer><a href="/PoliticaPrivacidade">Política de Privacidade</a> <a href="/TermosServico">Termos de Serviço</a></footer></main>`;
}

function build(route) {
  const url = BASE + (route.path === '/' ? '/' : route.path);
  let out = src
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${route.description}" />`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${route.title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${route.description}" />`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${route.title}" />`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${route.description}" />`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${corpoEstatico(route)}</div>`);
  if (route.noindex) {
    out = out.replace('</head>', '    <meta name="robots" content="noindex, follow" />\n  </head>');
  }
  return out;
}

const all = ROUTES.concat(NOINDEX.map(p => ({ path: p, title: '', description: '', noindex: true })))
  .filter(r => r.title);
let n = 0;
for (const r of ROUTES) {
  const dir = path.join(DIST, r.path.replace(/^\//, ''));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), build(r));
  n++;
}

// Rotas reais do app sem head proprio: recebem o shell (noindex) para que o
// Firebase sirva 200 nelas e 404 de verdade em qualquer outra URL.
const SHELL_ROUTES = ["/Home", "/BlogPost", "/Obrigado", "/ResultadosBusca", "/reveillon-trancoso-2027", "/AnoNovoTrancoso", "/ano-novo"];
const noindexShell = src.replace('</head>', '    <meta name="robots" content="noindex, follow" />\n  </head>');
for (const p of SHELL_ROUTES) {
  const dir = path.join(DIST, p.replace(/^\//, ''));
  if (fs.existsSync(path.join(dir, 'index.html'))) continue;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), noindexShell);
}
// 404.html: o Firebase serve com status 404 quando nenhuma rota casa (o React mostra PageNotFound).
fs.writeFileSync(path.join(DIST, '404.html'), noindexShell);
console.log(`prerender-head: ${n} rotas geradas + shells + 404.html`);
