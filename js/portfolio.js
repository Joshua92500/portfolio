/* ============================================================
   Portfolio Registry & Renderer
   ============================================================
   HOW TO USE:
   1. Add project to PROJECTS array below
   2. Drop thumbnail in images/portfolio/
   3. Assign priority (1 = highest) and tags
   4. Layout auto-renders by priority

   LAYOUT_SLOTS controls which grid area each priority maps to.
   Swap slot assignments to rearrange without touching CSS.
   ============================================================ */

const PROJECTS = [
    // {
    //     id: "example-project",
    //     title: "Example Project",
    //     subtitle: "Short tagline",
    //     thumbnail: "images/portfolio/example.png",
    //     tags: ["industrial", "fullstack"],
    //     priority: 1,
    //     link: "#"
    // },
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
