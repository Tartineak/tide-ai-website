/**
 * Services chapters.
 * Desktop: the stage sticks for a few screens; scroll position picks the active chapter.
 * Mobile: chapters flow normally; a chapter "plays" while it is on screen.
 * Each visual with [data-seq] runs a small step-by-step loop only while its chapter is on.
 */
import type Lenis from 'lenis';

export function initServices(lenis: Lenis | null, reduce: boolean) {
  const track = document.querySelector<HTMLElement>('[data-svc]');
  if (!track) return;

  const items = Array.from(track.querySelectorAll<HTMLElement>('[data-svc-item]'));
  const gos = Array.from(track.querySelectorAll<HTMLButtonElement>('[data-svc-go]'));
  const bar = track.querySelector<HTMLElement>('[data-svc-bar]');
  const n = items.length;
  const desktop = window.matchMedia('(min-width: 1024px)');
  let active = -1;

  const setActive = (i: number) => {
    if (i === active) return;
    active = i;
    items.forEach((el, k) => {
      el.classList.toggle('is-active', k === i);
      el.toggleAttribute('data-on', k === i);
    });
    gos.forEach((b, k) => {
      b.classList.toggle('is-active', k === i);
      if (k === i) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
  };

  const progress = () => {
    const r = track.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    return total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
  };

  const update = () => {
    if (!desktop.matches) return;
    const p = progress();
    if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
    setActive(Math.min(n - 1, Math.floor(p * n)));
  };

  // mobile: a chapter plays while visible
  const io = new IntersectionObserver(
    (entries) => {
      if (desktop.matches) return;
      entries.forEach((e) => e.target.toggleAttribute('data-on', e.isIntersecting));
    },
    { threshold: 0.3 },
  );
  items.forEach((el) => io.observe(el));

  const applyMode = () => {
    active = -1;
    if (desktop.matches) {
      update();
    } else {
      items.forEach((el) => {
        el.classList.remove('is-active');
        el.removeAttribute('data-on');
        io.unobserve(el);
        io.observe(el);
      });
    }
  };

  desktop.addEventListener('change', applyMode);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  applyMode();

  gos.forEach((b, i) =>
    b.addEventListener('click', () => {
      const r = track.getBoundingClientRect();
      const top = window.scrollY + r.top;
      const total = r.height - window.innerHeight;
      const y = top + total * ((i + 0.5) / n);
      if (lenis) lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo({ top: y });
    }),
  );

  items.forEach((owner) => owner.querySelectorAll<HTMLElement>('[data-seq]').forEach((seq) => sequencer(seq, owner, reduce)));
}

/** Reveal [data-step] children one by one, hold, reset, repeat — only while the owner is on. */
function sequencer(seq: HTMLElement, owner: HTMLElement, reduce: boolean) {
  const steps = Array.from(seq.querySelectorAll<HTMLElement>('[data-step]'));
  const scoreEl = seq.querySelector<HTMLElement>('[data-score]');
  const interval = Number(seq.dataset.interval ?? 900);
  const hold = Number(seq.dataset.hold ?? 2600);
  let timer = 0;
  let i = 0;
  let running = false;

  const setScore = (k: number) => {
    if (!scoreEl) return;
    const sum = steps.slice(0, k).reduce((acc, s) => acc + Number(s.dataset.got ?? 0), 0);
    scoreEl.textContent = String(sum);
  };
  const reset = () => {
    steps.forEach((s) => s.classList.remove('is-shown', 'is-current'));
    i = 0;
    setScore(0);
  };
  const tick = () => {
    if (!running) return;
    if (i < steps.length) {
      steps[i - 1]?.classList.remove('is-current');
      steps[i].classList.add('is-shown', 'is-current');
      i += 1;
      setScore(i);
      timer = window.setTimeout(tick, interval);
    } else {
      timer = window.setTimeout(() => {
        reset();
        timer = window.setTimeout(tick, 500);
      }, hold);
    }
  };
  const start = () => {
    if (running) return;
    running = true;
    seq.classList.add('is-seq');
    reset();
    timer = window.setTimeout(tick, 350);
  };
  const stop = () => {
    running = false;
    window.clearTimeout(timer);
    seq.classList.remove('is-seq');
    steps.forEach((s) => {
      s.classList.add('is-shown');
      s.classList.remove('is-current');
    });
    setScore(steps.length);
  };
  const allowed = () => !reduce && !document.documentElement.classList.contains('motion-off');
  const sync = () => (owner.hasAttribute('data-on') && allowed() ? start() : stop());

  new MutationObserver(sync).observe(owner, { attributes: true, attributeFilter: ['data-on'] });
  document.addEventListener('tide:motion', sync);
  sync();
}
