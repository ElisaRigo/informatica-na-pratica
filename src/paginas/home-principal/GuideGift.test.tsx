import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GuideGift } from "./GuideGift";

let visibility: IntersectionObserverCallback;
beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { visibility = callback; }
    observe() {}
    disconnect() {}
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
it("reveals the four real guides and enlarges one without starting checkout", () => {
  const checkout = vi.spyOn(window, "open").mockReturnValue(null);
  render(<GuideGift />);
  expect(screen.queryByRole("button", { name: "Quero aprender informática!" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(screen.getByRole("region", { name: "Seu presente: 4 Guias Práticos Ilustrados" })).toBeVisible();
  expect(screen.getAllByRole("button", { name: /^Ampliar guia / })).toHaveLength(4);
  expect(screen.queryByText(/80 páginas/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Ampliar guia Excel" }));
  expect(screen.getByRole("dialog", { name: "Guia: Excel" })).toBeInTheDocument();
  expect(checkout).not.toHaveBeenCalled();
});

it("returns to the gift box using the single close control and can reopen", () => {
  render(<GuideGift />);
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  fireEvent.click(screen.getByRole("button", { name: "Fechar presente" }));
  expect(screen.getByRole("button", { name: "Abrir meu presente" })).toBeVisible();
  expect(screen.queryByRole("button", { name: "Ampliar guia Word" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(screen.getByRole("button", { name: "Ampliar guia Word" })).toBeVisible();
});

it("stays open while partially visible and closes once fully offscreen", () => {
  render(<GuideGift />);
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  act(() => visibility([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
  expect(screen.getByRole("button", { name: "Fechar presente" })).toBeVisible();
  act(() => visibility([{ isIntersecting: false } as IntersectionObserverEntry], {} as IntersectionObserver));
  expect(screen.getByRole("button", { name: "Abrir meu presente" })).toBeVisible();
});

it("sends clique_presente to Analytics once per opening, not on closing or enlarging a guide", () => {
  vi.stubGlobal("location", { hostname: "informaticanapratica.com.br" });
  const gtag = vi.fn();
  vi.stubGlobal("gtag", gtag);
  render(<GuideGift />);
  expect(gtag).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(gtag).toHaveBeenCalledExactlyOnceWith("event", "clique_presente", {
    send_to: "G-08B5E33G3F", page_path: "/", event_category: "engagement", event_label: "Descubra seu Presente",
  });
  fireEvent.click(screen.getByRole("button", { name: "Fechar presente" }));
  expect(gtag).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(gtag).toHaveBeenCalledTimes(2);
  fireEvent.click(screen.getByRole("button", { name: "Ampliar guia Word" }));
  expect(gtag).toHaveBeenCalledTimes(2);
});

it("does not send gift clicks from preview or fail when Analytics is unavailable", () => {
  const gtag = vi.fn();
  vi.stubGlobal("gtag", gtag);
  render(<GuideGift />);
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(gtag).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Fechar presente" }));
  vi.stubGlobal("location", { hostname: "www.informaticanapratica.com.br" });
  vi.stubGlobal("gtag", undefined);
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(screen.getByRole("region", { name: "Seu presente: 4 Guias Práticos Ilustrados" })).toBeVisible();
});
