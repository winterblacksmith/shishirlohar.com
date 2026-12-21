const $ = (selector) => document.querySelector(selector);
const themeButton = $('#theme');
function syncTheme() { const dark = document.documentElement.dataset.theme === 'dark'; themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`); document.querySelector('meta[name="theme-color"]').content = dark ? '#101011' : '#fafafa'; }
function toggleTheme() { const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = theme; try { localStorage.setItem('portfolio-theme', theme); } catch {} syncTheme(); }
syncTheme(); themeButton.addEventListener('click', toggleTheme);
document.querySelector(`nav [data-page="${document.body.dataset.page}"]`)?.setAttribute('aria-current', 'page');
const palette = $('#palette'), commandSearch = $('#command-search');
function filterCommands() { let count = 0; document.querySelectorAll('#command-list > *').forEach(item => { item.hidden = !item.textContent.toLowerCase().includes(commandSearch.value.trim().toLowerCase()); if (!item.hidden) count++; }); $('#command-empty').hidden = count > 0; }
function openPalette() { if (palette.open || document.querySelector('.preview-modal[open]')) return; commandSearch.value = ''; filterCommands(); palette.showModal(); commandSearch.focus(); }
$('#commands').addEventListener('click', openPalette); $('#close-palette').addEventListener('click', () => palette.close());
$('#command-theme').addEventListener('click', () => { toggleTheme(); palette.close(); });
commandSearch.addEventListener('input', filterCommands);
palette.addEventListener('click', event => { const r = palette.getBoundingClientRect(); if (event.target === palette && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) palette.close(); });
document.addEventListener('keydown', event => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); palette.open ? palette.close() : openPalette(); } if (!palette.open) return; const items = [...document.querySelectorAll('#command-list > *')].filter(el => !el.hidden); const index = items.indexOf(document.activeElement); if (['ArrowDown','ArrowUp'].includes(event.key) && items.length) { event.preventDefault(); items[(index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus(); } if (event.key === 'Enter' && document.activeElement === commandSearch && items.length) { event.preventDefault(); items[0].click(); } });
$('#project-search')?.addEventListener('input', event => { const query = event.target.value.trim().toLowerCase(); let count = 0; document.querySelectorAll('.project').forEach(card => { card.hidden = !card.dataset.search.toLowerCase().includes(query); if (!card.hidden) count++; }); $('#no-projects').hidden = count > 0; });
const motionButton = $('#motion');
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
try { paused = localStorage.getItem('portfolio-motion') === 'paused' || paused; } catch {}
function syncMotion() { document.documentElement.dataset.motion = paused ? 'paused' : 'running'; motionButton.textContent = paused ? '▷' : 'Ⅱ'; motionButton.setAttribute('aria-label', paused ? 'Resume animations' : 'Pause animations'); motionButton.title = paused ? 'Resume animations' : 'Pause animations'; }
syncMotion(); motionButton.addEventListener('click', () => { paused = !paused; syncMotion(); try { localStorage.setItem('portfolio-motion', paused ? 'paused' : 'running'); } catch {} });

// One shared indicator, with a small directional nudge before navigation.
const navigation = $('header nav');
const activeTab = navigation.querySelector('[aria-current="page"]');
const indicator = document.createElement('span');
indicator.className = 'nav-indicator';
indicator.setAttribute('aria-hidden', 'true');
navigation.append(indicator);
function placeIndicator(tab = activeTab, nudge = 0) {
  indicator.style.width = `${tab.offsetWidth}px`;
  indicator.style.transform = `translateX(${tab.offsetLeft + nudge}px)`;
}
let previousTab;
try {
  const previous = JSON.parse(sessionStorage.getItem('portfolio-nav') || 'null');
  sessionStorage.removeItem('portfolio-nav');
  if (previous?.to === location.pathname && Date.now() - previous.time < 5000) {
    previousTab = [...navigation.querySelectorAll('a')].find(tab => tab.dataset.page === previous.from);
  }
} catch {}
placeIndicator(previousTab || activeTab);
navigation.classList.add('has-indicator');
requestAnimationFrame(() => requestAnimationFrame(() => {
  indicator.classList.add('ready');
  placeIndicator();
}));
navigation.querySelectorAll('a').forEach(tab => {
  const nudge = () => placeIndicator(activeTab, tab === activeTab ? 0 : Math.sign(tab.offsetLeft - activeTab.offsetLeft) * 7);
  tab.addEventListener('pointerenter', nudge);
  tab.addEventListener('focus', nudge);
  tab.addEventListener('blur', () => placeIndicator());
  tab.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    try { sessionStorage.setItem('portfolio-nav', JSON.stringify({ from: activeTab.dataset.page, to: new URL(tab.href).pathname, time: Date.now() })); } catch {}
    placeIndicator(tab);
  });
});
navigation.addEventListener('pointerleave', () => placeIndicator());
new ResizeObserver(() => {
  if (indicator.classList.contains('ready')) placeIndicator();
}).observe(navigation);
window.addEventListener('pageshow', event => { if (event.persisted) placeIndicator(); });

// Stagger each letter's color cycle like a wave across a keyboard.
const nameLink = $('header .name');
const nameText = nameLink.textContent;
nameLink.setAttribute('aria-label', nameText);
nameLink.replaceChildren(...[...nameText].map((letter, index) => {
  const span = document.createElement('span');
  span.textContent = letter;
  span.setAttribute('aria-hidden', 'true');
  span.style.setProperty('--letter', index);
  return span;
}));

// Match the rounded dotted perimeter to each card at every responsive size.
const orbitObserver = new ResizeObserver(entries => {
  for (const { target } of entries) {
    const rect = target.querySelector('.project-orbit rect');
    rect.setAttribute('width', Math.max(0, target.clientWidth - 4));
    rect.setAttribute('height', Math.max(0, target.clientHeight - 4));
  }
});
document.querySelectorAll('.project').forEach(card => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('project-orbit');
  svg.setAttribute('aria-hidden', 'true');
  const rect = document.createElementNS(svg.namespaceURI, 'rect');
  for (const [key, value] of Object.entries({ x: 2, y: 2, rx: 14 })) rect.setAttribute(key, value);
  svg.append(rect);
  card.append(svg);
  orbitObserver.observe(card);
});

function setupTimeline(journey) {
  const rail = journey.querySelector('.timeline-index');
  const tabs = [...rail.querySelectorAll('button')];
  const jobs = tabs.map(tab => document.getElementById(tab.dataset.job));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const panels = jobs.map(job => job.querySelector('.milestone'));
  const lamp = rail.querySelector('.lamp');
  const center = element => {
    const rect = element.getBoundingClientRect();
    return rect.top + rect.height / 2;
  };
  let pending = false, settleTimer, restingIndex = -1;
  function position() {
    const line = center(lamp);
    const centers = panels.map(center);
    let next = centers.findIndex(y => y >= line);
    if (next < 0) next = centers.length - 1;
    const prev = Math.max(0, next - 1);
    const fraction = (line - centers[prev]) / Math.max(1, centers[next] - centers[prev]);
    const phase = prev + Math.max(0, Math.min(1, fraction));
    const index = Math.round(phase);
    return { phase, index, aligned: Math.abs(centers[index] - line) <= 3 };
  }
  function followScroll() {
    pending = false;
    const {phase, index, aligned} = position();
    journey.classList.toggle('aligned', aligned);
    if (aligned) restingIndex = index;
    jobs.forEach((job, i) => {
      const selected = aligned && i === index;
      job.classList.toggle('lit', selected);
      const distance = i - (aligned ? index : phase);
      tabs[i].style.setProperty('--distance', distance);
      tabs[i].dataset.depth = Math.round(Math.abs(distance));
      if (selected) tabs[i].setAttribute('aria-current', 'step');
      else tabs[i].removeAttribute('aria-current');
    });
  }
  function schedule() {
    if (!pending) requestAnimationFrame(followScroll);
    pending = true;
  }
  function align(index, instant = false) {
    const top = scrollY + center(panels[index]) - innerHeight / 2;
    window.scrollTo({top, behavior: instant || paused || reduced.matches ? 'instant' : 'smooth'});
    schedule();
  }
  function settle() {
    const {index, aligned} = position();
    if (aligned || paused || reduced.matches) return;
    const panel = panels[index].getBoundingClientRect();
    // Keep long text freely scrollable and allow the header and footer to leave the dial.
    if (panel.height > innerHeight * .85) return;
    if (center(panels[0]) > innerHeight/2 || center(panels.at(-1)) < innerHeight/2) return;
    // A short wheel gesture should advance instead of repeatedly snapping back.
    const drift = innerHeight / 2 - center(panels[index]);
    const target = restingIndex === index && Math.abs(drift) > 48
      ? index + Math.sign(drift) : index;
    if (panels[target]) align(target);
  }
  function jump(index) {
    clearTimeout(settleTimer);
    history.replaceState(null, '', '#' + jobs[index].id);
    align(index);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => jump(index));
    tab.addEventListener('keydown', event => {
      const target = {ArrowDown:index+1, ArrowRight:index+1, ArrowUp:index-1, ArrowLeft:index-1,
        Home:0, End:tabs.length-1}[event.key];
      if (target === undefined) return;
      event.preventDefault();
      const next = Math.min(tabs.length-1, Math.max(0, target));
      tabs[next].focus({preventScroll:true});
      jump(next);
    });
  });
  journey.classList.add('tracking');
  // Align deep links to the wheel even on tall screens.
  function alignFragment() {
    const job = jobs.find(item => '#' + item.id === location.hash);
    if (job) align(jobs.indexOf(job), true);
  }
  addEventListener('hashchange', alignFragment);
  addEventListener('load', alignFragment);
  addEventListener('scroll', () => {
    schedule();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, 170);
  }, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('pageshow', schedule);
  followScroll();
}
if ($('.journey')) setupTimeline($('.journey'));

document.querySelectorAll('.preview-modal').forEach(modal => {
  const full = modal.querySelector('img');
  document.querySelectorAll('.project-preview').forEach(button => {
    button.addEventListener('click', () => {
      const thumbnail = button.querySelector('img');
      full.src = thumbnail.currentSrc || thumbnail.src;
      modal.querySelector('#preview-caption').textContent = thumbnail.alt;
      modal.showModal();
    });
  });
  modal.querySelector('button').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) modal.close();
  });
});
