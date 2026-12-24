// The example call in the hero: a transcript, and the moment each field is captured.
{
  const LENGTH = 37;
  const START = 13; // opens part-way through, so the record is already filling in
  const lines = [
    { from: 0, to: 3.6, who: 'Agent', text: 'Good afternoon, you’ve reached the service desk. How can I help?' },
    { from: 4.4, to: 10.6, who: 'Caller', text: 'Hi, it’s Layla Haddad. My AC is leaking through the ceiling, right next to a light.' },
    { from: 11.6, to: 16.8, who: 'Agent', text: 'I’m treating that as urgent, Layla. Please switch that light off at the wall. Where are you?' },
    { from: 17.8, to: 21.2, who: 'Caller', text: 'Jumeirah Village Circle. Can someone come today?' },
    { from: 22, to: 26.8, who: 'Agent', text: 'Yes. A technician can be with you at 4:30 this afternoon. Shall I book it?' },
    { from: 27.8, to: 29.6, who: 'Caller', text: 'Yes please, thank you.' },
    { from: 30.6, to: 36, who: 'Agent', text: 'Booked. The on-call technician has been alerted and has these details.' },
  ];
  // Seconds at which each record field is known, in the order they appear in the page.
  const captured = [6, 7.6, 8.8, 11.4, 12.4, 19.4, 29.8, 33];

  const $ = id => document.getElementById(id);
  const call = $('call'), wave = $('wave'), seek = $('seek'), play = $('play');
  const speaker = $('speaker'), clock = $('clock'), line = $('line');
  const fields = [...$('record').children].map((el, i) => {
    const dd = el.querySelector('dd');
    return { el, dd, value: dd.textContent, at: captured[i] };
  });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const mmss = s => `0:${String(Math.floor(s)).padStart(2, '0')}`;

  let now = LENGTH, playing = false, last = 0;

  function drawWave() {
    const w = wave.clientWidth, h = wave.clientHeight, step = 7;
    const paths = { Caller: '', Agent: '', quiet: '' };
    for (let i = 0, x = step / 2; x < w; i++, x += step) {
      const t = (x / w) * LENGTH;
      const seg = lines.find(l => t >= l.from && t <= l.to);
      let size = 2;
      if (seg) {
        const p = (t - seg.from) / (seg.to - seg.from);
        const swell = Math.min(1, 6 * p, 6 * (1 - p));
        const syllable = 0.5 + 0.5 * Math.sin(t * 7.3 + Math.sin(t * 2.1) * 3);
        const grain = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        size = 4 + swell * (0.2 + 0.5 * syllable + 0.3 * grain) * h * 0.72;
      }
      paths[seg ? seg.who : 'quiet'] += `M${x.toFixed(1)} ${((h - size) / 2).toFixed(1)}v${size.toFixed(1)}`;
    }
    const svg = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" fill="none" stroke-width="3" stroke-linecap="round">
      <path d="${paths.quiet}" stroke="#a56472"/><path d="${paths.Caller}" stroke="#fff"/><path d="${paths.Agent}" stroke="#ff6f52"/></svg>`;
    wave.querySelector('.dim').innerHTML = svg;
    wave.querySelector('.lit').innerHTML = svg;
  }

  function show(t, live) {
    now = Math.min(LENGTH, Math.max(0, t));
    wave.style.setProperty('--at', `${(now / LENGTH) * 100}%`);
    seek.value = now;
    seek.setAttribute('aria-valuetext', `${Math.floor(now)} seconds of ${LENGTH}`);
    clock.textContent = `${mmss(now)} of ${mmss(LENGTH)}`;
    const said = lines.findLast ? lines.findLast(l => l.from <= now) : lines.filter(l => l.from <= now).pop();
    if (line.textContent !== said.text) {
      line.textContent = said.text;
      speaker.textContent = said.who;
      speaker.className = said.who.toLowerCase();
    }
    for (const f of fields) {
      const known = now >= f.at;
      if (known === !f.el.classList.contains('wait')) continue;
      f.el.classList.toggle('wait', !known);
      f.el.classList.toggle('new', known && live);
      f.dd.textContent = known ? f.value : 'Listening';
    }
  }

  function setPlaying(on) {
    playing = on;
    call.classList.toggle('playing', on);
    play.setAttribute('aria-label', on ? 'Pause the call' : 'Play the call');
    if (on) { last = performance.now(); requestAnimationFrame(tick); }
  }

  function tick(ts) {
    if (!playing) return;
    show(now + Math.min(0.1, Math.max(0, ts - last) / 1000), true);
    last = ts;
    if (now >= LENGTH) setPlaying(false); else requestAnimationFrame(tick);
  }

  play.addEventListener('click', () => {
    if (!playing && now >= LENGTH) show(0);
    setPlaying(!playing);
  });
  seek.addEventListener('input', () => { setPlaying(false); show(+seek.value, true); });

  const waveSize = new ResizeObserver(drawWave);
  waveSize.observe(wave);
  drawWave();
  if (calm.matches) show(LENGTH);
  else { show(START); setTimeout(() => { if (now === START) setPlaying(true); }, 1200); }
}

// Copy the email address.
{
  const button = document.getElementById('copy');
  const email = document.getElementById('email').textContent;
  button.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(email); button.textContent = 'Copied'; }
    catch { button.textContent = 'Select the address to copy it'; }
    setTimeout(() => { button.textContent = 'Copy address'; }, 2500);
  });
}
