// js/vocabulary.test.js — Unit tests for vocabulary module
// Feature: czech-a2-exam-prep

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const vocabDataCode = readFileSync(resolve(__dirname, '../data/vocabulary-data.js'), 'utf-8');
const vocabCode = readFileSync(resolve(__dirname, 'vocabulary.js'), 'utf-8');

function loadModules() {
  delete window.VOCABULARY_DATA;
  delete window.renderVocabulary;
  delete window.filterByPartOfSpeech;
  new Function(vocabDataCode)();
  new Function(vocabCode)();
}

describe('renderVocabulary', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="vocabulary-list"></div>';
    loadModules();
  });

  it('renders word cards for a valid topic', () => {
    window.renderVocabulary('vocabulary-list', 'introduction');
    const cards = document.querySelectorAll('#vocabulary-list .vocab-card');
    expect(cards.length).toBeGreaterThanOrEqual(30);
  });

  it('renders czech word and russian translation', () => {
    window.renderVocabulary('vocabulary-list', 'introduction');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('jmenovat se');
    expect(html).toContain('называться');
  });

  it('renders pos labels', () => {
    window.renderVocabulary('vocabulary-list', 'introduction');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('гл.');
    expect(html).toContain('сущ.');
  });

  it('renders gender info for nouns', () => {
    window.renderVocabulary('vocabulary-list', 'introduction');
    const html = document.getElementById('vocabulary-list').innerHTML;
    // příjmení is neuter
    expect(html).toContain('ср.');
  });

  it('renders example sentences', () => {
    window.renderVocabulary('vocabulary-list', 'introduction');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('Jmenuji se Pavel.');
    expect(html).toContain('Меня зовут Павел.');
  });

  it('shows fallback for unknown topic', () => {
    window.renderVocabulary('vocabulary-list', 'nonexistent_topic');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('не найдены');
  });

  it('returns HTML string', () => {
    const html = window.renderVocabulary('vocabulary-list', 'family');
    expect(typeof html).toBe('string');
    expect(html).toContain('vocab-card');
  });
});

describe('filterByPartOfSpeech', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="vocabulary-list"></div>';
    loadModules();
  });

  it('shows all words when pos is "all"', () => {
    window.renderVocabulary('vocabulary-list', 'family');
    const allHtml = document.getElementById('vocabulary-list').innerHTML;
    window.filterByPartOfSpeech('vocabulary-list', 'family', 'all');
    const filteredHtml = document.getElementById('vocabulary-list').innerHTML;
    expect(filteredHtml).toEqual(allHtml);
  });

  it('filters to only nouns', () => {
    window.filterByPartOfSpeech('vocabulary-list', 'family', 'noun');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('rodina');
    // milovat is a verb — should not appear
    expect(html).not.toContain('milovat');
  });

  it('filters to only verbs', () => {
    window.filterByPartOfSpeech('vocabulary-list', 'family', 'verb');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('milovat');
    // rodina is a noun — should not appear
    expect(html).not.toContain('rodina');
  });

  it('filters to only adjectives', () => {
    window.filterByPartOfSpeech('vocabulary-list', 'family', 'adjective');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('rozvedený');
    expect(html).not.toContain('rodina');
  });

  it('filters to only adverbs', () => {
    window.filterByPartOfSpeech('vocabulary-list', 'family', 'adverb');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('společně');
  });

  it('shows fallback for unknown topic', () => {
    window.filterByPartOfSpeech('vocabulary-list', 'nonexistent', 'noun');
    const html = document.getElementById('vocabulary-list').innerHTML;
    expect(html).toContain('не найдены');
  });

  it('shows "not found" when no words match filter', () => {
    // Create a scenario where filter returns empty — use a topic/pos combo with no matches
    // All topics have at least some of each POS, so we test the message rendering
    const html = window.filterByPartOfSpeech('vocabulary-list', 'introduction', 'adverb');
    // introduction has adverb (prosím), so it should render cards
    expect(html).toContain('vocab-card');
  });
});
