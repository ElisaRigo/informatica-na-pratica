import { describe, test, expect, mock, afterEach } from 'bun:test';
import { requestDiscount, acceptDiscount, HOME_DISCOUNT_EVENT, DISCOUNT_CHECKOUT_URL, HOME_PRICE, DISCOUNT_PRICE } from '../src/paginas/home-agora/discountCheckout';
const oldWindow = globalThis.window;
afterEach(() => { globalThis.window = oldWindow; });
describe('Home gift checkout', () => {
  test('Page price remains 297; the gift reduces it by 100 to 197', () => {
    expect(HOME_PRICE).toBe(297); expect(DISCOUNT_PRICE).toBe(197); expect(HOME_PRICE - DISCOUNT_PRICE).toBe(100);
  });
  test('A page CTA only requests the gift, without opening checkout', () => {
    const dispatchEvent = mock(() => true); const open = mock();
    globalThis.window = { dispatchEvent, open } as any;
    requestDiscount(); expect(dispatchEvent.mock.calls[0][0].type).toBe(HOME_DISCOUNT_EVENT); expect(open).not.toHaveBeenCalled();
  });
  test('Accepting the gift opens the 197 offer and tracks 197, never a purchase', () => {
    const tab = { closed: false, location: { href: '' } }; const gtag = mock(); const fbq = mock();
    globalThis.window = { open: mock(() => tab), gtag, fbq, setTimeout: (callback: () => void) => callback() } as any;
    acceptDiscount(); expect(tab.location.href).toBe(DISCOUNT_CHECKOUT_URL);
    expect(gtag.mock.calls[0][1]).toBe('begin_checkout'); expect(gtag.mock.calls[0][2].value).toBe(197);
    expect(fbq.mock.calls[0][1]).toBe('InitiateCheckout'); expect(fbq.mock.calls[0][2].value).toBe(197);
  });
  test('A blocked tab falls back to the same discount checkout', () => {
    const location = { href: '' };
    globalThis.window = { open: () => null, location, setTimeout: (callback: () => void) => callback() } as any;
    acceptDiscount(); expect(location.href).toBe('https://pay.hotmart.com/L103057645P?off=ifpheech');
  });
});
