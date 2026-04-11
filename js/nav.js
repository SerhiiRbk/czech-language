// js/nav.js — Navigation module

(function () {
  var NAV_ITEMS = [
    { href: 'index.html', label: 'Главная' },
    { href: 'program.html', label: 'Программа' },
    { href: 'grammar.html', label: 'Грамматика' },
    { href: 'vocabulary.html', label: 'Словарь' },
    { href: 'dialogues.html', label: 'Диалоги' },
    { href: 'phrases.html', label: 'Фразы' },
    { href: 'descriptions.html', label: 'Описания' },
    { href: 'flashcards.html', label: 'Карточки' },
    { href: 'quiz.html', label: 'Тесты' },
    { href: 'exercises.html', label: 'Упражнения' },
    { href: 'interactive.html', label: 'Интерактив' }
  ];

  function renderNav(currentPage) {
    var nav = typeof document !== 'undefined' ? document.getElementById('main-nav') : null;

    var brandHtml = '<a href="index.html" class="nav-brand">Чешский A2</a>';

    var hamburgerHtml =
      '<button class="hamburger" aria-label="Меню" aria-expanded="false">' +
        '<span></span><span></span><span></span>' +
      '</button>';

    var linksHtml = '<ul class="nav-links">';
    for (var i = 0; i < NAV_ITEMS.length; i++) {
      var item = NAV_ITEMS[i];
      var activeClass = item.href === currentPage ? ' class="active"' : '';
      linksHtml += '<li><a href="' + item.href + '"' + activeClass + '>' + item.label + '</a></li>';
    }
    linksHtml += '</ul>';

    var html = brandHtml + hamburgerHtml + linksHtml;

    if (nav) {
      nav.innerHTML = html;

      var hamburger = nav.querySelector('.hamburger');
      var navLinks = nav.querySelector('.nav-links');

      if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
          navLinks.classList.toggle('open');
          hamburger.classList.toggle('open');
          var expanded = hamburger.getAttribute('aria-expanded') === 'true';
          hamburger.setAttribute('aria-expanded', String(!expanded));
        });
      }
    }

    return html;
  }

  // Export for browser
  if (typeof window !== 'undefined') {
    window.renderNav = renderNav;
  }

  // Export for Node.js (testing)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { renderNav: renderNav, NAV_ITEMS: NAV_ITEMS };
  }
})();
