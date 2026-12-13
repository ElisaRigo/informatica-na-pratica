import { Monitor, TrendingUp, Star, ChevronRight, Lock, Zap, ShieldCheck } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import "./home-final.css";

const Rays = ({ side }: { side: "l" | "r" }) => (
  <svg viewBox="0 0 30 40" className="home-final__rays" aria-hidden="true" style={side === "r" ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M26 6 L14 12 M28 20 L10 20 M26 34 L14 28" stroke="#ffc400" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const items = [
  { Icon: Monitor, t: <>Ganhe mais<br />autonomia</> },
  { Icon: TrendingUp, t: <>Amplie suas<br />oportunidades</> },
  { Icon: Star, t: <>Sinta orgulho<br />da sua conquista</> },
];

const HomeFinalArt = () => (
  <section className="home-final" aria-labelledby="home-final-title">
    <div className="home-final__inner">
      <h2 id="home-final-title" className="home-final__title">
        Chegou a sua vez de aprender e conquistar
        <span className="home-final__line"><Rays side="l" /><span>sua <mark>independência!</mark></span><Rays side="r" /></span>
      </h2>
      <p className="home-final__text">
        Não importa sua idade ou o quanto você sabe hoje. Com o <strong>meu método</strong>, você também pode aprender a usar o computador com <strong>tranquilidade e confiança.</strong>
      </p>
      <ul className="home-final__items">
        {items.map(({ Icon, t }, i) => (
          <li key={i}><Icon aria-hidden="true" /><span>{t}</span></li>
        ))}
      </ul>
      <button type="button" className="home-final__cta" data-home-checkout-trigger onClick={() => openHotmartCheckout()}>
        <span className="home-final__cta-icon"><ChevronRight aria-hidden="true" /></span>Sim, eu quero aprender!
      </button>
      <ul className="home-final__trust">
        <li><Lock aria-hidden="true" />Compra segura</li>
        <li><Zap aria-hidden="true" />Acesso imediato</li>
        <li><ShieldCheck aria-hidden="true" />7 dias de garantia</li>
      </ul>
    </div>
  </section>
);

export default HomeFinalArt;
