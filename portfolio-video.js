(() => {
  const link = document.getElementById("portfolio-video-link");
  const dialog = document.getElementById("portfolio-video-dialog");
  if (!link || typeof dialog?.showModal !== "function") return;

  const player = dialog.querySelector("video");
  const closeButton = dialog.querySelector(".portfolio-video-close");
  const fallback = dialog.querySelector(".portfolio-video-fallback");
  const thumbnail = link.querySelector("img");
  link.setAttribute("aria-haspopup", "dialog");

  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (dialog.open) return;

    fallback.hidden = true;
    player.poster = thumbnail.currentSrc || thumbnail.src;
    player.querySelectorAll("track[data-src]:not([src])").forEach((track) => {
      track.src = track.dataset.src;
    });
    player.src = link.href;
    dialog.showModal();
    player.play().catch(() => {
      // Visitors can still use the native play control if playback is blocked.
    });
  });

  closeButton.addEventListener("click", () => dialog.close());

  player.addEventListener("error", () => {
    if (dialog.open) fallback.hidden = false;
  });

  dialog.addEventListener("close", () => {
    player.pause();
    player.removeAttribute("src");
    player.load();
    link.focus({ preventScroll: true });
  });
})();
