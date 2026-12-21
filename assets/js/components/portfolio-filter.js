/**
 * ============================================================================
 * PORTFOLIO-FILTER.JS
 * Frosted Glass Project Cards & Interactive Category Filter.
 * ============================================================================
 */

window.PortfolioGallery = (function () {
  let allProjects = [];
  let activeCategory = "All";

  const ARROW_RIGHT = "→";

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function renderFilters(projects) {
    const filterContainer = document.getElementById("portfolio-filters");
    if (!filterContainer) return;

    const categories = ["All", ...new Set(projects.map((p) => p.category))];

    filterContainer.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeCategory ? "active" : ""}"
          data-category="${escapeHtml(cat)}"
        >
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join("");

    filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderFilters(allProjects);
        renderCards();
      });
    });
  }

  function renderCards() {
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;

    const filtered =
      activeCategory === "All"
        ? allProjects
        : allProjects.filter((p) => p.category === activeCategory);

    grid.innerHTML = filtered
      .map((project) => {
        const coverImg =
          project.images && project.images.length > 0 ? project.images[0].src : "";
        const shotCount = project.images ? project.images.length : 0;

        const techHtml = project.techStack
          .map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`)
          .join("");

        return `
          <article class="project-card spotlight-card">
            <div class="project-frame-bar">
              <div class="frame-dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <span class="frame-category">${escapeHtml(project.category)}</span>
            </div>
            <div class="project-thumb-wrap">
              <img
                src="${escapeHtml(coverImg)}"
                alt="${escapeHtml(project.title)}"
                class="project-thumb"
                loading="lazy"
              />
              ${
                shotCount > 1
                  ? `<span class="project-shot-count">${shotCount} Screens</span>`
                  : ""
              }
            </div>
            <div class="project-body">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-summary">${escapeHtml(project.summary)}</p>
              <div class="project-tech-list">${techHtml}</div>
              <button
                type="button"
                class="project-card-action"
                data-project-id="${escapeHtml(project.id)}"
              >
                <span>Explore Case Study</span>
                ${ARROW_RIGHT}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".project-card-action").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project-id");
        const project = allProjects.find((p) => p.id === id);
        if (project && window.ProjectModal) {
          window.ProjectModal.open(project);
        }
      });
    });
  }

  return {
    init(projects) {
      allProjects = projects || [];
      renderFilters(allProjects);
      renderCards();
    },
  };
})();
