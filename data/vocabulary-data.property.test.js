// data/vocabulary-data.property.test.js — Property-based tests for vocabulary data and filtering
// Feature: czech-a2-exam-prep, Property 4: Целостность словарных данных
// Feature: czech-a2-exam-prep, Property 5: Корректность фильтрации по части речи
// **Validates: Requirements 4.2, 4.3, 4.4**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const vocabDataCode = readFileSync(resolve(__dirname, 'vocabulary-data.js'), 'utf-8');
const vocabCode = readFileSync(resolve(__dirname, '../js/vocabulary.js'), 'utf-8');

const VALID_POS = ['noun', 'verb', 'adjective', 'adverb', 'phrase'];

function loadModules() {
  delete window.VOCABULARY_DATA;
  delete window.renderVocabulary;
  delete window.filterByPartOfSpeech;
  new Function(vocabDataCode)();
  new Function(vocabCode)();
}

describe('Property 4: Целостность словарных данных', () => {
  beforeEach(() => {
    loadModules();
  });

  // Feature: czech-a2-exam-prep, Property 4: Целостность словарных данных
  it('each topic has at least 30 words with all required non-empty fields and valid pos', () => {
    const topicKeys = Object.keys(window.VOCABULARY_DATA.topics);

    fc.assert(
      fc.property(
        fc.constantFrom(...topicKeys),
        (topicKey) => {
          const topic = window.VOCABULARY_DATA.topics[topicKey];
          const words = topic.words;

          // At least 30 words per topic
          expect(words.length).toBeGreaterThanOrEqual(30);

          for (const word of words) {
            // czech is non-empty string
            expect(typeof word.czech).toBe('string');
            expect(word.czech.length).toBeGreaterThan(0);

            // russian is non-empty string
            expect(typeof word.russian).toBe('string');
            expect(word.russian.length).toBeGreaterThan(0);

            // pos is from valid set
            expect(VALID_POS).toContain(word.pos);

            // example is non-empty string
            expect(typeof word.example).toBe('string');
            expect(word.example.length).toBeGreaterThan(0);

            // exampleRu is non-empty string
            expect(typeof word.exampleRu).toBe('string');
            expect(word.exampleRu.length).toBeGreaterThan(0);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});


describe('Property 5: Корректность фильтрации по части речи', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="vocab-container"></div>';
    loadModules();
  });

  // Feature: czech-a2-exam-prep, Property 5: Корректность фильтрации по части речи
  it('filterByPartOfSpeech returns only words with the specified pos and misses none', () => {
    const topicKeys = Object.keys(window.VOCABULARY_DATA.topics);

    fc.assert(
      fc.property(
        fc.constantFrom(...topicKeys),
        fc.constantFrom(...VALID_POS),
        (topicKey, pos) => {
          const allWords = window.VOCABULARY_DATA.topics[topicKey].words;

          // Manual filtering — expected result
          const expected = allWords.filter((w) => w.pos === pos);

          // Use the module's filter function
          window.filterByPartOfSpeech('vocab-container', topicKey, pos);
          const container = document.getElementById('vocab-container');
          const renderedCards = container.querySelectorAll('.vocab-card');

          // Filtered result count matches manual filter
          expect(renderedCards.length).toBe(expected.length);

          // Each rendered card contains the czech word from expected set
          for (let i = 0; i < expected.length; i++) {
            const cardText = renderedCards[i].textContent;
            expect(cardText).toContain(expected[i].czech);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
