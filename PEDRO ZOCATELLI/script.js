// ------------------------------
// Sidebar + Menu hambúrguer
// ------------------------------
const sidebar = document.querySelector('.sidebar');
const hamburger = document.querySelector('.hamburger');

hamburger.addEventListener('click', () => {
  sidebar.classList.toggle('active');
  hamburger.classList.toggle('active'); // animação do ícone
});

// Fecha sidebar ao clicar fora (mobile)
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 768) {
    if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
      sidebar.classList.remove('active');
      hamburger.classList.remove('active');
    }
  }
});

// ------------------------------
// Scroll suave para links internos
// ------------------------------
const sidebarLinks = document.querySelectorAll('.sidebar a');

sidebarLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#')) {
      e.preventDefault();
      document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });

      // fecha menu no mobile ao clicar
      if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
        hamburger.classList.remove('active');
      }
    }
  });
});

// ------------------------------
// Fade-in com movimento e animação
// ------------------------------
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // anima uma vez só
    }
  });
}, { threshold: 0.2 });

fadeElements.forEach(el => observer.observe(el));

// ------------------------------
// Hover cards com sombra e elevação dinâmica
// ------------------------------
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px)';
    card.style.boxShadow = '0 15px 25px rgba(0,0,0,0.3)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
    card.style.boxShadow = '0 0 10px rgba(0,0,0,0.2)';
  });
});

// ------------------------------
// Barra de progresso de scroll
// ------------------------------
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = scrollPercent + '%';
});
