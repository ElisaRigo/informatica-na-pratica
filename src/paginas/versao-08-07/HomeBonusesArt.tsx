import { Gift } from "lucide-react";
import trabalho from "./home-bonus-trabalho.asset.json";
import atalhos from "./home-bonus-atalhos.asset.json";
import comandos from "./home-bonus-comandos.asset.json";
import email from "./home-bonus-email.asset.json";
import presente from "./home-bonus-presente.asset.json";
import "./home-bonuses.css";

const bonuses = [
  { title: <>Mercado<br />de Trabalho</>, description: "Dicas práticas para usar a informática e aumentar suas chances de emprego.", image: trabalho.url },
  { title: <>Atalhos<br />Essenciais</>, description: "Aprenda os principais atalhos do Windows, Word e Excel para ganhar tempo e produtividade.", image: atalhos.url },
  { title: <>Comandos<br />Indispensáveis</>, description: "Um guia prático com os comandos mais úteis do computador, de forma simples e ilustrada.", image: comandos.url },
  { title: <>E-mail<br />Profissional</>, description: "Aprenda a criar, usar e organizar seu e-mail de forma prática e segura.", image: email.url },
];

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg className={`home-bonuses__sparks${flip ? " home-bonuses__sparks--flip" : ""}`} viewBox="0 0 30 32" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"><path d="m6 5 9 6M3 17h12M6 29l9-6" /></g>
  </svg>
);

export default function HomeBonusesArt() {
  return (
    <section className="home-bonuses" aria-labelledby="home-bonuses-title">
      <div className="home-bonuses__shell">
        <header className="home-bonuses__header">
          <div className="home-bonuses__badge-row"><Sparks /><span className="home-bonuses__badge"><Gift aria-hidden="true" />Bônus Exclusivos</span><Sparks flip /></div>
          <h2 id="home-bonuses-title">Você leva tudo isso <span>de brinde!</span></h2>
          <p>Ao se matricular no curso hoje, você também recebe 4 bônus especiais<br className="home-bonuses__desktop-break" /> para aproveitar ainda mais o seu aprendizado.</p>
        </header>
        <ol className="home-bonuses__grid">
          {bonuses.map((bonus, index) => (
            <li className="home-bonuses__card" key={bonus.image}>
              <div className="home-bonuses__copy">
                <span className="home-bonuses__number">Bônus 0{index + 1}</span>
                <h3>{bonus.title}</h3>
                <p>{bonus.description}</p>
              </div>
              <div className="home-bonuses__illustration"><Sparks flip /><img src={bonus.image} alt="" loading="lazy" /></div>
            </li>
          ))}
        </ol>
        <div className="home-bonuses__value">
          <div className="home-bonuses__price">Esses 4 bônus somam<strong><s>R$ 164,00</s></strong></div>
          <img src={presente.url} alt="" loading="lazy" />
          <p>E HOJE SÃO SEUS<br />SEM CUSTO ADICIONAL!</p>
        </div>
      </div>
    </section>
  );
}