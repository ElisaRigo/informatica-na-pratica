import { openHotmartCheckout } from "@/versoes/v0607/lib/checkoutTracking";

export const CHECKOUT_URL = "https://pay.hotmart.com/L103057645P?bid=1751676498498&paymentMethod=credit_card";
export const openCheckout = () => openHotmartCheckout(CHECKOUT_URL);