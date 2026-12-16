// node check-visual-ela.cjs. Independently solve each illustrated English item.
'use strict';
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const window = {};
for (const path of ['content.js','visual-ela.js'])
  vm.runInNewContext(readFileSync(join(__dirname,path),'utf8'),{window});
const {generate,render} = window.JIYU_VISUAL_ELA;
const ids = window.JIYU_CONTENT.filter(t=>t.subject==='ela').map(t=>t.id);
assert.equal(ids.length,8+window.JIYU_CONTENT.filter(t=>t.reader).length);
const rhymes = {
  cat:'hat',sun:'bun',fish:'dish',moon:'spoon',bell:'shell',hat:'bat',sock:'rock',boat:'goat',
  bee:'tree',star:'car',lake:'cake',shell:'bell',tree:'key',pie:'sky',rain:'plane',whale:'snail',
  kite:'night',shoe:'blue',leaf:'reef',key:'pea',ice:'mice'
};
const newSpelling = {bee:'sea',boat:'note',sun:'one'};
const definitions = {receded:'moved back',dense:'thick',visible:'in sight',enormous:'huge',brief:'short',
  postponed:'delayed',blocked:'closed off',idle:'unused',narrow:'not wide',exhausted:'worn out',silent:'quiet',dim:'dark'};
const joins = {
  'we are':'we’re','I am':'I’m','he is':'he’s','they are':'they’re','she is':'she’s','you are':'you’re',
  'did not':'didn’t','do not':'don’t','is not':'isn’t','has not':'hasn’t','could not':'couldn’t','should not':'shouldn’t'
};
const verbs = {cat:'sit',dog:'run',owl:'rest',van:'stop',bee:'land',boat:'wait',whale:'dive',
  queen:'wave',kite:'fly',bell:'ring',leaf:'fall',tree:'grow'};
const imagery = {
  Simile:['like a lamp','as round as a coin','like a guard','as tall as a tower','like strings of pearls',
    'like a line of drums','like a jewel','as still as a statue'],
  Metaphor:['a curtain','a wall of silver','a mirror','a sheet of glass','a pillow','a flame','a submarine','a mountain of muscle']
};
const seen = new Set();
function key(q,level) {
  const v = q.visual;
  switch(v.kind) {
    case "reader": return require("./check-reader.cjs")(q.readerId,v.line);
    case 'match':
      assert.equal(v.image[0],v.from.toLowerCase());
      return /[A-Z]/.test(v.from) ? v.from.toLowerCase() : v.from.toUpperCase();
    case 'rhyme':
      return level==='challenge' && newSpelling[v.image] || rhymes[v.image];
    case 'speech':
      return /^(Is|Where|Can|How|When|Did|Whose|Why) /.test(v.line) ? '?' : '.';
    case 'join': {
      const phrase = v.left+' '+v.last;
      const short = joins[phrase] || joins[phrase.toLowerCase()];
      assert(short,phrase);
      const result = /^[A-Z]/.test(v.left) ? short[0].toUpperCase()+short.slice(1) : short;
      if (!v.short) return result;
      assert.equal(v.short,result);
      return v.last==='is'?'i':v.last==='not'?'o':'a';
    }
    case 'grammar': {
      const noun = v.subject.split(' ').at(-1);
      const plural = noun.endsWith('s');
      const base = verbs[noun==='leaves'?'leaf':noun.replace(/s$/,'')];
      assert(base,noun);
      if (q.followUp) assert(v.pluralSentence.includes(' '+base+' '));
      return plural ? base : base==='fly'?'flies':base+'s';
    }
    case 'scene':
      return Object.keys(imagery).find(k=>imagery[k].some(s=>v.line.includes(s))) || 'Literal';
    case 'log':
      assert(v.line.includes(v.target));
      return definitions[v.target];
    case 'flow': {
      const pair = /^It rained|^Our team|^The drum|^We rehearsed/.test(v.first) ? ['However','Nevertheless']
        : /^The field|^The gym|^We missed|^We forgot/.test(v.first) ? ['Therefore','As a result'] : ['For example','For instance'];
      return pair[Number(level==='challenge')];
    }
    default: throw Error('Unknown visual');
  }
}
const langs=['en','ko','ja','zh'];
let count=0, rendered=0;
for(const id of ids)for(const level of ['guided','standard','challenge']) {
  const identity = q => [q.visual.image,q.visual.line,q.visual.left,q.visual.last,q.visual.subject,q.visual.first].join('|').toLowerCase();
  const first = generate(id,level,1).map(identity);
  assert(generate(id,level,2).every(q=>!first.includes(identity(q))),id);
  for(const n of [...Array.from({length:100},(_,i)=>i+1),9999]) {
    const rows = generate(id,level,n);
    assert.equal(rows.length,6);
    assert.deepEqual(generate(id,level,n),rows);
    assert.equal(new Set(rows.map(q=>q.section.en)).size,3);
    assert.equal(new Set(rows.map(q=>JSON.stringify(q.visual))).size,6);
    for (const [i,q] of rows.entries()) {
      const answer=key({...q,readerId:id},level), v=q.visual;
      const meta=JSON.stringify([id,level,n,v]);
      seen.add(v.kind);
      assert(answer,meta);
      assert.equal(q.choices[q.answer].en,answer,meta);
      assert.equal(q.visualSolution.key.en,answer,meta);
      assert.equal(q.choices.length,level==='guided'?2:3);
      assert.equal(q.section.en,rows[i^1].section.en);
      assert.equal(!!q.followUp,i===5);
      if(i===5) assert(['lines','draw'].includes(q.followUp.style));
      for(const lang of langs) {
        const options=q.choices.map(c=>c[lang]);
        assert.equal(new Set(options).size,options.length);
        for(const text of [q.section,q.prompt,q.explanation,...q.choices,...(q.followUp?[q.followUp.prompt,q.followUp.sample]:[])]) {
          assert(text[lang].trim(),meta);
          assert(!/undefined|null|NaN|Infinity|[<>]|�/.test(text[lang]),meta);
        }
        if(v.kind!=='scene') assert.equal(options[q.answer],answer);
        if(n<=8 || n===9999) for(const solved of [false,true]) {
          const markup=render(q,lang,solved);
          assert(!/undefined|NaN|<script|<style|<foreignObject|href=|src=|\son\w+=|\sid=/.test(markup),meta);
          if(v.image)assert(markup.includes('<svg aria-hidden="true"'));
          if(['grammar','log'].includes(v.kind)) assert(markup.includes('<th scope='));
          if(!solved)assert.equal(markup,render({...q,visualSolution:null},lang,false));
          rendered++;
        }
      }
      count++;
    }
  }
}
assert.equal(seen.size,9);
for(const bad of [['x','standard',1],['g1-rhymes','bogus',1],['g2-endmarks','guided',0],['g0-letters','standard',10000]])
  assert.throws(()=>generate(...bad));
console.log('English illustrated:',count,'keys across',seen.size,'skills;',rendered,'localized student/key figures verified.');
