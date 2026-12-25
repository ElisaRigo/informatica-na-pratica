import { afterEach, describe, expect, it, vi } from "vitest";
import { CHECKOUT_URL, openCheckout } from "./checkout";

afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });
describe("Home 5 direct course offer", () => {
  it("opens the original Hotmart offer and reports 297 without a discount step", () => {
    vi.useFakeTimers();
    const tab = { closed: false, location: { href: "" } };
    vi.spyOn(window, "open").mockReturnValue(tab as unknown as Window);
    const gtag = vi.fn(), fbq = vi.fn();
    Object.assign(window, { gtag, fbq });
    openCheckout();
    expect(window.open).toHaveBeenCalledWith("about:blank", "_blank");
    vi.runAllTimers();
    expect(tab.location.href).toBe(CHECKOUT_URL);
    expect(new URL(tab.location.href).searchParams.has("off")).toBe(false);
    expect(gtag).toHaveBeenCalledWith("event", "begin_checkout", expect.objectContaining({ value: 297 }));
    expect(fbq).toHaveBeenCalledWith("track", "InitiateCheckout", expect.objectContaining({ value: 297 }), expect.any(Object));
    expect(fbq.mock.calls.some(call => call[1] === "Purchase")).toBe(false);
  });
});