
document.addEventListener('DOMContentLoaded', () => {
  // Плавное появление элементов при прокрутке
  const animatedElements = document.querySelectorAll(
    '.habit-card, .detail-row, .intro-section, .test-section, .about-section'
  );

  animatedElements.forEach(element => {
    element.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  animatedElements.forEach(element => {
    observer.observe(element);
  });

  // Подсветка активного раздела меню
  const navigationLinks = document.querySelectorAll('.navigation a');

  navigationLinks.forEach(link => {
    link.addEventListener('click', () => {
      navigationLinks.forEach(item => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Текущий год в подвале
  const year = document.querySelector('[data-current-year]');

  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
