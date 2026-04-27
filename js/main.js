import { initTheme } from "./theme.js";
import { initActions } from "./actions.js";
import { initSDG } from "./sdg.js";
import { loadFooter } from "./footer.js";
import { initCarousel } from "./carousel.js";

function revealOnScroll() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.1 },
  );

  elements.forEach((el) => observer.observe(el));
}

// ✅ SINGLE INIT ONLY
document.addEventListener("DOMContentLoaded", () => {
  try {
    initTheme(); // 🔥 REQUIRED FOR DARK MODE
    initActions(); // safe if page doesn't use it
    initSDG(); // safe if page doesn't use it
    initCarousel(); // safe if not present
    loadFooter(); // footer everywhere
    revealOnScroll(); // animations
  } catch (error) {
    console.error("App Error:", error);
  }
});
