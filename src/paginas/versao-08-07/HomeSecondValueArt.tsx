import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import { Monitor } from "lucide-react";
import "./home-second-value.css";

const HomeSecondValueArt = () => (
  <section id="oferta" className="home-second-value" aria-labelledby="home-second-value-title">
    <div className="home-second-value__shell home-second-value__shell--image">
      <h2 id="home-second-value-title" className="sr-only">Aprenda a usar o computador por R$ 297,00 ou 12x de R$ 30,72</h2>
      <img className="home-second-value__art" src="/images/home-segundo-valor-arte-v3.jpg" width={1024} height={1536} alt="Aprenda a usar o computador mesmo que você nunca tenha ligado um na vida: 4 bônus exclusivos, suporte pelo WhatsApp, acesso vitalício e garantia de 7 dias. De R$ 497,00 por R$ 297,00 ou 12x de R$ 30,72 no cartão." loading="lazy" />
      <button type="button" className="home-second-value__hotspot" aria-label="Quero começar agora!" data-home-checkout-trigger onClick={() => openHotmartCheckout()}><Monitor aria-hidden="true" /><span>Quero começar agora!</span></button>
    </div>
  </section>
);

export default HomeSecondValueArt;
