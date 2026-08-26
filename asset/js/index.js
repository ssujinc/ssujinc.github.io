/* =========================
   GLOBAL MOUSE GLOW
========================= */

const canHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;

if (canHover) {
  let mouseX = window.innerWidth * 0.75;
  let mouseY = window.innerHeight * 0.35;

  let currentX = mouseX;
  let currentY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateMouseGlow() {
    currentX += (mouseX - currentX) * 0.18;
    currentY += (mouseY - currentY) * 0.18;

    document.body.style.setProperty("--mouse-x", `${currentX}px`);

    document.body.style.setProperty("--mouse-y", `${currentY}px`);

    requestAnimationFrame(animateMouseGlow);
  }

  animateMouseGlow();
}

/* =========================
   ENTRANCE ANIMATION
========================= */

const animateElements = document.querySelectorAll("[data-animate]");

requestAnimationFrame(() => {
  animateElements.forEach((element) => {
    element.classList.add("animate--visible");
  });
});

/* =========================
   SMOOTH SCROLL
========================= */

const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    e.preventDefault();

    const startY = window.scrollY;
    const targetY = target.getBoundingClientRect().top + window.scrollY;

    const distance = targetY - startY;
    const duration = 900;
    const startTime = performance.now();

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const scroll = (currentTime) => {
      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);

      window.scrollTo(0, startY + distance * easeOutCubic(progress));

      if (progress < 1) {
        requestAnimationFrame(scroll);
      }
    };

    requestAnimationFrame(scroll);
  });
});
