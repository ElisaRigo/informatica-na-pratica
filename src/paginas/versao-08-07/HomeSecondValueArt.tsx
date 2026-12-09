import { Award, Gift, GraduationCap, Infinity, MessageCircle, Monitor, ShieldCheck } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import professora from "./home-second-value-professora-limpa.asset.json";
import "./home-second-value.css";

const benefits = [
  { Icon: Award, title: <>Certificado de<br />120 horas</>, color: "blue" },
  { Icon: Gift, title: <>4 Bônus Exclusivos</>, detail: "para o seu dia a dia", color: "yellow" },
  { Icon: MessageCircle, title: <>Suporte pelo<br />WhatsApp</>, color: "green" },
  { Icon: Infinity, title: <>Acesso Vitalício</>, detail: "para estudar quando quiser", color: "blue" },
  { Icon: ShieldCheck, title: <>Garantia de<br />7 dias</>, detail: "(100% do seu dinheiro de volta)", color: "green" },
];

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 30 50" className={flip ? "home-second-value__sparks--flip" : undefined} aria-hidden="true">
    <path d="M8 5 L23 15 M3 25 L24 25 M8 45 L23 35" />
  </svg>
);

const HomeSecondValueArt = () => (
  <section id="oferta" className="home-second-value" aria-labelledby="home-second-value-title">
    <div className="home-second-value__shell">
      <div className="home-second-value__top">
        <img className="home-second-value__photo" src={professora.url} alt="Professora Elisa sorrindo ao lado do computador" loading="lazy" />
        <div className="home-second-value__copy">
          <div className="home-second-value__brand">
            <div className="home-second-value__logo" aria-hidden="true"><Monitor /><GraduationCap /></div>
            <p>Curso de<strong>Informática</strong><em>Online</em></p>
          </div>
          <h2 id="home-second-value-title">Aprenda a usar o<mark>Computador</mark></h2>
          <p className="home-second-value__subtitle">Mesmo que você nunca<br />tenha ligado um na vida.</p>
          <svg className="home-second-value__stroke" viewBox="0 0 180 12" aria-hidden="true"><path d="M3 9 Q90 -3 177 8" /></svg>
          <ul className="home-second-value__benefits">
            {benefits.map(({ Icon, title, detail, color }, index) => (
              <li key={index} className={`home-second-value__benefit home-second-value__benefit--${color}`}>
                <Icon aria-hidden="true" /><div><strong>{title}</strong>{detail && <span>{detail}</span>}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="home-second-value__price-box">
        <p>De <del>R$ 497,00</del> por apenas</p>
        <div className="home-second-value__price-row"><Sparks /><strong>R$ 297,00</strong><Sparks flip /></div>
        <p>ou <b>12x de R$ 30,72</b> no cartão</p>
      </div>
      <button type="button" className="home-second-value__cta" data-home-checkout-trigger onClick={() => openHotmartCheckout()}>
        <Monitor aria-hidden="true" /><span>Quero começar agora!</span>
      </button>
    </div>
  </section>
);

export default HomeSecondValueArt;