// モバイルナビ
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobile-nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileNav.classList.toggle("active");
});

document.querySelectorAll(".nav__item").forEach(item => {
  item.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileNav.classList.remove("active");
  });
});

// ヒーローエリア
const text = "次の一歩へ。";
const target = document.getElementById("typing");

target.textContent = "";

let i = 0;

function type() {
  if (i < text.length) {
    target.textContent += text[i];
    i++;
    setTimeout(type, 120);
  }
}

type();

gsap.to(".wave-group", {
  x: "-50%",
  duration: 8,
  ease: "none",
  repeat: -1
});




// Faq
document.addEventListener('DOMContentLoaded', () => {
  const questions = document.querySelectorAll('.faq-question');

  questions.forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      item.classList.toggle('is-open');
    });
  });
});

// スライド

gsap.registerPlugin();

const track = document.querySelector('.works-slider__track');
const slides = document.querySelectorAll('.works-slider__slide');

// スライド1セット分の横幅
let totalWidth = 0;
slides.forEach(slide => {
  totalWidth += slide.offsetWidth;
});

// 無限ループ
const loop = gsap.to(track, {
  x: -totalWidth / 2,
  duration: 40, // ← 数字を小さくすると速くなる
  ease: "none",
  repeat: -1
});

// ホバーで停止
const viewport = document.querySelector('.works-slider__viewport');

viewport.addEventListener("mouseenter", () => {
  loop.pause();
});

viewport.addEventListener("mouseleave", () => {
  loop.resume();
});

//gsap
// サービス
gsap.registerPlugin(ScrollTrigger);

gsap.to(".service-bg__shadow", {
  opacity: 1,
  duration: 1.5,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".service",
    start: "top 50%",
  }
});


gsap.registerPlugin(ScrollTrigger);

gsap.to(".service-card", {
  opacity: 1,
  y: 0,
  duration: 2,
  ease: "power2.out",
  stagger: 1.2, // ← 順番に出る
  scrollTrigger: {
    trigger: ".service",
    start: "top 50%",
  }
});

// About
gsap.registerPlugin(ScrollTrigger);

gsap.to(".about::before", {
  opacity: 1,
  y: 0,
  duration: 1.2,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".about",
    start: "top 70%",
  }
});

gsap.registerPlugin(ScrollTrigger);

gsap.to(".about-bg--tl, .about-bg--br", {
  opacity: 1,
  y: 0,
  duration: 1.4,
  ease: "power2.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".about",
    start: "top 75%",
  }
});

// =========================
// スムーズスクロール
// =========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);

    if (!target) return;

    const headerHeight = 80; // ヘッダー高さ

    const position =
      target.getBoundingClientRect().top +
      window.pageYOffset -
      headerHeight;

    window.scrollTo({
      top: position,
      behavior: "smooth"
    });

    // ドロワー閉じる
    hamburger.classList.remove('active');
    mobileNav.classList.remove('active');
  });
});

