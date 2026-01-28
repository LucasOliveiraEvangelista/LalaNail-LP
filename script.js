const elements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));

// MENU MOBILE
const toggle = document.getElementById("menuToggle");
const menu = document.querySelector(".menu");

toggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// SCROLL EFFECT NAVBAR
window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  header.classList.toggle("scrolled", window.scrollY > 20);
});

