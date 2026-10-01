import { useEffect, useState } from 'react';

/** Returns true once window.scrollY passes `offset`. Re-renders only when the boolean flips. */
export default function useScrolled(offset) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => { raf = 0; setPast(window.scrollY > offset); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [offset]);
  return past;
}
