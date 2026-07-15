// ==========================================================================
// Scroll progress rail
// ==========================================================================
const scrollFill = document.getElementById('scrollFill');
function updateScrollFill(){
  const scrolled = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const pct = height > 0 ? (scrolled / height) * 100 : 0;
  scrollFill.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollFill, { passive: true });
updateScrollFill();

// ==========================================================================
// Mobile menu toggle
// ==========================================================================
const menuBtn = document.getElementById('menuBtn');
const sideNav = document.getElementById('sideNav');

menuBtn.addEventListener('click', () => {
  const isOpen = sideNav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Close mobile menu after tapping a nav link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    sideNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// ==========================================================================
// Active nav link on scroll (IntersectionObserver)
// ==========================================================================
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(section => navObserver.observe(section));

// ==========================================================================
// Reveal-on-scroll for cards and grouped blocks
// ==========================================================================
const revealTargets = document.querySelectorAll(
  '.timeline-card, .section-head, .profile-grid, .skills-grid'
);
revealTargets.forEach(target => target.classList.add('reveal-init'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(target => revealObserver.observe(target));
