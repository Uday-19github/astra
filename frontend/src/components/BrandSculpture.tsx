import { useEffect, useRef } from 'react';
import './brand-sculpture.css';

export function BrandSculpture() {
  const art = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = art.current;
    const hero = node?.closest<HTMLElement>('.tv-intro');
    if (!node || !hero) return;
    if (navigator.hardwareConcurrency <= 2) {
      node.classList.add('astr-static');
      return;
    }
    const query = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    function move(event: PointerEvent) {
      if (!query.matches || !hero || !node) return;
      const rect = hero.getBoundingClientRect();
      const x = event.clientX / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      node.style.transform = 'translate(' + x*10 + 'px,' + y*8 + 'px)';
    }
    function reset() { node?.style.removeProperty('transform'); }
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    query.addEventListener?.('change', reset);
    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      query.removeEventListener?.('change', reset);
    };
  }, []);

  return (
    <div className="tv-sculpture" aria-hidden="true">
      <div className="tv-parallax" ref={art}>
        <div className="tv-glass">
          <img className="astr-navy" alt="" width="1200" height="1200" fetchPriority="high"
            src="/brand/navy-1200.webp" srcSet="/brand/navy-540.webp 540w, /brand/navy-1200.webp 1200w"
            sizes="(max-width: 720px) 86vw, 46vw" />
          <img className="astr-accent" alt="" width="1200" height="1200" fetchPriority="high"
            src="/brand/accent-1200.webp" srcSet="/brand/accent-540.webp 540w, /brand/accent-1200.webp 1200w"
            sizes="(max-width: 720px) 86vw, 46vw" />
          <div className="tv-reflection" />
        </div>
      </div>
    </div>
  );
}
