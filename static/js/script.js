document.addEventListener("DOMContentLoaded", () => {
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
