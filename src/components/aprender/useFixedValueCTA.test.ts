import { describe, expect, it } from "vitest";
import { hasReachedTestimonialMiddle } from "./useFixedValueCTA";

describe("botão fixo a partir da metade dos depoimentos", () => {
  it("fica oculto antes da metade", () => {
    expect(hasReachedTestimonialMiddle(-499, 1000)).toBe(false);
  });
  it("aparece exatamente na metade", () => {
    expect(hasReachedTestimonialMiddle(-500, 1000)).toBe(true);
  });
  it("continua visível depois dos depoimentos", () => {
    expect(hasReachedTestimonialMiddle(-1500, 1000)).toBe(true);
  });
  it("fica oculto ao retornar para cima da metade", () => {
    expect(hasReachedTestimonialMiddle(0, 1000)).toBe(false);
  });
});