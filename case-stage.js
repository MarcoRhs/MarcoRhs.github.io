// The static page is the fallback for readers without JavaScript.
// Keep the original fragment targets, articles and button event handlers.
(() => {
  const language = document.documentElement.lang.slice(0, 2);
  const copy = {
    en: {
      tabs: ['Overview','Vienna Airport','Ryte','Profile fix','Try Milo','Reports'],
      nav: 'Work examples', next: 'Next', previous: 'Previous', overview: 'All examples',
      product: 'How I fixed a customer-reported problem with the horse profile Milo used.',
      profiles: 'Profile selection', correct: 'Selected profile', wrong: 'Other profile',
      demo: 'One question. Two different rides.',
      try: 'Change the horse to compare training histories. Then change the forecast to see how it affects the timing.',
      app: 'See the ManeMap app', experience: 'Work examples and experience'
    },
    de: {
      tabs: ['Übersicht','Flughafen Wien','Ryte','Profilwahl','Milo testen','Berichte'],
      nav: 'Praxisbeispiele', next: 'Weiter', previous: 'Zurück', overview: 'Alle Beispiele',
      product: 'Wie ein Kundenhinweis mir half, den Fehler bei der Auswahl des Pferdeprofils zu finden.',
      profiles: 'Profilauswahl', correct: 'Gewähltes Profil', wrong: 'Anderes Profil',
      demo: 'Gleiche Frage, anderer Ausritt.',
      try: 'Wechsle das Pferd und vergleiche, wie viel beide zuletzt trainiert haben. Ändere dann die Vorhersage. Wann passt der Ausritt jetzt am besten?',
      app: 'ManeMap ansehen', experience: 'Praxisbeispiele und Berufserfahrung'
    },
    es: {
      tabs: ['Resumen','Viena','Ryte','Ficha','Probar Milo','Informes'],
      nav: 'Casos prácticos', next: 'Siguiente', previous: 'Anterior', overview: 'Todos los casos',
      product: 'Cómo detecté y corregí un error al seleccionar la ficha del caballo para Milo.',
      profiles: 'Selección de ficha', correct: 'Ficha elegida', wrong: 'Otra ficha',
      demo: 'Una pregunta, dos paseos distintos.',
      try: 'Cambia de caballo y compara los entrenamientos de cada uno. Después cambia la previsión del tiempo para ver qué hora conviene más.',
      app: 'Ver la aplicación ManeMap', experience: 'Casos prácticos y trayectoria'
    }
  }[language];
  const human = document.getElementById('human-profile');
  const section = document.getElementById('adoption');
  const grid = document.querySelector('.direction-grid');
  const ids = ['adoption','vienna','ryte','profile-fix','milo-demo','automation'];
  const articles = [grid, ...ids.slice(1).map(id => document.getElementById(id))];
  if (!copy || !human || !section || articles.some(node => !node)) return;
  const container = section.querySelector('.career-cases');
  const heading = section.querySelector('.section-heading');
  if (!container || !heading) return;
  const [, , , incident, demo] = articles;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const nav = make('nav','case-nav');
  nav.setAttribute('aria-label',copy.nav);
  const stage = make('div','case-stage');
  const frame = make('div','case-frame');
  const controls = make('div','case-controls');
  const prev = make('a','case-prev');
  const next = make('a','case-next');
  const count = make('span','case-count');
  count.setAttribute('aria-live','polite');
  count.setAttribute('aria-atomic','true');
  controls.append(prev, count, next);
  stage.append(nav, frame, controls);
  const tabs = ids.map((id,i) => {
    const a = make('a','case-tab');
    a.href = '#' + id;
    const number = make('span','case-no',i ? '0'+i : '');
    number.setAttribute('aria-hidden','true');
    a.append(number, make('span','',copy.tabs[i]));
    nav.append(a);
    return a;
  });
  const panels = articles.map((node,i) => {
    const panel = make('div','case-scene scene-'+ids[i]);
    panel.tabIndex = -1;
    panel.hidden = true;
    panel.setAttribute('role','group');
    panel.setAttribute('aria-label',copy.tabs[i]);
    node.classList.remove('reveal','reveal-ready');
    panel.append(node);
    frame.append(panel);
    return panel;
  });
  // Put the demo in its own chapter so entering the support case doesn't start it.
  const info = make('div','work-story');
  const app = make('a','work-deep',copy.app+' →');
  app.href = '#manemap';
  info.append(make('p','work-kicker','ManeMap · Milo'),make('h3','',copy.demo),make('p','',copy.try),app);
  panels[4].prepend(info);
  const match = make('div','profile-match');
  match.setAttribute('aria-hidden','true');
  for (const [i,label] of [copy.wrong,copy.correct].entries()) {
    const card = make('div','profile-card');
    const mark = make('span','profile-mark',i ? '✓' : '×');
    card.append(mark,make('span','',copy.profiles),make('strong','',label));
    match.append(card);
  }
  incident.append(match);
  const product = grid.querySelector('.direction-product');
  if (product) {
    product.href = '#profile-fix';
    product.querySelector('p').textContent = copy.product;
  }
  grid.querySelectorAll('.direction-card').forEach(el => el.classList.remove('reveal','reveal-ready'));
  heading.hidden = true;
  section.setAttribute('aria-label',copy.experience);
  section.removeAttribute('aria-labelledby');
  section.classList.add('has-stage');
  document.getElementById('directions').classList.add('has-stage');
  container.replaceChildren(stage);
  const getIndex = hash => {
    if (hash === '#directions') return 0;
    const id = hash.slice(1);
    const ix = ids.indexOf(id);
    if (ix >= 0) return ix;
    const target = id && document.getElementById(id);
    return target ? panels.findIndex(panel => panel.contains(target)) : -1;
  };
  let current = -1;
  function show(index) {
    if (index === current) return;
    if (current >= 0) {
      frame.style.setProperty('--previous-paper',getComputedStyle(panels[current]).backgroundColor);
      panels[current].hidden = true;
      tabs[current].removeAttribute('aria-current');
    }
    tabs[index].setAttribute('aria-current','location');
    panels[index].hidden = false;
    stage.dataset.case = ids[index];
    const before = index === 0 ? ids.length-1 : index-1;
    const after = (index+1)%ids.length;
    prev.href = '#'+ids[before];
    next.href = '#'+ids[after];
    prev.textContent = '← '+copy.tabs[before];
    next.textContent = (after ? copy.tabs[after] : copy.overview)+' →';
    prev.setAttribute('aria-label',copy.previous+' · '+copy.tabs[before]);
    next.setAttribute('aria-label',copy.next+' · '+(after ? copy.tabs[after] : copy.overview));
    count.textContent = index ? '0'+index+' / 05' : copy.overview;
    current = index;
  }
  function arrive(index, focus) {
    show(index);
    const top = stage.getBoundingClientRect().top;
    const header = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
    if (top < header || top > header + 120) {
      stage.scrollIntoView({block:'start',behavior:'instant'});
    }
    if (focus) panels[index].focus({preventScroll:true});
  }
  // Let visitors jump to the section they chose without flying past the rest.
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const entrances = {
    directions: ['.direction-card', {transform:'translateY(14px)'}],
    earlier: ['.career-case', {transform:'translateX(-20px)'}],
    work: ['.section-heading, .case-narrative, .product-visual', {transform:'translateY(24px) scale(.98)'}],
    manemap: ['.case-narrative, .product-visual', {transform:'translateY(24px) scale(.98)'}],
    askzone: ['.askbox, .chips > button', {transform:'translateY(12px) scale(.96)'}],
    contact: ['.contact-actions > *', {transform:'translateX(26px)'}]
  };
  let running = [];
  function openSection(target) {
    if (target.id === 'directions') show(0);
    target.scrollIntoView({block:'start',behavior:'instant'});
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({preventScroll:true});
    running.forEach(animation => animation.cancel());
    running = [];
    if (!motion.matches || !target.animate) return;
    const [selector,start] = entrances[target.id];
    const surface = target.id === 'directions' ? grid : target;
    surface.querySelectorAll(selector).forEach((el,i) => {
      running.push(el.animate([{...start,opacity:.35},{transform:'none',opacity:1}],{
        duration:480,delay:Math.min(i*65,320),fill:'backwards',easing:'cubic-bezier(.16,1,.3,1)'
      }));
    });
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || human.hidden || event.defaultPrevented || event.button ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.hash.slice(1);
    const target = document.getElementById(id);
    if (!target || !human.contains(target)) return;
    const i = getIndex(link.hash);
    const isSection = Object.hasOwn(entrances,id);
    if (i < 0 && !isSection) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null,'',link.hash);
    if (isSection) openSection(target);
    else arrive(i,!nav.contains(link));
  });
  nav.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    const i = tabs.indexOf(document.activeElement);
    const to = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length-1 :
      (i + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[to].focus({preventScroll:true});
    tabs[to].click();
  });
  function sync() {
    const i = getIndex(location.hash);
    if (human.hidden) return;
    const id = location.hash.slice(1);
    const target = document.getElementById(id);
    if (!id || id === 'directions') show(0);
    if (target && Object.hasOwn(entrances,id)) {
      target.scrollIntoView({block:'start',behavior:'instant'});
    } else if (i >= 0) {
      arrive(i,false);
    }
  }
  window.addEventListener('hashchange',sync);
  const initial = getIndex(location.hash);
  show(Math.max(0,initial));
  if (initial >= 0 && location.hash !== '#directions') window.addEventListener('load', () => requestAnimationFrame(sync), {once:true});
})();
