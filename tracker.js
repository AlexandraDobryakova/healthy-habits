
document.addEventListener('DOMContentLoaded', () => {

  const habits = [
    'water',
    'nutrition',
    'activity',
    'sleep',
    'screens',
    'routine'
  ];

  const storageKey = 'healthyHabitsTracker';

  const dateElement = document.getElementById('current-date');
  const completedElement = document.getElementById('completed-count');
  const progressValueElement = document.getElementById('progress-value');
  const streakElement = document.getElementById('streak-value');

  const progressFill = document.getElementById('tracker-progress-fill');
  const progressLabel = document.getElementById('progress-label');

  const habitsCounter = document.getElementById('habits-counter');
  const messageElement = document.getElementById('tracker-message');

  const resetButton = document.getElementById('reset-button');

  const checkboxes = document.querySelectorAll(
    '.tracker-habit input[type="checkbox"]'
  );

  if (
    !dateElement ||
    !completedElement ||
    !progressValueElement ||
    !streakElement ||
    !progressFill ||
    !progressLabel ||
    !habitsCounter ||
    !messageElement ||
    !resetButton ||
    checkboxes.length !== habits.length
  ) {
    console.error('Не удалось загрузить трекер привычек.');
    return;
  }

  // Получаем сегодняшнюю дату в локальном часовом поясе.

  function getTodayKey(date = new Date()) {

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;

  }

  // Загружаем данные из браузера.

  function loadData() {

    try {

      const saved = localStorage.getItem(storageKey);

      if (!saved) {
        return {};
      }

      const data = JSON.parse(saved);

      return data && typeof data === 'object' && !Array.isArray(data)
        ? data
        : {};

    } catch (error) {

      console.error('Ошибка чтения данных трекера:', error);
      return {};

    }

  }

  let trackerData = loadData();

  // Сохраняем данные.

  function saveData() {

    try {

      localStorage.setItem(
        storageKey,
        JSON.stringify(trackerData)
      );

    } catch (error) {

      console.error('Не удалось сохранить данные трекера:', error);

      messageElement.textContent =
        'Не удалось сохранить отметки. Проверь настройки браузера.';

    }

  }

  // Получаем отметки за выбранный день.

  function getDayData(dateKey) {

    const dayData = trackerData[dateKey];

    if (!dayData || typeof dayData !== 'object') {
      return {};
    }

    return dayData;

  }

  // Подсчитываем количество выполненных привычек.

  function getCompletedCount(dayData) {

    return habits.filter(habit => dayData[habit] === true).length;

  }

  // Вычисляем серию последовательных дней.

  function calculateStreak() {

    let streak = 0;

    const currentDate = new Date();

    currentDate.setHours(0, 0, 0, 0);

    const todayKey = getTodayKey(currentDate);

    // Если сегодня ещё ничего не отмечено,
    // проверяем серию со вчерашнего дня.

    if (getCompletedCount(getDayData(todayKey)) === 0) {
      currentDate.setDate(currentDate.getDate() - 1);
    }

    while (true) {

      const dateKey = getTodayKey(currentDate);
      const completed = getCompletedCount(getDayData(dateKey));

      if (completed === 0) {
        break;
      }

      streak++;

      currentDate.setDate(currentDate.getDate() - 1);

    }

    return streak;

  }

  // Обновляем дату.

  function updateDate() {

    const now = new Date();

    dateElement.textContent = now.toLocaleDateString('ru-RU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });

  }

  // Выбираем сообщение в зависимости от прогресса.

  function getMessage(completed) {

    if (completed === 6) {
      return '🏆 Прекрасно! Сегодня ты отметила все полезные привычки!';
    }

    if (completed >= 4) {
      return '🌟 Отличная работа! Ты уже сделала много полезного.';
    }

    if (completed >= 2) {
      return '🌿 Хорошее начало! Продолжай заботиться о себе.';
    }

    if (completed === 1) {
      return '✨ Первый шаг сделан! Маленькие действия имеют значение.';
    }

    return '🌱 Начни с одного полезного действия!';

  }

  // Обновляем отображение.

  function renderTracker() {

    const todayKey = getTodayKey();
    const dayData = getDayData(todayKey);

    checkboxes.forEach(checkbox => {

      const habit = checkbox.dataset.habit;

      checkbox.checked = dayData[habit] === true;

    });

    const completed = getCompletedCount(dayData);
    const total = habits.length;

    const percent = Math.round((completed / total) * 100);

    completedElement.textContent = `${completed} / ${total}`;
    progressValueElement.textContent = `${percent}%`;

    progressFill.style.width = `${percent}%`;

    progressLabel.textContent =
      `${completed} из ${total} привычек`;

    habitsCounter.textContent =
      `${completed} выполнено`;

    streakElement.textContent =
      `${calculateStreak()} 🔥`;

    messageElement.textContent =
      getMessage(completed);

  }

  // Обработка отметок.

  checkboxes.forEach(checkbox => {

    checkbox.addEventListener('change', () => {

      const todayKey = getTodayKey();
      const habit = checkbox.dataset.habit;

      if (!habits.includes(habit)) {
        return;
      }

      if (!trackerData[todayKey]) {
        trackerData[todayKey] = {};
      }

      trackerData[todayKey][habit] = checkbox.checked;

      saveData();
      renderTracker();

    });

  });

  // Сброс отметок за сегодня.

  resetButton.addEventListener('click', () => {

    const confirmed = window.confirm(
      'Ты действительно хочешь сбросить все отметки за сегодня?'
    );

    if (!confirmed) {
      return;
    }

    const todayKey = getTodayKey();

    delete trackerData[todayKey];

    saveData();
    renderTracker();

  });

  // Первоначальная загрузка.

  updateDate();
  renderTracker();

});
