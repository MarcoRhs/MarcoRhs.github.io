// The text and links live in the HTML. This layer only changes how they are explored.
(() => {
  const language = document.documentElement.lang.slice(0, 2);
  const words = {
    en: { topics: ['Implementation', 'Engineering', 'Rollout'], next: ['What I bring to your team', 'Explore ManeMap', 'Ask my CV', 'Get in touch'] },
    de: { topics: ['Umsetzung', 'Technik', 'Einführung'], next: ['Was ich ins Team einbringe', 'ManeMap entdecken', 'Frag mich zum Lebenslauf', 'Kontakt aufnehmen'] },
    es: { topics: ['Implantación', 'Desarrollo', 'Lanzamiento'], next: ['Qué aporto a tu equipo', 'Descubre ManeMap', 'Pregunta por mi experiencia', 'Hablemos'] }
  }[language];
  const human = document.querySelector('#human-profile');
  const motion = matchMedia('screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  const make = (tag, cls, label = '') => {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = label;
    return el;
  };

  // Three small illustrations. Lines share the same drawing length regardless of scale.
  function diagram(index) {
    const paths = [
      `<g class="trace">
        <path d="M75 41C147 41 110 110 184 110M75 110H184M75 179C147 179 110 110 184 110M246 110H354"/>
      </g>
      <g class="pieces">
        <g><rect x="28" y="18" width="46" height="46" rx="14"/><path d="M39 32h24v15H51l-7 6v-6h-5z"/></g>
        <g><rect x="28" y="87" width="46" height="46" rx="14"/><path d="m45 103-7 7 7 7m12-14 7 7-7 7m-4-17-4 20"/></g>
        <g><rect x="28" y="156" width="46" height="46" rx="14"/><path d="M40 172v14c0 6 22 6 22 0v-14m-22 7c0 6 22 6 22 0"/><ellipse cx="51" cy="172" rx="11" ry="4"/></g>
        <g><rect class="hub" x="170" y="65" width="90" height="90" rx="28"/><path class="monogram" d="M188 124l10-29 3 19 14-18-8 28m9 0 10-29q28-2 2 14l10 15"/></g>
        <g><circle cx="356" cy="110" r="32"/><path class="check" d="m341 110 10 10 20-21"/></g>
      </g>`,
      `<g class="pieces">
        <g><rect x="55" y="28" width="248" height="161" rx="18"/><path d="M55 60h248m-225-16h1m11 0h1m11 0h1M79 86h64m13 0h37M79 109h23m12 0h83m-118 23h40m13 0h34m-87 23h94"/></g>
        <g class="lens"><path stroke-width="23" d="m296 143 49 48"/><circle class="hub" cx="254" cy="101" r="64"/><path class="monogram" d="m236 84-17 17 17 17m37-34 17 17-17 17m-12-43-14 53"/></g>
        <g><circle cx="305" cy="54" r="23"/><path class="check" d="m295 54 7 7 13-14"/></g>
      </g>`,
      `<g class="trace"><path d="M45 167H99C150 167 119 110 179 110H240C292 110 261 54 318 54H368"/></g>
      <g class="pieces">
        <g><circle cx="52" cy="167" r="26"/><path d="M42 166h20m-10-10v20"/></g>
        <g><circle cx="207" cy="110" r="33"/><path d="M191 110h32m-11-11 11 11-11 11"/></g>
        <g><rect class="hub" x="313" y="16" width="76" height="76" rx="24"/><path class="monogram" d="M338 73V36c10-8 18 7 30-1v22c-12 8-20-7-30 1"/></g>
      </g>`
    ];
    const holder = make('div','motion-art');
    holder.setAttribute('aria-hidden','true');
    holder.innerHTML = `<svg viewBox="0 0 420 220" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <g stroke-width="1" opacity=".16"><path d="M0 54H420M0 110H420M0 167H420M52 0V220M207 0V220M350 0V220"/>
      <circle cx="207" cy="110" r="95"/><circle cx="207" cy="110" r="75"/></g>
      ${paths[index]}</svg>`;
    holder.querySelectorAll('path').forEach(path => path.setAttribute('pathLength','1'));
    return holder;
  }

  function buildTopics(grid) {
    const cards = [...grid.querySelectorAll('.credential-card')];
    if (cards.length !== words.topics.length) return;
    const bar = make('div','topic-nav');
    bar.setAttribute('role','tablist');
    bar.setAttribute('aria-labelledby','credentials-title');
    function select(index) {
      cards.forEach((card, i) => {
        if (i !== index) card.querySelector('.motion-art').classList.remove('in-frame');
        const tab = bar.children[i];
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        card.hidden = i !== index;
      });
    }
    cards.forEach((card, i) => {
      const button = make('button','topic-tab',words.topics[i]);
      button.type = 'button';
      button.id = 'topic-' + i;
      button.setAttribute('role','tab');
      card.id = 'topic-panel-' + i;
      button.setAttribute('aria-controls',card.id);
      card.setAttribute('role','tabpanel');
      card.setAttribute('aria-labelledby',button.id);
      card.tabIndex = 0;
      const text = make('div','topic-copy');
      text.append(...card.children);
      card.append(text,diagram(i));
      bar.append(button);
      button.addEventListener('click', () => select(i));
      button.addEventListener('keydown', e => {
        const keys = {ArrowRight:(i+1)%3, ArrowLeft:(i+2)%3, Home:0, End:2};
        if (!Object.hasOwn(keys,e.key)) return;
        e.preventDefault();
        select(keys[e.key]);
        bar.children[keys[e.key]].focus();
      });
    });
    grid.classList.add('topic-stage');
    grid.before(bar);
    select(0);
  }

  if (human && words) {
    const signature = human.querySelector('.marco-script')?.cloneNode(true);
    if (signature) {
      signature.setAttribute('class','closing-signature');
      signature.setAttribute('aria-hidden','true');
      human.querySelector('#contact .eyebrow')?.append(signature);
    }
    const grid = human.querySelector('#credentials .credentials-grid');
    if (grid) buildTopics(grid);
    ['credentials','work','askzone','contact'].forEach((id, i) => {
      const section = document.getElementById(id);
      const link = make('a','chapter-link',words.next[i]);
      link.href = '#' + id;
      const arrow = make('span','','↓');
      arrow.setAttribute('aria-hidden','true');
      link.append(arrow);
      section.before(link);
    });
  }

  // Only the artwork or a single block enters. Controls never have their own entrance.
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const ease = 'cubic-bezier(.18,.84,.21,1)';
  const running = new Set();
  function play(el, frames, duration, delay = 0) {
    const animation = el.animate(frames,{duration,delay,easing:ease,fill:'backwards'});
    running.add(animation);
    animation.onfinish = animation.oncancel = () => running.delete(animation);
    return animation;
  }
  function lift(el) {
    return play(el,[{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],570);
  }
  function mask(el) {
    return play(el,[
      {clipPath:'inset(0 0 100% -3%)',translate:'0 30px'},
      {clipPath:'inset(-8% -4% -14% -3%)',translate:'0 0'}
    ],740);
  }
  function circle(el) {
    return play(el,[{clipPath:'circle(0% at 50% 50%)',scale:'.86'},{clipPath:'circle(75% at 50% 50%)',scale:'1'}],710);
  }
  function contact(el) {
    const reveal = play(el,[{clipPath:'circle(3% at 93% 5%)'},{clipPath:'circle(135% at 93% 5%)'}],800);
    const signature = [...el.querySelectorAll('.closing-signature path')];
    return [reveal,...signature.map((path,i) =>
      play(path,[{strokeDashoffset:1},{strokeDashoffset:0}], [680,340,270][i], [390,1030,1340][i]))];
  }

  // Prepare the first frame before scrolling. Remove the observation *before*
  // playing so even a transformed element crossing the threshold cannot restart.
  const held = new Map();
  function release(el, animate) {
    const animations = held.get(el);
    if (!animations) return; // A queued record can arrive after a jump.
    observer.unobserve(el);
    held.delete(el);
    el.classList.remove('waiting');
    if (animate && !animations.length) el.classList.add('in-frame');
    for (const a of animations) animate ? a.play() : a.cancel();
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target,isIntersecting,boundingClientRect} of entries) {
      if (isIntersecting) release(target, motion.matches);
      else if (boundingClientRect.height && boundingClientRect.bottom <= 0) release(target, false);
    }
  }, {rootMargin:'0px 0px -12%'});
  function onEntry(selector, effect) {
    for (const el of document.querySelectorAll(selector)) {
      const box = el.getBoundingClientRect();
      if (box.height && box.bottom > 0 && box.top < innerHeight) continue;
      const animations = effect ? [effect(el)].flat() : [];
      for (const a of animations) {
        a.pause();
        a.currentTime = 0;
      }
      if (!effect) el.classList.add('waiting');
      held.set(el,animations);
      observer.observe(el);
    }
  }
  if (motion.matches) {
    onEntry('.hero-stage h1,.section-heading h2,.ask-intro h2,.detail-copy h1',mask);
    onEntry('.scene-adoption .project-art,.detail-art',circle);
    onEntry('.motion-art,.case-decisions > div');
    onEntry('.career-earlier .career-case,.case-intro,.ask-panel',lift);
    onEntry('.detail-page :is(.credential-card,.decision-card,.arch-stage,.safety-step,.process-flow li):not(:has(a,button)),.agent-detail:not(:has(a,button))',lift);
    onEntry('.contact-section',contact);
  }

  // Jump destinations and anything else visible behind the page transition
  // are complete immediately. Unvisited sections keep their normal entrance.
  function settle(target, viewport = false) {
    const skip = el => {
      // An unopened tab can still draw its diagram on the first manual visit.
      if (target?.contains(el)) return !viewport || !el.closest('[hidden]');
      if (!viewport) return false;
      const rect = el.getBoundingClientRect();
      return rect.height && rect.bottom > 0 && rect.top < innerHeight;
    };
    for (const el of held.keys()) if (skip(el)) release(el,false);
    for (const a of running) if (skip(a.effect.target)) a.cancel();
    for (const el of document.querySelectorAll('.in-frame')) {
      if (skip(el)) el.classList.remove('in-frame');
    }
  }
  document.addEventListener('portfolio:open', e => settle(e.target,true));
  window.addEventListener('pagereveal', e => {
    if (e.viewTransition) settle(null,true);
  });
  document.addEventListener('focusin', e => {
    const block = e.target.closest('.ask-panel,.contact-section,.direction-card');
    if (block) settle(block);
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) settle(document.documentElement);
  });

  // User-triggered screen changes remain independent from scroll entrances.
  document.querySelectorAll('[data-screen-target]').forEach(button => {
    button.addEventListener('click',() => {
      if (!motion.matches) return;
      const id = button.dataset.screenTarget;
      const shot = document.querySelector('[data-screen="'+id+'"] img');
      const note = document.querySelector('[data-screen-note="'+id+'"]');
      if (shot) play(shot,[{translate:(id==='milo'?'22%':'-22%')+' 0',opacity:.25,scale:'.88'},{translate:'0 0',opacity:1,scale:'1'}],565);
      if (note) mask(note);
    });
  });
})();
