
document.addEventListener('DOMContentLoaded', () => {

  // Вопросы теста и варианты ответов.
  // Баллы отражают условную оценку полезности привычки,
  // а не медицинский показатель здоровья.

  const questions = [
    {
      category: 'СОН И ОТДЫХ',
      title: 'Сколько часов ты обычно спишь?',
      description: 'Вспомни свой обычный режим в учебные дни.',
      options: [
        { text: 'Меньше 6 часов', score: 0 },
        { text: '6–7 часов', score: 1 },
        { text: '7–8 часов', score: 2 },
        { text: '8–10 часов', score: 3 },
        { text: 'Больше 10 часов', score: 2 }
      ]
    },
    {
      category: 'СОН И ОТДЫХ',
      title: 'Как часто ты просыпаешься отдохнувшим человеком?',
      description: 'Оцени своё самочувствие после сна.',
      options: [
        { text: 'Почти никогда', score: 0 },
        { text: 'Редко', score: 1 },
        { text: 'Иногда', score: 2 },
        { text: 'Почти каждый день', score: 3 }
      ]
    },
    {
      category: 'ПИТАНИЕ',
      title: 'Как часто ты завтракаешь?',
      description: 'Учитывай обычные учебные дни.',
      options: [
        { text: 'Никогда', score: 0 },
        { text: 'Редко', score: 1 },
        { text: 'Иногда', score: 2 },
        { text: 'Почти каждый день', score: 3 }
      ]
    },
    {
      category: 'ПИТАНИЕ',
      title: 'Как часто ты ешь овощи и фрукты?',
      description: 'Выбери наиболее подходящий вариант.',
      options: [
        { text: 'Почти никогда', score: 0 },
        { text: 'Несколько раз в неделю', score: 1 },
        { text: 'Почти каждый день', score: 2 },
        { text: 'Каждый день и регулярно', score: 3 }
      ]
    },
    {
      category: 'ПИТАНИЕ',
      title: 'Как часто ты употребляешь сладости, фастфуд и газировку?',
      description: 'Речь идёт о частоте, а не о полном отказе от этих продуктов.',
      options: [
        { text: 'Каждый день', score: 0 },
        { text: 'Несколько раз в неделю', score: 1 },
        { text: 'Примерно раз в неделю', score: 2 },
        { text: 'Редко', score: 3 }
      ]
    },
    {
      category: 'ФИЗИЧЕСКАЯ АКТИВНОСТЬ',
      title: 'Сколько времени ты уделяешь движению каждый день?',
      description: 'Учитывай прогулки, дорогу пешком, спорт и упражнения.',
      options: [
        { text: 'Меньше 30 минут', score: 0 },
        { text: '30–60 минут', score: 1 },
        { text: '1–2 часа', score: 2 },
        { text: 'Больше 2 часов', score: 3 }
      ]
    },
    {
      category: 'ФИЗИЧЕСКАЯ АКТИВНОСТЬ',
      title: 'Как часто ты занимаешься спортом или упражнениями?',
      description: 'Учитывай любые подходящие тебе виды активности.',
      options: [
        { text: 'Практически никогда', score: 0 },
        { text: 'Редко', score: 1 },
        { text: 'Несколько раз в неделю', score: 2 },
        { text: 'Регулярно', score: 3 }
      ]
    },
    {
      category: 'ВОДНЫЙ БАЛАНС',
      title: 'Как часто ты пьёшь воду в течение дня?',
      description: 'Ориентируйся на свою обычную привычку.',
      options: [
        { text: 'Почти не пью обычную воду', score: 0 },
        { text: 'Вспоминаю о воде редко', score: 1 },
        { text: 'Пью воду несколько раз в день', score: 2 },
        { text: 'Регулярно пью в течение дня', score: 3 }
      ]
    },
    {
      category: 'РЕЖИМ ДНЯ',
      title: 'Как часто ты пользуешься телефоном непосредственно перед сном?',
      description: 'Подумай, насколько часто экран мешает тебе вовремя лечь спать.',
      options: [
        { text: 'Каждый вечер и долго', score: 0 },
        { text: 'Почти каждый вечер', score: 1 },
        { text: 'Иногда', score: 2 },
        { text: 'Редко или никогда', score: 3 }
      ]
    },
    {
      category: 'САМОЧУВСТВИЕ',
      title: 'Как часто ты чувствуешь усталость в течение дня?',
      description: 'Выбери ответ, который лучше описывает твоё состояние.',
      options: [
        { text: 'Почти постоянно', score: 0 },
        { text: 'Часто', score: 1 },
        { text: 'Иногда', score: 2 },
        { text: 'Редко', score: 3 }
      ]
    }
  ];

  const recommendations = [
    {
      question: 0,
      icon: '🌙',
      title: 'Обрати внимание на сон',
      text: 'Старайся придерживаться регулярного режима сна. Подросткам 13–18 лет обычно рекомендуют 8–10 часов сна.'
    },
    {
      question: 1,
      icon: '☀️',
      title: 'Улучши качество отдыха',
      text: 'Попробуй ложиться спать и просыпаться примерно в одно время. Обрати внимание на комфорт и продолжительность сна.'
    },
    {
      question: 2,
      icon: '🍳',
      title: 'Не забывай о завтраке',
      text: 'Если тебе подходит завтрак, постарайся выделять утром время на полноценный приём пищи.'
    },
    {
      question: 3,
      icon: '🥗',
      title: 'Добавь разнообразия в рацион',
      text: 'Постарайся чаще включать в питание овощи, фрукты и другие разнообразные продукты.'
    },
    {
      question: 4,
      icon: '🍎',
      title: 'Следи за разнообразием питания',
      text: 'Старайся не делать сладости, газировку и фастфуд основой рациона. Важен общий баланс питания.'
    },
    {
      question: 5,
      icon: '🚶',
      title: 'Добавь больше движения',
      text: 'Прогулки, танцы, велосипед и активные игры помогут сделать день подвижнее. Подросткам рекомендуют в среднем не менее 60 минут умеренной или интенсивной активности в день.'
    },
    {
      question: 6,
      icon: '🏃',
      title: 'Найди подходящую активность',
      text: 'Выбери движение, которое приносит удовольствие: прогулки, плавание, велосипед, танцы или спорт.'
    },
    {
      question: 7,
      icon: '💧',
      title: 'Не забывай пить воду',
      text: 'Старайся иметь воду под рукой и пить регулярно. Потребность в жидкости индивидуальна.'
    },
    {
      question: 8,
      icon: '📱',
      title: 'Уменьши время перед экраном',
      text: 'Попробуй отложить телефон перед сном и заменить просмотр экрана спокойным вечерним занятием.'
    },
    {
      question: 9,
      icon: '🌿',
      title: 'Обрати внимание на самочувствие',
      text: 'Проверь, достаточно ли ты отдыхаешь, регулярно ли питаешься и находишь ли время для восстановления.'
    }
  ];

  // Получаем элементы страницы.

  const questionCounter = document.getElementById('question-counter');
  const progressPercent = document.getElementById('progress-percent');
  const progressFill = document.getElementById('progress-fill');

  const questionCategory = document.getElementById('question-category');
  const questionTitle = document.getElementById('question-title');
  const questionDescription = document.getElementById('question-description');
  const answersList = document.getElementById('answers-list');

  const backButton = document.getElementById('back-button');
  const nextButton = document.getElementById('next-button');

  const quizContent = document.getElementById('quiz-content');
  const quizResult = document.getElementById('quiz-result');

  const resultIcon = document.getElementById('result-icon');
  const resultScore = document.getElementById('result-score');
  const resultTitle = document.getElementById('result-title');
  const resultDescription = document.getElementById('result-description');
  const recommendationsList = document.getElementById('recommendations-list');

  const restartButton = document.getElementById('restart-button');

  // Проверяем наличие обязательных элементов.

  const requiredElements = [
    questionCounter,
    progressPercent,
    progressFill,
    questionCategory,
    questionTitle,
    questionDescription,
    answersList,
    backButton,
    nextButton,
    quizContent,
    quizResult,
    resultIcon,
    resultScore,
    resultTitle,
    resultDescription,
    recommendationsList,
    restartButton
  ];

  if (requiredElements.some(element => !element)) {
    console.error('Ошибка: не найдены необходимые элементы теста.');
    return;
  }

  let currentQuestion = 0;
  let answers = new Array(questions.length).fill(null);

  // Показываем вопрос.

  function renderQuestion() {

    const question = questions[currentQuestion];

    questionCounter.textContent =
      `Вопрос ${currentQuestion + 1} из ${questions.length}`;

    const progress = Math.round(
      ((currentQuestion + 1) / questions.length) * 100
    );

    progressPercent.textContent = `${progress}%`;
    progressFill.style.width = `${progress}%`;

    questionCategory.textContent = question.category;
    questionTitle.textContent = question.title;
    questionDescription.textContent = question.description;

    answersList.replaceChildren();

    question.options.forEach((option, index) => {

      const button = document.createElement('button');

      button.type = 'button';
      button.className = 'answer-option';

      if (answers[currentQuestion] === index) {
        button.classList.add('selected');
      }

      const letter = document.createElement('span');
      letter.className = 'answer-letter';
      letter.textContent = String.fromCharCode(65 + index);

      const text = document.createElement('span');
      text.textContent = option.text;

      button.append(letter, text);

      button.addEventListener('click', () => {

        answers[currentQuestion] = index;

        renderQuestion();

      });

      answersList.appendChild(button);

    });

    backButton.disabled = currentQuestion === 0;

    nextButton.disabled = answers[currentQuestion] === null;

    nextButton.textContent =
      currentQuestion === questions.length - 1
        ? 'Узнать результат →'
        : 'Далее →';

  }

  // Подсчитываем результат.

  function calculateScore() {

    let totalScore = 0;

    answers.forEach((answer, index) => {

      if (answer !== null) {
        totalScore += questions[index].options[answer].score;
      }

    });

    const maxScore = questions.length * 3;

    return Math.round((totalScore / maxScore) * 100);

  }

  // Определяем текст результата.

  function getResultDescription(score) {

    if (score >= 85) {
      return {
        icon: '🌟',
        title: 'Отличная работа!',
        description: 'Твои ответы показывают, что многие полезные привычки уже стали частью твоей повседневной жизни. Продолжай заботиться о себе и сохраняй баланс.'
      };
    }

    if (score >= 65) {
      return {
        icon: '🌿',
        title: 'Хороший результат!',
        description: 'У тебя уже есть полезные привычки, но некоторые направления можно улучшить. Начни с небольших изменений, которые будет легко поддерживать.'
      };
    }

    if (score >= 40) {
      return {
        icon: '🌱',
        title: 'Есть куда расти!',
        description: 'Некоторые повседневные привычки могут нуждаться во внимании. Не пытайся изменить всё сразу — выбери одно небольшое улучшение.'
      };
    }

    return {
      icon: '🌼',
      title: 'Время начать с малого!',
      description: 'Твои ответы показывают, что стоит внимательнее отнестись к повседневному режиму. Даже небольшие последовательные изменения могут стать хорошим началом.'
    };

  }

  // Показываем рекомендации с учётом ответов.

  function showRecommendations() {

    recommendationsList.replaceChildren();

    const selectedRecommendations = recommendations.filter(item => {

      const questionIndex = item.question;
      const selectedAnswer = answers[questionIndex];

      const selectedOption = questions[questionIndex].options[selectedAnswer];

      return selectedOption.score < 3;

    });

    if (selectedRecommendations.length === 0) {

      const message = document.createElement('p');

      message.textContent =
        'Продолжай поддерживать свои полезные привычки. Помни, что важно соблюдать баланс и прислушиваться к своему организму.';

      message.className = 'recommendation-item';

      recommendationsList.appendChild(message);

      return;

    }

    selectedRecommendations.forEach(item => {

      const recommendation = document.createElement('div');
      recommendation.className = 'recommendation-item';

      const icon = document.createElement('span');
      icon.className = 'recommendation-icon';
      icon.textContent = item.icon;

      const content = document.createElement('div');

      const title = document.createElement('strong');
      title.textContent = item.title;

      const text = document.createElement('p');
      text.textContent = item.text;

      content.append(title, text);
      recommendation.append(icon, content);

      recommendationsList.appendChild(recommendation);

    });

  }

  // Показываем итог.

  function showResult() {

    const score = calculateScore();
    const result = getResultDescription(score);

    quizContent.hidden = true;
    quizResult.hidden = false;

    progressFill.style.width = '100%';
    progressPercent.textContent = '100%';

    resultIcon.textContent = result.icon;
    resultScore.textContent = `${score}%`;
    resultTitle.textContent = result.title;
    resultDescription.textContent = result.description;

    showRecommendations();

    quizResult.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

  }

  // Переход вперёд.

  nextButton.addEventListener('click', () => {

    if (answers[currentQuestion] === null) {
      return;
    }

    if (currentQuestion < questions.length - 1) {

      currentQuestion++;
      renderQuestion();

    } else {

      showResult();

    }

  });

  // Переход назад.

  backButton.addEventListener('click', () => {

    if (currentQuestion > 0) {

      currentQuestion--;
      renderQuestion();

    }

  });

  // Начать тест заново.

  restartButton.addEventListener('click', () => {

    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);

    quizResult.hidden = true;
    quizContent.hidden = false;

    renderQuestion();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

  });

  // Первый запуск.

  renderQuestion();

});
