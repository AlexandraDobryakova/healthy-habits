
document.addEventListener('DOMContentLoaded', () => {

  // 1. Анимация появления элементов при прокрутке

  const animatedElements = document.querySelectorAll('.reveal');

  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (
    'IntersectionObserver' in window &&
    !reduceMotion
  ) {

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            currentObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
      }
    );

    animatedElements.forEach(element => {
      observer.observe(element);
    });

  } else {

    animatedElements.forEach(element => {
      element.classList.add('visible');
    });

  }


  // 2. Автоматическое отображение текущего года

  const yearElements = document.querySelectorAll(
    '[data-current-year]'
  );

  const currentYear = new Date().getFullYear();

  yearElements.forEach(element => {
    element.textContent = currentYear;
  });


  // 3. Плавная прокрутка к разделам сайта

  const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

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


  // 4. Подсветка активного пункта навигации

  const navigationLinks = document.querySelectorAll(
    '.navigation a[href^="#"]'
  );

  navigationLinks.forEach(link => {

    link.addEventListener('click', () => {

      navigationLinks.forEach(item => {
        item.classList.remove('active');
      });

      link.classList.add('active');

    });

  });


  // 5. Проверка загрузки основных элементов

  console.log('Здоровые привычки: сайт успешно загружен.');
  console.log('Анимации и навигация активированы.');

});
