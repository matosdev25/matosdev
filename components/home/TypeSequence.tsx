'use client';

import { useEffect, useRef, useState } from 'react';

// Both terminal moments share one viewport-triggered, cancellable typing lifecycle.
export function TypeSequence({ text, label, className = '' }: { text: string; label: string; className?: string }) {
  const ref = useRef<HTMLPreElement>(null);
  const [visible, setVisible] = useState(text.length);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setTimeout> | undefined;
    let started = false;
    let position = 0;
    const clear = () => { if (timer !== undefined) clearTimeout(timer); };
    const tick = () => {
      position = Math.min(position + 2, text.length);
      setVisible(position);
      if (position < text.length) timer = setTimeout(tick, text[position - 1] === '\n' ? 180 : 22);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started && !motion.matches) { started = true; tick(); }
    }, { threshold: 0.2 });
    const configure = () => {
      clear();
      if (motion.matches) { setVisible(text.length); observer.disconnect(); }
      else if (!started) { setVisible(0); if (ref.current) observer.observe(ref.current); }
      else { setVisible(text.length); }
    };
    configure();
    motion.addEventListener('change', configure);
    return () => { clear(); observer.disconnect(); motion.removeEventListener('change', configure); };
  }, [text]);
  return <pre ref={ref} className={`type-sequence ${className}`} aria-label={label}><code className="sr-only">{text}</code><code aria-hidden="true"><span className="type-reserve">{text}</span><span className="type-visible">{text.slice(0, visible)}<span className="typing-cursor">_</span></span></code></pre>;
}
