
document.addEventListener('DOMContentLoaded', () => {

  // 1. Анимация появления блоков при прокрутке

  const animatedElements = document.querySelectorAll(
    '.habit-card, .detail-row, .intro-section, .test-section, .about-section'
  );

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if ('IntersectionObserver' in window && !reduceMotion) {

    animatedElements.forEach(element => {
      element.classList.add('reveal');
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          currentObserver.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    animatedElements.forEach(element => {
      observer.observe(element);
    });

  } else {

    animatedElements.forEach(element => {
      element.classList.add('visible');
    });

  }


  // 2. Подсветка активного пункта меню

  const navigationLinks = document.querySelectorAll('.navigation a');

  navigationLinks.forEach(link => {

    link.addEventListener('click', () => {

      navigationLinks.forEach(item => {
        item.classList.remove('active');
      });

      link.classList.add('active');

    });

  });


  // 3. Автоматическое отображение текущего года

  const yearElements = document.querySelectorAll('[data-current-year]');

  yearElements.forEach(element => {
    element.textContent = new Date().getFullYear();
  });


  // 4. Плавная прокрутка к разделам

  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach(link => {

    link.addEventListener('click', event => {

      const targetId = link.getAttribute('href');

      if (!targetId || targetId === '#') {
        return;
      }

      const targetElement = document.querySelector(targetId);

      if (!targetElement) {
        return;
      }

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start'
      });

    });

  });

});
