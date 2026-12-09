import type { ReactNode } from "react";

export const Stars = ({ size = "text-base" }: { size?: string }) => (
  <div className={`flex gap-0.5 text-amber-400 ${size}`} aria-label="5 estrelas">{"★★★★★"}</div>
);

export const Sparks = ({ side, color }: { side: "l" | "r"; color: string }) => (
  <svg viewBox="0 0 30 30" className={`w-6 h-6 md:w-9 md:h-9 shrink-0 ${side === "r" ? "-scale-x-100" : ""}`} aria-hidden>
    <g stroke={color} strokeWidth="3.2" strokeLinecap="round">
      <path d="M22 6 L27 2" /><path d="M20 15 L28 15" /><path d="M22 24 L27 28" />
    </g>
  </svg>
);

export const Mark = ({ children }: { children: ReactNode }) => (
  <span className="relative inline-block px-2 z-0">
    <span className="absolute inset-x-0 top-[12%] bottom-[8%] bg-[#ffd21f] -z-10 rounded-[10px] -rotate-1" />
    {children}
  </span>
);

export const depoCards = [
  { n: "Maria Aparecida", img: "/images/depo-av-maria.jpg", t: "Eu tinha muito medo do computador e achava que não ia conseguir. As aulas são simples, explicadas com calma, e hoje já uso o computador sozinha!" },
  { n: "Carlos Eduardo", img: "/images/depo-av-carlos.jpg", t: "O curso é excelente! Aprendi do zero, no meu ritmo, e agora já faço meus documentos, planilhas e até envio e-mails com segurança." },
  { n: "Rosemeire Silva", img: "/images/depo-av-rose.jpg", t: "O que mais gostei foi a paciência e a didática da professora. Eu sempre travava, mas com esse curso finalmente consegui aprender!" },
];
