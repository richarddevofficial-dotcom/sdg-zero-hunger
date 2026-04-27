export function initTheme() {
  const toggleBtn = document.getElementById("darkToggle");
  if (!toggleBtn) return;

  const root = document.documentElement;

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    root.classList.add("dark");
    toggleBtn.innerText = "☀️ Light";
  } else {
    toggleBtn.innerText = "🌙 Dark";
  }

  toggleBtn.addEventListener("click", () => {
    root.classList.toggle("dark");

    if (root.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      toggleBtn.innerText = "☀️ Light";
    } else {
      localStorage.setItem("theme", "light");
      toggleBtn.innerText = "🌙 Dark";
    }
  });
}
