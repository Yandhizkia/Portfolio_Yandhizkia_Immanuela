(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const root = document.querySelector("[data-project-grid]");
  const count = document.querySelector("[data-project-count]");
  const chips = document.querySelectorAll("[data-filter]");
  const search = document.querySelector("[data-project-search]");
  const trackSwitches = document.querySelectorAll("[data-project-track]");

  let activeFilter = "all";
  let activeTrack = "all";
  let query = "";

  const kindNames = {
    backend: "Backend",
    frontend: "Website",
    network: "Network simulation",
    mobile: "Mobile app",
    game2d: "Unity · 2D",
    game3d: "Unity · VR",
    environment: "Unity · 3D environment",
  };
  function card(project, index) {
    const article = document.createElement("article");
    article.className = "project-card project-card--catalog";
    const art = document.createElement("div");
    art.className = `project-art art--${project.kind || "default"} media-slot is-empty`;
    art.dataset.mediaSlot = "";
    const cover = document.createElement("img");
    cover.className = "media-slot-image";
    cover.src = project.cover || "";
    cover.alt = `${project.shortTitle} project cover`;
    cover.loading = "lazy";
    const placeholder = document.createElement("div");
    placeholder.className = "media-slot-placeholder";
    placeholder.innerHTML = "<span>PROJECT COVER</span>";
    art.append(cover, placeholder);
    art.insertAdjacentHTML(
      "beforeend",
      `<span class="art-caption">${project.shortTitle}</span>`,
    );
    const tech = (project.stack || []).slice(0, 3);
    const tagMarkup = tech
      .map((item) => `<span class="tag">${item}</span>`)
      .join("");
    const body = document.createElement("div");
    body.className = "project-card-body";
    body.innerHTML = `<div class="project-card-meta"><span>${kindNames[project.kind] || "Project"}</span><span class="project-number">${String(index + 1).padStart(2, "0")}</span></div><h3>${project.title}</h3><p>${project.cardText}</p><div class="tag-list">${tagMarkup}</div><a class="text-link" href="project.html?id=${encodeURIComponent(project.id)}">View project →</a>`;
    article.append(art, body);
    if (window.PortfolioMedia) window.PortfolioMedia.mount(article);
    return article;
  }

  function render() {
    const filtered = projects.filter((project) => {
      const categoryMatch =
        activeFilter === "all" || project.category === activeFilter;
      const trackMatch = activeTrack === "all" || project.track === activeTrack;
      const haystack =
        `${project.title} ${project.course} ${project.cardText} ${(project.stack || []).join(" ")}`.toLowerCase();
      return (
        categoryMatch && trackMatch && haystack.includes(query.toLowerCase())
      );
    });

    if (root) {
      root.innerHTML = "";
      if (filtered.length)
        filtered.forEach((project, index) =>
          root.appendChild(card(project, index)),
        );
      else
        root.innerHTML =
          '<div class="empty-state"><h3>No matching projects</h3><p>Try another keyword or category.</p></div>';
    }
    if (count)
      count.textContent = `${filtered.length} project${filtered.length === 1 ? "" : "s"}`;
    chips.forEach((chip) => {
      const selected = chip.dataset.filter === activeFilter;
      chip.classList.toggle("is-selected", selected);
      chip.setAttribute("aria-pressed", String(selected));
    });
    trackSwitches.forEach((button) => {
      const selected = button.dataset.projectTrack === activeTrack;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      activeFilter = chip.dataset.filter;
      render();
    }),
  );
  trackSwitches.forEach((button) =>
    button.addEventListener("click", () => {
      activeTrack = button.dataset.projectTrack;
      render();
    }),
  );
  if (search)
    search.addEventListener("input", () => {
      query = search.value.trim();
      render();
    });

  const params = new URLSearchParams(window.location.search);
  const focus = params.get("focus");
  if (focus === "web" || focus === "gamedev") activeTrack = focus;
  render();
})();
