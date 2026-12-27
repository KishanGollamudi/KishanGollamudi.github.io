(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>`,
    mail: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M2.5 5.5A1.5 1.5 0 014 4h12a1.5 1.5 0 011.5 1.5v9a1.5 1.5 0 01-1.5 1.5H4a1.5 1.5 0 01-1.5-1.5v-9zM3.5 5.5l6.5 4.5 6.5-4.5" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    download: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M10 3v10m0 0l-3.5-3.5M10 13l3.5-3.5M4 17h12" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arch: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3h12V9M12 12v3"/></svg>`
  };

  // Render About
  document.getElementById("about-bio").textContent = data.about;

  // Render Experience & Education
  document.getElementById("timeline-grid").innerHTML = data.timeline
    .map(
      (item) => `
      <div class="timeline-card">
        <h4>${item.title}</h4>
        ${item.meta ? `<div class="timeline-meta">${item.meta}</div>` : ""}
        <p>${item.text}</p>
      </div>`
    )
    .join("");

  // Render Skills
  document.getElementById("pillars-grid").innerHTML = data.skills
    .map(
      (pillar) => `
      <div class="pillar-card">
        <h4>${pillar.title}</h4>
        <div class="pillar-summary">${pillar.summary}</div>
        <ul class="pillar-tags">
          ${pillar.tags.map((t) => `<li${t.highlight ? ' class="highlight"' : ""}>${t.label}</li>`).join("")}
        </ul>
      </div>`
    )
    .join("");

  // Render Filter Tabs
  const filterBar = document.getElementById("filter-bar");
  filterBar.innerHTML = data.categories
    .map((cat, i) => {
      const count = cat.id === "all" ? data.projects.length : data.projects.filter((p) => p.category === cat.id).length;
      return `<button class="filter-btn${i === 0 ? " active" : ""}" type="button" data-filter="${cat.id}" role="tab" aria-selected="${i === 0}">${cat.label} (${count})</button>`;
    })
    .join("");

  // Render Projects
  document.getElementById("projects-container").innerHTML = data.projects
    .map(
      (p) => `
      <div class="project-card" data-category="${p.category}">
        <div class="project-header">
          <h4 class="project-title">${p.title}</h4>
          <div class="project-badges">
            ${p.badges.map((b) => `<span class="badge ${b.orange ? "badge-orange" : "badge-subtle"}">${b.text}</span>`).join("")}
          </div>
        </div>
        <div class="project-subtitle">${p.subtitle}</div>
        <p class="project-desc">${p.desc}</p>
        <ul class="project-features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        <ul class="project-tags">${p.tags.map((t) => `<li>${t}</li>`).join("")}</ul>
        <div class="project-links">
          ${p.arch ? `<button class="project-btn project-btn-outline" type="button" data-arch="${p.arch}">${ICONS.arch}View Architecture</button>` : ""}
          ${p.links.map((l) => `<a class="project-btn" href="${l.href}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${ICONS[l.type] || ""}${l.label}</a>`).join("")}
        </div>
      </div>`
    )
    .join("");

  // Render Achievements
  document.getElementById("achievements-list").innerHTML = data.achievements.map((a) => `<li>${a}</li>`).join("");

  // Filter Tabs Logic
  const filterBtns = filterBar.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      cards.forEach((c) => c.classList.toggle("is-hidden", filter !== "all" && c.dataset.category !== filter));
    });
  });

  // Architecture Modal Logic
  const modal = document.getElementById("arch-modal");
  const closeBtn = document.getElementById("arch-close");
  const titleEl = document.getElementById("arch-modal-title");
  const subtitleEl = document.getElementById("arch-modal-subtitle");
  const canvasEl = document.getElementById("arch-canvas");
  const noteEl = document.getElementById("arch-note");
  let archTrigger = null;

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    archTrigger?.focus();
    archTrigger = null;
  };

  document.querySelectorAll("[data-arch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = data.diagrams[btn.dataset.arch];
      if (!d) return;
      titleEl.textContent = d.title;
      subtitleEl.textContent = d.subtitle;
      canvasEl.innerHTML = d.svg;
      noteEl.textContent = d.note;
      archTrigger = btn;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  // Copy Email Toast
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  let timer;
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("gnmskishan@gmail.com");
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("show"), 2200);
    } catch {
      window.location.href = "mailto:gnmskishan@gmail.com";
    }
  });

  // Reading Progress & Scroll Spy
  const card = document.getElementById("main-card");
  const fill = document.getElementById("progress-fill");
  const navLinks = Array.from(document.querySelectorAll(".quick-nav a"));
  const sections = navLinks.map((a) => document.getElementById(a.dataset.nav)).filter(Boolean);

  const updateScroll = () => {
    const maxScroll = card.scrollHeight - card.clientHeight;
    fill.style.width = `${maxScroll > 0 ? Math.min(100, Math.max(0, (card.scrollTop / maxScroll) * 100)) : 0}%`;
    let activeId = sections[0]?.id;
    for (const el of sections) {
      if (el.offsetTop - 160 <= card.scrollTop) activeId = el.id;
    }
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === activeId));
  };

  card.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
})();
