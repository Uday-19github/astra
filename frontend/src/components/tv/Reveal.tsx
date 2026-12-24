import { createElement, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * One shared IntersectionObserver for all scroll reveals. Elements fade and rise once,
 * never re-animate, and are shown immediately when reduced motion is requested or
 * IntersectionObserver is unavailable. Content is never hidden from assistive tech.
 */
let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, () => void>();

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return null;
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            callbacks.get(entry.target)?.();
            callbacks.delete(entry.target);
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
  }
  return observer;
}

/**
 * Adds `is-in` to the element when it scrolls into view. Pass `onIn` when the element's
 * className is controlled by React, so the revealed state survives re-renders.
 */
export function useReveal<T extends HTMLElement>(onIn?: () => void) {
  const ref = useRef<T>(null);
  const cb = useRef(onIn);
  cb.current = onIn;
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = getObserver();
    if (reduce || !io) {
      node.classList.add('is-in');
      cb.current?.();
      return;
    }
    callbacks.set(node, () => cb.current?.());
    io.observe(node);
    return () => {
      callbacks.delete(node);
      io.unobserve(node);
    };
  }, []);
  return ref;
}

type RevealProps = {
  as?: ElementType;
  delay?: number;
  fade?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
  [key: string]: unknown;
};

export function Reveal({ as = 'div', delay = 0, fade, className, style, children, ...rest }: RevealProps) {
  const [shown, setShown] = useState(false);
  const ref = useReveal<HTMLElement>(() => setShown(true));
  return createElement(
    as,
    {
      ref,
      className: cn('tv-reveal', fade && 'tv-reveal--fade', shown && 'is-in', className),
      style: { ...style, ['--d' as string]: `${delay}ms` },
      ...rest,
    },
    children,
  );
}
