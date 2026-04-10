// data/dialogues-data.property.test.js — Property-based tests for dialogues data
// Feature: czech-a2-exam-prep, Property 6: Целостность структуры диалогов
// **Validates: Requirements 5.1, 5.2, 5.3, 5.4**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const dialoguesDataCode = readFileSync(resolve(__dirname, 'dialogues-data.js'), 'utf-8');

function loadData() {
  delete window.DIALOGUES_DATA;
  new Function(dialoguesDataCode)();
}

describe('Property 6: Целостность структуры диалогов', () => {
  beforeEach(() => {
    loadData();
  });

  // Feature: czech-a2-exam-prep, Property 6: Целостность структуры диалогов
  it('each topic has at least 2 dialogues with valid structure, non-empty czech/russian, and keywords', () => {
    const topicKeys = Object.keys(window.DIALOGUES_DATA.topics);

    fc.assert(
      fc.property(
        fc.constantFrom(...topicKeys),
        (topicKey) => {
          const topic = window.DIALOGUES_DATA.topics[topicKey];

          // At least 2 dialogues per topic (Req 5.1)
          expect(topic.dialogues.length).toBeGreaterThanOrEqual(2);

          for (const dialogue of topic.dialogues) {
            expect(dialogue.lines.length).toBeGreaterThan(0);

            // Each line has non-empty czech and russian (Req 5.2)
            for (const line of dialogue.lines) {
              expect(typeof line.czech).toBe('string');
              expect(line.czech.length).toBeGreaterThan(0);

              expect(typeof line.russian).toBe('string');
              expect(line.russian.length).toBeGreaterThan(0);
            }

            // At least one line in each dialogue has a non-empty keywords array (Req 5.3)
            const hasKeywords = dialogue.lines.some(
              (line) => Array.isArray(line.keywords) && line.keywords.length > 0
            );
            expect(hasKeywords).toBe(true);

            // Each keyword has non-empty word, translation, and grammar (Req 5.4)
            for (const line of dialogue.lines) {
              if (Array.isArray(line.keywords)) {
                for (const kw of line.keywords) {
                  expect(typeof kw.word).toBe('string');
                  expect(kw.word.length).toBeGreaterThan(0);

                  expect(typeof kw.translation).toBe('string');
                  expect(kw.translation.length).toBeGreaterThan(0);

                  expect(typeof kw.grammar).toBe('string');
                  expect(kw.grammar.length).toBeGreaterThan(0);
                }
              }
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
