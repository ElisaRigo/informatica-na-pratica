import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";

// Sem forma de pagamento pré-selecionada: a Hotmart mostra as opções dela (PIX, cartão, boleto).
export const CHECKOUT_URL = "https://pay.hotmart.com/L103057645P?bid=1751676498498";
// Mesma aba: evita a aba em branco que aparecia antes do pagamento carregar.
export const openCheckout = () => openHotmartCheckout(CHECKOUT_URL, { sameTab: true });
