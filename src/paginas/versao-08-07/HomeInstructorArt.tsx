import { GraduationCap, Heart, Laptop, Target, Users } from "lucide-react";
import "./home-instructor.css";

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg
    viewBox="0 0 34 40"
    className={`home-instructor__sparks ${flip ? "home-instructor__sparks--flip" : ""}`}
    aria-hidden="true"
  >
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      <path d="M25 5 L31 0" />
      <path d="M23 19 L33 17" />
      <path d="M25 32 L31 38" />
    </g>
  </svg>
);

const credentials = [
  {
    icon: Laptop,
    title: "+20 anos",
    lines: ["de experiência"],
  },
  {
    icon: Users,
    title: "+15.000",
    lines: ["alunos"],
  },
  {
    icon: Target,
    title: "Método simples",
    lines: ["e passo a passo"],
  },
  {
    icon: Heart,
    title: "Ensino com",
    lines: ["paciência e no", "seu ritmo"],
  },
];

const HomeInstructorArt = () => (
  <section className="home-instructor" aria-labelledby="home-instructor-title">
    <div className="home-instructor__frame">
      <div className="home-instructor__badge-row">
        <p className="home-instructor__badge">
          <GraduationCap aria-hidden="true" />
          <span>Quem vai te ensinar</span>
        </p>
        <Sparks />
      </div>

      <div className="home-instructor__layout">
        <div className="home-instructor__photo-column">
          <img
            src="/images/home-professora-elisa-arte.jpg"
            alt="Professora Elisa sorrindo, com o selo dourado: mais de 15 mil alunos já aprenderam comigo"
            className="home-instructor__photo"
            width="231"
            height="425"
            loading="lazy"
          />
        </div>

        <div className="home-instructor__content">
          <h2 id="home-instructor-title" className="home-instructor__title">
            <span>Oi, eu sou a</span>
            <strong>Professora Elisa</strong>
            <svg viewBox="0 0 260 14" className="home-instructor__title-underline" aria-hidden="true">
              <path d="M5 10 Q130 0 255 7" fill="none" stroke="currentColor" strokeLinecap="round" />
            </svg>
          </h2>

          <p className="home-instructor__bio">
            Há mais de 20 anos ensino informática, com um método simples, prático e acolhedor, que já ajudou mais de{" "}
            <mark>15 mil alunos</mark> a perderem o medo do computador e a ganhar confiança.
          </p>

          <div className="home-instructor__credentials" aria-label="Experiência e forma de ensinar da professora">
            {credentials.map(({ icon: Icon, title, lines }) => (
              <div className="home-instructor__credential" key={title}>
                <Icon aria-hidden="true" />
                <p>
                  <strong>{title}</strong>
                  {lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <blockquote className="home-instructor__quote">
        <span className="home-instructor__quote-mark" aria-hidden="true">“</span>
        <p>
          Eu explico cada clique como se estivesse<br className="home-instructor__quote-break" /> do seu lado, com calma e sem complicação.”
        </p>
        <svg viewBox="0 0 260 14" className="home-instructor__quote-underline" aria-hidden="true">
          <path d="M5 10 Q130 0 255 7" fill="none" stroke="currentColor" strokeLinecap="round" />
        </svg>
      </blockquote>
    </div>
  </section>
);

export default HomeInstructorArt;
