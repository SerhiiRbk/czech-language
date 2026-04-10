// js/dialogues.test.js — Unit tests for dialogues module
// Feature: czech-a2-exam-prep

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const dialoguesDataCode = readFileSync(resolve(__dirname, '../data/dialogues-data.js'), 'utf-8');
const dialoguesCode = readFileSync(resolve(__dirname, 'dialogues.js'), 'utf-8');

function loadModules() {
  delete window.DIALOGUES_DATA;
  delete window.renderDialogue;
  delete window.showTooltip;
  new Function(dialoguesDataCode)();
  new Function(dialoguesCode)();
}

describe('renderDialogue', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="dialogue-container"></div>';
    loadModules();
  });

  afterEach(() => {
    // Clean up any tooltips
    var tooltip = document.getElementById('keyword-tooltip');
    if (tooltip) tooltip.remove();
  });

  it('renders a dialogue by id', () => {
    window.renderDialogue('dialogue-container', 'intro_d1');
    var container = document.getElementById('dialogue-container');
    expect(container.innerHTML).toContain('В языковой школе');
  });

  it('renders dialogue lines with speaker, czech and russian text', () => {
    window.renderDialogue('dialogue-container', 'intro_d1');
    var lines = document.querySelectorAll('.dialogue-line');
    expect(lines.length).toBeGreaterThan(0);

    var firstLine = lines[0];
    expect(firstLine.querySelector('.dialogue-speaker').textContent).toBe('A');
    expect(firstLine.querySelector('.dialogue-czech').textContent).toContain('Dobrý den');
    expect(firstLine.querySelector('.dialogue-russian').textContent).toContain('Добрый день');
  });

  it('wraps keywords in span.keyword elements', () => {
    window.renderDialogue('dialogue-container', 'intro_d1');
    var keywords = document.querySelectorAll('.keyword');
    expect(keywords.length).toBeGreaterThan(0);
    // First line has keyword "jmenujete"
    expect(keywords[0].textContent).toBe('jmenujete');
  });

  it('keyword spans have data attributes for translation and grammar', () => {
    window.renderDialogue('dialogue-container', 'intro_d1');
    var kw = document.querySelector('.keyword');
    expect(kw.getAttribute('data-translation')).toBeTruthy();
    expect(kw.getAttribute('data-grammar')).toBeTruthy();
  });

  it('shows fallback for unknown dialogue id', () => {
    window.renderDialogue('dialogue-container', 'nonexistent_id');
    var html = document.getElementById('dialogue-container').innerHTML;
    expect(html).toContain('не найден');
  });

  it('returns HTML string', () => {
    var html = window.renderDialogue('dialogue-container', 'family_d1');
    expect(typeof html).toBe('string');
    expect(html).toContain('dialogue-line');
  });

  it('renders dialogues from different topics', () => {
    window.renderDialogue('dialogue-container', 'shop_d1');
    var html = document.getElementById('dialogue-container').innerHTML;
    expect(html).toContain('В продуктовом магазине');
  });
});

describe('showTooltip', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="dialogue-container"></div>';
    loadModules();
    window.renderDialogue('dialogue-container', 'intro_d1');
  });

  afterEach(() => {
    var tooltip = document.getElementById('keyword-tooltip');
    if (tooltip) tooltip.remove();
  });

  it('creates a tooltip element when called', () => {
    var kw = document.querySelector('.keyword');
    window.showTooltip(kw, {
      word: 'jmenujete',
      translation: 'зовут (2-е лицо мн.ч.)',
      grammar: 'jmenovat se — возвратный глагол'
    });
    var tooltip = document.getElementById('keyword-tooltip');
    expect(tooltip).not.toBeNull();
    expect(tooltip.className).toBe('tooltip');
  });

  it('tooltip contains word, translation and grammar', () => {
    var kw = document.querySelector('.keyword');
    window.showTooltip(kw, {
      word: 'jmenujete',
      translation: 'зовут (2-е лицо мн.ч.)',
      grammar: 'jmenovat se — возвратный глагол'
    });
    var tooltip = document.getElementById('keyword-tooltip');
    expect(tooltip.innerHTML).toContain('jmenujete');
    expect(tooltip.innerHTML).toContain('зовут');
    expect(tooltip.innerHTML).toContain('jmenovat se');
  });

  it('removes previous tooltip when showing a new one', () => {
    var kw = document.querySelector('.keyword');
    window.showTooltip(kw, { word: 'test1', translation: 'тест1', grammar: '' });
    window.showTooltip(kw, { word: 'test2', translation: 'тест2', grammar: '' });
    var tooltips = document.querySelectorAll('#keyword-tooltip');
    expect(tooltips.length).toBe(1);
    expect(tooltips[0].innerHTML).toContain('test2');
  });

  it('clicking a keyword element triggers tooltip via event handler', () => {
    var kw = document.querySelector('.keyword');
    kw.click();
    var tooltip = document.getElementById('keyword-tooltip');
    expect(tooltip).not.toBeNull();
    expect(tooltip.innerHTML).toContain(kw.getAttribute('data-translation'));
  });
});
