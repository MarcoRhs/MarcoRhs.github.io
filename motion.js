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

  // A section can be reached by scrolling, a direct URL or a jump from another chapter.
  // Never leave content invisible while waiting for an observer or a transition.
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const effects = new Map();
  const running = new Set();
  const ease = 'cubic-bezier(.18,.84,.21,1)';
  function play(el, frames, duration = 630, delay = 0) {
    if (!el || !motion.matches) return;
    const animation = el.animate(frames,{duration,delay,easing:ease,fill:'backwards'});
    running.add(animation);
    animation.onfinish = animation.oncancel = () => running.delete(animation);
  }
  function lift(el, delay = 0, x = 0, y = 28) {
    play(el,[{opacity:.08,translate:x+'px '+y+'px'},{opacity:1,translate:'0 0'}],570,delay);
  }
  function mask(el, delay = 0) {
    play(el,[
      {clipPath:'inset(0 0 100% -3%)',translate:'0 30px'},
      {clipPath:'inset(-8% -4% -14% -3%)',translate:'0 0'}
    ],740,delay);
  }
  function sweep(el, delay = 0) {
    play(el,[
      {clipPath:'polygon(0 0, 0 0, -20% 100%, 0 100%)'},
      {clipPath:'polygon(-10% -15%, 135% -15%, 115% 115%, -10% 115%)'}
    ],670,delay);
  }
  function title(block) {
    sweep(block.querySelector('.eyebrow'));
    mask(block.querySelector('h1,h2'),65);
    lift(block.querySelector('p:not(.eyebrow)'),145);
  }
  function stagger(block, selector, step = 65) {
    block.querySelectorAll(selector).forEach((item,i) => lift(item,Math.min(i*step,280),12,19));
  }
  function onEntry(selector, effect) {
    document.querySelectorAll(selector).forEach(node => effects.set(node, effect));
  }

  onEntry('.hero-stage,.section-heading,.ask-intro,.detail-copy',title);
  onEntry('.hero-actions', el => stagger(el,'a',105));
  onEntry('.hero-facts', el => stagger(el,'a',90));
  onEntry('.portfolio-video-preview,.case-nav,.topic-nav,.source-links,.store-links',el => sweep(el));
  onEntry('.scene-adoption .project-art,.detail-art', el => {
    play(el,[{clipPath:'circle(0% at 50% 50%)',scale:'.86'},{clipPath:'circle(75% at 50% 50%)',scale:'1'}],710);
  });
  onEntry('.career-earlier .career-case', el => {
    sweep(el.querySelector('.career-meta'));
    mask(el.querySelector('h4'),100);
    lift(el.querySelector('p'),165);
    lift(el.querySelector('.career-outcome'),220,34,0);
  });
  onEntry('.topic-stage', el => el.classList.add('in-frame'));
  onEntry('.role-fit,.fit-panel,.case-proof,.proof-strip', el => stagger(el,':scope > *',95));
  onEntry('.case-narrative', el => {
    sweep(el.querySelector('.case-topline'));
    mask(el.querySelector('h3'),95);
    lift(el.querySelector('.case-lead'),155);
  });
  onEntry('.case-decisions > div', el => {
    el.classList.add('in-frame');
    sweep(el.querySelector('span'));
    lift(el.querySelector('p'),85,22,0);
  });
  onEntry('.case-cta-row,.work-shortcuts', el => stagger(el,'a'));
  onEntry('.screen-selector,.askbox,.case-ownership,.ownership-panel',el => lift(el));
  onEntry('.ask-panel', el => {
    play(el,[{clipPath:'inset(0 40% 85% round 44px)'},{clipPath:'inset(-10% round 28px)'}],650);
    mask(el.querySelector('h3'),110);
  });
  onEntry('.chips',el => stagger(el,'button',54));
  onEntry('.contact-section',el => {
    play(el,[{clipPath:'circle(3% at 93% 5%)'},{clipPath:'circle(135% at 93% 5%)'}],800);
    title(el);
    stagger(el,'.contact-actions > *',90);
    el.querySelectorAll('.closing-signature path').forEach((path,i) => {
      play(path,[{strokeDashoffset:1},{strokeDashoffset:0}], [680,340,270][i], [390,1030,1340][i]);
    });
  });
  onEntry('.detail-page :is(.credential-card,.decision-card,.arch-stage,.safety-step,.process-flow li),.agent-detail', el => {
    const index = [...el.parentElement.children].indexOf(el);
    lift(el,el.offsetLeft > el.parentElement.offsetLeft ? Math.min(index,4)*78 : 0,0,35);
  });
  onEntry('.legal-copy > section h2',el => mask(el));
  onEntry('.chapter-link',el => lift(el,0,0,12));

  const seen = new WeakSet();
  function enter(el, replay = false) {
    if (!motion.matches || (!replay && seen.has(el)) || !el.getClientRects().length) return;
    seen.add(el);
    effects.get(el)(el);
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const el = entry.target;
      if (entry.isIntersecting) enter(el);
      else if (entry.boundingClientRect.bottom <= 0 || entry.boundingClientRect.top >= innerHeight - 24) {
        seen.delete(el);
        el.classList.remove('in-frame');
      }
    }
  },{rootMargin:'0px 0px -24px'});
  function setup() {
    observer.disconnect();
    for (const animation of running) animation.cancel();
    for (const el of effects.keys()) {
      seen.delete(el);
      el.classList.remove('in-frame');
      if (motion.matches) observer.observe(el);
    }
  }
  setup();
  motion.addEventListener('change',setup);

  document.addEventListener('portfolio:open', e => {
    if (!motion.matches) return;
    const target = e.target;
    for (const el of effects.keys()) {
      if (!target.contains(el)) continue;
      const rect = el.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) enter(el,true);
    }
  });
  document.querySelectorAll('[data-screen-target]').forEach(button => {
    button.addEventListener('click',() => {
      const id = button.dataset.screenTarget;
      const shot = document.querySelector('[data-screen="'+id+'"] img');
      play(shot,[{translate:(id==='milo'?'22%':'-22%')+' 0',opacity:.25,scale:'.88'},{translate:'0 0',opacity:1,scale:'1'}],565);
      mask(document.querySelector('[data-screen-note="'+id+'"]'));
    });
  });
  const thread = document.getElementById('thread');
  if (thread) new MutationObserver(() => {
    lift(thread.querySelector(':scope > :first-child .a:not(:has(.status))'));
  }).observe(thread,{childList:true,subtree:true});
})();
