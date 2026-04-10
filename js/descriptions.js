// js/descriptions.js — Descriptions and letters module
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

  function getData() {
    return (typeof window !== 'undefined' && window.DESCRIPTIONS_DATA)
      ? window.DESCRIPTIONS_DATA
      : (typeof DESCRIPTIONS_DATA !== 'undefined' ? DESCRIPTIONS_DATA : null);
  }

  function renderDescriptionCategories(categoriesContainerId, contentContainerId) {
    var data = getData();
    var categoriesContainer = typeof document !== 'undefined' ? document.getElementById(categoriesContainerId) : null;
    var contentContainer = typeof document !== 'undefined' ? document.getElementById(contentContainerId) : null;

    if (!data || !data.categories) {
      if (categoriesContainer) {
        categoriesContainer.innerHTML = '<p>Данные не найдены.</p>';
      }
      return '';
    }

    var keys = Object.keys(data.categories);
    var html = '<div class="desc-category-grid">';

    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var cat = data.categories[key];
      html += '<div class="desc-category-card" data-category="' + escapeHtml(key) + '">';
      html += '<h3>' + escapeHtml(cat.title) + '</h3>';
      html += '<p>' + cat.items.length + ' примеров</p>';
      html += '</div>';
    }

    html += '</div>';

    if (categoriesContainer) {
      categoriesContainer.innerHTML = html;

      var cards = categoriesContainer.querySelectorAll('.desc-category-card');
      for (var c = 0; c < cards.length; c++) {
        cards[c].addEventListener('click', function () {
          var allCards = categoriesContainer.querySelectorAll('.desc-category-card');
          for (var j = 0; j < allCards.length; j++) {
            allCards[j].classList.remove('active');
          }
          this.classList.add('active');
          var categoryKey = this.getAttribute('data-category');
          renderDescriptionCategory(contentContainerId, categoryKey);
        });
      }
    }

    return html;
  }

  function renderDescriptionCategory(containerId, categoryKey) {
    var data = getData();
    var container = typeof document !== 'undefined' ? document.getElementById(containerId) : null;

    if (!data || !data.categories || !data.categories[categoryKey]) {
      if (container) {
        container.innerHTML = '<p>Категория не найдена.</p>';
      }
      return '';
    }

    var cat = data.categories[categoryKey];
    var items = cat.items;
    var html = '<h2>' + escapeHtml(cat.title) + '</h2>';

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      html += '<div class="desc-item">';
      html += '<h3>' + escapeHtml(item.title) + '</h3>';
      html += '<details><summary>Показать текст</summary>';
      html += '<div class="desc-text">' + escapeHtml(item.czech).replace(/\n/g, '<br>') + '</div>';
      var wordCount = item.czech.trim().split(/\s+/).length;
      html += '<div class="desc-word-count">' + wordCount + ' слов</div>';
      html += '<div class="desc-text-ru">' + escapeHtml(item.russian).replace(/\n/g, '<br>') + '</div>';
      html += '</details>';
      html += '</div>';
    }

    if (container) {
      container.innerHTML = html;
    }

    return html;
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.renderDescriptionCategories = renderDescriptionCategories;
    window.renderDescriptionCategory = renderDescriptionCategory;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      renderDescriptionCategories: renderDescriptionCategories,
      renderDescriptionCategory: renderDescriptionCategory
    };
  }
})();
