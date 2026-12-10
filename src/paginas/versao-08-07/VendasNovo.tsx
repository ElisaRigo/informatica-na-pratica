import "./home-harmony.css";
import { useEffect, useLayoutEffect, useState, useRef } from "react";
import ImageHero from "./ImageHero";
import "./home-art.css";
import "./topo.css";
import ArtHero from "./ArtHero";
import { DepoimentosArte } from "./DepoimentosArte";
import HomeValueArt from "./HomeValueArt";
import HomeInstructorArt from "./HomeInstructorArt";
import HomeHowItWorksArt from "./HomeHowItWorksArt";
import HomeContentArt from "./HomeContentArt";
import HomeBonusesArt from "./HomeBonusesArt";
import HomeSecondValueArt from "./HomeSecondValueArt";
import HomeGuaranteeArt from "./HomeGuaranteeArt";
import HomeCertificateArt from "./HomeCertificateArt";
import HomeProofArt from "./HomeProofArt";
import HomeTransformationArt from "./HomeTransformationArt";
import HomeQuestionsContactArt from "./HomeQuestionsContactArt";
import HomeFinalArt from "./HomeFinalArt";
import { finishInitialHome } from "./initial-home-handoff";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Lock,
  CheckCircle2,
  Star,
  Clock,
  Award,
  Users,
  PlayCircle,
  Monitor,
  Mail,
  FileText,
  Globe,
  Presentation,
  Keyboard,
  Sparkles,
  GraduationCap,
  BookOpen,
  HeartHandshake,
  Infinity as InfinityIcon,
  ChevronDown,
  ArrowRight,
  Play,
  Pause,
  Volume2,
  Smartphone,
  ThumbsUp,
  Heart,
  Headphones,
} from "lucide-react";
import logoBlue from "@/versoes/v0607/assets/logo-blue.png";
import elisaTeaching from "@/versoes/v0607/assets/elisa-teaching.jpg";
import heroCover from "@/versoes/v0607/assets/hero-video-cover-home.jpg";
const homeVideoThumb = "/images/capa-primeiro-video-08-07.jpg";
import certificado from "@/versoes/v0607/assets/certificado-exemplo.png";
const aulaGratisThumb = "/images/capa-segunda-aula.jpg";
import freeClassThumb from "@/versoes/v0607/assets/aprenda-comigo-thumb.jpg";
import avatar1 from "@/versoes/v0607/assets/testimonial-new-1.jpg";
import avatar2 from "@/versoes/v0607/assets/testimonial-new-2.jpg";
import avatar3 from "@/versoes/v0607/assets/testimonial-new-3.jpg";
import avatar4 from "@/versoes/v0607/assets/testimonial-new-4.jpg";
import avatar5 from "@/versoes/v0607/assets/testimonial-new-5.jpg";
import whatsappTestimonial1 from "@/versoes/v0607/assets/whatsapp-testimonial-1.png";
import whatsappTestimonial2 from "@/versoes/v0607/assets/whatsapp-testimonial-2.png";
import fbAvatar1 from "@/versoes/v0607/assets/avatar-1.jpg";
import fbAvatar2 from "@/versoes/v0607/assets/avatar-2.jpg";
import fbAvatar3 from "@/versoes/v0607/assets/avatar-3.jpg";
import fbAvatar4 from "@/versoes/v0607/assets/avatar-4.jpg";
import fbAvatar5 from "@/versoes/v0607/assets/avatar-5.jpg";
import fbAvatar6 from "@/versoes/v0607/assets/avatar-6.jpg";
import fbAvatar7 from "@/versoes/v0607/assets/avatar-7.jpg";
import fbAvatar8 from "@/versoes/v0607/assets/avatar-8.jpg";

import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import { HeroBonuses } from "@/versoes/v0607/components/aprender/HeroBonuses";
import { QuizIdentificacao } from "@/versoes/v0607/components/aprender/QuizIdentificacao";

const openCheckout = () => openHotmartCheckout();

// ───────────────────────── CTA Button ─────────────────────────
const CTA = ({ children = "Começar o curso", icon: Icon = Monitor }: any) => (
  <Button
    data-home-checkout-trigger
    onClick={openCheckout}
    className="versao0807-cta w-full h-auto whitespace-normal font-extrabold rounded-xl active:scale-[.99]"
  >
    <Icon aria-hidden="true" className="versao0807-cta-icon" />
    <span>{children}</span>
  </Button>
);

// ───────────────────────── Countdown ─────────────────────────
const useCountdown = () => {
  const [t, setT] = useState({ h: 23, m: 47, s: 12 });
  useEffect(() => {
    const id = setInterval(() => {
      setT(({ h, m, s }) => {
        if (s > 0) return { h, m, s: s - 1 };
        if (m > 0) return { h, m: m - 1, s: 59 };
        if (h > 0) return { h: h - 1, m: 59, s: 59 };
        return { h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`;
};

import logo from "@/versoes/v0607/assets/logo-blue.png";
import windowsIcon from "@/versoes/v0607/assets/windows-icon.png";
import wordIcon from "@/versoes/v0607/assets/word-icon.png";
import excelIcon from "@/versoes/v0607/assets/excel-icon.png";
import powerpointIcon from "@/versoes/v0607/assets/powerpoint-icon.png";
import internetIcon from "@/versoes/v0607/assets/internet-icon.png";
import typingIcon from "@/versoes/v0607/assets/typing-icon.png";

// ───────────────────────── Header ─────────────────────────
const Header = () => (
  <header className="versao0807-header">
    <div className="container mx-auto flex flex-col items-center">
      <div className="versao0807-logo">
        <img src="/images/logo-initial-home.png" alt="Informática na Prática" />
      </div>
      <p className="versao0807-brand whitespace-nowrap">
        Curso de{"\u00a0"}<span className="versao0807-blue">Informática</span>
      </p>
      <p className="versao0807-tagline whitespace-nowrap">100% ONLINE - DO ZERO - SIMPLES E FÁCIL</p>
    </div>
  </header>
);

// ───────────────────────── Hero ─────────────────────────
const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <section className="relative versao0807-hero">
      <div className="container mx-auto px-4 py-2 md:py-3">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="versao0807-headline mx-auto w-full text-center">
            <span className="versao0807-intro">Aprenda usar o</span>
            <span className="versao0807-computer versao0807-blue">Computador</span>
            <span className="versao0807-reassurance">Mesmo que você nunca tenha ligado um na vida.</span>
          </h1>

          <p className="versao0807-invitation mx-auto max-w-3xl mb-5 text-lg md:text-2xl leading-relaxed">
            Imagine usar o computador com confiança e transformar a sua rotina, sem depender de ninguém!
          </p>

          {/* Video */}
          <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-200 mb-5">
            {!isPlaying ? (
              <div data-home-video-trigger className="relative aspect-video cursor-pointer group" onClick={() => setIsPlaying(true)}>
                <img
                  src={homeVideoThumb}
                  alt="Aula demonstrativa gratuita"
                  className="w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                  width={1365}
                  height={768}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-14 h-14 md:w-16 md:h-16 text-blue-600" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="aspect-video relative">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/0kFjFZX5c9I?rel=0&modestbranding=1&controls=1&playsinline=1&iv_load_policy=3&fs=1&autoplay=1"
                  title="Aula gratuita"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <a
                  href="https://www.youtube.com/watch?v=0kFjFZX5c9I"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-2 right-2 bg-black/60 hover:bg-black/80 text-white text-[10px] md:text-xs px-2 py-1 rounded"
                ></a>
              </div>
            )}
          </div>

          <p className="text-base md:text-xl text-slate-700 max-w-3xl mx-auto mb-3">
            Em poucas aulas, você vai criar documentos e planilhas, organizar arquivos, enviar e-mails e muito mais...
          </p>

          <CTA>Sim, quero aprender!</CTA>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-4 text-xs md:text-sm text-slate-600">
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-green-600" /> Pagamento seguro
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-green-600" /> 7 dias de garantia
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-green-600" /> Acesso imediato
            </span>
          </div>

          {/* Social proof inline */}
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="flex -space-x-2">
              {[avatar1, avatar2, avatar3, avatar4, avatar5].map((a, i) => (
                <img key={i} src={a} alt="" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
              ))}
            </div>
            <div className="text-left">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600 font-medium">+15.000 alunos já aprenderam</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Identification ─────────────────────────
const Identification = () => {
  const items = [
    "Sente vergonha de pedir ajuda toda hora pro filho ou neto",
    "Tem medo de clicar em algo e estragar o computador",
    "Não sabe anexar um arquivo, enviar um e-mail ou salvar uma foto",
    "Já tentou aprender sozinho(a) no YouTube e se perdeu",
    "Precisa do computador pra trabalhar, estudar ou resolver coisas do dia a dia",
    "Quer aprender no SEU ritmo, sem pressa e sem julgamento",
  ];
  return (
    <section className="py-4 md:py-6 bg-slate-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-2xl md:text-4xl font-black text-center text-slate-900 mb-3">Esse curso é pra você se…</h2>
        <p className="text-center text-slate-600 mb-5 max-w-2xl mx-auto">
          Marque quantas você se identifica. Se for 2 ou mais, esse curso foi feito pensando exatamente em você.
        </p>
        <div className="grid md:grid-cols-2 gap-3 md:gap-4">
          {items.map((t) => (
            <div
              key={t}
              className="flex items-start gap-3 bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-blue-300 transition-colors"
            >
              <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
              <span className="text-slate-700 font-medium">{t}</span>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <CTA icon={BookOpen}>Aprender do zero!</CTA>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Aula Demonstrativa (após o Quiz) ─────────────────────────
const AulaVideo = ({ thumb, alt, id, title }: { thumb: string; alt: string; id: string; title: string }) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="home-aula relative rounded-2xl overflow-hidden shadow-xl shadow-blue-900/20 border-2 border-blue-100 bg-slate-900">
      {!playing ? (
        <button type="button" aria-label={`Assistir: ${title}`} className="block w-full aspect-video group" onClick={() => setPlaying(true)}>
          <img src={thumb} alt={alt} width={1672} height={941} className="w-full h-full object-cover transition-transform group-hover:scale-[1.02]" loading="lazy" />
        </button>
      ) : (
        <div className="aspect-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&controls=1&modestbranding=1&playsinline=1&iv_load_policy=3&fs=1&autoplay=1`}
            title={title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
};

const Sparks = ({ flip = false }: { flip?: boolean }) => (
  <svg viewBox="0 0 24 24" className={`w-5 h-5 md:w-7 md:h-7 shrink-0 ${flip ? "-scale-x-100" : ""}`} aria-hidden="true">
    <g stroke="#FACC15" strokeWidth="2.6" strokeLinecap="round">
      <line x1="20" y1="4" x2="14" y2="9" /><line x1="22" y1="13" x2="15" y2="13" /><line x1="20" y1="22" x2="14" y2="17" />
    </g>
  </svg>
);

const AulaDemonstrativa = () => {
  return (
    <section className="home-aulas py-8 md:py-12 bg-gradient-to-b from-blue-50 to-white border-t border-slate-200">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="home-aulas__head text-center mb-6 md:mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparks flip />
            <span className="inline-flex items-center gap-2 bg-[#0B2A6B] text-white text-xs md:text-sm font-black tracking-wide px-4 py-1.5 rounded-full border-2 border-yellow-400">
              <PlayCircle className="w-4 h-4 text-yellow-400" /> ASSISTA AS AULAS E CONHEÇA
            </span>
            <Sparks />
          </div>
          <h2 className="text-[min(6.6vw,40px)] font-black text-[#0B2A6B] leading-tight">
            Veja na prática como você{" "}
            <span className="relative inline-block text-blue-600">
              vai aprender!
              <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute left-0 -bottom-2 w-full h-3" aria-hidden="true">
                <path d="M3 9 Q100 1 197 7" stroke="#FACC15" strokeWidth="5" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="text-slate-700 text-base md:text-lg mt-4 max-w-xl mx-auto leading-snug">
            Assista a 2 aulas e descubra como é simples e possível aprender informática, mesmo começando do zero.
          </p>
        </div>

        <div className="space-y-6 md:space-y-8">
          <AulaVideo thumb="/images/capa-aula-1-sem-medo.jpg" alt="Tem medo de mexer no computador? Veja como é fácil aprender!" id="-sdVG1OtDks" title="Primeira aula do curso" />
          <AulaVideo thumb="/images/capa-aula-2-cada-clique.jpg" alt="Eu te ensino cada clique! Com calma, paciência e no seu ritmo." id="_0OPLnEiMHk" title="Aula completa do curso" />
        </div>

      </div>
    </section>
  );
};

// ───────────────────────── Aula Demonstrativa das páginas históricas (somente /08-07 e /versao-08-07) ─────────────────────────
const AulaDemonstrativaOriginal = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFreeClassPlaying, setIsFreeClassPlaying] = useState(false);
  return (
    <section className="py-6 md:py-8 bg-white border-t border-slate-200">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-5 md:mb-6">
          <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs md:text-sm font-bold px-3 py-1.5 rounded-full mb-3">
            <PlayCircle className="w-4 h-4" /> AULA JÁ LIBERADA
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">
            Veja como você vai aprender, <span className="text-blue-600">clique por clique</span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg mt-3 max-w-2xl mx-auto">
            Assista agora uma aula e veja o computador deixar de ser um mistério. Sem cadastro, sem complicação.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border-2 border-green-200">
          {!isFreeClassPlaying ? (
            <div className="relative aspect-video cursor-pointer group" onClick={() => setIsFreeClassPlaying(true)}>
              <img
                src={freeClassThumb}
                alt="Primeira aula do curso"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform -translate-x-6">
                  <PlayCircle className="w-10 h-10 md:w-12 md:h-12 text-blue-600" strokeWidth={1.5} />
                </div>
              </div>
              <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-green-600 text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-lg">
                Conheça — clique para assistir
              </div>
            </div>
          ) : (
            <div className="aspect-video relative">
              <iframe
                src="https://www.youtube-nocookie.com/embed/-sdVG1OtDks?rel=0&controls=1&modestbranding=1&playsinline=1&iv_load_policy=3&fs=1&autoplay=1"
                title="Primeira aula do curso"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <a
                href="https://www.youtube.com/watch?v=-sdVG1OtDks"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 right-2 bg-black/60 hover:bg-black/80 text-white text-[10px] md:text-xs px-2 py-1 rounded"
              >
                Ver no YouTube
              </a>
            </div>
          )}
        </div>

        <p className="text-center text-slate-600 text-sm md:text-base mt-3 mb-8 md:mb-10 leading-relaxed flex items-start justify-center gap-2 max-w-2xl mx-auto">
          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-1" />
          Sem termos difíceis. Sem pressa. A professora explica cada clique como se você estivesse do lado dela.
        </p>

        <div className="text-center mb-3 md:mb-4">
          <h3 className="text-2xl md:text-4xl font-black text-slate-900 leading-tight">
            Aprender Informática - <span className="versao0807-instructor-accent">Pode mudar sua vida!</span>
          </h3>
        </div>

        <div className="relative max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-xl shadow-blue-900/10 border border-slate-200">
          {!isPlaying ? (
            <div className="relative aspect-video cursor-pointer group" onClick={() => setIsPlaying(true)}>
              <img
                src={aulaGratisThumb}
                alt="Aula completa do curso"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform -translate-x-6 md:-translate-x-[88px]">
                  <PlayCircle className="w-10 h-10 md:w-12 md:w-12 text-blue-600" strokeWidth={1.5} />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 bg-slate-900/60 text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-lg">
                Veja uma aula inteira de verdade
              </div>
            </div>
          ) : (
            <div className="aspect-video relative">
              <iframe
                src="https://www.youtube-nocookie.com/embed/_0OPLnEiMHk?rel=0&controls=1&modestbranding=1&playsinline=1&iv_load_policy=3&fs=1&autoplay=1"
                title="Aula completa do curso"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
              <a
                href="https://www.youtube.com/watch?v=_0OPLnEiMHk"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-2 right-2 bg-black/60 hover:bg-black/80 text-white text-[10px] md:text-xs px-2 py-1 rounded"
              >
                Ver no YouTube
              </a>
            </div>
          )}
        </div>

        <div className="text-center space-y-4 mt-8 md:mt-10">
          <p className="text-slate-700 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Essa é a mesma didática que já fez <strong className="text-slate-900">+15.000 pessoas</strong> saírem do
            zero e usarem o computador com confiança.
          </p>
          <CTA icon={BookOpen}>Aprender do zero!</CTA>
          <p className="text-xs md:text-sm text-slate-500 flex items-center justify-center gap-2">
            <Lock className="w-4 h-4 text-green-600" /> Pagamento seguro · 7 dias de garantia
          </p>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Mini Value Section (acima do Instructor) ─────────────────────────
const MiniValueSection = () => {
  return (
    <section id="primeiro-valor" className="py-4 md:py-6 bg-blue-50">
      <div className="container mx-auto px-4 max-w-xl text-center">
        <h2 className="text-slate-900 font-black text-xl md:text-2xl leading-tight">Curso Completo de Informática</h2>
        <p className="text-slate-500 text-sm md:text-base mt-1">+90 videoaulas • Suporte Direto • Acesso vitalício</p>
        <div className="w-16 h-1 bg-blue-500 rounded-full mx-auto mt-3 mb-5" />
        <p className="text-slate-500 text-sm md:text-base">
          de <span className="line-through text-slate-400">R$ 497,00</span> por apenas
        </p>
        <p className="text-green-600 font-black text-4xl md:text-5xl leading-tight mt-1">R$ 297,00</p>
        <p className="text-amber-600 font-bold text-sm md:text-base mt-2 flex items-center justify-center gap-1.5">
          <span>🎁</span> Hoje você leva 4 bônus exclusivos
        </p>
        <p className="text-slate-600 text-base md:text-lg mt-1">
          ou <span className="font-semibold text-slate-800">12x de R$ 30,72</span> no cartão
        </p>
        <p className="inline-flex items-center justify-center gap-1.5 text-slate-500 text-xs md:text-sm mt-2">
          <ShieldCheck className="w-3.5 h-3.5" /> Pagamento 100% seguro · Acesso imediato
        </p>
        <div className="mt-5">
          <CTA>Quero acessar as aulas</CTA>
        </div>
        <div className="mt-5 rounded-xl border-2 border-green-200 bg-green-50 px-5 py-4 text-center shadow-sm">
          <p className="flex flex-row items-center justify-center gap-1.5 text-green-700 font-black text-sm md:text-lg">
            <ShieldCheck className="w-5 h-5" />{" "}
            <span className="whitespace-nowrap">GARANTIA INCONDICIONAL DE 7 DIAS</span>
          </p>
          <p className="text-slate-700 text-sm md:text-base mt-1.5 leading-snug">
            <span className="text-blue-600 font-bold">RISCO ZERO!</span> Se não gostar, devolvemos{" "}
            <span className="text-green-700 font-bold whitespace-nowrap">100% do seu dinheiro.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Instructor ─────────────────────────
const Instructor = () => (
  <section className="versao0807-instructor py-4 md:py-6">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div>
          <div className="mb-3 flex items-center justify-center gap-3">
            <div className="flex -space-x-2">
              {[avatar1, avatar2, avatar3, avatar4, avatar5].map((avatar, index) => (
                <img key={index} src={avatar} alt="" className="versao0807-instructor-avatar w-9 h-9 rounded-full border-2 object-cover" />
              ))}
            </div>
            <div className="text-left">
              <div className="flex">
                {Array.from({ length: 5 }, (_, index) => <Star key={index} className="versao0807-instructor-star w-4 h-4" />)}
              </div>
              <p className="versao0807-instructor-muted text-xs font-medium">+15.000 alunos já aprenderam</p>
            </div>
          </div>
          <div className="flex justify-center">
            <span className="versao0807-instructor-label inline-flex items-center gap-2 font-bold rounded-full mb-4 text-xl md:text-2xl px-4 py-2">
              <GraduationCap className="w-6 h-6 md:w-7 md:h-7 shrink-0" /> Quem vai te ensinar
            </span>
          </div>
          <img src="/images/prof-elisa.jpg" alt="Professora Elisa" className="rounded-3xl shadow-xl w-full h-auto" />
        </div>
        <div>
          <h2 className="text-2xl md:text-4xl font-black mb-4">
            Oi, eu sou a <span className="versao0807-instructor-accent">Professora Elisa</span>
          </h2>
          <p className="versao0807-instructor-body text-base md:text-lg leading-relaxed mb-4">
            Há mais de 20 anos&nbsp;ensino informática para pessoas que estão começando do zero.
          </p>
          <p className="versao0807-instructor-body text-base md:text-lg leading-relaxed mb-6">
            Criei um método simples, com calma, paciência e linguagem fácil, para você aprender no seu ritmo e conquistar sua independência ao usar o computador.
          </p>
          <div className="grid grid-cols-3 gap-2 md:gap-3 mb-6">
            {[
              { icon: GraduationCap, title: "+20 anos", description: "Ensinando informática" },
              { icon: BookOpen, title: "Do zero", description: "Método simples e fácil" },
              { icon: HeartHandshake, title: "Suporte humano", description: "Ajuda sempre que precisar" },
            ].map(({ icon: Icon, title, description }) => (
              <div key={title} className="versao0807-instructor-card text-center rounded-2xl border shadow-md px-2 py-4">
                <Icon className="versao0807-instructor-accent w-6 h-6 md:w-7 md:h-7 mx-auto mb-1.5" />
                <div className="text-sm md:text-base font-extrabold leading-tight">{title}</div>
                <div className="versao0807-instructor-muted text-[11px] md:text-xs leading-tight mt-0.5">{description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ───────────────────────── Method (3 steps) ─────────────────────────
const Method = () => {
  const steps = [
    {
      n: "1",
      t: "Assiste a aula curta",
      d: "Cada aula tem entre 5 e 15 minutos. Você assiste no celular, computador ou tablet, quando quiser.",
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

// ───────────────────────── Modules ─────────────────────────
const Modules = () => {
  const mods = [
    { i: windowsIcon, n: "1", label: " Windows", t: "Perca o medo do computador", d: "Ligar, usar o mouse e o teclado e guardar suas fotos e arquivos sem medo de apagar nada.", s: "Primeiro passo" },
    { i: wordIcon, n: "2", label: "Word", t: "Escreva seus próprios documentos", d: "Cartas, currículo e receitas. Você digita, arruma e imprime sozinho(a).", s: "Muito usado" },
    { i: excelIcon, n: "3", label: "Excel", t: "Organize suas contas do mês", d: "Monte planilhas simples para controlar gastos, listas e tudo da sua casa.", s: "Mais pedido" },
    { i: powerpointIcon, n: "4", label: "PowerPoint", t: "Crie apresentações bonitas", d: "Monte slides caprichados para o trabalho, a igreja ou a família.", s: "Fácil e bonito" },
    { i: internetIcon, n: "5", label: "Internet, e-mail e anexo", t: "Use a internet com segurança", d: "Pesquise no Google, mande e-mails e aprenda a reconhecer golpes.", s: "Protege você" },
    { i: typingIcon, n: "6", label: "Digitação", t: "Digite mais rápido", d: "Ganhe confiança no teclado e faça tudo com mais agilidade.", s: "Bônus de prática" },
  ];
  return (
    <section className="py-4 md:py-6 bg-slate-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-5">
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
            CONTEÚDO COMPLETO
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-3">Tudo o que você vai aprender</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            +90 videoaulas práticas, organizadas em 6 módulos, do básico ao essencial.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mods.map((m) => (
            <div
              key={m.t}
              className="relative bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-900 shadow">
                <CheckCircle2 className="h-3.5 w-3.5" /> {m.s}
              </span>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                  <img src={m.i} alt="" className="w-full h-full object-contain" loading="lazy" />
                </div>
                <span className="text-sm font-bold text-blue-600">{m.label}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-snug mb-2">{m.t}</h3>
              <p className="text-slate-600 text-base leading-relaxed">{m.d}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <CTA icon={PlayCircle}>Quero as aulas!</CTA>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Social Proof (WhatsApp + Facebook) ─────────────────────────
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
          <CTA>Aprender sem medo!</CTA>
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
          <CTA icon={Award}>Quero o certificado!</CTA>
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
          🔥 Oferta especial • 40% OFF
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
            <span>🎁</span> Hoje você leva 4 bônus exclusivos
          </p>
          <p className="text-lg text-slate-700 mt-2">à vista no PIX</p>
          <p className="text-base text-slate-600 mt-1">
            ou <strong className="text-slate-900">12x de R$ 30,72</strong> no cartão
          </p>
        </div>

        <ul className="space-y-3 mb-6">
          {[
            "+90 videoaulas passo a passo",
            "Acesso vitalício — assiste quantas vezes quiser",
            "Certificado de conclusão",
            "Suporte direto com a professora",
            "Atualizações gratuitas pra sempre",
            "Acesso pelo celular, tablet ou computador",
          ].map((x) => (
            <li key={x} className="flex items-start gap-3 text-slate-800 font-medium">
              <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
              {x}
            </li>
          ))}
        </ul>

        <CTA icon={Lock}>Garantir minha vaga!</CTA>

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
      q: "Funciona no celular?",
      a: "Sim. Você pode assistir no celular, tablet ou computador. Mas pra praticar é importante ter acesso a um computador.",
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
      <CTA>Começar agora!</CTA>
      <p className="text-xs text-slate-400 mt-4">🔒 Pagamento seguro • 7 dias de garantia • Acesso imediato</p>
    </div>
  </section>
);

// ───────────────────────── Suporte com a Professora ─────────────────────────
const SuporteProfessora = () => {
  const handleClick = () => {
    const isProduction =
      window.location.hostname === "informaticanapratica.com.br" ||
      window.location.hostname === "www.informaticanapratica.com.br";
    if (isProduction && typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "conversion", {
        send_to: "AW-17641842157/-qUVCOSN474bEO3LpNxB",
        value: 20.0,
        currency: "BRL",
      });
    }
  };

  return (
    <section className="py-10 md:py-14 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center mb-5">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/30 rounded-full blur-2xl scale-150" />
              <img
                src="/images/elisa-whatsapp.jpg"
                alt="Professora Elisa"
                style={{ objectPosition: "47% 16%" }}
                className="relative w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-green-500/60 shadow-2xl"
              />
            </div>
          </div>

          <h2 className="text-2xl md:text-4xl font-black text-white mb-4 leading-tight">
            Ainda ficou com alguma dúvida?{" "}
            <span className="text-green-400">Fale comigo antes de decidir.</span>
          </h2>

          <p className="text-base md:text-lg text-slate-300 leading-relaxed mb-4">
            Será que é pra mim? Será que eu vou conseguir acompanhar? É seguro?
          </p>
          <p className="text-base md:text-lg text-slate-300 leading-relaxed mb-8">
            Essas dúvidas são <strong className="text-white">normais</strong> — e você não precisa
            decidir sozinho(a). Me chama no WhatsApp e eu respondo com calma, tudo o
            que você quiser saber. <strong className="text-white">Sem compromisso.</strong>
          </p>

          <div className="mx-auto mb-6 w-full max-w-2xl">
            <a
              href={WHATS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              aria-label="Quero tirar minhas dúvidas com a professora Elisa"
              className="group relative flex w-full items-center justify-center gap-3 md:gap-6 bg-[#16A34A] hover:bg-[#12873E] text-white font-extrabold px-4 md:px-12 py-5 md:py-7 rounded-xl shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.99]"
            >
              <span className="flex h-11 w-11 md:h-16 md:w-16 shrink-0 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-white/30">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-6 w-6 md:h-9 md:w-9"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </span>
              <span className="flex-1 text-center leading-tight text-lg md:text-3xl">
                Falar com a professora
              </span>
            </a>
          </div>

          <p className="text-sm text-slate-400 flex items-center justify-center gap-2">
            <HeartHandshake className="w-4 h-4 text-green-400" />
            {"\n"}
          </p>
        </div>
      </div>
    </section>
  );
};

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
const HomeStickyCheckout = () => (
  <div className="home-sticky-checkout fixed bottom-0 inset-x-0 z-30" data-testid="home-fixed-checkout">
    <Button
      onClick={openCheckout}
      className="versao0807-fixed-cta cta-pulse cta-shine relative flex w-full h-auto items-center justify-center gap-1.5 overflow-hidden font-extrabold rounded-none active:brightness-95"
    >
      <Monitor aria-hidden="true" className="versao0807-fixed-icon" /><span>Quero começar agora!</span>
    </Button>
  </div>
);

const StickyMobile = () => {
  const time = useCountdown();
  return (
    <div className="versao0807-sticky md:hidden fixed bottom-0 inset-x-0 z-30">
      <div className="versao0807-sticky-timer" role="timer">
        <Clock aria-hidden="true" className="versao0807-sticky-timer-icon" />
        <span>A oferta especial termina em <strong>{time}</strong></span>
      </div>
      <Button
        onClick={openCheckout}
        className="versao0807-fixed-cta cta-pulse cta-shine relative flex w-full h-auto items-center justify-center gap-1.5 overflow-hidden font-extrabold rounded-none active:brightness-95"
      >
        <Monitor aria-hidden="true" className="versao0807-fixed-icon" /><span>Quero começar agora!</span>
      </Button>
    </div>
  );
};

// ───────────────────────── WhatsApp extra ─────────────────────────
const WHATS_LINK =
  "https://api.whatsapp.com/send?phone=5545988287082&text=" +
  encodeURIComponent("Oi, professora Elisa! Tudo bem? Gostaria de tirar uma dúvida sobre o curso.");

const trackWhats = () => {
  const h = window.location.hostname;
  if ((h === "informaticanapratica.com.br" || h === "www.informaticanapratica.com.br") && (window as any).gtag) {
    (window as any).gtag("event", "conversion", {
      send_to: "AW-17641842157/-qUVCOSN474bEO3LpNxB",
      value: 20.0,
      currency: "BRL",
    });
  }
};

const WhatsIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const WhatsFloat = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => setShow(window.scrollY > 300);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <Button asChild variant="ghost" className={`versao0807-whats fixed right-3 bottom-[112px] md:bottom-6 z-40 h-auto flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 backdrop-blur-md transition-all duration-300 active:scale-95 ${show ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4"}`}>
      <a href={WHATS_LINK} target="_blank" rel="noopener noreferrer" onClick={() => { trackWhats(); (window as any).gtag?.("event", "whatsapp_click"); }} aria-label="Fale com a Profª Elisa no WhatsApp">
        <span className="relative shrink-0">
          <img src="/images/prof-elisa-avatar.jpg" alt="" className="versao0807-whats-avatar h-10 w-10 rounded-full object-cover" />
          <span className="versao0807-whats-badge absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full">
            <WhatsIcon className="versao0807-whats-icon" />
          </span>
        </span>
        <span className="flex flex-col leading-tight">
          <span className="versao0807-whats-caption text-[11px] font-semibold">Dúvidas no WhatsApp</span>
          <span className="text-[15px] font-extrabold">Fale com a Profª Elisa</span>
        </span>
      </a>
    </Button>
  );
};


// ───────────────────────── Page ─────────────────────────
const VendasNovo = ({ artHero = false, imageHero = false, homeSections = false }: { artHero?: boolean; imageHero?: boolean; homeSections?: boolean }) => {
  useLayoutEffect(finishInitialHome, []);
  useEffect(() => {
    document.title = "Aprenda Informática do Zero • Curso Online com Garantia";
  }, []);
  return (
    <div className={`versao0807-top${homeSections ? " home-harmony" : ""} min-h-screen bg-white text-slate-900 pb-28 md:pb-0`}>
      {imageHero ? <ImageHero /> : artHero ? <ArtHero /> : <><Header /><Hero /></>}
      {homeSections ? <AulaDemonstrativa /> : <AulaDemonstrativaOriginal />}
      {homeSections ? <HomeProofArt /> : null}
      {homeSections ? <HomeTransformationArt /> : null}
      {homeSections ? <HomeValueArt /> : <MiniValueSection />}
      {homeSections ? <HomeInstructorArt /> : <Instructor />}
      {homeSections ? null : <QuizIdentificacao />}
      {homeSections ? <DepoimentosArte /> : <SocialProof />}
      {homeSections ? <HomeHowItWorksArt /> : <Method />}
      {homeSections ? <HomeContentArt /> : <Modules />}
      {homeSections ? <HomeBonusesArt /> : <section className="py-4 md:py-6 bg-slate-50">
        <div className="container mx-auto px-4">
          <HeroBonuses variant="light" />
        </div>
      </section>}
      {homeSections ? <HomeCertificateArt /> : <Certificate />}
      {homeSections ? <HomeSecondValueArt /> : <Pricing />}
      {homeSections ? <HomeGuaranteeArt /> : <GuaranteeBlock />}
      {homeSections ? <HomeQuestionsContactArt whatsLink={WHATS_LINK} onWhatsClick={() => { trackWhats(); (window as any).gtag?.("event", "whatsapp_click"); }} /> : <><SuporteProfessora /><FAQ /></>}
      {homeSections ? <HomeFinalArt /> : <FinalCTA />}
      <Footer />
      {homeSections ? <HomeStickyCheckout /> : <StickyMobile />}
      <WhatsFloat />
    </div>
  );
};

export default VendasNovo;
