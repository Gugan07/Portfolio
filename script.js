// Typed text effect
const roles = ['Full-Stack Developer', 'MERN Stack Engineer', 'AI Enthusiast', 'Problem Solver'];
let roleIndex = 0, charIndex = 0, isDeleting = false;

function type() {
  const target = document.getElementById('typed-text');
  const current = roles[roleIndex];
  target.textContent = isDeleting ? current.substring(0, charIndex--) : current.substring(0, charIndex++);
  if (!isDeleting && charIndex === current.length + 1) { isDeleting = true; setTimeout(type, 1500); return; }
  if (isDeleting && charIndex < 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(type, 400); return; }
  setTimeout(type, isDeleting ? 60 : 100);
}
type();

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 50 ? 'rgba(10,10,15,0.98)' : 'rgba(10,10,15,0.85)';
});

// Hamburger
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.nav-links').classList.remove('open');
}));

// Scroll fade-in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-category, .project-card, .edu-card, .achievement-card, .cert-item, .timeline-item, .contact-links a').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// Contact form
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = 'linear-gradient(135deg, #22d3ee, #06b6d4)';
  btn.disabled = true;
  setTimeout(() => { btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>'; btn.style.background = ''; btn.disabled = false; e.target.reset(); }, 3000);
}

// Active nav link highlight
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 100;
  sections.forEach(s => {
    const link = document.querySelector(`.nav-links a[href="#${s.id}"]`);
    if (link) link.style.color = scrollY >= s.offsetTop && scrollY < s.offsetTop + s.offsetHeight ? 'var(--accent)' : '';
  });
});
