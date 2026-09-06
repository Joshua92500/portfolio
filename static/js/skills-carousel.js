document.addEventListener('DOMContentLoaded', () => {
  const getYearsExperience = (startYear) => new Date().getFullYear() - startYear;

  const skills = [
    { id: 'office', name: 'Office', startYear: 2018, img: 'static/images/badges/Office_badge.png', alt: 'Office badge', desc: 'Power Automate, Excel VBA Spreadsheets, DAX, Power BI, Power Apps, and more' },
    { id: 'python', name: 'Python', startYear: 2018, img: 'static/images/badges/Python_badge.png', alt: 'Python logo', desc: 'Backend web development, data science, pipelienes, scripting, and more' },
    { id: 'linux', name: 'Linux', startYear: 2018, img: 'static/images/badges/tux.png', alt: 'Tux Linux logo', desc: 'System administration, server operations, and infrastructure management' },
    { id: 'r', name: 'R', startYear: 2021, img: 'static/images/badges/R_badge.png', alt: 'R logo', desc: 'Statistical analysis, data visualizations, financial modeling' },
    { id: 'fortinet', name: 'Fortinet', startYear: 2024, img: 'static/images/badges/fortinet.png', alt: 'Fortinet logo', desc: 'Network security, firewall administration, and secure infrastructure operations' },
    { id: 'csharp', name: 'C#', startYear: 2025, img: 'static/images/badges/CSharp_badge.png', alt: 'C# language', desc: 'Multiplatform app development with .NET MAUI' },
    { id: 'c', name: 'C', startYear: 2025, img: 'static/images/badges/C_badge.png', alt: 'C language', desc: 'Embedded systems, low-level utilities, and performance-focused code' },
    { id: 'cobol', name: 'COBOL', startYear: 2026, img: 'static/images/badges/cobol_badge.png', alt: 'COBOL language', desc: 'Legacy systems, business applications, and mainframe development' },
    // add more skills here
  ].map(skill => {
    const years = getYearsExperience(skill.startYear);
    return { ...skill, years, yearsDisplay: years < 1 ? '<1' : years };
  });

  const track = document.getElementById('skills-carousel');
  const prevBtn = document.getElementById('skill-prev');
  const nextBtn = document.getElementById('skill-next');
  const note = document.getElementById('skills-note');
  const viewport = document.querySelector('.carousel-viewport');

  if (!track || !prevBtn || !nextBtn) return;

  skills.forEach((s, idx) => {
    const li = document.createElement('article');
    li.className = 'skill-slide';
    li.setAttribute('data-index', idx);
    li.setAttribute('role', 'listitem');
    li.innerHTML = `
      <img src="${s.img}" alt="${s.alt || s.name}" loading="lazy" />
      <div class="skill-years">${s.yearsDisplay} Year${s.yearsDisplay === '<1' ? '' : s.years === 1 ? '' : 's'}</div>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
    `;
    track.appendChild(li);
  });

  // State
  let currentIndex = 0;

  // Helpers
  const slides = Array.from(track.querySelectorAll('.skill-slide'));
  const slideCount = slides.length;

  function updateNote() {
    const s = skills[currentIndex];
    const yearText = s.yearsDisplay === '<1' ? '<1 year' : `${s.years} year${s.years === 1 ? '' : 's'}`;
    note.textContent = `${s.name} — ${yearText}`;
  }

  function showIndex(index) {
    currentIndex = ((index % slideCount) + slideCount) % slideCount;

    const viewportWidth = viewport.clientWidth;
    const slide = slides[currentIndex];
    const slideLeft = slide.offsetLeft;
    const slideWidth = slide.offsetWidth;

    const centerX = (slideLeft + (slideWidth / 2)) - (viewportWidth / 2);
    track.style.transform = `translateX(${ -centerX }px)`;

    slides.forEach((s, i) => s.classList.toggle('center', i === currentIndex));

    updateNote();
  }

  // Movement arrows
  prevBtn.addEventListener('click', () => showIndex(currentIndex - 1));
  nextBtn.addEventListener('click', () => showIndex(currentIndex + 1));

  // Keyboard navigation
  viewport.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      showIndex(currentIndex - 1);
    } else if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      showIndex(currentIndex + 1);
    }
  });

  // Center a clicked slide
  slides.forEach((s, i) => {
    s.addEventListener('click', () => showIndex(i));
  });

  // Resize handler to re-center on viewport size changes
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => showIndex(currentIndex), 120);
  });

  // Initialize position
  requestAnimationFrame(() => showIndex(1));
});