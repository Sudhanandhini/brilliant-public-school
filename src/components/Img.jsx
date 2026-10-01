import { useState } from 'react';

const WIDTHS = [480, 800, 1200, 1600, 2000];

/**
 * Responsive, lazy image. Unsplash URLs get an automatic srcset;
 * local paths ('/images/x.jpg') are used as-is. Falls back to a
 * patterned placeholder if the image fails to load.
 */
export default function Img({ src, alt = '', className = '', eager = false, maxW = 1600, sizes = '100vw' }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const a11y = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true };
    return <span className={`img-fallback ${className}`} {...a11y} />;
  }

  const cdn = src.includes('images.unsplash.com');
  const url = (w) => `${src}?auto=format&fit=crop&q=70&w=${w}`;
  const widths = WIDTHS.filter((w) => w <= maxW);

  return (
    <img
      className={className}
      src={cdn ? url(Math.min(1200, maxW)) : src}
      srcSet={cdn ? widths.map((w) => `${url(w)} ${w}w`).join(', ') : undefined}
      sizes={cdn ? sizes : undefined}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      onError={() => setFailed(true)}
    />
  );
}
