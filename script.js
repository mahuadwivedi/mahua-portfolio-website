/* ---------- Research carousel ---------- */
const slides = Array.from(document.querySelectorAll(".valuation-slide"));
const previousButton = document.getElementById("carousel-prev");
const nextButton = document.getElementById("carousel-next");
const position = document.getElementById("carousel-position");
const carousel = document.querySelector(".carousel");

let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => {
    const active = i === currentSlide;
    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));
    slide.querySelectorAll("a").forEach((a) => (a.tabIndex = active ? 0 : -1));
  });
  position.textContent = `${currentSlide + 1} / ${slides.length}`;
}

/* Google Sheet links: paste each URL into the slide's href in index.html.
   Slides still holding the placeholder show a muted "link coming soon" state. */
slides.forEach((slide) => {
  const link = slide.querySelector(".sheet-link");
  if (link && !link.getAttribute("href").startsWith("http")) {
    link.classList.add("is-pending");
    link.removeAttribute("href");
    link.removeAttribute("target");
    link.setAttribute("aria-disabled", "true");
    link.textContent = "Google Sheets link coming soon";
  }
});

previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
carousel.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showSlide(currentSlide - 1);
  if (e.key === "ArrowRight") showSlide(currentSlide + 1);
});

showSlide(0);
