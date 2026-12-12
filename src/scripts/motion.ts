// Smooth scroll + scroll-triggered reveals. Fully disabled under prefers-reduced-motion.
// Markup contract: data-reveal (fade-up), data-reveal-words (children with class "word" reveal in turn),
// data-count="120" (counter; the HTML already holds the final value, so no-JS and reduced-motion users see it).
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce) {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).__lenis = lenis; // used by the mobile menu and prefill to stop/start scrolling

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  gsap.utils.toArray<HTMLElement>('[data-reveal-words]').forEach((el) => {
    const words = el.querySelectorAll<HTMLElement>('.word');
    // Start at 0.55, not lower: navy at 0.55 on paper is about 3.2:1, the AA minimum for large headline text.
    gsap.fromTo(words, { opacity: 0.55 }, { opacity: 1, immediateRender: false, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });

  // Counters animate only when they start below the fold. Anything visible on first paint keeps its
  // final value from the HTML, so it never flashes to 0.
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    el.textContent = '0';
    gsap.to(obj, { v: end, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%' }, onUpdate: () => { el.textContent = Math.round(obj.v).toString(); } });
  });
}
