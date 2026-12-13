export const ValueCTA = ({ enlarged = false }: { enlarged?: boolean }) => (
  <button
    onClick={() => (window as any).openCheckout?.()}
    className={`group relative w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-success to-accent text-white font-black leading-tight py-4 md:py-5 rounded-xl shadow-2xl shadow-success/40 hover:shadow-success/60 hover:scale-[1.02] transition-[transform,box-shadow] duration-300 overflow-hidden ${enlarged ? "px-2 text-[min(6.1vw,26px)] md:text-[32px] tracking-[-0.035em]" : "px-4 text-[min(5.5vw,22px)] md:text-[28px]"}`}
  >
    <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
    <span className="relative whitespace-nowrap">🎯 Quero começar agora!</span>
  </button>
);