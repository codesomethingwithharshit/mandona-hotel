// Header scroll effect
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 80) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
  });

  // Close menu on link click
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
    });
  });
}

// Scroll animations (Intersection Observer)
const animateElements = () => {
  const elements = document.querySelectorAll('.fade-in');
  if (elements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => observer.observe(el));
};

// Smooth reveal for stats on homepage
const animateStats = () => {
  const statNumbers = document.querySelectorAll('.hero-stat h3');
  if (statNumbers.length === 0) return;

  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statNumbers.forEach(stat => {
          const finalText = stat.textContent;
          const num = parseInt(finalText.replace(/[^0-9]/g, ''));
          const suffix = finalText.replace(/[0-9]/g, '');
          if (isNaN(num)) return;
          let current = 0;
          const step = Math.ceil(num / 40);
          const interval = setInterval(() => {
            current += step;
            if (current >= num) {
              current = num;
              clearInterval(interval);
            }
            stat.textContent = current + suffix;
          }, 40);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsWrap = document.querySelector('.hero-stats');
  if (statsWrap) observer.observe(statsWrap);
};

// Toast notification
function showToast(message, icon = 'fa-check-circle') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="icon"><i class="fas ${icon}"></i></span><p>${message}</p>`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// Set minimum date for date inputs
function setMinDates() {
  const dateInputs = document.querySelectorAll('input[type="date"]');
  const today = new Date().toISOString().split('T')[0];
  dateInputs.forEach(input => {
    input.setAttribute('min', today);
  });
}

// Contact form handler
function submitContact(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('input[placeholder="Your Name"]')?.value.trim();
  const email = form.querySelector('input[placeholder="Your Email"]')?.value.trim();
  const subject = form.querySelector('input[placeholder="Subject"]')?.value.trim();
  const message = form.querySelector('textarea')?.value.trim();

  if (!name || !email || !message) {
    showToast('Please fill in name, email, and message.', 'fa-exclamation-circle');
    return;
  }

  showToast('Thank you! Your message has been sent. We will get back to you soon.', 'fa-check-circle');
  form.reset();
}

document.addEventListener('DOMContentLoaded', () => {
  animateElements();
  animateStats();
  setMinDates();
});
