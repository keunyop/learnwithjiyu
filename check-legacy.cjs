/* The independent FN1 model and retry generator must keep producing their original sheets. */
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const html = fs.readFileSync(__dirname + '/fn1.html', 'utf8').replace(/\r\n/g, '\n');
const engine = html.slice(html.indexOf('/* Based on Fraction Fix'), html.indexOf('// FN1 codes'));
const recipes = html.slice(html.indexOf('// FN1 codes'), html.indexOf('const lookup='));
const hash = s => crypto.createHash('sha256').update(s.trim()).digest('hex');
assert.equal(hash(engine),'1303e443b5290b24bf7f5d43d5ced51e7c47d84ac9fd2cfa5621c74c8a1a05db');
assert.equal(hash(recipes),'78ed91e9546b16d0c6c043bb2fb420e4ce643f446caf6a9e35c827fa0d7a3929');
const fn = vm.runInNewContext(engine + recipes + '\n({lesson,recipe,parseRecipe,retryPair})', {});
for (const kind of ['fractions','products','geometry']) {
  for (const set of [1,2,17,9999]) {
    const { topic, set:n } = fn.parseRecipe(fn.recipe(kind,set));
    assert.equal(topic,kind); assert.equal(n,set);
    const sheet = fn.lesson(kind,set);
    assert.equal(sheet.questions.length,8);
    for (let i=0; i<8; ++i) {
      const { selected } = fn.retryPair(sheet,i,set+100);
      assert.equal(selected.length,2);
      assert.equal(new Set([sheet.questions[i],...selected].map(q=>q.check)).size,3);
    }
  }
}
console.log('Original FN1 model + recipes unchanged; 12 reopens and 96 retry checks passed.');
