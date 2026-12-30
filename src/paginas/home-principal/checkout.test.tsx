import { afterEach, describe, expect, it, vi } from "vitest";
import { CHECKOUT_URL, openCheckout } from "./checkout";

afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });
describe("Home direct course offer", () => {
  it("opens the Hotmart offer in the same tab without forcing credit card and reports 297", () => {
    vi.useFakeTimers();
    const openSpy = vi.spyOn(window, "open").mockReturnValue(null);
    const originalLocation = window.location;
    const fakeLocation = { href: "https://informaticanapratica.com.br/" };
    Object.defineProperty(window, "location", { configurable: true, value: fakeLocation });
    const gtag = vi.fn(), fbq = vi.fn();
    Object.assign(window, { gtag, fbq });
    try {
      openCheckout();
      expect(openSpy).not.toHaveBeenCalled();
      vi.runAllTimers();
      expect(fakeLocation.href).toBe(CHECKOUT_URL);
      const destination = new URL(fakeLocation.href);
      expect(destination.searchParams.has("paymentMethod")).toBe(false);
      expect(destination.searchParams.has("off")).toBe(false);
      expect(gtag).toHaveBeenCalledWith("event", "begin_checkout", expect.objectContaining({ value: 297 }));
      expect(fbq).toHaveBeenCalledWith("track", "InitiateCheckout", expect.objectContaining({ value: 297 }), expect.any(Object));
      expect(fbq.mock.calls.some(call => call[1] === "Purchase")).toBe(false);
    } finally {
      Object.defineProperty(window, "location", { configurable: true, value: originalLocation });
    }
  });
});