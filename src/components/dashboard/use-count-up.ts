import { useEffect, useRef, useState } from 'react';

/** Display steps from 0 to target: +10 each tick; values under 10 use ~10 equal steps. Always ends exactly at target. */
export function countUpSteps(target: number): number[] {
  if (!Number.isFinite(target) || target <= 0) return [target];
  const decimals = (String(target).split('.')[1] ?? '').length;
  const step = target < 10 ? target / 10 : 10;
  const steps: number[] = [];
  for (let v = step; v < target - 1e-9; v += step) steps.push(Number(v.toFixed(decimals)));
  steps.push(target);
  return steps;
}

export const COUNT_UP_INTERVAL = 300;

export function useCountUp<T extends HTMLElement>(target: number) {
  const ref = useRef<T>(null);
  const [display, setDisplay] = useState(target);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const obs = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { setSeen(true); obs.disconnect(); }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [seen]);

  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const steps = countUpSteps(target);
    if (reduce || steps.length <= 1) { setDisplay(target); return; }
    let i = 0;
    setDisplay(0);
    const id = window.setInterval(() => {
      const next = steps[i];
      if (next !== undefined) setDisplay(next);
      i += 1;
      if (i >= steps.length) window.clearInterval(id);
    }, COUNT_UP_INTERVAL);
    return () => window.clearInterval(id);
  }, [seen, target]);

  return { ref, display };
}
