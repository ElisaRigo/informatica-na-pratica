import { useState } from "react";
import { X } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";

export const HOME_ART_SRC = "/images/home-arte-primeira-dobra.jpg";

/** The owner's finished art as the home's first fold; only the play and the buy areas are interactive. */
const ImageHero = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="home-art-hero" aria-label="Curso de Informática — Aprenda a usar o Computador">
      <div className="home-art-frame">
        <img src={HOME_ART_SRC} alt="Curso de Informática: aprenda a usar o computador, mesmo que você nunca tenha ligado um na vida" width={1039} height={1514} loading="eager" fetchPriority="high" />
        <button type="button" data-home-video-trigger className="home-art-play" aria-label="Assistir ao primeiro vídeo" onClick={() => setIsPlaying(true)} />
        <button type="button" data-home-checkout-trigger className="home-art-cta" aria-label="Sim, quero aprender!" onClick={() => openHotmartCheckout()} />
      </div>
      {isPlaying && (
        <div className="home-art-modal" role="dialog" aria-label="Primeiro vídeo" onClick={() => setIsPlaying(false)}>
          <div className="home-art-video" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="home-art-close" aria-label="Fechar vídeo" onClick={() => setIsPlaying(false)}><X /></button>
            <iframe
              src="https://www.youtube-nocookie.com/embed/0kFjFZX5c9I?rel=0&modestbranding=1&controls=1&playsinline=1&iv_load_policy=3&fs=1&autoplay=1"
              title="Recado da Professora Elisa"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ImageHero;
