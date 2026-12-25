import { BadgeCheck, CircleChevronRight, Flame, Gift, Monitor, ShieldCheck, Zap } from "lucide-react";
import photo from "@/assets/hc5-elisa-oferta-recortada.webp.asset.json";
import { openCheckout } from "./checkout";
import { LargeCTA } from "./LargeCTA";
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
          <p className="hc5-photo-offer-gift"><Gift aria-hidden="true" /><span>+ Guias Práticos Ilustrados de presente</span></p>
          <p className="hc5-photo-offer-anchor">de <del>R$ 497,00</del> por apenas</p>
          <p className="hc5-photo-offer-price">R$ 297,00</p>
          <p className="hc5-photo-offer-installments">ou <strong>12x de R$ 30,72</strong> no cartão</p>
          <p className="hc5-photo-offer-bonuses"><Gift aria-hidden="true" /><span>Hoje você leva <strong>4 bônus exclusivos</strong></span></p>
        </div>
      </div>
      <div className="hc5-photo-offer-trust">
        <div><ShieldCheck aria-hidden="true" /><span>Compra<br /><strong>100% segura</strong></span></div>
        <div><Zap aria-hidden="true" /><span>Acesso<br /><strong>imediato</strong></span></div>
        <div><Flame aria-hidden="true" /><span>Pagamento<br /><strong>pela Hotmart</strong></span></div>
      </div>
      <LargeCTA onClick={openCheckout} className="hc5-photo-offer-cta">
        <Monitor aria-hidden="true" />
        <span data-cta-label>Quero aprender informática!</span>
        <CircleChevronRight aria-hidden="true" />
      </LargeCTA>
      <div className="hc5-photo-offer-guarantee">
        <BadgeCheck aria-hidden="true" />
        <div><h3>GARANTIA INCONDICIONAL DE 7 DIAS</h3>
          <p>Experimente sem risco! Se não gostar, devolvemos <strong>100% do seu dinheiro.</strong></p>
        </div>
      </div>
    </div>
  </section>
);