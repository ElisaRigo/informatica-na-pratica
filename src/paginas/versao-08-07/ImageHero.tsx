import { useEffect, useRef, useState } from "react";
import { Monitor } from "lucide-react";
import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";

export const HOME_ART_SRC = "/images/home-arte-parte-1.jpg";

/** The owner's finished art as the home's first fold; only the play and the buy areas are interactive. */
const ImageHero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPlaying || !playerRef.current) return;

    // Remove the iframe as soon as the entire player leaves the viewport,
    // stopping playback and restoring the original cover for the return scroll.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setIsPlaying(false);
    }, { threshold: 0 });
    observer.observe(playerRef.current);
    return () => observer.disconnect();
  }, [isPlaying]);

  return (
    <section className="home-art-hero" aria-label="Curso de Informática — Aprenda a usar o Computador">
      <div className="home-art-frame">
        <img src={HOME_ART_SRC} alt="Curso de Informática — 100% online, do zero, simples e fácil" width={1039} height={335} loading="eager" fetchPriority="high" />
        <div className="home-art-joined">
{isPlaying ? (
          <div className="home-art-playback">
            <img src="/images/home-arte-video-copy.jpg" alt="Aprenda a usar o computador, mesmo que você nunca tenha ligado um na vida" width={1039} height={370} loading="eager" />
            <div ref={playerRef} className="home-art-inline-video" data-home-video-player>
              <iframe
                src="https://www.youtube-nocookie.com/embed/0kFjFZX5c9I?rel=0&modestbranding=1&controls=1&playsinline=1&iv_load_policy=3&fs=1&autoplay=1"
                title="Recado da Professora Elisa"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        ) : (
          <div className="home-art-part">
            <img src="/images/home-arte-parte-2.jpg" alt="Aprenda a usar o computador, mesmo que você nunca tenha ligado um na vida" width={1039} height={795} loading="eager" />
            <button type="button" data-home-video-trigger className="home-art-play" aria-label="Assistir ao primeiro vídeo" onClick={() => setIsPlaying(true)} />
          </div>
        )}
                <img src="/images/home-arte-parte-3.jpg" alt="Perca o medo do computador e aprenda sem depender de mais ninguém" width={1039} height={122} loading="eager" />
</div>
<img src="/images/home-arte-parte-4.jpg" alt="Mais de 15.000 alunos, avaliação 4,9 de 5" width={1039} height={120} loading="eager" />
        <div className="home-art-part">
          <img src="/images/home-arte-parte-5.jpg" alt="" width={1039} height={142} loading="eager" />
          <button type="button" data-home-checkout-trigger className="home-art-cta" aria-label="Sim, quero aprender!" onClick={() => openHotmartCheckout()}><Monitor aria-hidden="true" /><span>Sim, quero aprender!</span></button>
        </div>
      </div>
    </section>
  );
};

export default ImageHero;
