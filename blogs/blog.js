(() => {
  'use strict';
  const root = document.documentElement;
  const title = document.querySelector('title');
  const switches = [...document.querySelectorAll('[data-lang-switch]')];
  const parts = [...document.querySelectorAll('.prose > section')];
  const links = [...document.querySelectorAll('.toc li a')];
  const current = document.querySelector('.current');
  const guide = document.querySelector('.guide');
  const toggle = document.querySelector('.toc-toggle');
  const progress = document.querySelector('.progress');
  const narrow = matchMedia('(max-width:940px)');
  const inset = () => parts.length ? parseFloat(getComputedStyle(parts[0]).scrollMarginTop) : 0;
  function at(y) {
    for (let i = parts.length - 1; i > 0; i--) {
      if (parts[i].getBoundingClientRect().top <= y) return i;
    }
    return 0;
  }
  const setOpen = open => toggle?.setAttribute('aria-expanded',String(open));

  document.querySelector('.theme').addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme',root.dataset.theme) } catch {}
  });

  function update() {
    if (!parts.length) return;
    const scroll = Math.max(1,root.scrollHeight - innerHeight);
    progress.style.transform = 'scaleX(' + Math.max(0, Math.min(1, scrollY / scroll)) + ')';
    const i = scrollY + 2 >= scroll ? parts.length - 1 : at(inset() + 32);
    if (links[i].hasAttribute('aria-current')) return;
    links.forEach(a => a.removeAttribute('aria-current'));
    links[i].setAttribute('aria-current','location');
    current.textContent = links[i].querySelector('.' + root.dataset.lang).textContent;
  }

  // Keep the same part of a section in view if its translated text reflows.
  function language(lang, changeURL) {
    const offset = inset();
    const part = parts.length && parts[0].getBoundingClientRect().top <= offset + 5
      ? parts[at(offset + 5)] : null;
    const anchor = part?.getBoundingClientRect();
    const ratio = anchor ? (offset - anchor.top) / anchor.height : 0;
    root.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    root.dataset.lang = lang;
    title.textContent = title.dataset[lang];
    switches.forEach(b => b.setAttribute('aria-pressed',String(b.dataset.langSwitch === lang)));
    document.querySelectorAll('[data-local]').forEach(a => {
      const target = new URL(a.href);
      target.searchParams.set('lang',lang);
      a.href = target.href;
    });
    if (changeURL) {
      const u = new URL(location.href);
      u.searchParams.set('lang',lang);
      history.replaceState(history.state,'',u.href);
      if (part) {
        const restore = () => {
          if (root.dataset.lang !== lang || location.href !== u.href) return;
          const bounds = part.getBoundingClientRect();
          scrollBy({ top:bounds.top + ratio * bounds.height - offset, behavior:'instant' });
          update();
        };
        restore();
        requestAnimationFrame(() => document.fonts.ready.then(restore));
      }
    }
    setOpen(false);
    links.forEach(a => a.removeAttribute('aria-current'));
    update();
  }
  switches.forEach(b => b.addEventListener('click',() => language(b.dataset.langSwitch,true)));
  root.classList.add('js');
  language(root.dataset.lang,false);
  if (!guide) return;

  toggle.addEventListener('click',() => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  guide.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click',e => { if (!guide.contains(e.target)) setOpen(false) });
  document.addEventListener('focusin',e => { if (!guide.contains(e.target)) setOpen(false) });
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus({preventScroll:true});
    }
  });
  narrow.addEventListener('change',() => setOpen(false));
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update() });
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  document.fonts?.ready.then(schedule);
})();
