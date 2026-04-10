// data/program-data.test.js — Unit tests for program data
// Feature: czech-a2-exam-prep

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const programCode = readFileSync(resolve(__dirname, 'program-data.js'), 'utf-8');

function loadProgramData() {
  delete window.PROGRAM_DATA;
  const script = new Function(programCode);
  script();
}

describe('PROGRAM_DATA', () => {
  beforeEach(() => {
    loadProgramData();
  });

  it('should be exported to window.PROGRAM_DATA', () => {
    expect(window.PROGRAM_DATA).toBeDefined();
    expect(Array.isArray(window.PROGRAM_DATA.blocks)).toBe(true);
  });

  it('should have at least 8 blocks', () => {
    expect(window.PROGRAM_DATA.blocks.length).toBeGreaterThanOrEqual(8);
  });

  it('each block should have all required fields with correct types', () => {
    for (const block of window.PROGRAM_DATA.blocks) {
      expect(typeof block.id).toBe('string');
      expect(block.id.length).toBeGreaterThan(0);

      expect(typeof block.title).toBe('string');
      expect(block.title.length).toBeGreaterThan(0);

      expect(Array.isArray(block.goals)).toBe(true);
      expect(block.goals.length).toBeGreaterThan(0);

      expect(Array.isArray(block.grammar)).toBe(true);
      expect(block.grammar.length).toBeGreaterThan(0);

      expect(typeof block.vocabulary).toBe('string');
      expect(block.vocabulary.length).toBeGreaterThan(0);

      expect(typeof block.dialogues).toBe('string');
      expect(block.dialogues.length).toBeGreaterThan(0);

      expect(Array.isArray(block.quizIds)).toBe(true);
      expect(block.quizIds.length).toBeGreaterThan(0);

      expect(Array.isArray(block.exerciseIds)).toBe(true);
      expect(block.exerciseIds.length).toBeGreaterThan(0);
    }
  });

  it('each block should have a unique id', () => {
    const ids = window.PROGRAM_DATA.blocks.map(b => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('covers all 8 required exam topics', () => {
    const requiredTopics = [
      'introduction', 'family', 'shopping', 'health',
      'transport', 'housing', 'work', 'leisure'
    ];
    const vocabKeys = window.PROGRAM_DATA.blocks.map(b => b.vocabulary);
    for (const topic of requiredTopics) {
      expect(vocabKeys).toContain(topic);
    }
  });

  it('covers all 8 required topic titles in Russian', () => {
    const titles = window.PROGRAM_DATA.blocks.map(b => b.title);
    expect(titles.some(t => t.includes('Представление'))).toBe(true);
    expect(titles.some(t => t.includes('Семья'))).toBe(true);
    expect(titles.some(t => t.includes('Покупки'))).toBe(true);
    expect(titles.some(t => t.includes('Здоровье'))).toBe(true);
    expect(titles.some(t => t.includes('Транспорт'))).toBe(true);
    expect(titles.some(t => t.includes('Жильё'))).toBe(true);
    expect(titles.some(t => t.includes('Работа'))).toBe(true);
    expect(titles.some(t => t.includes('Свободное время'))).toBe(true);
  });
});
