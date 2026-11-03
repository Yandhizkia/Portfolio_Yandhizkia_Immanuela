(function () {
  const projects = window.PORTFOLIO_PROJECTS || [];
  const cardsRoot = document.querySelector("[data-featured-projects]");
  const focusButtons = document.querySelectorAll("[data-focus-choice]");
  const focusTitle = document.querySelector("[data-focus-title]");
  const focusCopy = document.querySelector("[data-focus-copy]");
  const focusAllLink = document.querySelector("[data-focus-all-link]");

  const settings = {
    web: {
      title: "Web Development",
      copy: "Projects related to website features, backend functionality, and database integration.",
      ids: ["tiketapasaja", "ltmu-pingpong"],
    },
    gamedev: {
      title: "Game Development",
      copy: "Unity projects exploring 2D gameplay, a VR shooter, and 3D environment recreation.",
      ids: ["pandora-coven", "platformer-2d", "zombie-bunker"],
    },
  };

  function makeCard(project, index) {
    const card = document.createElement("article");
    card.className = "project-card";
    card.setAttribute("data-reveal", "");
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
    const body = document.createElement("div");
    body.className = "project-card-body";
    const tags = (project.stack || [])
      .slice(0, 3)
      .map((item) => `<span class="tag">${item}</span>`)
      .join("");
    body.innerHTML = `<div class="project-card-meta"><span>${project.format}</span><span class="project-number">${String(index + 1).padStart(2, "0")}</span></div><h3>${project.title}</h3><p>${project.cardText}</p><div class="tag-list">${tags}</div><a class="text-link" href="project.html?id=${encodeURIComponent(project.id)}">View details →</a>`;
    card.append(art, body);
    if (window.PortfolioMedia) window.PortfolioMedia.mount(card);
    return card;
  }

  function render(focus) {
    const setting = settings[focus] || settings.web;
    if (focusTitle) focusTitle.textContent = setting.title;
    if (focusCopy) focusCopy.textContent = setting.copy;
    if (focusAllLink) focusAllLink.href = `projects.html?focus=${focus}`;
    if (cardsRoot) {
      cardsRoot.classList.toggle("is-two", setting.ids.length === 2);
      cardsRoot.innerHTML = "";
      setting.ids
        .map((id) => projects.find((project) => project.id === id))
        .filter(Boolean)
        .forEach((project, index) =>
          cardsRoot.appendChild(makeCard(project, index)),
        );
    }
    focusButtons.forEach((button) => {
      const active = button.dataset.focusChoice === focus;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem("portfolio-focus", focus);
    } catch (_) {
      /* Keep working if storage is blocked. */
    }
  }

  let initialFocus = "web";
  try {
    const queryFocus = new URLSearchParams(window.location.search).get("focus");
    const savedFocus = localStorage.getItem("portfolio-focus");
    if (queryFocus in settings) initialFocus = queryFocus;
    else if (savedFocus in settings) initialFocus = savedFocus;
  } catch (_) {
    /* Use the default focus. */
  }

  render(initialFocus);
  focusButtons.forEach((button) =>
    button.addEventListener("click", () => render(button.dataset.focusChoice)),
  );
})();
