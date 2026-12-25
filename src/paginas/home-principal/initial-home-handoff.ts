/** Reveal only the mounted home, retaining a click made on its early cover. */
export function finishInitialHome() {
  const initial = document.getElementById("initial-home");
  if (!initial) return;
  const x = window.scrollX;
  const y = window.scrollY;
  const earlyWindow = window as Window & { __homeEarlyVideo?: boolean };
  if (earlyWindow.__homeEarlyVideo) window.dispatchEvent(new Event("home-principal:early-video"));
  document.documentElement.removeAttribute("data-initial-home");
  initial.remove();
  delete earlyWindow.__homeEarlyVideo;
  window.scrollTo({ left: x, top: y, behavior: "instant" });
}
