// Shared by the portfolio, technical pages and legal pages in all three languages.
(() => {
  const root = document.documentElement;
  const de = root.lang === "de";
  const es = root.lang.startsWith("es");
  const motion = matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
  const mobile = matchMedia("(max-width: 960px)");
  const header = document.querySelector(".site-header");
  const brand = header.querySelector(".brand");
  const nav = document.getElementById("nav-links");
  const toggle = document.getElementById("navToggle");
  root.classList.add("js");

  // Keep the main Experience link. Its adjacent disclosure offers direct paths to each story.
  const experience = nav.querySelector('a[href$="#adoption"]');
  const shortcuts = document.createElement("div");
  shortcuts.className = "story-nav";
  shortcuts.innerHTML = `
    <button class="story-toggle" type="button" aria-expanded="false" aria-controls="story-links"
      aria-label="${es ? "Etapas de mi trayectoria" : de ? "Berufsstationen" : "Experience shortcuts"}">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 8 5 5 5-5"/></svg>
    </button>
    <div id="story-links" hidden></div>`;
  const trigger = shortcuts.querySelector("button");
  const menu = shortcuts.querySelector("#story-links");
  const stories = [
    ["ryte", "Ryte", es ? "Renovaciones y ampliaciones" : de ? "Kundenbindung und Ausbau" : "Retention and expansion"],
    ["vienna", "e-bot7", es ? "Implantación de chatbots" : de ? "Einführung von KI-Chatbots" : "Enterprise AI rollouts"],
    ["earlier", es ? "Experiencia anterior" : de ? "Frühere Stationen" : "Earlier roles", es ? "Selección y gestión de proyectos" : de ? "Recruiting und Projektleitung" : "Recruitment and project delivery"]
  ];
  for (const [id, title, caption] of stories) {
    const link = experience.cloneNode(false);
    link.removeAttribute("class");
    link.removeAttribute("aria-current");
    link.setAttribute("href", link.getAttribute("href").replace("#adoption", "#" + id));
    link.innerHTML = `<strong>${title}</strong><span>${caption}</span>`;
    menu.append(link);
  }
  experience.after(shortcuts);

  // Hover previews the shortcuts. Click or keyboard can keep them open.
  let storyTimer, hoverOpen = false;
  function setStories(open, fromHover = false) {
    clearTimeout(storyTimer);
    hoverOpen = open && fromHover;
    trigger.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  }
  for (const area of [experience, shortcuts]) {
    area.addEventListener("pointerenter", event => {
      if (mobile.matches || event.pointerType !== "mouse") return;
      clearTimeout(storyTimer);
      if (menu.hidden) storyTimer = setTimeout(() => setStories(true, true), 180);
    });
    area.addEventListener("pointerleave", () => {
      clearTimeout(storyTimer);
      if (hoverOpen && !shortcuts.contains(document.activeElement)) {
        storyTimer = setTimeout(() => setStories(false), 220);
      }
    });
  }
  window.addEventListener("blur", () => setStories(false));
  trigger.addEventListener("click", () => setStories(menu.hidden || hoverOpen));
  shortcuts.addEventListener("keydown", event => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    setStories(true);
    const links = [...menu.children];
    const current = links.indexOf(document.activeElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = current === -1 ? (step === 1 ? 0 : links.length - 1) : (current + step + links.length) % links.length;
    links[next].focus();
  });
  const labels = es ? ["Abrir menú", "Cerrar menú"] : de ? ["Menü öffnen", "Menü schließen"] : ["Open navigation menu", "Close navigation menu"];
  function setNav(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", labels[Number(open)]);
    nav.classList.toggle("is-open", open);
    if (open) nav.querySelector("a[href]").focus({ preventScroll: true });
  }
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    clearTimeout(storyTimer);
    if (!menu.hidden) {
      setStories(false);
      trigger.focus({ preventScroll: true });
    } else if (nav.classList.contains("is-open")) {
      setNav(false);
      toggle.focus({ preventScroll: true });
    }
  });
  function dismiss(event) {
    const link = event.type === "click" && event.target.closest("a");
    if (link || !shortcuts.contains(event.target)) setStories(false);
    if (nav.classList.contains("is-open") && !toggle.contains(event.target) && (link || !nav.contains(event.target))) setNav(false);
  }
  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  mobile.addEventListener("change", () => { setNav(false); setStories(false); });

  // One reading position for the progress line, return control and current chapter.
  const back = document.createElement("button");
  back.className = "back-top";
  back.type = "button";
  back.title = es ? "Volver arriba" : de ? "Nach oben" : "Back to top";
  back.setAttribute("aria-label", back.title);
  back.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor">
    <circle cx="24" cy="24" r="21" stroke-width="3" pathLength="1" transform="rotate(-90 24 24)"/>
    <path d="M24 33V15m-8 8 8-8 8 8" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3"/></svg>`;
  const ring = back.querySelector("circle");
  const floating = matchMedia("(min-width: 1350px)");
  function placeBack() {
    if (floating.matches) document.body.append(back);
    else brand.after(back);
  }
  placeBack();
  floating.addEventListener("change", placeBack);
  back.addEventListener("click", () => {
    brand.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: motion.matches ? "smooth" : "instant" });
  });

  const line = header.querySelector(".scroll-progress span");
  const chapters = [...document.querySelectorAll('.legal-toc a[href^="#"], .nav-link[href^="#"]')]
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.section);
  const legal = !!document.querySelector(".legal-toc");
  const compactAfter = document.querySelector(".hero-stage") ? 16 : 56;
  let previous, frame;
  function updateReading() {
    frame = 0;
    const y = window.scrollY;
    const length = root.scrollHeight - innerHeight;
    const progress = length > 0 ? Math.max(0, Math.min(1, y / length)) : 0;
    const marker = legal ? 130 : Math.min(180, innerHeight * .28);
    let current;
    for (const { link, section } of chapters) {
      const rect = section.getBoundingClientRect();
      if (legal && progress === 1 && link.hash === location.hash && rect.top >= 68) {
        current = link;
        break;
      }
      if (legal ? progress === 1 || rect.top <= marker : rect.top <= marker && rect.bottom > marker) current = link;
    }
    if (previous !== current) {
      previous?.removeAttribute("aria-current");
      current?.setAttribute("aria-current", "location");
      previous = current;
    }
    header.classList.toggle("is-compact", y > compactAfter);
    const show = y > Math.min(540, innerHeight * .72) || (y > 180 && progress === 1);
    back.classList.toggle("is-visible", show);
    if (motion.matches) {
      if (line) line.style.transform = "scaleX(" + progress + ")";
      if (show) ring.style.strokeDashoffset = String(1 - progress);
    }
  }
  function scheduleReading() {
    if (!frame) frame = requestAnimationFrame(updateReading);
  }
  window.addEventListener("scroll", scheduleReading, { passive: true });
  window.addEventListener("resize", scheduleReading);
  window.addEventListener("hashchange", scheduleReading);
  motion.addEventListener("change", scheduleReading);
  if ("ResizeObserver" in window) new ResizeObserver(scheduleReading).observe(document.body);
  updateReading();

  // Reveal once. Already-visible content, direct links and focused items stay readable.
  if (motion.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -24px" });
    const blocks = document.querySelectorAll(".reveal, .detail-page .section-heading, .detail-page .credential-card, .legal-copy > section");
    for (const block of blocks) {
      if (block.getBoundingClientRect().top < innerHeight || block.matches(":target")) continue;
      block.classList.add("reveal", "reveal-ready");
      observer.observe(block);
    }
    motion.addEventListener("change", () => {
      observer.disconnect();
      blocks.forEach(block => block.classList.add("is-visible"));
    }, { once: true });
  }
})();

// Work against stable hit areas. Only the artwork and button face move.
(() => {
  const fine = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
  const zones = [];
  function track(area, draw, clear) {
    if (!area) return;
    let frame = 0, x, y;
    function move(event) {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(x, y); });
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      clear();
    }
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", reset);
    area.addEventListener("pointercancel", reset);
    zones.push(reset);
  }
  function resetAll() { zones.forEach(reset => reset()); }
  fine.addEventListener("change", resetAll);
  window.addEventListener("blur", resetAll);
  document.addEventListener("keydown", event => { if (event.key === "Tab") resetAll(); });

  function pull(area, face, prefix, dx, dy) {
    if (!face) return;
    track(area, (x, y) => {
      const rect = area.getBoundingClientRect();
      face.style.setProperty(prefix + "-x", ((x - rect.left) / rect.width - .5) * dx + "px");
      face.style.setProperty(prefix + "-y", ((y - rect.top) / rect.height - .5) * dy + "px");
    }, () => {
      face.style.removeProperty(prefix + "-x");
      face.style.removeProperty(prefix + "-y");
    });
  }
  pull(document.querySelector(".work-link"), document.querySelector(".work-link .button"), "--pull", 16, 10);
  const portrait = document.querySelector(".hero-portrait");
  const rings = document.querySelector(".portrait-rings");
  if (portrait && rings) {
    pull(document.querySelector(".hero-stage"), rings, "--rings", 44, 30);
    pull(portrait, portrait.querySelector(".portrait-cutout img"), "--portrait", -12, -8);
    if ("IntersectionObserver" in window) {
      const visibility = new IntersectionObserver(([entry]) => {
        rings.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
      visibility.observe(portrait);
    }
  }

  for (const grid of document.querySelectorAll(".direction-grid, .credentials-grid, .decision-grid, .arch-stage-grid")) {
    const faces = [...grid.querySelectorAll(".project-art, .credential-card, .decision-card, .arch-stage")];
    const project = grid.classList.contains("direction-grid");
    track(grid, (x, y) => {
      const bounds = faces.map(face => {
        const rect = (project ? face.parentElement : face).getBoundingClientRect();
        // Include the caption in the hit area, keeping the light on the artwork.
        const localY = y - rect.top;
        const height = project ? face.offsetHeight : rect.height;
        return { x: x - rect.left, y: localY, w: rect.width, h: height,
          lightY: project && localY <= rect.height ? Math.min(localY, height) : localY,
          cardHeight: rect.height };
      });
      faces.forEach((face, i) => {
        const p = bounds[i];
        const near = p.x > -170 && p.x < p.w + 170 && p.y > -170 && p.y < p.cardHeight + 170;
        face.classList.toggle("is-lit", near);
        if (near) {
          face.style.setProperty("--spot-x", p.x + "px");
          face.style.setProperty("--spot-y", p.lightY + "px");
        }
        if (!project) return;
        const active = p.x >= 0 && p.x <= p.w && p.y >= 0 && p.y <= p.cardHeight;
        face.classList.toggle("is-tilted", active);
        if (active) {
          face.style.setProperty("--tilt-x", (0.5 - p.lightY / p.h) * 8 + "deg");
          face.style.setProperty("--tilt-y", (p.x / p.w - 0.5) * 10 + "deg");
        }
      });
    }, () => faces.forEach(face => face.classList.remove("is-lit", "is-tilted")));
  }
})();
