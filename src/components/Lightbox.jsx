import { useEffect, useRef } from 'react';
import Img from './Img';
import Icon from './Icon';

export default function Lightbox({ items, index, onClose, onNav }) {
  const closeRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onNav(1);
      else if (e.key === 'ArrowLeft') onNav(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose, onNav]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button ref={closeRef} type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close image viewer">
        <Icon name="close" />
      </button>
      <button type="button" className="lb-btn lb-prev" onClick={() => onNav(-1)} aria-label="Previous image">
        <Icon name="arrowLeft" />
      </button>
      <figure key={item.src}>
        <Img src={item.src} alt={item.alt} eager maxW={2000} sizes="90vw" />
        <figcaption>
          {item.alt}
          <small>{item.cat} · {index + 1} / {items.length}</small>
        </figcaption>
      </figure>
      <button type="button" className="lb-btn lb-next" onClick={() => onNav(1)} aria-label="Next image">
        <Icon name="arrowRight" />
      </button>
    </div>
  );
}
