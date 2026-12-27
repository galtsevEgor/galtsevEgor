'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const {
  csvLab,
  reconcileCsv,
  createMemoryCrm,
  importReadyRows,
  SAMPLE_CSV,
  MAX_CSV_BYTES
} = require('./csv-lab.js');

function createMockDom() {
  function createElement(tag) {
    const listeners = Object.create(null);
    const attrs = Object.create(null);
    const el = {
      tagName: tag.toUpperCase(),
      className: '',
      textContent: '',
      children: [],
      htmlFor: '',
      id: '',
      type: '',
      accept: '',
      value: '',
      disabled: false,
      files: [],
      setAttribute(name, val) {
        attrs[name] = String(val);
      },
      getAttribute(name) {
        return Object.prototype.hasOwnProperty.call(attrs, name) ? attrs[name] : null;
      },
      append(...nodes) {
        for (const node of nodes) {
          el.children.push(node);
        }
      },
      addEventListener(event, handler) {
        if (!listeners[event]) listeners[event] = [];
        listeners[event].push(handler);
      },
      dispatch(event) {
        const handlers = listeners[event] || [];
        for (const h of handlers) {
          h({ target: el });
        }
      }
    };
    return el;
  }

  return { createElement };
}

function findAll(root, predicate, acc = []) {
  if (predicate(root)) acc.push(root);
  for (const child of root.children || []) {
    findAll(child, predicate, acc);
  }
  return acc;
}

test('reconcileCsv handles built-in sample: ready, existing, duplicate, and invalid rows (RU/EN)', () => {
  const crm = createMemoryCrm(true);
  const resRu = reconcileCsv(SAMPLE_CSV, crm, 'ru');

  assert.equal(resRu.summary.totalRows, 5);
  assert.equal(resRu.summary.readyCount, 2);
  assert.equal(resRu.summary.existingCount, 1);
  assert.equal(resRu.summary.problemCount, 2);

  assert.equal(resRu.existing[0].crmId, 'CRM-001');
  assert.equal(resRu.existing[0].externalId, 'EXT-100');

  assert.deepEqual(
    resRu.ready.map((r) => [r.externalId, r.createdAt, r.amount, r.phone]),
    [
      ['EXT-101', '2026-12-18', 1250.5, '+89000000101'],
      ['EXT-102', '2026-12-17', 480, '+79000000102']
    ]
  );

  assert.match(resRu.problems[0].reasons[0], /дубликат external_id/);
  assert.equal(resRu.problems[0].rowNumber, 5);
  assert.equal(resRu.problems[1].rowNumber, 6);
  assert.ok(resRu.problems[1].reasons.length >= 4);

  const resEn = reconcileCsv(SAMPLE_CSV, crm, 'en');
  assert.match(resEn.problems[0].reasons[0], /duplicate external_id/);
});

test('importReadyRows into memory makes subsequent re-import idempotent', () => {
  const crm = createMemoryCrm(true);
  const first = reconcileCsv(SAMPLE_CSV, crm, 'en');
  assert.equal(first.ready.length, 2);

  const inserted = importReadyRows(crm, first.ready);
  assert.equal(inserted, 2);
  assert.equal(crm.records['EXT-101'].crmId, 'CRM-002');
  assert.equal(crm.records['EXT-102'].crmId, 'CRM-003');

  const second = reconcileCsv(SAMPLE_CSV, crm, 'en');
  assert.equal(second.summary.readyCount, 0);
  assert.equal(second.summary.existingCount, 3);
  assert.equal(second.summary.problemCount, 2);
});

test('supports semicolon-delimited Russian headers and skips blank lines', () => {
  const csv = [
    'Внешний ID;Клиент;Телефон;Почта;Дата;Сумма;Услуга',
    '',
    'EXT-200;Тест Клиент;;test@example.org;05.12.2026;300;Консультация'
  ].join('\n');

  const crm = createMemoryCrm(false);
  const res = reconcileCsv(csv, crm, 'ru');

  assert.equal(res.summary.blankSkipped, 1);
  assert.equal(res.summary.readyCount, 1);
  assert.equal(res.ready[0].createdAt, '2026-12-05');
  assert.equal(res.ready[0].email, 'test@example.org');
});

test('rejects > 128 KB CSV, missing columns, and unclosed quotes; flags bad row width', () => {
  const crm = createMemoryCrm(false);
  const oversized = 'external_id,client_name,phone,email,created_at,amount,service\n' + 'a'.repeat(MAX_CSV_BYTES);
  assert.throws(() => reconcileCsv(oversized, crm, 'en'), /128 KB/);

  assert.throws(
    () => reconcileCsv('external_id,client_name\n1,Alpha', crm, 'en'),
    /Missing required columns/
  );

  assert.throws(
    () => reconcileCsv('external_id,client_name,phone,email,created_at,amount,service\n"unclosed', crm, 'ru'),
    /Незакрытая кавычка/
  );

  const badWidth = [
    'external_id,client_name,phone,email,created_at,amount,service',
    'EXT-9,Broken Row,123'
  ].join('\n');
  const res = reconcileCsv(badWidth, crm, 'en');
  assert.equal(res.problems.length, 1);
  assert.match(res.problems[0].reasons[0], /wrong column count/);
});

test('csvLab DOM widget builds accessible controls and handles sample, import, reset, and size limit', async () => {
  const prevDocument = global.document;
  global.document = createMockDom();

  try {
    const widget = csvLab('en');
    assert.equal(widget.className, 'evidence csv-lab');

    const labels = findAll(widget, (el) => el.tagName === 'LABEL');
    const inputs = findAll(widget, (el) => el.tagName === 'INPUT');
    const buttons = findAll(widget, (el) => el.tagName === 'BUTTON');
    const status = findAll(widget, (el) => el.className === 'csv-lab-status')[0];
    const output = findAll(widget, (el) => el.className === 'csv-lab-output')[0];

    assert.equal(labels.length, 1);
    assert.equal(inputs.length, 1);
    assert.equal(labels[0].htmlFor, inputs[0].id);
    assert.equal(buttons.length, 3);
    assert.ok(buttons.every((b) => b.className === 'button button-light'));

    const [sampleBtn, importBtn, resetBtn] = buttons;
    assert.match(status.textContent, /Ready: 2/);
    assert.match(output.textContent, /EXT-101/);
    assert.equal(importBtn.disabled, false);

    sampleBtn.dispatch('click');
    assert.match(status.textContent, /Ready: 2/);
    assert.match(output.textContent, /EXT-101/);
    assert.equal(importBtn.disabled, false);

    importBtn.dispatch('click');
    assert.match(status.textContent, /Ready: 0/);
    assert.match(status.textContent, /Imported now: 2/);
    assert.equal(importBtn.disabled, true);

    resetBtn.dispatch('click');
    assert.match(status.textContent, /Ready: 2/);
    assert.match(status.textContent, /Memory CRM: 1/);

    inputs[0].files = [{ size: MAX_CSV_BYTES + 1, text: async () => '' }];
    inputs[0].dispatch('change');
    assert.match(status.textContent, /128 KB/);
  } finally {
    global.document = prevDocument;
  }
});

test('csv-lab.js avoids innerHTML, localStorage, and network APIs', () => {
  const src = fs.readFileSync(path.join(__dirname, 'csv-lab.js'), 'utf8');
  assert.equal(/\binnerHTML\b/.test(src), false);
  assert.equal(/\blocalStorage\b/.test(src), false);
  assert.equal(/\bfetch\s*\(/.test(src), false);
  assert.equal(/\bXMLHttpRequest\b/.test(src), false);
});
