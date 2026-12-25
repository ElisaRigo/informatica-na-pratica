import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { BookOpen, Check, ChevronLeft, ChevronRight, CircleChevronRight, Gift, Infinity as InfinityIcon, Monitor, Printer, ShieldCheck, X, ZoomIn } from "lucide-react";
import giftArt from "@/assets/hc5-presente-guias-reais.webp.asset.json";
import primeirosPassos from "@/assets/hc5-guia-primeiros-passos.webp.asset.json";
import primeirosPassosMini from "@/assets/hc5-guia-primeiros-passos-mini.webp.asset.json";
import word from "@/assets/hc5-guia-word.webp.asset.json";
import wordMini from "@/assets/hc5-guia-word-mini.webp.asset.json";
import excel from "@/assets/hc5-guia-excel.webp.asset.json";
import excelMini from "@/assets/hc5-guia-excel-mini.webp.asset.json";
import email from "@/assets/hc5-guia-email.webp.asset.json";
import emailMini from "@/assets/hc5-guia-email-mini.webp.asset.json";
import { openCheckout } from "./checkout";
import "./guide-gift.css";

const guides = [
  { name: "Primeiros Passos", full: primeirosPassos.url, mini: primeirosPassosMini.url, alt: "Página do guia Primeiros Passos no Computador: criando e organizando pastas", w: 400, h: 565 },
  { name: "Word", full: word.url, mini: wordMini.url, alt: "Página do guia Word sem Complicação: formatando textos", w: 400, h: 565 },
  { name: "Excel", full: excel.url, mini: excelMini.url, alt: "Página do guia Excel sem Complicação: criando e personalizando gráficos", w: 400, h: 533 },
  { name: "E-mail", full: email.url, mini: emailMini.url, alt: "Página do guia E-mail sem Complicação: escrevendo e enviando seu primeiro e-mail", w: 400, h: 528 },
];

export function GuideGift() {
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const ownsHistory = useRef(false);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open || viewing !== null || !section.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setOpen(false);
    }, { threshold: 0 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, [open, viewing]);

  useEffect(() => {
    const back = () => { ownsHistory.current = false; setViewing(null); };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);

  const reveal = () => {
    setOpen(true);
    requestAnimationFrame(() => section.current?.scrollIntoView?.({ block: "start", behavior: "smooth" }));
  };
  const closeGift = () => {
    setOpen(false);
    requestAnimationFrame(() => {
      section.current?.querySelector<HTMLButtonElement>(".hc5-gift-box")?.focus({ preventScroll: true });
    });
  };
  const view = (index: number) => {
    trigger.current = document.activeElement as HTMLElement;
    if (!ownsHistory.current) {
      window.history.pushState({ ...window.history.state, hc5Guide: true }, "");
      ownsHistory.current = true;
    }
    setViewing(index);
  };
  const closeViewer = () => {
    setViewing(null);
    if (ownsHistory.current) { ownsHistory.current = false; window.history.back(); }
  };
  const step = (delta: number) => setViewing(current => current === null ? current : (current + delta + guides.length) % guides.length);
  const current = viewing === null ? null : guides[viewing];

  return (
    <section ref={section} id="hc5-guides" className={`hc5-gift-section${open ? " is-open" : ""}`} aria-labelledby={open ? "hc5-gift-reveal-heading" : "hc5-gift-heading"}>
      <div className="hc5-gift-wrap">
        {!open && <>
          <span className="hc5-gift-eyebrow"><Gift aria-hidden="true" /> Presente Especial para Você</span>
          <h2 id="hc5-gift-heading">E além das aulas, você ganha um<br /><span>Presente Especial!</span></h2>
          <p className="hc5-gift-intro">Preparei um material prático para te ajudar sempre<br className="hc5-gift-desktop-break" /> que surgir aquela dúvida: <strong>“Como era mesmo que eu fazia?”</strong></p>
          <button type="button" className="hc5-gift-box" onClick={reveal} aria-expanded={false} aria-controls="hc5-gift-reveal" aria-label="Abrir meu presente">
            <span className="hc5-gift-art"><img src={giftArt.url} alt="Caixa de presente azul com laço dourado e os guias de Primeiros Passos, Word, Excel e E-mail" width="960" height="720" loading="lazy" />
              <span className="hc5-gift-label"><Check aria-hidden="true" /> Coleção de<br />Guias Práticos Ilustrados</span>
            </span>
            <span className="hc5-gift-open"><Gift aria-hidden="true" /> Descubra seu Presente</span>
          </button>
          <p className="hc5-gift-footnote"><Check aria-hidden="true" /> Incluso no curso, <strong>sem custo adicional!</strong></p>
        </>}
        <div id="hc5-gift-reveal" hidden={!open} className="hc5-gift-reveal" role="region" aria-label="Seu presente: 4 Guias Práticos Ilustrados" aria-live="polite">
          {open && <>
            <div className="hc5-gift-reveal-controls">
              <button type="button" className="hc5-gift-eyebrow" onClick={closeGift} aria-expanded={true} aria-controls="hc5-gift-reveal" aria-label="Recolher presente pelo selo"><Gift aria-hidden="true" /> Um presente especial para você!</button>
              <button type="button" className="hc5-gift-close" onClick={closeGift} title="Fechar presente"><X aria-hidden="true" /><span className="sr-only">Fechar presente</span></button>
            </div>
            <h2 id="hc5-gift-reveal-heading">Além do curso completo, você ganha uma <span>Coleção de <strong>Guias Práticos Ilustrados!</strong></span></h2>
            <div className="hc5-gift-description"><BookOpen aria-hidden="true" /><p><strong>Esqueceu como fazer alguma coisa?</strong><br />Consulte seus guias e relembre cada passo, <b>sempre que precisar!</b></p></div>
            <ul className="hc5-gift-guides">
              {guides.map((guide, index) => <li key={guide.name}>
                <button type="button" onClick={() => view(index)} aria-label={`Ampliar guia ${guide.name}`}>
                  <span className="hc5-gift-page"><img src={guide.mini} alt="" width={guide.w} height={guide.h} /><ZoomIn aria-hidden="true" /></span>
                  <span className="hc5-gift-guide-name">{guide.name}</span>
                </button>
              </li>)}
            </ul>
            <div className="hc5-gift-benefits">
              <span><BookOpen aria-hidden="true" /> Passo a passo com imagens</span>
              <span><Printer aria-hidden="true" /> Material digital para imprimir</span>
              <span><InfinityIcon aria-hidden="true" /> Consulte sempre que precisar</span>
            </div>
            <p className="hc5-gift-included"><Check aria-hidden="true" /><span>Tudo incluso na sua matrícula, <strong>sem pagar nada a mais!</strong></span></p>
            <button type="button" className="hc5-gift-buy" onClick={openCheckout}><Monitor aria-hidden="true" /><span>Quero aprender informática!</span><CircleChevronRight aria-hidden="true" /></button>
            <p className="hc5-gift-safety"><span><ShieldCheck aria-hidden="true" /> Garantia de 7 dias</span><span><InfinityIcon aria-hidden="true" /> Acesso vitalício</span></p>
          </>}
        </div>
      </div>
      <Dialog.Root open={current !== null} onOpenChange={value => !value && closeViewer()}>
        <Dialog.Portal>
          <Dialog.Overlay className="hc5-guide-viewer-overlay" />
          <Dialog.Content className="hc5-guide-viewer" aria-describedby={undefined} onOpenAutoFocus={event => event.preventDefault()} onCloseAutoFocus={event => { event.preventDefault(); trigger.current?.focus({ preventScroll: true }); }}>
            {current && <>
              <div className="hc5-guide-viewer-bar">
                <Dialog.Title>Guia: {current.name}</Dialog.Title>
                <Dialog.Close className="hc5-guide-viewer-close" aria-label="Fechar guia"><X aria-hidden="true" /></Dialog.Close>
              </div>
              <div className="hc5-guide-viewer-page"><img key={current.full} src={current.full} alt={current.alt} /></div>
              <div className="hc5-guide-viewer-nav">
                <button type="button" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" /> Anterior</button>
                <span>{(viewing ?? 0) + 1} de {guides.length}</span>
                <button type="button" onClick={() => step(1)}>Próximo <ChevronRight aria-hidden="true" /></button>
              </div>
            </>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
