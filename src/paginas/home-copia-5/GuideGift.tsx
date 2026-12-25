import { useState } from "react";
import { Check, Gift, MousePointer2, Monitor, Copy, Mail, BookOpen, ShieldCheck } from "lucide-react";
import giftArt from "@/assets/hc5-presente-guias.webp.asset.json";
import { openCheckout } from "./checkout";
import "./guide-gift.css";

const guides = [
  { Icon: MousePointer2, title: "Primeiros passos", steps: ["Reconheça as teclas", "Use o mouse", "Pratique com calma"] },
  { Icon: Monitor, title: "Área de trabalho", steps: ["Encontre os ícones", "Abra uma janela", "Organize sua tela"] },
  { Icon: Copy, title: "Copiar e colar", steps: ["Selecione", "Copie", "Cole onde precisa"] },
  { Icon: Mail, title: "E-mail sem complicação", steps: ["Abra seu e-mail", "Escreva a mensagem", "Envie com confiança"] },
];

export function GuideGift() {
  const [open, setOpen] = useState(false);
  return (
    <section id="hc5-guides" className="hc5-gift-section" aria-labelledby="hc5-gift-heading">
      <div className="hc5-gift-wrap">
        <span className="hc5-gift-eyebrow"><Gift aria-hidden="true" /> Um carinho extra da Profª Elisa</span>
        <h2 id="hc5-gift-heading">E além das aulas,<br /><span>você ganha um presente!</span></h2>
        <p className="hc5-gift-intro">Para aqueles momentos em que você pensa:<br /><strong>“Como era mesmo que eu fazia?”</strong></p>
        {!open ? (
          <button type="button" className="hc5-gift-box" onClick={() => setOpen(true)} aria-expanded={false} aria-controls="hc5-gift-reveal" aria-label="Abrir meu presente">
            <img src={giftArt.url} alt="Caixa de presente azul com laço dourado" width="720" height="720" loading="lazy" />
            <span className="hc5-gift-open"><Gift aria-hidden="true" /> Abrir meu presente</span>
          </button>
        ) : null}
        <div id="hc5-gift-reveal" hidden={!open} className="hc5-gift-reveal" role="region" aria-label="Seu presente: Guias Práticos Visuais" aria-live="polite">
          {open && <>
            <span className="hc5-gift-unlocked"><Check aria-hidden="true" /> Olha o que vai junto com seu curso!</span>
            <h3>Guias Práticos Visuais</h3>
            <p className="hc5-gift-description">Você aprende nas aulas e consulta os guias quando precisar lembrar de um passo. <strong>Um apoio para fazer com mais confiança.</strong></p>
            <div className="hc5-gift-maps">
              {guides.map(({ Icon, title, steps }, index) => <article key={title} className="hc5-gift-map">
                <div className="hc5-gift-map-top"><Icon aria-hidden="true" /><span>GUIA {String(index + 1).padStart(2, "0")}</span></div>
                <h4>{title}</h4>
                <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
              </article>)}
            </div>
            <p className="hc5-gift-preview-note">Ilustrações dos temas dos guias. O material completo acompanha o curso.</p>
            <div className="hc5-gift-benefits"><span><BookOpen aria-hidden="true" /> Consulta rápida</span><span><Check aria-hidden="true" /> Passos visuais</span><span><Gift aria-hidden="true" /> Sem pagar a mais</span></div>
            <div className="hc5-gift-included"><strong>As aulas são o curso. Os guias são seu apoio extra.</strong><p>Você recebe este presente ao se matricular no Curso Completo de Informática.</p></div>
            <button type="button" className="hc5-gift-buy" onClick={openCheckout}>Quero o curso + meu presente!</button>
            <p className="hc5-gift-safety"><ShieldCheck aria-hidden="true" /> 7 dias de garantia • Acesso vitalício</p>
          </>}
        </div>
        {!open && <p className="hc5-gift-footnote">Bônus incluído no curso completo, sem pagar a mais.<br />As aulas continuam sendo o principal.</p>}
      </div>
    </section>
  );
}