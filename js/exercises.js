// js/exercises.js — Fill-in-the-blank exercises module
// Feature: czech-a2-exam-prep

(function () {
  function escapeHtml(str) {
    if (typeof document !== 'undefined') {
      var div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getExercisesData() {
    if (typeof window !== 'undefined' && window.EXERCISES_DATA) {
      return window.EXERCISES_DATA;
    }
    return null;
  }

  function findExercise(exerciseId) {
    var data = getExercisesData();
    if (!data || !data.exercises) return null;
    for (var i = 0; i < data.exercises.length; i++) {
      if (data.exercises[i].id === exerciseId) return data.exercises[i];
    }
    return null;
  }

  /**
   * Normalizes user input for comparison: trim, lowercase.
   * @param {string} str
   * @returns {string}
   */
  function normalize(str) {
    return String(str).trim().toLowerCase();
  }

  /**
   * Initializes and renders an exercise.
   * @param {string} containerId - ID of the container element
   * @param {string} exerciseId - Exercise ID from EXERCISES_DATA
   * @returns {string} Generated HTML
   */
  function initExercise(containerId, exerciseId) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
    var exercise = findExercise(exerciseId);

    if (!exercise) {
      var fallback = '<p>Упражнение не найдено.</p>';
      if (container) container.innerHTML = fallback;
      return fallback;
    }

    var html = '<div class="exercise" data-exercise-id="' + escapeHtml(exerciseId) + '">';
    html += '<h2>' + escapeHtml(exercise.title) + '</h2>';

    for (var i = 0; i < exercise.items.length; i++) {
      var item = exercise.items[i];
      // Split sentence around {___}
      var parts = item.sentence.split('{___}');
      html += '<div class="exercise-item" data-gap-index="' + i + '">';
      html += '<p class="exercise-sentence">';
      html += '<strong>' + (i + 1) + '.</strong> ';
      html += escapeHtml(parts[0]);
      html += '<input type="text" class="gap-input" data-gap-index="' + i + '" placeholder="..." autocomplete="off">';
      if (parts.length > 1) {
        html += escapeHtml(parts[1]);
      }
      if (item.hint) {
        html += ' <span class="exercise-hint">(' + escapeHtml(item.hint) + ')</span>';
      }
      html += '</p>';
      html += '<details class="exercise-hint-toggle"><summary>Подсказка</summary><p>' + escapeHtml(item.explanation) + '</p></details>';
      html += '<div class="exercise-feedback" style="display:none;"></div>';
      html += '</div>';
    }

    html += '<div class="exercise-actions">';
    html += '<button class="btn-check-all" data-exercise-id="' + escapeHtml(exerciseId) + '">Проверить все</button>';
    html += '</div>';
    html += '</div>';

    if (container) {
      container.innerHTML = html;
      attachExerciseListeners(container, exerciseId);
    }

    return html;
  }

  /**
   * Attaches listeners for checking answers.
   */
  function attachExerciseListeners(container, exerciseId) {
    // Enter key on inputs checks that single answer
    var inputs = container.querySelectorAll('.gap-input');
    for (var i = 0; i < inputs.length; i++) {
      (function (input) {
        input.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            var gapIndex = parseInt(input.getAttribute('data-gap-index'), 10);
            checkAndShowFeedback(container, exerciseId, gapIndex, input);
          }
        });
      })(inputs[i]);
    }

    // Check all button
    var checkAllBtn = container.querySelector('.btn-check-all');
    if (checkAllBtn) {
      checkAllBtn.addEventListener('click', function () {
        var allInputs = container.querySelectorAll('.gap-input');
        for (var j = 0; j < allInputs.length; j++) {
          var idx = parseInt(allInputs[j].getAttribute('data-gap-index'), 10);
          checkAndShowFeedback(container, exerciseId, idx, allInputs[j]);
        }
      });
    }
  }

  /**
   * Checks a single gap and shows feedback in the DOM.
   */
  function checkAndShowFeedback(container, exerciseId, gapIndex, inputEl) {
    var userAnswer = inputEl.value;

    // Don't accept empty input
    if (!userAnswer || !userAnswer.trim()) {
      inputEl.classList.add('empty-warning');
      inputEl.placeholder = 'Введите ответ';
      return;
    }
    inputEl.classList.remove('empty-warning');

    var result = checkFillAnswer(exerciseId, gapIndex, userAnswer);
    var itemDiv = inputEl.closest('.exercise-item');
    var feedback = itemDiv ? itemDiv.querySelector('.exercise-feedback') : null;

    inputEl.disabled = true;

    if (result.correct) {
      inputEl.classList.add('correct');
    } else {
      inputEl.classList.add('incorrect');
    }

    if (feedback) {
      var icon = result.correct ? '✓' : '✗';
      var cls = result.correct ? 'feedback-correct' : 'feedback-incorrect';
      var text = result.correct
        ? 'Правильно!'
        : 'Правильный ответ: ' + result.correctAnswer;
      feedback.innerHTML = '<p class="' + cls + '">' + icon + ' ' + escapeHtml(text) + '</p>' +
        '<p class="feedback-explanation">' + escapeHtml(result.explanation) + '</p>';
      feedback.style.display = 'block';
    }
  }

  /**
   * Checks a fill-in-the-blank answer.
   * @param {string} exerciseId
   * @param {number} gapIndex - Index of the gap/item
   * @param {string} userAnswer - User's input
   * @returns {{ correct: boolean, correctAnswer: string, explanation: string }}
   */
  function checkFillAnswer(exerciseId, gapIndex, userAnswer) {
    var exercise = findExercise(exerciseId);
    if (!exercise || !exercise.items[gapIndex]) {
      return { correct: false, correctAnswer: '', explanation: 'Упражнение не найдено.' };
    }

    var item = exercise.items[gapIndex];
    var normalizedInput = normalize(userAnswer);
    var correct = false;

    // Check against all acceptable answers
    var acceptable = item.acceptableAnswers || [item.answer];
    for (var i = 0; i < acceptable.length; i++) {
      if (normalize(acceptable[i]) === normalizedInput) {
        correct = true;
        break;
      }
    }

    return {
      correct: correct,
      correctAnswer: item.answer,
      explanation: item.explanation
    };
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.initExercise = initExercise;
    window.checkFillAnswer = checkFillAnswer;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      initExercise: initExercise,
      checkFillAnswer: checkFillAnswer
    };
  }
})();
