// js/interactive-verbs.js — Интерактивные игры для спряжения глаголов
(function () {
  function escapeHtml(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random()*(i+1)); var t=r[i]; r[i]=r[j]; r[j]=t; }
    return r;
  }

  var PERSONS = [
    { key: 'ja', label: 'já' },
    { key: 'ty', label: 'ty' },
    { key: 'on_ona_ono', label: 'on/ona/ono' },
    { key: 'my', label: 'my' },
    { key: 'vy', label: 'vy' },
    { key: 'oni_ony_ona', label: 'oni/ony/ona' }
  ];
  var PAST_M = [
    { key: 'ja', label: 'já (muž.)' }, { key: 'ty', label: 'ty (muž.)' }, { key: 'on', label: 'on' },
    { key: 'my', label: 'my (muž.)' }, { key: 'vy', label: 'vy (muž.)' }, { key: 'oni', label: 'oni' }
  ];
  var TENSES = [
    { key: 'present', label: 'Настоящее время', persons: PERSONS },
    { key: 'past_m', label: 'Прошедшее время (муж.)', persons: PAST_M },
    { key: 'future', label: 'Будущее время', persons: PERSONS },
    { key: 'imperative', label: 'Повелительное', persons: [{ key:'ty', label:'ty' },{ key:'my', label:'my' },{ key:'vy', label:'vy' }] }
  ];

  function getVerbs() {
    var d = (typeof window !== 'undefined' && window.GRAMMAR_DATA) ? window.GRAMMAR_DATA : null;
    return (d && d.verbs) ? d.verbs : [];
  }

  // ========== GAME 1: Подбери форму ==========
  function startVerbFormsGame(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var verbs = getVerbs();
    if (!verbs.length) { container.innerHTML = '<p>Данные не найдены.</p>'; return; }

    var questions = [], allForms = [];
    // Build questions and collect all forms for distractors
    for (var v = 0; v < verbs.length; v++) {
      var conj = verbs[v].conjugation;
      for (var t = 0; t < TENSES.length; t++) {
        var tense = TENSES[t];
        if (!conj[tense.key]) continue;
        var forms = conj[tense.key];
        for (var p = 0; p < tense.persons.length; p++) {
          var person = tense.persons[p];
          if (!forms[person.key]) continue;
          var form = forms[person.key].split('/')[0]; // first variant
          allForms.push(form);
          questions.push({
            verb: verbs[v].verb, translation: verbs[v].translation,
            tense: tense.label, tenseKey: tense.key,
            person: person.label, personKey: person.key,
            correctForm: form
          });
        }
      }
    }
    questions = shuffle(questions).slice(0, 20);
    var current = 0, score = 0, total = questions.length;

    function render() {
      if (current >= total) { renderResult(container, score, total, 'Спряжение глаголов', function() { questions = shuffle(questions); current=0; score=0; render(); }); return; }
      var q = questions[current];
      var opts = [q.correctForm];
      var sh = shuffle(allForms);
      var used = {}; used[q.correctForm] = true;
      for (var i = 0; i < sh.length && opts.length < 6; i++) { if (!used[sh[i]]) { used[sh[i]]=true; opts.push(sh[i]); } }
      opts = shuffle(opts);

      var html = '<div class="endings-game">';
      html += '<div class="game-progress">' + (current+1) + ' / ' + total + ' | Счёт: ' + score + '</div>';
      html += '<div class="game-question">';
      html += '<div class="game-case">' + escapeHtml(q.verb) + ' — ' + escapeHtml(q.translation) + '</div>';
      html += '<div class="game-case-ru">' + escapeHtml(q.tense) + ', ' + escapeHtml(q.person) + '</div>';
      html += '<div class="game-stem"><span class="stem-base" style="font-size:1.5rem;">?</span></div>';
      html += '</div>';
      html += '<div class="game-options">';
      for (var j = 0; j < opts.length; j++) {
        html += '<div class="ending-chip" data-val="' + escapeHtml(opts[j]) + '">' + escapeHtml(opts[j]) + '</div>';
      }
      html += '</div>';
      html += '<div class="game-feedback" id="gfb" style="display:none;"></div>';
      html += '<button class="game-next-btn" id="gnx" style="display:none;">Дальше →</button></div>';
      container.innerHTML = html;

      var chips = container.querySelectorAll('.ending-chip');
      var fb = container.querySelector('#gfb');
      var nx = container.querySelector('#gnx');
      var done = false;
      for (var k = 0; k < chips.length; k++) {
        chips[k].addEventListener('click', function() {
          if (done) return; done = true;
          var sel = this.getAttribute('data-val');
          var ok = sel === q.correctForm;
          for (var m = 0; m < chips.length; m++) {
            var cv = chips[m].getAttribute('data-val');
            if (cv === q.correctForm) chips[m].classList.add('chip-correct');
            else if (cv === sel && !ok) chips[m].classList.add('chip-incorrect');
            chips[m].style.pointerEvents = 'none';
          }
          if (ok) { score++; fb.innerHTML = '<span class="fb-correct">✓ Правильно!</span> <strong>' + escapeHtml(q.correctForm) + '</strong>'; }
          else { fb.innerHTML = '<span class="fb-incorrect">✗</span> Правильный ответ: <strong>' + escapeHtml(q.correctForm) + '</strong>'; }
          fb.style.display = 'block'; nx.style.display = 'inline-block';
        });
      }
      nx.addEventListener('click', function() { current++; render(); });
    }
    render();
  }

  // ========== GAME 2: Спряжение на скорость ==========
  function startVerbSpeedGame(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var verbs = getVerbs().filter(function(v) { return v.conjugation && v.conjugation.present; });
    if (!verbs.length) { container.innerHTML = '<p>Данные не найдены.</p>'; return; }

    var rounds = shuffle(verbs).slice(0, 10);
    var current = 0, totalScore = 0;

    function renderRound() {
      if (current >= rounds.length) {
        renderResult(container, totalScore, rounds.length * 6, 'Спряжение на скорость', function() {
          rounds = shuffle(verbs).slice(0, 10); current = 0; totalScore = 0; renderRound();
        });
        return;
      }
      var v = rounds[current];
      var tense = v.conjugation.present;
      var personKeys = Object.keys(tense);
      var startTime = Date.now();

      var html = '<div class="endings-game">';
      html += '<div class="game-progress">Глагол ' + (current+1) + ' / ' + rounds.length + ' | Очки: ' + totalScore + '</div>';
      html += '<div class="game-question">';
      html += '<div class="game-case">' + escapeHtml(v.verb) + ' — ' + escapeHtml(v.translation) + '</div>';
      html += '<div class="game-case-ru">Настоящее время — впишите все формы</div>';
      html += '</div>';
      html += '<div class="speed-inputs">';
      for (var i = 0; i < personKeys.length; i++) {
        var label = personKeys[i].replace(/_/g, '/');
        html += '<div class="speed-row"><label>' + escapeHtml(label) + ':</label>';
        html += '<input type="text" class="speed-input" data-key="' + escapeHtml(personKeys[i]) + '" placeholder="..." autocomplete="off"></div>';
      }
      html += '</div>';
      html += '<button class="game-next-btn" id="speed-check" style="display:inline-block;">Проверить</button>';
      html += '<div class="game-feedback" id="gfb" style="display:none;"></div>';
      html += '<button class="game-next-btn" id="gnx" style="display:none;">Дальше →</button>';
      html += '</div>';
      container.innerHTML = html;

      var inputs = container.querySelectorAll('.speed-input');
      var checkBtn = container.querySelector('#speed-check');
      var fb = container.querySelector('#gfb');
      var nx = container.querySelector('#gnx');

      // Focus first input
      if (inputs.length > 0) inputs[0].focus();

      // Tab through inputs on Enter
      for (var j = 0; j < inputs.length; j++) {
        (function(idx) {
          inputs[idx].addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
              e.preventDefault();
              if (idx < inputs.length - 1) inputs[idx+1].focus();
              else checkBtn.click();
            }
          });
        })(j);
      }

      checkBtn.addEventListener('click', function() {
        checkBtn.style.display = 'none';
        var elapsed = Math.round((Date.now() - startTime) / 1000);
        var roundScore = 0;
        var fbHtml = '<div style="margin-bottom:0.5rem;">Время: ' + elapsed + ' сек.</div>';
        for (var k = 0; k < inputs.length; k++) {
          var key = inputs[k].getAttribute('data-key');
          var correct = tense[key].split('/')[0].trim();
          var answer = inputs[k].value.trim();
          var ok = answer.toLowerCase() === correct.toLowerCase();
          if (ok) { roundScore++; inputs[k].classList.add('correct'); }
          else { inputs[k].classList.add('incorrect'); }
          fbHtml += '<div>' + escapeHtml(key.replace(/_/g,'/')) + ': ';
          if (ok) fbHtml += '<span class="fb-correct">✓ ' + escapeHtml(answer) + '</span>';
          else fbHtml += '<span class="fb-incorrect">✗ ' + escapeHtml(answer || '—') + '</span> → <strong>' + escapeHtml(correct) + '</strong>';
          fbHtml += '</div>';
          inputs[k].disabled = true;
        }
        totalScore += roundScore;
        fb.innerHTML = fbHtml;
        fb.style.display = 'block';
        nx.style.display = 'inline-block';
      });
      nx.addEventListener('click', function() { current++; renderRound(); });
    }
    renderRound();
  }

  // ========== GAME 3: Совершенный или несовершенный ==========
  function startAspectGame(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var ASPECT_QUESTIONS = [
      { sentence: "Zítra ___ dopis.", options: ["napíšu (сов.)", "budu psát (несов.)"], correct: 0, explanation: "Zítra = конкретное действие в будущем → совершенный вид. Napíšu = я напишу." },
      { sentence: "Každý den ___ e-maily.", options: ["píšu (несов.)", "napíšu (сов.)"], correct: 0, explanation: "Každý den = регулярное действие → несовершенный вид. Píšu = я пишу." },
      { sentence: "Včera jsem ___ knihu.", options: ["četl (несов.)", "přečetl (сов.)"], correct: 0, explanation: "Četl = читал (процесс). Přečetl = прочитал (завершил). Без контекста завершения → несов." },
      { sentence: "Konečně jsem ___ tu knihu!", options: ["přečetl (сов.)", "četl (несов.)"], correct: 0, explanation: "Konečně = наконец → действие завершено → совершенный вид. Přečetl = прочитал." },
      { sentence: "Zítra ___ celý den.", options: ["budu pracovat (несов.)", "odpracuji (сов.)"], correct: 0, explanation: "Celý den = длительность → несовершенный вид. Budu pracovat = буду работать." },
      { sentence: "___ ti zítra večer.", options: ["Zavolám (сов.)", "Budu volat (несов.)"], correct: 0, explanation: "Однократное действие в будущем → совершенный. Zavolám = позвоню." },
      { sentence: "Každé ráno ___ kávu.", options: ["piju (несов.)", "vypiju (сов.)"], correct: 0, explanation: "Každé ráno = регулярно → несовершенный. Piju = пью." },
      { sentence: "___ ten film? Byl dobrý?", options: ["Viděl jsi (несов.)", "Uviděl jsi (сов.)"], correct: 0, explanation: "Viděl jsi = ты видел (общий вопрос об опыте) → несовершенный." },
      { sentence: "Musím ___ ten formulář.", options: ["vyplnit (сов.)", "vyplňovat (несов.)"], correct: 0, explanation: "Musím + конкретная задача → совершенный. Vyplnit = заполнить (один раз)." },
      { sentence: "Celé odpoledne jsem ___ byt.", options: ["uklízel (несов.)", "uklidil (сов.)"], correct: 0, explanation: "Celé odpoledne = длительность → несовершенный. Uklízel = убирал (процесс)." },
      { sentence: "Už jsem ___ úkol.", options: ["udělal (сов.)", "dělal (несов.)"], correct: 0, explanation: "Už = уже → действие завершено → совершенный. Udělal = сделал." },
      { sentence: "Rád ___ české filmy.", options: ["sleduju (несов.)", "zhlédnu (сов.)"], correct: 0, explanation: "Rád + общее утверждение → несовершенный. Sleduju = смотрю (регулярно)." },
      { sentence: "Počkej, ___ ti to.", options: ["vysvětlím (сов.)", "budu vysvětlovat (несов.)"], correct: 0, explanation: "Počkej = подожди → сейчас объясню (однократно) → совершенный." },
      { sentence: "Hodinu jsem ___ na autobus.", options: ["čekal (несов.)", "počkal (сов.)"], correct: 0, explanation: "Hodinu = длительность → несовершенный. Čekal = ждал (процесс)." },
      { sentence: "Příští týden ___ do Brna.", options: ["pojedu (сов.)", "budu jezdit (несов.)"], correct: 0, explanation: "Příští týden + конкретная поездка → совершенный. Pojedu = поеду." },
      { sentence: "V létě často ___ na kole.", options: ["jezdím (несов.)", "pojedu (сов.)"], correct: 0, explanation: "Často = регулярно → несовершенный. Jezdím = езжу." },
      { sentence: "___ jsem nový telefon.", options: ["Koupil (сов.)", "Kupoval (несов.)"], correct: 0, explanation: "Конкретная покупка → совершенный. Koupil = купил." },
      { sentence: "Celý den jsem ___ po obchodech.", options: ["nakupoval (несов.)", "nakoupil (сов.)"], correct: 0, explanation: "Celý den = длительность → несовершенный. Nakupoval = покупал (ходил по магазинам)." },
      { sentence: "Můžeš mi ___ s tím?", options: ["pomoci (сов.)", "pomáhat (несов.)"], correct: 0, explanation: "Конкретная просьба → совершенный. Pomoci = помочь (один раз)." },
      { sentence: "Vždycky mi ___.", options: ["pomáháš (несов.)", "pomůžeš (сов.)"], correct: 0, explanation: "Vždycky = всегда → регулярно → несовершенный. Pomáháš = помогаешь." }
    ];

    var questions = shuffle(ASPECT_QUESTIONS).slice(0, 15);
    var current = 0, score = 0, total = questions.length;

    function render() {
      if (current >= total) {
        renderResult(container, score, total, 'Вид глагола', function() {
          questions = shuffle(ASPECT_QUESTIONS).slice(0, 15); current=0; score=0; render();
        });
        return;
      }
      var q = questions[current];
      var html = '<div class="endings-game">';
      html += '<div class="game-progress">' + (current+1) + ' / ' + total + ' | Счёт: ' + score + '</div>';
      html += '<div class="game-question">';
      html += '<div class="game-case">Выберите правильную форму:</div>';
      html += '<div class="game-stem" style="font-size:1.15rem;flex-wrap:wrap;">' + escapeHtml(q.sentence) + '</div>';
      html += '</div>';
      html += '<div class="game-options">';
      for (var j = 0; j < q.options.length; j++) {
        html += '<div class="ending-chip" style="min-width:120px;" data-idx="' + j + '">' + escapeHtml(q.options[j]) + '</div>';
      }
      html += '</div>';
      html += '<div class="game-feedback" id="gfb" style="display:none;"></div>';
      html += '<button class="game-next-btn" id="gnx" style="display:none;">Дальше →</button></div>';
      container.innerHTML = html;

      var chips = container.querySelectorAll('.ending-chip');
      var fb = container.querySelector('#gfb');
      var nx = container.querySelector('#gnx');
      var done = false;
      for (var k = 0; k < chips.length; k++) {
        chips[k].addEventListener('click', function() {
          if (done) return; done = true;
          var idx = parseInt(this.getAttribute('data-idx'));
          var ok = idx === q.correct;
          for (var m = 0; m < chips.length; m++) {
            var ci = parseInt(chips[m].getAttribute('data-idx'));
            if (ci === q.correct) chips[m].classList.add('chip-correct');
            else if (ci === idx && !ok) chips[m].classList.add('chip-incorrect');
            chips[m].style.pointerEvents = 'none';
          }
          if (ok) { score++; fb.innerHTML = '<span class="fb-correct">✓ Правильно!</span> ' + escapeHtml(q.explanation); }
          else { fb.innerHTML = '<span class="fb-incorrect">✗</span> ' + escapeHtml(q.explanation); }
          fb.style.display = 'block'; nx.style.display = 'inline-block';
        });
      }
      nx.addEventListener('click', function() { current++; render(); });
    }
    render();
  }

  // ========== GAME 4: Собери предложение (порядок слов) ==========
  function startWordOrderGame(containerId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var SENTENCES = [
      { words: ["Včera", "jsem", "se", "učil", "česky"], correct: "Včera jsem se učil česky.", hint: "Вчера я учил чешский." },
      { words: ["Jak", "se", "jmenujete"], correct: "Jak se jmenujete?", hint: "Как вас зовут?" },
      { words: ["Koupil", "jsem", "si", "nový", "telefon"], correct: "Koupil jsem si nový telefon.", hint: "Я купил себе новый телефон." },
      { words: ["Kde", "jste", "byl", "včera"], correct: "Kde jste byl včera?", hint: "Где вы были вчера?" },
      { words: ["Chtěl", "bych", "kávu"], correct: "Chtěl bych kávu.", hint: "Я бы хотел кофе." },
      { words: ["Ráno", "se", "sprchuju"], correct: "Ráno se sprchuju.", hint: "Утром я принимаю душ." },
      { words: ["Proč", "jste", "se", "rozhodli", "odjet"], correct: "Proč jste se rozhodli odjet?", hint: "Почему вы решили уехать?" },
      { words: ["Řekl", "jsem", "mu", "to"], correct: "Řekl jsem mu to.", hint: "Я ему это сказал." },
      { words: ["Česky", "se", "učím", "každý", "den"], correct: "Česky se učím každý den.", hint: "Чешский я учу каждый день." },
      { words: ["Mohli", "byste", "mi", "pomoci"], correct: "Mohli byste mi pomoci?", hint: "Вы бы могли мне помочь?" },
      { words: ["Včera", "jsem", "se", "mu", "omluvil"], correct: "Včera jsem se mu omluvil.", hint: "Вчера я перед ним извинился." },
      { words: ["Chtěl", "bych", "se", "zeptat"], correct: "Chtěl bych se zeptat.", hint: "Я бы хотел спросить." },
      { words: ["Knihu", "jsem", "si", "koupil", "včera"], correct: "Knihu jsem si koupil včera.", hint: "Книгу я купил вчера." },
      { words: ["Co", "jsi", "dělal", "o", "víkendu"], correct: "Co jsi dělal o víkendu?", hint: "Что ты делал на выходных?" },
      { words: ["Dnes", "jsem", "byl", "v", "Praze"], correct: "Dnes jsem byl v Praze.", hint: "Сегодня я был в Праге." },
      { words: ["Mohl", "bys", "mi", "říct"], correct: "Mohl bys mi říct?", hint: "Ты бы мог мне сказать?" },
      { words: ["Těším", "se", "na", "dovolenou"], correct: "Těším se na dovolenou.", hint: "Жду отпуск с нетерпением." },
      { words: ["Kdy", "jste", "přijeli", "do", "Prahy"], correct: "Kdy jste přijeli do Prahy?", hint: "Когда вы приехали в Прагу?" },
      { words: ["Musím", "se", "naučit", "česky"], correct: "Musím se naučit česky.", hint: "Мне нужно выучить чешский." },
      { words: ["Kdybych", "měl", "čas", "šel", "bych"], correct: "Kdybych měl čas, šel bych.", hint: "Если бы у меня было время, я бы пошёл." }
    ];

    var questions = shuffle(SENTENCES).slice(0, 15);
    var current = 0, score = 0, total = questions.length;

    function render() {
      if (current >= total) {
        renderResult(container, score, total, 'Порядок слов', function() {
          questions = shuffle(SENTENCES).slice(0, 15); current=0; score=0; render();
        });
        return;
      }
      var q = questions[current];
      var shuffledWords = shuffle(q.words);

      var html = '<div class="endings-game">';
      html += '<div class="game-progress">' + (current+1) + ' / ' + total + ' | Счёт: ' + score + '</div>';
      html += '<div class="game-question">';
      html += '<div class="game-case">Составьте предложение в правильном порядке:</div>';
      html += '<div class="game-case-ru">' + escapeHtml(q.hint) + '</div>';
      html += '</div>';

      // Drop zone for assembled sentence
      html += '<div class="word-order-assembled" id="assembled"></div>';

      // Word chips
      html += '<div class="game-options word-order-pool" id="word-pool">';
      for (var j = 0; j < shuffledWords.length; j++) {
        html += '<div class="ending-chip word-chip" data-word="' + escapeHtml(shuffledWords[j]) + '">' + escapeHtml(shuffledWords[j]) + '</div>';
      }
      html += '</div>';

      html += '<div style="margin-top:0.75rem;">';
      html += '<button class="game-next-btn" id="wo-check" style="display:inline-block;margin-right:0.5rem;">Проверить</button>';
      html += '<button class="game-next-btn" id="wo-reset" style="display:inline-block;background:#6c757d;">Сбросить</button>';
      html += '</div>';
      html += '<div class="game-feedback" id="gfb" style="display:none;"></div>';
      html += '<button class="game-next-btn" id="gnx" style="display:none;">Дальше →</button></div>';
      container.innerHTML = html;

      var pool = container.querySelector('#word-pool');
      var assembled = container.querySelector('#assembled');
      var checkBtn = container.querySelector('#wo-check');
      var resetBtn = container.querySelector('#wo-reset');
      var fb = container.querySelector('#gfb');
      var nx = container.querySelector('#gnx');

      // Click to move words between pool and assembled
      function attachChipListeners() {
        var allChips = container.querySelectorAll('.word-chip');
        for (var k = 0; k < allChips.length; k++) {
          allChips[k].onclick = function() {
            if (this.parentElement === pool) {
              assembled.appendChild(this);
            } else {
              pool.appendChild(this);
            }
          };
        }
      }
      attachChipListeners();

      resetBtn.addEventListener('click', function() {
        var inAssembled = assembled.querySelectorAll('.word-chip');
        for (var m = 0; m < inAssembled.length; m++) { pool.appendChild(inAssembled[m]); }
      });

      checkBtn.addEventListener('click', function() {
        var inAssembled = assembled.querySelectorAll('.word-chip');
        var userWords = [];
        for (var m = 0; m < inAssembled.length; m++) { userWords.push(inAssembled[m].getAttribute('data-word')); }
        var userSentence = userWords.join(' ');

        // Normalize for comparison: remove trailing punctuation
        var correctNorm = q.correct.replace(/[.?!,]$/g, '').trim();
        var userNorm = userSentence.replace(/[.?!,]$/g, '').trim();
        var ok = userNorm === correctNorm;

        checkBtn.style.display = 'none';
        resetBtn.style.display = 'none';

        // Disable chips
        var allC = container.querySelectorAll('.word-chip');
        for (var n = 0; n < allC.length; n++) { allC[n].style.pointerEvents = 'none'; }

        if (ok) {
          score++;
          assembled.classList.add('wo-correct');
          fb.innerHTML = '<span class="fb-correct">✓ Правильно!</span> ' + escapeHtml(q.correct);
        } else {
          assembled.classList.add('wo-incorrect');
          fb.innerHTML = '<span class="fb-incorrect">✗ Неправильно.</span> Правильный порядок: <strong>' + escapeHtml(q.correct) + '</strong>';
        }
        fb.style.display = 'block';
        nx.style.display = 'inline-block';
      });
      nx.addEventListener('click', function() { current++; render(); });
    }
    render();
  }

  // ========== Shared result renderer ==========
  function renderResult(container, score, total, title, restartFn) {
    var pct = Math.round(score / total * 100);
    var emoji = pct >= 80 ? '🎉' : pct >= 60 ? '👍' : '📚';
    var msg = pct >= 80 ? 'Отличный результат!' : pct >= 60 ? 'Неплохо! Стоит повторить.' : 'Нужно больше практики.';
    container.innerHTML = '<div class="game-result"><h2>' + emoji + ' ' + escapeHtml(title) + ': ' + score + ' из ' + total + ' (' + pct + '%)</h2><p>' + msg + '</p>' +
      '<button class="game-restart-btn" id="gr">Играть снова</button></div>';
    container.querySelector('#gr').addEventListener('click', restartFn);
  }

  // ========== Exports ==========
  if (typeof window !== 'undefined') {
    window.startVerbFormsGame = startVerbFormsGame;
    window.startVerbSpeedGame = startVerbSpeedGame;
    window.startAspectGame = startAspectGame;
    window.startWordOrderGame = startWordOrderGame;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      startVerbFormsGame: startVerbFormsGame,
      startVerbSpeedGame: startVerbSpeedGame,
      startAspectGame: startAspectGame,
      startWordOrderGame: startWordOrderGame
    };
  }
})();
