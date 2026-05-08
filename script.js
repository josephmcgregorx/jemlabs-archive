(function () {
  const pages = Array.from(document.querySelectorAll("[data-page]"));
  const routeLinks = Array.from(document.querySelectorAll("[data-route]"));
  const nav = document.querySelector(".primary-nav");
  const navToggle = document.querySelector(".nav-toggle");
  const knownRoutes = new Set(pages.map((page) => page.dataset.page));

  function setRoute(route) {
    const safeRoute = knownRoutes.has(route) ? route : "home";
    pages.forEach((page) => {
      page.classList.toggle("active", page.dataset.page === safeRoute);
    });
    routeLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.route === safeRoute);
    });
    document.title = safeRoute === "home"
      ? "Jemlabs - Building with AI"
      : `${safeRoute[0].toUpperCase()}${safeRoute.slice(1)} - Jemlabs`;
    nav?.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function routeFromHash() {
    return window.location.hash.replace("#", "") || "home";
  }

  routeLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const route = link.dataset.route;
      if (window.location.hash === `#${route}`) {
        setRoute(route);
      }
    });
  });

  navToggle?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.group;
      const filter = button.dataset.filter;
      document.querySelectorAll(`.filter-btn[data-group="${group}"]`).forEach((peer) => {
        peer.classList.toggle("active", peer === button);
      });
      document.querySelectorAll(`[data-group-item="${group}"]`).forEach((item) => {
        item.hidden = filter !== "all" && item.dataset.category !== filter;
      });
    });
  });

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.tab;
      document.querySelectorAll(".tab").forEach((peer) => {
        const active = peer === tab;
        peer.classList.toggle("active", active);
        peer.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        const active = panel.dataset.panel === selected;
        panel.classList.toggle("active", active);
        panel.hidden = !active;
      });
    });
  });

  window.addEventListener("hashchange", () => setRoute(routeFromHash()));
  setRoute(routeFromHash());
})();
