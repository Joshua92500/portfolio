document.addEventListener('DOMContentLoaded', () => {
  const getYearsExperience = (startYear) => new Date().getFullYear() - startYear;

  const skills = [
    { id: 'microsoft-365', name: 'Microsoft 365', startYear: 2024, img: 'static/images/badges/microsoft_365.png', alt: 'Microsoft 365 logo', desc: 'Microsoft 365 administration, Entra ID, Intune, and endpoint management' },
    { id: 'fortinet', name: 'Fortinet', startYear: 2024, img: 'static/images/badges/fortinet.png', alt: 'Fortinet logo', desc: 'Network security, firewall administration, and secure infrastructure operations' },
    { id: 'linux', name: 'Linux', startYear: 2018, img: 'static/images/badges/tux.png', alt: 'Tux Linux logo', desc: 'System administration, server operations, and infrastructure management' },
    { id: 'ifs', name: 'IFS ERP', startYear: 2024, img: 'static/images/badges/ifs.png', alt: 'IFS logo', desc: 'ERP implementation, manufacturing workflows, and system integration' },
    { id: 'python', name: 'Python', startYear: 2018, img: 'static/images/badges/Python_badge.png', alt: 'Python logo', desc: 'Backend web development, data science, pipelines, scripting, and more' },
    { id: 'r', name: 'R', startYear: 2021, img: 'static/images/badges/R_badge.png', alt: 'R logo', desc: 'Statistical analysis, data visualizations, financial modeling' },
    { id: 'cobol', name: 'COBOL', startYear: 2026, img: 'static/images/badges/cobol_badge.png', alt: 'COBOL language', desc: 'Legacy systems, business applications, and mainframe development' },
    { id: 'csharp', name: 'C#', startYear: 2025, img: 'static/images/badges/CSharp_badge.png', alt: 'C# language', desc: 'Multiplatform app development with .NET MAUI' },
    { id: 'c', name: 'C', startYear: 2025, img: 'static/images/badges/C_badge.png', alt: 'C language', desc: 'Embedded systems, low-level utilities, and performance-focused code' },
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

  const realCount = skills.length;

  function buildSlide(skill, cloned) {
    const li = document.createElement('article');
    li.className = 'skill-slide';
    li.setAttribute('role', cloned ? 'presentation' : 'listitem');
    if (cloned) li.setAttribute('aria-hidden', 'true');
    li.innerHTML = `
      <img src="${skill.img}" alt="${cloned ? '' : (skill.alt || skill.name)}" loading="lazy" />
      <div class="skill-years">${skill.yearsDisplay} Year${skill.yearsDisplay === '<1' ? '' : skill.years === 1 ? '' : 's'}</div>
      <h3>${skill.name}</h3>
      <p>${skill.desc}</p>
    `;
    return li;
  }

  // Three copies: [clones][real][clones]. We live in the middle copy and
  // silently recenter after each transition so the loop never snaps.
  [...skills, ...skills, ...skills].forEach((skill, i) => {
    track.appendChild(buildSlide(skill, i < realCount || i >= realCount * 2));
  });

  const slides = Array.from(track.querySelectorAll('.skill-slide'));

  // Start centered on the first real slide in the middle copy.
  let currentIndex = realCount;

  function updateNote() {
    const s = skills[currentIndex % realCount];
    const yearText = s.yearsDisplay === '<1' ? '<1 year' : `${s.years} year${s.years === 1 ? '' : 's'}`;
    note.textContent = `${s.name} — ${yearText}`;
  }

  function positionTo(index, animate) {
    currentIndex = index;

    const slide = slides[currentIndex];
    const centerX = (slide.offsetLeft + slide.offsetWidth / 2) - (viewport.clientWidth / 2);

    if (!animate) track.style.transition = 'none';
    track.style.transform = `translateX(${-centerX}px)`;

    slides.forEach((s, i) => s.classList.toggle('center', i === currentIndex));
    updateNote();

    if (!animate) {
      // Force reflow so the jump applies before transitions are restored.
      void track.offsetHeight;
      track.style.transition = '';
    }
  }

  // After a move lands in a clone copy, jump to the identical middle slide.
  track.addEventListener('transitionend', (ev) => {
    if (ev.propertyName !== 'transform') return;
    if (currentIndex < realCount) {
      positionTo(currentIndex + realCount, false);
    } else if (currentIndex >= realCount * 2) {
      positionTo(currentIndex - realCount, false);
    }
  });

  const move = (delta) => positionTo(currentIndex + delta, true);

  prevBtn.addEventListener('click', () => move(-1));
  nextBtn.addEventListener('click', () => move(1));

  viewport.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      move(-1);
    } else if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      move(1);
    }
  });

  slides.forEach((s, i) => s.addEventListener('click', () => positionTo(i, true)));

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => positionTo(currentIndex, false), 120);
  });

  // Recenter once images have loaded and their widths are final.
  window.addEventListener('load', () => positionTo(currentIndex, false));

  requestAnimationFrame(() => positionTo(currentIndex, false));
});