import "./locale.js";

const presentation = document.querySelector("[data-presentation]");
const header = document.querySelector(".site-header");
const slides = [...presentation.querySelectorAll(".slide")];
const status = presentation.querySelector("[data-deck-status]");
const desktop = window.matchMedia("(min-width: 900px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const scrollTolerance = 2;
let current = 0;
let requested = null;
let frame = null;

function slideStarts() {
  const scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
  const offset = header.offsetHeight + parseFloat(getComputedStyle(presentation).paddingTop);
  return slides.map((slide) => {
    const top = window.scrollY + slide.getBoundingClientRect().top - offset;
    return Math.max(0, Math.min(top, scrollLimit));
  });
}

function adjacentSlide(starts, direction) {
  if (requested !== null) {
    return requested + direction;
  }

  return direction > 0
    ? starts.findIndex((top) => top > window.scrollY + scrollTolerance)
    : starts.findLastIndex((top) => top < window.scrollY - scrollTolerance);
}

function updateStatus() {
  const heading = slides[current].querySelector("h1, h2");
  status.textContent = `${current + 1} / ${slides.length} ${heading.textContent.trim()}`;
}

function updateCurrentSlide() {
  const starts = slideStarts();
  const currentSlide = Math.max(0, starts.findLastIndex((top) => top <= window.scrollY + scrollTolerance));
  if (currentSlide !== current) {
    current = currentSlide;
    updateStatus();
  }
}

function animateToSlide(index) {
  const start = window.scrollY;
  const destination = slideStarts()[index];
  const distance = destination - start;
  const duration = Math.min(1200, Math.max(240, 930 * Math.sqrt(Math.abs(distance) / 800)));

  function finish() {
    frame = null;
    if (requested !== null && requested !== index) {
      animateToSlide(index + Math.sign(requested - index));
    } else {
      requested = null;
      updateCurrentSlide();
    }
  }

  if (reducedMotion.matches || Math.abs(distance) <= scrollTolerance) {
    window.scrollTo({ top: destination, behavior: "instant" });
    finish();
    return;
  }

  const startTime = performance.now();
  function step(now) {
    const progress = Math.max(0, Math.min(1, (now - startTime) / duration));
    // Smootherstep keeps both velocity and acceleration at zero at each end.
    const eased = progress ** 3 * (10 + progress * (-15 + 6 * progress));
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });

    if (progress < 1) {
      frame = requestAnimationFrame(step);
    } else {
      finish();
    }
  }

  frame = requestAnimationFrame(step);
}

function goToSlide(index, focusSlide) {
  if (index < 0 || index >= slides.length) {
    return false;
  }

  requested = index;
  if (focusSlide) {
    slides[index].focus({ preventScroll: true });
  }
  if (frame === null) {
    animateToSlide(index);
  }
  return true;
}

function showLinkedSlide() {
  const hash = window.location.hash;
  if (hash === "#history" || hash === "#history-title") {
    const destination = new URL("resources.html", window.location.href);
    destination.search = window.location.search;
    destination.hash = "history";
    window.location.replace(destination);
    return;
  }

  if (hash === "#resources") {
    document.getElementById("education").scrollIntoView();
  } else if (hash === "#shop") {
    document.getElementById("kits").scrollIntoView();
  } else if (hash === "#about") {
    document.getElementById("intro").scrollIntoView();
  }
}

function clearRequest() {
  if (frame !== null) {
    cancelAnimationFrame(frame);
    frame = null;
  }
  requested = null;
  updateCurrentSlide();
}

function updateHeaderHeight() {
  presentation.style.setProperty("--deck-header", `${header.offsetHeight}px`);
  clearRequest();
}

presentation.setAttribute("data-ready", "");
updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(header);
updateStatus();
showLinkedSlide();
updateCurrentSlide();

presentation.addEventListener("click", (event) => {
  const button = event.target.closest(".deck-arrow[aria-controls]");
  if (button) {
    goToSlide(slides.findIndex((slide) => slide.id === button.getAttribute("aria-controls")), true);
  }
});
window.addEventListener("scroll", updateCurrentSlide, { passive: true });
window.addEventListener("wheel", clearRequest, { passive: true });
window.addEventListener("touchstart", clearRequest, { passive: true });
window.addEventListener("resize", clearRequest);
document.addEventListener("pointerdown", (event) => {
  if (frame !== null && !event.target.closest(".deck-arrow")) {
    clearRequest();
  }
});
window.addEventListener("hashchange", () => {
  clearRequest();
  showLinkedSlide();
});
document.addEventListener("site-language-change", () => {
  updateStatus();
  updateCurrentSlide();
});

const slideDirections = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
document.addEventListener("keydown", (event) => {
  if (frame !== null && ["Escape", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
    clearRequest();
  }
  const direction = slideDirections[event.key];
  if (!desktop.matches || !direction || event.defaultPrevented || event.altKey || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.target.closest("input, select, textarea, [contenteditable]")) {
    return;
  }

  const index = adjacentSlide(slideStarts(), direction);
  const focusSlide = slides.some((slide) => slide.contains(document.activeElement));
  if (event.repeat || goToSlide(index, focusSlide)) {
    event.preventDefault();
  }
});
