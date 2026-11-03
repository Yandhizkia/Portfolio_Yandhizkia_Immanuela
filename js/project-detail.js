(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const id = new URLSearchParams(window.location.search).get("id");
  const project = projects.find((item) => item.id === id);
  const root = document.querySelector("[data-project-detail]");
  if (!root) return;

  if (!project) {
    root.innerHTML =
      '<section class="not-found"><p class="eyebrow">PROJECT NOT FOUND</p><h1>This project page is not available.</h1><p>Choose a project from the full archive.</p><a class="button button--primary" href="projects.html">Back to projects</a></section>';
    document.title = "Project Not Found | Yandhizkia";
    return;
  }

  document.title = `${project.title} | Yandhizkia`;
  const escapeHtml = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  const coverPath = project.cover || `assets/projects/${project.id}/cover.jpg`;
  const coverMarkup = `
    <div class="detail-art project-art art--${escapeHtml(project.kind || "default")} media-slot is-empty" data-media-slot>
      <img class="media-slot-image" src="${escapeHtml(coverPath)}" alt="${escapeHtml(project.shortTitle)} project cover" loading="eager">
      <div class="media-slot-placeholder"><span>PROJECT COVER</span></div>
      <span class="art-caption">${escapeHtml(project.shortTitle)}</span>
    </div>`;
  const gallery = (project.gallery || []).length
    ? `
    <section class="detail-section project-gallery-section" data-reveal>
      <p class="section-index">05 / PROJECT GALLERY</p><h2>Project images</h2>
      <p class="gallery-intro">Screenshots and visuals from this project. Replace the image slots with your own project images.</p>
      <div class="project-gallery">${project.gallery
        .map(
          (item, index) => `
        <figure class="gallery-item">
          <div class="gallery-media media-slot is-empty" data-media-slot>
            <img class="media-slot-image" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy">
            <div class="media-slot-placeholder"><span>SCREENSHOT ${String(index + 1).padStart(2, "0")}</span></div>
          </div>
          <figcaption>${escapeHtml(item.caption)}</figcaption>
        </figure>`,
        )
        .join("")}
      </div>
    </section>`
    : "";

  const stack = (project.stack || []).length
    ? `<div class="tag-list tag-list--large">${project.stack.map((item) => `<span class="tag">${item}</span>`).join("")}</div>`
    : '<p class="quiet-note">No specific technologies are listed for this project yet.</p>';
  const editorTools = (project.tools || []).length
    ? `<div class="sidebar-card"><p class="small-label">DEVELOPMENT TOOLS</p><div class="tag-list">${project.tools.map((item) => `<span class="tag">${item}</span>`).join("")}</div></div>`
    : "";
  const features = (project.features || []).length
    ? `<section class="detail-section"><p class="section-index">03 / FEATURES</p><h2>Key features</h2><ul class="feature-list">${project.features.map((item) => `<li>${item}</li>`).join("")}</ul></section>`
    : "";
  const challenges = project.challenges
    ? `<section class="detail-section"><p class="section-index">04 / CHALLENGES</p><h2>Technical challenges</h2><p>${project.challenges}</p></section>`
    : "";
  const links = [];
  if (project.demo)
    links.push(
      `<a class="button button--primary" href="${project.demo}" target="_blank" rel="noopener noreferrer">View demo ↗</a>`,
    );
  if (project.video)
    links.push(
      `<a class="button button--primary" href="${project.video}" target="_blank" rel="noopener noreferrer">Watch presentation ↗</a>`,
    );
  const repositories =
    project.repositories ||
    (project.repo ? [{ label: "GitHub repository", url: project.repo }] : []);
  repositories.forEach((repository) =>
    links.push(
      `<a class="button button--secondary" href="${escapeHtml(repository.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repository.label)} ↗</a>`,
    ),
  );
  (project.externalLinks || []).forEach((link) =>
    links.push(
      `<a class="button button--secondary" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`,
    ),
  );

  const assetNote = project.assetsNote
    ? `<div class="sidebar-note"><strong>Asset notes</strong><p>${project.assetsNote}</p></div>`
    : "";
  const index = projects.findIndex((item) => item.id === id);
  const nextProject = projects[(index + 1) % projects.length];

  root.innerHTML = `
    <div class="detail-breadcrumb"><a href="projects.html">Projects</a><span aria-hidden="true">/</span><span>${project.title}</span></div>
    <header class="detail-hero" data-reveal>
      <div class="detail-hero-copy">
        <p class="eyebrow">${project.course} · ${project.format}</p>
        <h1>${project.title}</h1>
        <p class="detail-lede">${project.summary}</p>
        ${links.length ? `<div class="detail-actions">${links.join("")}</div>` : ""}
      </div>
      ${coverMarkup}
    </header>
    <div class="detail-layout">
      <div class="detail-main">
        <section class="detail-section" data-reveal><p class="section-index">01 / OVERVIEW</p><h2>About this project</h2><p>${project.overview}</p></section>
        <section class="detail-section" data-reveal><p class="section-index">02 / MY CONTRIBUTION</p><h2>Role and contribution</h2><p>${project.role}</p><div class="contribution-box"><strong>My contribution</strong><p>${project.contribution}</p></div></section>
        ${features}
        ${challenges}
      </div>
      <aside class="detail-sidebar" data-reveal>
        <div class="sidebar-card"><p class="small-label">TECH STACK</p>${stack}</div>
        <div class="sidebar-card"><p class="small-label">PROJECT DETAILS</p><dl class="metadata-list"><div><dt>Course</dt><dd>${project.course}</dd></div><div><dt>Project type</dt><dd>${project.format}</dd></div><div><dt>Area</dt><dd>${{ web: "Web Development", mobile: "Mobile Development", systems: "Networking & Systems", game: "Game Development" }[project.category] || "Software Project"}</dd></div>${project.year ? `<div><dt>Year</dt><dd>${project.year}</dd></div>` : ""}</dl></div>
        ${editorTools}
        ${assetNote}
      </aside>
    </div>
    ${gallery}
    <nav class="detail-bottom-nav" aria-label="Project navigation"><a class="text-link" href="projects.html">← All projects</a><a class="text-link" href="project.html?id=${encodeURIComponent(nextProject.id)}">Next project →</a></nav>`;
  root
    .querySelectorAll("[data-reveal]")
    .forEach((node) => node.classList.add("is-visible"));
  if (window.PortfolioMedia) window.PortfolioMedia.mount(root);
})();
