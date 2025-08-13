const slider = document.querySelector(".slider");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsWrap = document.querySelector(".dots");

const cards = [...document.querySelectorAll(".card")];

// === layout constants ===
const gap = 16; // same as CSS gap
let cardWidth;  // will be measured after DOM paints

// build pagination dots
cards.forEach((_c, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", `Go to slide ${i + 1}`);
  if (i === 0) b.classList.add("active");
  b.addEventListener("click", () => goTo(i));
  dotsWrap.appendChild(b);
});
const dots = [...dotsWrap.children];

let index = 0;
let offset = 0;

function measure() {
  // width of one card including gap
  cardWidth = cards[0].getBoundingClientRect().width + gap;
}
measure();
window.addEventListener("resize", () => {
  const prevCardWidth = cardWidth;
  measure();
  // keep current index centered after resize
  offset = index * cardWidth;
  slider.style.transform = `translateX(-${offset}px)`;
});

function goTo(i) {
  index = i;
  offset = index * cardWidth;
  slider.style.transform = `translateX(-${offset}px)`;
  dots.forEach((d, di) => d.classList.toggle("active", di === index));
}

function next() {
  index = (index + 1) % cards.length;
  goTo(index);
}
function prev() {
  index = (index - 1 + cards.length) % cards.length;
  goTo(index);
}

nextBtn?.addEventListener("click", next);
prevBtn?.addEventListener("click", prev);

// optional auto-play (stop on hover/focus)
let timer = setInterval(next, 3000);
const stop = () => clearInterval(timer);
const start = () => (timer = setInterval(next, 3000));

slider.addEventListener("mouseenter", stop);
slider.addEventListener("mouseleave", start);
slider.addEventListener("focusin", stop);
slider.addEventListener("focusout", start);

// basic swipe (mobile)
let startX = null;
slider.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));
slider.addEventListener("touchend", (e) => {
  if (startX === null) return;
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 40) diff < 0 ? next() : prev();
  startX = null;
});