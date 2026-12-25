/** Home-only offer: opening the gift is not a checkout or a purchase. */
export const HOME_DISCOUNT_EVENT = "home-copia-6:discount";
export const DISCOUNT_CHECKOUT_URL = "https://pay.hotmart.com/L103057645P?off=ifpheech";
export const HOME_PRICE = 297;
export const DISCOUNT_PRICE = 197;
export const requestDiscount = () => window.dispatchEvent(new Event(HOME_DISCOUNT_EVENT));

/** Same synchronous-tab/flush/fallback strategy as the historical Hotmart helper, with this offer's value. */
export function acceptDiscount() {
  const newTab = window.open("about:blank", "_blank");
  const eventID = crypto.randomUUID();
  const tracking = window as Window & { gtag?: (...args: unknown[]) => void; fbq?: (...args: unknown[]) => void };
  try {
    tracking.gtag?.("event", "begin_checkout", {
      currency: "BRL", value: DISCOUNT_PRICE, transaction_id: eventID,
      items: [{ item_id: "curso-informatica", item_name: "Curso Informática na Prática", price: DISCOUNT_PRICE, quantity: 1 }],
    });
  } catch (error) { console.warn("[tracking] gtag failed", error); }
  try {
    tracking.fbq?.("track", "InitiateCheckout", {
      value: DISCOUNT_PRICE, currency: "BRL", content_name: "Curso Informática na Prática",
      content_category: "curso-online", content_type: "product", content_ids: ["curso-informatica"], num_items: 1,
    }, { eventID });
  } catch (error) { console.warn("[tracking] fbq failed", error); }
  window.setTimeout(() => {
    if (newTab && !newTab.closed) newTab.location.href = DISCOUNT_CHECKOUT_URL;
    else window.location.href = DISCOUNT_CHECKOUT_URL;
  }, 400);
}
