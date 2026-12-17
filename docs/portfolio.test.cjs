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
test('seven projects have distinct source links, localized text and local illustrations', () => {
  assert.equal(new Set(projects.map(p => p.id)).size, 7);
  assert.equal(new Set(projects.map(p => p.links[0].href)).size, 7);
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
  assert.equal(Object.keys(walkthroughs).length, 4);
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
