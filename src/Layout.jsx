import React, { useEffect } from "react";
import { Toaster } from "sonner";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import TrackingProvider from "@/components/tracking/TrackingProvider";
import { isNoIndexPage } from "@/lib/internalPages";
import SiteFooterInfo from "@/components/layout/SiteFooterInfo";
import TudoQueFazemos from "@/components/layout/TudoQueFazemos";
import BlocoEcossistema from "@/components/layout/BlocoEcossistema";
import { DsButton } from "@shared";
import TocaLogo from "@/components/brand/TocaLogo";
import MainNav from "@/components/layout/MainNav";

const GlobalSearchBar = React.lazy(() => import("@/components/search/GlobalSearchBar"));

export default function Layout({ children, currentPageName }) {
  useEffect(() => {
    // Canonical URL - Evita conteúdo duplicado
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    const baseUrl = 'https://tocaexperience.com.br';
    const pageUrls = {
      "Home": baseUrl,
      "EventosAnoNovo": `${baseUrl}/EventosAnoNovo`,
      "CasamentosTrancoso": `${baseUrl}/CasamentosTrancoso`,
      "AluguelEquipamentos": `${baseUrl}/AluguelEquipamentos`,
      "EventosCorporativos": `${baseUrl}/EventosCorporativos`,
      "Curadoria": `${baseUrl}/Curadoria`,
      "Discografia": `${baseUrl}/Discografia`,
      "LocacaoSom": `${baseUrl}/LocacaoSom`,
      "Cotacao": `${baseUrl}/Cotacao`,
      "Ethos": `${baseUrl}/Ethos`,
      "Concierge": `${baseUrl}/Concierge`,
      "ConciergeProposta": `${baseUrl}/ConciergeProposta`,
      "ConciergeTemplates": `${baseUrl}/concierge/templates`,
      "ConciergePropostaEditor": `${baseUrl}/concierge/editor-proposta`,
      "About": `${baseUrl}/About`,
      "Contact": `${baseUrl}/Contact`,
      "TransferTrancoso": `${baseUrl}/transfer-trancoso`
    };
    // Canonical unico sem www: rota conhecida do mapa, senao o caminho atual.
    const caminhoAtual = window.location.pathname.replace(/\/+$/, "");
    canonicalLink.href = pageUrls[currentPageName] || (caminhoAtual ? `${baseUrl}${caminhoAtual}` : `${baseUrl}/`);

    // Hreflang para SEO internacional
    let hreflangPtBr = document.querySelector('link[rel="alternate"][hreflang="pt-BR"]');
    if (!hreflangPtBr) {
      hreflangPtBr = document.createElement('link');
      hreflangPtBr.rel = 'alternate';
      hreflangPtBr.hreflang = 'pt-BR';
      document.head.appendChild(hreflangPtBr);
    }
    hreflangPtBr.href = canonicalLink.href;

    // Robots meta tag - controle de indexação
    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = isNoIndexPage(currentPageName) 
      ? 'noindex, nofollow' 
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    // Fontes: Nunito nos títulos e Inter no corpo, carregadas via CSS.

    // Resource Hints - DNS prefetch + Preconnect para CDNs críticos
    const prefetchDomains = [
      'https://qtrypzzcjebvfcihiynt.supabase.co',
      'https://fonts.gstatic.com',
      'https://www.googletagmanager.com',
      'https://connect.facebook.net',
      'https://assets.mixkit.co'
    ];

    const preconnectDomains = [
      'https://qtrypzzcjebvfcihiynt.supabase.co', // CDN de imagens
      'https://fonts.gstatic.com', // CDN de fonts
      'https://assets.mixkit.co' // CDN de vídeos
    ];

    // DNS Prefetch para todos os domínios
    prefetchDomains.forEach(domain => {
      let link = document.querySelector(`link[rel="dns-prefetch"][href="${domain}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'dns-prefetch';
        link.href = domain;
        document.head.appendChild(link);
      }
    });

    // Preconnect para CDNs críticos (mais rápido)
    preconnectDomains.forEach(domain => {
      let link = document.querySelector(`link[rel="preconnect"][href="${domain}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
      }
    });

    // SEO Meta Tags - Otimizado para conversão + Long-tail keywords
    const pageTitles = {
      "Home": "DJ para Casamento e Eventos em Trancoso | Toca Experience",
      "Agenda": "Agenda de Eventos | Toca Experience",
      "Eventos": "Eventos em Trancoso 2026/2027 | Agenda e Produção | Toca Experience",
      "CasamentosTrancoso": "DJ para Casamento em Trancoso | Música Exclusiva para Seu Grande Dia",
      "AluguelEquipamentos": "Aluguel de CDJ e Equipamentos de DJ em Trancoso | Toca Experience",
      "EventosCorporativos": "DJ para Eventos Corporativos em Trancoso | Festas Empresariais Exclusivas",
      "EventosAnoNovo": "Réveillon Trancoso 2026/2027 | Festas de Ano Novo Premium em Caraíva e Arraial",
      "LocacaoSom": "Aluguel de Som, CDJ e DJ em Trancoso | Toca Experience",
      "Curadoria": "Curadoria Musical Afro House & Organic House | Playlists e Sets Exclusivos",
      "Discografia": "Discografia | Toca Experience - Afro House e Organic House",
      "Ethos": "Ethos | Missão, Visão e Valores do Ecossistema Toca",
      "Cotacao": "Solicitar Orçamento DJ Trancoso | Cotação Personalizada para Eventos",
      "Obrigado": "Cotação Recebida | Toca Experience - Aguarde Nosso Contato",
      "Concierge": "Concierge Privativo: Experiências Exclusivas | Toca Experience",
      "ConciergeProposta": "Experiência privativa | Proposta Toca Experience",
      "ConciergeTemplates": "Templates de Proposta: Estruturas Pré-definidas | Toca Experience",
      "About": "Sobre a Toca Experience | DJs, produção e experiências em Trancoso",
      "Contact": "Contato | Toca Experience em Trancoso",
      "TransferTrancoso": "Transfer em Trancoso sob consulta | Toca Experience"
    };

    document.title = pageTitles[currentPageName] || "Toca Experience | Eventos e Experiências em Trancoso";

    // Meta Description - Otimizada com palavras-chave de cauda longa
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }

    const pageDescriptions = {
      "Home": "Experiências musicais exclusivas em Trancoso. Aluguel de som profissional (CDJ, Controladoras, Caixas de Som) para festas e casamentos.",
      "Agenda": "Confira a agenda de eventos e próximas apresentações. Afro House, Organic House e House music em festivais, clubs e eventos privados.",
      "CasamentosTrancoso": "Casamentos de luxo em Trancoso. Som profissional Pioneer, trilha personalizada e experiência inesquecível para seu grande dia.",
      "AluguelEquipamentos": "Aluguel de CDJ Pioneer, mixer, controladora, caixas de som e iluminação para festas e eventos em Trancoso. Peça pelo WhatsApp oficial.",
      "EventosCorporativos": "Eventos corporativos em Trancoso. Festas empresariais, lançamentos de produtos e confraternizações com música de alta qualidade.",
      "EventosAnoNovo": "Guia completo de festas e eventos de Réveillon 2026/2027 em Trancoso, Caraíva e Arraial d'Ajuda. Open bar diário, classificação 18 anos ou mais. Ingressos e reservas pelo WhatsApp oficial.",
      "LocacaoSom": "Aluguel de som e CDJ, DJ e banda para festa em casa, casamento e Réveillon em Trancoso, Caraíva e Arraial d’Ajuda. Orçamento no WhatsApp.",
      "Curadoria": "Curadoria musical especializada em Afro House, Organic House e House Music. Playlists exclusivas, sets ao vivo e conteúdo selecionado pela Toca Experience.",
      "Discografia": "Discografia completa da Toca Experience. Ouça lançamentos, remixes e produções originais de Afro House e Organic House. Disponível no Spotify, SoundCloud e Apple Music.",
      "Ethos": "Conheça o Ethos da Toca: missão, visão e valores de um ecossistema que une Toca Experience, Toca Concierge, Trancoso Agenda, Trancoso Eventos e Trancoso Resolve em Trancoso.",
      "Cotacao": "Solicite um orçamento personalizado para casamentos, eventos corporativos, festas privadas e Réveillon em Trancoso.",
      "Obrigado": "Sua cotação foi recebida! A equipe Toca Experience entrará em contato em breve para discutir os detalhes do seu evento exclusivo.",
      "Concierge": "Concierge privativo em Trancoso: propostas completas com concierge, chef privativo, barman, DJ e logística em destinos premium.",
      "ConciergeProposta": "Proposta exclusiva Toca Experience: concierge, chef privativo, governança, barman e DJ, logística privativa e noites VIP no Surreal Park e no Green Valley.",
      "ConciergeTemplates": "Templates de proposta com estruturas pré-definidas de serviços e roteiros para experiências privativas.",
      "Eventos": "Agenda de eventos em Trancoso 2026/2027: festas, shows, casamentos e eventos corporativos. Produção, som e iluminação pela Toca Experience, desde 2015.",
      "DestinationWedding": "Destination wedding in Trancoso, Bahia: full production, sound, lighting and on-site team for ceremonies on the beach, in villas and at the Quadrado.",
      "PoliticaPrivacidade": "Como a Toca Experience trata dados pessoais, cookies, consentimento e direitos dos titulares, em conformidade com a Lei Geral de Proteção de Dados.",
      "TermosServico": "Termos de uso dos sites, serviços, reservas e experiências da Toca Experience em Trancoso, Bahia, incluindo regras de contratação e cancelamento.",
      "About": "Conheça a Toca Experience: produção de casamentos, eventos corporativos, locação de som e concierge privativo em Trancoso, Bahia.",
      "Contact": "Fale com a Toca Experience: WhatsApp, e-mail e formulário de proposta para casamentos, eventos e locação de som em Trancoso e litoral sul da Bahia.",
      "TransferTrancoso": "Transfer para Trancoso sob consulta, com Porto Seguro como origem e Caraíva e Arraial d'Ajuda sob consulta. Sem valor tabelado: preço sob consulta pelo WhatsApp."
    };

    metaDescription.content = pageDescriptions[currentPageName] || "Toca Experience: DJs especialistas em Afro House, Organic House e House. Contrate para casamentos, festivais, eventos corporativos e festas privadas.";

    // Meta Keywords - Long-tail SEO
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = "keywords";
      document.head.appendChild(metaKeywords);
    }
    const pageKeywords = {
      "Home": "DJ para casamento Trancoso, DJ eventos premium, aluguel som profissional Trancoso, Afro House Brasil, DJ casamento praia",
      "EventosAnoNovo": "reveillon trancoso 2026, festa ano novo caraiva, eventos premium arraial ajuda, ingressos reveillon bahia, festas fim de ano trancoso",
      "CasamentosTrancoso": "DJ casamento Trancoso, musica casamento praia, DJ destination wedding, som casamento profissional, playlist casamento exclusiva",
      "AluguelEquipamentos": "aluguel Pioneer CDJ Trancoso, locação equipamento DJ, som profissional eventos, Funktion-One aluguel, iluminação festa",
      "LocacaoSom": "aluguel de som Trancoso, aluguel de CDJ Trancoso, DJ para festa Trancoso, banda para evento Trancoso, som para casamento",
      "EventosCorporativos": "DJ evento corporativo Trancoso, festa empresa exclusiva, confraternização empresarial musica, evento corporativo premium",
      "Curadoria": "curadoria musical Afro House, playlist Organic House, sets exclusivos house music, seleção musical profissional",
      "Discografia": "Toca Experience Spotify, lancamentos Afro House Brasil, producoes Organic House, artistas house music brasileiros",
      "Concierge": "concierge privativo Trancoso, concierge Toca Experience, experiencia privativa balneario camboriu, concierge premium, proposta concierge toca experience",
      "ConciergeProposta": "experiencia privativa balneario camboriu, proposta concierge privativa, surreal park, green valley",
      "ConciergeTemplates": "template proposta, modelo proposta experiencia, estrutura servicos roteiro, proposta privativa",
      "About": "sobre toca experience, quem somos, DJs Trancoso, produtora de eventos Trancoso",
      "Contact": "contato toca experience, whatsapp DJ Trancoso, orcamento DJ Trancoso, email eventos Trancoso"
    };
    metaKeywords.content = pageKeywords[currentPageName] || "DJ, Afro House, Organic House, House Music, Toca Experience, DJ para casamento, DJ para evento, DJ Trancoso, festival, sunset, pool party";

    // Open Graph Tags - Dinâmico por página
    const defaultOgImage = "https://tocaexperience.com.br/brand/og-1200x630.png";
    
    const pageOgData = {
      "Home": {
        title: "Toca Experience | DJs Premium para Casamentos e Eventos em Trancoso",
        description: "DJs profissionais. Especializados em Afro House, Organic House. Aluguel de equipamentos Pioneer. Atendemos Trancoso, Caraíva e região.",
        type: "website"
      },
      "EventosAnoNovo": {
        title: "Réveillon Trancoso 2026/2027 | Guia Completo de Festas de Ano Novo Premium",
        description: "Réveillon Ayumar no Fly Club Trancoso, open bar diário, classificação 18 anos ou mais.",
        type: "website"
      },
      "CasamentosTrancoso": {
        title: "DJ para Casamento em Trancoso | Som Pioneer e Curadoria Musical Exclusiva",
        description: "DJ especializado em casamentos. Equipamentos Pioneer de última geração, playlist personalizada, experiência inesquecível na praia.",
        type: "website"
      },
      "Discografia": {
        title: "True To Myself | Toca Experience",
        description: "🎵 Novo single 'True To Myself' já disponível! Ouça agora na sua playlist favorita.",
        type: "music.song",
        url: "https://ffm.to/truetomyself"
      }
    };

    const ogData = pageOgData[currentPageName] || {
      title: document.title,
      description: metaDescription.content,
      type: "website"
    };

    const ogTags = [
      { property: "og:title", content: ogData.title },
      { property: "og:description", content: ogData.description },
      { property: "og:image", content: defaultOgImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:type", content: ogData.type },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:url", content: ogData.url || canonicalLink.href },
      { property: "og:site_name", content: "Toca Experience" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogData.title },
      { name: "twitter:description", content: ogData.description },
      { name: "twitter:image", content: defaultOgImage },
      { name: "twitter:site", content: "@tocaexperience" },
      { name: "twitter:creator", content: "@tocaexperience" }
    ];

    ogTags.forEach(tag => {
      const attr = tag.property ? 'property' : 'name';
      const value = tag.property || tag.name;
      let metaTag = document.querySelector(`meta[${attr}="${value}"]`);
      if (!metaTag) {
        metaTag = document.createElement('meta');
        metaTag.setAttribute(attr, value);
        document.head.appendChild(metaTag);
      }
      metaTag.content = tag.content;
    });

    // Schema.org JSON-LD - Múltiplos schemas para melhor SEO

    // LocalBusiness: somente o bloco estatico do index.html (@graph), sem duplicar via JS.

    // Service Schema
    let serviceSchema = document.querySelector('script[data-schema="service"]');
    if (!serviceSchema) {
      serviceSchema = document.createElement('script');
      serviceSchema.type = "application/ld+json";
      serviceSchema.setAttribute('data-schema', 'service');
      document.head.appendChild(serviceSchema);
    }
    serviceSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "DJ Services & Equipment Rental",
      "provider": {
        "@type": "Organization",
        "name": "Toca Experience"
      },
      "areaServed": {
        "@type": "City",
        "name": "Trancoso"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "DJ e Aluguel de Equipamentos",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "DJ para Casamento"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Aluguel de Equipamentos DJ Pioneer"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "DJ para Eventos Corporativos"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Concierge Privativo"
            }
          }
        ]
      }
    });

    // MusicGroup Schema
    let musicGroupSchema = document.querySelector('script[data-schema="musicgroup"]');
    if (!musicGroupSchema) {
      musicGroupSchema = document.createElement('script');
      musicGroupSchema.type = "application/ld+json";
      musicGroupSchema.setAttribute('data-schema', 'musicgroup');
      document.head.appendChild(musicGroupSchema);
    }
    musicGroupSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "MusicGroup",
      "name": "Toca Experience",
      "description": "Produção de eventos e experiências musicais em Trancoso, especialista em Afro House, Organic House e House Music.",
      "genre": ["Afro House", "Organic House", "House Music", "Electronic Dance Music"],
      "foundingDate": "2015",
      "foundingLocation": {
        "@type": "Place",
        "name": "Trancoso, Bahia, Brasil"
      },
      "sameAs": [
        "https://www.instagram.com/tocaexperience"
      ]
    });

    // Breadcrumb Schema
    const breadcrumbPaths = {
      "EventosAnoNovo": ["Home", "Eventos de Ano Novo"],
      "CasamentosTrancoso": ["Home", "Serviços", "Casamentos"],
      "AluguelEquipamentos": ["Home", "Serviços", "Aluguel de Equipamentos"],
      "LocacaoSom": ["Home", "Serviços", "Locação de Som"],
      "EventosCorporativos": ["Home", "Serviços", "Eventos Corporativos"],
      "Curadoria": ["Home", "Curadoria Musical"],
      "Discografia": ["Home", "Discografia"],
      "Cotacao": ["Home", "Solicitar Cotação"],
      "Concierge": ["Home", "Concierge"],
      "ConciergeProposta": ["Home", "Concierge", "Proposta"]
    };

    if (breadcrumbPaths[currentPageName]) {
      let breadcrumbSchema = document.querySelector('script[data-schema="breadcrumb"]');
      if (!breadcrumbSchema) {
        breadcrumbSchema = document.createElement('script');
        breadcrumbSchema.type = "application/ld+json";
        breadcrumbSchema.setAttribute('data-schema', 'breadcrumb');
        document.head.appendChild(breadcrumbSchema);
      }
      
      const itemListElement = breadcrumbPaths[currentPageName].map((name, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": name,
        "item": index === 0 ? baseUrl : `${baseUrl}/${currentPageName}`
      }));

      breadcrumbSchema.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": itemListElement
      });
    }

    // FAQ Schema para páginas de serviço
    if (currentPageName === "CasamentosTrancoso" || currentPageName === "LocacaoSom") {
      let faqSchema = document.querySelector('script[data-schema="faq"]');
      if (!faqSchema) {
        faqSchema = document.createElement('script');
        faqSchema.type = "application/ld+json";
        faqSchema.setAttribute('data-schema', 'faq');
        document.head.appendChild(faqSchema);
      }
      
      const faqData = {
        "CasamentosTrancoso": [
          {
            question: "Quanto custa um DJ para casamento em Trancoso?",
            answer: "O valor é sob consulta e depende da duração, equipamentos e personalização. Entre em contato para orçamento personalizado."
          },
          {
            question: "Vocês fornecem equipamento de som?",
            answer: "Sim! Trabalhamos com equipamentos Pioneer de última geração (CDJ-3000, DJM-V10) e sistemas de som Funktion-One."
          },
          {
            question: "Qual o estilo musical?",
            answer: "Especializados em Afro House, Organic House e House Music. Também criamos playlists personalizadas incluindo MPB, Bossa Nova e outros estilos conforme preferência do casal."
          }
        ],
        "LocacaoSom": [
          {
            question: "Quais equipamentos estão disponíveis para aluguel?",
            answer: "Pioneer CDJ-3000, DJM-V10, controladoras DDJ, caixas de som Funktion-One, iluminação LED profissional e microfones sem fio."
          },
          {
            question: "A instalação está incluída?",
            answer: "Sim! Instalação, configuração e suporte técnico durante o evento estão inclusos no aluguel."
          },
          {
            question: "Vocês atendem eventos residenciais?",
            answer: "Sim! Atendemos casamentos, festas privadas, eventos corporativos e residenciais em Trancoso e região."
          }
        ]
      };

      if (faqData[currentPageName]) {
        faqSchema.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqData[currentPageName].map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.answer
            }
          }))
        });
      }
    }

  }, [currentPageName]);

  return (
    <TrackingProvider>
      <div className="min-h-screen">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[10000] focus:px-4 focus:py-3 focus:text-sm focus:font-bold"
          style={{ backgroundColor: "var(--ds-color-action)", color: "var(--ds-color-on-action)", borderRadius: "var(--ds-radius-sm)" }}
        >
          Pular para o conteúdo
        </a>

        {/* Barra de Navegação Global - Aparece em todas as páginas */}
        <div 
          id="categories-bar"
          className="sticky top-0 z-50 border-b border-white/10"
          style={{ backgroundColor: "#241D16" }}
        >
          <div className="container mx-auto px-4">
            <div className="flex min-h-[64px] items-center justify-between gap-3 py-2.5">
              <Link
                to={createPageUrl("Home")}
                className="flex shrink-0 items-center"
                aria-label="TOCA EXPERIENCE, página inicial"
              >
                <TocaLogo variant="negativo" priority className="w-[180px] xl:w-[200px]" />
              </Link>

              <div className="ml-auto flex shrink-0 items-center gap-1">
                <MainNav />
                <DsButton
                  href={createPageUrl("Cotacao")}
                  className="ml-2 hidden whitespace-nowrap !min-h-[40px] !px-4 !py-2 !text-sm lg:inline-flex"
                >
                  Solicitar proposta
                </DsButton>
              </div>
            </div>
          </div>
        </div>
        
        <Toaster position="top-center" richColors />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {children}
        </main>

        {!isNoIndexPage(currentPageName) && (currentPageName === "Home" ? <BlocoEcossistema /> : <TudoQueFazemos />)}

        {/* Global Footer */}
        <footer className="overflow-visible py-8 border-t border-gray-200/60" style={{ backgroundColor: "#FAF6EE" }}>
          <div className="container mx-auto overflow-visible px-6 text-center">
            <div className="mb-5 flex justify-center overflow-visible px-2">
              <TocaLogo variant="positivo" className="h-auto w-[200px] max-w-full object-contain sm:w-[220px]" />
            </div>
            <div className="mb-5 flex justify-center overflow-visible px-2">
              <img
                src="/brand/selo-parte-do-ecossistema.svg"
                alt="Parte do ecossistema Toca Experience"
                width={900}
                height={220}
                className="block h-auto w-[220px] max-w-full object-contain"
                style={{ aspectRatio: "900 / 220", objectFit: "contain" }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <SiteFooterInfo />
          </div>
        </footer>
        </div>
    </TrackingProvider>
  );
}