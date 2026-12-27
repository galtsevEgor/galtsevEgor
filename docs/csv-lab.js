(function (root) {
  'use strict';

  var MAX_CSV_BYTES = 128 * 1024;
  var instanceCounter = 0;

  var COLUMN_ALIASES = {
    external_id: ['external_id', 'внешний id', 'id клиента', 'id'],
    client_name: ['client_name', 'клиент', 'full_name', 'фио', 'name'],
    phone: ['phone', 'телефон', 'phone_number', 'моб.', 'моб'],
    email: ['email', 'mail', 'почта', 'e-mail'],
    created_at: ['created_at', 'дата заявки', 'дата', 'date'],
    amount: ['amount', 'сумма', 'budget_usd', 'бюджет'],
    service: ['service', 'услуга', 'service_name', 'направление']
  };

  var REQUIRED_COLUMNS = [
    'external_id',
    'client_name',
    'phone',
    'email',
    'created_at',
    'amount',
    'service'
  ];

  var EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

  var SAMPLE_CSV = [
    'external_id,client_name,phone,email,created_at,amount,service',
    'EXT-100,Client Alpha,+7 900 000-01-00,alpha@example.org,2026-12-01,950,CRM Audit',
    'EXT-101,Client Beta,8 (900) 000-01-01,beta@example.org,18.12.2026,"1 250,50",Excel Sync',
    'EXT-102,Client Gamma,+79000000102,,2026/12/17,480,Lead Cleanup',
    'EXT-101,Client Beta Duplicate,+79000000101,beta@example.org,18.12.2026,1250.50,Excel Sync',
    'EXT-103,Client Delta,123,bad-email,31.02.2026,-50,CRM Audit'
  ].join('\n');

  var COPY = {
    ru: {
      title: 'Песочница сверки CSV перед импортом в CRM',
      boundaries:
        'Учебная модель: только CSV до 128 КБ, без сети и сохранения на диск (CRM хранится в памяти до перезагрузки). Колонки: external_id, client_name, phone, email, created_at, amount, service.',
      fileLabel: 'Загрузить учебный CSV (до 128 КБ)',
      loadSample: 'Загрузить пример',
      importReady: 'Импортировать в память',
      resetMemory: 'Сбросить память',
      emptyPrompt: 'Выберите CSV-файл или нажмите «Загрузить пример».',
      fileTooLarge: 'Файл превышает лимит 128 КБ.',
      readError: 'Не удалось прочитать файл.',
      emptyCsv: 'CSV-файл пуст.',
      unclosedQuote: 'Незакрытая кавычка в CSV.',
      missingColumns: 'Отсутствуют обязательные колонки: ',
      duplicateColumn: 'Дублирующаяся колонка: ',
      wrongColumnCount: function (expected, actual) {
        return 'неверное число колонок (ожидалось ' + expected + ', получено ' + actual + ')';
      },
      missingExternalId: 'отсутствует external_id',
      duplicateExternalId: function (extId, firstRow) {
        return 'дубликат external_id (' + extId + ' уже в строке ' + firstRow + ')';
      },
      missingClientName: 'отсутствует client_name',
      invalidPhone: function (raw) {
        return 'некорректный телефон (' + raw + ')';
      },
      invalidEmail: function (raw) {
        return 'некорректный email (' + raw + ')';
      },
      missingContact: 'нужен phone или email',
      missingDate: 'отсутствует дата',
      invalidDate: function (raw) {
        return 'некорректная дата (' + raw + ')';
      },
      missingAmount: 'отсутствует сумма',
      invalidAmount: function (raw) {
        return 'некорректная сумма (' + raw + ')';
      },
      missingService: 'отсутствует service',
      statusLine: function (s, crmSize, importedNow) {
        var base =
          'Строк: ' + s.totalRows +
          ' · Готово: ' + s.readyCount +
          ' · Уже в CRM: ' + s.existingCount +
          ' · Проблемы: ' + s.problemCount +
          ' · Пропущено пустых: ' + s.blankSkipped +
          ' · В памяти CRM: ' + crmSize;
        if (importedNow > 0) {
          base += ' · Импортировано сейчас: ' + importedNow;
        }
        return base;
      },
      secReady: 'ГОТОВО К ИМПОРТУ',
      secExisting: 'УЖЕ В CRM (ПОВТОРНЫЙ ПРОХОД БЕЗ ДУБЛЕЙ)',
      secProblems: 'ПРОБЛЕМНЫЕ СТРОКИ',
      none: 'нет',
      rowWord: 'строка'
    },
    en: {
      title: 'CSV-to-CRM Reconciliation Sandbox',
      boundaries:
        'Educational model: CSV only up to 128 KB, no network or persistent storage (CRM lives in memory until reload). Columns: external_id, client_name, phone, email, created_at, amount, service.',
      fileLabel: 'Upload sample CSV (max 128 KB)',
      loadSample: 'Load built-in sample',
      importReady: 'Import ready to memory',
      resetMemory: 'Reset memory',
      emptyPrompt: 'Choose a CSV file or click "Load built-in sample".',
      fileTooLarge: 'File exceeds the 128 KB limit.',
      readError: 'Failed to read the file.',
      emptyCsv: 'CSV file is empty.',
      unclosedQuote: 'Unclosed quote in CSV.',
      missingColumns: 'Missing required columns: ',
      duplicateColumn: 'Duplicate column mapping: ',
      wrongColumnCount: function (expected, actual) {
        return 'wrong column count (expected ' + expected + ', got ' + actual + ')';
      },
      missingExternalId: 'missing external_id',
      duplicateExternalId: function (extId, firstRow) {
        return 'duplicate external_id (' + extId + ' already on row ' + firstRow + ')';
      },
      missingClientName: 'missing client_name',
      invalidPhone: function (raw) {
        return 'invalid phone (' + raw + ')';
      },
      invalidEmail: function (raw) {
        return 'invalid email (' + raw + ')';
      },
      missingContact: 'phone or email is required',
      missingDate: 'missing date',
      invalidDate: function (raw) {
        return 'invalid date (' + raw + ')';
      },
      missingAmount: 'missing amount',
      invalidAmount: function (raw) {
        return 'invalid amount (' + raw + ')';
      },
      missingService: 'missing service',
      statusLine: function (s, crmSize, importedNow) {
        var base =
          'Rows: ' + s.totalRows +
          ' · Ready: ' + s.readyCount +
          ' · In CRM: ' + s.existingCount +
          ' · Problems: ' + s.problemCount +
          ' · Blank skipped: ' + s.blankSkipped +
          ' · Memory CRM: ' + crmSize;
        if (importedNow > 0) {
          base += ' · Imported now: ' + importedNow;
        }
        return base;
      },
      secReady: 'READY TO IMPORT',
      secExisting: 'ALREADY IN CRM (IDEMPOTENT RE-CHECK)',
      secProblems: 'PROBLEM ROWS',
      none: 'none',
      rowWord: 'row'
    }
  };

  function getLang(language) {
    return language === 'en' ? 'en' : 'ru';
  }

  function cleanStr(value) {
    if (value === null || value === undefined) {
      return '';
    }
    return String(value).trim().replace(/\s+/g, ' ');
  }

  function utf8ByteLength(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str).length;
    }
    if (typeof Buffer !== 'undefined') {
      return Buffer.byteLength(str, 'utf8');
    }
    return str.length * 2;
  }

  function detectDelimiter(text) {
    var inQuotes = false;
    var commas = 0;
    var semis = 0;
    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (!inQuotes && (ch === '\n' || ch === '\r')) {
        break;
      } else if (!inQuotes) {
        if (ch === ',') commas += 1;
        if (ch === ';') semis += 1;
      }
    }
    return semis > commas ? ';' : ',';
  }

  function parseCsv(rawText, lang) {
    var t = COPY[getLang(lang)];
    if (typeof rawText !== 'string') {
      throw new Error(t.emptyCsv);
    }
    var text = rawText.charCodeAt(0) === 0xfeff ? rawText.slice(1) : rawText;
    if (!cleanStr(text)) {
      throw new Error(t.emptyCsv);
    }
    if (utf8ByteLength(text) > MAX_CSV_BYTES) {
      throw new Error(t.fileTooLarge);
    }

    var delimiter = detectDelimiter(text);
    var rows = [];
    var row = [];
    var field = '';
    var inQuotes = false;
    var rowNumber = 1;
    var currentRowNumber = 1;

    for (var i = 0; i < text.length; i += 1) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') {
            field += '"';
            i += 1;
          } else {
            inQuotes = false;
          }
        } else {
          if (ch === '\n') {
            rowNumber += 1;
          }
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(field);
        field = '';
      } else if (ch === '\r' || ch === '\n') {
        if (ch === '\r' && text[i + 1] === '\n') {
          i += 1;
        }
        row.push(field);
        rows.push({ rowNumber: currentRowNumber, cells: row });
        row = [];
        field = '';
        rowNumber += 1;
        currentRowNumber = rowNumber;
      } else {
        field += ch;
      }
    }

    if (inQuotes) {
      throw new Error(t.unclosedQuote);
    }

    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push({ rowNumber: currentRowNumber, cells: row });
    }

    return rows;
  }

  function mapHeaders(headerCells, lang) {
    var t = COPY[getLang(lang)];
    var mapping = {};
    for (var i = 0; i < headerCells.length; i += 1) {
      var norm = cleanStr(headerCells[i]).toLowerCase();
      for (var k = 0; k < REQUIRED_COLUMNS.length; k += 1) {
        var target = REQUIRED_COLUMNS[k];
        if (COLUMN_ALIASES[target].indexOf(norm) !== -1) {
          if (Object.prototype.hasOwnProperty.call(mapping, target)) {
            throw new Error(t.duplicateColumn + target);
          }
          mapping[target] = i;
        }
      }
    }

    var missing = [];
    for (var m = 0; m < REQUIRED_COLUMNS.length; m += 1) {
      if (!Object.prototype.hasOwnProperty.call(mapping, REQUIRED_COLUMNS[m])) {
        missing.push(REQUIRED_COLUMNS[m]);
      }
    }
    if (missing.length > 0) {
      throw new Error(t.missingColumns + missing.join(', '));
    }
    return mapping;
  }

  function normalizePhone(raw, t) {
    var txt = cleanStr(raw);
    if (!txt) {
      return { value: '', error: null };
    }
    var digits = txt.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      return { value: '', error: t.invalidPhone(txt) };
    }
    return { value: '+' + digits, error: null };
  }

  function normalizeEmail(raw, t) {
    var txt = cleanStr(raw).toLowerCase();
    if (!txt) {
      return { value: '', error: null };
    }
    if (!EMAIL_RE.test(txt)) {
      return { value: '', error: t.invalidEmail(txt) };
    }
    return { value: txt, error: null };
  }

  function isValidYmd(year, month, day) {
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    var dt = new Date(Date.UTC(year, month - 1, day));
    return (
      dt.getUTCFullYear() === year &&
      dt.getUTCMonth() === month - 1 &&
      dt.getUTCDate() === day
    );
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function normalizeDate(raw, t) {
    var txt = cleanStr(raw);
    if (!txt) {
      return { value: '', error: t.missingDate };
    }

    var ymd = txt.match(/^(\d{4})[-/](\d{2})[-/](\d{2})$/);
    if (ymd) {
      var y1 = Number(ymd[1]);
      var m1 = Number(ymd[2]);
      var d1 = Number(ymd[3]);
      if (isValidYmd(y1, m1, d1)) {
        return { value: y1 + '-' + pad2(m1) + '-' + pad2(d1), error: null };
      }
      return { value: '', error: t.invalidDate(txt) };
    }

    var dmy = txt.match(/^(\d{2})[.-](\d{2})[.-](\d{4})$/);
    if (dmy) {
      var d2 = Number(dmy[1]);
      var m2 = Number(dmy[2]);
      var y2 = Number(dmy[3]);
      if (isValidYmd(y2, m2, d2)) {
        return { value: y2 + '-' + pad2(m2) + '-' + pad2(d2), error: null };
      }
      return { value: '', error: t.invalidDate(txt) };
    }

    return { value: '', error: t.invalidDate(txt) };
  }

  function normalizeAmount(raw, t) {
    var txt = cleanStr(raw);
    if (!txt) {
      return { value: null, error: t.missingAmount };
    }
    var normalized = txt.replace(/\s+/g, '').replace(',', '.');
    if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
      return { value: null, error: t.invalidAmount(txt) };
    }
    var num = Math.round(Number(normalized) * 100) / 100;
    if (!Number.isFinite(num) || num <= 0) {
      return { value: null, error: t.invalidAmount(txt) };
    }
    return { value: num, error: null };
  }

  function createMemoryCrm(seed) {
    var records = Object.create(null);
    var nextNum = 1;
    if (seed !== false) {
      records['EXT-100'] = {
        crmId: 'CRM-001',
        externalId: 'EXT-100',
        clientName: 'Client Alpha',
        phone: '+79000000100',
        email: 'alpha@example.org',
        createdAt: '2026-12-01',
        amount: 950,
        service: 'CRM Audit'
      };
      nextNum = 2;
    }
    return {
      records: records,
      nextNum: nextNum
    };
  }

  function formatCrmId(n) {
    var s = String(n);
    while (s.length < 3) s = '0' + s;
    return 'CRM-' + s;
  }

  function importReadyRows(crmStore, readyRows) {
    var inserted = 0;
    for (var i = 0; i < readyRows.length; i += 1) {
      var row = readyRows[i];
      if (!Object.prototype.hasOwnProperty.call(crmStore.records, row.externalId)) {
        var crmId = formatCrmId(crmStore.nextNum);
        crmStore.nextNum += 1;
        crmStore.records[row.externalId] = {
          crmId: crmId,
          externalId: row.externalId,
          clientName: row.clientName,
          phone: row.phone,
          email: row.email,
          createdAt: row.createdAt,
          amount: row.amount,
          service: row.service
        };
        inserted += 1;
      }
    }
    return inserted;
  }

  function reconcileCsv(csvText, crmStore, lang) {
    var activeLang = getLang(lang);
    var t = COPY[activeLang];
    var parsedRows = parseCsv(csvText, activeLang);

    var headerIndex = -1;
    for (var h = 0; h < parsedRows.length; h += 1) {
      if (parsedRows[h].cells.some(function (c) { return cleanStr(c) !== ''; })) {
        headerIndex = h;
        break;
      }
    }
    if (headerIndex === -1) {
      throw new Error(t.emptyCsv);
    }

    var headerCells = parsedRows[headerIndex].cells;
    var colMap = mapHeaders(headerCells, activeLang);

    var seenExternalIds = Object.create(null);
    var ready = [];
    var existing = [];
    var problems = [];
    var blankSkipped = 0;
    var totalRows = 0;

    for (var i = headerIndex + 1; i < parsedRows.length; i += 1) {
      var entry = parsedRows[i];
      var cells = entry.cells;
      var hasContent = cells.some(function (c) { return cleanStr(c) !== ''; });
      if (!hasContent) {
        blankSkipped += 1;
        continue;
      }

      totalRows += 1;
      if (cells.length !== headerCells.length) {
        problems.push({
          rowNumber: entry.rowNumber,
          externalId: cleanStr(cells[colMap.external_id]),
          clientName: cleanStr(cells[colMap.client_name]),
          reasons: [t.wrongColumnCount(headerCells.length, cells.length)]
        });
        continue;
      }

      var rawExt = cleanStr(cells[colMap.external_id]);
      var rawName = cleanStr(cells[colMap.client_name]);
      var rawPhone = cells[colMap.phone];
      var rawEmail = cells[colMap.email];
      var rawDate = cells[colMap.created_at];
      var rawAmount = cells[colMap.amount];
      var rawService = cleanStr(cells[colMap.service]);

      var reasons = [];
      if (!rawExt) {
        reasons.push(t.missingExternalId);
      } else if (Object.prototype.hasOwnProperty.call(seenExternalIds, rawExt)) {
        reasons.push(t.duplicateExternalId(rawExt, seenExternalIds[rawExt]));
      } else {
        seenExternalIds[rawExt] = entry.rowNumber;
      }

      if (!rawName) {
        reasons.push(t.missingClientName);
      }

      var phoneRes = normalizePhone(rawPhone, t);
      var emailRes = normalizeEmail(rawEmail, t);
      if (phoneRes.error) reasons.push(phoneRes.error);
      if (emailRes.error) reasons.push(emailRes.error);
      if (!phoneRes.value && !emailRes.value && !phoneRes.error && !emailRes.error) {
        reasons.push(t.missingContact);
      }

      var dateRes = normalizeDate(rawDate, t);
      if (dateRes.error) reasons.push(dateRes.error);

      var amountRes = normalizeAmount(rawAmount, t);
      if (amountRes.error) reasons.push(amountRes.error);

      if (!rawService) {
        reasons.push(t.missingService);
      }

      if (reasons.length > 0) {
        problems.push({
          rowNumber: entry.rowNumber,
          externalId: rawExt,
          clientName: rawName,
          reasons: reasons
        });
        continue;
      }

      var normalizedRow = {
        rowNumber: entry.rowNumber,
        externalId: rawExt,
        clientName: rawName,
        phone: phoneRes.value,
        email: emailRes.value,
        createdAt: dateRes.value,
        amount: amountRes.value,
        service: rawService
      };

      if (crmStore && Object.prototype.hasOwnProperty.call(crmStore.records, rawExt)) {
        existing.push({
          crmId: crmStore.records[rawExt].crmId,
          externalId: rawExt,
          clientName: rawName,
          rowNumber: entry.rowNumber
        });
      } else {
        ready.push(normalizedRow);
      }
    }

    return {
      summary: {
        totalRows: totalRows,
        readyCount: ready.length,
        existingCount: existing.length,
        problemCount: problems.length,
        blankSkipped: blankSkipped
      },
      ready: ready,
      existing: existing,
      problems: problems
    };
  }

  function formatReport(result, lang) {
    var t = COPY[getLang(lang)];
    var lines = [];

    lines.push(t.secReady + ' (' + result.ready.length + '):');
    if (result.ready.length === 0) {
      lines.push('  - ' + t.none);
    } else {
      for (var i = 0; i < result.ready.length; i += 1) {
        var r = result.ready[i];
        lines.push(
          '  - ' + r.externalId + ' | ' + r.clientName + ' | ' +
          (r.phone || r.email) + ' | ' + r.createdAt + ' | ' +
          r.amount.toFixed(2) + ' | ' + r.service
        );
      }
    }

    lines.push('');
    lines.push(t.secExisting + ' (' + result.existing.length + '):');
    if (result.existing.length === 0) {
      lines.push('  - ' + t.none);
    } else {
      for (var j = 0; j < result.existing.length; j += 1) {
        var e = result.existing[j];
        lines.push(
          '  - ' + e.crmId + ' <- ' + e.externalId + ' | ' + e.clientName +
          ' (' + t.rowWord + ' ' + e.rowNumber + ')'
        );
      }
    }

    lines.push('');
    lines.push(t.secProblems + ' (' + result.problems.length + '):');
    if (result.problems.length === 0) {
      lines.push('  - ' + t.none);
    } else {
      for (var k = 0; k < result.problems.length; k += 1) {
        var p = result.problems[k];
        lines.push(
          '  - ' + t.rowWord + ' ' + p.rowNumber + ' [' + (p.externalId || '-') +
          ' / ' + (p.clientName || '-') + ']: ' + p.reasons.join('; ')
        );
      }
    }

    return lines.join('\n');
  }

  function makeEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function csvLab(language) {
    var lang = getLang(language);
    var t = COPY[lang];
    instanceCounter += 1;
    var inputId = 'csv-lab-file-' + instanceCounter;

    var crmStore = createMemoryCrm(true);
    var currentCsvText = null;
    var lastResult = null;

    var rootEl = makeEl('div', 'evidence csv-lab');
    var titleEl = makeEl('strong', 'csv-lab-title', t.title);
    var noteEl = makeEl('p', 'csv-lab-note', t.boundaries);

    var labelEl = makeEl('label', 'csv-lab-label', t.fileLabel);
    labelEl.htmlFor = inputId;

    var fileInput = makeEl('input', 'csv-lab-input');
    fileInput.type = 'file';
    fileInput.id = inputId;
    fileInput.accept = '.csv,text/csv';

    var actionsEl = makeEl('div', 'actions csv-lab-actions');
    var sampleBtn = makeEl('button', 'button button-light', t.loadSample);
    sampleBtn.type = 'button';

    var importBtn = makeEl('button', 'button button-light', t.importReady);
    importBtn.type = 'button';
    importBtn.disabled = true;

    var resetBtn = makeEl('button', 'button button-light', t.resetMemory);
    resetBtn.type = 'button';

    actionsEl.append(sampleBtn, importBtn, resetBtn);

    var statusEl = makeEl('p', 'csv-lab-status', t.emptyPrompt);
    statusEl.setAttribute('aria-live', 'polite');

    var outputEl = makeEl('pre', 'csv-lab-output', '');
    outputEl.setAttribute('aria-live', 'polite');

    function runReconcile(csvText, importedNow) {
      currentCsvText = csvText;
      try {
        lastResult = reconcileCsv(csvText, crmStore, lang);
        var crmSize = Object.keys(crmStore.records).length;
        statusEl.textContent = t.statusLine(lastResult.summary, crmSize, importedNow || 0);
        outputEl.textContent = formatReport(lastResult, lang);
        importBtn.disabled = lastResult.ready.length === 0;
      } catch (err) {
        lastResult = null;
        importBtn.disabled = true;
        statusEl.textContent = err && err.message ? err.message : t.readError;
        outputEl.textContent = '';
      }
    }

    sampleBtn.addEventListener('click', function () {
      fileInput.value = '';
      runReconcile(SAMPLE_CSV, 0);
    });

    importBtn.addEventListener('click', function () {
      if (!lastResult || lastResult.ready.length === 0 || !currentCsvText) {
        return;
      }
      var inserted = importReadyRows(crmStore, lastResult.ready);
      runReconcile(currentCsvText, inserted);
    });

    resetBtn.addEventListener('click', function () {
      crmStore = createMemoryCrm(true);
      if (currentCsvText) {
        runReconcile(currentCsvText, 0);
      } else {
        lastResult = null;
        importBtn.disabled = true;
        statusEl.textContent = t.emptyPrompt;
        outputEl.textContent = '';
      }
    });

    fileInput.addEventListener('change', function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      if (file.size > MAX_CSV_BYTES) {
        lastResult = null;
        currentCsvText = null;
        importBtn.disabled = true;
        statusEl.textContent = t.fileTooLarge;
        outputEl.textContent = '';
        return;
      }
      if (typeof file.text === 'function') {
        file.text().then(
          function (text) { runReconcile(text, 0); },
          function () {
            lastResult = null;
            importBtn.disabled = true;
            statusEl.textContent = t.readError;
            outputEl.textContent = '';
          }
        );
      } else if (typeof FileReader !== 'undefined') {
        var reader = new FileReader();
        reader.onload = function () { runReconcile(String(reader.result || ''), 0); };
        reader.onerror = function () {
          lastResult = null;
          importBtn.disabled = true;
          statusEl.textContent = t.readError;
          outputEl.textContent = '';
        };
        reader.readAsText(file, 'utf-8');
      }
    });

    rootEl.append(titleEl, noteEl, labelEl, fileInput, actionsEl, statusEl, outputEl);
    runReconcile(SAMPLE_CSV, 0);
    return rootEl;
  }

  root.csvLab = csvLab;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      csvLab: csvLab,
      parseCsv: parseCsv,
      mapHeaders: mapHeaders,
      reconcileCsv: reconcileCsv,
      createMemoryCrm: createMemoryCrm,
      importReadyRows: importReadyRows,
      formatReport: formatReport,
      SAMPLE_CSV: SAMPLE_CSV,
      MAX_CSV_BYTES: MAX_CSV_BYTES
    };
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
