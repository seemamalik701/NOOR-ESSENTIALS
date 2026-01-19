/* =========================
   HERO SLIDER (AUTO + DOTS)
========================= */

const slidesContainer = document.querySelector(".slides");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
const totalSlides = slides.length;
const slideInterval = 4500;

function updateSlider(index) {
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach(dot => dot.classList.remove("active"));
  if (dots[index]) dots[index].classList.add("active");
}

setInterval(() => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateSlider(currentIndex);
}, slideInterval);


/* =========================
   DOT CLICK NAVIGATION
========================= */

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentIndex = index;
    updateSlider(currentIndex);
  });
});


/* =========================
   HEADER SCROLL EFFECT
   (Real website feel)
========================= */

const header = document.querySelector(".main-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
  } else {
    header.style.boxShadow = "none";
  }
});


/* =========================
   FADE-IN ON SCROLL
   (Luxury effect)
========================= */

const revealElements = document.querySelectorAll(
  "section, .category, .product-grid img"
);

const revealOnScroll = () => {
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 80) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
};

revealElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


/* =========================
   IMAGE HOVER MICRO EFFECT
========================= */

const productImages = document.querySelectorAll(".product-grid img");

productImages.forEach(img => {
  img.addEventListener("mouseenter", () => {
    img.style.transform = "scale(1.06)";
  });

  img.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
  });
});


/* =========================
   MOBILE MENU (SMOOTH)
========================= */

const menuIcon = document.querySelector(".menu-icon");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuIcon && mobileMenu) {
  menuIcon.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });
}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

