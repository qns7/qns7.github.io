const progressTrack = document.createElement('div');
progressTrack.className = 'section-progress';
progressTrack.setAttribute('aria-hidden', 'true');
const progressBar = document.createElement('i');
progressTrack.append(progressBar);
document.body.append(progressTrack);

function updateProgress() {
  const page = document.scrollingElement;
  const scrollableHeight = page.scrollHeight - page.clientHeight;
  progressTrack.hidden = scrollableHeight <= 0;
  if (progressTrack.hidden) return;
  const progress = page.scrollTop / scrollableHeight;
  progressBar.style.height = `${Math.min(Math.max(progress, 0), 1) * 100}%`;
}

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
window.addEventListener('load', updateProgress);
new ResizeObserver(updateProgress).observe(document.body);
updateProgress();
