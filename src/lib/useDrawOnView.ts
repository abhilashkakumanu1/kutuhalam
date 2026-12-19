import { useEffect } from "react";

/**
 * Draws the yellow highlight (.scribble) and squiggle (.squiggle) inside every
 * `.draw-on-view` element when it scrolls into view (the mobile experience),
 * and replays the drawing on mouse hover (desktop) or tap (touch).
 * Reduced-motion users get the finished state via CSS.
 */
export function useDrawOnView() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".draw-on-view"));
    const replay = (el: HTMLElement) => {
      el.classList.remove("drawn");
      void el.offsetWidth; // force reflow so the CSS animation restarts
      el.classList.add("drawn");
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("drawn");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );

    const cleanups = els.map((el) => {
      io.observe(el);
      let last = 0;
      const onEnter = (ev: PointerEvent) => {
        if (ev.pointerType === "mouse") replay(el);
      };
      const onTap = (ev: PointerEvent) => {
        // tap on touch screens; ignore taps on links/buttons inside
        if (ev.pointerType === "mouse" || (ev.target as HTMLElement).closest("a,button")) return;
        const now = Date.now();
        if (now - last > 900) replay(el);
        last = now;
      };
      el.addEventListener("pointerenter", onEnter);
      el.addEventListener("pointerup", onTap);
      return () => {
        el.removeEventListener("pointerenter", onEnter);
        el.removeEventListener("pointerup", onTap);
      };
    });

    return () => {
      io.disconnect();
      cleanups.forEach((c) => c());
    };
  }, []);
}
