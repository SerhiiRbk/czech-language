// js/grammar.property.test.js — Property-based tests for grammar module
// Feature: czech-a2-exam-prep, Property 3: Подсветка строки и столбца при клике
// **Validates: Requirements 3.7**

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import fc from 'fast-check';

const grammarDataCode = readFileSync(resolve(__dirname, '../data/grammar-data.js'), 'utf-8');
const grammarExamplesDataCode = readFileSync(resolve(__dirname, '../data/grammar-examples-data.js'), 'utf-8');
const grammarCode = readFileSync(resolve(__dirname, 'grammar.js'), 'utf-8');

function loadModules() {
  delete window.GRAMMAR_DATA;
  delete window.GRAMMAR_EXAMPLES_DATA;
  delete window.renderDeclensionTables;
  delete window.highlightCell;
  new Function(grammarDataCode)();
  new Function(grammarExamplesDataCode)();
  new Function(grammarCode)();
}

describe('Property 3: Подсветка строки и столбца при клике', () => {
  let table;

  beforeEach(() => {
    document.body.innerHTML = '<div id="grammar-tables"></div>';
    loadModules();
    window.renderDeclensionTables('grammar-tables', 'masculine');
    table = document.querySelector('#grammar-tables table');
  });

  // Feature: czech-a2-exam-prep, Property 3: Подсветка строки и столбца при клике
  it('highlightCell adds highlight-row to the specified row and highlight-col to all cells in the specified column', () => {
    const totalRows = 8; // 1 thead row + 7 tbody rows
    const totalCols = 7;

    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: totalRows - 1 }),
        fc.integer({ min: 0, max: totalCols - 1 }),
        (row, col) => {
          window.highlightCell(table, row, col);

          const allRows = table.querySelectorAll('tr');

          // The specified row has .highlight-row
          expect(allRows[row].classList.contains('highlight-row')).toBe(true);

          // All cells in the specified column have .highlight-col
          for (let r = 0; r < allRows.length; r++) {
            expect(allRows[r].children[col].classList.contains('highlight-col')).toBe(true);
          }

          // No other rows have .highlight-row
          for (let r = 0; r < allRows.length; r++) {
            if (r !== row) {
              expect(allRows[r].classList.contains('highlight-row')).toBe(false);
            }
          }

          // No other columns have .highlight-col
          for (let r = 0; r < allRows.length; r++) {
            for (let c = 0; c < allRows[r].children.length; c++) {
              if (c !== col) {
                expect(allRows[r].children[c].classList.contains('highlight-col')).toBe(false);
              }
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: czech-a2-exam-prep, Property 3: Подсветка строки и столбца при клике
  it('calling highlightCell again removes previous highlights and applies new ones', () => {
    const totalRows = 8;
    const totalCols = 7;

    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: totalRows - 1 }),
        fc.integer({ min: 0, max: totalCols - 1 }),
        fc.integer({ min: 0, max: totalRows - 1 }),
        fc.integer({ min: 0, max: totalCols - 1 }),
        (row1, col1, row2, col2) => {
          // First highlight
          window.highlightCell(table, row1, col1);

          // Second highlight
          window.highlightCell(table, row2, col2);

          const allRows = table.querySelectorAll('tr');

          // New row has .highlight-row
          expect(allRows[row2].classList.contains('highlight-row')).toBe(true);

          // New column cells have .highlight-col
          for (let r = 0; r < allRows.length; r++) {
            expect(allRows[r].children[col2].classList.contains('highlight-col')).toBe(true);
          }

          // Only the new row has .highlight-row (old one removed unless same row)
          for (let r = 0; r < allRows.length; r++) {
            if (r !== row2) {
              expect(allRows[r].classList.contains('highlight-row')).toBe(false);
            }
          }

          // Only the new column has .highlight-col (old one removed unless same col)
          for (let r = 0; r < allRows.length; r++) {
            for (let c = 0; c < allRows[r].children.length; c++) {
              if (c !== col2) {
                expect(allRows[r].children[c].classList.contains('highlight-col')).toBe(false);
              }
            }
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
