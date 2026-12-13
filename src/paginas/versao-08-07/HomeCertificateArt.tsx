import { BadgeCheck, Award, FileText, Gem, GraduationCap, Linkedin } from "lucide-react";
import "./home-certificate.css";

const items = [
  { Icon: BadgeCheck, text: <>Certificado digital válido em todo o Brasil</> },
  { Icon: Linkedin, text: <>Pronto para anexar no <b>LinkedIn</b></>, li: true },
  { Icon: FileText, text: <>Ideal para o seu currículo</> },
  { Icon: Gem, text: <>Modelo profissional e elegante</> },
];

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 30 40" className={flip ? "home-cert__sparks home-cert__sparks--flip" : "home-cert__sparks"} aria-hidden="true">
    <path d="M6 6 L22 14 M3 21 L24 21 M6 36 L22 28" />
  </svg>
);

const HomeCertificateArt = () => (
  <section className="home-cert" aria-labelledby="home-cert-title">
    <div className="home-cert__inner">
      <div className="home-cert__badge-row">
        <Sparks /><span className="home-cert__badge"><Award aria-hidden="true" />Certificado</span><Sparks flip />
      </div>
      <h2 id="home-cert-title">Conclua o curso e receba seu<mark>Certificado de Conclusão</mark></h2>
      <div className="home-cert__body">
        <img className="home-cert__image" src="/images/home-certificado-arte.jpg" width={438} height={317} alt="Exemplo do certificado de Formação em Informática Profissional, 120 horas" loading="lazy" />
        <ul className="home-cert__list">
          {items.map(({ Icon, text, li }, i) => (
            <li key={i}><span className={li ? "home-cert__icon home-cert__icon--li" : "home-cert__icon"}><Icon aria-hidden="true" /></span><span>{text}</span></li>
          ))}
        </ul>
      </div>
      <div className="home-cert__footer">
        <GraduationCap aria-hidden="true" />
        <p>Mais que um curso, uma conquista <u>para o seu futuro!</u></p>
      </div>
    </div>
  </section>
);

export default HomeCertificateArt;
