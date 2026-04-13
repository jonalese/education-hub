// Back-to-top button
const backToTopButton = document.createElement('button');
backToTopButton.textContent = '↑ Back to Top';
backToTopButton.style.position = 'fixed';
backToTopButton.style.bottom = '20px';
backToTopButton.style.right = '20px';
backToTopButton.style.zIndex = '1000';
backToTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.body.appendChild(backToTopButton);

// Image Carousel (Example)
const carousel = document.querySelector('.carousel');
let currentImage = 0;
const images = [
  'https://via.placeholder.com/800x400?text=Education+Illustration+1',
  'https://via.placeholder.com/800x400?text=Education+Illustration+2',
  'https://via.placeholder.com/800x400?text=Education+Illustration+3'
];

setInterval(() => {
  currentImage = (currentImage + 1) % images.length;
  carousel.innerHTML = `<img src="${images[currentImage]}" alt="Education Illustration">`;
}, 3000);