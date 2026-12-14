// Reading modes share one visible main landmark and one generated profile source.
function initProfileView({ document, window, history, navigator }) {
  const toggle = document.getElementById('agentViewToggle');
  const human = document.getElementById('human-profile');
  const agent = document.getElementById('agent-profile');
  const copy = document.getElementById('copyAgentProfile');
  const status = document.getElementById('agentCopyStatus');
  if (!toggle || !human || !agent) return;
  const switchWrap = document.getElementById('view-switch');
  const desktopSlot = document.getElementById('desktop-view-switch');
  const mobileSlot = document.getElementById('mobile-view-switch');
  const mobileLayout = window.matchMedia('(max-width: 760px)');
  const title = document.title;
  const isGerman = document.documentElement?.lang === 'de';
  const isSpanish = document.documentElement?.lang?.startsWith('es');
  const copyText = isSpanish ? {
    open: 'Abre el perfil completo para copiar el texto.',
    success: 'Perfil copiado con los enlaces a las fuentes y el alcance de las pruebas.',
    failure: 'Este navegador no permite copiar el perfil. Abre el perfil completo y copia el texto desde allí.'
  } : isGerman ? {
    open: 'Öffne das Vollprofil unten, um den Text zu kopieren.',
    success: 'Das englische Vollprofil mit Nachweisen und deren Grenzen ist kopiert.',
    failure: 'Das Kopieren klappt in diesem Browser nicht. Öffne das Vollprofil unten und kopiere den Text von dort.'
  } : {
    open: 'Open the full AI profile below to copy it.',
    success: 'Full profile copied, including evidence links and scope.',
    failure: 'Copy is unavailable in this browser. Open the full AI profile below and copy its text.'
  };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function placeSwitch(restoreFocus = document.activeElement === toggle) {
    const slot = mobileLayout.matches && !human.hidden ? mobileSlot : desktopSlot;
    if (!switchWrap || !slot || switchWrap.parentElement === slot) return;
    slot.append(switchWrap);
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  function setMode(mode, updateUrl = true) {
    const isAgent = mode === 'agent';
    const restoreFocus = document.activeElement === toggle;
    human.hidden = isAgent;
    agent.hidden = !isAgent;
    document.body.classList.toggle('agent-mode', isAgent);
    toggle.setAttribute('aria-checked', String(isAgent));
    const switchLabel = isSpanish
      ? (isAgent ? 'Volver al portfolio' : 'Ver el perfil para IA')
      : isGerman
      ? (isAgent ? 'Zur Portfolioansicht wechseln' : 'Zur Ansicht für KI-Agenten wechseln')
      : (isAgent ? 'Switch to the people view' : 'Switch to the AI agent view');
    toggle.setAttribute('aria-label', switchLabel);
    for (const link of document.querySelectorAll?.('a[data-lang]') ?? []) {
      const path = link.getAttribute('href').split('?')[0];
      link.setAttribute('href', isAgent ? path + '?view=agent#agent-profile' : path);
    }
    placeSwitch(restoreFocus);
    document.title = isAgent ? (isSpanish ? 'Marco Rohns | Perfil para IA' : isGerman ? 'Marco Rohns – Profil für KI-Agenten' : 'Marco Rohns — AI Agent Profile') : title;
    if (updateUrl) {
      const url = new URL(window.location.href);
      if (isAgent) {
        url.searchParams.set('view', 'agent');
        // A human-section fragment must not point into the hidden view.
        url.hash = 'agent-profile';
      } else {
        url.searchParams.delete('view');
        if (url.hash === '#agent-profile') url.hash = 'main';
      }
      history.replaceState({}, '', url);
    }
  }

  function syncFromUrl() {
    const url = new URL(window.location.href);
    const target = document.getElementById(decodeHash(url.hash));
    const humanTarget = target && human.contains(target);
    const mode = humanTarget ? 'human' : (url.searchParams.get('view') === 'agent' || target === agent ? 'agent' : 'human');
    setMode(mode, Boolean(humanTarget && url.searchParams.get('view') === 'agent'));
  }

  toggle.addEventListener('click', () => {
    const mode = toggle.getAttribute('aria-checked') === 'true' ? 'human' : 'agent';
    setMode(mode);
    const behavior = reducedMotion ? 'auto' : 'smooth';
    if (mode === 'human' && mobileLayout.matches && mobileSlot) {
      mobileSlot.scrollIntoView({ behavior, block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  });
  // Capture before the browser follows a fragment into a hidden panel.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link || event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.getAttribute('href'), window.location.href);
    const current = new URL(window.location.href);
    if (url.origin !== current.origin || url.pathname !== current.pathname) return;
    const target = document.getElementById(decodeHash(url.hash));
    if (target && human.contains(target)) setMode('human');
    if (target === agent) setMode('agent');
  }, true);
  window.addEventListener('popstate', syncFromUrl);
  window.addEventListener('hashchange', syncFromUrl);
  mobileLayout.addEventListener('change', () => placeSwitch());
  syncFromUrl();

  copy?.addEventListener('click', async () => {
    const text = window.MARCO_PROFILE_TEXT;
    if (!text || !status) {
      if (status) status.textContent = copyText.open;
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = copyText.success;
    } catch {
      // Keep an honest failure state if clipboard access is blocked.
      status.textContent = copyText.failure;
    }
  });
  return { setMode };
}

function decodeHash(hash) {
  try { return decodeURIComponent(hash.slice(1)); } catch { return ''; }
}

// Also expose the initializer to Node for deterministic interaction checks.
if (typeof module !== 'undefined' && module.exports) module.exports = { initProfileView };
