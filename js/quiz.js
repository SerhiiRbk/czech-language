// js/quiz.js — Quiz module
// Feature: czech-a2-exam-prep

(function () {
  // Track answers per quiz for scoring
  var quizState = {};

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

  function getQuizzesData() {
    if (typeof window !== 'undefined' && window.QUIZZES_DATA) {
      return window.QUIZZES_DATA;
    }
    return null;
  }

  function getProgress() {
    if (typeof window !== 'undefined' && window.Progress) {
      return window.Progress;
    }
    return null;
  }

  function findQuiz(quizId) {
    var data = getQuizzesData();
    if (!data || !data.quizzes) return null;
    for (var i = 0; i < data.quizzes.length; i++) {
      if (data.quizzes[i].id === quizId) return data.quizzes[i];
    }
    return null;
  }

  /**
   * Initializes and renders a quiz.
   * @param {string} containerId - ID of the container element
   * @param {string} quizId - Quiz ID from QUIZZES_DATA
   * @returns {string} Generated HTML
   */
  function initQuiz(containerId, quizId) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
    var quiz = findQuiz(quizId);

    if (!quiz) {
      var fallback = '<p>Тест не найден.</p>';
      if (container) container.innerHTML = fallback;
      return fallback;
    }

    // Reset state for this quiz
    quizState[quizId] = {
      answers: {},
      score: 0,
      total: quiz.questions.length,
      finished: false
    };

    var html = '<div class="quiz" data-quiz-id="' + escapeHtml(quizId) + '">';
    html += '<h2>' + escapeHtml(quiz.title) + '</h2>';

    for (var i = 0; i < quiz.questions.length; i++) {
      var q = quiz.questions[i];
      html += '<div class="quiz-question" data-question-index="' + i + '">';
      html += '<p class="question-text"><strong>' + (i + 1) + '.</strong> ' + escapeHtml(q.text) + '</p>';
      html += '<div class="quiz-options">';
      for (var j = 0; j < q.options.length; j++) {
        html += '<button class="quiz-option" data-option-index="' + j + '">';
        html += escapeHtml(q.options[j]);
        html += '</button>';
      }
      html += '</div>';
      html += '<div class="quiz-feedback" style="display:none;"></div>';
      html += '</div>';
    }

    html += '<div class="quiz-results" id="quiz-results-' + escapeHtml(quizId) + '" style="display:none;"></div>';
    html += '</div>';

    if (container) {
      container.innerHTML = html;
      attachQuizListeners(container, quizId);
    }

    return html;
  }

  /**
   * Attaches click listeners to quiz option buttons.
   */
  function attachQuizListeners(container, quizId) {
    var optionBtns = container.querySelectorAll('.quiz-option');
    for (var i = 0; i < optionBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var questionDiv = btn.closest('.quiz-question');
          var questionIndex = parseInt(questionDiv.getAttribute('data-question-index'), 10);
          var selectedAnswer = parseInt(btn.getAttribute('data-option-index'), 10);

          // Prevent re-answering
          if (quizState[quizId] && quizState[quizId].answers[questionIndex] !== undefined) {
            return;
          }

          var result = checkAnswer(quizId, questionIndex, selectedAnswer);

          // Highlight buttons
          var allBtns = questionDiv.querySelectorAll('.quiz-option');
          for (var k = 0; k < allBtns.length; k++) {
            allBtns[k].disabled = true;
            var idx = parseInt(allBtns[k].getAttribute('data-option-index'), 10);
            if (idx === selectedAnswer && result.correct) {
              allBtns[k].classList.add('correct');
            } else if (idx === selectedAnswer && !result.correct) {
              allBtns[k].classList.add('incorrect');
            }
            // Always show the correct answer
            var quiz = findQuiz(quizId);
            if (quiz && idx === quiz.questions[questionIndex].correctIndex) {
              allBtns[k].classList.add('correct');
            }
          }

          // Show feedback
          var feedback = questionDiv.querySelector('.quiz-feedback');
          if (feedback) {
            var icon = result.correct ? '✓' : '✗';
            var cls = result.correct ? 'feedback-correct' : 'feedback-incorrect';
            feedback.innerHTML = '<p class="' + cls + '">' + icon + ' ' + escapeHtml(result.explanation) + '</p>';
            feedback.style.display = 'block';
          }

          // Check if all questions answered
          var state = quizState[quizId];
          if (state && Object.keys(state.answers).length === state.total) {
            state.finished = true;
            showResults(container.id || 'quiz-container', quizId, state.score, state.total);
          }
        });
      })(optionBtns[i]);
    }
  }

  /**
   * Checks an answer for a quiz question.
   * @param {string} quizId
   * @param {number} questionIndex
   * @param {number} selectedAnswer - Index of the selected option
   * @returns {{ correct: boolean, correctAnswer: string, explanation: string }}
   */
  function checkAnswer(quizId, questionIndex, selectedAnswer) {
    var quiz = findQuiz(quizId);
    if (!quiz || !quiz.questions[questionIndex]) {
      return { correct: false, correctAnswer: '', explanation: 'Вопрос не найден.' };
    }

    var q = quiz.questions[questionIndex];
    var correct = selectedAnswer === q.correctIndex;

    // Track in state
    if (quizState[quizId]) {
      quizState[quizId].answers[questionIndex] = selectedAnswer;
      if (correct) {
        quizState[quizId].score++;
      }
    }

    return {
      correct: correct,
      correctAnswer: q.options[q.correctIndex],
      explanation: q.explanation
    };
  }

  /**
   * Shows the results screen after quiz completion.
   * @param {string} containerId
   * @param {string} quizId
   * @param {number} score
   * @param {number} total
   * @returns {string} Generated HTML
   */
  function showResults(containerId, quizId, score, total) {
    var resultsId = 'quiz-results-' + quizId;
    var resultsDiv = typeof document !== 'undefined' ? document.getElementById(resultsId) : null;

    var percent = total > 0 ? Math.round((score / total) * 100) : 0;
    var message = percent >= 80 ? 'Отличный результат!' :
                  percent >= 60 ? 'Хороший результат!' :
                  percent >= 40 ? 'Неплохо, но стоит повторить материал.' :
                  'Рекомендуем повторить тему и попробовать снова.';

    var html = '<div class="results-card">';
    html += '<h3>Результат</h3>';
    html += '<p class="results-score">' + score + ' из ' + total + ' (' + percent + '%)</p>';
    html += '<p class="results-message">' + escapeHtml(message) + '</p>';
    html += '<button class="btn-retry" onclick="initQuiz(\'' + escapeHtml(containerId) + '\', \'' + escapeHtml(quizId) + '\')">Пройти ещё раз</button>';
    html += '</div>';

    // Save to progress
    var progress = getProgress();
    if (progress) {
      progress.saveQuizResult(quizId, score, total);
    }

    if (resultsDiv) {
      resultsDiv.innerHTML = html;
      resultsDiv.style.display = 'block';
      resultsDiv.scrollIntoView({ behavior: 'smooth' });
    }

    return html;
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.initQuiz = initQuiz;
    window.checkAnswer = checkAnswer;
    window.showResults = showResults;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      initQuiz: initQuiz,
      checkAnswer: checkAnswer,
      showResults: showResults
    };
  }
})();
