/**
 * ============================================================================
 * MAIN.JS
 * Entry point: initializes sections, Dark/Light mode, scroll progress bar,
 * subtle glass sheen cursor spotlight, mobile menu, scrollspy & CV print.
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const data = window.PortfolioData;
  if (!data) return;

  const THEME_ICONS = {
    sun: "☀️",
    moon: "🌙",
    menu: "☰",
    close: "×",
  };

  // 1. Render all page sections
  if (window.PortfolioSections) {
    window.PortfolioSections.init(data);
  }

  if (window.PortfolioGallery) {
    window.PortfolioGallery.init(data.projects);
  }

  // 2. Theme Toggle (Light / Dark Mode)
  const themeToggleBtn = document.getElementById("theme-toggle");
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("portfolio-theme");
  } catch (e) {}

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = theme === "dark" ? THEME_ICONS.sun : THEME_ICONS.moon;
      themeToggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
    }
  }

  applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {}
      applyTheme(next);
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  function setMenuOpen(isOpen) {
    if (!mobileMenuBtn || !navLinks) return;
    navLinks.classList.toggle("open", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenuBtn.setAttribute("aria-label", isOpen ? "Close Menu" : "Open Menu");
    mobileMenuBtn.innerHTML = isOpen ? THEME_ICONS.close : THEME_ICONS.menu;
  }

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      setMenuOpen(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  // 4. Print / Save CV as PDF Button (kept hidden in DOM & CSS)
  const printBtn = document.getElementById("print-cv-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // 5. Scroll Reveal Animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 6. Scroll Progress Bar, Header Elevation & Active Nav Scrollspy
  const progressBar = document.getElementById("scroll-progress");
  const siteHeader = document.querySelector(".site-header");
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (progressBar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        progressBar.style.width = `${pct}%`;
      }

      if (siteHeader) {
        siteHeader.classList.toggle("scrolled", scrollTop > 16);
      }

      let currentId = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 140;
        if (scrollTop >= top) {
          currentId = sec.getAttribute("id");
        }
      });

      navItems.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentId}`) {
          link.classList.add("active");
        }
      });
    },
    { passive: true }
  );

  // 7. Interactive Glass Sheen Following Cursor
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  });

  // 8. Dynamic Footer Year
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
