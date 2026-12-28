import { useEffect, useRef, useState, type ReactNode } from "react";
import { ShieldCheck, Lock, CheckCircle2, Monitor, ArrowRight, Infinity as InfinityIcon, ChevronDown, Play, Pause, Volume2, Smartphone, ThumbsUp, Heart, Gift } from "lucide-react";
import { openCheckout } from "./checkout";
import { HomeBonuses } from "./HomeBonuses";
import { HomeWhatsAppButton } from "./HomeWhatsAppButton";
import certificado from "@/versoes/v2109/assets/certificado-exemplo.png";
import whatsappTestimonial1 from "@/versoes/v2109/assets/whatsapp-testimonial-1.png";
import whatsappTestimonial2 from "@/versoes/v2109/assets/whatsapp-testimonial-2.png";
import fbAvatar1 from "@/versoes/v2109/assets/avatar-1.jpg";
import fbAvatar2 from "@/versoes/v2109/assets/avatar-2.jpg";
import fbAvatar3 from "@/versoes/v2109/assets/avatar-3.jpg";
import fbAvatar4 from "@/versoes/v2109/assets/avatar-4.jpg";
import fbAvatar5 from "@/versoes/v2109/assets/avatar-5.jpg";
import fbAvatar6 from "@/versoes/v2109/assets/avatar-6.jpg";
import fbAvatar7 from "@/versoes/v2109/assets/avatar-7.jpg";
import fbAvatar8 from "@/versoes/v2109/assets/avatar-8.jpg";

const CTA = ({ children = "Quero aprender informática agora", size = "lg", subtle = false }: any) => (
  <button
    onClick={() => openCheckout()}
    className={`group inline-flex items-center justify-center gap-2 md:gap-1.5 bg-green-600 hover:bg-green-700 active:scale-[.99] text-white font-extrabold rounded-2xl shadow-lg shadow-green-600/20 transition-all whitespace-normal w-full ${
      size === "lg" ? "text-base md:text-xl px-5 py-4 md:px-10 md:py-5" : "text-sm md:text-lg px-4 py-3 md:px-6 md:py-3"
    } ${subtle ? "bg-green-600/95" : ""}`}
  >
    <Monitor className="w-5 h-5 md:w-5 md:h-5 shrink-0" />
    <span>{children}</span>
  </button>
);

const Method = () => {
  const steps = [
    {
      n: "1",
      t: "Assiste a aula curta",
      d: "Cada aula tem entre 5 e 15 minutos. Você assiste no computador, quando quiser.",
    },
    {
      n: "2",
      t: "Faz junto comigo",
      d: "Você abre o computador e vai clicando junto. Eu mostro cada passo, sem pular nada.",
    },
    {
      n: "3",
      t: "Pratica no seu dia a dia",
      d: "Em poucos dias você já tá enviando e-mail, usando Word e mexendo na internet sem medo.",
    },
  ];
  return (
    <section className="py-4 md:py-6 bg-blue-600 text-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-5">
          <h2 className="text-2xl md:text-4xl font-black mb-3">Como funciona — em 3 passos simples</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Sem complicação, sem termos técnicos. Só você, o computador e eu te guiando.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-full bg-white text-blue-600 font-black text-xl flex items-center justify-center mb-4">
                {s.n}
              </div>
              <h3 className="text-xl font-bold mb-2">{s.t}</h3>
              <p className="text-blue-50 text-sm leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const audioTestimonials = [
  { name: "Antonio", description: "Depoimento sobre sua experiência com o curso", audioSrc: "/audio/antonio-1.ogg" },
  { name: "Antonio", description: "Continuação do depoimento", audioSrc: "/audio/antonio-2.ogg" },
  { name: "Amanda", description: "Como o curso transformou sua rotina", audioSrc: "/audio/amanda.mp4" },
  { name: "Vanderlei", description: "Superou as dificuldades com tecnologia", audioSrc: "/audio/vanderlei.ogg" },
  { name: "Bruna", description: "Gratidão pelo aprendizado", audioSrc: "/audio/bruna.aac" },
];

const whatsappScreenshots = [
  { image: whatsappTestimonial1, description: "Mãe de aluna elogiando o curso e voltando para comprar outro" },
  { image: whatsappTestimonial2, description: "Aluno Roberto agradecendo pela didática das aulas de planilha" },
];

const fbAvatars = [fbAvatar1, fbAvatar2, fbAvatar3, fbAvatar4, fbAvatar5, fbAvatar6, fbAvatar7, fbAvatar8];

const facebookComments = [
  {
    name: "Luciana M.",
    text: "Professora maravilhosa! Aprendi em 1 semana o que não consegui em meses 🙌",
    time: "2 h",
    likes: 14,
    hasHeart: true,
  },
  {
    name: "Tereza S.",
    text: "Tô conseguindo usar o computador sozinha, muito obrigada! 😍",
    time: "5 h",
    likes: 23,
    hasHeart: false,
  },
  {
    name: "Carlos A.",
    text: "Melhor investimento que fiz! Já indiquei pra toda família",
    time: "1 d",
    likes: 8,
    hasHeart: false,
  },
  {
    name: "Juliana R.",
    text: "Ganhei uma promoção no trabalho por causa do curso! 🎉",
    time: "3 d",
    likes: 31,
    hasHeart: true,
  },
  {
    name: "Marcos V.",
    text: "Achei que era difícil mas a didática é perfeita, parabéns!",
    time: "1 sem",
    likes: 12,
    hasHeart: false,
  },
  {
    name: "Patrícia S.",
    text: "Minha mãe de 62 anos aprendeu! Recomendo demais 👏",
    time: "1 sem",
    likes: 19,
    hasHeart: true,
  },
  {
    name: "Roberto L.",
    text: "Finalmente consigo fazer planilhas no trabalho. Obrigado! 💪",
    time: "2 sem",
    likes: 7,
    hasHeart: false,
  },
  {
    name: "Maria G.",
    text: "Com 68 anos aprendi a mexer no computador. Deus abençoe! 🙏",
    time: "3 sem",
    likes: 42,
    hasHeart: true,
  },
];

const AudioPlayerLight = ({ testimonial }: { testimonial: (typeof audioTestimonials)[0] }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current && !hasError) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => setHasError(true));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const handleError = () => {
    setHasError(true);
    setIsPlaying(false);
  };

  return (
    <div
      className={`bg-white border rounded-xl p-4 transition-all ${hasError ? "border-red-300 opacity-50" : "border-slate-200 hover:border-blue-300 shadow-sm"}`}
    >
      <audio
        ref={audioRef}
        src={testimonial.audioSrc}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={handleError}
        preload="none"
      />
      <div className="flex items-center gap-3">
        <button
          onClick={togglePlay}
          disabled={hasError}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-transform shadow-md ${hasError ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:scale-105"}`}
        >
          {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5" />}
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-slate-900 font-semibold text-sm">{testimonial.name}</span>
            <Volume2 className="w-3 h-3 text-blue-600" />
          </div>
          <p className="text-slate-500 text-xs mb-2">{hasError ? "Áudio não disponível" : testimonial.description}</p>
          <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 transition-all duration-100" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const SocialProof = () => {
  return (
    <section className="py-4 md:py-6 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-4 border border-slate-200 rounded-full px-5 py-2 bg-slate-50">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-2">
                {fbAvatars.slice(0, 5).map((av, i) => (
                  <img key={i} src={av} alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <span className="text-slate-900 text-sm font-bold ml-1">+15.000 alunos</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-amber-400 text-lg">
                  ★
                </span>
              ))}
              <span className="text-slate-900 text-sm font-semibold ml-1">4.9/5</span>
            </div>
          </div>

          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-3 leading-tight">
            Veja o que dizem os alunos que <span className="text-blue-600">saíram do zero</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-3xl mx-auto font-medium">
            Histórias reais de pessoas que{" "}
            <span className="text-slate-900 font-bold">não sabiam nem ligar o computador</span> — e hoje usam com total
            confiança
          </p>
        </div>

        {/* WhatsApp + Audios */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-5">
          {/* WhatsApp Screenshots */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold text-slate-900">Prints de Conversas</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {whatsappScreenshots.map((screenshot, index) => (
                <div key={index} className="bg-slate-100 rounded-xl p-1.5 shadow-lg border border-slate-200">
                  <div className="bg-slate-200 rounded-t-lg pt-1.5 pb-0.5 px-3">
                    <div className="flex items-center justify-center">
                      <div className="w-10 h-0.5 bg-slate-400 rounded-full"></div>
                    </div>
                  </div>
                  <img
                    src={screenshot.image}
                    alt={screenshot.description}
                    className="w-full h-auto rounded-b-md"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Audio Players */}
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-4">
              <Volume2 className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-bold text-slate-900">Áudios de Alunos</h3>
            </div>
            <div className="space-y-3">
              {audioTestimonials.map((testimonial, index) => (
                <AudioPlayerLight key={index} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </div>

        {/* Highlight phrase */}
        <div className="text-center my-4 max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl font-black text-slate-900 leading-snug">
            Se essas pessoas conseguiram, <span className="text-green-600">você também consegue.</span>
            <br />
            <span className="text-slate-500 font-medium text-lg md:text-xl">Mesmo começando do zero.</span>
          </p>
        </div>

        {/* Facebook-style comments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 max-w-6xl mx-auto mb-5">
          {facebookComments.map((comment, index) => (
            <div key={index} className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm">
              <div className="flex gap-2">
                <img
                  src={fbAvatars[index % fbAvatars.length]}
                  alt=""
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0 blur-[3px]"
                />
                <div className="flex-1 min-w-0">
                  <div className="bg-slate-100 rounded-2xl px-3 py-2">
                    <p className="text-slate-900 text-xs font-semibold leading-none mb-1 blur-[3px] select-none">
                      {comment.name}
                    </p>
                    <p className="text-slate-700 text-xs leading-relaxed">{comment.text}</p>
                  </div>
                  <div className="flex items-center gap-3 mt-1 px-2">
                    <span className="text-[11px] text-slate-400">{comment.time}</span>
                    <span className="text-[11px] text-slate-500 font-medium cursor-pointer hover:underline">
                      Curtir
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium cursor-pointer hover:underline">
                      Responder
                    </span>
                    {comment.likes > 0 && (
                      <span className="ml-auto text-[11px] text-slate-400 flex items-center gap-0.5">
                        <span className="flex items-center -space-x-1">
                          <span className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center z-10">
                            <ThumbsUp className="w-2.5 h-2.5 text-white fill-white" />
                          </span>
                          {comment.hasHeart && (
                            <span className="w-4 h-4 rounded-full bg-red-500 flex items-center justify-center z-0">
                              <Heart className="w-2.5 h-2.5 text-white fill-white" />
                            </span>
                          )}
                        </span>
                        {comment.likes}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <h3 className="text-2xl md:text-3xl font-black text-slate-900">Eu também quero aprender!</h3>
          <CTA>Quero aprender sem medo!</CTA>
          <p className="text-slate-500 text-sm flex items-center justify-center gap-2">
            <Lock className="w-4 h-4 text-green-600" /> Pagamento seguro · Garantia de 7 dias · Acesso imediato
          </p>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Certificate ─────────────────────────
const Certificate = () => (
  <section className="py-4 md:py-6 bg-slate-50">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <img
          src={certificado}
          alt="Certificado de conclusão"
          className="rounded-2xl shadow-xl border border-slate-200"
        />
        <div>
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
            BÔNUS
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-4">Você sai com certificado de conclusão</h2>
          <p className="text-slate-700 text-base md:text-lg mb-6">
            Ao terminar o curso, você recebe um certificado digital pra anexar no currículo, no LinkedIn ou pra mostrar
            pra família que <strong>você conseguiu</strong>.
          </p>
          <ul className="space-y-2 mb-6">
            {[
              "Certificado digital válido em todo Brasil",
              "Pronto pra anexar no currículo",
              "Modelo profissional e elegante",
            ].map((x) => (
              <li key={x} className="flex items-center gap-2 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                {x}
              </li>
            ))}
          </ul>
          <CTA size="md">Quero meu certificado!</CTA>
        </div>
      </div>
    </div>
  </section>
);

// ───────────────────────── Pricing ─────────────────────────
const Pricing = () => (
  <section id="oferta" className="py-4 md:py-6 bg-gradient-to-b from-blue-600 to-blue-700 text-white">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="text-center mb-8">
        <span className="inline-block bg-yellow-400 text-blue-900 text-xs font-black px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">
          Oferta especial • 40% OFF
        </span>
        <h2 className="text-3xl md:text-5xl font-black mb-3">Garanta sua vaga hoje</h2>
        <p className="text-blue-100 text-base md:text-lg">Acesso vitalício • Comece agora mesmo</p>
      </div>

      <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-6 md:p-10 border-4 border-yellow-400">
        <h3 className="text-xl md:text-2xl font-black text-center mb-2">Curso Completo de Informática</h3>
        <p className="text-center text-slate-500 text-sm mb-6">+90 videoaulas • 6 módulos • Acesso vitalício</p>

        <div className="bg-slate-50 rounded-2xl p-6 text-center mb-6">
          <p className="text-slate-500 line-through text-lg md:text-xl mb-1">De R$ 497,00</p>
          <p className="text-sm text-slate-600 font-semibold mb-1">por apenas</p>
          <p className="text-5xl md:text-7xl font-black text-green-600 leading-none">R$ 297</p>
          <p className="text-amber-600 font-bold text-sm md:text-base mt-2 flex items-center justify-center gap-1.5">
            <Gift className="w-4 h-4" /> Hoje você leva 4 bônus exclusivos
          </p>
          <p className="text-lg text-slate-700 mt-2">à vista</p>
          <p className="text-base text-slate-600 mt-1">
            ou <strong className="text-slate-900">12x de R$ 30,72</strong> no cartão
          </p>
        </div>

        <ul className="space-y-3 mb-6">
          {[
            "+90 videoaulas passo a passo",
            "Coleção de Guias Práticos Ilustrados de presente",
            "Acesso vitalício — assiste quantas vezes quiser",
            "Certificado de conclusão",
            "Suporte direto com a professora",
            "Atualizações gratuitas pra sempre",
            "Acesso às aulas pelo computador",
          ].map((x) => (
            <li key={x} className="flex items-start gap-3 text-slate-800 font-medium">
              <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
              {x}
            </li>
          ))}
        </ul>

        <CTA>Quero aproveitar o desconto!</CTA>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-5 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-green-600" /> Pagamento 100% seguro
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-green-600" /> 7 dias de garantia
          </span>
        </div>
      </div>
    </div>
  </section>
);

// ───────────────────────── Guarantee ─────────────────────────
const GuaranteeBlock = () => (
  <section className="py-4 md:py-6 bg-white">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="bg-green-50 border-2 border-green-600 rounded-3xl p-6 md:p-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-600 mb-5">
          <ShieldCheck className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-3">Garantia incondicional de 7 dias</h2>
        <p className="text-slate-700 text-base md:text-lg leading-relaxed">
          Faça sua matrícula hoje, assista as aulas, teste o método. Se em <strong>7 dias</strong> você achar que o
          curso não é pra você — por qualquer motivo — <strong>devolvemos 100% do seu dinheiro</strong>. Sem perguntas,
          sem burocracia. <strong>O risco é todo nosso.</strong>
        </p>
      </div>
    </div>
  </section>
);

// ───────────────────────── FAQ ─────────────────────────
const FAQ = () => {
  const [open, setOpen] = useState<number | null>(0);
  const faqs = [
    {
      q: "Eu nunca mexi num computador. Vou conseguir mesmo?",
      a: "Sim! O curso foi feito justamente pra quem está começando do zero. A professora explica passo a passo, com linguagem simples, sem termos técnicos. +15.000 alunos já provaram que funciona.",
    },
    {
      q: "Quanto tempo leva pra concluir?",
      a: "Você aprende no seu ritmo. Em média os alunos terminam em 30 a 60 dias dedicando 20-30 min por dia. Mas como o acesso é vitalício, você tem o tempo que precisar.",
    },
    {
      q: "Em quanto tempo recebo o acesso?",
      a: "Na hora. Logo após o pagamento aprovado você recebe os dados de acesso no seu e-mail.",
    },
    {
      q: "Como funciona a garantia?",
      a: "Você tem 7 dias pra testar o curso. Se não gostar, é só mandar um e-mail e devolvemos 100% do valor. Sem perguntas.",
    },
    {
      q: "O certificado é válido?",
      a: "Sim. É um certificado digital de conclusão, aceito em todo o Brasil pra anexar em currículos, LinkedIn e processos seletivos.",
    },
    {
      q: "E se eu travar numa aula? Tem suporte?",
      a: "Tem sim. Você pode tirar dúvidas direto com a professora pelo WhatsApp e pela área do aluno.",
    },
  ];
  return (
    <section className="py-4 md:py-6 bg-slate-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl md:text-4xl font-black text-center text-slate-900 mb-5">Perguntas frequentes</h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-3 p-5 text-left"
              >
                <span className="font-bold text-slate-900">{f.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && <div className="px-5 pb-5 text-slate-700 leading-relaxed">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Final CTA ─────────────────────────
const FinalCTA = () => (
  <section className="py-4 md:py-6 bg-slate-900 text-white">
    <div className="container mx-auto px-4 max-w-3xl text-center">
      <InfinityIcon className="w-12 h-12 text-green-400 mx-auto mb-4" />
      <h2 className="text-3xl md:text-5xl font-black mb-4">Pare de depender dos outros pra usar o computador</h2>
      <p className="text-slate-300 text-base md:text-lg mb-8 max-w-2xl mx-auto">
        Em poucas semanas você vai olhar pra trás e não vai acreditar como era difícil antes. Sua vida fica mais leve,
        mais independente. <strong className="text-white">Hoje é o dia.</strong>
      </p>
      <CTA>Quero começar agora!</CTA>
      <p className="text-xs text-slate-400 mt-4">Pagamento seguro • 7 dias de garantia • Acesso imediato</p>
    </div>
  </section>
);

// ───────────────────────── Footer ─────────────────────────
const Footer = () => (
  <footer className="bg-slate-950 text-slate-400 py-10 text-center text-xs">
    <div className="container mx-auto px-4">
      <p className="font-bold text-slate-300 mb-2">Informática na Prática LTDA</p>
      <p className="mb-1">© 2026 — Todos os direitos reservados</p>
      <p className="mb-3 text-slate-500">CNPJ: 32.373.460/0001-51</p>
      <div className="flex justify-center gap-4">
        <a href="/termos-de-uso" className="hover:text-white">
          Termos de Uso
        </a>
        <a href="/politica-de-privacidade" className="hover:text-white">
          Privacidade
        </a>
      </div>
    </div>
  </footer>
);

// ───────────────────────── Sticky Mobile CTA ─────────────────────────
// Aparece só depois que a pessoa viu a primeira oferta inteira (preço e garantia)
// e some enquanto o presente está aberto, para não disputar o clique.
// O WhatsApp flutuante acompanha: fica embaixo no começo, sobe junto com a barra
// e também some enquanto o presente está aberto.
const useFloatingState = () => {
  const [state, setState] = useState({ seenOffer: false, giftOpen: false });
  useEffect(() => {
    const check = () => {
      const offer = document.getElementById("primeiro-valor");
      const giftOpen = !!document.querySelector("#hp-guides.is-open");
      const seenOffer = !!offer && offer.getBoundingClientRect().bottom <= window.innerHeight;
      setState((prev) => (prev.seenOffer === seenOffer && prev.giftOpen === giftOpen ? prev : { seenOffer, giftOpen }));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    const gift = document.getElementById("hp-guides");
    const observer = gift ? new MutationObserver(check) : null;
    if (gift) observer!.observe(gift, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      observer?.disconnect();
    };
  }, []);
  return state;
};

const StickyMobile = ({ visible }: { visible: boolean }) => {
  if (!visible) return null;
  return (
    <div data-testid="hp-home-fixed-bar" className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-2 py-3 shadow-2xl">
      <button
        onClick={() => openCheckout()}
        className="w-full bg-green-600 active:scale-[.99] text-white font-extrabold px-2 py-4 rounded-xl flex items-center justify-center gap-1.5 [font-size:min(5vw,24px)] leading-[1.15] whitespace-nowrap"
      >
        <Monitor className="h-[1.05em] w-[1.05em] shrink-0" strokeWidth={2.5} />
        <span>Quero aprender informática!</span>
        <ArrowRight className="h-[1.05em] w-[1.05em] shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </button>
    </div>
  );
};

const FloatingControls = () => {
  const { seenOffer, giftOpen } = useFloatingState();
  const barVisible = seenOffer && !giftOpen;
  return (
    <>
      <StickyMobile visible={barVisible} />
      {!giftOpen && <HomeWhatsAppButton raised={barVisible} />}
    </>
  );
};

export const HomeBelowInstructor = ({ courseContent }: { courseContent?: ReactNode }) => (
  <div className="hp-home-below bg-white text-slate-900">
    <SocialProof />
    <Method />
    {courseContent}
    <section className="py-4 md:py-6 bg-slate-50">
      <div className="container mx-auto px-4"><HomeBonuses variant="light" /></div>
    </section>
    <Certificate />
    <Pricing />
    <GuaranteeBlock />
    <FAQ />
    <FinalCTA />
    <Footer />
    <FloatingControls />
  </div>
);
