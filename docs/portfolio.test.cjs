const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const script = read('portfolio.js');
const { projects, roles, proofUrl, walkthroughs, difyExamples } = vm.runInNewContext(
  [read('cases.js'), read('scenarios.js'), script.slice(0, script.indexOf('const url = new URL(')),
    '({ projects, roles, proofUrl, walkthroughs, difyExamples })'].join('\n')
);
function asset(name) {
  assert.ok(!name.includes('..') && fs.statSync(path.join(__dirname, name)).size > 0, name);
}
test('nine projects have distinct source links, localized text and local illustrations', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, 9);
  assert.equal(new Set(projects.map(p => p.links[0].href)).size, 9);
  for (const p of projects) {
    for (const pair of [p.title, p.description, p.metric, p.alt, ...p.notes]) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every(text => text.trim()));
    }
    assert.match(proofUrl(p), /^https:\/\/github\.com\/galtsevEgor\/[\w-]+\/blob\/(main|master)\/.+$/);
    asset(p.photo);
    p.gallery.forEach(g => asset(g.src));
  }
  assert.equal(difyExamples.length, 5);
  assert.equal(Object.keys(walkthroughs).length, 5);
});
test('each role selects three projects with both PDF editions', () => {
  assert.equal(Object.keys(roles).length, 9);
  for (const [, ...ids] of Object.values(roles)) {
    assert.equal(ids.length, 3);
    assert.equal(new Set(ids).size, 3);
    assert.ok(ids.every(id => projects.some(p => p.id === id)));
  }
  for (const name of ['Egor-Galtsev-IT-Portfolio', ...Object.keys(roles)]) {
    for (const lang of ['RU', 'EN']) asset('assets/downloads/' + name + '-' + lang + '.pdf');
  }
});

test('eight interactive project entries, interactive Excel report, and two Dify evaluation logs', () => {
  const demos = projects.filter(p => p.demo);
  assert.equal(demos.length, 8);
  for (const {id, demo} of demos) {
    if (demo.startsWith('?')) assert.equal(demo, '?case=' + id);
    else if (!demo.startsWith('https:')) asset(demo.split('#')[0]);
  }
  asset('demos/excel/index.html');
  const {links} = projects.find(p => p.id === 'dify-rag');
  for (const report of ['chatflow-results.json', 'retrieval-results.json']) {
    assert.ok(links.some(l => l.href === links[0].href + '/blob/main/' + report));
  }
});
test('refund examples cover every input and apply approval only above €100', () => {
  const examples = vm.runInNewContext(read('refund-examples.js') + '\nrefundExamples');
  assert.equal(examples.length, 18);
  for (const price of ['€90.00', '€100.00', '€160.00']) {
    for (const hours of [24, 48, 168]) {
      for (const cancelled of [false, true]) {
        const rows = examples.filter(r => r.price === price && r.hours === hours && r.cancelled === cancelled);
        assert.equal(rows.length, 1);
        const [row] = rows;
        const cents = amount => Math.round(Number(amount.slice(1)) * 100);
        assert.equal(cents(row.total), cents(row.tickets) + cents(row.returnedFee));
        assert.equal(row.review, cents(row.total) > 10000);
        if (cancelled) assert.equal(cents(row.total), cents(price) + cents(row.fee));
        else assert.equal(cents(row.returnedFee), 0);
      }
    }
  }
});
test('all local entry points resolve without installing dependencies', () => {
  for (const [, file] of read('index.html').matchAll(/<script defer src="([^"]+)"/g)) {
    asset(file);
    new vm.Script(read(file));
  }
  for (const file of ['index.html', 'app.css', 'app.js', 'licenses.txt']) asset('assets/dashboard/' + file);
});
test('delivery claims link to the separate Docker workflow and bot tests', () => {
  for (const [id, path] of [['crm-n8n', '.github/workflows/ci.yml'], ['telegram-booking', 'test/telegram-bot.test.mjs']]) {
    const { links } = projects.find(project => project.id === id);
    const evidence = links.find(item => item.href === links[0].href + '/blob/main/' + path);
    assert.ok(evidence, path);
    assert.equal(evidence.label.length, 2);
    assert.ok(evidence.label.every(label => label.trim()));
  }
});
