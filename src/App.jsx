import React, { useEffect } from 'react'
import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig, prefetchPages } from './pages.config'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider } from '@/lib/AuthContext';
import ReveillonLanding, { REVEILLON_PATH } from '@/components/reveillon/ReveillonLanding';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

// Páginas novas (fora do loop legado de pagesConfig).
// Páginas institucionais (públicas).
const Sobre = React.lazy(() => import('./pages/Sobre'));
const Contato = React.lazy(() => import('./pages/Contato'));
const TransferTrancoso = React.lazy(() => import('./pages/TransferTrancoso'));
// Programa Oficial Balneário Camboriú 2026 (rota privada, tela cheia, sem Layout).
const ProgramaOficialBC2026 = React.lazy(() => import('./pages/ProgramaOficialBC2026'));

// Fallback leve enquanto o chunk da rota carrega (acessível: anuncia o carregamento).
const PageFallback = () => (
  <div role="status" aria-live="polite" className="flex min-h-[60vh] items-center justify-center">
    <span className="sr-only">Carregando…</span>
    <div aria-hidden="true" className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-800" />
  </div>
);

// Rotas de conversão pré-carregadas em tempo ocioso (não roda com economia de dados ou 2G/3G).
const PREFETCH_ROUTES = ['Cotacao', 'CasamentosTrancoso', 'EventosCorporativos', 'LocacaoSom', 'Eventos'];
const usePrefetchCriticalRoutes = () => {
  useEffect(() => {
    const conn = navigator.connection;
    if (conn && (conn.saveData || /(^|-)2g$|3g/.test(conn.effectiveType || ''))) return undefined;
    const run = () => prefetchPages(PREFETCH_ROUTES);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(run, 2500);
    return () => window.clearTimeout(id);
  }, []);
};

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  usePrefetchCriticalRoutes();
  // Render the main app
  return (
    <>
    <ReveillonLanding
      siteName="Toca Experience"
      utmSource="tocaexperience"
      theme={{ bar: "#241D16", text: "#F2DEC4", buttonBg: "#F2DEC4", buttonText: "#241D16" }}
    />
    <Routes>
      <Route path={REVEILLON_PATH} element={<div />} />
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <React.Suspense fallback={<PageFallback />}>
            <MainPage />
          </React.Suspense>
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <React.Suspense fallback={<PageFallback />}>
                <Page />
              </React.Suspense>
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/experiencias/balneario-camboriu-2026" element={
        <React.Suspense fallback={<PageFallback />}>
          <ProgramaOficialBC2026 />
        </React.Suspense>
      } />
      <Route path="/About" element={
        <LayoutWrapper currentPageName="About">
          <React.Suspense fallback={<PageFallback />}>
            <Sobre />
          </React.Suspense>
        </LayoutWrapper>
      } />
      <Route path="/Contact" element={
        <LayoutWrapper currentPageName="Contact">
          <React.Suspense fallback={<PageFallback />}>
            <Contato />
          </React.Suspense>
        </LayoutWrapper>
      } />
      <Route path="/transfer-trancoso" element={
        <LayoutWrapper currentPageName="TransferTrancoso">
          <React.Suspense fallback={<PageFallback />}>
            <TransferTrancoso />
          </React.Suspense>
        </LayoutWrapper>
      } />
      <Route path="/Concierge" element={<Navigate to="/Cotacao" replace />} />
      <Route path="/AnoNovoTrancoso" element={<Navigate to="/EventosAnoNovo" replace />} />
      <Route path="/ano-novo" element={<Navigate to="/EventosAnoNovo" replace />} />
      <Route path="/CampanhaReveillon" element={<Navigate to="/EventosAnoNovo" replace />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
    </>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App