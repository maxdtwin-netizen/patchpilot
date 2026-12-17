const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), ts = require('typescript');
function load(f) {
  const m = { exports: {} };
  new Function('exports', 'module', ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9 } }).outputText)(m.exports, m);
  return m.exports;
}
const { demo } = load('src/data/demo.ts'), a = load('src/data/assistant.ts'), { validateImage } = load('src/data/attachments.ts');
test('demo data is consistent', () => {
  assert.equal(demo.issues.length, 15);
  assert.equal(new Set(demo.issues.map(i => i.id)).size, 15);
  assert.ok(demo.issues.every(i => demo.projects.some(p => p.id === i.projectId)));
});
test('screenshot validation', () => {
  assert.equal(validateImage({ type: 'image/png', size: 3 * 1024 * 1024 }), '');
  assert.ok(validateImage({ type: 'image/png', size: 3 * 1024 * 1024 + 1 }));
  assert.ok(validateImage({ type: 'image/gif', size: 1 }));
});
test('all assistant actions return content', () => {
  for (const x of a.actions) assert.ok(a.assist(x, demo.issues[0], demo.projects[0], demo.issues).length, x);
});
