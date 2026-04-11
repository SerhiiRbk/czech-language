import { describe, it, expect, beforeEach } from 'vitest';

// Load the nav module in jsdom
beforeEach(() => {
  document.body.innerHTML = '<header><nav id="main-nav"></nav></header>';
  // Reset module state
  delete window.renderNav;
  // Re-evaluate the module
});

// We need to load the IIFE — use a dynamic import workaround
// Since nav.js is an IIFE that attaches to window, we eval it in jsdom
import { readFileSync } from 'fs';
import { resolve } from 'path';

const navCode = readFileSync(resolve(__dirname, 'nav.js'), 'utf-8');

function loadNav() {
  // Reset
  delete window.renderNav;
  const script = new Function(navCode);
  script();
}

describe('renderNav', () => {
  beforeEach(() => {
    document.body.innerHTML = '<header><nav id="main-nav"></nav></header>';
    loadNav();
  });

  it('should be exported to window', () => {
    expect(typeof window.renderNav).toBe('function');
  });

  it('should render nav-brand with correct text', () => {
    window.renderNav('index.html');
    const brand = document.querySelector('.nav-brand');
    expect(brand).not.toBeNull();
    expect(brand.textContent).toBe('Чешский A2');
    expect(brand.getAttribute('href')).toBe('index.html');
  });

  it('should render hamburger button', () => {
    window.renderNav('index.html');
    const hamburger = document.querySelector('.hamburger');
    expect(hamburger).not.toBeNull();
    expect(hamburger.getAttribute('aria-label')).toBe('Меню');
    expect(hamburger.querySelectorAll('span').length).toBe(3);
  });

  it('should render all 11 navigation links', () => {
    window.renderNav('index.html');
    const links = document.querySelectorAll('.nav-links a');
    expect(links.length).toBe(11);
  });

  it('should render links to all pages', () => {
    window.renderNav('index.html');
    const links = document.querySelectorAll('.nav-links a');
    const hrefs = Array.from(links).map(a => a.getAttribute('href'));
    expect(hrefs).toContain('index.html');
    expect(hrefs).toContain('program.html');
    expect(hrefs).toContain('grammar.html');
    expect(hrefs).toContain('vocabulary.html');
    expect(hrefs).toContain('dialogues.html');
    expect(hrefs).toContain('phrases.html');
    expect(hrefs).toContain('descriptions.html');
    expect(hrefs).toContain('flashcards.html');
    expect(hrefs).toContain('quiz.html');
    expect(hrefs).toContain('exercises.html');
  });

  it('should use Russian labels for all menu items', () => {
    window.renderNav('index.html');
    const links = document.querySelectorAll('.nav-links a');
    const labels = Array.from(links).map(a => a.textContent);
    expect(labels).toEqual([
      'Главная', 'Программа', 'Грамматика', 'Словарь',
      'Диалоги', 'Фразы', 'Описания', 'Карточки', 'Тесты', 'Упражнения', 'Интерактив'
    ]);
  });

  it('should highlight the active page with .active class', () => {
    window.renderNav('grammar.html');
    const activeLink = document.querySelector('.nav-links a.active');
    expect(activeLink).not.toBeNull();
    expect(activeLink.getAttribute('href')).toBe('grammar.html');
    expect(activeLink.textContent).toBe('Грамматика');
  });

  it('should only have one active link', () => {
    window.renderNav('vocabulary.html');
    const activeLinks = document.querySelectorAll('.nav-links a.active');
    expect(activeLinks.length).toBe(1);
  });

  it('should have no active link when currentPage does not match', () => {
    window.renderNav('nonexistent.html');
    const activeLinks = document.querySelectorAll('.nav-links a.active');
    expect(activeLinks.length).toBe(0);
  });

  it('should toggle .open class on hamburger click', () => {
    window.renderNav('index.html');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.click();
    expect(navLinks.classList.contains('open')).toBe(true);
    expect(hamburger.classList.contains('open')).toBe(true);
    expect(hamburger.getAttribute('aria-expanded')).toBe('true');

    hamburger.click();
    expect(navLinks.classList.contains('open')).toBe(false);
    expect(hamburger.classList.contains('open')).toBe(false);
    expect(hamburger.getAttribute('aria-expanded')).toBe('false');
  });

  it('should return the generated HTML string', () => {
    const html = window.renderNav('index.html');
    expect(typeof html).toBe('string');
    expect(html).toContain('nav-brand');
    expect(html).toContain('hamburger');
    expect(html).toContain('nav-links');
  });
});
