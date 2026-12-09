import { useState } from "react";
import { Award, ChevronDown, CreditCard, Headset, MessageCircleQuestion, MessagesSquare, Monitor, PlayCircle, RotateCcw, Users, Wifi } from "lucide-react";
import photo from "./home-contato-professora.asset.json";
import "./home-questions-contact.css";

const questions = [
  { icon: Monitor, q: "O curso é realmente para iniciantes?", a: "Sim! O curso foi desenvolvido especialmente para quem está começando do zero ou tem pouca experiência com o computador. Eu explico tudo passo a passo, com uma linguagem simples e prática." },
  { icon: PlayCircle, q: "Por quanto tempo terei acesso?", a: "O acesso é vitalício. Você pode estudar no seu ritmo e rever as aulas sempre que precisar." },
  { icon: Users, q: "Preciso instalar algum programa no meu computador?", a: "Para praticar algumas aulas, você vai usar os programas ensinados no curso. A professora orienta você passo a passo, sem complicação." },
  { icon: CreditCard, q: "Quais são as formas de pagamento?", a: "Você pode consultar as formas de pagamento disponíveis na página de compra da Hotmart e escolher a melhor para você." },
  { icon: Wifi, q: "Como eu acesso o curso após a compra?", a: "Após a aprovação do pagamento, você recebe no seu e-mail os dados para entrar na área do aluno e começar as aulas." },
  { icon: Award, q: "O curso tem certificado?", a: "Sim! O curso tem certificado digital de conclusão, para você incluir no seu currículo e no LinkedIn." },
  { icon: Headset, q: "Terei suporte se tiver dúvidas?", a: "Sim! Você pode tirar suas dúvidas diretamente com a professora pelo WhatsApp e pela área do aluno." },
  { icon: RotateCcw, q: "E se eu não ficar satisfeito?", a: "Você tem 7 dias para testar o curso. Se não gostar, é só solicitar a devolução e você recebe 100% do valor pago." },
];

const Sparks = ({ flip = false }: { flip?: boolean }) => <svg className={`home-help__sparks ${flip ? "home-help__sparks--flip" : ""}`} viewBox="0 0 30 40" aria-hidden="true"><path d="M8 5 20 13 M3 22 18 23 M9 37 20 30" /></svg>;

const WhatsIcon = () => <svg viewBox="0 0 32 32" aria-hidden="true" className="home-help__whats-icon"><path d="M16 3a13 13 0 0 0-11.3 19.4L3 29l6.8-1.7A13 13 0 1 0 16 3Z" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M11 9c-.6-.2-1.4.2-1.7 1-.8 2 .4 5 3.2 7.8 2.9 2.9 6.2 4 8.1 2.9.8-.4 1.2-1.6 1-2.1l-3-1.5c-.5-.2-.8.8-1.4 1.1-.6.2-1.9-.6-3-1.7-1.1-1.2-1.8-2.3-1.5-2.9.2-.5 1.2-1 1-1.5Z" fill="currentColor" /></svg>;

type Props = { whatsLink: string; onWhatsClick: () => void };

const HomeQuestionsContactArt = ({ whatsLink, onWhatsClick }: Props) => {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="home-help">
    <section className="home-help__faq" aria-labelledby="home-help-faq-title">
      <div className="home-help__heading">
        <Sparks /><MessageCircleQuestion aria-hidden="true" className="home-help__question-icon" />
        <div><h2 id="home-help-faq-title">Perguntas <strong>Frequentes</strong></h2><p>Tire aqui as principais dúvidas sobre o curso.</p></div><Sparks flip />
      </div>
      <div className="home-help__questions">
        {[0, 4].map(start => <div className="home-help__column" key={start}>
          {questions.slice(start, start + 4).map(({ icon: Icon, q, a }, offset) => {
            const index = start + offset;
            return <div className={`home-help__question ${open === index ? "home-help__question--open" : ""}`} key={q}>
              <h3><button id={`home-help-question-${index}`} aria-expanded={open === index} aria-controls={`home-help-answer-${index}`} onClick={() => setOpen(open === index ? null : index)}><Icon aria-hidden="true" /><span>{q}</span><ChevronDown aria-hidden="true" className="home-help__chevron" /></button></h3>
              <div id={`home-help-answer-${index}`} role="region" aria-labelledby={`home-help-question-${index}`} hidden={open !== index} className="home-help__answer">{a}</div>
            </div>;
          })}
        </div>)}
      </div>
      <div className="home-help__support-strip"><Headset aria-hidden="true" /><div><h3>Ainda tem alguma dúvida?</h3><p>Fale diretamente comigo pelo WhatsApp.<br />Será um prazer te ajudar!</p></div><a className="home-help__button" href={whatsLink} onClick={onWhatsClick} target="_blank" rel="noopener noreferrer"><WhatsIcon />Falar com a Professora</a></div>
    </section>

    <section className="home-help__contact" aria-labelledby="home-help-contact-title">
      <img src={photo.url} width="139" height="222" alt="Professora Elisa sorrindo à mesa com seu notebook" loading="lazy" className="home-help__photo" />
      <div className="home-help__contact-copy">
        <div className="home-help__contact-heading"><Sparks /><h2 id="home-help-contact-title"><MessagesSquare aria-hidden="true" />Fale com a professora</h2><Sparks flip /></div>
        <div className="home-help__human-card"><span className="home-help__whats-badge"><WhatsIcon /></span><p>Tire suas dúvidas e receba <mark>suporte humano</mark> pelo WhatsApp.</p></div>
        <a className="home-help__button home-help__button--contact" href={whatsLink} onClick={onWhatsClick} target="_blank" rel="noopener noreferrer"><WhatsIcon /><span>Falar com a professora<br />pelo WhatsApp</span></a>
      </div>
    </section>
  </div>;
};

export default HomeQuestionsContactArt;