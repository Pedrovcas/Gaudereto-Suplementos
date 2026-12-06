let currentSlide = 0;
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-slide');
const dotsContainer = document.querySelector('.carousel-dots');

slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function updateCarousel() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function moveSlide(direction) {
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  updateCarousel();
}

function goToSlide(index) {
  currentSlide = index;
  updateCarousel();
}

// troca automática a cada 5 segundos
setInterval(() => moveSlide(1), 5000);
// ===== SETAS DA VITRINE DE PRODUTOS =====
(function () {
  const grid = document.querySelector('.produtos-grid');
  const prev = document.querySelector('.prod-seta-esq');
  const next = document.querySelector('.prod-seta-dir');
  if (!grid || !prev || !next) return;

  function passo() {
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
    return grid.clientWidth + gap;
  }

  function atualizar() {
    prev.disabled = grid.scrollLeft <= 1;
    next.disabled = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 1;
  }

  prev.addEventListener('click', function () {
    grid.scrollBy({ left: -passo(), behavior: 'smooth' });
  });
  next.addEventListener('click', function () {
    grid.scrollBy({ left: passo(), behavior: 'smooth' });
  });

  grid.addEventListener('scroll', atualizar);
  window.addEventListener('resize', atualizar);
  atualizar();
})();
