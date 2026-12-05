const slider = document.querySelector(".slider");
const slides = Array.from(document.querySelectorAll(".slide"));
const dotsContainer = document.querySelector(".slider-dots");
let currentSlide = 0;
let timer;

slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(dot);
});

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("active", slideIndex === currentSlide);
    });
    Array.from(dotsContainer.children).forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === currentSlide);
    });
}

function restartTimer() {
    window.clearInterval(timer);
    timer = window.setInterval(() => showSlide(currentSlide + 1), 5000);
}

document.querySelector(".previous").addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartTimer();
});

document.querySelector(".next").addEventListener("click", () => {
    showSlide(currentSlide + 1);
    restartTimer();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

showSlide(0);
restartTimer();
