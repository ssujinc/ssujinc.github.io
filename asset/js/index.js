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

  const animateMouseGlow = () => {
    currentX += (mouseX - currentX) * 0.18;
    currentY += (mouseY - currentY) * 0.18;

    document.body.style.setProperty("--mouse-x", `${currentX}px`);
    document.body.style.setProperty("--mouse-y", `${currentY}px`);

    requestAnimationFrame(animateMouseGlow);
  };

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

    const header = document.querySelector(".header");
    const headerHeight = header?.offsetHeight ?? 0;

    const startY = window.scrollY;

    const targetY =
      targetId === "#top"
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - headerHeight;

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

/* =========================
   ACTIVE HEADER NAV
========================= */

const sections = document.querySelectorAll(
  "#work, #about, #experience, #contact",
);

const navLinks = document.querySelectorAll(
  ".header__nav a, .mobile-menu__nav a",
);

const updateActiveNav = () => {
  const scrollPosition = window.scrollY + window.innerHeight * 0.35;

  let currentId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href");

    link.classList.toggle("is-active", targetId === `#${currentId}`);
  });
};

window.addEventListener("scroll", updateActiveNav);

updateActiveNav();

/* =========================
   MOBILE MENU
========================= */

const menuButton = document.querySelector(".header__menu");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileMenuLinks = document.querySelectorAll(".mobile-menu__nav a");

if (menuButton && mobileMenu) {
  const closeMenu = () => {
    menuButton.classList.remove("is-open");
    mobileMenu.classList.remove("is-open");

    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "메뉴 열기");
    mobileMenu.setAttribute("aria-hidden", "true");

    document.body.classList.remove("menu-open");
  };

  const openMenu = () => {
    menuButton.classList.add("is-open");
    mobileMenu.classList.add("is-open");

    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "메뉴 닫기");
    mobileMenu.setAttribute("aria-hidden", "false");

    document.body.classList.add("menu-open");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.classList.contains("is-open");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuButton.classList.contains("is-open")) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 767 && menuButton.classList.contains("is-open")) {
      closeMenu();
    }
  });
}
