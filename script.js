
// Scroll reveal animation
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

sections.forEach((section) => {
  section.classList.add("reveal");
  observer.observe(section);
});

// Footer year
const footer = document.querySelector("footer p");

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} MD SHAKIL. All rights reserved.`;
}

// Smooth navigation
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links").classList.remove("active");
  });
});
.reveal {
  opacity: 0;
  transform: translateY(35px);
  transition: opacity .8s ease, transform .8s ease;
}

.reveal.show {
  opacity: 1;
  transform: translateY(0);
}
