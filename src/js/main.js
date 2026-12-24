const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Phone menu.
{
  const menu = document.getElementById('menu');
  document.getElementById('open').addEventListener('click', () => menu.showModal());
  document.getElementById('shut').addEventListener('click', () => menu.close());
  menu.addEventListener('click', e => { if (e.target.closest('ul a')) menu.close(); });
  matchMedia('(min-width: 1041px)').addEventListener('change', e => { if (e.matches) menu.close(); });
}

// Colour the link of the section being read.
{
  const links = [...document.querySelectorAll('nav a')];
  const spy = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      const link = links.find(a => a.hash === `#${target.id}`);
      if (isIntersecting) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-45% 0px -54% 0px' });
  for (const a of links) spy.observe(document.querySelector(a.hash));
}

// Sections rise, logos pop in and drawings draw themselves, the first time they are reached.
// Only what starts below the screen is hidden, so nothing visible ever blinks out.
if (!calm.matches) {
  const seen = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (!isIntersecting && boundingClientRect.top > 0) continue;
      target.classList.remove('below');
      target.classList.add('fly');
      if (target.matches('.archs')) target.classList.add('run');
      seen.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of document.querySelectorAll('[data-rise], .proj, .archs')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    if (el.matches('[data-rise]')) el.classList.add('below', 'rise');
    seen.observe(el);
  }
}

// A row of buttons with a pill that slides under the chosen one.
function segmented(tabs, choose) {
  const pill = tabs.querySelector('i');
  const buttons = [...tabs.querySelectorAll('button')];
  let shown = 0;
  function place() {
    tabs.classList.add('ready');
    pill.style.setProperty('--x', `${buttons[shown].offsetLeft}px`);
    pill.style.setProperty('--w', `${buttons[shown].offsetWidth}px`);
  }
  function mark(i) {
    if (i === shown) return;
    buttons[shown].setAttribute('aria-pressed', 'false');
    buttons[i].setAttribute('aria-pressed', 'true');
    shown = i;
    tabs.classList.add('live');
    place();
    const b = buttons[i];
    tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  buttons.forEach((b, i) => b.addEventListener('click', () => { choose(i, shown); mark(i); }));
  new ResizeObserver(place).observe(tabs);
  document.fonts.ready.then(place);
  return { mark, get shown() { return shown; } };
}

// Hospital screens: buttons move the reel, and swiping the reel moves the buttons.
{
  const tour = document.getElementById('tour');
  const reel = tour.querySelector('.reel'), slides = [...reel.children];
  const place = i => slides[i].offsetLeft - slides[0].offsetLeft;
  // Neighbouring screens slide; distant ones cut straight there.
  const tabs = segmented(tour.querySelector('.tabs'), (i, from) =>
    reel.scrollTo({ left: place(i), behavior: calm.matches || Math.abs(i - from) > 1 ? 'instant' : 'smooth' }));
  let wait;
  reel.addEventListener('scroll', () => {
    clearTimeout(wait);
    wait = setTimeout(() => tabs.mark(Math.round(reel.scrollLeft / Math.max(1, place(1)))), 80);
  }, { passive: true });
  new ResizeObserver(() => reel.scrollTo({ left: place(tabs.shown), behavior: 'instant' })).observe(reel);
}

// Architecture: one diagram at a time. Without this script they are listed one after another.
const systems = [...document.querySelectorAll('.arch')];
const pickSystem = (() => {
  const bar = document.querySelector('.pickarch'), box = document.querySelector('.archs');
  const show = i => {
    systems.forEach((s, k) => { s.hidden = k !== i; });
    box.classList.remove('run');
    requestAnimationFrame(() => box.classList.add('run'));
  };
  bar.hidden = false;
  box.classList.add('one');
  const tabs = segmented(bar, show);
  systems.forEach((s, k) => { s.hidden = k !== 0; });
  return i => { show(i); tabs.mark(i); };
})();

// Links inside the page: show the target at once, so the page scrolls to its final place,
// open it if it is a job and choose it if it is a diagram.
{
  const show = hash => {
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    if (target.matches('details')) target.open = true;
    if (systems.includes(target)) pickSystem(systems.indexOf(target));
    target.closest('.below')?.classList.remove('below', 'rise');
  };
  for (const a of document.querySelectorAll('main a[href^="#"], .map a[href^="#"]')) a.addEventListener('click', () => show(a.hash));
  if (location.hash) {
    show(location.hash);
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }
}

// Tool areas: the chosen one keeps its colour, the rest step back.
{
  const buttons = [...document.querySelectorAll('[data-pick]')], tools = [...document.querySelectorAll('[data-set]')];
  for (const button of buttons) button.addEventListener('click', () => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
    for (const t of tools) t.classList.toggle('off', button.dataset.pick !== 'all' && t.dataset.set !== button.dataset.pick);
  });
}

// Copy the email address.
{
  const button = document.getElementById('copy');
  const email = document.getElementById('email').textContent;
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(email); button.textContent = 'Copied'; }
    catch { button.textContent = 'Select to copy'; }
    setTimeout(() => { button.textContent = 'Copy'; }, 2500);
  });
}
