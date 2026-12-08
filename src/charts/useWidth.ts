import { useEffect, useRef, useState } from 'react';

/**
 * Measures an element's width so SVG charts can draw at real pixel size
 * (sharp text, no stretching). Starts from `initial` so the pre-rendered
 * HTML and the first client render match.
 */
export function useWidth<T extends HTMLElement>(initial = 640) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setWidth(Math.max(240, Math.round(el.clientWidth)));
    update();
    if (!('ResizeObserver' in window)) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export const fmt = (n: number) => n.toLocaleString('en-US');
