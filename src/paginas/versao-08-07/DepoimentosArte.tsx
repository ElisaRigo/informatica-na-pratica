import { useRef, useState } from "react";
import { ShieldCheck, Play, Pause } from "lucide-react";
import { Stars, Sparks } from "./home-proof-shared";

const AudioBubble = () => {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [p, setP] = useState(0);
  const [t, setT] = useState("0:24");
  const toggle = () => {
    const a = ref.current; if (!a) return;
    if (playing) a.pause(); else a.play().catch(() => {});
  };
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const bars = [4, 8, 12, 7, 14, 10, 5, 11, 15, 8, 6, 12, 9, 13, 5, 8, 11, 6];
  return (
    <button type="button" onClick={toggle} aria-label={playing ? "Pausar áudio do Vanderlei" : "Ouvir áudio do Vanderlei"}
      className="flex items-center gap-1.5 bg-white rounded-2xl shadow-md border border-slate-200 px-1.5 py-1 w-full">
      <span className="w-6 h-6 rounded-full bg-[#1677ff] text-white grid place-items-center shrink-0">
        {playing ? <Pause className="w-3.5 h-3.5" fill="currentColor" /> : <Play className="w-3.5 h-3.5 ml-0.5" fill="currentColor" />}
      </span>
      <span className="flex items-center gap-[2px] flex-1 h-5 overflow-hidden">
        {bars.map((h, i) => (
          <span key={i} className={`w-[2px] rounded-full ${i / bars.length < p ? "bg-[#1677ff]" : "bg-sky-300"}`} style={{ height: h }} />
        ))}
      </span>
      <span className="text-[10px] text-slate-500 shrink-0">{t}</span>
      <audio ref={ref} src="/audio/vanderlei.ogg" preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setP(0); }}
        onTimeUpdate={(e) => { const a = e.currentTarget; if (a.duration) { setP(a.currentTime / a.duration); setT(fmt(a.duration - a.currentTime)); } }} />
    </button>
  );
};

export const DepoimentosArte = () => (
  <section className="py-6 md:py-10" style={{ background: "linear-gradient(180deg,#eaf4ff 0%,#ffffff 55%,#eaf4ff 100%)" }}>
    <div className="max-w-5xl mx-auto px-3">
      <div className="rounded-[28px] bg-gradient-to-b from-white to-sky-50 border border-sky-100 shadow-[0_10px_40px_-10px_rgba(22,119,255,0.3)] overflow-hidden">
        <div className="text-center pt-6 px-3">
          <div className="flex items-center justify-center gap-1">
            <Sparks side="l" color="#1677ff" />
            <h2 className="font-hero text-[#0b1f4d] leading-[1.1] text-[min(6.6vw,46px)] whitespace-nowrap">Quem aprendeu comigo</h2>
            <Sparks side="r" color="#1677ff" />
          </div>
          <h2 className="font-hero text-[#1677ff] leading-[1.15] text-[min(8vw,52px)]">conta como foi</h2>
          <svg viewBox="0 0 200 10" className="w-48 mx-auto" aria-hidden><path d="M5 6 Q100 0 195 6" stroke="#ffc400" strokeWidth="4" fill="none" strokeLinecap="round" /></svg>
        </div>
        <div className="grid grid-cols-3 gap-2 px-3 mt-4">
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-1.5 flex flex-col">
            <div className="flex gap-1 flex-1">
              <img src="/images/depo-aluna-1.jpg" alt="Aluna do curso" loading="lazy" className="w-1/2 object-cover object-cover rounded-xl" />
              <div className="w-1/2 bg-[#e7f8dc] rounded-xl p-1 text-[min(1.9vw,11px)] leading-[1.2] text-slate-700">
                Prof, estou amando o curso! Aprendo no meu ritmo e hoje já faço minhas planilhas sozinha!
              </div>
            </div>
            <div className="flex justify-center mt-1.5"><Stars size="text-[min(3vw,16px)]" /></div>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-1.5 flex flex-col">
            <div className="relative flex-1">
              <img src="/images/depo-vanderlei.jpg" alt="Vanderlei, aluno do curso" loading="lazy" className="w-full h-full min-h-[120px] object-cover rounded-xl" />
              <div className="absolute inset-x-1 bottom-1"><AudioBubble /></div>
            </div>
            <div className="flex justify-center mt-1.5"><Stars size="text-[min(3vw,16px)]" /></div>
          </div>
          <div className="bg-white rounded-2xl shadow-md border border-slate-100 p-1.5 flex flex-col">
            <img src="/images/depo-aluna-2.jpg" alt="Aluna com sua planilha no computador" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-xl flex-1" />
            <div className="flex justify-center mt-1.5"><Stars size="text-[min(3vw,16px)]" /></div>
          </div>
        </div>
        <div className="relative mt-5 pb-0">
          <div className="flex items-center justify-center gap-3 px-6">
            <span className="h-[2px] flex-1 bg-sky-300 rounded" />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0b3fa8] to-[#1677ff] text-white font-black px-4 py-2 text-[min(3.8vw,18px)] shadow-lg">
              <ShieldCheck className="w-5 h-5" /> Resultados Reais
            </span>
            <span className="h-[2px] flex-1 bg-sky-300 rounded" />
          </div>
          <div className="h-5 mt-3 bg-gradient-to-r from-[#0a2a73] to-[#1677ff]" style={{ clipPath: "ellipse(70% 100% at 50% 100%)" }} />
        </div>
      </div>
    </div>
  </section>
);
