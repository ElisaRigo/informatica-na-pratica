import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";
import { Monitor } from "lucide-react";
import "./home-second-value.css";

const HomeSecondValueArt = () => (
  <section id="oferta" className="home-second-value" aria-labelledby="home-second-value-title">
    <div className="home-second-value__shell home-second-value__shell--image">
      <h2 id="home-second-value-title" className="sr-only">Aprenda a usar o computador por R$ 297,00 ou 12x de R$ 30,72</h2>
      <img className="home-second-value__art" src="/images/home-segundo-valor-arte-v2.jpg" width={1024} height={1536} alt="Curso de Informática Online com a Professora Elisa: certificado de 120 horas, 4 bônus, suporte pelo WhatsApp, acesso vitalício e garantia de 7 dias. De R$ 497,00 por R$ 297,00 ou 12x de R$ 30,72 no cartão." loading="lazy" />
      <button type="button" className="home-second-value__hotspot" aria-label="Quero começar agora!" data-home-checkout-trigger onClick={() => openHotmartCheckout()}><Monitor aria-hidden="true" /><span>Quero começar agora!</span></button>
    </div>
  </section>
);

export default HomeSecondValueArt;
