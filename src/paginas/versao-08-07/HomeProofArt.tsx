import { Monitor, ArrowRight, Users } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import { Stars, Sparks, Mark, depoCards } from "./home-proof-shared";

export const HomeProofArt = () => (
  <section className="home-proof py-6 md:py-10" style={{ background: "linear-gradient(180deg,#eaf4ff 0%,#ffffff 55%,#eaf4ff 100%)" }}>
    <div className="home-proof__wrap max-w-5xl mx-auto px-3">
      <div className="home-proof__card rounded-[28px] overflow-hidden bg-gradient-to-b from-white to-sky-50 shadow-[0_10px_40px_-10px_rgba(22,119,255,0.35)] border border-sky-100 pb-5">
        <div className="text-center pt-6 px-3">
          <h2 className="font-hero text-[#0b1f4d] leading-[1.1] text-[min(6.6vw,46px)] whitespace-nowrap">Viu como você também</h2>
          <div className="flex items-center justify-center gap-1 mt-1">
            <Sparks side="l" color="#ffc400" />
            <h2 className="font-hero text-[#0b1f4d] leading-[1.15] text-[min(6.6vw,46px)] whitespace-nowrap"><Mark>consegue aprender?</Mark></h2>
            <Sparks side="r" color="#ffc400" />
          </div>
          <p className="mt-3 text-[#1e2a4a] font-semibold text-[min(4vw,20px)] leading-snug max-w-[34ch] mx-auto">
            Imagine tudo o que poderá fazer com o computador depois de concluir seu curso!
          </p>
          <svg viewBox="0 0 200 10" className="w-40 mx-auto mt-1" aria-hidden><path d="M5 6 Q100 0 195 6" stroke="#ffc400" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
        </div>
        <img src="/images/depo-grupo.jpg" alt="Alunos sorrindo com seus notebooks" loading="lazy" className="w-full aspect-[16/9] object-cover mt-2" />
        <div className="mx-3 -mt-8 relative rounded-full bg-gradient-to-r from-[#0a2a73] to-[#0b3fa8] border-2 border-sky-300/50 shadow-xl flex items-center gap-3 px-5 py-3">
          <Users className="w-9 h-9 text-white shrink-0" fill="currentColor" />
          <span className="w-px self-stretch bg-white/40" />
          <p className="text-white font-black italic leading-tight text-[min(4.6vw,24px)]">
            Alunos que <span className="bg-[#ffd21f] text-[#0b1f4d] px-1.5 rounded-md not-italic">venceram o medo</span> e aprenderam no seu ritmo
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 px-3 mt-4">
          {depoCards.map((c) => (
            <div key={c.n} className="bg-white rounded-2xl shadow-md border border-slate-100 p-2 md:p-4">
              <div className="flex items-center gap-1.5">
                <img src={c.img} alt={c.n} loading="lazy" className="w-9 h-9 md:w-14 md:h-14 rounded-full object-cover shrink-0" />
                <div className="min-w-0">
                  <p className="font-black text-[#0b1f4d] text-[min(2.6vw,15px)] leading-tight">{c.n}</p>
                  <Stars size="text-[min(2.8vw,16px)]" />
                </div>
              </div>
              <p className="mt-2 italic text-[#1e3a8a] text-[min(2.6vw,15px)] leading-snug">
                <span className="text-[#1677ff] font-black not-italic text-lg leading-none mr-0.5">“</span>{c.t}
              </p>
              <svg viewBox="0 0 100 8" className="w-3/4 mx-auto mt-2" aria-hidden><path d="M3 5 Q50 0 97 5" stroke="#ffc400" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
            </div>
          ))}
        </div>
        <div className="px-3 mt-5">
          <button type="button" onClick={() => openHotmartCheckout()} data-home-checkout-trigger
            className="w-full rounded-full bg-gradient-to-b from-[#2fd36a] to-[#13a54a] border-2 border-[#7ef0a6] text-white font-black text-[min(4.1vw,24px)] whitespace-nowrap py-4 px-4 flex items-center justify-center gap-2 shadow-[0_8px_24px_-6px_rgba(19,165,74,0.7)] hover:brightness-105 transition">
            <Monitor className="w-6 h-6 shrink-0" /> Também quero aprender <ArrowRight className="w-6 h-6 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default HomeProofArt;
