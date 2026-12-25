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
  expect(screen.queryByRole("button", { name: "Quero o curso + meu presente!" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(screen.getByRole("region", { name: "Seu presente: 4 Guias Práticos Ilustrados" })).toBeVisible();
  expect(screen.getAllByRole("button", { name: /^Ampliar guia / })).toHaveLength(4);
  expect(screen.queryByText(/80 páginas/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Ampliar guia Excel" }));
  expect(screen.getByRole("dialog", { name: "Guia: Excel" })).toBeInTheDocument();
  expect(checkout).not.toHaveBeenCalled();
});

it.each(["Fechar presente", "Recolher presente pelo selo"])("returns to the gift box using %s and can reopen", (name) => {
  render(<GuideGift />);
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  fireEvent.click(screen.getByRole("button", { name }));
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
