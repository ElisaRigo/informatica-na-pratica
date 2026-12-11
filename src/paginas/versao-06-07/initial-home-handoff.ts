/** Replaces the instant snapshot of the home's first screen once the real page has mounted. */
export function finishInitialHome() {
  const initialHome = document.getElementById("initial-home");
  if (!initialHome || !document.documentElement.hasAttribute("data-initial-home")) return;
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  document.documentElement.removeAttribute("data-initial-home");
  initialHome.remove();
  window.scrollTo({ left: scrollX, top: scrollY, behavior: "instant" });
}
