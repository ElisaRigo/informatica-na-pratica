import { useEffect, useState } from "react";

export function useGuidesCTA() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => {
      const guides = document.getElementById("hc5-guides");
      setVisible(Boolean(guides && guides.getBoundingClientRect().bottom <= 0));
    };
    const guides = document.getElementById("hc5-guides");
    const observer = new ResizeObserver(update);
    if (guides) observer.observe(guides);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return visible;
}