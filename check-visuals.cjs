// Run with node check-visuals.cjs; no browser or network needed.
'use strict';
const assert = require('node:assert/strict');
global.window = {};
for (const file of ['content.js','visual-math.js','visual-ela.js','visual.js']) require('./'+file);
const {JIYU_CONTENT:topics, JIYU_WORKSHEETS:engine, JIYU_VARIANTS:legacy} = window;
const languages = ['en','ko','ja','zh'];
const levels = ['guided','standard','challenge'];
const local = x => languages.every(lang=>typeof x?.[lang]==='string' && x[lang].trim());
const known = /^J3-G[0-7]-[A-Z]+-[GSC]-\d{2,4}$/;
const safeMarkup = (raw, tag) => {
  assert.equal(typeof raw, 'string', tag);
  assert(raw.trim().length>35, tag);
  assert(!/<(?:script|iframe|object|embed|foreignObject)\b|\son(?:load|error|click)\s*=\s*["']/i.test(raw), tag);
  assert(!/href\s*=\s*["']\s*(?:javascript:|https?:)/i.test(raw), tag);
};
let groups = 0, rendered = 0;
const seen = new Set();
for (const topic of topics) for (const level of levels) for (const n of [1,2,7,11,23,101,9999]){
  const id = topic.id;
  const code = engine.encode(id,'visual',level,n);
  assert(known.test(code), code);
  assert(!seen.has(code), code); seen.add(code);
  assert.deepEqual(engine.decode(code.toLowerCase()),{topicId:id,type:'visual',level,setNumber:n});
  const items = engine.generate(id,'visual',level,n);
  assert.deepEqual(items,engine.generate(id,'visual',level,n),code);
  assert.equal(items.length,6,code);
  for (const q of items) {
    assert(local(q.prompt) && local(q.explanation) && local(q.section),code);
    assert(q.visual,code);
    assert(Array.isArray(q.choices) && q.choices.length>=2 && q.choices.length<=3 && q.choices.every(local),code);
    assert(Number.isInteger(q.answer) && q.answer>=0 && q.answer<q.choices.length,code);
    if(q.onlinePrompt) assert(local(q.onlinePrompt),code);
    if(q.followUp){
      assert(local(q.followUp.prompt),code);
      assert(q.followUp.style==='draw'||q.followUp.style==='lines',code);
      if(q.followUp.sample) assert(local(q.followUp.sample),code);
    }
    for (const lang of languages) {
      assert.equal(new Set(q.choices.map(c=>c[lang])).size,q.choices.length,code+' '+lang);
      safeMarkup(engine.render(id,q,lang,false),code+' '+lang);
      safeMarkup(engine.render(id,q,lang,true),code+' '+lang+' key');
      rendered+=2;
    }
  }
  groups++;
}
for(const t of topics) for(const form of ['choose','check']) for(const level of levels) for(const n of [1,42,9999]){
  const code = legacy.encode(t.id,form,level,n);
  assert.equal(engine.encode(t.id,form,level,n),code);
  assert.deepEqual(engine.decode(code),legacy.decode(code));
  assert.deepEqual(engine.generate(t.id,form,level,n),legacy.generate(t.id,form,level,n));
}
for(const invalid of ['J3-G9-X-S-01','J3-G5-FRACTIONS-Q-01','J3-G5-FRACTIONS-S-00','J3-G5-FRACTIONS-G-0001','J3-G5-UNKNOWN-S-01',null]) assert.equal(engine.decode(invalid),null);
const fractions=engine.generate('g5-fractions','visual','standard',1);
assert.equal(new Set(fractions.map(q=>q.section.en)).size,3);
assert(fractions.some(q=>q.printStyle==='embedded'));
assert(fractions.some(q=>q.followUp && local(q.followUp.sample)));
assert.equal(fractions.filter(q=>q.onlinePrompt).length,2);
console.log('J3 verified:',groups,'sets;',rendered,'student/key renders in four locales. J1/J2 routing unchanged.');
