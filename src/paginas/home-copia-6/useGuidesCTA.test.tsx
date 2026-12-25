import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useGuidesCTA } from "./useGuidesCTA";

afterEach(() => { cleanup(); document.body.innerHTML = ""; vi.unstubAllGlobals(); });

it("Shows the fixed CTA only after the guides and hides it when returning", () => {
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
  const guides = document.createElement("section");
  guides.id = "hc6-guides";
  document.body.append(guides);
  let bottom = 1800;
  guides.getBoundingClientRect = () => ({ bottom } as DOMRect);
  const { result } = renderHook(useGuidesCTA);
  expect(result.current).toBe(false);
  bottom = 100;
  act(() => window.dispatchEvent(new Event("scroll")));
  expect(result.current).toBe(false);
  bottom = -1;
  act(() => window.dispatchEvent(new Event("scroll")));
  expect(result.current).toBe(true);
  bottom = 500;
  act(() => window.dispatchEvent(new Event("scroll")));
  expect(result.current).toBe(false);
});