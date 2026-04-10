// js/grammar.test.js — Unit tests for grammar module
// Feature: czech-a2-exam-prep

import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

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

describe('renderDeclensionTables', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="grammar-tables"></div>';
    loadModules();
  });

  it('renders masculine noun tables (6 vzory)', () => {
    window.renderDeclensionTables('grammar-tables', 'masculine');
    const tables = document.querySelectorAll('#grammar-tables table');
    expect(tables.length).toBe(6);
  });

  it('renders feminine noun tables (4 vzory)', () => {
    window.renderDeclensionTables('grammar-tables', 'feminine');
    const tables = document.querySelectorAll('#grammar-tables table');
    expect(tables.length).toBe(4);
  });

  it('renders neuter noun tables (4 vzory)', () => {
    window.renderDeclensionTables('grammar-tables', 'neuter');
    const tables = document.querySelectorAll('#grammar-tables table');
    expect(tables.length).toBe(4);
  });

  it('renders adjective tables (2 vzory)', () => {
    window.renderDeclensionTables('grammar-tables', 'adjective');
    const tables = document.querySelectorAll('#grammar-tables table');
    expect(tables.length).toBe(2);
  });

  it('shows vzor name and description', () => {
    window.renderDeclensionTables('grammar-tables', 'masculine');
    const html = document.getElementById('grammar-tables').innerHTML;
    expect(html).toContain('pán');
    expect(html).toContain('Мужской род, одушевлённый, твёрдый тип');
  });

  it('shows examples for noun vzory', () => {
    window.renderDeclensionTables('grammar-tables', 'masculine');
    const html = document.getElementById('grammar-tables').innerHTML;
    expect(html).toContain('soused');
    expect(html).toContain('student');
  });

  it('renders 7 case rows per noun table', () => {
    window.renderDeclensionTables('grammar-tables', 'masculine');
    const firstTable = document.querySelector('#grammar-tables table');
    const tbodyRows = firstTable.querySelectorAll('tbody tr');
    expect(tbodyRows.length).toBe(7);
  });

  it('noun table has correct column headers', () => {
    window.renderDeclensionTables('grammar-tables', 'masculine');
    const firstTable = document.querySelector('#grammar-tables table');
    const headers = firstTable.querySelectorAll('thead th');
    expect(headers.length).toBe(7);
    expect(headers[0].textContent).toBe('Падеж');
    expect(headers[1].textContent).toBe('Вопрос');
    expect(headers[2].textContent).toBe('Ед. число');
    expect(headers[3].textContent).toBe('Мн. число');
    expect(headers[4].textContent).toBe('Оконч. ед.');
    expect(headers[5].textContent).toBe('Оконч. мн.');
    expect(headers[6].textContent).toBe('Примеры');
  });

  it('adjective table has correct column headers', () => {
    window.renderDeclensionTables('grammar-tables', 'adjective');
    const firstTable = document.querySelector('#grammar-tables table');
    const headers = firstTable.querySelectorAll('thead th');
    expect(headers.length).toBe(7);
    expect(headers[2].textContent).toBe('Муж. ед.');
    expect(headers[3].textContent).toBe('Жен. ед.');
    expect(headers[4].textContent).toBe('Ср. ед.');
    expect(headers[5].textContent).toBe('Мн. число');
    expect(headers[6].textContent).toBe('Примеры');
  });

  it('shows fallback message for unknown gender', () => {
    window.renderDeclensionTables('grammar-tables', 'unknown');
    const html = document.getElementById('grammar-tables').innerHTML;
    expect(html).toContain('Данные для этого раздела не найдены');
  });

  it('returns HTML string', () => {
    const html = window.renderDeclensionTables('grammar-tables', 'feminine');
    expect(typeof html).toBe('string');
    expect(html.length).toBeGreaterThan(0);
    expect(html).toContain('žena');
  });
});

describe('highlightCell', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="grammar-tables"></div>';
    loadModules();
    window.renderDeclensionTables('grammar-tables', 'masculine');
  });

  it('adds highlight-row class to the specified row', () => {
    const table = document.querySelector('#grammar-tables table');
    window.highlightCell(table, 1, 0);
    const allRows = table.querySelectorAll('tr');
    expect(allRows[1].classList.contains('highlight-row')).toBe(true);
  });

  it('adds highlight-col class to all cells in the specified column', () => {
    const table = document.querySelector('#grammar-tables table');
    window.highlightCell(table, 1, 2);
    const allRows = table.querySelectorAll('tr');
    for (let r = 0; r < allRows.length; r++) {
      expect(allRows[r].children[2].classList.contains('highlight-col')).toBe(true);
    }
  });

  it('removes previous highlights when highlighting a new cell', () => {
    const table = document.querySelector('#grammar-tables table');
    window.highlightCell(table, 1, 0);
    window.highlightCell(table, 3, 2);

    const allRows = table.querySelectorAll('tr');
    expect(allRows[1].classList.contains('highlight-row')).toBe(false);
    expect(allRows[3].classList.contains('highlight-row')).toBe(true);
    expect(allRows[0].children[0].classList.contains('highlight-col')).toBe(false);
    expect(allRows[0].children[2].classList.contains('highlight-col')).toBe(true);
  });

  it('does nothing for out-of-bounds row', () => {
    const table = document.querySelector('#grammar-tables table');
    window.highlightCell(table, 999, 0);
    const highlighted = table.querySelectorAll('.highlight-row');
    expect(highlighted.length).toBe(0);
  });

  it('does nothing for null table', () => {
    expect(() => window.highlightCell(null, 0, 0)).not.toThrow();
  });
});
