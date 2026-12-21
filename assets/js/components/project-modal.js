/**
 * ============================================================================
 * PROJECT-MODAL.JS
 * Interactive Case Study Modal with Prev/Next Gallery & Keyboard Support.
 * ============================================================================
 */

window.ProjectModal = (function () {
  const backdrop = document.getElementById("project-modal");
  const titleEl = document.getElementById("modal-project-title");
  const bodyEl = document.getElementById("modal-project-body");
  const closeBtn = document.getElementById("modal-close-btn");

  let currentImages = [];
  let currentIndex = 0;

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function close() {
    if (!backdrop) return;
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    currentImages = [];
    currentIndex = 0;
  }

  function setSlide(index) {
    if (!currentImages.length) return;
    currentIndex = (index + currentImages.length) % currentImages.length;
    const item = currentImages[currentIndex];

    const activeImg = document.getElementById("modal-active-img");
    const activeCaption = document.getElementById("modal-img-caption");
    const thumbButtons = bodyEl ? bodyEl.querySelectorAll(".modal-thumb-btn") : [];

    if (activeImg) {
      activeImg.src = item.src;
      activeImg.alt = item.caption;
    }
    if (activeCaption) {
      activeCaption.textContent = `${item.caption} (${currentIndex + 1} / ${currentImages.length})`;
    }
    thumbButtons.forEach((btn, idx) => {
      btn.classList.toggle("active", idx === currentIndex);
    });
  }

  function open(project) {
    if (!backdrop || !titleEl || !bodyEl) return;

    titleEl.textContent = project.title;
    currentImages = project.images || [];
    currentIndex = 0;
    const firstImage = currentImages[0] || { src: "", caption: "" };

    const navButtonsHtml =
      currentImages.length > 1
        ? `
        <button type="button" class="modal-nav-btn modal-prev-btn" id="modal-prev-btn" aria-label="Previous Screenshot">‹</button>
        <button type="button" class="modal-nav-btn modal-next-btn" id="modal-next-btn" aria-label="Next Screenshot">›</button>
      `
        : "";

    const thumbsHtml =
      currentImages.length > 1
        ? `
        <div class="modal-thumbs" id="modal-thumbs">
          ${currentImages
            .map(
              (img, idx) => `
              <button
                type="button"
                class="modal-thumb-btn ${idx === 0 ? "active" : ""}"
                data-img-idx="${idx}"
                aria-label="Preview image ${idx + 1}"
              >
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption)}" />
              </button>
            `
            )
            .join("")}
        </div>
      `
        : "";

    const featuresHtml = (project.features || [])
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join("");

    const techHtml = (project.techStack || [])
      .map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`)
      .join("");

    const captionCounter = currentImages.length > 1 ? ` (1 / ${currentImages.length})` : "";

    bodyEl.innerHTML = `
      <div class="modal-gallery-main">
        ${navButtonsHtml}
        <img id="modal-active-img" src="${escapeHtml(firstImage.src)}" alt="${escapeHtml(firstImage.caption)}" />
      </div>
      <p id="modal-img-caption" style="font-size:0.84rem;color:var(--text-muted);text-align:center;margin-bottom:1rem;font-variant-numeric:tabular-nums;">
        ${escapeHtml(firstImage.caption)}${captionCounter}
      </p>
      ${thumbsHtml}
      <div style="display:flex;flex-wrap:wrap;gap:0.55rem;align-items:center;margin-bottom:0.85rem;">
        <span class="section-eyebrow" style="margin:0;">${escapeHtml(project.category)}</span>
        <span style="font-size:0.88rem;color:var(--text-muted);">• ${escapeHtml(project.client || "")}</span>
      </div>
      <p style="color:var(--text-secondary);font-size:0.96rem;">${escapeHtml(project.description)}</p>
      <h4 class="modal-features-title">Key System Features</h4>
      <ul class="modal-feature-list">${featuresHtml}</ul>
      <h4 class="modal-features-title">Technologies Used</h4>
      <div class="project-tech-list">${techHtml}</div>
    `;

    const thumbButtons = bodyEl.querySelectorAll(".modal-thumb-btn");
    thumbButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-img-idx"), 10);
        setSlide(idx);
      });
    });

    const prevBtn = document.getElementById("modal-prev-btn");
    const nextBtn = document.getElementById("modal-next-btn");
    if (prevBtn) prevBtn.addEventListener("click", () => setSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => setSlide(currentIndex + 1));

    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", close);
  }

  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!backdrop || !backdrop.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft" && currentImages.length > 1) setSlide(currentIndex - 1);
    if (e.key === "ArrowRight" && currentImages.length > 1) setSlide(currentIndex + 1);
  });

  return { open, close };
})();
