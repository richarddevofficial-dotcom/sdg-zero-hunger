export function initCarousel() {
  const carousel = document.getElementById("carousel");
  const slides = carousel?.children.length || 0;

  if (!carousel || slides === 0) return;

  let index = 0;
  let interval;

  const update = () => {
    carousel.style.transform = `translateX(-${index * 100}%)`;
  };

  document.getElementById("nextBtn")?.addEventListener("click", () => {
    index = (index + 1) % slides;
    update();
  });

  document.getElementById("prevBtn")?.addEventListener("click", () => {
    index = (index - 1 + slides) % slides;
    update();
  });

  // ▶ Start auto slide
  function startAutoSlide() {
    interval = setInterval(() => {
      index = (index + 1) % slides;
      update();
    }, 4000);
  }

  // ⏸ Stop auto slide
  function stopAutoSlide() {
    clearInterval(interval);
  }

  // 🔥 Pause on hover
  carousel.addEventListener("mouseenter", stopAutoSlide);
  carousel.addEventListener("mouseleave", startAutoSlide);

  // Start initially
  startAutoSlide();
}
