document.body.classList.add('js-enabled');

// Aliniază mijlocul caruselului cu mijlocul cuvântului "completă" — doar desktop
function alignCarouselToRef() {
  const ref = document.querySelector('.carousel-align-ref');
  const wrapper = document.querySelector('.hero-carousel-wrapper');
  if (!ref || !wrapper) return;
  if (window.innerWidth < 980) { wrapper.style.marginTop = ''; return; }
  wrapper.style.marginTop = '';
  const refRect = ref.getBoundingClientRect();
  const wrapperRect = wrapper.getBoundingClientRect();
  const refMidY = refRect.top + refRect.height / 2;
  const wrapperMidY = wrapperRect.top + wrapperRect.height / 2;
  wrapper.style.marginTop = (refMidY - wrapperMidY) + 'px';
}
alignCarouselToRef();
let resizeTimer;
window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(alignCarouselToRef, 80); });

// Scroll reveal
const scrollElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
scrollElements.forEach((el) => revealObserver.observe(el));

// Lazy load carousel videos — nu se încarcă nimic până caruselul nu intră în viewport
const carouselWrapper = document.querySelector('.hero-carousel-wrapper');
if (carouselWrapper) {
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const videos = carouselWrapper.querySelectorAll('video[data-src]');
        videos.forEach((video) => {
          video.src = video.dataset.src;
          video.removeAttribute('data-src');
          video.play().catch(() => {});
        });
        videoObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  videoObserver.observe(carouselWrapper);
}
