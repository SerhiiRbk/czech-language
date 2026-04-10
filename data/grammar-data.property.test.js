// data/grammar-data.property.test.js — Property-based tests for grammar data
// Feature: czech-a2-exam-prep, Property 2: Целостность структуры грамматических таблиц
// **Validates: Requirements 3.5, 3.6**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const grammarCode = readFileSync(resolve(__dirname, 'grammar-data.js'), 'utf-8');

function loadGrammarData() {
  delete window.GRAMMAR_DATA;
  const script = new Function(grammarCode);
  script();
}

describe('Property 2: Целостность структуры грамматических таблиц', () => {
  beforeEach(() => {
    loadGrammarData();
  });

  // Feature: czech-a2-exam-prep, Property 2: Целостность структуры грамматических таблиц
  it('each noun vzor (masculine, feminine, neuter) has non-empty description, non-empty examples, and exactly 7 cases with case and question fields', () => {
    const nounGenders = ['masculine', 'feminine', 'neuter'];

    fc.assert(
      fc.property(
        fc.constantFrom(...nounGenders),
        (gender) => {
          const vzory = window.GRAMMAR_DATA[gender];
          expect(Array.isArray(vzory)).toBe(true);
          expect(vzory.length).toBeGreaterThan(0);

          for (const vzor of vzory) {
            // Non-empty description
            expect(typeof vzor.description).toBe('string');
            expect(vzor.description.length).toBeGreaterThan(0);

            // Non-empty examples array
            expect(Array.isArray(vzor.examples)).toBe(true);
            expect(vzor.examples.length).toBeGreaterThan(0);

            // Exactly 7 cases
            expect(Array.isArray(vzor.cases)).toBe(true);
            expect(vzor.cases).toHaveLength(7);

            // Each case has non-empty case and question
            for (const c of vzor.cases) {
              expect(typeof c.case).toBe('string');
              expect(c.case.length).toBeGreaterThan(0);
              expect(typeof c.question).toBe('string');
              expect(c.question.length).toBeGreaterThan(0);
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: czech-a2-exam-prep, Property 2: Целостность структуры грамматических таблиц
  it('each adjective vzor has non-empty description, exactly 7 cases with case and question fields', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('adjective'),
        (gender) => {
          const vzory = window.GRAMMAR_DATA[gender];
          expect(Array.isArray(vzory)).toBe(true);
          expect(vzory.length).toBeGreaterThan(0);

          for (const vzor of vzory) {
            // Non-empty description
            expect(typeof vzor.description).toBe('string');
            expect(vzor.description.length).toBeGreaterThan(0);

            // Exactly 7 cases
            expect(Array.isArray(vzor.cases)).toBe(true);
            expect(vzor.cases).toHaveLength(7);

            // Each case has non-empty case and question
            for (const c of vzor.cases) {
              expect(typeof c.case).toBe('string');
              expect(c.case.length).toBeGreaterThan(0);
              expect(typeof c.question).toBe('string');
              expect(c.question.length).toBeGreaterThan(0);
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
