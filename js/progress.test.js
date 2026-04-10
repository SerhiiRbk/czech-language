// js/progress.test.js — Unit tests for Progress module
import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const progressCode = readFileSync(resolve(__dirname, 'progress.js'), 'utf-8');

function loadProgress() {
  delete window.Progress;
  const script = new Function(progressCode);
  script();
}

describe('Progress module', () => {
  beforeEach(() => {
    localStorage.clear();
    loadProgress();
  });

  it('should be exported to window.Progress', () => {
    expect(window.Progress).toBeDefined();
    expect(typeof window.Progress.saveCardStatus).toBe('function');
    expect(typeof window.Progress.getCardStatus).toBe('function');
    expect(typeof window.Progress.saveQuizResult).toBe('function');
    expect(typeof window.Progress.getQuizResult).toBe('function');
    expect(typeof window.Progress.getSummary).toBe('function');
    expect(typeof window.Progress.reset).toBe('function');
  });

  describe('saveCardStatus / getCardStatus', () => {
    it('returns "new" for unknown card', () => {
      expect(window.Progress.getCardStatus('topic1', 'word1')).toBe('new');
    });

    it('saves and retrieves card status', () => {
      window.Progress.saveCardStatus('intro', 'w1', 'learned');
      expect(window.Progress.getCardStatus('intro', 'w1')).toBe('learned');
    });

    it('overwrites previous card status', () => {
      window.Progress.saveCardStatus('intro', 'w1', 'new');
      window.Progress.saveCardStatus('intro', 'w1', 'repeat');
      expect(window.Progress.getCardStatus('intro', 'w1')).toBe('repeat');
    });

    it('handles multiple topics independently', () => {
      window.Progress.saveCardStatus('topic_a', 'w1', 'learned');
      window.Progress.saveCardStatus('topic_b', 'w1', 'repeat');
      expect(window.Progress.getCardStatus('topic_a', 'w1')).toBe('learned');
      expect(window.Progress.getCardStatus('topic_b', 'w1')).toBe('repeat');
    });
  });

  describe('saveQuizResult / getQuizResult', () => {
    it('returns null for unknown quiz', () => {
      expect(window.Progress.getQuizResult('quiz_unknown')).toBeNull();
    });

    it('saves and retrieves quiz result', () => {
      window.Progress.saveQuizResult('quiz1', 8, 10);
      expect(window.Progress.getQuizResult('quiz1')).toEqual({ score: 8, total: 10 });
    });

    it('overwrites previous quiz result', () => {
      window.Progress.saveQuizResult('quiz1', 5, 10);
      window.Progress.saveQuizResult('quiz1', 9, 10);
      expect(window.Progress.getQuizResult('quiz1')).toEqual({ score: 9, total: 10 });
    });
  });

  describe('getSummary', () => {
    it('returns zeros when no progress', () => {
      const summary = window.Progress.getSummary();
      expect(summary).toEqual({
        cards: { learned: 0, total: 0 },
        quizzes: { passed: 0, total: 0 }
      });
    });

    it('counts learned cards and total cards', () => {
      window.Progress.saveCardStatus('t1', 'w1', 'learned');
      window.Progress.saveCardStatus('t1', 'w2', 'repeat');
      window.Progress.saveCardStatus('t2', 'w3', 'learned');
      const summary = window.Progress.getSummary();
      expect(summary.cards.learned).toBe(2);
      expect(summary.cards.total).toBe(3);
    });

    it('counts quizzes', () => {
      window.Progress.saveQuizResult('q1', 7, 10);
      window.Progress.saveQuizResult('q2', 10, 10);
      const summary = window.Progress.getSummary();
      expect(summary.quizzes.passed).toBe(2);
      expect(summary.quizzes.total).toBe(2);
    });
  });

  describe('reset', () => {
    it('clears all progress', () => {
      window.Progress.saveCardStatus('t1', 'w1', 'learned');
      window.Progress.saveQuizResult('q1', 5, 10);
      window.Progress.reset();
      expect(window.Progress.getCardStatus('t1', 'w1')).toBe('new');
      expect(window.Progress.getQuizResult('q1')).toBeNull();
      expect(window.Progress.getSummary()).toEqual({
        cards: { learned: 0, total: 0 },
        quizzes: { passed: 0, total: 0 }
      });
    });
  });

  describe('error handling', () => {
    it('handles corrupted JSON in localStorage', () => {
      localStorage.setItem('czech_a2_progress', '{invalid json!!!');
      expect(window.Progress.getCardStatus('t', 'w')).toBe('new');
    });

    it('handles non-object data in localStorage', () => {
      localStorage.setItem('czech_a2_progress', '"just a string"');
      expect(window.Progress.getCardStatus('t', 'w')).toBe('new');
    });

    it('handles array data in localStorage', () => {
      localStorage.setItem('czech_a2_progress', '[1,2,3]');
      expect(window.Progress.getCardStatus('t', 'w')).toBe('new');
    });

    it('handles missing cards/quizzes keys', () => {
      localStorage.setItem('czech_a2_progress', '{"foo":"bar"}');
      expect(window.Progress.getCardStatus('t', 'w')).toBe('new');
      expect(window.Progress.getQuizResult('q')).toBeNull();
    });
  });
});
