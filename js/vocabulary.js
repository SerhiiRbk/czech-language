// js/vocabulary.js — Vocabulary module
// Feature: czech-a2-exam-prep

(function () {
  var POS_LABELS = {
    noun: 'сущ.',
    verb: 'гл.',
    adjective: 'прил.',
    adverb: 'нар.',
    phrase: 'фраза'
  };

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

  function renderWordList(words) {
    if (!words || words.length === 0) {
      return '<p>Слова не найдены.</p>';
    }

    var html = '<div class="vocabulary-cards">';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var posLabel = POS_LABELS[w.pos] || w.pos;
      var genderLabel = w.gender ? ' (' + (GENDER_LABELS[w.gender] || w.gender) + ')' : '';

      html += '<div class="vocab-card">';
      html += '<div class="vocab-card-header">';
      html += '<span class="vocab-czech">' + escapeHtml(w.czech) + '</span>';
      html += '<span class="vocab-pos">' + escapeHtml(posLabel) + genderLabel + '</span>';
      html += '</div>';
      html += '<div class="vocab-russian">' + escapeHtml(w.russian) + '</div>';
      html += '<div class="vocab-example">';
      html += '<div class="vocab-example-cs">' + escapeHtml(w.example) + '</div>';
      html += '<div class="vocab-example-ru">' + escapeHtml(w.exampleRu) + '</div>';
      html += '</div>';
      html += '</div>';
    }
    html += '</div>';
    return html;
  }

  /**
   * Renders the vocabulary list for a given topic.
   * @param {string} containerId - ID of the container element
   * @param {string} topic - Topic key from VOCABULARY_DATA.topics
   */
  function renderVocabulary(containerId, topic) {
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
    var html = renderWordList(words);

    if (container) {
      container.innerHTML = html;
    }

    return html;
  }

  /**
   * Filters and re-renders vocabulary by part of speech.
   * @param {string} containerId - ID of the container element
   * @param {string} topic - Topic key from VOCABULARY_DATA.topics
   * @param {string} pos - Part of speech filter: 'noun'|'verb'|'adjective'|'adverb'|'phrase'|'all'
   */
  function filterByPartOfSpeech(containerId, topic, pos) {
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

    if (pos && pos !== 'all') {
      var filtered = [];
      for (var i = 0; i < words.length; i++) {
        if (words[i].pos === pos) {
          filtered.push(words[i]);
        }
      }
      words = filtered;
    }

    var html = renderWordList(words);

    if (container) {
      container.innerHTML = html;
    }

    return html;
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.renderVocabulary = renderVocabulary;
    window.filterByPartOfSpeech = filterByPartOfSpeech;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      renderVocabulary: renderVocabulary,
      filterByPartOfSpeech: filterByPartOfSpeech
    };
  }
})();
