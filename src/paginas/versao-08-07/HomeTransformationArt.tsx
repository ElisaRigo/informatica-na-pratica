import { BriefcaseBusiness, Laptop, Play, Trophy, Users } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import "./home-transformation.css";

const Rays = ({ side }: { side: "left" | "right" }) => (
  <svg
    viewBox="0 0 42 50"
    className={`home-transformation__rays home-transformation__rays--${side}`}
    aria-hidden="true"
  >
    <path d="M30 8 17 18 M34 25 12 25 M30 42 17 32" />
  </svg>
);

const outcomes = [
  {
    image: "/images/home-vida-trabalho.jpg",
    alt: "Mulher sorrindo enquanto usa o computador no trabalho",
    Icon: BriefcaseBusiness,
    line: "Conquiste novas",
    highlight: "oportunidades de trabalho.",
  },
  {
    image: "/images/home-vida-independencia.jpg",
    alt: "Mulher usando o computador com autonomia",
    Icon: Users,
    line: "Pare de depender",
    highlight: "de outras pessoas.",
  },
  {
    image: "/images/home-vida-confianca.jpg",
    alt: "Mulher realizando suas tarefas no computador",
    Icon: Laptop,
    line: "Realize suas tarefas",
    highlight: "com confiança.",
  },
  {
    image: "/images/home-vida-orgulho.jpg",
    alt: "Mulher comemorando sua conquista ao usar o computador",
    Icon: Trophy,
    line: "Sinta orgulho de ter",
    highlight: "conseguido aprender.",
  },
];

const HomeTransformationArt = () => (
  <section className="home-transformation" aria-labelledby="home-transformation-title">
    <div className="home-transformation__inner">
      <svg className="home-transformation__corner home-transformation__corner--top" viewBox="0 0 180 130" aria-hidden="true">
        <path d="M0 0H180C105 19 43 63 0 130Z" fill="#0759bd" />
        <path d="M0 0H150C93 25 39 66 0 112Z" fill="#0085df" />
        <path d="M0 54C45 26 84 12 123 0H142C83 24 37 58 0 96Z" fill="#ffd21f" />
      </svg>
      <svg className="home-transformation__corner home-transformation__corner--bottom" viewBox="0 0 180 130" aria-hidden="true">
        <path d="M180 130H0C75 111 137 67 180 0Z" fill="#0759bd" />
        <path d="M180 130H30C87 105 141 64 180 18Z" fill="#0085df" />
        <path d="M180 76C135 104 96 118 57 130H38C97 106 143 72 180 34Z" fill="#ffd21f" />
      </svg>

      <h2 id="home-transformation-title" className="home-transformation__title">
        <span>Imagine sua vida sabendo usar o</span>
        <span className="home-transformation__title-line">
          <Rays side="left" />
          <mark>Computador!</mark>
          <Rays side="right" />
        </span>
      </h2>

      <ul className="home-transformation__grid">
        {outcomes.map(({ image, alt, Icon, line, highlight }) => (
          <li className="home-transformation__card" key={highlight}>
            <img src={image} alt={alt} loading="lazy" />
            <div className="home-transformation__pill">
              <Icon aria-hidden="true" />
              <p>
                <span>{line}</span>
                <strong>{highlight}</strong>
              </p>
            </div>
          </li>
        ))}
      </ul>

      <div className="home-transformation__closing">
        <Rays side="left" />
        <p>Nunca é tarde para aprender. Você também pode conquistar essa independência!</p>
        <Rays side="right" />
      </div>

      <button
        type="button"
        className="home-transformation__cta"
        data-home-checkout-trigger
        onClick={() => openHotmartCheckout()}
      >
        <span className="home-transformation__cta-icon"><Play aria-hidden="true" /></span>
        <span>Quero conquistar minha independência!</span>
      </button>
    </div>
  </section>
);

export default HomeTransformationArt;
