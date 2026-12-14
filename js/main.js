/* ============================================================
   PORTFOLIO MAIN SCRIPT
   ============================================================ */

// ---------- MOBILE NAV ----------
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

// Close nav when a link is clicked (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  });
});

// ---------- NAVBAR SCROLL EFFECT ----------
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 50
    ? 'rgba(10, 10, 26, 0.95)'
    : 'rgba(10, 10, 26, 0.75)';
});

// ---------- PROJECT MODAL ----------
const modal = document.getElementById('projectModal');
const iframe = document.getElementById('projectFrame');

function openProject(fileName) {
  iframe.src = fileName;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProject() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  iframe.src = '';
  document.body.style.overflow = '';
}

// Close when clicking backdrop
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeProject();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeProject();
  }
});

// Keyboard activation for project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});

// Expose to global (used in inline onclick)
window.openProject = openProject;
window.closeProject = closeProject;

// ---------- CONTACT FORM ----------
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all fields.';
    formStatus.className = 'form-status error';
    return;
  }

  // For now, we simulate success.
  // To make this real, sign up at https://formspree.io and replace the action.
  // Or use mailto as a fallback.
  formStatus.textContent = 'Thanks! Your message has been noted. I will reach out soon.';
  formStatus.className = 'form-status success';
  contactForm.reset();

  setTimeout(() => {
    formStatus.textContent = '';
    formStatus.className = 'form-status';
  }, 5000);
});

// ---------- SCROLL REVEAL (simple) ----------
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .about-card, .contact-form').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});