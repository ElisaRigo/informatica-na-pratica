import { RefObject, useEffect, useState } from "react";

export const hasReachedTestimonialMiddle = (top: number, height: number) =>
  top + height / 2 <= 0;

export const useFixedValueCTA = (sectionRef: RefObject<HTMLDivElement>) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const update = () => {
      const { top, height } = section.getBoundingClientRect();
      setVisible(hasReachedTestimonialMiddle(top, height));
    };
    const observer = new ResizeObserver(update);
    observer.observe(section);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sectionRef]);

  return visible;
};