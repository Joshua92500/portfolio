/* ============================================================
   Projects Registry & Renderer
   ============================================================
   HOW TO USE:
   1. Add project to PROJECTS array below
   2. Drop thumbnail in static/images/projects/
   3. Assign priority (1 = highest) and tags
   4. Layout auto-renders by priority

   LAYOUT_SLOTS controls which grid area each priority maps to.
   Swap slot assignments to rearrange without touching CSS.
   ============================================================ */

const PROJECTS = [
    {
        id: "machine-monitor",
        title: "Machine Monitor",
        subtitle: "Live machine telemetry and status tracking using OPC UA protocol",
        thumbnail: "static/images/projects/wonhee.gif",
        tags: ["industrial", "embedded"],
        priority: 1,
        link: "#"
    },
    {
        id: "loan-amortization-cobol",
        title: "Loan Amortization in COBOL",
        subtitle: "COBOL implementation of a loan amortization schedule generator",
        thumbnail: "static/images/projects/amortization_thumbnail.png",
        tags: ["finance", "business", "models", "legacy"],
        priority: 4,
        link: "https://github.com/Joshua92500/loan-amortization-cobol"
    },
    {
        id: "sodalis",
        title: "Sodalis",
        subtitle: "AI Terminal Companion",
        thumbnail: "static/images/projects/sodalis_thumbnail.png",
        tags: ["ai", "fullstack"],
        priority: 2,
        link: "https://github.com/Joshua92500/sodalis"
    },
    {
        id: "mqtt-publisher-c",
        title: "MQTT Publisher in C",
        subtitle: "Lightweight GPIO reader publishing to MQTT broker using libgpiod and libmosquitto",
        thumbnail: "static/images/projects/mqtt_c_thumbnail.png",
        tags: ["industrial", "embedded", "iot"],
        priority: 6,
        link: "https://github.com/Joshua92500/mqtt-publisher-c"
    },
    {
        id: "md5-hasher-assembly",
        title: "MD5 Hasher in Assembly",
        subtitle: "x86-64 Assembly implementation of the MD5 hashing algorithm for Linux",
        thumbnail: "static/images/projects/md5_asm_thumbnail.png",
        tags: ["embedded", "cryptography", "legacy"],
        priority: 3,
        link: "https://github.com/Joshua92500/md5-hasher-asm"
    },
    {
        id: "portfolio-var-model",
        title: "Portfolio VaR Model",
        subtitle: "Monte Carlo Value at Risk (VaR) simulation for stock portfolios",
        thumbnail: "static/images/projects/var_thumbnail.png",
        tags: ["finance", "statistics", "models"],
        priority: 5,
        link: "https://github.com/Joshua92500/portfolio-var-model"
    },
    {
        id: "josh-halls-service-center",
        title: "Josh Hall's Service Center",
        subtitle: "Full-featured Django web application for managing auto service center operations",
        thumbnail: "static/images/projects/jhsc_thumbnail.png",
        tags: ["fullstack", "web", "business"],
        priority: 5,
        link: "https://github.com/Joshua92500/josh-halls-service-center"
    },
    {
        id: "guidance-system-simulation",
        title: "Guidance System Simulation",
        subtitle: "Simulated guidance system for autonomous vehicles using Python",
        thumbnail: "static/images/projects/guidance_system_thumbnail.gif",
        tags: ["simulation", "models", "oop", "ai"],
        priority: 1,
        link: "https://github.com/Joshua92500/guidance-system-simulation"
    },
    {
        id: "quantitative-strategy-modeler",
        title: "Quantitative Strategy Modeler",
        subtitle: "Tool for modeling and backtesting quantitative trading strategies",
        thumbnail: "static/images/projects/quantitative_strategy_modeler_thumbnail.png",
        tags: ["finance", "models", "oop", "ai"],
        priority: 1,
        link: "https://github.com/Joshua92500/quantitative-strategy-modeler"
    },
];

const LAYOUT_SLOTS = [
    { gridArea: "featured",  priorityRank: 1 },
    { gridArea: "side-tall", priorityRank: 2 },
    { gridArea: "top-left",  priorityRank: 3 },
    { gridArea: "bot-left",  priorityRank: 4 },
];

let activeFilter = "all";

document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
    bindFilters();
});

function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const filtered = activeFilter === "all"
        ? [...PROJECTS]
        : PROJECTS.filter(p => p.tags.includes(activeFilter));

    filtered.sort((a, b) => a.priority - b.priority);

    LAYOUT_SLOTS.forEach((slot, i) => {
        const project = filtered[i];
        const card = createCard(project, slot.gridArea);
        grid.appendChild(card);
    });
}

function createCard(project, gridArea) {
    const card = document.createElement("div");
    card.className = "projects-card";
    card.style.gridArea = gridArea;

    if (!project) {
        card.classList.add("projects-card--empty");
        card.innerHTML = `<span class="projects-empty-label">Coming Soon</span>`;
        return card;
    }

    card.dataset.id = project.id;
    card.dataset.tags = project.tags.join(",");

    card.innerHTML = `
        <a href="${encodeURI(project.link || '#')}" class="projects-card__link" ${project.link && project.link !== '#' ? 'target="_blank" rel="noreferrer noopener"' : ''}>
            <img
                class="projects-card__img"
                src="${encodeURI(project.thumbnail)}"
                alt="${project.title}"
                loading="lazy" />
            <div class="projects-card__overlay">
                <h3 class="projects-card__title">${project.title}</h3>
                ${project.subtitle ? `<p class="projects-card__subtitle">${project.subtitle}</p>` : ""}
                <div class="projects-card__tags">
                    ${project.tags.map(t => `<span class="project-tag">${t}</span>`).join("")}
                </div>
            </div>
        </a>
    `;

    return card;
}

function bindFilters() {
    const btns = document.querySelectorAll(".projects-filter");
    btns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            btns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.dataset.filter;
            renderProjects();
        });
    });
}
