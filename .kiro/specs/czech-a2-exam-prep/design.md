# Технический дизайн: Подготовка к экзамену по чешскому языку (A2)

## Обзор

Статический HTML-сайт для подготовки к экзамену по чешскому языку уровня A2. Сайт работает локально через протокол `file://` без сервера, состоит из набора HTML-страниц с общим CSS и JavaScript. Все данные (словари, грамматические таблицы, диалоги, тесты) хранятся в JS-файлах как структурированные объекты. Прогресс пользователя сохраняется в `localStorage`.

Целевая аудитория — русскоязычный пользователь с уровнем A1, готовящийся к экзамену A2 для ПМЖ в Чехии.

## Архитектура

### Общая схема

```mermaid
graph TD
    subgraph "HTML-страницы"
        A[index.html — Главная]
        B[program.html — Учебная программа]
        C[grammar.html — Грамматика]
        D[vocabulary.html — Словарь]
        E[dialogues.html — Диалоги]
        F[phrases.html — Фразы]
        G[flashcards.html — Флэш-карточки]
        H[quiz.html — Тесты]
        I[exercises.html — Упражнения подстановки]
    end

    subgraph "Общие ресурсы"
        S[css/style.css]
        N[js/nav.js — Навигация]
        P[js/progress.js — Прогресс]
    end

    subgraph "Данные (JS-модули)"
        D1[data/grammar.js]
        D2[data/vocabulary.js]
        D3[data/dialogues.js]
        D4[data/phrases.js]
        D5[data/quizzes.js]
        D6[data/exercises.js]
        D7[data/program.js]
    end

    A --> S
    A --> N
    A --> P
    G --> P
    H --> P
```

### Принципы архитектуры

- Без фреймворков, без сборщиков, без сервера — чистый HTML5 + CSS3 + vanilla JS
- Каждая страница — самостоятельный HTML-файл с подключением общих CSS и JS через `<script>` и `<link>`
- Данные хранятся в JS-файлах как глобальные объекты (не JSON-файлы, т.к. `file://` не поддерживает `fetch` для локальных файлов в большинстве браузеров)
- Навигация реализована через общий JS-компонент, вставляемый на каждую страницу
- Адаптивная вёрстка через CSS media queries (320px–1920px)
- Прогресс сохраняется в `localStorage` с единым API

### Структура файлов

```
/
├── index.html
├── program.html
├── grammar.html
├── vocabulary.html
├── dialogues.html
├── phrases.html
├── flashcards.html
├── quiz.html
├── exercises.html
├── css/
│   └── style.css
├── js/
│   ├── nav.js
│   ├── progress.js
│   ├── grammar.js
│   ├── vocabulary.js
│   ├── dialogues.js
│   ├── phrases.js
│   ├── flashcards.js
│   ├── quiz.js
│   └── exercises.js
└── data/
    ├── grammar-data.js
    ├── vocabulary-data.js
    ├── dialogues-data.js
    ├── phrases-data.js
    ├── quizzes-data.js
    ├── exercises-data.js
    └── program-data.js
```

## Компоненты и интерфейсы

### 1. Навигация (`js/nav.js`)

Генерирует и вставляет HTML навигационного меню в элемент `<nav id="main-nav">` на каждой странице.

```javascript
// API
function renderNav(currentPage) → void
// currentPage: string — имя текущей страницы для подсветки активного пункта
// Вставляет HTML в #main-nav
```

На мобильных устройствах (< 768px) меню сворачивается в «гамбургер» с выпадающим списком.

### 2. Модуль прогресса (`js/progress.js`)

Единый API для чтения/записи прогресса в `localStorage`.

```javascript
// API
const Progress = {
  // Сохранить прогресс по флэш-карточкам
  saveCardStatus(topic, wordId, status) → void,
  // status: 'learned' | 'repeat' | 'new'

  // Получить статус карточки
  getCardStatus(topic, wordId) → string,

  // Сохранить результат теста
  saveQuizResult(quizId, score, total) → void,

  // Получить результат теста
  getQuizResult(quizId) → { score: number, total: number } | null,

  // Получить общую статистику для главной страницы
  getSummary() → { cards: { learned: number, total: number }, quizzes: { passed: number, total: number } },

  // Сбросить весь прогресс
  reset() → void
};
```

Ключ в `localStorage`: `czech_a2_progress` — JSON-объект с вложенной структурой.

### 3. Грамматический модуль (`js/grammar.js`)

Рендерит таблицы склонений из данных `data/grammar-data.js`. Реализует подсветку строки/столбца при клике на ячейку.

```javascript
// API
function renderDeclensionTables(containerId, gender) → void
// gender: 'masculine' | 'feminine' | 'neuter' | 'adjective'
// Рендерит все таблицы выбранного рода в контейнер

function highlightCell(tableElement, row, col) → void
// Подсвечивает строку и столбец выбранной ячейки
```

Каждая таблица — `<table>` с `<thead>` (падежи) и `<tbody>` (формы). При клике на `<td>` добавляется CSS-класс `.highlight-row` к строке и `.highlight-col` к столбцу.

### 4. Словарный модуль (`js/vocabulary.js`)

Рендерит списки слов с фильтрацией по части речи.

```javascript
// API
function renderVocabulary(containerId, topic) → void
// Рендерит список слов по теме

function filterByPartOfSpeech(containerId, topic, pos) → void
// pos: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'all'
```

### 5. Модуль диалогов (`js/dialogues.js`)

Рендерит диалоги с построчным переводом и тултипами на ключевых словах.

```javascript
// API
function renderDialogue(containerId, dialogueId) → void

function showTooltip(element, wordData) → void
// Показывает всплывающую подсказку с переводом и грамматикой
```

Ключевые слова оборачиваются в `<span class="keyword" data-word-id="...">` при рендеринге. Обработчик клика вызывает `showTooltip`.

### 6. Модуль фраз (`js/phrases.js`)

Рендерит устоявшиеся выражения с группировкой по категориям и отметкой формальности.

```javascript
// API
function renderPhrases(containerId, category) → void
// category: 'greetings' | 'farewells' | 'requests' | 'agreement' | 'opinion' | 'everyday' | 'all'
```

### 7. Флэш-карточки (`js/flashcards.js`)

Интерактивный компонент с анимацией переворота (CSS 3D transform).

```javascript
// API
function initFlashcards(containerId, topic) → void
// Инициализирует набор карточек по теме

function flipCard(cardElement) → void
// Переворачивает карточку (toggle класса .flipped)

function markCard(topic, wordId, status) → void
// Отмечает карточку и сохраняет в Progress
```

Анимация переворота: CSS `transform: rotateY(180deg)` с `transition: transform 0.6s`. Карточка состоит из двух `<div>` (`.card-front`, `.card-back`) внутри `.card-inner` с `transform-style: preserve-3d`.

### 8. Тесты (`js/quiz.js`)

Тесты с выбором ответа, мгновенной обратной связью и итоговым результатом.

```javascript
// API
function initQuiz(containerId, quizId) → void
// Загружает и рендерит тест

function checkAnswer(quizId, questionIndex, selectedAnswer) → { correct: boolean, correctAnswer: string, explanation: string }
// Проверяет ответ и возвращает результат

function showResults(containerId, quizId, score, total) → void
// Показывает итоговый экран с результатом
```

### 9. Упражнения подстановки (`js/exercises.js`)

Предложения с пропусками (`<input>`) для ввода правильной формы.

```javascript
// API
function initExercise(containerId, exerciseId) → void

function checkFillAnswer(exerciseId, gapIndex, userAnswer) → { correct: boolean, correctAnswer: string, explanation: string }
// Сравнение нечувствительно к регистру, с нормализацией диакритики
```


## Модели данных

### Грамматические данные (`data/grammar-data.js`)

```javascript
// window.GRAMMAR_DATA
const GRAMMAR_DATA = {
  masculine: [
    {
      vzor: "pán",           // название взора
      description: "Мужской род, одушевлённый, твёрдый тип", // пояснение на русском
      cases: [
        {
          case: "nominativ",
          question: "kdo? co?",
          singular: "pán",
          plural: "páni/pánové",
          ending_singular: "-∅",
          ending_plural: "-i/-ové"
        },
        // ... все 7 падежей
      ],
      examples: ["soused", "student", "doktor"] // примеры слов этого взора
    },
    // ... другие взоры
  ],
  feminine: [ /* аналогично */ ],
  neuter: [ /* аналогично */ ],
  adjective: [
    {
      vzor: "tvrdý",
      description: "Твёрдое склонение прилагательных",
      cases: [
        {
          case: "nominativ",
          question: "jaký? jaká? jaké?",
          masculine_singular: "tvrdý",
          feminine_singular: "tvrdá",
          neuter_singular: "tvrdé",
          plural: "tvrdí/tvrdé/tvrdá"
        },
        // ... все 7 падежей
      ]
    }
  ]
};
```

### Словарные данные (`data/vocabulary-data.js`)

```javascript
// window.VOCABULARY_DATA
const VOCABULARY_DATA = {
  topics: {
    "introduction": {
      title: "Представление",
      titleRu: "Представление",
      words: [
        {
          id: "intro_1",
          czech: "jmenovat se",
          russian: "называться, зваться",
          pos: "verb",           // noun | verb | adjective | adverb | phrase
          gender: null,          // 'm' | 'f' | 'n' | null (для не-существительных)
          example: "Jmenuji se Pavel.",
          exampleRu: "Меня зовут Павел."
        },
        // ... минимум 30 слов на тему
      ]
    },
    // ... минимум 8 тем
  }
};
```

### Данные диалогов (`data/dialogues-data.js`)

```javascript
// window.DIALOGUES_DATA
const DIALOGUES_DATA = {
  topics: {
    "introduction": {
      title: "Представление",
      dialogues: [
        {
          id: "intro_d1",
          title: "В языковой школе",
          lines: [
            {
              speaker: "A",
              czech: "Dobrý den, jak se jmenujete?",
              russian: "Добрый день, как вас зовут?",
              keywords: [
                {
                  word: "jmenujete",
                  startIndex: 20,
                  translation: "зовут (2-е лицо мн.ч.)",
                  grammar: "jmenovat se — возвратный глагол, формальная форма"
                }
              ]
            },
            // ... строки диалога
          ]
        },
        // минимум 2 диалога на тему
      ]
    }
  }
};
```

### Данные фраз (`data/phrases-data.js`)

```javascript
// window.PHRASES_DATA
const PHRASES_DATA = {
  categories: {
    "greetings": {
      title: "Приветствия",
      phrases: [
        {
          id: "gr_1",
          czech: "Dobrý den",
          russian: "Добрый день",
          situation: "Формальное приветствие в любое время дня",
          formality: "formal"  // 'formal' | 'neutral' | 'informal'
        },
        // ...
      ]
    },
    // минимум 6 категорий
  }
};
```

### Данные тестов (`data/quizzes-data.js`)

```javascript
// window.QUIZZES_DATA
const QUIZZES_DATA = {
  quizzes: [
    {
      id: "quiz_grammar_cases",
      title: "Тест: Падежные формы",
      topic: "grammar",
      questions: [
        {
          id: "q1",
          text: "Выберите правильную форму: Jdu do ___ (obchod).",
          options: ["obchod", "obchodu", "obchodě", "obchodem"],
          correctIndex: 1,
          explanation: "После предлога 'do' используется genitiv (2-й падеж). Obchod — vzor hrad: genitiv = obchodu."
        },
        // минимум 10 вопросов
      ]
    }
  ]
};
```

### Данные упражнений подстановки (`data/exercises-data.js`)

```javascript
// window.EXERCISES_DATA
const EXERCISES_DATA = {
  exercises: [
    {
      id: "ex_cases_1",
      title: "Подстановка: Падежные формы существительных",
      topic: "grammar",
      items: [
        {
          id: "item_1",
          sentence: "Bydlím v {___} městě.",  // {___} — место пропуска
          answer: "malém",
          acceptableAnswers: ["malém"],  // допустимые варианты
          explanation: "Предлог 'v' + lokál (6-й падеж). Malý — tvrdý vzor: lokál = malém."
        },
        // ...
      ]
    }
  ]
};
```

### Данные учебной программы (`data/program-data.js`)

```javascript
// window.PROGRAM_DATA
const PROGRAM_DATA = {
  blocks: [
    {
      id: "block_1",
      title: "Представление и знакомство",
      goals: [
        "Уметь представиться и спросить имя",
        "Рассказать о себе (возраст, национальность, профессия)"
      ],
      grammar: ["Nominativ существительных", "Глагол být, jmenovat se"],
      vocabulary: "introduction",  // ссылка на тему в VOCABULARY_DATA
      dialogues: "introduction",   // ссылка на тему в DIALOGUES_DATA
      quizIds: ["quiz_intro"],
      exerciseIds: ["ex_intro_1"]
    },
    // минимум 8 блоков
  ]
};
```

### Структура прогресса в localStorage

```javascript
// Ключ: "czech_a2_progress"
{
  cards: {
    "introduction": {
      "intro_1": "learned",   // 'learned' | 'repeat' | 'new'
      "intro_2": "repeat"
    },
    // ... по темам
  },
  quizzes: {
    "quiz_grammar_cases": { score: 8, total: 10 },
    // ...
  }
}
```


## Свойства корректности (Correctness Properties)

*Свойство (property) — это характеристика или поведение, которое должно выполняться при всех допустимых выполнениях системы. По сути, это формальное утверждение о том, что система должна делать. Свойства служат мостом между человекочитаемыми спецификациями и машинно-проверяемыми гарантиями корректности.*

### Property 1: Целостность структуры учебной программы

*Для любого* блока в учебной программе (PROGRAM_DATA.blocks), блок должен содержать непустые поля title, goals (массив), grammar (массив), vocabulary (строка), и значения vocabulary и dialogues должны ссылаться на существующие ключи в VOCABULARY_DATA.topics и DIALOGUES_DATA.topics соответственно.

**Validates: Requirements 2.2, 2.3**

### Property 2: Целостность структуры грамматических таблиц

*Для любого* взора в GRAMMAR_DATA (любого рода), взор должен содержать непустое поле description (пояснение на русском), непустой массив examples, и ровно 7 элементов в массиве cases, каждый из которых содержит непустые поля case и question.

**Validates: Requirements 3.5, 3.6**

### Property 3: Подсветка строки и столбца при клике

*Для любой* ячейки в таблице склонений, вызов highlightCell должен добавить CSS-класс `highlight-row` к родительской строке и `highlight-col` ко всем ячейкам того же столбца, а предыдущая подсветка должна быть снята.

**Validates: Requirements 3.7**

### Property 4: Целостность словарных данных

*Для любой* темы в VOCABULARY_DATA.topics, тема должна содержать минимум 30 слов, и каждое слово должно иметь непустые поля czech, russian, pos (из множества {noun, verb, adjective, adverb, phrase}), example и exampleRu.

**Validates: Requirements 4.2, 4.3**

### Property 5: Корректность фильтрации по части речи

*Для любого* набора слов и любой части речи (pos), результат фильтрации должен содержать только слова с указанной частью речи, и ни одно слово с этой частью речи не должно быть пропущено.

**Validates: Requirements 4.4**

### Property 6: Целостность структуры диалогов

*Для любой* темы в DIALOGUES_DATA.topics, тема должна содержать минимум 2 диалога, каждая строка каждого диалога должна иметь непустые поля czech и russian, хотя бы одна строка в каждом диалоге должна содержать непустой массив keywords, и каждый keyword должен иметь непустые поля word, translation и grammar.

**Validates: Requirements 5.1, 5.2, 5.3, 5.4**

### Property 7: Целостность структуры фраз

*Для любой* фразы в PHRASES_DATA (во всех категориях), фраза должна содержать непустые поля czech, russian, situation, и поле formality должно принимать значение из множества {formal, neutral, informal}.

**Validates: Requirements 6.3, 6.4**

### Property 8: Round-trip сохранения и чтения прогресса

*Для любого* topic (строка), wordId (строка) и status (из множества {learned, repeat, new}), после вызова Progress.saveCardStatus(topic, wordId, status), вызов Progress.getCardStatus(topic, wordId) должен вернуть тот же status. Аналогично для saveQuizResult/getQuizResult.

**Validates: Requirements 7.4, 7.5, 10.1, 10.2**

### Property 9: Проверка ответов возвращает полный результат

*Для любого* вопроса теста и любого выбранного варианта ответа, checkAnswer должен вернуть объект с полями correct (boolean), correctAnswer (непустая строка) и explanation (непустая строка). Аналогично, для любого упражнения подстановки и любого введённого ответа, checkFillAnswer должен вернуть объект с теми же полями.

**Validates: Requirements 8.3, 8.7**

### Property 10: Корректный подсчёт результата теста

*Для любого* набора ответов на тест (массив пар questionIndex → selectedAnswer), итоговый score должен быть равен количеству ответов, где selectedAnswer совпадает с correctIndex соответствующего вопроса.

**Validates: Requirements 8.4**

### Property 11: Минимум вопросов в каждом тесте

*Для любого* теста в QUIZZES_DATA.quizzes, массив questions должен содержать минимум 10 элементов.

**Validates: Requirements 8.5**

### Property 12: Корректный подсчёт общей статистики

*Для любого* состояния прогресса в localStorage, вызов Progress.getSummary() должен вернуть объект, где cards.learned равно количеству карточек со статусом 'learned', cards.total равно общему количеству карточек во всех темах, quizzes.passed равно количеству тестов с сохранённым результатом, и quizzes.total равно общему количеству тестов.

**Validates: Requirements 10.3**

## Обработка ошибок

### localStorage

- При недоступности `localStorage` (приватный режим, переполнение): перехватывать исключения в `try/catch`, показывать предупреждение пользователю, продолжать работу без сохранения прогресса.
- При повреждённых данных в `localStorage` (невалидный JSON): сбрасывать прогресс до начального состояния с уведомлением.

### Ввод пользователя

- В упражнениях подстановки: нормализация ввода (trim, toLowerCase) перед сравнением с правильным ответом.
- Обработка диакритических знаков: сравнение с учётом háčky и čárky (č, ř, ž, š, ě, ů, ú, á, é, í, ó, ý, ď, ť, ň).
- Пустой ввод: не принимать, показывать подсказку.

### Навигация

- Отсутствие данных для страницы: показывать сообщение «Раздел в разработке» вместо пустой страницы.
- Битые ссылки между разделами: все ссылки генерируются из данных, что минимизирует риск.

### Рендеринг

- Отсутствие данных для компонента: проверять наличие данных перед рендерингом, показывать fallback-сообщение.
- XSS-защита: данные вставляются через `textContent`, а не `innerHTML`, где это возможно. Для HTML-контента — экранирование.

## Стратегия тестирования

### Подход

Двойной подход к тестированию:
- **Юнит-тесты**: проверка конкретных примеров, граничных случаев, интеграции компонентов
- **Property-based тесты**: проверка универсальных свойств на множестве сгенерированных входных данных

### Библиотека для property-based тестирования

**fast-check** (JavaScript) — библиотека для property-based тестирования в JS/TS.
- Фреймворк тестирования: **Jest** или **Vitest**
- Минимум 100 итераций на каждый property-тест
- Каждый тест помечается комментарием: `// Feature: czech-a2-exam-prep, Property N: <описание>`

### Юнит-тесты (примеры и граничные случаи)

1. **Навигация**: renderNav генерирует HTML со ссылками на все разделы (Req 1.2)
2. **Контент грамматики**: наличие конкретных взоров по родам (Req 3.1–3.4)
3. **Контент программы**: минимум 8 блоков (Req 2.4), минимум 8 тем словаря (Req 4.1)
4. **Контент фраз**: минимум 100 фраз (Req 6.1), наличие 6 категорий (Req 6.2)
5. **Флэш-карточки**: рендеринг лицевой/оборотной стороны (Req 7.1), переключение тем (Req 7.3)
6. **Тесты**: рендеринг вопросов с вариантами (Req 8.1), рендеринг пропусков (Req 8.2)
7. **Граничные случаи localStorage**: недоступность, повреждённые данные, переполнение

### Property-based тесты

Каждое свойство из раздела «Свойства корректности» реализуется как отдельный property-тест с fast-check:

| Property | Генератор | Что проверяется |
|----------|-----------|-----------------|
| 1. Целостность программы | Перебор всех блоков | Поля + ссылки на данные |
| 2. Целостность грамматики | Перебор всех взоров | 7 падежей + описание |
| 3. Подсветка ячеек | Случайная строка/столбец | CSS-классы |
| 4. Целостность словаря | Перебор всех тем/слов | Поля + минимум 30 |
| 5. Фильтрация по POS | Случайный POS + данные | Только нужный POS |
| 6. Целостность диалогов | Перебор всех тем/диалогов | Структура + keywords |
| 7. Целостность фраз | Перебор всех фраз | Поля + formality |
| 8. Round-trip прогресса | Случайные topic/wordId/status | save → get === original |
| 9. Проверка ответов | Случайный вопрос + ответ | Структура результата |
| 10. Подсчёт результата | Случайные ответы на тест | score === правильные |
| 11. Минимум вопросов | Перебор всех тестов | length >= 10 |
| 12. Статистика прогресса | Случайное состояние прогресса | Корректные подсчёты |

### Smoke-тесты

- Все HTML-файлы открываются в браузере без ошибок (Req 1.1)
- Навигация присутствует на каждой странице (Req 1.4)
- Интерфейс отображается на русском языке (Req 9.2)

### Ручное тестирование

- Адаптивная вёрстка на разных разрешениях (Req 1.3)
- Единый визуальный стиль (Req 1.5)
- Анимация переворота карточек (Req 7.2)
- Корректное отображение чешских и русских символов (Req 9.3)
