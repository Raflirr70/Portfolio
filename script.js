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

// horizontal track nav + drag
const track = document.getElementById('hscroll');
const step = () => track.firstElementChild.offsetWidth + 28;
document.getElementById('nextBtn').addEventListener('click', () =>
  track.scrollBy({ left: step(), behavior: 'smooth' }));
document.getElementById('prevBtn').addEventListener('click', () =>
  track.scrollBy({ left: -step(), behavior: 'smooth' }));
let down = false, sx = 0, sl = 0;
track.addEventListener('mousedown', e => { down = true; sx = e.clientX; sl = track.scrollLeft; });
addEventListener('mouseup', () => down = false);
addEventListener('mousemove', e => {
  if (!down) return;
  track.scrollLeft = sl - (e.clientX - sx);
});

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