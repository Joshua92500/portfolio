/* ============================================================
   Portfolio Registry & Renderer
   ============================================================
   HOW TO USE:
   1. Add project to PROJECTS array below
   2. Drop thumbnail in static/images/portfolio/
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
        thumbnail: "static/images/portfolio/wonhee.gif",
        tags: ["industrial", "embedded"],
        priority: 1,
        link: "#"
    },
    {
        id: "loan-amortization-cobol",
        title: "Loan Amortization in COBOL",
        subtitle: "COBOL implementation of a loan amortization schedule generator",
        thumbnail: "static/images/portfolio/amortization_thumbnail.png",
        tags: ["finance", "business", "models", "legacy"],
        priority: 4,
        link: "https://github.com/Joshua92500/loan-amortization-cobol"
    },
    {
        id: "sodalis",
        title: "Sodalis",
        subtitle: "AI Terminal Companion",
        thumbnail: "static/images/portfolio/wonhee.gif",
        tags: ["ai", "fullstack"],
        priority: 2,
        link: "https://github.com/Joshua92500/sodalis"
    },
    {
        id: "mqtt-publisher-c",
        title: "MQTT Publisher in C",
        subtitle: "Lightweight GPIO reader publishing to MQTT broker using libgpiod and libmosquitto",
        thumbnail: "static/images/portfolio/mqtt_c_thumbnail.png",
        tags: ["industrial", "embedded", "iot"],
        priority: 6,
        link: "https://github.com/Joshua92500/mqtt-publisher-c"
    },
    {
        id: "md5-hasher-assembly",
        title: "MD5 Hasher in Assembly",
        subtitle: "x86-64 Assembly implementation of the MD5 hashing algorithm for Linux",
        thumbnail: "static/images/portfolio/md5_asm_thumbnail.png",
        tags: ["embedded", "cryptography", "legacy"],
        priority: 3,
        link: "https://github.com/Joshua92500/md5-hasher-asm"
    },
    {
        id: "portfolio-var-model",
        title: "Portfolio VaR Model",
        subtitle: "Monte Carlo Value at Risk (VaR) simulation for stock portfolios",
        thumbnail: "static/images/portfolio/var_thumbnail.png",
        tags: ["finance", "statistics", "models"],
        priority: 5,
        link: "https://github.com/Joshua92500/portfolio-var-model"
    },
    {
        id: "josh-halls-service-center",
        title: "Josh Hall's Service Center",
        subtitle: "Full-featured Django web application for managing auto service center operations",
        thumbnail: "static/images/portfolio/jhsc_thumbnail.png",
        tags: ["fullstack", "web", "business"],
        priority: 5,
        link: "https://github.com/Joshua92500/josh-halls-service-center"
    },
];

/*  LAYOUT_SLOTS — maps priority rank -> grid area name
    Reorder these to move projects around the grid.
    gridArea values must match CSS grid-template-areas.

    Default layout:
    ┌──────────┬────────────────┬──────────┐
    │ top-left │                │          │
    │──────────│    featured    │ side-tall│
    │ bot-left │                │          │
    └──────────┴────────────────┴──────────┘
    Priority 1 -> featured  (large center)
    Priority 2 -> side-tall (tall right)
    Priority 3 -> top-left  (small top-left)
    Priority 4 -> bot-left  (small bot-left)
*/
const LAYOUT_SLOTS = [
    { gridArea: "featured",  priorityRank: 1 },
    { gridArea: "side-tall", priorityRank: 2 },
    { gridArea: "top-left",  priorityRank: 3 },
    { gridArea: "bot-left",  priorityRank: 4 },
];

/* ---- State ---- */
let activeFilter = "all";

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
    renderPortfolio();
    bindFilters();
});

/* ---- Render ---- */
function renderPortfolio() {
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const filtered = activeFilter === "all"
        ? [...PROJECTS]
        : PROJECTS.filter(p => p.tags.includes(activeFilter));

    // Sort by priority ascending (1 = top)
    filtered.sort((a, b) => a.priority - b.priority);

    // Map sorted projects to layout slots
    LAYOUT_SLOTS.forEach((slot, i) => {
        const project = filtered[i];
        const card = createCard(project, slot.gridArea);
        grid.appendChild(card);
    });
}

function createCard(project, gridArea) {
    const card = document.createElement("div");
    card.className = "portfolio-card";
    card.style.gridArea = gridArea;

    if (!project) {
        card.classList.add("portfolio-card--empty");
        card.innerHTML = `<span class="portfolio-empty-label">Coming Soon</span>`;
        return card;
    }

    card.dataset.id = project.id;
    card.dataset.tags = project.tags.join(",");

    const isLarge = gridArea === "featured";

    card.innerHTML = `
        <a href="${encodeURI(project.link || '#')}" class="portfolio-card__link" ${project.link && project.link !== '#' ? 'target="_blank" rel="noreferrer noopener"' : ''}>
            <img
                class="portfolio-card__img"
                src="${encodeURI(project.thumbnail)}"
                alt="${project.title}"
                loading="lazy" />
            <div class="portfolio-card__overlay">
                <h3 class="portfolio-card__title">${project.title}</h3>
                ${project.subtitle ? `<p class="portfolio-card__subtitle">${project.subtitle}</p>` : ""}
                <div class="portfolio-card__tags">
                    ${project.tags.map(t => `<span class="portfolio-tag">${t}</span>`).join("")}
                </div>
            </div>
        </a>
    `;

    return card;
}

/* ---- Filters ---- */
function bindFilters() {
    const btns = document.querySelectorAll(".portfolio-filter");
    btns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            btns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeFilter = btn.dataset.filter;
            renderPortfolio();
        });
    });
}
