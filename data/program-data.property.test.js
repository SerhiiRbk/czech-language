// data/program-data.property.test.js — Property-based test for program data integrity
// Feature: czech-a2-exam-prep, Property 1: Целостность структуры учебной программы
// **Validates: Requirements 2.2, 2.3**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const programCode = readFileSync(resolve(__dirname, 'program-data.js'), 'utf-8');
const vocabCode = readFileSync(resolve(__dirname, 'vocabulary-data.js'), 'utf-8');
const dialoguesCode = readFileSync(resolve(__dirname, 'dialogues-data.js'), 'utf-8');

function loadModules() {
  delete window.PROGRAM_DATA;
  delete window.VOCABULARY_DATA;
  delete window.DIALOGUES_DATA;
  new Function(programCode)();
  new Function(vocabCode)();
  new Function(dialoguesCode)();
}

describe('Property 1: Целостность структуры учебной программы', () => {
  beforeEach(() => {
    loadModules();
  });

  // Feature: czech-a2-exam-prep, Property 1: Целостность структуры учебной программы
  it('each block has non-empty title, goals, grammar, and vocabulary/dialogues reference existing data keys', () => {
    const blocks = window.PROGRAM_DATA.blocks;
    const vocabTopicKeys = Object.keys(window.VOCABULARY_DATA.topics);
    const dialogueTopicKeys = Object.keys(window.DIALOGUES_DATA.topics);

    fc.assert(
      fc.property(
        fc.constantFrom(...blocks),
        (block) => {
          // title is non-empty string
          expect(typeof block.title).toBe('string');
          expect(block.title.length).toBeGreaterThan(0);

          // goals is non-empty array of non-empty strings
          expect(Array.isArray(block.goals)).toBe(true);
          expect(block.goals.length).toBeGreaterThan(0);
          for (const goal of block.goals) {
            expect(typeof goal).toBe('string');
            expect(goal.length).toBeGreaterThan(0);
          }

          // grammar is non-empty array of non-empty strings
          expect(Array.isArray(block.grammar)).toBe(true);
          expect(block.grammar.length).toBeGreaterThan(0);
          for (const g of block.grammar) {
            expect(typeof g).toBe('string');
            expect(g.length).toBeGreaterThan(0);
          }

          // vocabulary references an existing key in VOCABULARY_DATA.topics
          expect(typeof block.vocabulary).toBe('string');
          expect(block.vocabulary.length).toBeGreaterThan(0);
          expect(vocabTopicKeys).toContain(block.vocabulary);

          // dialogues references an existing key in DIALOGUES_DATA.topics
          expect(typeof block.dialogues).toBe('string');
          expect(block.dialogues.length).toBeGreaterThan(0);
          expect(dialogueTopicKeys).toContain(block.dialogues);
        }
      ),
      { numRuns: 100 }
    );
  });
});
