/**
 * Site-wide behaviour: smooth scroll (Lenis), text reveals (GSAP), nav, menu,
 * motion toggle, clock, copy buttons. Everything degrades to a static, fully
 * visible page when JavaScript fails or the visitor prefers reduced motion.
 */
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initServices } from './services';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isZh = root.lang.toLowerCase().startsWith('zh');

/* ---------------- motion toggle (pause decorative loops) ---------------- */
const motionOn = () => !root.classList.contains('motion-off');

function syncMotionButtons() {
  document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]').forEach((b) => {
    const label = b.querySelector('[data-motion-label]');
    if (label) label.textContent = (motionOn() ? b.dataset.labelPause : b.dataset.labelPlay) ?? '';
  });
}

function setMotion(on: boolean) {
  root.classList.toggle('motion-off', !on);
  try {
    localStorage.setItem('tide-motion', on ? 'on' : 'off');
  } catch {
    /* private mode — fine */
  }
  syncMotionButtons();
  document.dispatchEvent(new CustomEvent('tide:motion', { detail: { on } }));
}

document.querySelectorAll('[data-motion-toggle]').forEach((b) => b.addEventListener('click', () => setMotion(!motionOn())));
syncMotionButtons();

/* ---------------- smooth scroll ---------------- */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ autoRaf: false, lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------------- nav: scrolled state + tide meter ---------------- */
const nav = document.querySelector<HTMLElement>('[data-nav]');
const tideMeter = document.querySelector<HTMLElement>('[data-tide]');

function onScroll() {
  const y = window.scrollY;
  nav?.classList.toggle('is-scrolled', y > 24);
  if (tideMeter) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.round((y / max) * 100) : 0;
    tideMeter.textContent = String(Math.min(100, Math.max(0, pct))).padStart(2, '0');
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------------- mobile menu ---------------- */
const menu = document.querySelector<HTMLElement>('[data-menu]');
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuLabel = menuBtn?.querySelector<HTMLElement>('[data-menu-label]');
let menuTimer = 0;

function setMenu(open: boolean) {
  if (!menu || !menuBtn) return;
  const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  if (open === isOpen) return;
  window.clearTimeout(menuTimer);
  menuBtn.setAttribute('aria-expanded', String(open));
  if (menuLabel) menuLabel.textContent = (open ? menuLabel.dataset.close : menuLabel.dataset.open) ?? '';
  nav?.classList.toggle('menu-open', open);
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    lenis?.stop();
    document.body.style.overflow = 'hidden';
  } else {
    menu.classList.remove('is-open');
    menuTimer = window.setTimeout(() => (menu.hidden = true), 420);
    lenis?.start();
    document.body.style.overflow = '';
  }
}
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
window.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ---------------- in-page anchors ---------------- */
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const url = new URL(a.href, window.location.href);
  if (url.pathname !== window.location.pathname || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  setMenu(false);
  if (lenis) lenis.scrollTo(target, { duration: 1.4 });
  else target.scrollIntoView();
  history.replaceState(null, '', url.hash);
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

/* ---------------- nav: mark the section in view ---------------- */
const spyLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-spy]'));
if (spyLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(spyLinks.map((a) => [a.dataset.spy ?? '', a]));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const link = byId.get((e.target as HTMLElement).id);
        if (!link) return;
        if (e.isIntersecting) {
          spyLinks.forEach((l) => l.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'location');
        } else if (link.getAttribute('aria-current') === 'location') {
          link.removeAttribute('aria-current');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  byId.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) spy.observe(section);
  });
}

/* ---------------- local clock (Shenzhen) ---------------- */
const clocks = document.querySelectorAll<HTMLElement>('[data-clock]');
if (clocks.length) {
  const fmt = new Intl.DateTimeFormat(isZh ? 'zh-CN' : 'en-GB', {
    timeZone: 'Asia/Shanghai',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const tick = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
  tick();
  window.setInterval(tick, 10_000);
}

/* ---------------- copy buttons ---------------- */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy ?? '';
    const label = btn.querySelector<HTMLElement>('[data-copy-label]');
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      ok = false;
    }
    if (label) {
      label.textContent = (ok ? btn.dataset.done : btn.dataset.fail) ?? '';
      window.setTimeout(() => (label.textContent = btn.dataset.idle ?? ''), ok ? 1600 : 2600);
    }
  });
});

/* ---------------- 3D “cosmic tide” (loaded after the page is up) ---------------- */
const tideCanvases = Array.from(document.querySelectorAll<HTMLCanvasElement>('canvas[data-tide-gl]'));
if (tideCanvases.length) {
  const load = () =>
    import('./tide-3d')
      .then(({ mountTide }) => tideCanvases.forEach((c) => mountTide(c)))
      .catch(() => tideCanvases.forEach((c) => c.parentElement?.classList.add('no-gl')));
  if ('requestIdleCallback' in window) window.requestIdleCallback(load, { timeout: 800 });
  else window.setTimeout(load, 200);
}

/* ---------------- services chapters ---------------- */
initServices(lenis, reduce);

/* ---------------- split text ---------------- */
// Closing punctuation stays glued to the character before it, so a line never starts with “，”.
const CLOSE_PUNCT = /^[、。，．：；！？」』】）—…”’.,:;!?]$/;

function tokensOf(text: string, unit: 'auto' | 'chars'): string[] {
  let raw: string[] | null;
  if (unit === 'chars') raw = text.match(/\s+|[\s\S]/gu);
  else if (isZh) raw = text.match(/[A-Za-z0-9][A-Za-z0-9.+\-/:'’]*|\s+|[\s\S]/gu);
  else raw = text.match(/\s+|\S+/g);
  if (!raw) return [];
  const out: string[] = [];
  for (const tok of raw) {
    const prev = out[out.length - 1];
    if (unit === 'auto' && prev && !/^\s+$/.test(prev) && CLOSE_PUNCT.test(tok)) out[out.length - 1] = prev + tok;
    else out.push(tok);
  }
  return out;
}

function split(el: HTMLElement, kind: 'mask' | 'fade', unit: 'auto' | 'chars' = 'auto'): HTMLElement[] {
  const made: HTMLElement[] = [];
  const makeTok = (text: string) => {
    if (kind === 'fade') {
      const s = document.createElement('span');
      s.className = 'hl';
      s.textContent = text;
      made.push(s);
      return s;
    }
    const outer = document.createElement('span');
    outer.className = 'tok';
    const inner = document.createElement('span');
    inner.className = 'tok__i';
    inner.textContent = text;
    outer.appendChild(inner);
    made.push(inner);
    return outer;
  };

  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        if (unit === 'chars') {
          // keep each word on one line, animate letter by letter
          for (const word of (child.textContent ?? '').split(/(\s+)/)) {
            if (!word) continue;
            if (/^\s+$/.test(word)) {
              frag.appendChild(document.createTextNode(' '));
              continue;
            }
            const w = document.createElement('span');
            w.className = 'tok-word';
            tokensOf(word, 'chars').forEach((c) => w.appendChild(makeTok(c)));
            frag.appendChild(w);
          }
        } else {
          for (const tok of tokensOf(child.textContent ?? '', 'auto')) {
            frag.appendChild(/^\s+$/.test(tok) ? document.createTextNode(' ') : makeTok(tok));
          }
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== 'BR') {
        walk(child);
      }
    });
  };
  walk(el);
  return made;
}

if (!reduce) {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const chars = el.dataset.split === 'chars';
    const inners = split(el, 'mask', chars ? 'chars' : 'auto');
    if (chars) {
      gsap.from(inners, {
        yPercent: 110,
        ease: 'none',
        stagger: 0.07,
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 42%', scrub: 0.8 },
      });
    } else {
      gsap.from(inners, {
        yPercent: 115,
        duration: 1.05,
        ease: 'expo.out',
        stagger: isZh ? 0.018 : 0.04,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    }
  });

  document.querySelectorAll<HTMLElement>('[data-highlight]').forEach((el) => {
    const toks = split(el, 'fade');
    // starts at 30% so text stays legible if the visitor stops mid-scroll
    gsap.fromTo(
      toks,
      { opacity: 0.3 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 62%', scrub: 0.5 },
      },
    );
  });

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
