import { useCallback, useEffect, useState } from 'react';

/** Auto-advancing index for sliders. Timer restarts on every change; respects reduced motion. */
export default function useAutoSlide(count, delay = 6000, paused = false) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (paused || count < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), delay);
    return () => clearTimeout(t);
  }, [index, count, delay, paused]);
  const go = useCallback((d) => setIndex((i) => (i + d + count) % count), [count]);
  return { index, setIndex, go };
}
