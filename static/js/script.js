document.addEventListener("DOMContentLoaded", () => {
  const pointerEffects = document.createElement("div");
  pointerEffects.className = "pointer-effects";
  pointerEffects.setAttribute("aria-hidden", "true");
  const revealContent = document.querySelector(".reveal-content");
  (revealContent || document.body).prepend(pointerEffects);

  let pointerFrame;
  const updatePointerPosition = event => {
    if (pointerFrame) cancelAnimationFrame(pointerFrame);
    pointerFrame = requestAnimationFrame(() => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
      pointerEffects.classList.add("is-active");
      pointerFrame = null;
    });
  };

  document.addEventListener("pointermove", updatePointerPosition, { passive: true });
  document.addEventListener("pointerleave", () => {
    pointerEffects.classList.remove("is-active");
  });

  /* --- Nav active-state toggle --- */
  const navLinks = document.querySelectorAll("#navCollapse .nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  /* --- Scroll-spy: highlight nav link matching visible section --- */
  const sections = document.querySelectorAll("#skills, #projects");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const match = document.querySelector(`#navCollapse .nav-link[href="#${id}"]`);
        if (match) {
          navLinks.forEach(l => l.classList.remove("active"));
          match.classList.add("active");
        }
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach(s => observer.observe(s));
});
