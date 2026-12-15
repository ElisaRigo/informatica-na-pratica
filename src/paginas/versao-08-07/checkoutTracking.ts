// Checkout exclusivo da página /versao-08-07.
// Aponta para a oferta de R$ 197 na Hotmart e reusa o helper compartilhado
// (que dispara os pixels Meta + GA4 antes de abrir a aba), trocando só o destino.
// Assim nenhuma edição aqui altera o checkout de outras páginas.

import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";

export const HOTMART_CHECKOUT_URL =
  "https://pay.hotmart.com/L103057645P?off=ifpheech";

export const openCheckout = () => openHotmartCheckout(HOTMART_CHECKOUT_URL);
