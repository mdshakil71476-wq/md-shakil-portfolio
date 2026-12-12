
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

/* Matrix Digital Rain Animation */
(() => {
  const canvas = document.getElementById("matrix-bg");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const characters = "01アイウエオカキクケコサシスセソ";
  const fontSize = 15;

  let columns = 0;
  let drops = [];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    columns = Math.ceil(window.innerWidth / fontSize);
    drops = Array.from(
      { length: columns },
      () => Math.random() * -50
    );
  }

  function drawMatrix() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.fillStyle = "rgba(7, 17, 31, 0.08)";
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const char = characters[
        Math.floor(Math.random() * characters.length)
      ];

      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > height && Math.random() > 0.975) {
        drops[i] = 0;
      }

      drops[i] += 0.45;
    }
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(drawMatrix, 50);
  }
})();

/* Typing Animation */
const typingElement = document.querySelector(".typing-text");

if (typingElement) {
  const words = [
    "Aspiring Cybersecurity Professional",
    "Ethical Hacking Learner",
    "Cybersecurity Enthusiast"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const currentWord = words[wordIndex];

    typingElement.textContent = currentWord.substring(0, charIndex);

    if (!deleting) {
      charIndex++;

      if (charIndex > currentWord.length) {
        deleting = true;
        setTimeout(typeEffect, 1400);
        return;
      }
    } else {
      charIndex--;

      if (charIndex < 0) {
        deleting = false;
        charIndex = 0;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
  }

  typeEffect();
}
