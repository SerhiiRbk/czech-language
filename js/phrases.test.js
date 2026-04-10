// js/phrases.test.js — Unit tests for phrases module
// Feature: czech-a2-exam-prep

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const phrasesDataCode = readFileSync(resolve(__dirname, '../data/phrases-data.js'), 'utf-8');
const phrasesCode = readFileSync(resolve(__dirname, 'phrases.js'), 'utf-8');

function loadModules() {
  delete window.PHRASES_DATA;
  delete window.renderPhrases;
  new Function(phrasesDataCode)();
  new Function(phrasesCode)();
}

describe('renderPhrases', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="phrases-container"></div>';
    loadModules();
  });

  it('renders all categories when category is "all"', () => {
    window.renderPhrases('phrases-container', 'all');
    const groups = document.querySelectorAll('#phrases-container .phrase-category-group');
    expect(groups.length).toBe(6);
  });

  it('renders category titles in Russian', () => {
    window.renderPhrases('phrases-container', 'all');
    const html = document.getElementById('phrases-container').innerHTML;
    expect(html).toContain('Приветствия');
    expect(html).toContain('Прощания');
    expect(html).toContain('Просьбы');
    expect(html).toContain('Согласие и отказ');
    expect(html).toContain('Выражение мнения');
    expect(html).toContain('Повседневные ситуации');
  });

  it('renders a single category when specified', () => {
    window.renderPhrases('phrases-container', 'greetings');
    const groups = document.querySelectorAll('#phrases-container .phrase-category-group');
    expect(groups.length).toBe(1);
    const html = document.getElementById('phrases-container').innerHTML;
    expect(html).toContain('Приветствия');
    expect(html).not.toContain('Прощания');
  });

  it('renders phrase cards with czech text and russian translation', () => {
    window.renderPhrases('phrases-container', 'greetings');
    const html = document.getElementById('phrases-container').innerHTML;
    expect(html).toContain('Dobrý den');
    expect(html).toContain('Добрый день');
  });

  it('renders situation description', () => {
    window.renderPhrases('phrases-container', 'greetings');
    const html = document.getElementById('phrases-container').innerHTML;
    expect(html).toContain('Формальное приветствие');
  });

  it('renders formality badges', () => {
    window.renderPhrases('phrases-container', 'greetings');
    const html = document.getElementById('phrases-container').innerHTML;
    expect(html).toContain('формальное');
    expect(html).toContain('разговорное');
  });

  it('applies formality CSS classes', () => {
    window.renderPhrases('phrases-container', 'greetings');
    const formalBadges = document.querySelectorAll('.formality-formal');
    const informalBadges = document.querySelectorAll('.formality-informal');
    expect(formalBadges.length).toBeGreaterThan(0);
    expect(informalBadges.length).toBeGreaterThan(0);
  });

  it('shows fallback when data is missing', () => {
    window.PHRASES_DATA = null;
    new Function(phrasesCode)();
    window.renderPhrases('phrases-container', 'all');
    const html = document.getElementById('phrases-container').innerHTML;
    expect(html).toContain('не найдены');
  });

  it('shows fallback for unknown category', () => {
    window.renderPhrases('phrases-container', 'nonexistent');
    const html = document.getElementById('phrases-container').innerHTML;
    expect(html).toContain('не найдена');
  });

  it('returns HTML string', () => {
    const html = window.renderPhrases('phrases-container', 'all');
    expect(typeof html).toBe('string');
    expect(html).toContain('phrase-card');
  });

  it('renders all phrase cards for everyday category', () => {
    window.renderPhrases('phrases-container', 'everyday');
    const cards = document.querySelectorAll('#phrases-container .phrase-card');
    expect(cards.length).toBe(40);
  });

  it('renders neutral formality badges', () => {
    window.renderPhrases('phrases-container', 'everyday');
    const neutralBadges = document.querySelectorAll('.formality-neutral');
    expect(neutralBadges.length).toBeGreaterThan(0);
  });
});
