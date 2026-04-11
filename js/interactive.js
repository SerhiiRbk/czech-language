// js/interactive.js — Интерактивные игры для запоминания грамматики
(function () {
  var CASE_NAMES = {
    nominativ: 'Nominativ (kdo? co?)',
    genitiv: 'Genitiv (koho? čeho?)',
    dativ: 'Dativ (komu? čemu?)',
    akuzativ: 'Akuzativ (koho? co?)',
    vokativ: 'Vokativ (oslovení)',
    'lokál': 'Lokál (o kom? o čem?)',
    'instrumentál': 'Instrumentál (kým? čím?)'
  };

  var CASE_NAMES_RU = {
    nominativ: 'Именительный',
    genitiv: 'Родительный',
    dativ: 'Дательный',
    akuzativ: 'Винительный',
    vokativ: 'Звательный',
    'lokál': 'Предложный',
    'instrumentál': 'Творительный'
  };

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // Build word pool from INTERACTIVE_WORDS + GRAMMAR_DATA
  function buildWordPool() {
    var data = (typeof window !== 'undefined' && window.GRAMMAR_DATA) ? window.GRAMMAR_DATA : null;
    var words = (typeof window !== 'undefined' && window.INTERACTIVE_WORDS) ? window.INTERACTIVE_WORDS : null;
    if (!data) return [];
    var pool = [];
    var genders = ['masculine', 'feminine', 'neuter'];

    for (var g = 0; g < genders.length; g++) {
      var gender = genders[g];
      if (!data[gender]) continue;
      for (var v = 0; v < data[gender].length; v++) {
        var vzor = data[gender][v];
        var vzorName = vzor.vzor;
        var cases = vzor.cases;

        // Build case map from vzor
        var caseMap = {};
        for (var c = 0; c < cases.length; c++) {
          caseMap[cases[c].case] = {
            singular: cases[c].singular,
            plural: cases[c].plural,
            ending_sg: cases[c].ending_singular,
            ending_pl: cases[c].ending_plural
          };
        }

        // Use words from INTERACTIVE_WORDS if available
        var wordList = (words && words[vzorName]) ? words[vzorName] : [{ word: vzorName, stem: vzorName }];

        for (var w = 0; w < wordList.length; w++) {
          pool.push({
            word: wordList[w].word,
            stem: wordList[w].stem,
            vzor: vzorName,
            gender: gender,
            cases: caseMap
          });
        }
      }
    }
    return pool;
  }

  // Pick N random questions
  function generateQuestions(count) {
    var pool = buildWordPool();
    if (pool.length === 0) return [];
    var caseKeys = ['nominativ','genitiv','dativ','akuzativ','vokativ','lokál','instrumentál'];
    var questions = [];
    var shuffled = shuffle(pool);

    for (var i = 0; i < Math.min(count, shuffled.length * 7); i++) {
      var wordObj = shuffled[i % shuffled.length];
      var caseKey = caseKeys[Math.floor(Math.random() * caseKeys.length)];
      var caseData = wordObj.cases[caseKey];
      if (!caseData) continue;

      // Use singular form
      var correctForm = caseData.singular;
      var ending = caseData.ending_sg;
      var cleanEnding = ending.replace(/^-/, '').replace(/!$/, '').replace(/∅/, '');

      // Use the stem from word data, applying the ending
      var stem = wordObj.stem;
      var displayForm = stem + cleanEnding;

      questions.push({
        word: wordObj.word,
        vzor: wordObj.vzor,
        gender: wordObj.gender,
        caseKey: caseKey,
        correctForm: correctForm.replace('!', ''),
        ending: ending,
        stem: stem,
        displayForm: displayForm
      });

      if (questions.length >= count) break;
    }
    return shuffle(questions).slice(0, count);
  }

  // Collect unique endings for distractors
  function collectAllEndings(questions) {
    var data = (typeof window !== 'undefined' && window.GRAMMAR_DATA) ? window.GRAMMAR_DATA : null;
    var endings = {};
    var genders = ['masculine', 'feminine', 'neuter'];
    if (data) {
      for (var g = 0; g < genders.length; g++) {
        if (!data[genders[g]]) continue;
        for (var v = 0; v < data[genders[g]].length; v++) {
          var cases = data[genders[g]][v].cases;
          for (var c = 0; c < cases.length; c++) {
            endings[cases[c].ending_singular] = true;
            endings[cases[c].ending_plural] = true;
          }
        }
      }
    }
    // Also add question endings
    for (var q = 0; q < questions.length; q++) {
      endings[questions[q].ending] = true;
    }
    return Object.keys(endings).filter(function(e) { return e && e !== '-∅'; });
  }

  function startEndingsGame(containerId) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
    if (!container) return;

    var questions = generateQuestions(20);
    if (questions.length === 0) {
      container.innerHTML = '<p>Данные не найдены.</p>';
      return;
    }

    var allEndings = collectAllEndings(questions);
    var current = 0;
    var score = 0;
    var total = questions.length;

    function renderQuestion() {
      if (current >= total) {
        renderResult();
        return;
      }
      var q = questions[current];
      var caseName = CASE_NAMES[q.caseKey] || q.caseKey;
      var caseRu = CASE_NAMES_RU[q.caseKey] || '';

      // Build ending options: correct + 5 random distractors (no visual duplicates)
      var correctDisplay = q.ending.replace(/^-/, '').replace(/!$/, '') || '∅';
      var options = [{ raw: q.ending, display: correctDisplay }];
      var shuffledEndings = shuffle(allEndings);
      var usedDisplays = {};
      usedDisplays[correctDisplay] = true;

      for (var i = 0; i < shuffledEndings.length && options.length < 6; i++) {
        var d = shuffledEndings[i].replace(/^-/, '').replace(/!$/, '') || '∅';
        if (!usedDisplays[d]) {
          usedDisplays[d] = true;
          options.push({ raw: shuffledEndings[i], display: d });
        }
      }
      options = shuffle(options);

      var html = '<div class="endings-game">';
      html += '<div class="game-progress">' + (current + 1) + ' / ' + total + ' | Счёт: ' + score + '</div>';
      html += '<div class="game-question">';
      html += '<div class="game-case">' + escapeHtml(caseName) + '</div>';
      html += '<div class="game-case-ru">' + escapeHtml(caseRu) + '</div>';
      html += '<div class="game-word-info">Взор: <strong>' + escapeHtml(q.vzor) + '</strong> (' + escapeHtml(q.gender === 'masculine' ? 'муж.' : q.gender === 'feminine' ? 'жен.' : 'ср.') + ')</div>';
      html += '<div class="game-stem">';
      html += '<span class="stem-text">' + escapeHtml(q.word) + '</span>';
      html += '<span class="stem-arrow">→</span>';
      html += '<span class="stem-base">' + escapeHtml(q.stem) + '</span>';
      html += '<span class="drop-zone" id="drop-zone">?</span>';
      html += '</div>';
      html += '</div>';

      html += '<div class="game-options" id="ending-options">';
      for (var j = 0; j < options.length; j++) {
        html += '<div class="ending-chip" draggable="true" data-ending="' + escapeHtml(options[j].display) + '">' + escapeHtml(options[j].display) + '</div>';
      }
      html += '</div>';

      html += '<div class="game-feedback" id="game-feedback" style="display:none;"></div>';
      html += '<button class="game-next-btn" id="game-next" style="display:none;">Дальше →</button>';
      html += '</div>';

      container.innerHTML = html;
      attachDragListeners(q, correctDisplay);
    }

    function attachDragListeners(q, correctDisplay) {
      var chips = container.querySelectorAll('.ending-chip');
      var dropZone = container.querySelector('#drop-zone');
      var feedback = container.querySelector('#game-feedback');
      var nextBtn = container.querySelector('#game-next');
      var answered = false;

      // Drag events
      for (var i = 0; i < chips.length; i++) {
        chips[i].addEventListener('dragstart', function (e) {
          if (answered) return;
          e.dataTransfer.setData('text/plain', this.getAttribute('data-ending'));
          this.classList.add('dragging');
        });
        chips[i].addEventListener('dragend', function () {
          this.classList.remove('dragging');
        });
        // Click as alternative to drag
        chips[i].addEventListener('click', function () {
          if (answered) return;
          handleAnswer(this.getAttribute('data-ending'), q, correctDisplay, feedback, nextBtn, chips, dropZone);
          answered = true;
        });
      }

      if (dropZone) {
        dropZone.addEventListener('dragover', function (e) {
          e.preventDefault();
          if (!answered) this.classList.add('drag-over');
        });
        dropZone.addEventListener('dragleave', function () {
          this.classList.remove('drag-over');
        });
        dropZone.addEventListener('drop', function (e) {
          e.preventDefault();
          this.classList.remove('drag-over');
          if (answered) return;
          var ending = e.dataTransfer.getData('text/plain');
          handleAnswer(ending, q, correctDisplay, feedback, nextBtn, chips, dropZone);
          answered = true;
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          current++;
          renderQuestion();
        });
      }
    }

    function handleAnswer(selectedEnding, q, correctDisplay, feedback, nextBtn, chips, dropZone) {
      var isCorrect = selectedEnding === correctDisplay;

      if (dropZone) {
        dropZone.textContent = selectedEnding;
        dropZone.classList.add(isCorrect ? 'correct' : 'incorrect');
      }

      // Highlight chips
      for (var i = 0; i < chips.length; i++) {
        var chipEnding = chips[i].getAttribute('data-ending');
        if (chipEnding === correctDisplay) {
          chips[i].classList.add('chip-correct');
        } else if (chipEnding === selectedEnding && !isCorrect) {
          chips[i].classList.add('chip-incorrect');
        }
        chips[i].style.pointerEvents = 'none';
        chips[i].setAttribute('draggable', 'false');
      }

      if (isCorrect) {
        score++;
        feedback.innerHTML = '<span class="fb-correct">✓ Правильно!</span> <strong>' + escapeHtml(q.correctForm) + '</strong>';
      } else {
        feedback.innerHTML = '<span class="fb-incorrect">✗ Неправильно.</span> Правильный ответ: <strong>' + escapeHtml(q.correctForm) + '</strong> (окончание: ' + escapeHtml(correctDisplay) + ')';
      }
      feedback.style.display = 'block';
      nextBtn.style.display = 'inline-block';
    }

    function renderResult() {
      var pct = Math.round(score / total * 100);
      var emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
      var html = '<div class="game-result">';
      html += '<h2>' + emoji + ' Результат: ' + score + ' из ' + total + ' (' + pct + '%)</h2>';
      if (pct >= 80) html += '<p>Отличный результат! Вы хорошо знаете окончания.</p>';
      else if (pct >= 60) html += '<p>Неплохо! Но стоит повторить некоторые взоры.</p>';
      else html += '<p>Нужно больше практики. Повторите таблицы склонений.</p>';
      html += '<button class="game-restart-btn" id="game-restart">Играть снова</button>';
      html += '</div>';
      container.innerHTML = html;
      container.querySelector('#game-restart').addEventListener('click', function () {
        questions = generateQuestions(20);
        current = 0;
        score = 0;
        total = questions.length;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  function startAdjectiveGame(containerId) {
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;
    if (!container) return;

    var data = (typeof window !== 'undefined' && window.GRAMMAR_DATA) ? window.GRAMMAR_DATA : null;
    var adjWords = (typeof window !== 'undefined' && window.INTERACTIVE_ADJECTIVES) ? window.INTERACTIVE_ADJECTIVES : null;
    if (!data || !data.adjective) { container.innerHTML = '<p>Данные не найдены.</p>'; return; }

    var GENDERS = [
      { key: 'masculine_singular', label: 'Муж. ед.ч.' },
      { key: 'feminine_singular', label: 'Жен. ед.ч.' },
      { key: 'neuter_singular', label: 'Ср. ед.ч.' },
      { key: 'plural', label: 'Мн. число' }
    ];

    // Build adjective questions
    function genAdjQuestions(count) {
      var caseKeys = ['nominativ','genitiv','dativ','akuzativ','lokál','instrumentál'];
      var questions = [];
      var vzory = data.adjective;

      for (var v = 0; v < vzory.length; v++) {
        var vzor = vzory[v];
        var vzorName = vzor.vzor;
        var wordList = (adjWords && adjWords[vzorName]) ? adjWords[vzorName] : [{ word: vzorName, stem: vzorName.replace(/ý$|í$/, '') }];

        for (var w = 0; w < wordList.length; w++) {
          for (var ci = 0; ci < caseKeys.length; ci++) {
            var caseKey = caseKeys[ci];
            var caseData = null;
            for (var c = 0; c < vzor.cases.length; c++) {
              if (vzor.cases[c].case === caseKey) { caseData = vzor.cases[c]; break; }
            }
            if (!caseData) continue;

            var genderObj = GENDERS[Math.floor(Math.random() * GENDERS.length)];
            var correctForm = caseData[genderObj.key];
            if (!correctForm) continue;
            correctForm = correctForm.replace('!', '').split('/')[0]; // take first variant

            questions.push({
              word: wordList[w].word,
              stem: wordList[w].stem,
              vzor: vzorName,
              caseKey: caseKey,
              genderKey: genderObj.key,
              genderLabel: genderObj.label,
              correctForm: correctForm,
              caseData: caseData
            });
          }
        }
      }
      return shuffle(questions).slice(0, count);
    }

    // Collect all unique adjective endings for distractors
    function collectAdjEndings() {
      var endings = {};
      var vzory = data.adjective;
      for (var v = 0; v < vzory.length; v++) {
        for (var c = 0; c < vzory[v].cases.length; c++) {
          var cd = vzory[v].cases[c];
          for (var g = 0; g < GENDERS.length; g++) {
            var form = cd[GENDERS[g].key];
            if (form) {
              form.replace('!', '').split('/').forEach(function(f) {
                // Extract ending from vzor form
                var vzorStem = vzory[v].vzor.replace(/ý$|í$/, '');
                if (f.startsWith(vzorStem)) {
                  endings[f.substring(vzorStem.length)] = true;
                }
              });
            }
          }
        }
      }
      return Object.keys(endings).filter(function(e) { return e; });
    }

    var questions = genAdjQuestions(20);
    var allEndings = collectAdjEndings();
    var current = 0, score = 0, total = questions.length;

    function renderQ() {
      if (current >= total) { renderRes(); return; }
      var q = questions[current];
      var caseName = CASE_NAMES[q.caseKey] || q.caseKey;
      var caseRu = CASE_NAMES_RU[q.caseKey] || '';

      // Extract correct ending from the form
      var correctEnding = q.correctForm.length > q.stem.length ? q.correctForm.substring(q.stem.length) : q.correctForm;

      // Build options
      var opts = [correctEnding];
      var used = {}; used[correctEnding] = true;
      var sh = shuffle(allEndings);
      for (var i = 0; i < sh.length && opts.length < 6; i++) {
        if (!used[sh[i]]) { used[sh[i]] = true; opts.push(sh[i]); }
      }
      opts = shuffle(opts);

      var html = '<div class="endings-game">';
      html += '<div class="game-progress">' + (current+1) + ' / ' + total + ' | Счёт: ' + score + '</div>';
      html += '<div class="game-question">';
      html += '<div class="game-case">' + escapeHtml(caseName) + ' — ' + escapeHtml(q.genderLabel) + '</div>';
      html += '<div class="game-case-ru">' + escapeHtml(caseRu) + '</div>';
      html += '<div class="game-word-info">Взор: <strong>' + escapeHtml(q.vzor) + '</strong></div>';
      html += '<div class="game-stem">';
      html += '<span class="stem-text">' + escapeHtml(q.word) + '</span>';
      html += '<span class="stem-arrow">→</span>';
      html += '<span class="stem-base">' + escapeHtml(q.stem) + '</span>';
      html += '<span class="drop-zone" id="drop-zone">?</span>';
      html += '</div></div>';
      html += '<div class="game-options" id="ending-options">';
      for (var j = 0; j < opts.length; j++) {
        html += '<div class="ending-chip" draggable="true" data-ending="' + escapeHtml(opts[j]) + '">' + escapeHtml(opts[j]) + '</div>';
      }
      html += '</div>';
      html += '<div class="game-feedback" id="game-feedback" style="display:none;"></div>';
      html += '<button class="game-next-btn" id="game-next" style="display:none;">Дальше →</button>';
      html += '</div>';
      container.innerHTML = html;

      // Attach listeners
      var chips = container.querySelectorAll('.ending-chip');
      var dropZone = container.querySelector('#drop-zone');
      var feedback = container.querySelector('#game-feedback');
      var nextBtn = container.querySelector('#game-next');
      var answered = false;

      function handleAns(sel) {
        if (answered) return;
        answered = true;
        var isCorrect = sel === correctEnding;
        if (dropZone) { dropZone.textContent = sel; dropZone.classList.add(isCorrect ? 'correct' : 'incorrect'); }
        for (var i = 0; i < chips.length; i++) {
          var ce = chips[i].getAttribute('data-ending');
          if (ce === correctEnding) chips[i].classList.add('chip-correct');
          else if (ce === sel && !isCorrect) chips[i].classList.add('chip-incorrect');
          chips[i].style.pointerEvents = 'none';
        }
        if (isCorrect) { score++; feedback.innerHTML = '<span class="fb-correct">✓ Правильно!</span> <strong>' + escapeHtml(q.correctForm) + '</strong>'; }
        else { feedback.innerHTML = '<span class="fb-incorrect">✗ Неправильно.</span> Правильный ответ: <strong>' + escapeHtml(q.correctForm) + '</strong> (окончание: ' + escapeHtml(correctEnding) + ')'; }
        feedback.style.display = 'block';
        nextBtn.style.display = 'inline-block';
      }

      for (var k = 0; k < chips.length; k++) {
        chips[k].addEventListener('click', function() { handleAns(this.getAttribute('data-ending')); });
        chips[k].addEventListener('dragstart', function(e) { e.dataTransfer.setData('text/plain', this.getAttribute('data-ending')); });
      }
      if (dropZone) {
        dropZone.addEventListener('dragover', function(e) { e.preventDefault(); if (!answered) this.classList.add('drag-over'); });
        dropZone.addEventListener('dragleave', function() { this.classList.remove('drag-over'); });
        dropZone.addEventListener('drop', function(e) { e.preventDefault(); this.classList.remove('drag-over'); handleAns(e.dataTransfer.getData('text/plain')); });
      }
      if (nextBtn) { nextBtn.addEventListener('click', function() { current++; renderQ(); }); }
    }

    function renderRes() {
      var pct = Math.round(score / total * 100);
      var emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
      container.innerHTML = '<div class="game-result"><h2>' + emoji + ' Результат: ' + score + ' из ' + total + ' (' + pct + '%)</h2>' +
        (pct >= 80 ? '<p>Отлично! Прилагательные вам даются легко.</p>' : pct >= 60 ? '<p>Неплохо! Повторите таблицы прилагательных.</p>' : '<p>Нужно больше практики с прилагательными.</p>') +
        '<button class="game-restart-btn" id="game-restart">Играть снова</button></div>';
      container.querySelector('#game-restart').addEventListener('click', function() {
        questions = genAdjQuestions(20); current = 0; score = 0; total = questions.length; renderQ();
      });
    }

    renderQ();
  }

  if (typeof window !== 'undefined') {
    window.startEndingsGame = startEndingsGame;
    window.startAdjectiveGame = startAdjectiveGame;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { startEndingsGame: startEndingsGame, startAdjectiveGame: startAdjectiveGame };
  }
})();
