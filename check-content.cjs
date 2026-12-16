// Run: node check-content.cjs. No browser, network, names or saved responses are required.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "content.js"), "utf8"), {window});
const {JIYU_CONTENT: topics, JIYU_GENERATE: generate} = window;
const langs = ["en","ko","ja","zh"];

function localized(label, maxLength = 160) {
  assert.deepEqual(Object.keys(label).sort(), [...langs].sort());
  for (const locale of langs) {
    const value = label[locale];
    assert.equal(typeof value, "string");
    assert(value.trim() && value.length <= maxLength, value);
    assert(!/undefined|null|NaN|Infinity|@\d|\$\{|�/.test(value), value);
  }
}

// These reference values are derived independently from the visible questions, not the key index.
const rhymes = {cat:"hat",dog:"log",sun:"bun",fish:"dish",pin:"win",bug:"rug",
  lake:"make",ball:"tall",soon:"moon",rock:"sock",pet:"jet",ring:"sing"};
const contractions = {
  "we are":"we’re","I am":"I’m","he is":"he’s","they are":"they’re","she is":"she’s","you are":"you’re",
  "did not":"didn’t","do not":"don’t","is not":"isn’t","has not":"hasn’t","should not":"shouldn’t","could not":"couldn’t"
};
const meanings = {receded:"moved back",brief:"short",exhausted:"very tired",dense:"thick",visible:"in sight",narrow:"not wide",
  silent:"quiet",illuminated:"lit up",postponed:"delayed",scalding:"very hot",stationary:"still",enormous:"very large"};
const verbs = {
  "A seal":"rests","Two seals":"rest","The bus":"stops","The buses":"stop","A heron":"hunts","Herons":"hunt",
  "My cousin":"rides","My cousins":"ride","The ferry":"leaves","The ferries":"leave","A gull":"flies","The gulls":"fly",
  "My neighbour":"grows","Our neighbours":"grow","Jiyu":"walks","Jiyu and Sam":"walk",
  "The drummer":"plays","The drummers":"play","One otter":"floats","Three otters":"float",
  "Our coach":"watches","Our coaches":"watch","A train":"passes","Two trains":"pass"
};
function expected(id,p) {
  const [a,b,c,d] = (p.match(/−?\d+/g) || []).map(v=>Number(v.replace("−","-")));
  switch (id) {
    case "g0-count": return p.match(/●/g).length;
    case "g0-patterns": {
      const seq = p.match(/[●▲■]/g);
      assert.equal(seq.slice(0,seq.length/2).join(),seq.slice(seq.length/2).join());
      return seq[0];
    }
    case "g1-add": case "g1-subtract": case "g2-sums": case "g3-sums": {
      const n = p.includes("+") ? a+b : a-b;
      const limit = [10,20,100,1000][Number(id[1])];
      assert(n>=0 && n<=limit && a<=limit && b<=limit);
      return n;
    }
    case "g2-sequences": assert.equal(b-a,c-b); assert.equal(c-b,d-c); return d+(b-a);
    case "g3-groups": case "g4-products": case "g5-products": return a*b;
    case "g4-divide": return a/b;
    case "g5-fractions": return p.endsWith("/?") ? b*c/a : a*c/b;
    case "g5-area": return p.includes("Perimeter") ? (2*a+2*b)+" cm" : (a*b)+" cm²";
    case "g6-mixed": return c ? (a*c+b)+"/"+c : Math.floor(a/b)+" "+(a%b)+"/"+b;
    case "g6-percent": return p.includes("off") ? "$"+(b*(100-a)/100) : a*b/100;
    case "g6-solve": return p.includes("+") ? b-a : b/a;
    case "g7-integers": return String(a+b).replace("-","−");
    case "g7-equations": return (c-b)/a;
    case "g0-letters": return p.at(-2).toLowerCase();
    case "g1-rhymes": return rhymes[p.slice(0,-1).split(" ").at(-1)];
    case "g2-endmarks": return /: (Is|Can|Where|Do|Who|Are) /.test(p) ? "?" : ".";
    case "g3-contractions": return contractions[p.split(": ")[1]];
    case "g4-verbs": return verbs[p.split(": ")[1].split(" ___")[0]];
    case "g5-imagery": return p.includes(" like ") ? "Simile" : / (was|were) /.test(p) ? "Metaphor" : "Literal";
    case "g6-context": return meanings[p.match(/“(.+?)”/)[1]];
    case "g7-transitions": return p.includes("contrast:") ? "However" : p.includes("result:") ? "Therefore" : "For example";
    default: return require("./check-reader.cjs")(id,p);
  }
}
const {original,dedicated}=require("./check-baseline.cjs");
for(const id of [...original,"g6-mixed"]) assert(topics.some(t=>t.id===id));
assert.equal(new Set(topics.map(t => t.id)).size,topics.length);
assert.equal(new Set(topics.map(t => t.source)).size,16);
for(let grade=0; grade<=7; ++grade){
  assert(topics.filter(t=>t.grade===grade && t.subject==="math").length>=2);
  assert(topics.some(t=>t.grade===grade && t.subject==="ela"));
}
let checked = 0;
const sets = [...Array.from({length:100},(_,i)=>i+1),9999];
for(const t of topics) {
  localized(t.example,40);
  localized(t.title,34);
  assert.equal(t.source,`https://curriculum.gov.bc.ca/curriculum/${t.subject==="math" ? "mathematics":"english-language-arts"}/${t.grade||"k"}/core`);
  assert.equal(JSON.stringify(generate(t.id)),JSON.stringify(t.questions));
  const first = t.questions.map(q=>q.prompt.en);
  const second = generate(t.id,2).map(q=>q.prompt.en);
  assert(second.some(p => !first.includes(p)),t.id);
  if(t.subject==="ela") assert(!first.some(p=>second.includes(p)),t.id);
  const englishGloss = new Set();
  for(const seed of sets) {
    const qs = generate(t.id,seed);
    assert.equal(qs.length,6);
    assert.equal(JSON.stringify(qs), JSON.stringify(generate(t.id,seed)));
    for(const lang of langs) assert.equal(new Set(qs.map(q=>q.prompt[lang])).size,6,t.id);
    for(const q of qs) {
      localized(q.prompt);
      localized(q.explanation);
      assert.equal(q.choices.length,3);
      assert(Number.isInteger(q.answer) && q.answer>=0 && q.answer<=2);
      for(const ch of q.choices) localized(ch,40);
      const ownMath=t.subject==="math" && dedicated(t.id);
      const oracle = ownMath ? undefined : expected(t.id,q.prompt.en);
      if(!ownMath) {
        assert(oracle!==undefined && String(oracle)!=="NaN",q.prompt.en);
        assert.equal(q.choices[q.answer].en,String(oracle),q.prompt.en);
      }
      for(const lang of langs) {
        const opts = q.choices.map(ch=>ch[lang]);
        assert.equal(new Set(opts).size,3,q.prompt[lang]);
        if(!ownMath && t.id!=="g5-imagery") assert.equal(opts[q.answer],String(oracle));
        if(!ownMath && t.subject==="math") {
          const digits = str => (str.match(/\d+/g)||[]).sort().join(",");
          assert.equal(digits(q.prompt[lang]),digits(q.prompt.en),q.prompt[lang]);
        }
      }
      if(t.subject==="ela") englishGloss.add(q.prompt.en);
      ++checked;
    }
  }
  if(t.subject==="ela") assert(englishGloss.size>=12,t.id);
}
for(const value of [0,-1,1.5,NaN,Infinity,"1",null]) assert.throws(()=>generate(topics[0].id,value));
assert.throws(()=>generate("not-an-id",1));
console.log(`Content passed: ${topics.length} topics × ${sets.length} sets × 6 = ${checked} keys, each checked in ${langs.length} locales.`);

