import { ShieldCheck } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import selo from "./home-guarantee-selo.asset.json";
import "./home-guarantee.css";

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 30 40" className={flip ? "home-guarantee__sparks home-guarantee__sparks--flip" : "home-guarantee__sparks"} aria-hidden="true">
    <path d="M6 6 L22 14 M3 21 L24 21 M6 36 L22 28" />
  </svg>
);

const HomeGuaranteeArt = () => (
  <section className="home-guarantee" aria-labelledby="home-guarantee-title">
    <div className="home-guarantee__card">
      <div className="home-guarantee__main">
        <img className="home-guarantee__seal" src={selo.url} alt="Selo de garantia de 7 dias" loading="lazy" />
        <div className="home-guarantee__copy">
          <div className="home-guarantee__title-row">
            <Sparks />
            <h2 id="home-guarantee-title">Garantia de 7 dias</h2>
            <Sparks flip />
          </div>
          <svg className="home-guarantee__stroke" viewBox="0 0 200 10" aria-hidden="true"><path d="M3 7 Q100 -2 197 6" /></svg>
          <p>Você pode conhecer o curso com tranquilidade e, se por qualquer motivo não ficar satisfeito, basta solicitar o reembolso <mark>dentro de 7 dias.</mark></p>
          <div className="home-guarantee__pill"><ShieldCheck aria-hidden="true" /><span>Sem complicação. Sem risco.</span></div>
        </div>
      </div>
      <button type="button" className="home-guarantee__cta" data-home-checkout-trigger onClick={() => openHotmartCheckout()}>
        Quero começar sem risco
      </button>
    </div>
  </section>
);

export default HomeGuaranteeArt;
