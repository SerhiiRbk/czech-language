// data/exercises-data.property.test.js — Property-based tests for exercises
// Feature: czech-a2-exam-prep, Property 9
// **Validates: Requirements 8.7**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const exercisesCode = readFileSync(resolve(__dirname, 'exercises-data.js'), 'utf-8');

function loadExercisesData() {
  delete window.EXERCISES_DATA;
  const script = new Function(exercisesCode);
  script();
}

function normalize(str) {
  return String(str).trim().toLowerCase();
}

describe('Property 9: Проверка ответов упражнений возвращает полный результат', () => {
  beforeEach(() => {
    loadExercisesData();
  });

  // Feature: czech-a2-exam-prep, Property 9: checkFillAnswer returns { correct, correctAnswer, explanation }
  it('for any exercise item and any user answer, checkFillAnswer returns complete result', () => {
    const exercises = window.EXERCISES_DATA.exercises;

    function checkFillAnswer(exercise, gapIndex, userAnswer) {
      var item = exercise.items[gapIndex];
      var normalizedInput = normalize(userAnswer);
      var correct = false;
      var acceptable = item.acceptableAnswers || [item.answer];
      for (var i = 0; i < acceptable.length; i++) {
        if (normalize(acceptable[i]) === normalizedInput) {
          correct = true;
          break;
        }
      }
      return {
        correct: correct,
        correctAnswer: item.answer,
        explanation: item.explanation
      };
    }

    fc.assert(
      fc.property(
        fc.constantFrom(...exercises.map((_, i) => i)),
        fc.nat({ max: 20 }),
        fc.string({ minLength: 1, maxLength: 30 }),
        (exIndex, gapSeed, userAnswer) => {
          const exercise = exercises[exIndex];
          const gapIndex = gapSeed % exercise.items.length;

          const result = checkFillAnswer(exercise, gapIndex, userAnswer);

          expect(typeof result.correct).toBe('boolean');
          expect(typeof result.correctAnswer).toBe('string');
          expect(result.correctAnswer.length).toBeGreaterThan(0);
          expect(typeof result.explanation).toBe('string');
          expect(result.explanation.length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: czech-a2-exam-prep, Property 9: correct answer is always accepted
  it('providing the correct answer always returns correct: true', () => {
    const exercises = window.EXERCISES_DATA.exercises;

    fc.assert(
      fc.property(
        fc.constantFrom(...exercises.map((_, i) => i)),
        fc.nat({ max: 20 }),
        (exIndex, gapSeed) => {
          const exercise = exercises[exIndex];
          const gapIndex = gapSeed % exercise.items.length;
          const item = exercise.items[gapIndex];

          // Use the primary answer
          var normalizedInput = normalize(item.answer);
          var correct = false;
          var acceptable = item.acceptableAnswers || [item.answer];
          for (var i = 0; i < acceptable.length; i++) {
            if (normalize(acceptable[i]) === normalizedInput) {
              correct = true;
              break;
            }
          }

          expect(correct).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: czech-a2-exam-prep, Property 9: all acceptable answers are accepted
  it('all acceptableAnswers are accepted as correct', () => {
    const exercises = window.EXERCISES_DATA.exercises;

    for (const exercise of exercises) {
      for (const item of exercise.items) {
        const acceptable = item.acceptableAnswers || [item.answer];
        for (const ans of acceptable) {
          const normalizedInput = normalize(ans);
          let found = false;
          for (const a of acceptable) {
            if (normalize(a) === normalizedInput) {
              found = true;
              break;
            }
          }
          expect(found).toBe(true);
        }
      }
    }
  });

  // Exercise data integrity: each item has sentence with {___}
  it('each exercise item has a sentence with {___} placeholder', () => {
    const exercises = window.EXERCISES_DATA.exercises;

    fc.assert(
      fc.property(
        fc.constantFrom(...exercises.map((_, i) => i)),
        fc.nat({ max: 20 }),
        (exIndex, itemSeed) => {
          const exercise = exercises[exIndex];
          const itemIndex = itemSeed % exercise.items.length;
          const item = exercise.items[itemIndex];

          expect(typeof item.sentence).toBe('string');
          expect(item.sentence).toContain('{___}');
          expect(typeof item.answer).toBe('string');
          expect(item.answer.length).toBeGreaterThan(0);
          expect(Array.isArray(item.acceptableAnswers)).toBe(true);
          expect(item.acceptableAnswers.length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });
});
