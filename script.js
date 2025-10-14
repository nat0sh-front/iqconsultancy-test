// -- Slider --
const slides = document.querySelectorAll(".slide");
const caption = document.querySelector(".slide__caption");
const dotsContainer = document.querySelector(".slider__dots");

slides.forEach(() => {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");
let current = 0;

function showSlide(index) {
  slides[current].classList.remove("active");
  dots[current].classList.remove("active");
  slides[index].classList.add("active");
  dots[index].classList.add("active");
  caption.textContent = slides[index].querySelector("img").alt;
  current = index;
}

dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));

showSlide(0);

// -- Popup --
const popup = document.querySelector(".popup");
const overlay = document.querySelector(".popup__overlay");
const openBtns = document.querySelectorAll(".ui_button");
const closeBtn = document.querySelector(".popup__close");

openBtns.forEach((btn) =>
  btn.addEventListener("click", () => popup.classList.add("active"))
);

overlay.addEventListener("click", () => popup.classList.remove("active"));

closeBtn.addEventListener("click", () => popup.classList.remove("active"));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") popup.classList.remove("active");
});
