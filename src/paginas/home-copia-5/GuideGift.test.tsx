import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { GuideGift } from "./GuideGift";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });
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
