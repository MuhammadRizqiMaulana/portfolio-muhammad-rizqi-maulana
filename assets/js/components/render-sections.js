/**
 * ============================================================================
 * RENDER-SECTIONS.JS
 * Modern UI Renderer for Hero Bento Card, Resume Timeline, Skills & Contact CTA.
 * ============================================================================
 */
window.PortfolioSections = (function () {
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function renderHero(profile) {
    const heroInfoEl = document.getElementById("hero-info");
    const heroCardEl = document.getElementById("hero-profile-card");

    if (heroInfoEl) {
      heroInfoEl.innerHTML = `
        <div class="hero-status">
          <span class="status-dot"></span>
          <span>${escapeHtml(profile.statusText)}</span>
        </div>
        <h1 class="hero-title">Hello, I'm <span>${escapeHtml(profile.fullName)}</span></h1>
        <p class="hero-role">&lt;${escapeHtml(profile.role)} /&gt;</p>
        <p class="hero-description">${escapeHtml(profile.about)}</p>
        <div class="hero-actions">
          <a href="#portofolio" class="btn btn-primary">
            <span>Explore Portfolio</span>
            <span>→</span>
          </a>
          <a href="${escapeHtml(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
            <span>LinkedIn Profile</span>
            <span>↗</span>
          </a>
          <button type="button" id="print-cv-btn" class="btn btn-outline" style="display: none;">
            <span>Print / Save CV</span>
          </button>
        </div>
        <div class="hero-meta">
          <div class="hero-meta-item">
            <span>✉️</span>
            <strong>Email:</strong> <span>${escapeHtml(profile.email)}</span>
          </div>
          <div class="hero-meta-item">
            <span>📍</span>
            <strong>Location:</strong> <span>${escapeHtml(profile.location)}</span>
          </div>
          <div class="hero-meta-item">
            <span>🏢</span>
            <strong>Company:</strong> <span>${escapeHtml(profile.company)}</span>
          </div>
        </div>
      `;
    }

    if (heroCardEl) {
      const statsHtml = profile.stats
        .map(
          (stat) => `
          <div class="stat-box">
            <div class="stat-number">${escapeHtml(stat.value)}</div>
            <div class="stat-label">${escapeHtml(stat.label)}</div>
          </div>
        `
        )
        .join("");

      const coreBadges = ["Laravel", "Dart & Flutter", "MySQL & PostgreSQL", "Troubleshooting & Support", "CRM Omnichannel", "WhatsApp Business", "Facebook & Instagram", "Google Business", "Channel Integration"]
        .map((tag) => `<span class="profile-mini-pill">${escapeHtml(tag)}</span>`)
        .join("");

      heroCardEl.innerHTML = `
        <div class="profile-card spotlight-card">
          <div class="profile-avatar-ring">
            <img
              src="${escapeHtml(profile.avatar)}"
              alt="Profile Photo of ${escapeHtml(profile.fullName)}"
              class="profile-avatar"
            />
          </div>
          <h2 class="profile-card-name">${escapeHtml(profile.fullName)}</h2>
          <p class="profile-card-role">${escapeHtml(profile.role)}</p>
          <div class="profile-stack-badges">
            ${coreBadges}
          </div>
          <div class="profile-quick-stats">
            ${statsHtml}
          </div>
        </div>
      `;
    }
  }

  function renderResume(experiences, education, certificates) {
    const expContainer = document.getElementById("experience-list");
    const eduContainer = document.getElementById("education-list");
    const certContainer = document.getElementById("certificate-list");

    if (expContainer) {
      expContainer.innerHTML = experiences
        .map(
          (exp) => `
          <article class="timeline-item spotlight-card">
            <span class="timeline-period">${escapeHtml(exp.period)}</span>
            <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
            <p class="timeline-org">${escapeHtml(exp.company)} • ${escapeHtml(exp.location)}</p>
            <p class="timeline-desc">${escapeHtml(exp.description)}</p>
          </article>
        `
        )
        .join("");
    }

    if (eduContainer) {
      eduContainer.innerHTML = education
        .map(
          (edu) => `
          <article class="timeline-item spotlight-card">
            <span class="timeline-period">${escapeHtml(edu.period)}</span>
            <h3 class="timeline-role">${escapeHtml(edu.institution)}</h3>
            <p class="timeline-org">${escapeHtml(edu.degree)}</p>
            <p class="timeline-desc">${escapeHtml(edu.major)}</p>
          </article>
        `
        )
        .join("");
    }

    if (certContainer) {
      certContainer.innerHTML = certificates
        .map(
          (cert) => `
          <div class="cert-card spotlight-card">
            <span class="cert-year">${escapeHtml(cert.year)}</span>
            <div>
              <h4 class="cert-title">${escapeHtml(cert.title)}</h4>
              <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
            </div>
          </div>
        `
        )
        .join("");
    }
  }

  function renderSkills(skills) {
    const skillsGrid = document.getElementById("skills-grid");
    if (!skillsGrid) return;

    const categoryIcons = ["🌐", "📱", "⚙️"];

    skillsGrid.innerHTML = skills
      .map(
        (group, idx) => `
        <div class="skill-category-card spotlight-card">
          <div class="skill-category-header">
            <div class="skill-category-icon">${categoryIcons[idx % categoryIcons.length]}</div>
            <h3 class="skill-category-title">${escapeHtml(group.category)}</h3>
          </div>
          <div class="skill-tags">
            ${group.items
              .map(
                (item) => `
                <span class="skill-tag">
                  <span class="skill-dot"></span>
                  ${escapeHtml(item)}
                </span>
              `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderContact(profile) {
    const contactGrid = document.getElementById("contact-grid");
    if (!contactGrid) return;

    const contacts = [
      {
        label: "Email",
        value: profile.email,
        href: `mailto:${profile.email}`,
        icon: "✉️",
      },
      {
        label: "LinkedIn",
        value: "Muhammad Rizqi Maulana",
        href: profile.linkedinUrl,
        icon: "💼",
      },
      {
        label: "Current Company",
        value: profile.company,
        href: null,
        icon: "🏢",
      },
      {
        label: "Location",
        value: profile.location,
        href: null,
        icon: "📍",
      },
    ];

    const cardsHtml = contacts
      .map((item) => {
        const inner = `
          <div class="contact-card-left">
            <div class="contact-icon">${item.icon}</div>
            <div>
              <div class="contact-label">${escapeHtml(item.label)}</div>
              <div class="contact-value">${escapeHtml(item.value)}</div>
            </div>
          </div>
          ${item.href ? `<span class="contact-arrow">↗</span>` : ""}
        `;
        return item.href
          ? `<a href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" class="contact-card spotlight-card">${inner}</a>`
          : `<div class="contact-card spotlight-card">${inner}</div>`;
      })
      .join("");

    contactGrid.innerHTML = `
      <div class="contact-cta-banner spotlight-card" style="grid-column: 1 / -1;">
        <div>
          <h3 class="contact-cta-title">Open to Professional Networking & Tech Discussions</h3>
          <p class="contact-cta-desc">
            Feel free to reach out on LinkedIn to connect, discuss web & mobile application architecture, or explore future collaboration opportunities.
          </p>
        </div>
        <a href="${escapeHtml(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <span>Connect on LinkedIn</span>
          <span>↗</span>
        </a>
      </div>
      ${cardsHtml}
    `;
  }

  return {
    init(data) {
      renderHero(data.profile);
      renderResume(data.experiences, data.education, data.certificates);
      renderSkills(data.skills);
      renderContact(data.profile);
    },
  };
})();
