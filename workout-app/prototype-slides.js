const prototypeFrame = document.querySelector('.workout-prototype');
const pauseSlides = document.querySelector('.workout-slide-pause');
pauseSlides.addEventListener('click', () => {
  const paused = prototypeFrame.classList.toggle('is-paused');
  pauseSlides.textContent = paused ? 'PLAY' : 'PAUSE';
  pauseSlides.setAttribute('aria-label', `${paused ? 'Play' : 'Pause'} prototype slideshow`);
});
