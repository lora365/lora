document.addEventListener("DOMContentLoaded", () => {
  const animated = document.querySelectorAll("[data-animate]");
  const yearEl = document.getElementById("year");
  const scrollLinks = document.querySelectorAll('a[href^="#"]');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -20px 0px",
    }
  );

  animated.forEach(el => observer.observe(el));

  const smoothScrollTo = targetId => {
    const el = document.querySelector(targetId);
    if (!el) return;
    const topbar = document.querySelector(".topbar");
    const offset = topbar ? topbar.offsetHeight + 12 : 0;
    const targetY = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  scrollLinks.forEach(link => {
    link.addEventListener("click", event => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#" || hash.length < 2) return;
      const targetId = hash;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      event.preventDefault();
      smoothScrollTo(targetId);
    });
  });
});

