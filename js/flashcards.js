// js/flashcards.js — Flashcards module
// Feature: czech-a2-exam-prep

(function () {
  var GENDER_LABELS = {
    m: 'муж.',
    f: 'жен.',
    n: 'ср.'
  };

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

  function getVocabularyData() {
    if (typeof window !== 'undefined' && window.VOCABULARY_DATA) {
      return window.VOCABULARY_DATA;
    }
    if (typeof VOCABULARY_DATA !== 'undefined') {
      return VOCABULARY_DATA;
    }
    return null;
  }

  function getProgress() {
    if (typeof window !== 'undefined' && window.Progress) {
      return window.Progress;
    }
    if (typeof Progress !== 'undefined') {
      return Progress;
    }
    return null;
  }

  /**
   * Initializes flashcards for a given topic.
   * @param {string} containerId - ID of the container element
   * @param {string} topic - Topic key from VOCABULARY_DATA.topics
   * @returns {string} Generated HTML
   */
  function initFlashcards(containerId, topic) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
    var data = getVocabularyData();

    if (!data || !data.topics || !data.topics[topic]) {
      var fallback = '<p>Данные для этой темы не найдены.</p>';
      if (container) {
        container.innerHTML = fallback;
      }
      return fallback;
    }

    var words = data.topics[topic].words || [];
    if (words.length === 0) {
      var empty = '<p>Карточки не найдены.</p>';
      if (container) {
        container.innerHTML = empty;
      }
      return empty;
    }

    var progress = getProgress();
    var html = '<div class="flashcards-grid">';

    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var status = progress ? progress.getCardStatus(topic, w.id) : 'new';
      var genderInfo = (w.pos === 'noun' && w.gender) ? ' (' + (GENDER_LABELS[w.gender] || w.gender) + ')' : '';

      html += '<div class="card-container">';
      html += '<div class="card-inner" data-topic="' + escapeHtml(topic) + '" data-word-id="' + escapeHtml(w.id) + '">';

      // Front side — Czech word
      html += '<div class="card-front">';
      html += '<div class="card-word">' + escapeHtml(w.czech) + '</div>';
      html += '</div>';

      // Back side — Russian translation, gender, example
      html += '<div class="card-back">';
      html += '<div class="card-translation">' + escapeHtml(w.russian) + genderInfo + '</div>';
      html += '<div class="card-example">' + escapeHtml(w.example) + '</div>';
      html += '<div class="card-example-ru">' + escapeHtml(w.exampleRu) + '</div>';
      html += '<div class="card-actions">';
      html += '<button class="btn-learned' + (status === 'learned' ? ' active' : '') + '" data-status="learned">Выучено</button>';
      html += '<button class="btn-repeat' + (status === 'repeat' ? ' active' : '') + '" data-status="repeat">Повторить</button>';
      html += '</div>';
      html += '</div>';

      html += '</div>'; // .card-inner
      html += '</div>'; // .card-container
    }

    html += '</div>';

    if (container) {
      container.innerHTML = html;
      attachCardListeners(container, topic);
    }

    return html;
  }

  /**
   * Attaches click listeners for flip and mark actions.
   * @param {HTMLElement} container
   * @param {string} topic
   */
  function attachCardListeners(container, topic) {
    var cardInners = container.querySelectorAll('.card-inner');
    for (var i = 0; i < cardInners.length; i++) {
      (function (cardInner) {
        cardInner.addEventListener('click', function (e) {
          // Don't flip when clicking action buttons
          if (e.target.tagName === 'BUTTON') {
            return;
          }
          flipCard(cardInner);
        });
      })(cardInners[i]);
    }

    var buttons = container.querySelectorAll('.card-actions button');
    for (var j = 0; j < buttons.length; j++) {
      (function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var cardInner = btn.closest('.card-inner');
          var wordId = cardInner.getAttribute('data-word-id');
          var status = btn.getAttribute('data-status');
          markCard(topic, wordId, status);

          // Update button active states
          var actions = cardInner.querySelectorAll('.card-actions button');
          for (var k = 0; k < actions.length; k++) {
            actions[k].classList.remove('active');
          }
          btn.classList.add('active');
        });
      })(buttons[j]);
    }
  }

  /**
   * Flips a flashcard by toggling the .flipped class.
   * @param {HTMLElement} cardElement - The .card-inner element
   */
  function flipCard(cardElement) {
    if (!cardElement) {
      return;
    }
    cardElement.classList.toggle('flipped');
  }

  /**
   * Marks a card with a status and saves to Progress.
   * @param {string} topic - Topic key
   * @param {string} wordId - Word ID
   * @param {string} status - 'learned' or 'repeat'
   */
  function markCard(topic, wordId, status) {
    var progress = getProgress();
    if (progress) {
      progress.saveCardStatus(topic, wordId, status);
    }
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.initFlashcards = initFlashcards;
    window.flipCard = flipCard;
    window.markCard = markCard;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      initFlashcards: initFlashcards,
      flipCard: flipCard,
      markCard: markCard
    };
  }
})();
