import React from 'react';
import Home from './pages/Home';
import __Layout from './Layout.jsx';

// Divisão de código por rota: cada página (exceto a Home, que é a primeira tela) vira um chunk
// carregado sob demanda. Os loaders ficam em PAGE_LOADERS para também servirem ao prefetch.
const PAGE_LOADERS = {
    Curadoria: () => import('./pages/Curadoria'),
    BlogPost: () => import('./pages/BlogPost'),
    Discografia: () => import('./pages/Discografia'),
    EventosAnoNovo: () => import('./pages/EventosAnoNovo'),
    LocacaoSom: () => import('./pages/LocacaoSom'),
    Ethos: () => import('./pages/Ethos'),
    Eventos: () => import('./pages/Eventos'),
    Cotacao: () => import('./pages/Cotacao'),
    PoliticaPrivacidade: () => import('./pages/PoliticaPrivacidade'),
    TermosServico: () => import('./pages/TermosServico'),
    CasamentosTrancoso: () => import('./pages/CasamentosTrancoso'),
    AluguelEquipamentos: () => import('./pages/AluguelEquipamentos'),
    EventosCorporativos: () => import('./pages/EventosCorporativos'),
    DestinationWedding: () => import('./pages/DestinationWedding'),
    Obrigado: () => import('./pages/Obrigado'),
    ResultadosBusca: () => import('./pages/ResultadosBusca'),
};

// Pré-carrega, em tempo ocioso, as rotas de conversão mais prováveis a partir da Home.
export const prefetchPages = (pageNames) => {
    pageNames.forEach((name) => {
        const load = PAGE_LOADERS[name];
        if (load) load().catch(() => {});
    });
};

export const PAGES = {
    "Home": Home,
    "Curadoria": React.lazy(PAGE_LOADERS.Curadoria),
    "BlogPost": React.lazy(PAGE_LOADERS.BlogPost),
    "Discografia": React.lazy(PAGE_LOADERS.Discografia),
    "EventosAnoNovo": React.lazy(PAGE_LOADERS.EventosAnoNovo),
    "LocacaoSom": React.lazy(PAGE_LOADERS.LocacaoSom),
    "Ethos": React.lazy(PAGE_LOADERS.Ethos),
    "Eventos": React.lazy(PAGE_LOADERS.Eventos),
    "Cotacao": React.lazy(PAGE_LOADERS.Cotacao),
    "PoliticaPrivacidade": React.lazy(PAGE_LOADERS.PoliticaPrivacidade),
    "TermosServico": React.lazy(PAGE_LOADERS.TermosServico),
    "CasamentosTrancoso": React.lazy(PAGE_LOADERS.CasamentosTrancoso),
    "AluguelEquipamentos": React.lazy(PAGE_LOADERS.AluguelEquipamentos),
    "EventosCorporativos": React.lazy(PAGE_LOADERS.EventosCorporativos),
    "DestinationWedding": React.lazy(PAGE_LOADERS.DestinationWedding),
    "Obrigado": React.lazy(PAGE_LOADERS.Obrigado),
    "ResultadosBusca": React.lazy(PAGE_LOADERS.ResultadosBusca),
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};
