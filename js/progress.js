// js/progress.js — Progress module

(function () {
  var STORAGE_KEY = 'czech_a2_progress';

  function getDefaultData() {
    return { cards: {}, quizzes: {} };
  }

  function loadData() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) {
        return getDefaultData();
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        // Corrupted data — reset
        localStorage.removeItem(STORAGE_KEY);
        return getDefaultData();
      }
      if (!parsed.cards || typeof parsed.cards !== 'object' || Array.isArray(parsed.cards)) {
        parsed.cards = {};
      }
      if (!parsed.quizzes || typeof parsed.quizzes !== 'object' || Array.isArray(parsed.quizzes)) {
        parsed.quizzes = {};
      }
      return parsed;
    } catch (e) {
      // localStorage unavailable or corrupted JSON
      return getDefaultData();
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // localStorage unavailable (private mode, quota exceeded) — silently fail
    }
  }

  var Progress = {
    saveCardStatus: function (topic, wordId, status) {
      var data = loadData();
      if (!data.cards[topic]) {
        data.cards[topic] = {};
      }
      data.cards[topic][wordId] = status;
      saveData(data);
    },

    getCardStatus: function (topic, wordId) {
      var data = loadData();
      if (data.cards[topic] && data.cards[topic][wordId] !== undefined) {
        return data.cards[topic][wordId];
      }
      return 'new';
    },

    saveQuizResult: function (quizId, score, total) {
      var data = loadData();
      data.quizzes[quizId] = { score: score, total: total };
      saveData(data);
    },

    getQuizResult: function (quizId) {
      var data = loadData();
      if (data.quizzes[quizId]) {
        return data.quizzes[quizId];
      }
      return null;
    },

    getSummary: function () {
      var data = loadData();
      var learnedCount = 0;
      var totalCards = 0;
      var topics = Object.keys(data.cards);
      for (var i = 0; i < topics.length; i++) {
        var words = Object.keys(data.cards[topics[i]]);
        for (var j = 0; j < words.length; j++) {
          totalCards++;
          if (data.cards[topics[i]][words[j]] === 'learned') {
            learnedCount++;
          }
        }
      }

      var quizIds = Object.keys(data.quizzes);
      return {
        cards: { learned: learnedCount, total: totalCards },
        quizzes: { passed: quizIds.length, total: quizIds.length }
      };
    },

    reset: function () {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
        // localStorage unavailable — silently fail
      }
    }
  };

  // Export for browser
  if (typeof window !== 'undefined') {
    window.Progress = Progress;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Progress;
  }
})();
