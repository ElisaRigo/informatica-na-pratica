import logo from "@/assets/logo-blue.png";

/** Top copied from /home-copia-3 (logo, course name and headline), local to /home-copia-5. */
const HomeCopia3Top = () => (
  <>
    <header className="border-b border-slate-200 bg-white py-2">
      <div className="container mx-auto flex flex-col items-center justify-center gap-2 px-3 md:gap-4 md:px-4">
        <div className="relative shrink-0">
          <div className="absolute -inset-3 rounded-2xl bg-gradient-to-r from-sky-300/40 via-cyan-200/30 to-sky-300/40 opacity-60 blur-xl" />
          <div className="relative rounded-xl border border-slate-200 bg-white p-2.5 shadow-lg md:p-4">
            <img src={logo} alt="Informática na Prática" className="h-16 drop-shadow-lg md:h-24 lg:h-28" />
          </div>
        </div>
        <p className="text-center leading-none">
          <span className="block whitespace-nowrap text-[8.8vw] font-black tracking-tight text-slate-900 sm:text-3xl md:text-5xl">
            Curso de{"\u00a0"}
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">Informática</span>
          </span>
          <span className="mt-1.5 block whitespace-nowrap text-[3vw] font-bold uppercase tracking-[0.14em] text-slate-700 sm:text-xs md:text-sm">
            {"\u00a0 100% ONLINE - DO ZERO - SIMPLES E FÁCIL"}
          </span>
        </p>
      </div>
    </header>
    <section className="bg-gradient-to-b from-blue-50 to-slate-50 px-4 pb-4 pt-3">
      <h1 className="mx-auto w-full max-w-6xl text-center font-black leading-tight text-slate-900">
        <span className="block whitespace-nowrap leading-none [font-size:calc((100vw_-_32px)/8)] md:[font-size:min(calc((100vw_-_32px)/7),5.5rem)]">Aprenda usar o</span>
        <span className="relative mt-1 block w-full leading-none">
          <span className="relative z-10 whitespace-nowrap text-[46px] font-black leading-none min-[375px]:text-[54px] sm:text-[80px] md:[font-size:min(calc((100vw_-_32px)/7),9rem)]">
            <span className="bg-gradient-to-r from-blue-700 via-sky-600 to-blue-700 bg-clip-text text-transparent">Computador</span>
          </span>
          <span className="absolute inset-x-0 bottom-[0.04em] z-0 h-1 rounded-full bg-gradient-to-r from-sky-400/0 via-cyan-300/80 to-sky-400/0 md:h-2" />
        </span>
        <span className="mt-1 block text-[6.7vw] leading-tight md:text-[4.6rem]">Mesmo que você nunca tenha ligado um na vida.</span>
      </h1>
    </section>
  </>
);

export default HomeCopia3Top;
