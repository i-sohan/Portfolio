// Scroll fade-in animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Typed roles animation
const roles = [
  'DevOps Engineer',
  'Data Analytics Engineer',
  'Cloud Architect',
  'CI/CD Specialist',
  'Kubernetes Engineer'
];
let roleIndex = 0;
let charIndex = 0;
let deleting = false;
const el = document.getElementById('typed-role');

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    el.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeRole, 2000);
      return;
    }
  } else {
    el.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 60 : 100);
}

setTimeout(typeRole, 1000);

// Code animation
const codeRoles = [
  'DevOps Engineer',
  'Data Analyst',
  'Cloud Engineer',
  'Full Stack Dev'
];
let codeRoleIndex = 0;
let codeCharIndex = 0;
let codeDeleting = false;
const codeEl = document.getElementById('typed-code');

function typeCode() {
  const current = codeRoles[codeRoleIndex];
  if (!codeDeleting) {
    codeEl.textContent = current.slice(0, codeCharIndex + 1);
    codeCharIndex++;
    if (codeCharIndex === current.length) {
      codeDeleting = true;
      setTimeout(typeCode, 2500);
      return;
    }
  } else {
    codeEl.textContent = current.slice(0, codeCharIndex - 1);
    codeCharIndex--;
    if (codeCharIndex === 0) {
      codeDeleting = false;
      codeRoleIndex = (codeRoleIndex + 1) % codeRoles.length;
    }
  }
  setTimeout(typeCode, codeDeleting ? 50 : 80);
}

setTimeout(typeCode, 1500);

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navToggle.classList.toggle('active');
});

// Active navigation link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Gentle hero fade on scroll
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.getElementById('hero');
  if (hero) {
    const fadeAmount = Math.min(scrolled / 800, 0.12);
    hero.style.opacity = `${1 - fadeAmount}`;
  }
});

// Skill tag hover effects
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05)';
  });

  tag.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
  });
});

// Button hover effects
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-2px)';
  });

  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
  });
});