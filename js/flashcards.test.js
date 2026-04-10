// js/flashcards.test.js — Unit tests for flashcards module
// Feature: czech-a2-exam-prep

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const progressCode = readFileSync(resolve(__dirname, 'progress.js'), 'utf-8');
const vocabDataCode = readFileSync(resolve(__dirname, '../data/vocabulary-data.js'), 'utf-8');
const flashcardsCode = readFileSync(resolve(__dirname, 'flashcards.js'), 'utf-8');

function loadModules() {
  delete window.Progress;
  delete window.VOCABULARY_DATA;
  delete window.initFlashcards;
  delete window.flipCard;
  delete window.markCard;

  // Mock localStorage
  var store = {};
  var mockStorage = {
    getItem: function (key) { return store[key] || null; },
    setItem: function (key, val) { store[key] = String(val); },
    removeItem: function (key) { delete store[key]; },
    clear: function () { store = {}; }
  };
  Object.defineProperty(window, 'localStorage', { value: mockStorage, writable: true, configurable: true });

  new Function(progressCode)();
  new Function(vocabDataCode)();
  new Function(flashcardsCode)();
}

describe('initFlashcards', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="flashcards-container"></div>';
    loadModules();
  });

  it('renders flashcards for a valid topic', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var cards = document.querySelectorAll('#flashcards-container .card-container');
    expect(cards.length).toBeGreaterThanOrEqual(30);
  });

  it('renders card-front with Czech word', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var fronts = document.querySelectorAll('.card-front .card-word');
    expect(fronts.length).toBeGreaterThan(0);
    expect(fronts[0].textContent).toBe('jmenovat se');
  });

  it('renders card-back with Russian translation', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var backs = document.querySelectorAll('.card-back .card-translation');
    expect(backs.length).toBeGreaterThan(0);
    expect(backs[0].textContent).toContain('называться');
  });

  it('renders gender info for nouns on back side', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var html = document.getElementById('flashcards-container').innerHTML;
    // příjmení is neuter — should show (ср.)
    expect(html).toContain('ср.');
  });

  it('renders example sentences on back side', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var examples = document.querySelectorAll('.card-back .card-example');
    expect(examples.length).toBeGreaterThan(0);
    expect(examples[0].textContent).toBe('Jmenuji se Pavel.');
  });

  it('renders "Выучено" and "Повторить" buttons', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var learnedBtns = document.querySelectorAll('.btn-learned');
    var repeatBtns = document.querySelectorAll('.btn-repeat');
    expect(learnedBtns.length).toBeGreaterThan(0);
    expect(repeatBtns.length).toBeGreaterThan(0);
    expect(learnedBtns[0].textContent).toBe('Выучено');
    expect(repeatBtns[0].textContent).toBe('Повторить');
  });

  it('shows fallback for unknown topic', () => {
    window.initFlashcards('flashcards-container', 'nonexistent_topic');
    var html = document.getElementById('flashcards-container').innerHTML;
    expect(html).toContain('не найдены');
  });

  it('returns HTML string', () => {
    var html = window.initFlashcards('flashcards-container', 'family');
    expect(typeof html).toBe('string');
    expect(html).toContain('card-container');
  });

  it('shows current card status from Progress', () => {
    window.Progress.saveCardStatus('introduction', 'intro_1', 'learned');
    window.initFlashcards('flashcards-container', 'introduction');
    var firstCard = document.querySelector('.card-inner[data-word-id="intro_1"]');
    var learnedBtn = firstCard.querySelector('.btn-learned');
    expect(learnedBtn.classList.contains('active')).toBe(true);
  });

  it('stores data-topic and data-word-id on card-inner', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var cardInner = document.querySelector('.card-inner');
    expect(cardInner.getAttribute('data-topic')).toBe('introduction');
    expect(cardInner.getAttribute('data-word-id')).toBe('intro_1');
  });
});

describe('flipCard', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="flashcards-container"></div>';
    loadModules();
  });

  it('toggles .flipped class on card-inner', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var cardInner = document.querySelector('.card-inner');
    expect(cardInner.classList.contains('flipped')).toBe(false);

    window.flipCard(cardInner);
    expect(cardInner.classList.contains('flipped')).toBe(true);

    window.flipCard(cardInner);
    expect(cardInner.classList.contains('flipped')).toBe(false);
  });

  it('does nothing when called with null', () => {
    expect(() => window.flipCard(null)).not.toThrow();
  });

  it('flips card on click', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var cardInner = document.querySelector('.card-inner');
    cardInner.click();
    expect(cardInner.classList.contains('flipped')).toBe(true);
  });
});

describe('markCard', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="flashcards-container"></div>';
    loadModules();
  });

  it('saves "learned" status via Progress', () => {
    window.markCard('introduction', 'intro_1', 'learned');
    expect(window.Progress.getCardStatus('introduction', 'intro_1')).toBe('learned');
  });

  it('saves "repeat" status via Progress', () => {
    window.markCard('introduction', 'intro_2', 'repeat');
    expect(window.Progress.getCardStatus('introduction', 'intro_2')).toBe('repeat');
  });

  it('updates button active state on click', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var firstCard = document.querySelector('.card-inner[data-word-id="intro_1"]');
    var learnedBtn = firstCard.querySelector('.btn-learned');
    var repeatBtn = firstCard.querySelector('.btn-repeat');

    learnedBtn.click();
    expect(learnedBtn.classList.contains('active')).toBe(true);
    expect(repeatBtn.classList.contains('active')).toBe(false);
    expect(window.Progress.getCardStatus('introduction', 'intro_1')).toBe('learned');

    repeatBtn.click();
    expect(repeatBtn.classList.contains('active')).toBe(true);
    expect(learnedBtn.classList.contains('active')).toBe(false);
    expect(window.Progress.getCardStatus('introduction', 'intro_1')).toBe('repeat');
  });
});

describe('topic switching', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="flashcards-container"></div>';
    loadModules();
  });

  it('can switch between topics', () => {
    window.initFlashcards('flashcards-container', 'introduction');
    var introCards = document.querySelectorAll('.card-container');
    expect(introCards.length).toBeGreaterThanOrEqual(30);

    window.initFlashcards('flashcards-container', 'family');
    var familyCards = document.querySelectorAll('.card-container');
    expect(familyCards.length).toBeGreaterThanOrEqual(30);

    // Verify content changed
    var html = document.getElementById('flashcards-container').innerHTML;
    expect(html).toContain('rodina');
  });
});
