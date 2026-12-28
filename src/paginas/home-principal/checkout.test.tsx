import { afterEach, describe, expect, it, vi } from "vitest";
import { CHECKOUT_URL, openCheckout } from "./checkout";

afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });
describe("Home direct course offer", () => {
  it("goes to the original Hotmart offer in the same tab, with no forced payment method, and reports 297", () => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => {});
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    const gtag = vi.fn(), fbq = vi.fn();
    Object.assign(window, { gtag, fbq });
    openCheckout();
    vi.runAllTimers();
    expect(open).not.toHaveBeenCalled();
    const url = new URL(CHECKOUT_URL);
    expect(url.origin + url.pathname).toBe("https://pay.hotmart.com/L103057645P");
    expect(url.searchParams.has("paymentMethod")).toBe(false);
    expect(url.searchParams.has("off")).toBe(false);
    expect(gtag).toHaveBeenCalledWith("event", "begin_checkout", expect.objectContaining({ value: 297 }));
    expect(fbq).toHaveBeenCalledWith("track", "InitiateCheckout", expect.objectContaining({ value: 297 }), expect.any(Object));
    expect(fbq.mock.calls.some(call => call[1] === "Purchase")).toBe(false);
  });
});
