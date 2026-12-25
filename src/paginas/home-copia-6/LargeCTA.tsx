import { ButtonHTMLAttributes, useLayoutEffect, useRef } from "react";

// Largest letter size a purchase button may use; longer labels shrink to fit.
const MAX_FONT = 28;

// Fit the actual label to its button, including icons and side spacing.
export const LargeCTA = (props: ButtonHTMLAttributes<HTMLButtonElement>) => {
  const ref = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const button = ref.current;
    if (!button) return;
    const fit = () => {
      const label = button.querySelector<HTMLElement>("[data-cta-label]");
      if (!label) return;
      const style = getComputedStyle(button);
      const siblings = Array.from(button.children).filter(el => el !== label && el.getBoundingClientRect().width > 0);
      const occupied = siblings.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0);
      const available = button.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
        - occupied - (parseFloat(style.columnGap) || 0) * siblings.length - 8;
      const measurement = document.createElement("span");
      measurement.textContent = label.textContent;
      measurement.style.cssText = `position:absolute;visibility:hidden;white-space:nowrap;font-size:${MAX_FONT}px;`;
      measurement.style.fontFamily = style.fontFamily;
      measurement.style.fontWeight = style.fontWeight;
      measurement.style.letterSpacing = `${(parseFloat(style.letterSpacing) || 0) * MAX_FONT / parseFloat(style.fontSize)}px`;
      document.body.appendChild(measurement);
      const width = measurement.getBoundingClientRect().width;
      measurement.remove();
      if (width > 0 && available > 0) {
        button.style.fontSize = `${Math.min(MAX_FONT, Math.floor(MAX_FONT * available / width * 10) / 10)}px`;
      }
    };
    let frame = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    });
    observer.observe(button);
    fit();
    let active = true;
    document.fonts.ready.then(() => active && fit());
    return () => { active = false; observer.disconnect(); cancelAnimationFrame(frame); };
  }, [props.children]);
  return <button {...props} ref={ref} className={`hc6-home-value-cta ${props.className || ""}`} />;
};