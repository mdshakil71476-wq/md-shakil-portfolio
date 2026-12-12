
document.addEventListener("DOMContentLoaded", () => {

  // Animate all sections
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });

  // Animate headings and paragraphs
  const textElements = document.querySelectorAll(
    ".section h2, .section h3, .section p, .section li, .item"
  );

  textElements.forEach((element, index) => {
    element.classList.add("text-reveal");
    element.style.transitionDelay = `${(index % 5) * 0.15}s`;
  });

  const textObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("text-show");
        textObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  textElements.forEach((element) => {
    textObserver.observe(element);
  });

});
