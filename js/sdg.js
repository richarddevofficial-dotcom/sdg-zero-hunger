let allSDGs = [];

function showLoader() {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "flex";
}

function hideLoader() {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "none";
}

function createCard(title, desc) {
  const div = document.createElement("div");

  div.className = `
    bg-white/80 dark:bg-gray-800 backdrop-blur-md 
    p-6 rounded-2xl shadow-md 
    hover:shadow-xl hover:-translate-y-1 
    transition duration-300
  `;

  div.innerHTML = `
    <h4 class="font-bold text-lg mb-2">${title}</h4>
    <p class="text-gray-600 dark:text-gray-300">${desc}</p>
  `;

  return div;
}

function loadSDG(id) {
  const sdg = allSDGs.find((item) => item.id === id);
  if (!sdg) return;

  document.getElementById("title").innerText = sdg.title;
  document.getElementById("description").innerText = sdg.description;

  const causesContainer = document.getElementById("causesContainer");
  const solutionsContainer = document.getElementById("solutionsContainer");

  if (!causesContainer || !solutionsContainer) return;

  causesContainer.innerHTML = "";
  solutionsContainer.innerHTML = "";

  sdg.causes.forEach((cause) => {
    causesContainer.appendChild(createCard(cause.title, cause.desc));
  });

  sdg.solutions.forEach((solution) => {
    solutionsContainer.appendChild(createCard(solution.title, solution.desc));
  });
}

export function initSDG() {
  const selector = document.getElementById("sdgSelector");
  const hasPage = document.getElementById("causesContainer");

  if (!hasPage) return;

  async function loadData() {
    showLoader();

    try {
      const res = await fetch("data/sdg.json");
      const data = await res.json();
      allSDGs = data.sdgs;

      loadSDG("sdg2");
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(hideLoader, 500);
    }
  }

  if (selector) {
    selector.addEventListener("change", function () {
      showLoader();

      setTimeout(() => {
        loadSDG(this.value);
        hideLoader();
      }, 400);
    });
  }

  loadData();
}
