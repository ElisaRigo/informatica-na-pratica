import { ArrowRight, CheckCircle2, Lock, Monitor, ShieldCheck, Zap } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import "./home-value.css";

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 30 30" className={`home-value__sparks ${flip ? "home-value__sparks--flip" : ""}`} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M22 6 L28 2" />
      <path d="M20 15 L29 15" />
      <path d="M22 24 L28 28" />
    </g>
  </svg>
);

const benefits = ["Acesso imediato", "Pagamento seguro", "Suporte pelo WhatsApp"];

const HomeValueArt = () => (
  <section id="primeiro-valor" className="home-value" aria-labelledby="home-value-title">
    <div className="home-value__shell">
      <header className="home-value__header">
        <p className="home-value__eyebrow">Comece agora sua</p>
        <div className="home-value__transformation-row">
          <Sparks flip />
          <span className="home-value__transformation">transformação</span>
          <Sparks />
        </div>
        <svg viewBox="0 0 220 12" className="home-value__title-underline" aria-hidden="true">
          <path d="M4 8 Q110 0 216 5" fill="none" stroke="currentColor" strokeLinecap="round" />
        </svg>
      </header>

      <div className="home-value__card">
        <div className="home-value__course-heading">
          <img
            src="/images/home-valor-notebook.png"
            alt="Notebook com capelo de formatura"
            className="home-value__notebook"
            width="123"
            height="103"
            loading="lazy"
          />
          <h2 id="home-value-title" className="home-value__course-title">
            <span>Curso completo de</span>
            <strong>Informática</strong>
            <svg viewBox="0 0 220 12" className="home-value__course-underline" aria-hidden="true">
              <path d="M4 8 Q110 0 216 5" fill="none" stroke="currentColor" strokeLinecap="round" />
            </svg>
          </h2>
        </div>

        <div className="home-value__benefits-row">
          <ul className="home-value__benefits">
            {benefits.map((benefit) => (
              <li key={benefit}>
                <CheckCircle2 aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
          <img
            src="/images/home-valor-garantia.png"
            alt="7 dias de garantia"
            className="home-value__seal"
            width="142"
            height="139"
            loading="lazy"
          />
        </div>

        <div className="home-value__price-box">
          <p className="home-value__anchor">De <del>R$ 497,00</del> por apenas</p>
          <div className="home-value__price-row">
            <Sparks flip />
            <p className="home-value__price">R$ 297,00</p>
            <Sparks />
          </div>
          <p className="home-value__installments">ou <strong>12x</strong> de <strong>R$ 30,72</strong> no cartão</p>
        </div>

        <button
          type="button"
          className="home-value__cta"
          onClick={() => openHotmartCheckout()}
          data-home-checkout-trigger
        >
          <Monitor className="home-value__cta-monitor" aria-hidden="true" />
          <span>Quero aprender<br />informática!</span>
          <ArrowRight className="home-value__cta-arrow" aria-hidden="true" />
        </button>

        <div className="home-value__trust" aria-label="Compra segura, acesso imediato e garantia">
          <div className="home-value__trust-item">
            <Lock aria-hidden="true" />
            <span>Compra<br />100% segura</span>
          </div>
          <div className="home-value__trust-item">
            <Zap aria-hidden="true" />
            <span>Acesso<br />imediato</span>
          </div>
          <div className="home-value__trust-item">
            <ShieldCheck aria-hidden="true" />
            <span>7 dias de<br />garantia</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HomeValueArt;
