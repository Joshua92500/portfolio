document.addEventListener("DOMContentLoaded", () => {
  const circles = [
    { pos: 0, dir: "right" },
    { pos: 1, dir: "left" },
    { pos: 3, dir: "right" },
    { pos: 6, dir: "right" },
    { pos: 9, dir: "right" }
  ];

  const entries = [
    {
      side: "left",
      start: 1,
      end: 3,
      title: "2021 – 2024",
      institution: {
        url: "https://uew.pl/en/",
        name: "Wroclaw University of Economics and Business"
      },
      degree: "B.S. in Finance",
      bullets: [
        "Studied finance and business analysis in an international setting",
        "Developed proficiency in financial modeling and data analysis",
        "Applied programming skills using R and VBA for financial solutions"
      ]
    },
    {
      side: "right",
      start: 0,
      end: 3,
      title: "2018 – 2024",
      institution: { url: "", name: "Freelance" },
      degree: "Full Stack Engineer & Data Specialist",
      bullets: [
        "Developed full-stack web apps using Python, SQL, etc.",
        "Conducted data analysis with Excel, Python, R, Power BI, and Tableau",
        "Designed and managed databases with complex SQL querying"
      ]
    },
    {
      side: "right",
      start: 3,
      end: 6,
      title: "2024 – 2025",
      institution: {
        url: "https://nashvillepressing.com/",
        name: "Nashville Record Pressing"
      },
      degree: "Business Systems Specialist",
      bullets: [
        "Developed proprietary software for real-time industrial monitoring and automation",
        "Built and integrated data pipelines and reporting systems with Python, R, and Power BI",
        "Automated workflows and improved accuracy through scripting, custom-built processes, and API integration"
      ]
    },
    {
      side: "right",
      start: 6,
      end: 9,
      title: "2025 – 2026",
      institution: {
        url: "https://nashvillepressing.com/",
        name: "Nashville Record Pressing"
      },
      degree: "Systems Engineer",
      bullets: [
        "Lead software development initiatives for manufacturing workflows",
        "Managed and grew a software development team to deliver custom solutions",
        "Developed cross-platform applications and ERP integrations",
        "Optimized IT infrastructure, streamlining operations and reducing costs"
      ]
    },
    {
      side: "right",
      start: 9,
      end: 12,
      title: "2026 – Present",
      institution: {
        url: "https://nashvillepressing.com/",
        name: "Nashville Record Pressing"
      },
      degree: "Director of IT",
      bullets: [
        "Set the technology strategy and roadmap for manufacturing, business, and data systems",
        "Lead the IT and software engineering organization, mentoring engineers and building high-performing teams",
        "Own enterprise architecture across ERP, industrial control, and analytics platforms",
        "Partner with executive leadership to align technology investments with company growth and operational goals"
      ]
    }
  ];

  const track = document.querySelector("#timeline .timeline-track");
  if (!track) return;

  circles.forEach(({ pos, dir }) => {
    const dot = document.createElement("div");
    dot.className = "timeline-dot";
    dot.dataset.pos = pos;
    dot.dataset.dir = dir;
    track.appendChild(dot);
  });

  entries.forEach((entry) => {
    const entryDiv = document.createElement("div");
    entryDiv.className = `timeline-entry ${entry.side} theme1`;
    entryDiv.dataset.start = entry.start;
    entryDiv.dataset.end = entry.end;

    let instHtml = entry.institution.url ?
      `<a href="${entry.institution.url}"><i>${entry.institution.name}</i></a><br />`
      : `<i>${entry.institution.name}</i><br />`;

    let bulletHtml = "<ul>" + entry.bullets.map((b) => `<li>${b}</li>`).join("") + "</ul>";

    entryDiv.innerHTML = `
      <strong>${entry.title}</strong><br />
      ${instHtml}
      ${entry.degree}<br /><br />
      ${bulletHtml}
    `;
    track.appendChild(entryDiv);
  });

  const entriesDom = track.querySelectorAll(".timeline-entry");
  const dotsDom = track.querySelectorAll(".timeline-dot");

  if (entriesDom.length || dotsDom.length) {
    let minYear = Infinity,
      maxYear = -Infinity;
    entriesDom.forEach((e) => {
      const start = parseFloat(e.dataset.start);
      const end = parseFloat(e.dataset.end);
      if (!isNaN(start) && start < minYear) minYear = start;
      if (!isNaN(end) && end > maxYear) maxYear = end;
    });
    dotsDom.forEach((d) => {
      const pos = parseFloat(d.dataset.pos);
      if (!isNaN(pos) && pos < minYear) minYear = pos;
      if (!isNaN(pos) && pos > maxYear) maxYear = pos;
    });

    const totalYears = maxYear - minYear;
    const pixelsPerYear = 100;
    const containerHeight = totalYears * pixelsPerYear;

    document.getElementById("timeline").style.height = containerHeight + "px";

    entriesDom.forEach((e) => {
      const start = parseFloat(e.dataset.start);
      const end = parseFloat(e.dataset.end);
      const relStart = (start - minYear) / totalYears;
      const relEnd = (end - minYear) / totalYears;
      const top = relStart * containerHeight;
      const height = (relEnd - relStart) * containerHeight;
      e.style.top = `${top}px`;
      e.style.height = `${height}px`;
    });

    dotsDom.forEach((dot) => {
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

    let centerLine = track.querySelector(".timeline-center-line");
    if (!centerLine) {
      centerLine = document.createElement("div");
      centerLine.classList.add("timeline-center-line");
      track.appendChild(centerLine);
    }
    centerLine.style.height = `${containerHeight}px`;
  }
});
