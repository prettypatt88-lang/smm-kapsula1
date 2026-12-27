/* Общие анимации. Библиотека GSAP 3.13 (gsap.com/standard-license). Без неё и при «уменьшении движения» всё видно сразу. */
(() => {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ease: 'power3.out'});
  const all = s => gsap.utils.toArray(s);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    // Заголовок выезжает строками из-под маски
    document.fonts.ready.then(() => all('[data-split]').forEach(el => {
      SplitText.create(el, {type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true, onSplit: s =>
        gsap.from(s.lines, {yPercent: 105, duration: .8, stagger: .08,
          scrollTrigger: el.closest('header') ? null : {trigger: el, start: 'top 88%', once: true}})});
    }));
    // Фото раскрывается шторкой один раз
    all('[data-reveal]').forEach(el => gsap.from(el, {clipPath: 'inset(100% 0% 0% 0%)', duration: .9,
      scrollTrigger: {trigger: el.parentElement, start: 'top 85%', once: true}}));
    // Фон отстаёт от прокрутки
    all('[data-par]').forEach(el => gsap.fromTo(el, {yPercent: 0}, {yPercent: +el.dataset.par, ease: 'none',
      scrollTrigger: {trigger: el.closest('section,header'), start: 'top top', end: 'bottom top', scrub: true}}));
    // Цифры досчитывают до значения
    all('[data-n]').forEach(el => {
      const end = +el.dataset.n, dec = (el.dataset.n.split('.')[1] || '').length, o = {v: 0};
      gsap.to(o, {v: end, duration: 1.1, ease: 'power2.out', onUpdate: () => el.textContent = o.v.toFixed(dec).replace('.', ','),
        scrollTrigger: {trigger: el, start: 'top 92%', once: true}});
    });
  });
})();
