// progress bar
const pBar = document.getElementById('progress');
addEventListener('scroll', () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  pBar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
}, { passive: true });

// reveal on scroll
const io = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      e.target.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.w);
      io.unobserve(e.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// four-project carousel with automatic highlight
const track = document.getElementById('hscroll');
const originalProjects = [...track.querySelectorAll('.proj')];
const clonedProjects = originalProjects.slice(0, 4).map(project => {
  const clone = project.cloneNode(true);
  clone.classList.add('in', 'project-clone');
  clone.setAttribute('aria-hidden', 'true');
  clone.tabIndex = -1;
  return clone;
});
track.append(...clonedProjects);
const projects = [...originalProjects, ...clonedProjects];
const isMobileProjectLayout = matchMedia('(max-width: 600px)');
const dotsContainer = document.getElementById('portfolio-dots');
const projectDots = originalProjects.map((project, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Tampilkan project ${index + 1}: ${project.querySelector('h3').textContent}`);
  dot.addEventListener('click', () => scrollToProject(index));
  dotsContainer.append(dot);
  return dot;
});
let activeProjectIndex = 0;
let wrapTimer;
let autoTimer;
let portfolioVisible = false;
const scheduleAutoAdvance = () => {
  clearTimeout(autoTimer);
  if (!isMobileProjectLayout.matches && portfolioVisible) autoTimer = setTimeout(() => advanceProject(), 10000);
};
const setActiveProject = index => {
  activeProjectIndex = index;
  projects.forEach((project, i) => {
    const visible = isMobileProjectLayout.matches ? i < originalProjects.length : i >= index && i < index + 4;
    project.classList.toggle('is-highlight', i === index);
    project.classList.toggle('is-dim', !isMobileProjectLayout.matches && i !== index);
    project.classList.toggle('is-hidden', !visible);
  });
  projectDots.forEach((dot, i) => {
    const active = i === index % originalProjects.length;
    dot.classList.toggle('active', active);
    if (active) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
};
const currentProject = () => {
  const start = track.getBoundingClientRect().left + parseFloat(getComputedStyle(track).scrollPaddingLeft);
  return projects.reduce((best, project, index) =>
    Math.abs(project.getBoundingClientRect().left - start) < Math.abs(projects[best].getBoundingClientRect().left - start) ? index : best, 0);
};
const scrollToProject = index => {
  const next = (index + projects.length) % projects.length;
  setActiveProject(next);
  const target = projects[next];
  const trackLeft = track.getBoundingClientRect().left;
  const leftInset = parseFloat(getComputedStyle(track).scrollPaddingLeft);
  const targetLeft = track.scrollLeft + target.getBoundingClientRect().left - trackLeft - leftInset;
  track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  clearTimeout(wrapTimer);
  if (next >= originalProjects.length) {
    wrapTimer = setTimeout(() => {
      track.scrollLeft = 0;
      setActiveProject(0);
    }, 650);
  }
  scheduleAutoAdvance();
};
const advanceProject = () => scrollToProject(activeProjectIndex + 1);
setActiveProject(0);
const portfolioObserver = new IntersectionObserver(([entry]) => {
  portfolioVisible = entry.isIntersecting;
  if (portfolioVisible) scheduleAutoAdvance();
  else clearTimeout(autoTimer);
}, { threshold: .15 });
portfolioObserver.observe(document.getElementById('portfolio'));
let scrollSync;
track.addEventListener('scroll', () => {
  clearTimeout(scrollSync);
  scrollSync = setTimeout(() => {
    setActiveProject(currentProject());
    scheduleAutoAdvance();
  }, 120);
}, { passive: true });
let down = false, dragged = false, suppressClick = false, sx = 0, sl = 0;
track.addEventListener('mousedown', event => {
  if (event.button !== 0) return;
  down = true;
  dragged = false;
  sx = event.clientX;
  sl = track.scrollLeft;
});
addEventListener('mouseup', () => {
  if (!down) return;
  down = false;
  track.classList.remove('is-dragging');
  if (dragged) {
    suppressClick = true;
    setTimeout(() => suppressClick = false, 0);
  }
});
addEventListener('mousemove', event => {
  if (!down) return;
  const dx = event.clientX - sx;
  if (Math.abs(dx) > 5) {
    dragged = true;
    track.classList.add('is-dragging');
  }
  if (dragged) track.scrollLeft = sl - dx;
});
projects.forEach((project, index) => project.addEventListener('click', event => {
  if (isMobileProjectLayout.matches) return;
  if (suppressClick) {
    event.preventDefault();
    suppressClick = false;
  } else if (index !== activeProjectIndex) {
    event.preventDefault();
    scrollToProject(index);
  }
}));

// stacked photo: click cycles layers, rebuild dots
const storyStacks = () => document.querySelectorAll('.story-row .stack');
const buildDots = () => {
  storyStacks().forEach(st => {
    const dots = st.querySelector('.s-dots');
    const n = st.querySelectorAll('.sl').length;
    dots.innerHTML = '';
    for (let i = 0; i < n; i++) dots.insertAdjacentHTML('beforeend', `<i class="${i===0?'on':''}"></i>`);
  });
};
buildDots();
const cycle = st => {
  const row = st.closest('.story-row');
  const sls = st.querySelectorAll('.sl');
  const dots = st.querySelectorAll('.s-dots i');
  const slides = row ? row.querySelectorAll('.s-t-slide') : [];
  const cur = [...sls].findIndex(s => s.classList.contains('active'));
  const next = (cur + 1) % sls.length;
  sls.forEach((s, i) => s.classList.toggle('active', i === next));
  dots.forEach((d, i) => d.classList.toggle('on', i === next));
  slides.forEach((t, i) => t.classList.toggle('active', i === next));
};
storyStacks().forEach(st => st.addEventListener('click', () => cycle(st)));

// experience tabs
const experienceTabs = [...document.querySelectorAll('.experience-tab')];
const activateExperienceTab = (tab, focus = false) => {
  experienceTabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle('active', active);
    item.setAttribute('aria-selected', active);
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
  if (focus) tab.focus();
};
experienceTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateExperienceTab(tab));
  tab.addEventListener('keydown', event => {
    const last = experienceTabs.length - 1;
    const next = event.key === 'ArrowRight' ? (index + 1) % experienceTabs.length
      : event.key === 'ArrowLeft' ? (index + last) % experienceTabs.length
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last : -1;
    if (next < 0) return;
    event.preventDefault();
    activateExperienceTab(experienceTabs[next], true);
  });
});

// certificate template preview
const certDialog = document.getElementById('cert-dialog');
document.querySelectorAll('.cert-open').forEach(button => button.addEventListener('click', () => {
  document.getElementById('cert-dialog-title').textContent = button.dataset.certTitle;
  document.body.classList.add('cert-dialog-open');
  certDialog.showModal();
}));
certDialog.querySelector('.cert-dialog-close').addEventListener('click', () => certDialog.close());
certDialog.addEventListener('close', () => document.body.classList.remove('cert-dialog-open'));
certDialog.addEventListener('click', event => {
  if (event.target === certDialog) certDialog.close();
});

// blog search and category filters
const blogSearch = document.getElementById('blog-search');
const blogItems = [...document.querySelectorAll('[data-blog-item]')];
const blogCategoryButtons = [...document.querySelectorAll('[data-blog-category]')];
const blogResultCount = document.getElementById('blog-result-count');
const blogEmpty = document.getElementById('blog-empty');
let activeBlogCategory = 'all';
const filterBlog = () => {
  const query = blogSearch.value.trim().toLowerCase();
  let visible = 0;
  blogItems.forEach(item => {
    const categoryMatch = activeBlogCategory === 'all' || item.dataset.category.split(' ').includes(activeBlogCategory);
    const searchMatch = item.textContent.toLowerCase().includes(query);
    item.hidden = !(categoryMatch && searchMatch);
    if (!item.hidden) visible++;
  });
  blogResultCount.textContent = `${String(visible).padStart(2, '0')} tulisan`;
  blogEmpty.hidden = visible > 0;
};
blogSearch.addEventListener('input', filterBlog);
blogItems.forEach(item => {
  item.tabIndex = 0;
  item.setAttribute('role', 'button');
  item.setAttribute('aria-pressed', 'false');
  item.addEventListener('click', () => {
    blogItems.forEach(card => {
      const selected = card === item;
      card.classList.toggle('selected', selected);
      card.setAttribute('aria-pressed', String(selected));
    });
  });
  item.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      item.click();
    }
  });
});
blogCategoryButtons.forEach(button => button.addEventListener('click', () => {
  activeBlogCategory = button.dataset.blogCategory;
  blogCategoryButtons.forEach(item => item.classList.toggle('active', item === button));
  filterBlog();
}));
filterBlog();

// Highlight navigation item for section crossing viewport center
const sectionNav = [...document.querySelectorAll('nav a[href^="#"]')]
  .map(link => ({ link, section: document.querySelector(link.getAttribute('href')) }))
  .filter(entry => entry.section);
const navObserver = new IntersectionObserver(entries => {
  const current = entries.filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!current) return;
  sectionNav.forEach(({ link, section }) => {
    const active = section === current.target;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
sectionNav.forEach(({ section }) => navObserver.observe(section));