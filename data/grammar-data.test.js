// data/grammar-data.test.js — Unit tests for grammar data
// Feature: czech-a2-exam-prep

import { describe, it, expect, beforeAll } from 'vitest';

let GRAMMAR_DATA;

beforeAll(async () => {
  GRAMMAR_DATA = await import('./grammar-data.js').then(m => m.default || m);
});

const EXPECTED_CASES = [
  'nominativ', 'genitiv', 'dativ', 'akuzativ', 'vokativ', 'lokál', 'instrumentál'
];

describe('GRAMMAR_DATA structure', () => {
  it('has all four gender categories', () => {
    expect(GRAMMAR_DATA).toHaveProperty('masculine');
    expect(GRAMMAR_DATA).toHaveProperty('feminine');
    expect(GRAMMAR_DATA).toHaveProperty('neuter');
    expect(GRAMMAR_DATA).toHaveProperty('adjective');
  });

  it('has correct masculine vzory: pán, muž, hrad, stroj, předseda, soudce', () => {
    const names = GRAMMAR_DATA.masculine.map(v => v.vzor);
    expect(names).toEqual(['pán', 'muž', 'hrad', 'stroj', 'předseda', 'soudce']);
  });

  it('has correct feminine vzory: žena, růže, píseň, kost', () => {
    const names = GRAMMAR_DATA.feminine.map(v => v.vzor);
    expect(names).toEqual(['žena', 'růže', 'píseň', 'kost']);
  });

  it('has correct neuter vzory: město, moře, kuře, stavení', () => {
    const names = GRAMMAR_DATA.neuter.map(v => v.vzor);
    expect(names).toEqual(['město', 'moře', 'kuře', 'stavení']);
  });

  it('has correct adjective vzory: tvrdý, jarní', () => {
    const names = GRAMMAR_DATA.adjective.map(v => v.vzor);
    expect(names).toEqual(['tvrdý', 'jarní']);
  });
});

describe('Each noun vzor has required fields', () => {
  const genders = ['masculine', 'feminine', 'neuter'];

  genders.forEach(gender => {
    describe(gender, () => {
      it('each vzor has description, examples, and exactly 7 cases', () => {
        // Data loaded in beforeAll
        const vzory = GRAMMAR_DATA[gender];
        vzory.forEach(vzor => {
          expect(vzor.description).toBeTruthy();
          expect(vzor.examples).toBeDefined();
          expect(vzor.examples.length).toBeGreaterThan(0);
          expect(vzor.cases).toHaveLength(7);
        });
      });

      it('each case has case name, question, singular, and plural', () => {
        const vzory = GRAMMAR_DATA[gender];
        vzory.forEach(vzor => {
          const caseNames = vzor.cases.map(c => c.case);
          expect(caseNames).toEqual(EXPECTED_CASES);
          vzor.cases.forEach(c => {
            expect(c.question).toBeTruthy();
            expect(c.singular).toBeTruthy();
            expect(c.plural).toBeTruthy();
            expect(c.ending_singular).toBeTruthy();
            expect(c.ending_plural).toBeTruthy();
          });
        });
      });
    });
  });
});

describe('Each adjective vzor has required fields', () => {
  it('each vzor has description and exactly 7 cases', () => {
    GRAMMAR_DATA.adjective.forEach(vzor => {
      expect(vzor.description).toBeTruthy();
      expect(vzor.cases).toHaveLength(7);
    });
  });

  it('each adjective case has gender-specific forms', () => {
    GRAMMAR_DATA.adjective.forEach(vzor => {
      const caseNames = vzor.cases.map(c => c.case);
      expect(caseNames).toEqual(EXPECTED_CASES);
      vzor.cases.forEach(c => {
        expect(c.question).toBeTruthy();
        expect(c.masculine_singular).toBeTruthy();
        expect(c.feminine_singular).toBeTruthy();
        expect(c.neuter_singular).toBeTruthy();
        expect(c.plural).toBeTruthy();
      });
    });
  });
});
