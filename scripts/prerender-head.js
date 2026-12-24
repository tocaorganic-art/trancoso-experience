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
  { path: "/LocacaoSom", title: "Aluguel de Som, CDJ e DJ em Trancoso | Toca Experience", description: "Aluguel de som e CDJ, DJ e banda para festa em casa, casamento e Réveillon em Trancoso, Caraíva e Arraial d’Ajuda. Orçamento no WhatsApp." },
  { path: "/AluguelEquipamentos", title: "Aluguel de CDJ e Equipamentos de DJ em Trancoso | Toca Experience", description: "Aluguel de CDJ Pioneer, mixer, controladora, caixas de som e iluminação para festas e eventos em Trancoso. Peça pelo WhatsApp oficial." },
  { path: "/CasamentosTrancoso", title: "Casamento em Trancoso | Produção Completa | Toca Experience", description: "Casamento em Trancoso do início ao fim: projeto, som, iluminação, equipe e coordenação no Quadrado, nas praias e em villas. Fale com a Toca Experience." },
  { path: "/DestinationWedding", title: "Destination Wedding in Trancoso, Brazil | Toca Experience", description: "Destination wedding in Trancoso, Bahia: full production, sound, lighting and on-site team for ceremonies on the beach, in villas and at the Quadrado." },
  { path: "/EventosCorporativos", title: "Eventos Corporativos em Trancoso | Toca Experience", description: "Eventos corporativos em Trancoso: convenções, lançamentos e confraternizações com produção, som, iluminação e equipe técnica própria." },
  { path: "/Discografia", title: "Discografia e Lançamentos Musicais | Toca Experience", description: "Discografia da Toca Experience: lançamentos, artistas e projetos musicais gravados e produzidos em Trancoso, Bahia, com curadoria de música para eventos." },
  { path: "/Curadoria", title: "Curadoria de Experiências em Trancoso | Toca Experience", description: "Curadoria de experiências em Trancoso: festas, música, praias, restaurantes e roteiros selecionados pela equipe da Toca Experience." },
  { path: "/Ethos", title: "Ethos e Valores do Ecossistema | Toca Experience", description: "O jeito Toca Experience de produzir: respeito ao território de Trancoso, equipe local, música ao vivo e hospitalidade de alto padrão." },
  { path: "/Cotacao", title: "Cotação de Evento em Trancoso | Toca Experience", description: "Peça cotação de evento em Trancoso: informe data, número de convidados, local e formato desejado e receba proposta completa da Toca Experience." },
  { path: "/About", title: "Sobre a Toca Experience | Desde 2015 em Trancoso", description: "A Toca Experience nasceu em 2015 em Trancoso, na música e sonorização, e hoje reúne Toca Experience, Trancoso Agenda, Trancoso Eventos e Trancoso Resolve." },
  { path: "/Contact", title: "Contato | Toca Experience Trancoso", description: "Fale com a Toca Experience em Trancoso: eventos, casamentos, locação de som e experiências. Atendimento em português, espanhol e inglês." },
  { path: "/experiencias/balneario-camboriu-2026", title: "Balneário Camboriú 2026 | Experiência Toca", description: "Experiência Toca em Balneário Camboriú 2026: programação, estrutura e como participar do evento com a equipe Toca Experience.", robots: "noindex, nofollow" },
  { path: "/transfer-trancoso", title: "Transfer em Trancoso sob consulta | Toca Experience", description: "Transfer para Trancoso sob consulta, com Porto Seguro como origem e Caraíva e Arraial d'Ajuda sob consulta. Sem valor tabelado: preço sob consulta pelo WhatsApp." },
  { path: "/PoliticaPrivacidade", title: "Política de Privacidade | Toca Experience", description: "Como a Toca Experience trata dados pessoais, cookies, consentimento e direitos dos titulares, em conformidade com a Lei Geral de Proteção de Dados." },
  { path: "/TermosServico", title: "Termos de Serviço | Toca Experience", description: "Termos de uso dos sites, serviços, reservas e experiências da Toca Experience em Trancoso, Bahia, incluindo regras de contratação e cancelamento." }
];
// Schema Service por rota de serviço (só fatos já publicados na descrição; sem preço, cliente ou avaliação).
const SERVICOS = {
  "/LocacaoSom": "Locação de som e iluminação para eventos",
  "/AluguelEquipamentos": "Aluguel de equipamentos para eventos",
  "/CasamentosTrancoso": "Produção de casamento em Trancoso",
  "/DestinationWedding": "Destination wedding production in Trancoso",
  "/EventosCorporativos": "Produção de eventos corporativos",
  "/transfer-trancoso": "Transfer em Trancoso sob consulta"
};

const CATALOGO = {
  "/LocacaoSom": ["Aluguel de som", "Aluguel de CDJ", "DJ para festas e eventos", "Banda para eventos", "Iluminação para festas"],
  "/AluguelEquipamentos": ["Aluguel de CDJ Pioneer", "Aluguel de mixer e controladora", "Aluguel de caixas de som", "Iluminação para festas"]
};

function jsonLd(route, url) {
  const h1 = route.title.split('|')[0].trim();
  const graph = [{
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Toca Experience", "item": BASE + "/" },
      { "@type": "ListItem", "position": 2, "name": h1, "item": url }
    ]
  }];
  if (SERVICOS[route.path]) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      "name": h1,
      "serviceType": SERVICOS[route.path],
      "description": route.description,
      "url": url,
      "provider": { "@id": `${BASE}/#localbusiness` },
      "areaServed": { "@type": "Place", "name": "Trancoso, Porto Seguro, Bahia" },
      // Catálogo sem preço: só os serviços que a Toca oferece sob consulta
      ...(CATALOGO[route.path] ? { "hasOfferCatalog": { "@type": "OfferCatalog", "name": h1, "itemListElement": CATALOGO[route.path].map(nome => ({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": nome } })) } } : {})
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

const NOINDEX = ["/BlogPost", "/EventCardShowcase", "/ResultadosBusca", "/Obrigado", "/ConciergeProposta"];

const src = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

function codigoSeo(routePath) {
  const slug = routePath.replace(/^\//, '').replace(/[^a-zA-Z0-9]+/g, '-').toUpperCase();
  return `SEO-TE-${slug}`;
}

function corpoEstatico(route) {
  const h1 = route.title.split('|')[0].trim();
  const texto = encodeURIComponent(`[${codigoSeo(route.path)}] Quero um orçamento`);
  return `<a href="#conteudo">Pular para o conteúdo</a><main id="conteudo"><h1>${h1}</h1><p>${route.description}</p><p>A Toca Experience produz eventos, música e experiências em Trancoso, no sul da Bahia, reunindo casas, equipe, som, iluminação, DJ, transfer e pacotes sob consulta para Réveillon, casamentos, eventos corporativos e celebrações privadas, sempre com atendimento em português, espanhol e inglês e operação local do início ao fim.</p><nav aria-label="Navegação principal"><a href="/Eventos">Eventos em Trancoso</a> <a href="/EventosAnoNovo">Réveillon</a> <a href="/CasamentosTrancoso">Casamento em Trancoso</a> <a href="/DestinationWedding">Destination wedding</a> <a href="/EventosCorporativos">Eventos corporativos</a> <a href="/LocacaoSom">Locação de som</a> <a href="/AluguelEquipamentos">Aluguel de equipamentos</a> <a href="/transfer-trancoso">Transfer</a> <a href="/Cotacao">Cotação</a> <a href="/About">Sobre a Toca Experience</a> <a href="/Contact">Contato</a></nav><p><a href="https://wa.me/5573998283579?text=${texto}">Falar no WhatsApp</a></p><footer><a href="/PoliticaPrivacidade">Política de Privacidade</a> <a href="/TermosServico">Termos de Serviço</a></footer></main>`;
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
  if (!route.noindex && !route.robots) {
    out = out.replace('</head>', `    <script type="application/ld+json">${jsonLd(route, url)}</script>\n  </head>`);
  }
  // Rota privada (fora do menu e do sitemap): o crawler já recebe o noindex no HTML estático.
  const robots = route.robots || (route.noindex ? 'noindex, follow' : '');
  if (robots) {
    out = out.replace('</head>', `    <meta name="robots" content="${robots}" />\n  </head>`);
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
