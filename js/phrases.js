// js/phrases.js — Phrases module
// Feature: czech-a2-exam-prep

(function () {
  var FORMALITY_LABELS = {
    formal: 'формальное',
    neutral: 'нейтральное',
    informal: 'разговорное'
  };

  var FORMALITY_CLASSES = {
    formal: 'formality-formal',
    neutral: 'formality-neutral',
    informal: 'formality-informal'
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

  function getPhrasesData() {
    if (typeof window !== 'undefined' && window.PHRASES_DATA) {
      return window.PHRASES_DATA;
    }
    if (typeof PHRASES_DATA !== 'undefined') {
      return PHRASES_DATA;
    }
    return null;
  }

  function renderPhraseCard(phrase) {
    var formalityLabel = FORMALITY_LABELS[phrase.formality] || phrase.formality;
    var formalityClass = FORMALITY_CLASSES[phrase.formality] || '';

    var html = '<div class="phrase-card">';
    html += '<div class="phrase-header">';
    html += '<span class="phrase-czech">' + escapeHtml(phrase.czech) + '</span>';
    html += '<span class="phrase-formality ' + formalityClass + '">' + escapeHtml(formalityLabel) + '</span>';
    html += '</div>';
    html += '<div class="phrase-russian">' + escapeHtml(phrase.russian) + '</div>';
    html += '<div class="phrase-situation">' + escapeHtml(phrase.situation) + '</div>';
    html += '</div>';
    return html;
  }

  function renderCategoryGroup(categoryKey, categoryData) {
    var html = '<div class="phrase-category-group">';
    html += '<h2>' + escapeHtml(categoryData.title) + '</h2>';
    html += '<div class="phrase-cards">';
    var phrases = categoryData.phrases || [];
    for (var i = 0; i < phrases.length; i++) {
      html += renderPhraseCard(phrases[i]);
    }
    html += '</div>';
    html += '</div>';
    return html;
  }

  /**
   * Renders phrases into the specified container.
   * @param {string} containerId - ID of the container element
   * @param {string} category - Category key or 'all' to show all categories grouped
   * @returns {string} The generated HTML
   */
  function renderPhrases(containerId, category) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
    var data = getPhrasesData();

    if (!data || !data.categories) {
      var fallback = '<p>Данные фраз не найдены.</p>';
      if (container) {
        container.innerHTML = fallback;
      }
      return fallback;
    }

    var html = '';

    if (category && category !== 'all') {
      // Render single category
      if (!data.categories[category]) {
        var notFound = '<p>Категория не найдена.</p>';
        if (container) {
          container.innerHTML = notFound;
        }
        return notFound;
      }
      html = renderCategoryGroup(category, data.categories[category]);
    } else {
      // Render all categories grouped
      var keys = Object.keys(data.categories);
      for (var i = 0; i < keys.length; i++) {
        html += renderCategoryGroup(keys[i], data.categories[keys[i]]);
      }
    }

    if (container) {
      container.innerHTML = html;
    }

    return html;
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.renderPhrases = renderPhrases;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      renderPhrases: renderPhrases
    };
  }
})();
