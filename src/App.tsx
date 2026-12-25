import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
const Aprender = lazy(() => import("./pages/Aprender"));
const Original0607 = lazy(() => import("./paginas/versao-06-07/VendasNovo"));
const Versao0507 = lazy(() => import("./paginas/versao-05-07/VendasNovo"));
const Versao0707 = lazy(() => import("./pages/Versao0707"));
const Versao0807 = lazy(() => import("./pages/Versao0807"));
const Versao1707 = lazy(() => import("./paginas/versao-17-07/VendasNovo"));
const Versao1706 = lazy(() => import("./versoes/v1706/pages/Index"));
const Versao2810 = lazy(() => import("./paginas/versao-28-10/VendasNovo"));
const Informatica = lazy(() => import("./pages/Informatica"));
const InformaticaCopia = lazy(() => import("./pages/InformaticaCopia"));
const Index = lazy(() => import("./pages/Index"));

// Lazy load rotas secundárias
const Admin = lazy(() => import("./pages/Admin"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const AguardandoConfirmacao = lazy(() => import("./pages/AguardandoConfirmacao"));
const VendaTeste = lazy(() => import("./pages/VendaTeste"));
const VendaConversao = lazy(() => import("./pages/VendaConversao"));
const NotFound = lazy(() => import("./pages/NotFound"));
const AdminRegister = lazy(() => import("./components/admin/AdminRegister").then(m => ({ default: m.AdminRegister })));
const TermosDeUso = lazy(() => import("./pages/TermosDeUso").then(m => ({ default: m.TermosDeUso })));
const PoliticaDePrivacidade = lazy(() => import("./pages/PoliticaDePrivacidade").then(m => ({ default: m.PoliticaDePrivacidade })));
const GerarLinkMercadoPago = lazy(() => import("./pages/GerarLinkMercadoPago"));
const Curso = lazy(() => import("./pages/Curso"));
const AudioWhatsApp = lazy(() => import("./pages/AudioWhatsApp"));
const VideoWhatsApp = lazy(() => import("./pages/VideoWhatsApp"));
const Aula = lazy(() => import("./pages/Aula"));
const ImagemWhatsApp = lazy(() => import("./pages/ImagemWhatsApp"));
const HomeBackup = lazy(() => import("./pages/HomeBackup"));
const Versao2707 = lazy(() => import("./versoes/v2707/pages/Index"));
const Versao2909 = lazy(() => import("./versoes/v2909/pages/Index"));
const Versao2109 = lazy(() => import("./versoes/v2109/pages/Index"));
const Versao1305 = lazy(() => import("./versoes/v1305/pages/Index"));
const NovaVersao = lazy(() => import("./pages/NovaVersao"));
const Icone = lazy(() => import("./pages/Icone"));
const HomeAnterior2 = lazy(() => import("./pages/HomeAnterior2"));
const Informa = lazy(() => import("./pages/Informa"));
const HomeAtual = lazy(() => import("./pages/HomeAtual"));
const HomeCopia2 = lazy(() => import("./pages/HomeCopia2"));
const HomeAgora = lazy(() => import("./pages/HomeAgora"));
const HomeCopia3 = lazy(() => import("./pages/HomeCopia3"));
const HomeCopia4 = lazy(() => import("./pages/HomeCopia4"));
const HomePrincipal = lazy(() => import("./pages/HomePrincipal"));
const HomeCopia5 = lazy(() => import("./pages/HomeCopia5"));
const HomeCopia6 = lazy(() => import("./pages/HomeCopia6"));
const ProfElisa = lazy(() => import("./pages/ProfElisa"));
const InformaCopia = lazy(() => import("./pages/InformaCopia"));
const Informa2 = lazy(() => import("./pages/Informa2"));
const Informa3 = lazy(() => import("./pages/Informa3"));
const Independencia = lazy(() => import("./paginas/independencia/Independencia"));
const Icone2 = lazy(() => import("./pages/Icone2"));


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Carregando...</div>}>
          <Routes>
            <Route path="/" element={<HomePrincipal />} />
            <Route path="/home-arte" element={<Versao0807 imageHero homeSections />} />
            <Route path="/home-anterior" element={<HomeAtual />} />
            <Route path="/home-copia" element={<Versao2109 />} />
            <Route path="/home-copia-2" element={<HomeCopia2 />} />
            <Route path="/agora" element={<HomeCopia3 />} />
            <Route path="/home-copia-3" element={<Navigate to="/agora" replace />} />
            <Route path="/home-copia-4" element={<HomeCopia4 />} />
            <Route path="/home-copia-5" element={<HomeCopia5 />} />
            <Route path="/home-copia-6" element={<HomeCopia6 />} />
            <Route path="/prof-elisa" element={<ProfElisa />} />
            <Route path="/informa-copia" element={<InformaCopia />} />
            <Route path="/curso" element={<Curso />} />
            <Route path="/venda-teste" element={<VendaTeste />} />
            <Route path="/venda-conversao" element={<VendaConversao />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/admin/register" element={<AdminRegister />} />
            <Route path="/aguardando" element={<AguardandoConfirmacao />} />
            <Route path="/aguardando-confirmacao" element={<AguardandoConfirmacao />} />
            <Route path="/obrigados" element={<ThankYou />} />
            <Route path="/obrigada" element={<Navigate to="/obrigados" replace />} />
            <Route path="/termos-de-uso" element={<TermosDeUso />} />
            <Route path="/politica-de-privacidade" element={<PoliticaDePrivacidade />} />
            <Route path="/gerar-link-mercadopago" element={<GerarLinkMercadoPago />} />
            <Route path="/audio-whatsapp" element={<AudioWhatsApp />} />
            <Route path="/video-whatsapp" element={<VideoWhatsApp />} />
            <Route path="/aula" element={<Aula />} />
            <Route path="/imagem-whatsapp" element={<ImagemWhatsApp />} />
            <Route path="/informatica" element={<Informatica />} />
            <Route path="/informatica-copia" element={<InformaticaCopia />} />
            <Route path="/nova-versao" element={<NovaVersao />} />
            <Route path="/icone" element={<Icone />} />
            <Route path="/icone-2" element={<Icone2 />} />
            <Route path="/aprender" element={<HomeBackup />} />
            <Route path="/versao-06-07" element={<Aprender />} />
            <Route path="/06" element={<Original0607 />} />
            <Route path="/versao-05-07" element={<Versao0507 />} />
            <Route path="/versao-07-07" element={<Versao0707 />} />
            <Route path="/versao-08-07" element={<Versao0807 />} />
            <Route path="/08-07" element={<Versao0807 artHero />} />
            <Route path="/versao-17-07" element={<Versao1707 />} />
            <Route path="/versao-17-06" element={<Versao1706 />} />
            <Route path="/versao-28-10" element={<Versao2810 />} />
            <Route path="/versao-27-07" element={<Versao2707 />} />
            <Route path="/versao-29-09" element={<Versao2909 />} />
            <Route path="/versao-21-09" element={<Versao2109 />} />
            <Route path="/versao-13-05" element={<Versao1305 />} />
            <Route path="/home-anterior" element={<Index />} />
            <Route path="/info" element={<HomeAnterior2 />} />
            <Route path="/informa" element={<Informa />} />
            <Route path="/informa2" element={<Informa2 />} />
            <Route path="/informa3" element={<Informa3 />} />
            <Route path="/independencia" element={<Independencia />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
