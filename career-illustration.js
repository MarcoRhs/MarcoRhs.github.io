(() => {
  const illustration = document.querySelector(".career-illustration");
  if (!illustration || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const visibleFraction = 0.3;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < visibleFraction) return;
    illustration.classList.add("is-popping-in");
    observer.disconnect();
  }, { threshold: visibleFraction });
  observer.observe(illustration);
})();
