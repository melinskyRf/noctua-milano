import { useEffect, useRef, useState } from "react";

export const useParallax = (speed = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const rect = el.getBoundingClientRect();
          const windowH = window.innerHeight;
          // Only compute when element is near viewport
          if (rect.bottom > -200 && rect.top < windowH + 200) {
            const center = rect.top + rect.height / 2;
            const viewCenter = windowH / 2;
            setOffset((center - viewCenter) * speed);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);

  return { ref, offset };
};
