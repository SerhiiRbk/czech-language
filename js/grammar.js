// js/grammar.js — Grammar module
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

  function getExamplesData() {
    return (typeof window !== 'undefined' && window.GRAMMAR_EXAMPLES_DATA)
      ? window.GRAMMAR_EXAMPLES_DATA
      : (typeof GRAMMAR_EXAMPLES_DATA !== 'undefined' ? GRAMMAR_EXAMPLES_DATA : null);
  }

  function renderNounExamplesCell(vzorName, caseName) {
    var exData = getExamplesData();
    if (!exData || !exData[vzorName] || !exData[vzorName][caseName]) {
      return '<td></td>';
    }
    var examples = exData[vzorName][caseName];
    var html = '<td><details><summary>Примеры ▸</summary><div class="case-examples">';
    for (var j = 0; j < examples.length; j++) {
      var ex = examples[j];
      html += '<p><strong>' + escapeHtml(ex.word) + '</strong>: ';
      html += escapeHtml(ex.singular) + ' / ' + escapeHtml(ex.plural);
      html += ' — ' + escapeHtml(ex.sentence) + ' (' + escapeHtml(ex.sentenceRu) + ')</p>';
    }
    html += '</div></details></td>';
    return html;
  }

  function renderAdjectiveExamplesCell(vzorName, caseName) {
    var exData = getExamplesData();
    if (!exData || !exData[vzorName] || !exData[vzorName][caseName]) {
      return '<td></td>';
    }
    var examples = exData[vzorName][caseName];
    var html = '<td><details><summary>Примеры ▸</summary><div class="case-examples">';
    for (var j = 0; j < examples.length; j++) {
      var ex = examples[j];
      html += '<p><strong>' + escapeHtml(ex.word) + '</strong>: ';
      html += escapeHtml(ex.masculine_sg) + ' / ' + escapeHtml(ex.feminine_sg) + ' / ' + escapeHtml(ex.neuter_sg) + ' / ' + escapeHtml(ex.plural);
      html += ' — ' + escapeHtml(ex.sentence) + ' (' + escapeHtml(ex.sentenceRu) + ')</p>';
    }
    html += '</div></details></td>';
    return html;
  }

  function renderNounTable(vzorData) {
    var html = '<div class="program-block">';
    html += '<h2>Взор: ' + escapeHtml(vzorData.vzor) + '</h2>';
    html += '<p>' + escapeHtml(vzorData.description) + '</p>';

    if (vzorData.examples && vzorData.examples.length > 0) {
      html += '<p><strong>Примеры:</strong> ' + vzorData.examples.map(escapeHtml).join(', ') + '</p>';
    }

    html += '<table>';
    html += '<thead><tr>';
    html += '<th>Падеж</th><th>Вопрос</th>';
    html += '<th>Ед. число</th><th>Мн. число</th>';
    html += '<th>Оконч. ед.</th><th>Оконч. мн.</th>';
    html += '<th>Примеры</th>';
    html += '</tr></thead>';
    html += '<tbody>';

    for (var i = 0; i < vzorData.cases.length; i++) {
      var c = vzorData.cases[i];
      html += '<tr>';
      html += '<td>' + escapeHtml(c.case) + '</td>';
      html += '<td>' + escapeHtml(c.question) + '</td>';
      html += '<td>' + escapeHtml(c.singular) + '</td>';
      html += '<td>' + escapeHtml(c.plural) + '</td>';
      html += '<td>' + escapeHtml(c.ending_singular) + '</td>';
      html += '<td>' + escapeHtml(c.ending_plural) + '</td>';
      html += renderNounExamplesCell(vzorData.vzor, c.case);
      html += '</tr>';
    }

    html += '</tbody></table></div>';
    return html;
  }

  function renderAdjectiveTable(vzorData) {
    var html = '<div class="program-block">';
    html += '<h2>Взор: ' + escapeHtml(vzorData.vzor) + '</h2>';
    html += '<p>' + escapeHtml(vzorData.description) + '</p>';

    html += '<table>';
    html += '<thead><tr>';
    html += '<th>Падеж</th><th>Вопрос</th>';
    html += '<th>Муж. ед.</th><th>Жен. ед.</th>';
    html += '<th>Ср. ед.</th><th>Мн. число</th>';
    html += '<th>Примеры</th>';
    html += '</tr></thead>';
    html += '<tbody>';

    for (var i = 0; i < vzorData.cases.length; i++) {
      var c = vzorData.cases[i];
      html += '<tr>';
      html += '<td>' + escapeHtml(c.case) + '</td>';
      html += '<td>' + escapeHtml(c.question) + '</td>';
      html += '<td>' + escapeHtml(c.masculine_singular) + '</td>';
      html += '<td>' + escapeHtml(c.feminine_singular) + '</td>';
      html += '<td>' + escapeHtml(c.neuter_singular) + '</td>';
      html += '<td>' + escapeHtml(c.plural) + '</td>';
      html += renderAdjectiveExamplesCell(vzorData.vzor, c.case);
      html += '</tr>';
    }

    html += '</tbody></table></div>';
    return html;
  }

  /**
   * Renders all declension tables for the given gender into the container.
   * @param {string} containerId - ID of the container element
   * @param {string} gender - 'masculine' | 'feminine' | 'neuter' | 'adjective'
   */
  function renderDeclensionTables(containerId, gender) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;

    var data = (typeof window !== 'undefined' && window.GRAMMAR_DATA)
      ? window.GRAMMAR_DATA
      : (typeof GRAMMAR_DATA !== 'undefined' ? GRAMMAR_DATA : null);

    if (!data || !data[gender]) {
      if (container) {
        container.innerHTML = '<p>Данные для этого раздела не найдены.</p>';
      }
      return '';
    }

    var vzory = data[gender];
    var html = '';
    var isAdjective = gender === 'adjective';

    for (var i = 0; i < vzory.length; i++) {
      html += isAdjective ? renderAdjectiveTable(vzory[i]) : renderNounTable(vzory[i]);
    }

    if (container) {
      container.innerHTML = html;

      // Attach click handlers for cell highlighting
      var tables = container.querySelectorAll('table');
      for (var t = 0; t < tables.length; t++) {
        (function (table) {
          table.addEventListener('click', function (e) {
            var td = e.target;
            if (td.tagName !== 'TD' && td.tagName !== 'TH') return;

            var row = td.parentElement;
            var rowIndex = Array.prototype.indexOf.call(row.parentElement.children, row);
            var colIndex = Array.prototype.indexOf.call(row.children, td);

            // Adjust rowIndex if in tbody (account for thead)
            var section = row.parentElement;
            if (section.tagName === 'TBODY') {
              rowIndex += table.querySelector('thead').children.length;
            }

            highlightCell(table, rowIndex, colIndex);
          });
        })(tables[t]);
      }
    }

    return html;
  }

  /**
   * Highlights the row and column of the specified cell.
   * Removes any previous highlights first.
   * @param {HTMLElement} tableElement - The table element
   * @param {number} row - Row index (0-based, counting from thead)
   * @param {number} col - Column index (0-based)
   */
  function highlightCell(tableElement, row, col) {
    if (!tableElement) return;

    // Remove previous highlights
    var highlighted = tableElement.querySelectorAll('.highlight-row, .highlight-col');
    for (var i = 0; i < highlighted.length; i++) {
      highlighted[i].classList.remove('highlight-row');
      highlighted[i].classList.remove('highlight-col');
    }

    // Get all rows across thead and tbody
    var allRows = tableElement.querySelectorAll('tr');
    if (row < 0 || row >= allRows.length) return;

    // Highlight the row
    allRows[row].classList.add('highlight-row');

    // Highlight the column
    for (var r = 0; r < allRows.length; r++) {
      var cells = allRows[r].children;
      if (col >= 0 && col < cells.length) {
        cells[col].classList.add('highlight-col');
      }
    }
  }

  function renderVerbTable(verbData) {
    var verbId = verbData.verb.replace(/\s+/g, '_');
    var html = '<div class="program-block" id="verb_' + verbId + '">';
    html += '<h2>' + escapeHtml(verbData.verb) + ' — ' + escapeHtml(verbData.translation) + '</h2>';
    html += '<p>' + escapeHtml(verbData.description) + '</p>';
    if (verbData.aspect) {
      html += '<p><strong>Вид:</strong> ' + escapeHtml(verbData.aspect) + '</p>';
    }
    if (verbData.aspectPair) {
      html += '<p><strong>Видовая пара:</strong> ' + escapeHtml(verbData.aspectPair) + '</p>';
    }
    if (verbData.reflexiveNote) {
      html += '<p><strong>Возвратная форма:</strong> ' + escapeHtml(verbData.reflexiveNote) + '</p>';
    }

    var conj = verbData.conjugation;
    var tenses = [
      { key: 'present', label: 'Настоящее время' },
      { key: 'future', label: 'Будущее время' },
      { key: 'past_m', label: 'Прошедшее время (муж.)' },
      { key: 'past_f', label: 'Прошедшее время (жен.)' },
      { key: 'imperative', label: 'Повелительное наклонение' }
    ];

    for (var t = 0; t < tenses.length; t++) {
      var tense = tenses[t];
      if (!conj[tense.key]) continue;
      var forms = conj[tense.key];
      html += '<h3>' + escapeHtml(tense.label) + '</h3>';
      html += '<table><thead><tr><th>Лицо</th><th>Форма</th></tr></thead><tbody>';
      var keys = Object.keys(forms);
      for (var k = 0; k < keys.length; k++) {
        var person = keys[k].replace(/_/g, '/');
        html += '<tr><td>' + escapeHtml(person) + '</td><td>' + escapeHtml(forms[keys[k]]) + '</td></tr>';
      }
      html += '</tbody></table>';
    }

    if (verbData.examples && verbData.examples.length > 0) {
      html += '<h3>Примеры</h3><ul>';
      for (var e = 0; e < verbData.examples.length; e++) {
        html += '<li><strong>' + escapeHtml(verbData.examples[e].czech) + '</strong> — ' + escapeHtml(verbData.examples[e].russian) + '</li>';
      }
      html += '</ul>';
    }

    html += '</div>';
    return html;
  }

  function renderVerbNote(noteData) {
    var html = '<div class="program-block" id="note_' + noteData.id + '">';
    html += '<h2>' + escapeHtml(noteData.title) + '</h2>';
    html += '<p>' + escapeHtml(noteData.description) + '</p>';

    for (var s = 0; s < noteData.sections.length; s++) {
      var section = noteData.sections[s];
      html += '<h3>' + escapeHtml(section.subtitle) + '</h3>';
      html += '<p>' + escapeHtml(section.explanation) + '</p>';

      if (section.conjugation) {
        html += '<table><thead><tr><th>Лицо</th><th>Форма</th></tr></thead><tbody>';
        var keys = Object.keys(section.conjugation);
        for (var k = 0; k < keys.length; k++) {
          var person = keys[k].replace(/_/g, '/');
          html += '<tr><td>' + escapeHtml(person) + '</td><td>' + escapeHtml(section.conjugation[keys[k]]) + '</td></tr>';
        }
        html += '</tbody></table>';
      }

      if (section.examples && section.examples.length > 0) {
        html += '<ul>';
        for (var e = 0; e < section.examples.length; e++) {
          html += '<li><strong>' + escapeHtml(section.examples[e].czech) + '</strong> — ' + escapeHtml(section.examples[e].russian) + '</li>';
        }
        html += '</ul>';
      }
    }

    html += '</div>';
    return html;
  }

  /**
   * Renders verb conjugation tables and notes into the container.
   * @param {string} containerId - ID of the container element
   */
  function renderVerbTables(containerId) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;

    var data = (typeof window !== 'undefined' && window.GRAMMAR_DATA)
      ? window.GRAMMAR_DATA
      : (typeof GRAMMAR_DATA !== 'undefined' ? GRAMMAR_DATA : null);

    if (!data || !data.verbs) {
      if (container) {
        container.innerHTML = '<p>Данные для этого раздела не найдены.</p>';
      }
      return '';
    }

    var html = '';

    // Build table of contents
    html += '<div class="verb-toc">';
    html += '<h2>Содержание</h2>';

    // List verb notes
    if (data.verbNotes) {
      for (var n = 0; n < data.verbNotes.length; n++) {
        html += '<a href="#note_' + data.verbNotes[n].id + '">' + escapeHtml(data.verbNotes[n].title) + '</a><br>';
      }
    }

    // Section header for conjugations
    html += '<strong>Спряжения глаголов</strong><br>';

    // List all verbs
    for (var v = 0; v < data.verbs.length; v++) {
      var vid = data.verbs[v].verb.replace(/\s+/g, '_');
      html += '<a href="#verb_' + vid + '">' + escapeHtml(data.verbs[v].verb) + '</a><br>';
    }

    html += '</div>';

    // Render verb notes first (znát vs vědět, se/si)
    if (data.verbNotes) {
      for (var n = 0; n < data.verbNotes.length; n++) {
        html += renderVerbNote(data.verbNotes[n]);
      }
    }

    // Render verb conjugation tables
    html += '<h2 style="margin-top:2rem;">Спряжения глаголов</h2>';
    for (var i = 0; i < data.verbs.length; i++) {
      html += renderVerbTable(data.verbs[i]);
    }

    if (container) {
      container.innerHTML = html;

      // Attach click handlers for cell highlighting on verb tables too
      var tables = container.querySelectorAll('table');
      for (var t = 0; t < tables.length; t++) {
        (function (table) {
          table.addEventListener('click', function (e) {
            var td = e.target;
            if (td.tagName !== 'TD' && td.tagName !== 'TH') return;
            var row = td.parentElement;
            var rowIndex = Array.prototype.indexOf.call(row.parentElement.children, row);
            var colIndex = Array.prototype.indexOf.call(row.children, td);
            var section = row.parentElement;
            if (section.tagName === 'TBODY') {
              rowIndex += table.querySelector('thead').children.length;
            }
            highlightCell(table, rowIndex, colIndex);
          });
        })(tables[t]);
      }
    }

    return html;
  }

  /**
   * Renders a single grammar note section (question words, prepositions, etc.)
   * @param {string} containerId - ID of the container element
   * @param {string} noteId - ID of the grammar note to render
   */
  function renderGrammarNotes(containerId, noteId) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;

    var data = (typeof window !== 'undefined' && window.GRAMMAR_DATA)
      ? window.GRAMMAR_DATA
      : (typeof GRAMMAR_DATA !== 'undefined' ? GRAMMAR_DATA : null);

    if (!data || !data.grammarNotes) {
      if (container) {
        container.innerHTML = '<p>Данные для этого раздела не найдены.</p>';
      }
      return '';
    }

    var note = null;
    for (var i = 0; i < data.grammarNotes.length; i++) {
      if (data.grammarNotes[i].id === noteId) {
        note = data.grammarNotes[i];
        break;
      }
    }

    if (!note) {
      if (container) {
        container.innerHTML = '<p>Раздел не найден.</p>';
      }
      return '';
    }

    var html = renderVerbNote(note);

    if (container) {
      container.innerHTML = html;
    }

    return html;
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.renderDeclensionTables = renderDeclensionTables;
    window.renderVerbTables = renderVerbTables;
    window.renderGrammarNotes = renderGrammarNotes;
    window.highlightCell = highlightCell;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      renderDeclensionTables: renderDeclensionTables,
      renderVerbTables: renderVerbTables,
      renderGrammarNotes: renderGrammarNotes,
      highlightCell: highlightCell
    };
  }
})();
