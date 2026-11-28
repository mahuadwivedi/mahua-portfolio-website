const slides = Array.from(document.querySelectorAll(".valuation-slide"));
const previousButton = document.getElementById("carousel-prev");
const nextButton = document.getElementById("carousel-next");
const position = document.getElementById("carousel-position");

let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });
  position.textContent = `${currentSlide + 1} / ${slides.length}`;
}

previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
