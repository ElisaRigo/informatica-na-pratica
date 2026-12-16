import { Users as PqUsers, ShieldCheck as PqShield, Briefcase as PqBriefcase, Clock as PqClock, PlayCircle as PqPlay, Infinity as PqInfinity, MessageCircle as PqChat, Award as PqAward, Gift as PqGift, Keyboard as PqKeys, FileText as PqFile, Mail as PqMail, TrendingUp as PqTrend } from "lucide-react";
import "./claro.css";
import { useEffect, useState, useRef, createContext, useContext } from "react";
import type { ReactNode } from "react";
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
  FileText,
  Globe,
  Presentation,
  Keyboard,
  Sparkles,
  HeartHandshake,
  Infinity as InfinityIcon,
  ChevronDown,
  Play,
  Pause,
  Volume2,
  Smartphone,
  ThumbsUp,
  Heart,
  Zap,
  MessageCircle,
  GraduationCap,
  BookOpen,
 } from "lucide-react";
import logoBlue from "@/versoes/homebackup/assets/logo-blue.png";
import elisa from "@/versoes/homebackup/assets/elisa-photo.jpg";
import elisaTeaching from "@/versoes/homebackup/assets/elisa-teaching.jpg";
import heroCover from "@/versoes/homebackup/assets/hero-video-cover-home.jpg";
const homeVideoThumb = "/images/capa-primeiro-video-aprender.jpg";
import certificado from "@/versoes/homebackup/assets/certificado-exemplo.png";
import colecaoGuiasAsset from "@/assets/agora-colecao-guias-praticos.png.asset.json";
const aulaGratisThumb = "/images/capa-segunda-aula.jpg";
import freeClassThumb from "@/versoes/homebackup/assets/aprenda-comigo-thumb.jpg";
import avatar1 from "@/versoes/homebackup/assets/testimonial-new-1.jpg";
import avatar2 from "@/versoes/homebackup/assets/testimonial-new-2.jpg";
import avatar3 from "@/versoes/homebackup/assets/testimonial-new-3.jpg";
import avatar4 from "@/versoes/homebackup/assets/testimonial-new-4.jpg";
import avatar5 from "@/versoes/homebackup/assets/testimonial-new-5.jpg";
import whatsappTestimonial1 from "@/versoes/homebackup/assets/whatsapp-testimonial-1.png";
import whatsappTestimonial2 from "@/versoes/homebackup/assets/whatsapp-testimonial-2.png";
import fbAvatar1 from "@/versoes/homebackup/assets/avatar-1.jpg";
import fbAvatar2 from "@/versoes/homebackup/assets/avatar-2.jpg";
import fbAvatar3 from "@/versoes/homebackup/assets/avatar-3.jpg";
import fbAvatar4 from "@/versoes/homebackup/assets/avatar-4.jpg";
import fbAvatar5 from "@/versoes/homebackup/assets/avatar-5.jpg";
import fbAvatar6 from "@/versoes/homebackup/assets/avatar-6.jpg";
import fbAvatar7 from "@/versoes/homebackup/assets/avatar-7.jpg";
import fbAvatar8 from "@/versoes/homebackup/assets/avatar-8.jpg";

import { openHotmartCheckout } from "@/versoes/homebackup/lib/checkoutTracking";
import { HeroBonuses } from "@/versoes/homebackup/components/aprender/HeroBonuses";
import { Button } from "@/components/ui/button";

const openCheckout = () => openHotmartCheckout();

const scrollToValue = () => {
  const el = document.getElementById("primeiro-valor");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// ───────────────────────── CTA Button ─────────────────────────
const MinimalCtas = createContext(false);
const CTA = ({ children = "Quero aprender informática agora", size = "lg", subtle = false, action = "checkout", keep = false, singleLine = false }: any) => {
  const minimal = useContext(MinimalCtas);
  if (minimal && action !== "value" && !keep) return null;
  if (minimal) size = "xl";
  return (
  <button
    onClick={action === "value" ? scrollToValue : openCheckout}
    className={`group inline-flex items-center justify-center gap-2 md:gap-1.5 bg-green-600 hover:bg-green-700 active:scale-[.99] text-white font-extrabold rounded-2xl shadow-lg shadow-green-600/20 transition-all whitespace-normal w-full ${
      minimal && singleLine ? "text-[18px] min-[360px]:text-[20px] min-[390px]:text-[22px] md:text-3xl leading-[1.15] px-2 py-4 md:px-4 md:py-6 !whitespace-nowrap" : size === "xl" ? "[font-size:min(6.6vw,28px)] md:text-3xl leading-[1.15] px-4 py-4 md:px-10 md:py-6" : size === "lg" ? "text-base md:text-xl px-5 py-4 md:px-10 md:py-5" : "text-sm md:text-lg px-4 py-3 md:px-6 md:py-3"
    } ${subtle ? "bg-green-600/95" : ""}`}
  >
    <Monitor className={size === "xl" ? "h-[1.05em] w-[1.05em] shrink-0" : "w-5 h-5 md:w-5 md:h-5 shrink-0"} strokeWidth={size === "xl" ? 2.5 : 2} />
    <span>{children}</span>
  </button>
  );
};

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

import windowsIcon from "@/versoes/homebackup/assets/windows-icon.png";
import wordIcon from "@/versoes/homebackup/assets/word-icon.png";
import excelIcon from "@/versoes/homebackup/assets/excel-icon.png";
import powerpointIcon from "@/versoes/homebackup/assets/powerpoint-icon.png";
import internetIcon from "@/versoes/homebackup/assets/internet-icon.png";
import typingIcon from "@/versoes/homebackup/assets/typing-icon.png";

// ───────────────────────── Miniaturas dos programas ─────────────────────────
type ProgramType = "windows" | "word" | "excel" | "powerpoint" | "email";

const ProgramIcon = ({ type }: { type: ProgramType }) => {
  switch (type) {
    case "windows":
      return (
        <svg viewBox="0 0 24 24" className="h-[55%] w-[55%]" fill="white" aria-hidden="true">
          <rect x="1" y="1" width="10" height="10" rx="1" />
          <rect x="13" y="1" width="10" height="10" rx="1" />
          <rect x="1" y="13" width="10" height="10" rx="1" />
          <rect x="13" y="13" width="10" height="10" rx="1" />
        </svg>
      );
    case "word":
      return (
        <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]" aria-hidden="true">
          <rect x="3" y="2" width="18" height="20" rx="2" fill="white" opacity="0.95" />
          <rect x="3" y="2" width="9" height="20" rx="2" fill="white" opacity="0.25" />
          <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="Arial, sans-serif" fill="#2B579A">W</text>
        </svg>
      );
    case "excel":
      return (
        <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]" aria-hidden="true">
          <rect x="3" y="2" width="18" height="20" rx="2" fill="white" opacity="0.95" />
          <rect x="3" y="2" width="9" height="20" rx="2" fill="white" opacity="0.25" />
          <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="Arial, sans-serif" fill="#217346">X</text>
        </svg>
      );
    case "powerpoint":
      return (
        <svg viewBox="0 0 24 24" className="h-[70%] w-[70%]" aria-hidden="true">
          <rect x="3" y="2" width="18" height="20" rx="2" fill="white" opacity="0.95" />
          <rect x="3" y="2" width="9" height="20" rx="2" fill="white" opacity="0.25" />
          <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="900" fontFamily="Arial, sans-serif" fill="#C43E1C">P</text>
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" className="h-[55%] w-[55%]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m2 7 10 6 10-6" />
        </svg>
      );
  }
};

const programTiles: { type: ProgramType; name: string; gradient: string }[] = [
  { type: "windows", name: "Windows", gradient: "linear-gradient(135deg, #29a3f0, #0067b8)" },
  { type: "word", name: "Word", gradient: "linear-gradient(135deg, #3b7dd8, #2B579A)" },
  { type: "excel", name: "Excel", gradient: "linear-gradient(135deg, #2ea56e, #1e6b41)" },
  { type: "powerpoint", name: "PowerPoint", gradient: "linear-gradient(135deg, #e06a4a, #C43E1C)" },
  { type: "email", name: "E-mail", gradient: "linear-gradient(135deg, #38bdf8, #0284c7)" },
];

const ProgramMiniatures = () => (
  <div className="mt-2 flex w-full flex-wrap items-start justify-between gap-x-1 gap-y-2 md:mx-auto md:max-w-3xl md:flex-nowrap md:gap-x-6">
    {programTiles.map((p) => (
      <div key={p.type} className="flex flex-col items-center gap-1 md:gap-2">
        <div
          className="flex h-[13.5vw] w-[13.5vw] max-h-[52px] max-w-[52px] items-center justify-center rounded-xl shadow-lg shadow-black/30 md:h-[92px] md:w-[92px] md:max-h-none md:max-w-none md:rounded-2xl"
          style={{ background: p.gradient }}
        >
          <ProgramIcon type={p.type} />
        </div>
        <span className="text-[10px] font-bold text-slate-200 md:text-sm">{p.name}</span>
      </div>
    ))}
  </div>
);

const SocialProofRow = () => (
  <div className="mb-3 flex items-center justify-center gap-3">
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
      <p className="text-xs text-slate-300 font-medium">+15.000 alunos já aprenderam</p>
    </div>
  </div>
);

// ───────────────────────── Header ─────────────────────────
export const Header = ({ light = false, logo }: { light?: boolean; logo?: string }) => (
  <header className={light ? "border-b border-slate-200 bg-white py-2" : "border-b border-white/10 bg-slate-900/95 backdrop-blur-md py-2"}>
    <div className={`container mx-auto flex items-center justify-center gap-2 px-3 md:gap-4 md:px-4 ${logo ? "flex-col" : ""}`}>
      {logo && (
        <div className="relative group shrink-0">
          <div className="absolute -inset-3 bg-gradient-to-r from-primary/40 via-accent/30 to-primary/40 rounded-2xl blur-xl opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
          <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-2.5 md:p-4 border border-white/20 shadow-lg">
            <img src={logo} alt="Informática na Prática" className="h-16 md:h-24 lg:h-28 drop-shadow-lg" />
          </div>
        </div>
      )}
      <p className="leading-none text-center">
        <span className={`block whitespace-nowrap text-[8.8vw] font-black tracking-tight sm:text-3xl md:text-5xl ${light ? "text-slate-900" : "text-white"}`}>
          Curso de{"\u00a0"}
          <span className={`bg-gradient-to-r bg-clip-text text-transparent ${light ? "from-blue-600 via-cyan-500 to-blue-600" : "from-sky-300 via-cyan-300 to-sky-400"}`}>Informática</span>
        </span>
        <span className={`mt-1.5 block whitespace-nowrap text-[3vw] font-bold uppercase tracking-[0.14em] sm:text-xs md:text-sm ${light ? "text-slate-700" : "text-slate-400"}`}>
          {"\u00a0 100% ONLINE - DO ZERO - SIMPLES E FÁCIL"}
        </span>
      </p>
    </div>
  </header>
);

// ───────────────────────── Hero ─────────────────────────
const Hero = ({ videoThumb = homeVideoThumb, centerPlay = false, headline, hidePrograms = false, showCourseSeals = false }: { videoThumb?: string; centerPlay?: boolean; headline?: ReactNode; hidePrograms?: boolean; showCourseSeals?: boolean }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <section className="relative bg-gradient-to-b from-blue-500/10 via-transparent to-transparent">

      <div className="container mx-auto px-4 py-2 md:py-3">
        <div className="max-w-5xl mx-auto text-center">

          {headline ?? <h1 className="text-3xl md:text-5xl lg:text-6xl font-hero text-white leading-[1.1] tracking-tight mb-2">
            Chega de perder "OPORTUNIDADES" por não saber usar o COMPUTADOR
          </h1>}


          {!hidePrograms && (
            <>
              <p className="mt-1 whitespace-nowrap [font-size:min(5.2vw,24px)] leading-[1.15] font-bold tracking-tight text-slate-200 md:text-lg">
                Domine os programas mais usados
              </p>
              <ProgramMiniatures />
            </>
          )}


          
          {/* Video */}
          <div className="relative mt-5 max-w-5xl -mx-4 md:mx-auto md:mt-8 rounded-none md:rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border-0 md:border border-white/10 mb-3">
            {!isPlaying ? (
              <div className="relative aspect-video">
                <img
                  src={videoThumb}
                  alt="Aula demonstrativa gratuita"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                {centerPlay ? (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    aria-label="Assistir ao recado da professora"
                    className="group absolute inset-0 z-10 flex cursor-pointer items-center justify-center"
                  >
                  </button>
                ) : (
                  <Button
                    onClick={() => setIsPlaying(true)}
                    aria-label="Assistir ao recado da professora"
                    className="badge-pill badge-breathe absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 shadow-lg ring-1 ring-white/25 md:bottom-4 md:left-4 md:gap-2.5 md:py-2 md:pl-2 md:pr-5"
                  >
                    <span className="badge-halo relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--badge-hot-foreground))] md:h-10 md:w-10">
                      <Play className="ml-0.5 !h-4 !w-4 fill-[hsl(var(--badge-hot))] text-[hsl(var(--badge-hot))] md:!h-5 md:!w-5" />
                    </span>
                    <span className="whitespace-nowrap text-[13px] font-bold leading-none text-[hsl(var(--badge-hot-foreground))] md:text-base">
                      Assista o recado da prof
                    </span>
                  </Button>
                )}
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

          <p className="mx-auto mb-4 max-w-3xl text-xl font-medium leading-relaxed text-primary-foreground md:text-2xl">
            Crie documentos e planilhas, organize arquivos, envie e-mails, sem depender de ninguém!
          </p>


          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-4">
            {"\n"}
          </p>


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
    <section className="py-4 md:py-6 bg-white/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-2xl md:text-4xl font-black text-center text-white mb-3">Esse curso é pra você se…</h2>
        <p className="text-center text-slate-300 mb-5 max-w-2xl mx-auto">
          Marque quantas você se identifica. Se for 2 ou mais, esse curso foi feito pensando exatamente em você.
        </p>
        <div className="grid md:grid-cols-2 gap-3 md:gap-4">
          {items.map((t) => (
            <div
              key={t}
              className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4 shadow-sm hover:border-sky-400/40 transition-colors"
            >
              <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
              <span className="text-slate-200 font-medium">{t}</span>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <CTA action="value">Quero aprender do zero!</CTA>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Aula Demonstrativa (após o Quiz) ─────────────────────────
const AulaDemonstrativa = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFreeClassPlaying, setIsFreeClassPlaying] = useState(false);
  const warm = useContext(MinimalCtas);
  const firstTitleRef = useRef<HTMLHeadingElement>(null);
  const secondTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!warm) return;
    const titles = [firstTitleRef.current, secondTitleRef.current].filter(
      (title): title is HTMLHeadingElement => title !== null,
    );
    const fitTitles = () => {
      for (const title of titles) {
        title.style.fontSize = "72px";
        const range = document.createRange();
        range.selectNodeContents(title);
        const textWidth = range.getBoundingClientRect().width;
        if (textWidth > 0) {
          title.style.fontSize = `${Math.min(72, 72 * (title.clientWidth - 2) / textWidth)}px`;
        }
      }
    };
    const observer = new ResizeObserver(fitTitles);
    titles.forEach((title) => { if (title.parentElement) observer.observe(title.parentElement); });
    let active = true;
    document.fonts.ready.then(() => { if (active) fitTitles(); });
    fitTitles();
    return () => { active = false; observer.disconnect(); };
  }, [warm]);
  return (
    <>
    <section className="py-4 md:py-6 bg-white/5 border-t border-white/10">
      <div className="container mx-auto px-4 max-w-4xl">
        {warm ? (
        <div className="text-center mb-5 md:mb-6">
          <span className="inline-flex items-center gap-2 bg-green-500/15 text-green-300 text-sm font-bold px-4 py-2 rounded-full mb-4">
            <HeartHandshake className="w-4 h-4" /> Aula de presente para você
          </span>
          <h2 ref={firstTitleRef} className="-mx-2 md:mx-0 font-black text-white leading-tight whitespace-nowrap text-3xl md:text-6xl">
            Você também consegue <span className="text-sky-300">aprender </span>
          </h2>
          <p className="text-slate-200 text-lg md:text-xl mt-3 max-w-2xl mx-auto leading-relaxed">
            🎥 Descubra como aprender é fácil quando alguém explica com calma.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {[
              { Icon: Clock, t: "Sem pressa" },
              { Icon: HeartHandshake, t: "Explicação simples" },
            ].map(({ Icon, t }) => (
              <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 text-sm font-bold text-white">
                <Icon className="h-4 w-4 text-sky-300" /> {t}
              </span>
            ))}
          </div>
        </div>
        ) : (
        <div className="text-center mb-5 md:mb-6">
          <span className="inline-flex items-center gap-2 bg-green-500/100/10 text-green-300 text-xs md:text-sm font-bold px-3 py-1.5 rounded-full mb-3">
            <PlayCircle className="w-4 h-4" /> AULA JÁ LIBERADA
          </span>
          <h2 className="text-2xl md:text-4xl font-hero text-white leading-tight">
            Veja como você vai aprender, <span className="text-sky-300">clique por clique</span>
          </h2>
          <p className="text-slate-300 text-base md:text-lg mt-3 max-w-2xl mx-auto">
            Assista agora uma aula e veja o computador deixar de ser um mistério. Sem cadastro, sem complicação.
          </p>
        </div>
        )}

        <div className="relative max-w-4xl -mx-4 md:mx-auto rounded-none md:rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border-2 border-green-500/30">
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
                  <PlayCircle className="w-10 h-10 md:w-12 md:h-12 text-sky-300" strokeWidth={1.5} />
                </div>
              </div>
              <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-green-600 text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-lg">
                {warm ? "🎥 ASSISTA" : "Conheça — clique para assistir"}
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

        <p className="text-center text-slate-300 text-sm md:text-base mt-3 mb-2 leading-relaxed flex items-start justify-center gap-2 max-w-2xl mx-auto">
          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-1" />
          {warm ? "Ensino cada clique, como se estivesse ao seu lado. Repita quantas vezes quiser." : "Sem termos difíceis. Sem pressa. A professora explica cada clique como se você estivesse do lado dela."}
        </p>
      </div>
    </section>

    <section className="py-4 md:py-6 bg-transparent border-t border-white/10" aria-label="Bônus Exclusivo: Coleção de Guias Práticos e Visuais">
      <div className="container mx-auto px-2 sm:px-4 max-w-2xl">
        <img
          src={colecaoGuiasAsset.url}
          alt="Bônus Exclusivo do Curso: Coleção de Guias Práticos e Visuais — Material Digital com acesso online, passo a passo com imagens de Word, Excel, PowerPoint, E-mail e Internet, gratuito para alunos matriculados"
          className="w-full h-auto block rounded-xl md:rounded-2xl shadow-lg"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>

    <section className="py-4 md:py-6 bg-white/5 border-t border-white/10">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-3 md:mb-4">
          {warm ? (
            <>
              <span className="inline-flex items-center gap-2 bg-amber-400 text-slate-900 text-xs md:text-sm font-black uppercase tracking-wide px-3 py-1.5 rounded-full mb-3">
                <Award className="w-4 h-4" /> Aula completa de verdade
              </span>
              <h2 ref={secondTitleRef} className="-mx-2 md:mx-0 font-black text-white leading-tight whitespace-nowrap text-3xl md:text-6xl">
                Você aprende <span className="text-green-300">Fazendo junto!</span>
              </h2>
              <p className="text-slate-200 text-lg md:text-xl mt-3 max-w-2xl mx-auto leading-relaxed">
                🎥 Assista e sinta como vai ser o seu curso, do começo ao fim.
              </p>
            </>
          ) : (
          <h2 className="text-2xl md:text-4xl font-hero text-white leading-tight text-balance">
            Aprender Informática vai transformar sua vida!
          </h2>
          )}
        </div>

        <div className="relative max-w-3xl -mx-4 md:mx-auto rounded-none md:rounded-2xl overflow-hidden shadow-xl shadow-blue-900/10 border-0 md:border border-white/10">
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
                  <PlayCircle className="w-10 h-10 md:w-12 md:h-12 text-sky-300" strokeWidth={1.5} />
                </div>
              </div>
              <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 bg-slate-900/60 text-white text-xs md:text-sm font-bold px-3 py-1.5 rounded-lg">
                {warm ? " 🎥 ASSISTA" : "Veja uma aula inteira de verdade"}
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
          {warm ? (
          <p className="text-slate-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-semibold">
            Mais de <strong className="text-green-300">15.000 pessoas</strong> começaram assim, do zero. <span className="text-sky-300">Agora é a sua vez.</span>
          </p>
          ) : (
          <p className="text-slate-200 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Essa é a mesma didática que já fez <strong className="text-white">+15.000 pessoas</strong> saírem do
            zero e usarem o computador com confiança.
          </p>
          )}
        </div>
      </div>
    </section>
    </>
  );
};


// ───────────────────────── Instructor ─────────────────────────
const Instructor = ({ photo = elisa }: { photo?: string }) => {
  const isCustomPhoto = photo !== elisa;
  const largeLabel = useContext(MinimalCtas);
  return (
  <section className="py-4 md:py-6 bg-transparent">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="relative">
          <SocialProofRow />
          <div className="flex justify-center">
          <span className={`hc3-instructor-label inline-flex items-center gap-2 font-bold rounded-full mb-4 ${largeLabel ? "text-xl md:text-2xl px-4 py-2" : "text-xs px-3 py-1.5"}`}>
            <GraduationCap className={largeLabel ? "w-6 h-6 md:w-7 md:h-7 shrink-0" : "w-4 h-4"} /> Quem vai te ensinar
          </span>
          </div>
          <img
            src={photo}
            alt="Professora Elisa"
            className={
              isCustomPhoto
                ? "rounded-3xl shadow-xl w-full h-auto"
                : "rounded-3xl shadow-xl w-full object-cover aspect-[4/5]"
            }
          />
          {!isCustomPhoto && (
            <div className="absolute -bottom-4 -right-4 bg-slate-800 rounded-2xl shadow-xl border border-white/10 px-4 py-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-sky-300" />
              <div>
                <div className="text-lg font-black text-white leading-none">+15.000</div>
                <div className="text-[10px] text-slate-600 font-bold uppercase tracking-wide">Alunos formados</div>
              </div>
            </div>
          )}
        </div>
        <div>
          <h2 className="text-2xl md:text-4xl font-black text-white mb-4">
            Oi, eu sou a <span className="text-sky-300">Professora Elisa</span>
          </h2>
          <p className="text-slate-200 text-base md:text-lg leading-relaxed mb-4">
            Há mais de 20 anos&nbsp;ensino informática para pessoas que estão começando do zero.
          </p>
          <p className="text-slate-200 text-base md:text-lg leading-relaxed mb-6">
            Criei um método simples, com calma, paciência e linguagem fácil, para você aprender no seu ritmo e conquistar sua independência ao usar o computador.
          </p>
          <div className="grid grid-cols-3 gap-2 md:gap-3 mb-6">
            <div className="text-center bg-white rounded-2xl border border-sky-200 shadow-md px-2 py-4">
              <GraduationCap className="w-6 h-6 md:w-7 md:h-7 text-blue-600 mx-auto mb-1.5" />
              <div className="text-sm md:text-base font-extrabold text-slate-900 leading-tight">+20 anos</div>
              <div className="text-[11px] md:text-xs text-slate-500 leading-tight mt-0.5">Ensinando informática</div>
            </div>
            <div className="text-center bg-white rounded-2xl border border-sky-200 shadow-md px-2 py-4">
              <BookOpen className="w-6 h-6 md:w-7 md:h-7 text-blue-600 mx-auto mb-1.5" />
              <div className="text-sm md:text-base font-extrabold text-slate-900 leading-tight">Do zero</div>
              <div className="text-[11px] md:text-xs text-slate-500 leading-tight mt-0.5">Método simples e fácil</div>
            </div>
            <div className="text-center bg-white rounded-2xl border border-sky-200 shadow-md px-2 py-4">
              <HeartHandshake className="w-6 h-6 md:w-7 md:h-7 text-blue-600 mx-auto mb-1.5" />
              <div className="text-sm md:text-base font-extrabold text-slate-900 leading-tight">Suporte humano</div>
              <div className="text-[11px] md:text-xs text-slate-500 leading-tight mt-0.5">Ajuda sempre que precisar</div>
            </div>
          </div>
          <CTA size="md">Quero aprender sem medo!</CTA>
        </div>
      </div>
    </div>
  </section>
  );
};

// ───────────────────────── Method (3 steps) ─────────────────────────
const Method = () => {
  const warm = useContext(MinimalCtas);
  if (warm) {
    const simpleSteps = [
      { icon: PlayCircle, title: "Veja cada passo", description: "Eu mostro com calma, desde o início." },
      { icon: Monitor, title: "Faça junto comigo", description: "Pause e repita no seu computador." },
      { icon: HeartHandshake, title: "Conte com minha ajuda", description: "Ficou com dúvida? Estou aqui para ajudar." },
    ];
    return (
      <section className="bg-card text-card-foreground border-y border-border py-7 md:py-10">
        <div className="container mx-auto max-w-5xl px-5 md:px-6">
          <div className="text-center mb-6 md:mb-8">
            <span className="inline-flex items-center gap-2 text-primary text-base md:text-lg font-semibold mb-2">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              No seu ritmo
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Você aprende.<br />Eu te acompanho.</h2>
          </div>
          <ol className="grid gap-0 md:grid-cols-3 md:gap-8">
            {simpleSteps.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-4 py-4 border-t border-border">
                <Icon className="h-7 w-7 shrink-0 mt-1 text-primary" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <h3 className="text-xl md:text-2xl font-bold leading-tight">{title}</h3>
                  <p className="text-lg md:text-xl text-muted-foreground leading-snug mt-1.5">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }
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
    <section className="hc3-dark py-4 md:py-6 bg-blue-600 text-white">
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
              <div className="w-12 h-12 rounded-full bg-white text-sky-300 font-black text-xl flex items-center justify-center mb-4">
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
    {
      i: windowsIcon,
      t: "Windows e Organização",
      d: "Ligar, desligar, mouse, teclado, área de trabalho, pastas e arquivos com segurança.",
      lessons: "Módulo 1",
    },
    {
      i: wordIcon,
      t: "Word Profissional",
      d: "Escreva cartas, currículos e documentos. Formate, salve e imprima sem medo.",
      lessons: "Módulo 2",
    },
    {
      i: excelIcon,
      t: "Excel na Prática",
      d: "Crie planilhas, fórmulas e organize contas e gastos do mês.",
      lessons: "Módulo 3",
    },
    {
      i: powerpointIcon,
      t: "PowerPoint Impactante",
      d: "Faça apresentações bonitas e profissionais, mesmo sem experiência.",
      lessons: "Módulo 4",
    },
    {
      i: internetIcon,
      t: "Internet e E-mail",
      d: "Pesquise no Google, envie e receba e-mails, evite golpes e use o YouTube.",
      lessons: "Módulo 5",
    },
    {
      i: typingIcon,
      t: "Digitação Profissional",
      d: "Ganhe velocidade no teclado e produtividade no dia a dia.",
      lessons: "Módulo 6",
    },
  ];
  return (
    <section className="py-4 md:py-6 bg-white/5">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-5">
          <span className="inline-block bg-sky-400/10 text-sky-300 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
            CONTEÚDO COMPLETO
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-white mb-3">Tudo o que você vai aprender</h2>
          <p className="text-slate-300 max-w-2xl mx-auto">
            +90 videoaulas práticas, organizadas em 6 módulos, do básico ao essencial.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mods.map((m) => (
            <div
              key={m.t}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-sky-400/10 flex items-center justify-center mb-4">
                <img src={m.i} alt={m.t} className="w-8 h-8" loading="lazy" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{m.t}</h3>
              <p className="text-slate-300 text-sm mb-3">{m.d}</p>
              <span className="text-xs font-bold text-sky-300 bg-sky-400/10 px-2 py-1 rounded">{m.lessons}</span>
            </div>
          ))}
        </div>
        <div className="text-center mt-5">
          <CTA>Quero ver todas as aulas!</CTA>
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Modules (versão acolhedora, só /icone-2) ─────────────────────────
const ModulesWarm = () => {
  const mods = [
    { i: windowsIcon, n: "1", label: " Windows", t: "Perca o medo do computador", d: "Ligar, usar o mouse e o teclado e guardar suas fotos e arquivos sem medo de apagar nada.", s: "Primeiro passo" },
    { i: wordIcon, n: "2", label: "Word", t: "Escreva seus próprios documentos", d: "Cartas, currículo e receitas. Você digita, arruma e imprime sozinho(a).", s: "Muito usado" },
    { i: excelIcon, n: "3", label: "Excel", t: "Organize suas contas do mês", d: "Monte planilhas simples para controlar gastos, listas e tudo da sua casa.", s: "Mais pedido" },
    { i: powerpointIcon, n: "4", label: "PowerPoint", t: "Crie apresentações bonitas", d: "Monte slides caprichados para o trabalho, a igreja ou a família.", s: "Fácil e bonito" },
    { i: internetIcon, n: "5", label: "Internet, e-mail e anexo", t: "Use a internet com segurança", d: "Pesquise no Google, mande e-mails e aprenda a reconhecer golpes.", s: "Protege você" },
    { i: typingIcon, n: "6", label: "Digitação", t: "Digite mais rápido", d: "Ganhe confiança no teclado e faça tudo com mais agilidade.", s: "Bônus de prática" },
  ];
  const seals = [
    { Icon: HeartHandshake, t: "Ensino com calma" },
    { Icon: Clock, t: "No seu ritmo" },
    { Icon: ShieldCheck, t: "7 dias de garantia" },
    { Icon: Award, t: "Com certificado" },
  ];
  return (
    <section className="py-6 md:py-10 bg-white/5">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-6">
          <span className="inline-flex items-center gap-2 bg-green-500/15 text-green-300 text-sm font-bold px-4 py-2 rounded-full mb-4">
            <HeartHandshake className="w-4 h-4" /> Feito para quem está começando
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-3">
            Um passo de cada vez,<br />
            <span className="text-sky-300">sempre com a minha ajuda</span>
          </h2>
          <p className="text-slate-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Tudo muito simples, do primeiro clique até usar o computador sozinho(a). Você nunca fica perdido(a).
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-8">
          {seals.map(({ Icon, t }) => (
            <div key={t} className="flex flex-col items-center gap-2 rounded-2xl border border-sky-400/30 bg-sky-400/10 px-3 py-4 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-400/20 ring-2 ring-sky-300/40">
                <Icon className="h-6 w-6 text-sky-300" />
              </span>
              <span className="text-base font-bold text-white leading-tight">{t}</span>
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mods.map((m) => (
            <div key={m.t} className="relative bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6">
              <span className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-900 shadow">
                <CheckCircle2 className="h-3.5 w-3.5" /> {m.s}
              </span>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-14 h-14 rounded-xl bg-sky-400/10 flex items-center justify-center shrink-0">
                  <img src={m.i} alt="" className="w-full h-full object-contain" loading="lazy" />
                </div>
                <span className="text-sm font-bold text-sky-300">{m.label}</span>
              </div>
              <h3 className="text-xl md:text-2xl font-black text-white leading-snug mb-2">{m.t}</h3>
              <p className="text-slate-200 text-base md:text-lg leading-relaxed">{m.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-lg md:text-xl font-bold text-white">
          Se travar em alguma aula, é só me chamar. <span className="text-green-300">Eu te ajudo.</span>
        </p>
      </div>
    </section>
  );
};

// ───────────────────────── Social Proof (WhatsApp + Facebook) ─────────────────────────
const audioTestimonials = [
  { name: "Antonio", description: "Depoimento sobre sua experiência com o curso", audioSrc: "/audio/antonio-1.ogg" },
  { name: "Antonio", description: "Superou as dificuldades", audioSrc: "/audio/antonio-2.ogg" },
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
      className={`bg-white/5 border border-white/10 rounded-xl p-4 transition-all ${hasError ? "border-red-300 opacity-50" : "border-white/10 hover:border-sky-400/40 shadow-sm"}`}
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
            <span className="text-white font-semibold text-sm">{testimonial.name}</span>
            <Volume2 className="w-3 h-3 text-sky-300" />
          </div>
          <p className="text-slate-600 text-xs font-medium mb-2">{hasError ? "Áudio não disponível" : testimonial.description}</p>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-sky-400/100 transition-all duration-100" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const SocialProof = () => {
  return (
    <section className="py-4 md:py-6 bg-transparent">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 mb-4 border border-white/10 rounded-full px-5 py-2 bg-white/10">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-2">
                {fbAvatars.slice(0, 5).map((av, i) => (
                  <img key={i} src={av} alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <span className="text-white text-sm font-bold ml-1">+15.000 alunos</span>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-amber-400 text-lg">
                  ★
                </span>
              ))}
              <span className="text-white text-sm font-semibold ml-1">4.9/5</span>
            </div>
          </div>

          <h2 className="text-2xl md:text-4xl font-black text-white mb-3 leading-tight">
            Veja o que dizem os alunos que <span className="text-sky-300">saíram do zero</span>
          </h2>
          <p className="text-base md:text-lg text-slate-300 max-w-3xl mx-auto font-medium">
            Histórias reais de pessoas que{" "}
            <span className="text-white font-bold">não sabiam nem ligar o computador</span> — e hoje usam com total
            confiança
          </p>
        </div>

        {/* WhatsApp + Audios */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-5">
          {/* WhatsApp Screenshots */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-2 mb-4">
              <Smartphone className="w-5 h-5 text-sky-300" />
              <h3 className="text-lg font-bold text-white">Prints de Conversas</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {whatsappScreenshots.map((screenshot, index) => (
                <div key={index} className="bg-slate-100 rounded-xl p-1.5 shadow-lg border border-white/10">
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
              <Volume2 className="w-5 h-5 text-sky-300" />
              <h3 className="text-lg font-bold text-white">Áudios de Alunos</h3>
            </div>
            <div className="space-y-3">
              {audioTestimonials.slice(1, 2).map((testimonial, index) => (
                <AudioPlayerLight key={index} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </div>

        {/* Comentários */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto mb-5">
          {facebookComments.slice(0, 4).map((comment, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-4 shadow-sm">
              <div className="flex gap-3">
                <img src={fbAvatars[index % fbAvatars.length]} alt="" className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-amber-400 text-sm leading-none mb-1">★★★★★</div>
                  <p className="text-slate-200 text-base leading-relaxed">{comment.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight phrase */}
        <div className="text-center my-4 max-w-4xl mx-auto">
          <p className="text-xl md:text-2xl font-black text-white leading-snug">
            Se essas pessoas conseguiram, <span className="text-green-400">você também consegue.</span>
            <br />
            <span className="text-slate-300 font-medium text-lg md:text-xl">Mesmo começando do zero.</span>
          </p>
        </div>

      </div>
    </section>
  );
};

// ───────────────────────── Certificate ─────────────────────────
const Certificate = () => (
  <section className="py-4 md:py-6 bg-white/5">
    <div className="container mx-auto px-4 max-w-5xl">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <img
          src={certificado}
          alt="Certificado de conclusão"
          className="rounded-2xl shadow-xl border border-white/10"
        />
        <div>
          <span className="inline-block bg-sky-400/10 text-sky-300 text-xs font-bold px-3 py-1.5 rounded-full mb-3">
            BÔNUS
          </span>
          <h2 className="text-2xl md:text-4xl font-black text-white mb-4">Você sai com certificado de conclusão</h2>
          <p className="text-slate-200 text-base md:text-lg mb-6">
            Ao terminar o curso, você recebe um certificado digital pra anexar no currículo, no LinkedIn ou pra mostrar
            pra família que <strong>você conseguiu</strong>.
          </p>
          <ul className="space-y-2 mb-6">
            {[
              "Certificado digital válido em todo Brasil",
              "Pronto pra anexar no currículo",
              "Modelo profissional e elegante",
            ].map((x) => (
              <li key={x} className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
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

// ───────────────────────── Primeiro Valor (igual à home) ─────────────────────────
const BonusBeneficios = () => {
  const curso = [
    { I: PqPlay, t: "+90 videoaulas", d: "Passo a passo do zero" },
    { I: PqInfinity, t: "Acesso vitalício", d: "Sem mensalidade" },
    { I: PqChat, t: "Suporte da professora", d: "Tire suas dúvidas" },
    { I: PqAward, t: "Certificado", d: "De conclusão" },
  ];
  const bonus = [
    { I: PqTrend, t: "Mercado de Trabalho", v: "R$ 127" },
    { I: PqKeys, t: "Atalhos Essenciais", v: "R$ 47" },
    { I: PqFile, t: "Currículo Profissional", v: "R$ 97" },
    { I: PqMail, t: "E-mail Profissional", v: "R$ 97" },
  ];
  return (
    <section className="py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-5">
          <span className="inline-block bg-blue-700 !text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide mb-2">Pacote completo</span>
          <h2 className="font-black text-slate-900 text-2xl md:text-4xl leading-tight">Tudo o que você recebe hoje</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {curso.map(({ I, t, d }) => (
            <div key={t} className="rounded-2xl bg-white border-2 border-sky-200 shadow-lg px-3 py-2.5 flex items-center gap-3 text-left">
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 shadow-md">
                <I className="h-6 w-6 !text-white" />
              </div><div>
              <p className="font-black text-slate-900 text-[17px] leading-tight">{t}</p>
              <p className="text-[14px] text-slate-600 mt-0.5">{d}</p></div>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-3xl bg-gradient-to-br from-amber-50 to-yellow-100 border-2 border-amber-300 shadow-lg p-4 md:p-6">
          <p className="flex items-center justify-center gap-2 font-black text-amber-800 text-lg mb-3">
            <PqGift className="h-6 w-6" /> 4 bônus de presente
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {bonus.map(({ I, t, v }) => (
              <div key={t} className="rounded-2xl bg-white border border-amber-200 shadow px-3 py-2.5 flex items-center gap-3 text-left">
                <div className="shrink-0 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 shadow">
                  <I className="h-6 w-6 !text-white" />
                </div><div>
                <p className="font-black text-slate-900 text-[15px] leading-tight">{t}</p>
                <p className="text-[13px] text-slate-500 mt-1"><span className="line-through">{v}</span> <strong className="text-green-700">Grátis</strong></p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="hc3-offer mt-4 rounded-2xl border-2 border-dashed border-green-300 bg-green-50 px-4 py-4 text-center">
          <p className="text-base text-slate-600">Só os bônus valem <span className="font-bold line-through decoration-red-500 decoration-2">R$ 368</span></p>
          <p className="mt-1 text-lg font-black leading-tight text-slate-900">Hoje você leva <span className="!text-green-700">tudo por R$ 297</span></p>
          <Button onClick={openCheckout} className="hc3-offer-button cta-pulse mt-3 h-auto w-full gap-1.5 rounded-xl px-2 py-3.5 text-xl font-extrabold leading-tight min-[390px]:text-[22px]">
            <Monitor className="h-[1em] w-[1em] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Quero tudo isso!</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

const ParaQuemSection = () => {
  const itens = [
    { I: PqUsers, b: "Cansou de pedir ajuda", t: "para filhos, parentes ou colegas." },
    { I: PqShield, b: "Tem medo de errar", t: "ou estragar o computador ao mexer." },
    { I: PqBriefcase, b: "Precisa no trabalho", t: "ou nos estudos: Word, Excel e e-mails." },
    { I: PqClock, b: "Quer aprender do zero", t: "no seu ritmo, com calma e paciência." },
  ];
  return (
    <section className="py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-5">
          <span className="inline-block bg-blue-700 !text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide mb-2">Feito para você</span>
          <h2 className="font-black text-slate-900 text-2xl md:text-4xl leading-tight">Este curso é para você se...</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {itens.map(({ I, b, t }) => (
            <div key={b} className="rounded-2xl bg-white border-2 border-sky-200 shadow-lg px-3 py-2.5 flex items-center gap-3 text-left">
              <div className="shrink-0 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 shadow-md">
                <I className="h-6 w-6 !text-white" />
              </div>
              <p className="text-[15px] leading-snug text-slate-700"><strong className="font-black text-slate-900 text-[17px] leading-tight">{b}</strong> {t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OFFER_SEALS = [
  { icon: ShieldCheck, tone: "text-green-600", lines: ["7 dias", "de garantia"] },
  { icon: Lock, tone: "text-blue-600", lines: ["Compra", "100% segura"] },
  { icon: Zap, tone: "text-orange-500", lines: ["Acesso", "imediato"] },
  { icon: MessageCircle, tone: "text-teal-600", lines: ["Suporte por", "WhatsApp"] },
];

const MiniValueSection = () => (
  <section id="primeiro-valor" className="py-6 md:py-8 px-3">
    <div className="hc3-offer relative mx-auto max-w-md overflow-hidden rounded-3xl border-4 border-border bg-background text-center text-foreground shadow-2xl">
      <div className="bg-gradient-to-r from-blue-700 to-sky-600 px-4 py-2.5">
        <p className="text-sm font-black uppercase tracking-wide !text-white">Oferta especial · Acesso vitalício</p>
      </div>
      <div className="px-5 pb-6 pt-5">
        <h2 className="text-2xl font-black leading-tight text-foreground">Curso Completo de Informática</h2>
        <p className="mt-1 text-base text-muted-foreground">Do zero, com calma e no seu ritmo</p>
        <div className="mt-5 rounded-2xl border-2 border-dashed border-green-300 bg-green-50/70 px-4 py-4">
          <p className="text-lg text-muted-foreground">De <span className="font-bold line-through decoration-red-500 decoration-2">R$ 497,00</span> por apenas</p>
          <p className="mt-1 text-[45px] font-black leading-none text-success">R$ 297</p>
          <p className="mt-2 text-lg text-muted-foreground">ou <strong className="text-foreground">12x de R$ 30,72</strong> no cartão</p>
          <p className="mt-2 flex items-center justify-center gap-1.5 whitespace-nowrap font-bold !text-green-700 [font-size:min(4.2vw,17px)]">
            <Zap className="h-[1.2em] w-[1.2em] shrink-0 !text-green-700" aria-hidden="true" /> Acesso imediato
          </p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-1.5 text-base font-black text-slate-900">
            <CheckCircle2 className="h-5 w-5 shrink-0" /> Você economiza R$ 200
          </p>
        </div>
        <p className="mt-3 text-base font-semibold text-foreground">Pagamento único · Seu para sempre</p>
        <div className="mt-4">
          <Button onClick={openCheckout} className="hc3-offer-button cta-pulse h-auto w-full gap-1.5 rounded-xl px-2 py-4 text-xl font-extrabold leading-tight min-[360px]:text-[23px] min-[390px]:text-2xl md:text-[26px]">
            <Monitor className="h-[1em] w-[1em] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Quero começar agora!</span>
          </Button>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-x-1">
          {OFFER_SEALS.map((s) => (
            <div key={s.lines.join(" ")} className="flex flex-col items-center gap-1 text-center">
              <s.icon className={`seal-pulse h-10 w-10 shrink-0 ${s.tone}`} strokeWidth={2} aria-hidden="true" />
              <span className="text-[11px] font-extrabold uppercase leading-tight text-foreground min-[390px]:text-xs">{s.lines[0]}<br />{s.lines[1]}</span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl border-2 border-green-200 bg-green-50 px-2 py-3 text-center">
          <p className="flex items-center justify-center gap-1.5 font-black uppercase !text-green-700 [font-size:min(3.7vw,17px)] whitespace-nowrap">
            <ShieldCheck className="h-[1.25em] w-[1.25em] shrink-0 !text-green-700" aria-hidden="true" /> Garantia incondicional de 7 dias
          </p>
          <p className="mt-2 [font-size:min(4vw,16px)] leading-snug !text-slate-700">
            <strong className="!text-blue-600">RISCO ZERO!</strong> Se não gostar, devolvemos <strong className="!text-green-700">100% do seu dinheiro.</strong>
          </p>
        </div>
      </div>
    </div>
  </section>
);

// ───────────────────────── Pricing ─────────────────────────
const Pricing = () => (
  <section id="oferta" className="hc3-dark py-4 md:py-6 bg-gradient-to-b from-blue-600 to-blue-700 text-white">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="text-center mb-8">
        <span className="inline-block bg-yellow-400 text-blue-900 text-xs font-black px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">
          🔥 Oferta especial • 40% OFF
        </span>
        <h2 className="text-3xl md:text-5xl font-black mb-3">Garanta sua vaga hoje</h2>
        <p className="text-blue-100 text-base md:text-lg">Acesso vitalício • Comece agora mesmo</p>
      </div>

      <div className="bg-white text-slate-900 rounded-3xl shadow-2xl p-6 md:p-10 border-4 border-yellow-400">
        <h3 className="text-xl md:text-2xl font-black text-slate-900 text-center mb-2">Curso Completo de Informática</h3>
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
            "Acesso pelo computador",
          ].map((x) => (
            <li key={x} className="flex items-start gap-3 text-slate-800 font-medium">
              <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
              {x}
            </li>
          ))}
        </ul>

        <CTA keep>Quero aproveitar o desconto!</CTA>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mt-5 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-green-400" /> Pagamento 100% seguro
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-green-400" /> 7 dias de garantia
          </span>
        </div>
      </div>
    </div>
  </section>
);

// ───────────────────────── Guarantee ─────────────────────────
const GuaranteeBlock = () => (
  <section className="py-4 md:py-6 bg-transparent">
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="bg-green-500/10 border-2 border-green-600 rounded-3xl p-6 md:p-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-600 mb-5">
          <ShieldCheck className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl md:text-4xl font-black text-white mb-3">Garantia incondicional de 7 dias</h2>
        <p className="text-slate-200 text-base md:text-lg leading-relaxed">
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
    <section className="py-4 md:py-6 bg-white/5">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-2xl md:text-4xl font-black text-center text-white mb-5">Perguntas frequentes</h2>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-3 p-5 text-left"
              >
                <span className="font-bold text-white">{f.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-600 shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && <div className="px-5 pb-5 text-slate-200 leading-relaxed">{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ───────────────────────── Final CTA ─────────────────────────
const FinalCTA = () => (
  <section className="hc3-dark py-4 md:py-6 bg-slate-900 text-white">
    <div className="container mx-auto px-4 max-w-3xl text-center">
      <InfinityIcon className="w-12 h-12 text-green-400 mx-auto mb-4" />
      <h2 className="text-3xl md:text-5xl font-black mb-4">Pare de depender dos outros pra usar o computador</h2>
      <p className="text-slate-300 text-base md:text-lg mb-8 max-w-2xl mx-auto">
        Em poucas semanas você vai olhar pra trás e não vai acreditar como era difícil antes. Sua vida fica mais leve,
        mais independente. <strong className="text-white">Hoje é o dia.</strong>
      </p>
      <CTA>Quero começar agora!</CTA>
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
    <section className="hc3-dark py-4 md:py-6 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center mb-5">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/100/30 rounded-full blur-2xl scale-150" />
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
                Quero tirar minhas dúvidas
                <br /> com a professora Elisa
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
      <p className="mb-3 text-slate-400">CNPJ: 32.373.460/0001-51</p>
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
const StickyMobile = () => {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-white/10 bg-slate-900/85 px-2 pb-3 pt-2 backdrop-blur-xl shadow-xl">
      <p className="mb-1.5 flex items-center justify-center gap-1.5 whitespace-nowrap text-center [font-size:min(3.9vw,15px)] font-bold text-white">
        <GraduationCap className="h-[1.1em] w-[1.1em] shrink-0 text-emerald-400" aria-hidden="true" />
        7 dias de garantia + Suporte da professora
      </p>
      <button
        onClick={openCheckout}
        className="cta-pulse cta-shine relative flex w-full items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-b from-whatsapp to-whatsapp-strong py-4 [font-size:min(7.9vw,32px)] leading-[1.15] font-extrabold tracking-tight text-whatsapp-foreground shadow-[0_0_24px_rgba(37,211,102,0.55)] ring-2 ring-emerald-300/60 active:brightness-95"
      >
        <Monitor className="w-5 h-5 shrink-0" /> Quero começar agora!
      </button>
    </div>
  );
};

// ───────────────────────── WhatsApp extra ─────────────────────────
const WHATS_LINK =
  "https://api.whatsapp.com/send?phone=5545988287082&text=" +
  encodeURIComponent("Olá, professora Elisa! Vi no site as informações do curso, mas ainda tenho dúvidas. Pode me ajudar?");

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
    const check = () => {
      const el = document.getElementById("primeiro-valor");
      if (!el) return;
      if (el.getBoundingClientRect().bottom < window.innerHeight) setShow(true);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  if (!show) return null;
  return (
    <a
      href={WHATS_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackWhats}
      aria-label="Tire suas dúvidas no WhatsApp"
      className="fixed right-4 bottom-24 md:bottom-6 z-40 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold px-4 py-3.5 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center gap-2"
    >
      <WhatsIcon className="w-6 h-6" />
      <span className="text-sm hidden sm:inline">Tire suas dúvidas</span>
    </a>
  );
};

const WhatsAposAulas = ({ bg = "bg-transparent" }: { bg?: string }) => (
  <section className={`py-4 md:py-6 ${bg}`}>
    <div className="container mx-auto px-4 max-w-3xl">
      <div className="bg-green-500/10 border-2 border-green-500 rounded-2xl px-4 py-4 md:px-6 md:py-5 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5">
          <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0">
            <img
              src="/images/elisa-whatsapp.jpg"
              alt="Professora Elisa"
              loading="lazy"
              decoding="async"
              style={{ objectPosition: "47% 16%" }}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-4 border-green-500 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xl md:text-2xl font-extrabold text-white leading-tight">
                Ficou com alguma dúvida?
              </p>
              <p className="mt-0.5 text-sm md:text-base text-slate-200 leading-snug">
                Gostou do curso, mas ainda tem alguma dúvida?{"\u00a0"}
                <span className="font-bold text-green-300">
                  Estou aqui para te ajudar.
                </span>
              </p>
            </div>
          </div>
          <a
            href={WHATS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackWhats}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#12873E] text-white font-extrabold px-5 py-3 rounded-xl shrink-0 shadow-md text-base md:text-lg"
          >
            <WhatsIcon className="w-5 h-5" />
            <span>Falar com a Profª Elisa</span>
          </a>
        </div>
      </div>
    </div>
  </section>
);


// ───────────────────────── Page ─────────────────────────
const VendasNovo = ({ videoThumb, centerPlay, instructorPhoto, instructorFirst, minimalCtas = false, hideWhatsFloat = false, headline, hidePrograms = false, headerLogo, showCourseSeals = false }: { videoThumb?: string; centerPlay?: boolean; instructorPhoto?: string; instructorFirst?: boolean; minimalCtas?: boolean; hideWhatsFloat?: boolean; headline?: ReactNode; hidePrograms?: boolean; headerLogo?: string; showCourseSeals?: boolean }) => {
  useEffect(() => {
    document.title = "Aprenda Informática do Zero • Curso Online com Garantia";
  }, []);
  return (
    <MinimalCtas.Provider value={minimalCtas}>
    <div className="home-copia-3-light min-h-screen pb-20 md:pb-0">
      <Header light logo={headerLogo} />
      <Hero videoThumb={videoThumb} centerPlay={centerPlay} headline={headline} hidePrograms={hidePrograms} showCourseSeals={showCourseSeals} />
      {instructorFirst && <Instructor photo={instructorPhoto} />}
      <AulaDemonstrativa />
      <ParaQuemSection />
      <MiniValueSection />
      <BonusBeneficios />
      {!instructorFirst && <Instructor photo={instructorPhoto} />}
      <SocialProof />
      {!minimalCtas && <WhatsAposAulas bg="bg-white/5" />}
      <Method />
      {minimalCtas ? <ModulesWarm /> : <Modules />}
      {!minimalCtas && <WhatsAposAulas />}
      <Certificate />
      <GuaranteeBlock />
      <SuporteProfessora />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyMobile />
      {!hideWhatsFloat && <WhatsFloat />}
    </div>
    </MinimalCtas.Provider>
  );
};

export default VendasNovo;
