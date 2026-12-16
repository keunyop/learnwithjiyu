// Run with: node check-variants.cjs. No app state, network or personal data.
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const window = {};
require("node:vm").runInNewContext(readFileSync(join(__dirname,"content.js"),"utf8"), {window});
const {JIYU_VARIANTS:v, JIYU_CONTENT:units} = window;
const {original,dedicated}=require("./check-baseline.cjs");
const locales = ["en","ko","ja","zh"];
const seeds = [...Array.from({length:100}, (_,i)=>i+1),9999];
const j1 = createHash("sha256");
const num = x=>Number(x.replace("−","-"));
const digits = text=>text.match(/−?\d+/g)?.map(num) || [];
const clean = s=>s.replace(/^“([.,?])”$/, "$1");

// Independent checks: evaluate the printed expression, not the generator's key.
function solveMath(id, p, level) {
  const [a,b,c] = digits(p), hard = level === "challenge", easy = level === "guided";
  switch (id) {
    case "g0-count": {
      const dots = p.match(/●/g).length;
      assert(dots>0 && dots<=(easy ? 7 : 10));
      if (hard) assert.equal(p.match(/[●▲]/g).length,10);
      return dots;
    }
    case "g0-patterns": {
      const row = p.split(/\s+/);
      const size = hard ? 3 : easy ? 2 : (row.length-1)/2;
      row.forEach((s,i)=>{ if (s!=="?") assert.equal(s,row[i%size]); });
      return row[row.indexOf("?")%size];
    }
    case "g1-add": case "g1-subtract": case "g2-sums": case "g3-sums": {
      const add = p.includes("+"), n = add ? a+b : a-b;
      const limit = [0,20,100,1000][id[1]];
      assert(n>=0 && n<=limit && a<=limit && b<=limit);
      const regroup = add ? a%10+b%10>=10 : a%10<b%10;
      if (id[1]==="1" && easy) assert(Math.max(n,a)<=10);
      else if (hard || easy) assert.equal(regroup,hard);
      return n;
    }
    case "g2-sequences": {
      const terms = p.split(": ").pop().split(", ");
      const k = terms.indexOf("?");
      assert(hard ? k>0 && k<4 : k===4);
      const step = k===1 ? Number(terms[4])-Number(terms[3]) : Number(terms[1])-Number(terms[0]);
      terms.forEach((s,i)=>{if(s!=="?") assert.equal(Number(s),Number(terms[0])+step*i);});
      return Number(terms[0])+step*k;
    }
    case "g3-groups": return hard ? a/b : a*b;
    case "g4-products": case "g5-products":
      assert((id[1]==="4" ? b<=9 : true) && a*b<1000);
      return a*b;
    case "g4-divide": assert(a<1000 && b<10 && a%b===0); return a/b;
    case "g5-fractions": return p.endsWith("/?") ? b*c/a : a*c/b;
    case "g5-area":
      if (hard) return (p.includes("cm²") ? a/b : a/2-b)+" cm";
      return p.includes("Perimeter") ? 2*(a+b)+" cm" : a*b+" cm²";
    case "g6-mixed":
      assert((c||b) <= (easy?4:hard?12:8));
      return c ? (a*c+b)+"/"+c : Math.floor(a/b)+" "+(a%b)+"/"+b;
    case "g6-percent": return p.includes("off") ? "$"+(b*(100-a)/100) : a*b/100;
    case "g6-solve":
      if (hard) return p.includes("÷") ? a*b : a+b;
      return p.includes("+") ? b-a : b/a;
    case "g7-integers": return String(a+b).replace("-","−");
    case "g7-equations": return hard ? (a+c)/b : (c-b)/a;
    default: throw Error(id);
  }
}

const rhymes = {
  cat:"hat",dog:"log",sun:"bun",fish:"dish",pin:"win",bug:"rug",lake:"make",ball:"tall",
  soon:"moon",rock:"sock",pet:"jet",ring:"sing",blue:"shoe",sky:"pie",day:"play",boat:"goat",
  night:"kite",tree:"key",snow:"toe",see:"me",rain:"plane",cake:"break",chair:"bear",sea:"bee"
};
const verbs = {
  "A seal":"rests","Two seals":"rest","The bus":"stops","The buses":"stop","A heron":"hunts","Herons":"hunt",
  "My cousin":"rides","My cousins":"ride","The ferry":"leaves","The ferries":"leave","A gull":"flies","The gulls":"fly",
  "My neighbour":"grows","Our neighbours":"grow","Jiyu and Sam":"walk","Jiyu":"walks",
  "The drummer":"plays","The drummers":"play","One otter":"floats","Three otters":"float",
  "Our coach":"watches","Our coaches":"watch","A train":"passes","Two trains":"pass"
};
const meanings = {receded:"moved back",brief:"short",exhausted:"very tired",dense:"thick",visible:"in sight",narrow:"not wide",
  silent:"quiet",illuminated:"lit up",postponed:"delayed",scalding:"very hot",stationary:"still",enormous:"very large"};
function solveEnglish(id,p,level) {
  const hard = level==="challenge";
  switch (id) {
    case "g0-letters": return hard ? p.at(-2).toUpperCase() : p.at(-2).toLowerCase();
    case "g1-rhymes": return rhymes[p.slice(0,-1).split(" ").at(-1)];
    case "g2-endmarks": return /: (Is|Can|Where|Do|Who|Are|Has|Which|Did|When|Why) /.test(p) ? "?" : ".";
    case "g3-contractions": {
      const phrase = hard ? p.match(/“(.+?)”/)[1] : p.split(": ")[1];
      const word = phrase.replace(" not","n’t").replace(" are","’re").replace(" am","’m").replace(" is","’s");
      return hard && p.includes(": ___") ? word[0].toUpperCase()+word.slice(1) : word;
    }
    case "g4-verbs": {
      const phrase = p.split(": ")[1];
      return verbs[Object.keys(verbs).find(name=>phrase.startsWith(name+" "))];
    }
    case "g5-imagery":
      if (/ (shone|fell|floated|glided|sounded|stood) like | as .* as /.test(p)) return "Simile";
      return / (was a |were tiny |became a )/.test(p) ? "Metaphor" : "Literal";
    case "g6-context": return meanings[p.match(/“(.+?)”/)[1]];
    case "g7-transitions":
      if (/(rained hard|trail was steep|practised daily|looked heavy)/.test(p)) return "However";
      if (/(birds dive|reuse things|tools measure|many parks)/.test(p)) return "For example";
      return "Therefore";
    default: return require("./check-reader.cjs")(id,p);
  }
}

assert.deepEqual(Object.keys(v.types),["choose","check"]);
assert.deepEqual(Object.keys(v.levels),["guided","standard","challenge"]);
for(const option of [...Object.values(v.types),...Object.values(v.levels)])
  for(const lang of locales) assert(option[lang]?.trim());
const codes = new Set();
let count = 0;
for (const {id,subject} of units) {
  for (const level of Object.keys(v.levels)) {
    let first;
    for (const n of seeds) {
      const choose = v.generate(id,"choose",level,n);
      const check = v.generate(id,"check",level,n);
      if (level==="standard" && original.has(id)) j1.update(JSON.stringify(choose));
      if (n===1) first = choose.map(q=>q.prompt.en);
      if (n===2) {
        assert(choose.some(q=>!first.includes(q.prompt.en)),id+" "+level);
        if (subject==="ela") assert(choose.every(q=>!first.includes(q.prompt.en)));
      }
      for (const [type,items] of Object.entries({choose,check})) {
        const code = v.encode(id,type,level,n);
        assert(!codes.has(code)); codes.add(code);
        const saved = v.decode(" "+code.toLowerCase()+" ");
        assert.deepEqual({...saved},{topicId:id, type, level, setNumber:n});
        assert.deepEqual(v.generate(saved.topicId,saved.type,saved.level,saved.setNumber),items);
        assert.equal(items.length,6);
        for(const lang of locales) assert.equal(new Set(items.map(q=>q.prompt[lang])).size,6);
      }
      assert.equal(check.filter(q=>q.answer===0).length,3);
      for (let i=0;i<6;i++) {
        const q = choose[i], test = check[i];
        const ownMath = subject==="math" && dedicated(id);
        const expected = ownMath ? undefined : (subject==="math" ? solveMath : solveEnglish)(id,q.prompt.en,level);
        if (!ownMath) {
          assert.notEqual(expected,undefined,q.prompt.en);
          assert.equal(q.choices[q.answer].en,String(expected),q.prompt.en);
        }
        assert.equal(q.choices.length,subject==="ela" && level==="guided" ? 2 : 3);
        assert.equal(test.choices.length,2);
        for (const lang of locales) {
          for (const item of [q,test]) {
            const options = item.choices.map(c=>c[lang]);
            assert.equal(new Set(options).size,options.length);
            for(const value of [item.prompt[lang], item.explanation[lang], ...options]) {
              assert(value.trim() && value.length<=160,value);
              assert(!/undefined|null|NaN|Infinity|@\d|�/.test(value),value);
            }
          }
          const answer = q.choices[q.answer][lang];
          if (!ownMath && id!=="g5-imagery") assert.equal(answer,String(expected));
          const [prompt,proposal] = test.prompt[lang].split("\n");
          assert.equal(q.prompt[lang],prompt);
          const suggested = clean(proposal.split(/: |：/).at(-1));
          assert(q.choices.some(c=>c[lang]===suggested));
          assert.equal(test.answer,answer === suggested ? 0 : 1);
          assert(test.explanation[lang].includes(answer));
          assert(test.explanation[lang].endsWith(q.explanation[lang]));
        }
        count += 2;
      }
    }
  }
}
// Snapshot of all 25 original J1 topics × 101 sets, including option order and translations.
assert.equal(j1.digest("hex"),"be45f1f0b5143a386e56ce8947e178edbe6e2c297633eacf2388f2f2b7b99143");
for (const bad of ["",0,null,{},"FN1-F-01","J1-G3-AREA-01","J2-G0-COUNT-TC-0","J2-G0-COUNT-QS-01",
  "J2-G0-COUNT-TC-10000","J2-G0-COUNT-XX-10","J2-G0-COUNT-QG-001","J2-G8-ADD-QG-01","J2-G1-ADD-TC-01?x"]) {
  assert.equal(v.decode(bad),null);
}
for (const args of [["g0-count","constructor","standard"],["g1-add","choose","__proto__"],["bad","choose","standard"],
  ...[0,-1,1.5,10000,NaN,"1",null].map(n=>["g0-count","choose","guided",n])]) {
  assert.throws(()=>v.encode(...args));
  assert.throws(()=>v.generate(...args));
}
console.log("Variants passed:",codes.size,"sets,",count,"keys in",locales.length,"locales; J1 unchanged.");
