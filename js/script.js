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
  const sections = document.querySelectorAll("[id]");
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

  /* --- Timeline layout --- */
  const timelineEntries = document.querySelectorAll(".timeline-entry");
  const dots = document.querySelectorAll(".timeline-dot");
  if (!timelineEntries.length) return;

  let minYear = Infinity;
  let maxYear = -Infinity;

  timelineEntries.forEach(e => {
    const start = parseFloat(e.dataset.start);
    const end = parseFloat(e.dataset.end);
    if (start < minYear) minYear = start;
    if (end > maxYear) maxYear = end;
  });

  dots.forEach(d => {
    const pos = parseFloat(d.dataset.pos);
    if (pos < minYear) minYear = pos;
    if (pos > maxYear) maxYear = pos;
  });

  const totalYears = maxYear - minYear;
  const timeline = document.getElementById("timeline");

  const pixelsPerYear = 100;
  const containerHeight = totalYears * pixelsPerYear;
  timeline.style.height = `${containerHeight}px`;

  timelineEntries.forEach(e => {
    const start = parseFloat(e.dataset.start);
    const end = parseFloat(e.dataset.end);

    const relStart = (start - minYear) / totalYears;
    const relEnd = (end - minYear) / totalYears;

    const top = relStart * containerHeight;
    const height = (relEnd - relStart) * containerHeight;

    e.style.top = `${top}px`;
    e.style.height = `${height}px`;
  });

  const track = document.querySelector(".timeline-track");

  dots.forEach(dot => {
    const pos = parseFloat(dot.dataset.pos);
    const dir = dot.dataset.dir || "right";
    const relPos = (pos - minYear) / totalYears;
    const top = relPos * containerHeight;

    dot.style.top = `${top}px`;

    const line = document.createElement("div");
    line.classList.add("timeline-line", dir);
    line.style.top = `${top + 6}px`;
    track.appendChild(line);
  });

  if (track) {
    let centerLine = track.querySelector(".timeline-center-line");
    if (!centerLine) {
      centerLine = document.createElement("div");
      centerLine.classList.add("timeline-center-line");
      track.appendChild(centerLine);
    }
    centerLine.style.height = `${containerHeight}px`;
  }
});
