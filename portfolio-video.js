(() => {
  const links = document.querySelectorAll("[data-intro]");
  const dialog = document.getElementById("portfolio-video-dialog");
  if (!links.length || typeof dialog?.showModal !== "function") return;

  const player = dialog.querySelector("video");
  const closeButton = dialog.querySelector(".portfolio-video-close");
  const fallback = dialog.querySelector(".portfolio-video-fallback");
  const thumbnail = document.querySelector("#portfolio-video-link img");
  let opener;

  function openIntro(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dialog.open) return;

    opener = event.currentTarget;
    fallback.hidden = true;
    player.poster = thumbnail.currentSrc || thumbnail.src;
    player.querySelectorAll("track[data-src]:not([src])").forEach((track) => {
      track.src = track.dataset.src;
    });
    if (subtitles) player.addEventListener("playing", showSubtitles, { once: true });
    player.src = opener.href;
    dialog.showModal();
    player.play().catch(() => {
      // Visitors can still use the native play control if playback is blocked.
    });
  }

  links.forEach((link) => {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", openIntro);
  });

  // Safari can override the default subtitle during loading. Apply once per open.
  const subtitles = player.querySelector("track[default]");
  function showSubtitles() {
    subtitles.track.mode = "showing";
  }
  closeButton.addEventListener("click", () => dialog.close());

  player.addEventListener("error", () => {
    if (dialog.open) fallback.hidden = false;
  });

  dialog.addEventListener("close", () => {
    player.removeEventListener("playing", showSubtitles);
    player.pause();
    player.removeAttribute("src");
    player.load();
    opener?.focus({ preventScroll: true });
  });
})();
