import { useEffect } from "react";
import { finishInitialHome } from "@/paginas/home-principal/initial-home-handoff";
import { LeadCaptureDialog } from "@/components/LeadCaptureDialog";
import { useLeadCaptureDialog } from "@/hooks/useLeadCaptureDialog";
import VendasNovo from "@/paginas/home-principal/VendasNovo";
import headerLogo from "@/assets/logo-blue.png";
import videoCover from "@/assets/home-copia-5-nunca-mais-medo.png.asset.json";

const HomePrincipal = () => {
  const { isOpen, closeDialog } = useLeadCaptureDialog();
  useEffect(() => {
    let active = true;
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(".hp-header-logo, .hp-hero-video img"));
    Promise.all(images.map(image => image.decode().catch(() => undefined)))
      .then(() => document.fonts.ready)
      .then(() => requestAnimationFrame(() => requestAnimationFrame(() => {
        if (active) finishInitialHome();
      })));
    return () => { active = false; };
  }, []);
  return (
    <div className="min-h-screen">
      <VendasNovo
        headerLogo={headerLogo}
        showCourseSeals
        videoThumb={videoCover.url}
        centerPlay
        instructorPhoto="/images/prof-elisa.jpg"
        minimalCtas
        hideWhatsFloat
        hidePrograms
        headline={
          <h1 className="hp-hero-headline mx-auto mb-4 w-full text-center font-black leading-tight text-slate-900">
            <span className="block whitespace-nowrap leading-none [font-size:calc((100vw_-_32px)/8)] md:[font-size:min(calc((100vw_-_32px)/7),5.5rem)]">Aprenda a usar o</span>
            <span className="relative mt-1 block w-full leading-none">
              <span className="relative z-10 whitespace-nowrap text-[46px] font-black leading-none min-[375px]:text-[54px] sm:text-[80px] md:[font-size:min(calc((100vw_-_32px)/7),9rem)]">
                <span className="bg-gradient-to-r from-blue-700 via-sky-600 to-blue-700 bg-clip-text text-transparent">Computador</span>
              </span>
              <span className="absolute inset-x-0 bottom-[0.04em] z-0 h-1 rounded-full bg-gradient-to-r from-sky-400/0 via-cyan-300/80 to-sky-400/0 md:h-2" />
            </span>
            <span className="mt-1 block text-[6.7vw] leading-tight md:text-[4.6rem]">Mesmo que você nunca tenha ligado um na vida.</span>
          </h1>
        }
      />
      <LeadCaptureDialog open={isOpen} onOpenChange={(open) => !open && closeDialog()} />
    </div>
  );
};

export default HomePrincipal;
