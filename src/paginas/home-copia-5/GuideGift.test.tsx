import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { GuideGift } from "./GuideGift";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });
it("reveals the included guides without starting checkout", () => {
  const checkout = vi.spyOn(window, "open").mockReturnValue(null);
  render(<GuideGift />);
  expect(screen.queryByRole("button", { name: "Quero o curso + meu presente!" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Abrir meu presente" }));
  expect(screen.getByRole("region", { name: "Seu presente: Guias Práticos Visuais" })).toBeVisible();
  expect(checkout).not.toHaveBeenCalled();
});