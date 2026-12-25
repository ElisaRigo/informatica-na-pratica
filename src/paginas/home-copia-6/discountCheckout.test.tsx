import { act, cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, it, expect, vi } from 'vitest';
import { DiscountPopup } from './DiscountPopup';
import { requestDiscount, acceptDiscount, DISCOUNT_CHECKOUT_URL, HOME_PRICE, DISCOUNT_PRICE } from './discountCheckout';
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.useRealTimers(); });
describe('Home discount rules', () => {
  it('Keeps 297 on the page and discounts exactly 100 to 197', () => {
    expect(HOME_PRICE).toBe(297); expect(DISCOUNT_PRICE).toBe(197); expect(HOME_PRICE - DISCOUNT_PRICE).toBe(100);
  });
  it('Opens the gift without opening checkout and closes on back', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    render(<DiscountPopup />); act(requestDiscount);
    expect(screen.getByRole('dialog')).toBeVisible(); expect(open).not.toHaveBeenCalled();
    fireEvent.popState(window); expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
  it('Accepts the gift using the exact 197 offer and checkout-start amount', () => {
    vi.useFakeTimers(); const tab = { closed: false, location: { href: '' } };
    vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window);
    const gtag = vi.fn(), fbq = vi.fn(); Object.assign(window, { gtag, fbq });
    acceptDiscount(); vi.runAllTimers();
    expect(tab.location.href).toBe(DISCOUNT_CHECKOUT_URL);
    expect(gtag).toHaveBeenCalledWith('event', 'begin_checkout', expect.objectContaining({ value: 197 }));
    expect(fbq).toHaveBeenCalledWith('track', 'InitiateCheckout', expect.objectContaining({ value: 197 }), expect.any(Object));
    expect(fbq.mock.calls.some(call => call[1] === 'Purchase')).toBe(false);
  });
});
