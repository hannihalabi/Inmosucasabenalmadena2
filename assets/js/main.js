const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Simple testimonial rotator to keep the page lively.
const testimonials = Array.from(document.querySelectorAll('.testimonial-card'));
let activeIndex = 0;

function rotateTestimonials() {
  if (!testimonials.length) return;
  testimonials[activeIndex].classList.remove('active');
  activeIndex = (activeIndex + 1) % testimonials.length;
  testimonials[activeIndex].classList.add('active');
}

if (testimonials.length > 1) {
  setInterval(rotateTestimonials, 4800);
}

// Basic form handler placeholder.
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Gracias por tu interés. Te contactaremos en breve.');
    form.reset();
  });
}

// Rotate hero background videos so all provided files are displayed.
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
  const videoList = (heroVideo.dataset.videos || '')
    .split(',')
    .map((v) => v.trim())
    .filter(Boolean);

  if (videoList.length) {
    let currentVideo = 0;
    let errorCount = 0;

    const playVideo = () => {
      heroVideo.src = videoList[currentVideo];
      heroVideo.load();
      const playPromise = heroVideo.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    heroVideo.addEventListener('ended', () => {
      currentVideo = (currentVideo + 1) % videoList.length;
      playVideo();
    });

    heroVideo.addEventListener('error', () => {
      errorCount += 1;
      if (errorCount >= videoList.length) return;
      currentVideo = (currentVideo + 1) % videoList.length;
      playVideo();
    });

    playVideo();
  }
}

// Animate statistics in the trust block.
const statNumbers = Array.from(document.querySelectorAll('.stat-number'));
if (statNumbers.length) {
  const animateValue = (el) => {
    const target = parseFloat(el.dataset.target);
    if (Number.isNaN(target)) return;
    const suffix = el.dataset.suffix || '';
    const decimals = (el.dataset.target.split('.')[1] || '').length;
    const duration = 2200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const value = target * progress;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateValue(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.55, rootMargin: '0px 0px -15% 0px' });

    statNumbers.forEach((el) => observer.observe(el));
  } else {
    statNumbers.forEach(animateValue);
  }
}
