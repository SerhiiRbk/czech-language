// js/progress.property.test.js — Property-based tests for Progress module
// Feature: czech-a2-exam-prep, Property 8: Round-trip сохранения и чтения прогресса
// **Validates: Requirements 7.4, 7.5, 10.1, 10.2**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const progressCode = readFileSync(resolve(__dirname, 'progress.js'), 'utf-8');

function loadProgress() {
  delete window.Progress;
  const script = new Function(progressCode);
  script();
}

describe('Property 8: Round-trip сохранения и чтения прогресса', () => {
  beforeEach(() => {
    localStorage.clear();
    loadProgress();
  });

  // Feature: czech-a2-exam-prep, Property 8: Round-trip сохранения и чтения прогресса
  it('saveCardStatus → getCardStatus returns the same status', () => {
    // Use alphanumeric strings to avoid JS prototype key collisions (e.g. __proto__, constructor)
    const safeStringArb = fc.stringMatching(/^[a-z][a-z0-9_]{0,19}$/);
    fc.assert(
      fc.property(
        safeStringArb,  // topic
        safeStringArb,  // wordId
        fc.constantFrom('learned', 'repeat', 'new'),  // status
        (topic, wordId, status) => {
          localStorage.clear();
          window.Progress.saveCardStatus(topic, wordId, status);
          const result = window.Progress.getCardStatus(topic, wordId);
          expect(result).toBe(status);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: czech-a2-exam-prep, Property 8: Round-trip сохранения и чтения прогресса
  it('saveQuizResult → getQuizResult returns the same score and total', () => {
    const safeStringArb = fc.stringMatching(/^[a-z][a-z0-9_]{0,19}$/);
    fc.assert(
      fc.property(
        safeStringArb,  // quizId
        fc.nat({ max: 1000 }),        // score
        fc.nat({ max: 1000 }),        // extra (so total = score + extra >= score)
        (quizId, score, extra) => {
          const total = score + extra;
          localStorage.clear();
          window.Progress.saveQuizResult(quizId, score, total);
          const result = window.Progress.getQuizResult(quizId);
          expect(result).toEqual({ score, total });
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Feature: czech-a2-exam-prep, Property 12: Корректный подсчёт общей статистики
// **Validates: Requirements 10.3**

describe('Property 12: Корректный подсчёт общей статистики', () => {
  beforeEach(() => {
    localStorage.clear();
    loadProgress();
  });

  // Feature: czech-a2-exam-prep, Property 12: Корректный подсчёт общей статистики
  it('getSummary() correctly counts learned cards, total cards, and quiz results', () => {
    // Use alphanumeric strings to avoid JS prototype key collisions (e.g. __proto__, toString)
    const safeStringArb = fc.stringMatching(/^[a-z][a-z0-9_]{0,19}$/);

    // Generator for a single word entry: { wordId, status }
    const wordEntryArb = fc.record({
      wordId: safeStringArb,
      status: fc.constantFrom('learned', 'repeat', 'new')
    });

    // Generator for a single topic: { topicName, words[] }
    const topicArb = fc.record({
      topicName: safeStringArb,
      words: fc.array(wordEntryArb, { minLength: 0, maxLength: 10 })
    });

    // Generator for a single quiz result: { quizId, score, total }
    const quizArb = fc.record({
      quizId: safeStringArb,
      score: fc.nat({ max: 100 }),
      extra: fc.nat({ max: 100 })
    });

    // Generator for the full random progress state
    const progressStateArb = fc.record({
      topics: fc.array(topicArb, { minLength: 0, maxLength: 5 }),
      quizzes: fc.array(quizArb, { minLength: 0, maxLength: 5 })
    });

    fc.assert(
      fc.property(progressStateArb, (state) => {
        localStorage.clear();

        // Populate cards via saveCardStatus
        for (const topic of state.topics) {
          for (const word of topic.words) {
            window.Progress.saveCardStatus(topic.topicName, word.wordId, word.status);
          }
        }

        // Populate quizzes via saveQuizResult
        for (const quiz of state.quizzes) {
          const total = quiz.score + quiz.extra;
          window.Progress.saveQuizResult(quiz.quizId, quiz.score, total);
        }

        // Compute expected values by replaying the same logic
        // (last write wins for duplicate topic+wordId or quizId)
        const cardMap = {};
        for (const topic of state.topics) {
          for (const word of topic.words) {
            const key = topic.topicName + '\0' + word.wordId;
            cardMap[key] = word.status;
          }
        }
        const expectedTotalCards = Object.keys(cardMap).length;
        const expectedLearned = Object.values(cardMap).filter(s => s === 'learned').length;

        const quizMap = {};
        for (const quiz of state.quizzes) {
          quizMap[quiz.quizId] = true;
        }
        const expectedQuizCount = Object.keys(quizMap).length;

        // Verify getSummary
        const summary = window.Progress.getSummary();

        expect(summary.cards.learned).toBe(expectedLearned);
        expect(summary.cards.total).toBe(expectedTotalCards);
        expect(summary.quizzes.passed).toBe(expectedQuizCount);
        expect(summary.quizzes.total).toBe(expectedQuizCount);
      }),
      { numRuns: 100 }
    );
  });
});
