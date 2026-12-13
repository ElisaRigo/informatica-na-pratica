import { ChevronRight, Infinity as InfinityIcon, Monitor, Zap } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import "./home-how-it-works.css";

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg
    viewBox="0 0 30 30"
    className={`home-how__sparks${flip ? " home-how__sparks--flip" : ""}`}
    aria-hidden="true"
  >
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M22 6 L28 2" />
      <path d="M20 15 L29 15" />
      <path d="M22 24 L28 28" />
    </g>
  </svg>
);

const steps = [
  {
    number: 1,
    image: "/images/home-como-funciona-matricula.png",
    alt: "Notebook com documento de matrícula confirmada",
    title: <>Faça sua<br />matrícula</>,
  },
  {
    number: 2,
    image: "/images/home-como-funciona-aulas.png",
    alt: "Notebook exibindo uma videoaula",
    title: <>Assista às<br />aulas passo<br />a passo</>,
  },
  {
    number: 3,
    image: "/images/home-como-funciona-whatsapp.png",
    alt: "Símbolo do WhatsApp para tirar dúvidas",
    title: <>Tire suas<br />dúvidas pelo<br />WhatsApp</>,
  },
];

const HomeHowItWorksArt = () => (
  <section className="home-how" aria-labelledby="home-how-title">
    <div className="home-how__shell">
      <header className="home-how__header">
        <h2 id="home-how-title" className="home-how__title">
          <span className="home-how__title-top">Aprenda de um jeito</span>
          <span className="home-how__title-row">
            <Sparks flip />
            <span className="home-how__title-pill">simples e no seu ritmo</span>
            <Sparks />
          </span>
        </h2>
        <svg viewBox="0 0 220 14" className="home-how__underline" aria-hidden="true">
          <path d="M4 10 Q110 0 216 6" fill="none" stroke="currentColor" strokeLinecap="round" />
        </svg>
      </header>

      <ol className="home-how__steps">
        {steps.map((step, index) => (
          <li key={step.number} className="home-how__step">
            <span className="home-how__number" aria-label={`Passo ${step.number}`}>{step.number}</span>
            <img
              src={step.image}
              alt={step.alt}
              className="home-how__illustration"
              width={index === 2 ? 110 : 100}
              height={index === 2 ? 70 : 72}
              loading="lazy"
            />
            <h3 className="home-how__step-title">{step.title}</h3>
            {index < steps.length - 1 && <ChevronRight className="home-how__arrow" aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <div className="home-how__benefits" aria-label="Facilidades do curso">
        <div className="home-how__benefit">
          <span className="home-how__benefit-icon"><Zap aria-hidden="true" /></span>
          <span>Acesso<br />imediato</span>
        </div>
        <div className="home-how__benefit">
          <span className="home-how__benefit-icon"><InfinityIcon aria-hidden="true" /></span>
          <span>Acesso<br />vitalício</span>
        </div>
        <div className="home-how__benefit">
          <span className="home-how__benefit-icon"><Monitor aria-hidden="true" /></span>
          <span>Estudo no<br />computador</span>
        </div>
      </div>

      <button
        type="button"
        className="home-how__cta"
        onClick={() => openHotmartCheckout()}
        data-home-checkout-trigger
      >
        <Monitor aria-hidden="true" />
        <span>Quero começar agora!</span>
      </button>
    </div>
  </section>
);

export default HomeHowItWorksArt;
