document.addEventListener("DOMContentLoaded", () => {
  const entries = [
    {
      start: 2021,
      end: 2024,
      title: "2021 – 2024",
      institution: {
        url: "https://uew.pl/en/",
        name: "Wroclaw University of Economics and Business"
      },
      degree: "B.S. in Finance",
      skills: [
        "Financial Analysis",
        "Modeling",
        "R / VBA"
      ],
      bullets: [
        "Studied finance and business analysis in an international environment",
        "Applied financial modeling and data analysis to business questions",
        "Used Python, R, and VBA for statistical analysis and mathematical modeling in finance"
      ]
    },
    {
      start: 2018,
      end: 2024,
      title: "2018 – 2024",
      institution: { url: "", name: "Freelance" },
      degree: "Full-Stack Developer & Data Specialist",
      skills: [
        "Web Development",
        "Python & SQL",
        "Data Analytics"
      ],
      bullets: [
        "Built web applications and databases for client needs",
        "Used Python and SQL to develop and support data-driven solutions",
        "Analyzed and presented data using tools including Excel, R, Power BI, and Tableau"
      ]
    },
    {
      start: 2024,
      end: 2025,
      title: "2024 – 2025",
      institution: {
        url: "https://nashvillepressing.com/",
        name: "Nashville Record Pressing"
      },
      degree: "Business Systems Specialist",
      skills: [
        "Automation",
        "Software Development",
        "Reporting"
      ],
      bullets: [
        "Connected business and production systems to streamline everyday workflows",
        "Built monitoring and analytics tools for real-time industrial monitoring and automation",
        "Used scripts, APIs, data pipelines, and reporting tools to reduce manual work"
      ]
    },
    {
      start: 2025,
      end: 2026,
      title: "2025 – 2026",
      institution: {
        url: "https://nashvillepressing.com/",
        name: "Nashville Record Pressing"
      },
      degree: "Senior Software Developer & Systems Engineer",
      skills: [
        "Software Leadership",
        "Networking",
        "ERP Systems"
      ],
      bullets: [
        "Led the internal software development team on business and manufacturing initiatives",
        "Improved enterprise and industrial networks with a focus on security and reliability",
        "Advanced the ERP implementation by designing manufacturing workflows and deploying supporting infrastructure"
      ]
    },
    {
      start: 2026,
      end: 9999,
      title: "2026 – Present",
      institution: {
        url: "https://nashvillepressing.com/",
        name: "Nashville Record Pressing"
      },
      degree: "Director of IT",
      skills: [
        "IT Strategy",
        "Infrastructure",
        "Team Leadership"
      ],
      bullets: [
        "Lead technology strategy, IT operations, and team development for a manufacturer with more than 200 employees",
        "Lowered annualized technology costs by more than $150,000 and reduced managed service provider hours by over 75%",
        "Built a security and compliance program aligned with MPA standards and led independent TPN audits",
        "Modernized IT and industrial infrastructure while strengthening internal technical capabilities"
      ]
    }
  ];

  // Order chronologically by start year so overlapping roles read in real time.
  entries.sort((a, b) => a.start - b.start || a.end - b.end);

  const track = document.querySelector("#timeline .timeline-track");
  if (!track) return;

  const PX_PER_YEAR = 56;  // vertical scale so a period's duration is visible
  const MIN_GAP = 22;      // minimum vertical gap between same-side cards
  const currentYear = new Date().getFullYear();
  const resolveEnd = (e) => (e.end >= 9999 ? currentYear + 1 : e.end);
  const minYear = Math.min(...entries.map((e) => e.start));

  const items = entries.map((entry, i) => {
    const side = i % 2 === 0 ? "left" : "right";
    const entryDiv = document.createElement("div");
    entryDiv.className = `timeline-entry ${side}`;

    const instHtml = entry.institution.url
      ? `<a href="${entry.institution.url}" target="_blank" rel="noreferrer noopener"><i>${entry.institution.name}</i></a>`
      : `<i>${entry.institution.name}</i>`;

    const bulletHtml = "<ul>" + entry.bullets.map((b) => `<li>${b}</li>`).join("") + "</ul>";
    const skillsHtml = entry.skills
      .map((skill) => `<span class="timeline-skill">${skill}</span>`)
      .join("");

    entryDiv.innerHTML = `
      <div class="timeline-card theme1" tabindex="0">
        <div class="timeline-card-content">
          <span class="timeline-period">${entry.title}</span>
          <h3 class="timeline-role">${entry.degree}</h3>
          <div class="timeline-org">${instHtml}</div>
          ${bulletHtml}
        </div>
        <div class="timeline-skills" aria-label="Skill highlights">
          <div class="timeline-skill-list">${skillsHtml}</div>
        </div>
      </div>
    `;
    track.appendChild(entryDiv);

    return {
      el: entryDiv,
      card: entryDiv.querySelector(".timeline-card"),
      side,
      start: entry.start,
      end: resolveEnd(entry)
    };
  });

  function layout() {
    // On narrow screens, fall back to the stacked flow layout (CSS-driven).
    if (window.matchMedia("(max-width: 767px)").matches) {
      items.forEach((it) => {
        it.el.style.top = "";
        it.card.style.minHeight = "";
      });
      track.style.height = "";
      return;
    }

    // Duration drives each card's minimum height so overlapping periods
    // physically overlap across the center line; content can still grow taller.
    items.forEach((it) => {
      it.card.style.minHeight = `${(it.end - it.start) * PX_PER_YEAR}px`;
    });

    const bottoms = { left: -Infinity, right: -Infinity };
    let maxBottom = 0;

    items.forEach((it) => {
      let top = (it.start - minYear) * PX_PER_YEAR;
      if (top < bottoms[it.side] + MIN_GAP) top = bottoms[it.side] + MIN_GAP;
      it.el.style.top = `${top}px`;
      const bottom = top + it.el.offsetHeight;
      bottoms[it.side] = bottom;
      if (bottom > maxBottom) maxBottom = bottom;
    });

    track.style.height = `${maxBottom}px`;
  }

  layout();
  window.addEventListener("load", layout);

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layout, 120);
  });
});
