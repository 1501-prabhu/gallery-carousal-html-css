
const slides = document.querySelector('.slides');
const slideItems = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
const visibleSlides = 3;
const totalSlides = slideItems.length;

function updateSlider() {
    const slideWidth = slideItems[0].offsetWidth + 16; // include gap
    slides.style.transform = `translateX(${-currentIndex * slideWidth}px)`;
}

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex === 0) ? totalSlides - visibleSlides : currentIndex - 1;
    updateSlider();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex >= totalSlides - visibleSlides) ? 0 : currentIndex + 1;
    updateSlider();
});

// Auto-slide
setInterval(() => {
    currentIndex = (currentIndex >= totalSlides - visibleSlides) ? 0 : currentIndex + 1;
    updateSlider();
}, 3000);
