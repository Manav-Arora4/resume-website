import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';

// Splits a value like "17.8%", "<50 ms", "6.97M" or "14th / 50" into prefix, number and suffix.
// Values that aren't a single leading number (e.g. "27% → 63%") are left alone.
function parseMetric(value: string) {
  if (value.includes('→')) return null;
  const match = value.match(/^([<>~]?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, number, suffix] = match;
  const decimals = number.includes('.') ? number.split('.')[1].length : 0;
  return { prefix, target: Number(number), decimals, suffix };
}

// Count-up number in the style of Magic UI's Number Ticker, written for this site.
// Renders the final value first, so no-JS, reduced-motion and screen-reader users always get the real number.
export function NumberTicker({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const parsed = parseMetric(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed || reduce || !inView) return;
    const { prefix, target, decimals, suffix } = parsed;
    // A small requestAnimationFrame loop with an ease-out curve; no animation engine needed
    const duration = 1100;
    let start = 0;
    let frame = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // parsed is derived from value; re-running on value change is enough
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, value]);

  // The counting copy is hidden from screen readers; they read the fixed value beside it.
  return (
    <>
      <span ref={ref} aria-hidden="true">
        {value}
      </span>
      <span className="visually-hidden">{value}</span>
    </>
  );
}

// A soft accent glow that follows the cursor across a card, in the style of Magic UI's Magic Card.
export function GlowFigure({ className, children }: { className: string; children: ReactNode }) {
  const onMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--gx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--gy', `${event.clientY - rect.top}px`);
  };
  return (
    <figure className={`${className} glow`} onMouseMove={onMove} style={{ '--gx': '50%', '--gy': '0px' } as CSSProperties}>
      {children}
    </figure>
  );
}
