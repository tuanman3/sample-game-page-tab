"use strict";

/* HEADER: sticky shadow on scroll */
(function initHeader() {
  const header = document.getElementById("site-header");
  const onScroll = () =>
    header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
})();

/* BANNER: auto-rotate, thumbnail click */
(function initBanner() {
  const INTERVAL_MS = 5000;
  const TOTAL = 7;

  const slides = document.querySelectorAll(".banner__slide");
  const thumbs = document.querySelectorAll(".banner__thumb");
  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current].classList.remove("active");
    thumbs[current].classList.remove("active");
    thumbs[current].setAttribute("aria-selected", "false");

    current = (index + TOTAL) % TOTAL;

    slides[current].classList.add("active");
    thumbs[current].classList.add("active");
    thumbs[current].setAttribute("aria-selected", "true");
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), INTERVAL_MS);
  }

  /* Thumbnail click — reset timer so next auto-advance is 5s later */
  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const idx = parseInt(thumb.dataset.index, 10);
      goTo(idx);
      startTimer();
    });

    /* keyboard accessibility */
    thumb.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        thumb.click();
      }
    });
  });

  startTimer();
})();

/* TRAILER MODAL */
(function initTrailer() {
  const TRAILER_URL = "https://www.youtube.com/embed/uvlCqbPtBJ4?autoplay=1";

  const modal = document.getElementById("trailer-modal");
  const iframe = document.getElementById("trailer-iframe");
  const btnOpen = document.getElementById("btn-trailer");
  const btnClose = document.getElementById("btn-modal-close");

  function openModal() {
    iframe.src = TRAILER_URL;
    modal.classList.add("open");
    btnOpen.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    btnClose.focus();
  }

  function closeModal() {
    iframe.src = ""; /* stops video */
    modal.classList.remove("open");
    btnOpen.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    btnOpen.focus();
  }

  btnOpen.addEventListener("click", openModal);
  btnClose.addEventListener("click", closeModal);

  /* Click on backdrop (outside modal__inner) */
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  /* Esc */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
})();
