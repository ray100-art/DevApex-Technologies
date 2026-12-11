// Tiny number tween (avoids pulling Motion's full animation engine into the
// first-load bundle just to count numbers up).
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

export function tween(from: number, to: number, duration: number, onUpdate: (v: number) => void, delay = 0) {
  let frame = 0;
  let start = 0;
  const step = (now: number) => {
    if (!start) start = now + delay;
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    onUpdate(from + (to - from) * easeOutQuint(t));
    if (t < 1) frame = requestAnimationFrame(step);
  };
  if (duration <= 0) onUpdate(to);
  else frame = requestAnimationFrame(step);
  return () => cancelAnimationFrame(frame);
}
