import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import "./arte.css";

const Rays = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 42 44" fill="none" aria-hidden="true">
    <path d="M25 4L19 16M37 12L27 21M40 27L29 28M8 12L16 21M4 27L15 28" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const ArtHero = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="versao0807-art-hero">
      <header className="art-header">
        <img
          className="art-logo"
          src="/images/logo-initial-home.png"
          alt="Informática na Prática"
          width={52}
          height={52}
          loading="eager"
          fetchPriority="high"
        />
        <div className="art-brand-wrap">
          <Rays className="art-brand-rays art-brand-rays-left" />
          <p className="art-brand">Curso de <span>Informática</span></p>
          <Rays className="art-brand-rays art-brand-rays-right" />
        </div>
        <p className="art-tagline">100% ONLINE • DO ZERO • SIMPLES E FÁCIL</p>
      </header>

      <section className="art-main" aria-labelledby="art-title">
        <h1 id="art-title" className="art-title">
          <span className="art-title-top">Aprenda a usar o</span>
          <span className="art-computer">Computador</span>
        </h1>
        <p className="art-reassurance">Mesmo que você nunca<br /> tenha ligado um na vida.</p>

        <div className={`art-scene${isPlaying ? " art-scene-playing" : ""}`}>
          {isPlaying ? (
            <iframe
              src="https://www.youtube-nocookie.com/embed/0kFjFZX5c9I?rel=0&modestbranding=1&controls=1&playsinline=1&iv_load_policy=3&fs=1&autoplay=1"
              title="Recado da Professora Elisa"
              className="art-video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <>
              <img
                className="art-photo"
                src="/images/hero-08-07-professora.jpg"
                alt="Professora Elisa sorrindo ao computador"
                width={1200}
                height={896}
                loading="eager"
                fetchPriority="high"
              />
              <div className="art-navy-card">
                <p className="art-card-white">Você também<br />consegue</p>
                <p className="art-card-learn">aprender!</p>
                <p className="art-card-start">Mesmo começando</p>
                <p className="art-card-zero">do ZERO</p>
              </div>
              <Rays className="art-scene-rays" />
              <button
                type="button"
                className="art-play"
                aria-label="Assistir ao recado da Professora Elisa"
                data-home-video-trigger
                onClick={() => setIsPlaying(true)}
              >
                <Play aria-hidden="true" fill="currentColor" strokeWidth={1.5} />
              </button>
            </>
          )}
        </div>

        <p className="art-promise">
          Perca o <em>MEDO</em> do computador e<br />{" "}
          aprenda sem depender de<br className="art-mobile-break" /> mais <strong>NINGUÉM!</strong>
        </p>
        <div className="art-cta-wrap">
          <button type="button" className="art-cta" data-home-checkout-trigger onClick={() => openHotmartCheckout()}>
            <span>Sim, quero aprender!</span>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ArtHero;
