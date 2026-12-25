import { CircleChevronRight, Gift, Monitor, ShieldCheck, Zap } from "lucide-react";
import photo from "@/assets/hc5-elisa-oferta-recortada.webp.asset.json";
import primeirosPassos from "@/assets/hc5-guia-primeiros-passos-mini.webp.asset.json";
import word from "@/assets/hc5-guia-word-mini.webp.asset.json";
import excel from "@/assets/hc5-guia-excel-mini.webp.asset.json";
import email from "@/assets/hc5-guia-email-mini.webp.asset.json";
import { openCheckout } from "./checkout";
import "./mini-value-offer.css";

export const MiniValueOffer = () => (
  <section id="primeiro-valor" className="hc5-photo-offer" aria-labelledby="hc5-photo-offer-title">
    <div className="hc5-photo-offer-inner">
      <div className="hc5-photo-offer-top">
        <div className="hc5-photo-offer-portrait">
          <img src={photo.url} alt="Professora Elisa sorrindo" loading="lazy" />
        </div>
        <div className="hc5-photo-offer-copy">
          <h2 id="hc5-photo-offer-title">Curso Completo de <span>Informática</span></h2>
          <p className="hc5-photo-offer-summary">+90 videoaulas • Suporte Direto • Acesso vitalício</p>
          <div className="hc5-photo-offer-gift">
            <div className="hc5-photo-offer-gift-heading"><Gift aria-hidden="true" /><div><strong>Bônus Exclusivo!</strong><span>Coleção de Guias Práticos Ilustrados</span></div></div>
            <div className="hc5-photo-offer-guides">
              {[{ name: "Primeiros Passos", image: primeirosPassos }, { name: "Word", image: word }, { name: "Excel", image: excel }, { name: "E-mail", image: email }].map(guide => (
                <div key={guide.name}><img src={guide.image.url} alt={`Guia real de ${guide.name}`} loading="lazy" /><span>{guide.name === "Primeiros Passos" ? "Computador" : guide.name}</span></div>
              ))}
            </div>
            <p className="hc5-photo-offer-extra">+ 4 Bônus Especiais</p>
          </div>
        </div>
      </div>
      <div className="hc5-photo-offer-pricing">
        <p className="hc5-photo-offer-anchor">de <del>R$ 497,00</del> por apenas</p>
        <p className="hc5-photo-offer-price">R$ 297,00</p>
        <p className="hc5-photo-offer-installments">ou <strong>12x de R$ 30,72</strong> no cartão</p>
      </div>
      <div className="hc5-photo-offer-trust">
        <div><ShieldCheck aria-hidden="true" /><span>Compra<br /><strong>100% segura</strong></span></div>
        <div><Zap aria-hidden="true" /><span>Acesso<br /><strong>imediato</strong></span></div>
        <div><svg className="hc5-photo-offer-hotmart" viewBox="0 0 32 40" aria-hidden="true"><path d="M18 1C19 10 30 12 30 24a14 14 0 0 1-28 0C2 17 6 11 11 7c-1 7 1 9 3 10C18 13 19 8 18 1Z" fill="currentColor" stroke="none" /><circle cx="16" cy="25" r="6" fill="hsl(0 0% 100%)" stroke="none" /></svg><span>Pagamento<br /><strong>pela Hotmart</strong></span></div>
      </div>
      <button type="button" onClick={openCheckout} className="hc5-photo-offer-cta">
        <Monitor aria-hidden="true" />
        <span data-cta-label>Quero aprender informática!</span>
        <CircleChevronRight aria-hidden="true" />
      </button>
      <div className="hc5-photo-offer-guarantee">
        <svg className="hc5-photo-offer-medal" viewBox="0 0 100 120" aria-hidden="true">
          <defs><linearGradient id="hc5-medal-green" x2="1" y2="1"><stop stopColor="#25d20b" /><stop offset="1" stopColor="#00740a" /></linearGradient></defs>
          <path d="M22 67 10 112 30 108 40 120 53 76M51 76 66 120 77 107 96 112 80 65" fill="url(#hc5-medal-green)" />
          <path d="M50 4 60 8 71 7 78 16 88 21 89 32 96 42 92 53 94 64 85 71 81 82 70 84 60 92 49 88 38 92 30 84 18 82 15 71 6 64 8 53 4 42 11 32 12 21 23 16 30 7 41 8Z" fill="url(#hc5-medal-green)" />
          <circle cx="50" cy="49" r="31" fill="#f5fff3" />
          <path d="m34 49 11 11 23-25" fill="none" stroke="#008809" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div><h3>GARANTIA INCONDICIONAL DE 7 DIAS</h3>
          <p>Experimente sem risco! Se não gostar, devolvemos <strong>100% do seu dinheiro.</strong></p>
        </div>
      </div>
    </div>
  </section>
);