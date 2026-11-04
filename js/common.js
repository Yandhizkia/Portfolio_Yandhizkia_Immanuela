(function () {
  const config = window.PORTFOLIO_CONFIG || {};

  // Project image slots show a clear placeholder until the matching image file is added.
  window.PortfolioMedia = {
    mount(root) {
      (root || document)
        .querySelectorAll("[data-media-slot]")
        .forEach((slot) => {
          const image = slot.querySelector(".media-slot-image");
          if (!image) return;
          const onLoad = () => {
            slot.classList.add("has-image");
            slot.classList.remove("is-empty");

            const ratio = image.naturalWidth / image.naturalHeight;

            const isDetailCover = slot.classList.contains("detail-art");
            const isGalleryImage = slot.classList.contains("gallery-media");

            if (isDetailCover || isGalleryImage) {
              slot.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
              slot.classList.toggle("is-portrait", ratio < 1);
              slot.classList.toggle("is-landscape", ratio > 1);
            }
          };
          const onError = () => {
            slot.classList.add("is-empty");
            slot.classList.remove("has-image");
          };
          image.addEventListener("load", onLoad, { once: true });
          image.addEventListener("error", onError, { once: true });
          if (image.complete) {
            if (image.naturalWidth > 0) onLoad();
            else onError();
          }
        });
    },
  };

  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  document.querySelectorAll("[data-email]").forEach((node) => {
    if (!config.email) {
      node.hidden = true;
      return;
    }
    node.href = `mailto:${config.email}`;
  });
  document.querySelectorAll("[data-email-label]").forEach((node) => {
    node.textContent = config.email || "";
  });

  document.querySelectorAll("[data-cv-link]").forEach((node) => {
    if (!config.cvUrl) {
      node.hidden = true;
      return;
    }
    node.href = config.cvUrl;
    if (node.hasAttribute("download")) {
      node.setAttribute("download", "CV ATS Yandhizkia Immanuela.pdf");
      node.removeAttribute("target");
    } else {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    }
  });
  document.querySelectorAll("[data-github-link]").forEach((node) => {
    if (!config.github) {
      node.hidden = true;
      return;
    }
    node.href = config.github;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
  });
  document.querySelectorAll("[data-linkedin-link]").forEach((node) => {
    if (!config.linkedin) {
      node.hidden = true;
      return;
    }
    node.href = config.linkedin;
    node.target = "_blank";
    node.rel = "noopener noreferrer";
  });

  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation",
      );
    });
    nav.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }),
    );
  }

  const activePage = document.body.dataset.page;
  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    if (link.dataset.navLink === activePage) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
