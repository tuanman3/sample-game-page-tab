"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // GAME CONFIG
  window.GAME_CONFIG = [
    {
      id: 0,
      title: "PUBG",
      desc: "PUBG với 100 người chơi sinh tồn trên đảo hoang Erangel.",
      links: ["Hình Ảnh", "Tải Game"],
      trailer: " https://www.youtube.com/embed/URBy9t6e8rY?si=aNE2xyGsaniRND35",
      thumb: "images/game-1.jpg",
      main: "images/game-1.jpg",
      req: {
        title: "PUBG Mobile PC Requirements",
        list: [
          "OS: Windows 10 64-bit",
          "CPU: Intel i5-4440",
          "RAM: 8 GB",
          "GPU: GTX 960 2GB",
          "Storage: 30 GB",
        ],
      },
    },
    {
      id: 1,
      title: "Free Fire",
      desc: "Free Fire với 50 người, 10 phút một trận, cực nhanh cực chất!",
      links: ["Hình Ảnh", "Tải Game"],
      trailer: "https://www.youtube.com/embed/oq2Rz2I11l0?si=ckMueB7pK3aZrOQQ",
      thumb: "images/game-2.jpg",
      main: "images/game-2.jpg",
      req: {
        title: "Free Fire PC Requirements",
        list: [
          "OS: Windows 7+",
          "CPU: Intel i3",
          "RAM: 4 GB",
          "GPU: Intel HD 4000",
          "Storage: 4 GB",
        ],
      },
    },
    {
      id: 2,
      title: "Call of Duty ",
      desc: "FPS đỉnh cao với Multiplayer + Battle Royale mode.",
      links: ["Hình Ảnh", "Tải Game"],
      trailer: "https://www.youtube.com/embed/0E44DClsX5Q?si=fbFi3PbA0hjFKi0p",
      thumb: "images/game-3.jpg",
      main: "images/game-3.jpg",
      req: {
        title: "COD Mobile PC Requirements",
        list: [
          "OS: Windows 10",
          "CPU: Intel i5",
          "RAM: 8 GB",
          "GPU: GTX 1050",
          "Storage: 20 GB",
        ],
      },
    },
    {
      id: 3,
      title: "League Of Lengends",
      desc: "Liên minh huyền thoại với skills độc đáo từng nhân vật.",
      links: ["Hình Ảnh", "Tải Game"],
      trailer: "https://www.youtube.com/embed/vzHrjOMfHPY?si=tt1FshsTeP7qkv5I",
      thumb: "images/game-4.jpg",
      main: "images/game-4.jpg",
      req: {
        title: "League Of Lengends",
        list: [
          "OS: Windows 10",
          "CPU: Ryzen 5 3600",
          "RAM: 16 GB",
          "GPU: RTX 2060",
          "Storage: 50 GB",
        ],
      },
    },
  ];

  window.currentGame = 0;
  window.slideTimer = null;

  function initImages() {
    window.GAME_CONFIG.forEach((game, index) => {
      document.querySelectorAll(".banner__slide")[index].src = game.main;
      document.querySelectorAll(".banner__thumb-btn img")[index].src =
        game.thumb;
    });
  }

  initImages();

  // RENDER from config
  function renderGame(index) {
    const game = window.GAME_CONFIG[index];

    // Images
    document.querySelectorAll(".banner__slide")[index].src = game.main;
    document.querySelectorAll(".banner__thumb-btn img")[index].src = game.thumb;

    // Card info
    document.getElementById("card-title").textContent = game.title;
    document.getElementById("card-desc").textContent = game.desc;
    document.getElementById("req-title").textContent = game.req.title;
    document.getElementById("req-list").innerHTML = game.req.list
      .map((li) => `<li>${li}</li>`)
      .join("");

    document.getElementById("card-links").innerHTML = game.links
      .map((link, i) => `<a href="#" class="card__link">${link}</a>`)
      .join("");
  }

  // CHANGE GAME
  window.changeGame = function (index) {
    clearInterval(window.slideTimer);

    // Remove active
    document
      .querySelectorAll(".banner__slide")
      [window.currentGame]?.classList.remove("active");
    document
      .querySelectorAll(".banner__thumb-btn")
      [window.currentGame]?.classList.remove("active");

    // Add active
    window.currentGame = index;
    document.querySelectorAll(".banner__slide")[index].classList.add("active");
    document
      .querySelectorAll(".banner__thumb-btn")
      [index].classList.add("active");

    renderGame(index);

    // Auto rotate
    window.slideTimer = setInterval(() => {
      const next = (window.currentGame + 1) % 4;
      window.changeGame(next);
    }, 5000);
  };

  // TRAILER
  window.openTrailer = function () {
    const game = window.GAME_CONFIG[window.currentGame];
    const iframe = document.getElementById("trailer-iframe");
    const modal = document.getElementById("trailer-modal");

    iframe.src = `${game.trailer}?autoplay=1&mute=0&controls=1&rel=0`;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("btn-modal-close").focus();
  };

  window.closeTrailer = function () {
    const iframe = document.getElementById("trailer-iframe");
    const modal = document.getElementById("trailer-modal");
    iframe.src = "about:blank";
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  // Header scroll
  window.addEventListener(
    "scroll",
    () => {
      document
        .getElementById("site-header")
        .classList.toggle("scrolled", window.scrollY > 10);
    },
    { passive: true },
  );

  // Modal backdrop
  document.getElementById("trailer-modal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) window.closeTrailer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") window.closeTrailer();
  });

  // INIT
  window.changeGame(0);
});
