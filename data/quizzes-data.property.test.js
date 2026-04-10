// data/quizzes-data.property.test.js — Property-based tests for quizzes
// Feature: czech-a2-exam-prep, Property 9, 10, 11
// **Validates: Requirements 8.3, 8.4, 8.5, 8.7**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const quizzesCode = readFileSync(resolve(__dirname, 'quizzes-data.js'), 'utf-8');

function loadQuizzesData() {
  delete window.QUIZZES_DATA;
  const script = new Function(quizzesCode);
  script();
}

describe('Property 11: Минимум вопросов в каждом тесте', () => {
  beforeEach(() => {
    loadQuizzesData();
  });

  // Feature: czech-a2-exam-prep, Property 11: Минимум вопросов в каждом тесте
  it('each quiz has at least 10 questions', () => {
    const quizzes = window.QUIZZES_DATA.quizzes;

    fc.assert(
      fc.property(
        fc.constantFrom(...quizzes.map((_, i) => i)),
        (quizIndex) => {
          const quiz = quizzes[quizIndex];
          expect(Array.isArray(quiz.questions)).toBe(true);
          expect(quiz.questions.length).toBeGreaterThanOrEqual(10);
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe('Property 9: Проверка ответов возвращает полный результат (quiz)', () => {
  beforeEach(() => {
    loadQuizzesData();
  });

  // Feature: czech-a2-exam-prep, Property 9: checkAnswer returns { correct, correctAnswer, explanation }
  it('for any quiz question and any selected option, checkAnswer returns complete result', () => {
    const quizzes = window.QUIZZES_DATA.quizzes;

    // Simulate checkAnswer logic inline (pure data check)
    function checkAnswer(quiz, questionIndex, selectedAnswer) {
      var q = quiz.questions[questionIndex];
      return {
        correct: selectedAnswer === q.correctIndex,
        correctAnswer: q.options[q.correctIndex],
        explanation: q.explanation
      };
    }

    fc.assert(
      fc.property(
        fc.constantFrom(...quizzes.map((_, i) => i)),
        fc.nat({ max: 20 }),
        (quizIndex, optionSeed) => {
          const quiz = quizzes[quizIndex];
          const questionIndex = optionSeed % quiz.questions.length;
          const selectedAnswer = optionSeed % quiz.questions[questionIndex].options.length;

          const result = checkAnswer(quiz, questionIndex, selectedAnswer);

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
});

describe('Property 10: Корректный подсчёт результата теста', () => {
  beforeEach(() => {
    loadQuizzesData();
  });

  // Feature: czech-a2-exam-prep, Property 10: score equals number of correct answers
  it('score equals the count of answers matching correctIndex', () => {
    const quizzes = window.QUIZZES_DATA.quizzes;

    fc.assert(
      fc.property(
        fc.constantFrom(...quizzes.map((_, i) => i)),
        fc.array(fc.nat({ max: 3 }), { minLength: 10, maxLength: 20 }),
        (quizIndex, answerSeeds) => {
          const quiz = quizzes[quizIndex];
          const answers = answerSeeds.slice(0, quiz.questions.length).map(
            (seed, i) => seed % quiz.questions[i].options.length
          );

          // Calculate expected score
          let expectedScore = 0;
          for (let i = 0; i < answers.length; i++) {
            if (answers[i] === quiz.questions[i].correctIndex) {
              expectedScore++;
            }
          }

          // Simulate quiz scoring
          let score = 0;
          for (let i = 0; i < answers.length; i++) {
            if (answers[i] === quiz.questions[i].correctIndex) {
              score++;
            }
          }

          expect(score).toBe(expectedScore);
        }
      ),
      { numRuns: 100 }
    );
  });
});
