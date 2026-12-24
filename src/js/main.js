const calm = matchMedia('(prefers-reduced-motion: reduce)');

// Phone menu.
{
  const menu = document.getElementById('menu');
  document.getElementById('open').addEventListener('click', () => menu.showModal());
  document.getElementById('shut').addEventListener('click', () => menu.close());
  menu.addEventListener('click', e => { if (e.target.closest('ul a')) menu.close(); });
  matchMedia('(min-width: 861px)').addEventListener('change', e => { if (e.matches) menu.close(); });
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
      seen.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  for (const el of document.querySelectorAll('[data-rise], .proj')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    if (el.matches('[data-rise]')) el.classList.add('below', 'rise');
    seen.observe(el);
  }
}

// Each service links to the project or job behind it. Show that at once, so the page
// scrolls to its final place, and open it if it is a job.
{
  const show = hash => {
    const target = document.getElementById(hash.slice(1));
    if (target?.matches('details')) target.open = true;
    target?.closest('.below')?.classList.remove('below', 'rise');
  };
  for (const a of document.querySelectorAll('.cell .go, .map a')) a.addEventListener('click', () => show(a.hash));
  show(location.hash);
}

// Hospital screens: buttons move the reel, and swiping the reel moves the buttons.
{
  const tour = document.getElementById('tour');
  const reel = tour.querySelector('.reel');
  const tabs = tour.querySelector('.tabs');
  const pill = tabs.querySelector('i');
  const buttons = [...tabs.querySelectorAll('button')], slides = [...reel.children];
  let shown = 0;
  const place = i => slides[i].offsetLeft - slides[0].offsetLeft;

  function movePill() {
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
    movePill();
    const b = buttons[i];
    tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }

  buttons.forEach((b, i) => b.addEventListener('click', () => {
    // Neighbouring screens slide; distant ones cut straight there.
    reel.scrollTo({ left: place(i), behavior: calm.matches || Math.abs(i - shown) > 1 ? 'instant' : 'smooth' });
    mark(i);
  }));
  let wait;
  reel.addEventListener('scroll', () => {
    clearTimeout(wait);
    wait = setTimeout(() => mark(Math.round(reel.scrollLeft / Math.max(1, place(1)))), 80);
  }, { passive: true });
  new ResizeObserver(() => {
    movePill();
    reel.scrollTo({ left: place(shown), behavior: 'instant' });
  }).observe(tabs);
  document.fonts.ready.then(movePill);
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
