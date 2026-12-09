import { Check, Layers } from "lucide-react";
import "./home-content.css";

const modules = [
  { name: "Windows", icon: "windows", description: "Aprenda a utilizar o computador do zero.", color: "blue" },
  { name: "Word", icon: "word", description: "Crie e edite documentos profissionais.", color: "blue" },
  { name: "Excel", icon: "excel", description: "Organize dados, faça cálculos e crie planilhas úteis.", color: "green" },
  { name: "PowerPoint", icon: "powerpoint", description: "Crie apresentações incríveis e profissionais.", color: "orange" },
  { name: "Internet e E-mail", icon: "internet", description: "Navegue com segurança, faça pesquisas e use o e-mail no dia a dia.", color: "purple" },
  { name: "Digitação", icon: "digitacao", description: "Digite com mais rapidez, precisão e confiança.", color: "pink" },
];

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 30 32" className={`home-content__sparks${flip ? " home-content__sparks--flip" : ""}`} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="m5 5 9 6M3 17h12M5 29l9-6" />
    </g>
  </svg>
);

export default function HomeContentArt() {
  return (
    <section className="home-content" aria-labelledby="home-content-title">
      <div className="home-content__shell">
        <header className="home-content__header">
          <div className="home-content__badge-row">
            <Sparks />
            <span className="home-content__badge"><Layers aria-hidden="true" />Conteúdo do Curso</span>
            <Sparks flip />
          </div>
          <h2 id="home-content-title">
            <span>Um curso completo e prático,</span>
            <mark>feito para você aprender de verdade!</mark>
          </h2>
          <p>Do básico ao essencial, você aprende tudo o que precisa<br className="home-content__desktop-break" /> para usar o computador no dia a dia, no trabalho e nos estudos.</p>
        </header>

        <ol className="home-content__grid">
          {modules.map((module, index) => (
            <li key={module.icon} className={`home-content__card home-content__card--${module.color}`}>
              <div className="home-content__card-heading">
                <img src={`/images/home-conteudo-${module.icon}.png`} alt="" width="54" height="48" loading="lazy" />
                <h3><small>Módulo {index + 1}</small>{module.name}</h3>
              </div>
              <p>{module.description}</p>
              <svg className="home-content__wave" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 2Q45-2 95 6T200 1V16H0Z" fill="currentColor" /></svg>
            </li>
          ))}
        </ol>

        <div className="home-content__benefits">
          <img src="/images/home-conteudo-notebook.png" alt="Notebook exibindo a área de trabalho do Windows" width="219" height="131" loading="lazy" />
          <ul>
            <li><Check aria-hidden="true" /><span>Mais de <strong>90 videoaulas</strong></span></li>
            <li><Check aria-hidden="true" /><span>Atividades <strong>práticas</strong></span></li>
            <li><Check aria-hidden="true" /><span>Apostila em <strong>PDF</strong></span></li>
            <li><Check aria-hidden="true" /><span>Certificado de <strong>120 horas</strong></span></li>
          </ul>
          <Sparks flip />
        </div>
      </div>
    </section>
  );
}