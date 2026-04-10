// js/dialogues.js — Dialogues module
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

  function getDialoguesData() {
    if (typeof window !== 'undefined' && window.DIALOGUES_DATA) {
      return window.DIALOGUES_DATA;
    }
    if (typeof DIALOGUES_DATA !== 'undefined') {
      return DIALOGUES_DATA;
    }
    return null;
  }

  function findDialogueById(dialogueId) {
    var data = getDialoguesData();
    if (!data || !data.topics) return null;
    var topicKeys = Object.keys(data.topics);
    for (var i = 0; i < topicKeys.length; i++) {
      var dialogues = data.topics[topicKeys[i]].dialogues || [];
      for (var j = 0; j < dialogues.length; j++) {
        if (dialogues[j].id === dialogueId) {
          return dialogues[j];
        }
      }
    }
    return null;
  }

  /**
   * Wraps keywords in czech text with <span class="keyword"> tags.
   * Keywords are matched by word and startIndex from the data.
   * @param {string} czechText - The original czech text
   * @param {Array} keywords - Array of keyword objects with word, startIndex, translation, grammar
   * @returns {string} HTML string with keywords wrapped in spans
   */
  function wrapKeywords(czechText, keywords) {
    if (!keywords || keywords.length === 0) {
      return escapeHtml(czechText);
    }

    // Sort keywords by startIndex descending so we can replace from end to start
    var sorted = keywords.slice().sort(function (a, b) {
      return b.startIndex - a.startIndex;
    });

    // Build result by processing from end to start
    var result = czechText;
    var parts = [];
    var lastIndex = result.length;

    for (var i = 0; i < sorted.length; i++) {
      var kw = sorted[i];
      var start = kw.startIndex;
      var end = start + kw.word.length;

      if (start < 0 || end > result.length || start >= lastIndex) continue;

      // Text after this keyword (up to the previous keyword or end)
      var after = result.substring(end, lastIndex);
      parts.unshift(escapeHtml(after));

      // The keyword itself wrapped in a span
      var wordId = kw.word + '_' + kw.startIndex;
      parts.unshift(
        '<span class="keyword" data-word-id="' + escapeHtml(wordId) + '"' +
        ' data-translation="' + escapeHtml(kw.translation) + '"' +
        ' data-grammar="' + escapeHtml(kw.grammar) + '">' +
        escapeHtml(kw.word) + '</span>'
      );

      lastIndex = start;
    }

    // Text before the first keyword
    if (lastIndex > 0) {
      parts.unshift(escapeHtml(result.substring(0, lastIndex)));
    }

    return parts.join('');
  }

  /**
   * Renders a dialogue into the specified container.
   * @param {string} containerId - ID of the container element
   * @param {string} dialogueId - ID of the dialogue to render
   * @returns {string} The generated HTML
   */
  function renderDialogue(containerId, dialogueId) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
    var dialogue = findDialogueById(dialogueId);

    if (!dialogue) {
      var fallback = '<p>Диалог не найден.</p>';
      if (container) {
        container.innerHTML = fallback;
      }
      return fallback;
    }

    var html = '<h2>' + escapeHtml(dialogue.title) + '</h2>';
    html += '<div class="dialogue-lines">';

    for (var i = 0; i < dialogue.lines.length; i++) {
      var line = dialogue.lines[i];
      var czechHtml = wrapKeywords(line.czech, line.keywords);

      html += '<div class="dialogue-line">';
      html += '<div class="dialogue-speaker">' + escapeHtml(line.speaker) + '</div>';
      html += '<div class="dialogue-text">';
      html += '<div class="dialogue-czech">' + czechHtml + '</div>';
      html += '<div class="dialogue-russian">' + escapeHtml(line.russian) + '</div>';
      html += '</div>';
      html += '</div>';
    }

    html += '</div>';

    if (container) {
      container.innerHTML = html;

      // Attach click handlers to keywords
      var keywordSpans = container.querySelectorAll('.keyword');
      for (var k = 0; k < keywordSpans.length; k++) {
        keywordSpans[k].addEventListener('click', function (e) {
          var el = e.currentTarget;
          var wordData = {
            word: el.textContent,
            translation: el.getAttribute('data-translation'),
            grammar: el.getAttribute('data-grammar')
          };
          showTooltip(el, wordData);
        });
      }
    }

    return html;
  }

  /**
   * Shows a tooltip near the clicked keyword element.
   * @param {HTMLElement} element - The keyword span element
   * @param {object} wordData - Object with word, translation, grammar fields
   */
  function showTooltip(element, wordData) {
    // Remove any existing tooltip
    closeTooltip();

    if (!element || !wordData) return;

    var tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.id = 'keyword-tooltip';

    var content = '<strong>' + escapeHtml(wordData.word) + '</strong><br>';
    content += escapeHtml(wordData.translation);
    if (wordData.grammar) {
      content += '<br><em>' + escapeHtml(wordData.grammar) + '</em>';
    }
    tooltip.innerHTML = content;

    document.body.appendChild(tooltip);

    // Position the tooltip near the element
    var rect = element.getBoundingClientRect();
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

    tooltip.style.left = (rect.left + scrollLeft) + 'px';
    tooltip.style.top = (rect.bottom + scrollTop + 4) + 'px';

    // Close tooltip when clicking outside
    setTimeout(function () {
      document.addEventListener('click', handleOutsideClick);
    }, 0);
  }

  function closeTooltip() {
    var existing = document.getElementById('keyword-tooltip');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
    document.removeEventListener('click', handleOutsideClick);
  }

  function handleOutsideClick(e) {
    var tooltip = document.getElementById('keyword-tooltip');
    if (tooltip && !tooltip.contains(e.target) && !e.target.classList.contains('keyword')) {
      closeTooltip();
    }
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.renderDialogue = renderDialogue;
    window.showTooltip = showTooltip;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      renderDialogue: renderDialogue,
      showTooltip: showTooltip,
      wrapKeywords: wrapKeywords,
      findDialogueById: findDialogueById
    };
  }
})();
