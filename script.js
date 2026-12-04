const progressBar = document.querySelector(".scroll-progress");

function updateScrollProgress() {
  if (!progressBar) return;

  const scrollable =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;

  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
