const hero = document.querySelector(".hero");

if (hero) {
  let mouseX = window.innerWidth * 0.75;
  let mouseY = window.innerHeight * 0.35;

  let currentX = mouseX;
  let currentY = mouseY;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();

    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  function animateGlow() {
    currentX += (mouseX - currentX) * 0.18;
    currentY += (mouseY - currentY) * 0.18;

    hero.style.setProperty("--mouse-x", `${currentX}px`);
    hero.style.setProperty("--mouse-y", `${currentY}px`);

    requestAnimationFrame(animateGlow);
  }
  const animateElements = document.querySelectorAll("[data-animate]");

  requestAnimationFrame(() => {
    animateElements.forEach((element) => {
      element.classList.add("animate--visible");
    });
  });

  animateGlow();
}
