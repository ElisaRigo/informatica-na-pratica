import { afterEach, describe, expect, it, vi } from "vitest";
import { finishInitialHome } from "./initial-home-handoff";

afterEach(() => {
  document.body.innerHTML = "";
  document.documentElement.removeAttribute("data-initial-home");
  delete (window as Window & { __homeEarlyVideo?: boolean }).__homeEarlyVideo;
  vi.restoreAllMocks();
});
describe("Current home early presentation", () => {
  it("keeps the early video click and scroll while revealing the real home", () => {
    document.body.innerHTML = '<div id="initial-home"></div>';
    document.documentElement.setAttribute("data-initial-home", "");
    (window as Window & { __homeEarlyVideo?: boolean }).__homeEarlyVideo = true;
    vi.spyOn(window, "scrollX", "get").mockReturnValue(0);
    vi.spyOn(window, "scrollY", "get").mockReturnValue(80);
    const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
    const play = vi.fn();
    window.addEventListener("home-principal:early-video", play);
    finishInitialHome();
    expect(play).toHaveBeenCalledOnce();
    expect(scroll).toHaveBeenCalledWith({ left: 0, top: 80, behavior: "instant" });
    expect(document.getElementById("initial-home")).toBeNull();
    expect(document.documentElement.hasAttribute("data-initial-home")).toBe(false);
    window.removeEventListener("home-principal:early-video", play);
  });
  it("does not replay video or change scroll when another page has no early presentation", () => {
    const dispatch = vi.spyOn(window, "dispatchEvent");
    const scroll = vi.spyOn(window, "scrollTo");
    finishInitialHome();
    expect(dispatch).not.toHaveBeenCalled();
    expect(scroll).not.toHaveBeenCalled();
  });
});
