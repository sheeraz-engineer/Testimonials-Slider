const slider = document.querySelector('.slider-container');
const cards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');

let index = 0;
let autoSlideInterval;
let startX = 0;
let endX = 0;


cards.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});
updateDots();


function goToSlide(i) {
  index = i;
  slider.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
}


function updateDots() {
  document.querySelectorAll('.dots span').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}


function nextSlide() {
  index = (index + 1) % cards.length;
  goToSlide(index);
}


function prevSlide() {
  index = (index - 1 + cards.length) % cards.length;
  goToSlide(index);
}


function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);


slider.addEventListener('mouseenter', stopAutoSlide);
slider.addEventListener('mouseleave', startAutoSlide);


slider.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  stopAutoSlide();
});

slider.addEventListener('touchmove', (e) => {
  endX = e.touches[0].clientX;
});

slider.addEventListener('touchend', () => {
  let swipeDistance = startX - endX;
  if (swipeDistance > 50) {
    
    nextSlide();
  } else if (swipeDistance < -50) {
    
    prevSlide();
  }
  startAutoSlide();
});

startAutoSlide();
