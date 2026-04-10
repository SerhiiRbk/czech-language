// data/phrases-data.property.test.js — Property-based tests for phrases data
// Feature: czech-a2-exam-prep, Property 7: Целостность структуры фраз
// **Validates: Requirements 6.3, 6.4**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const phrasesDataCode = readFileSync(resolve(__dirname, 'phrases-data.js'), 'utf-8');

function loadData() {
  delete window.PHRASES_DATA;
  new Function(phrasesDataCode)();
}

describe('Property 7: Целостность структуры фраз', () => {
  beforeEach(() => {
    loadData();
  });

  // Feature: czech-a2-exam-prep, Property 7: Целостность структуры фраз
  it('each phrase has non-empty czech, russian, situation and valid formality', () => {
    const categoryKeys = Object.keys(window.PHRASES_DATA.categories);
    const validFormalities = ['formal', 'neutral', 'informal'];

    fc.assert(
      fc.property(
        fc.constantFrom(...categoryKeys),
        (categoryKey) => {
          const category = window.PHRASES_DATA.categories[categoryKey];

          expect(category.phrases.length).toBeGreaterThan(0);

          for (const phrase of category.phrases) {
            // czech is non-empty string (Req 6.3)
            expect(typeof phrase.czech).toBe('string');
            expect(phrase.czech.length).toBeGreaterThan(0);

            // russian is non-empty string (Req 6.3)
            expect(typeof phrase.russian).toBe('string');
            expect(phrase.russian.length).toBeGreaterThan(0);

            // situation is non-empty string (Req 6.3)
            expect(typeof phrase.situation).toBe('string');
            expect(phrase.situation.length).toBeGreaterThan(0);

            // formality is one of: formal, neutral, informal (Req 6.4)
            expect(validFormalities).toContain(phrase.formality);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
