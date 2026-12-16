// Run with node check-visual-math.cjs. Re-solve every displayed model independently.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const window = {};
for (const f of ['content.js','visual-math.js'])
  require('node:vm').runInNewContext(readFileSync(join(__dirname,f),'utf8'), {window});
const engine=window.JIYU_VISUAL_MATH;
const locales=['en','ko','ja','zh'];
const sign=x=>String(x).replace('-','−');
const total=(a,b)=>a+b;
const grades=[10,20,100,1000];
function fraction(q,i) {
  const v=q.visual;
  if(i===2 || i===3) {
    const [a,b,c,d]=v.terms;
    assert.equal(c===null,i===2);
    assert.equal(d===null,i===3);
    const n=i===2?a*d/b:b*c/a;
    assert(Number.isInteger(n) && n>0);
    assert.deepEqual([...q.visualSolution.terms],[a,b,c??n,d??n]);
    return n;
  }
  if(i===4) {
    const [a,b]=q.prompt.en.match(/\d+/g).map(Number);
    assert.equal(v.filled,0);
    const n=v.cols*v.rows*a/b;
    assert.equal(q.visualSolution.filled*v.rows,n);
    return n;
  }
  const [a,b]=v.top, [c,d]=v.bottom;
  assert(a>0 && a<b && c>=0 && c<=d && d<=24);
  if(i===0) {
    assert.equal(c,0);
    assert.equal(q.visualSolution.bottom[0]*b,a*d);
    return a*d/b;
  }
  if(i===1) {
    assert.equal(a*d,c*b);
    for (const [j,opt] of q.choices.entries()) {
      const [x,y,z,w]=opt.en.match(/\d+/g).map(Number);
      assert.equal(x*b===a*y && z*d===c*w,j===q.answer);
    }
    return `${a}/${b}, ${c}/${d}`;
  }
  return a*d===c*b?'Same':a*d>c*b?'Top':'Bottom';
}
function solve(q,id,i) {
  const v=q.visual;
  if(id==='g5-fractions') return fraction(q,i);
  const {row,a,b,plus,n,size,whole,values}=v;
  const grade=Number(id[1]);
  switch(v.kind) {
    case 'count':
      assert(row.length<=10 && row.length>0);
      return row.filter(x=>x==='●').length;
    case 'pattern': {
      const j=row.indexOf('?');
      const p=[2,3].find(period=>row.every((c,k)=>c==='?' || row[k%period]===c));
      assert(p);
      const correct=row[j%p];
      assert.equal(q.visualSolution.row[j],correct);
      return correct;
    }
    case 'frames': case 'columns':
      assert(a>0 && b>0 && a<=grades[grade]);
      return plus?a+b:a-b;
    case 'jump': {
      const result=v.steps.reduce(total,v.start);
      assert(v.steps.length && v.steps.every(n=>n && Math.sign(n)===Math.sign(v.steps[0])));
      return sign(result);
    }
    case 'sequence': {
      const j=row.indexOf('?');
      const diff=(j===4 ? Number(row[3])-Number(row[0]):Number(row[4])-Number(row[0])) / (j===4 ? 3 : 4);
      assert(Number.isInteger(diff) && diff>0);
      row.forEach((x,k)=>{ if(k!==j) assert.equal(Number(x),Number(row[0])+diff*k);});
      return Number(row[0])+diff*j;
    }
    case 'shells': case 'groups':
      assert(Number.isInteger(n) && n>=2 && n<=9);
      if(size===null) assert.equal(whole%n,0);
      return size===null ? whole/n : n*size;
    case 'partition':
      assert(a*b<1000 && a%10>0 && b<=(grade===4?9:12));
      return (a-a%10)*b+(a%10)*b;
    case 'table': {
      const [x,y,z]=values;
      if (id.endsWith('-sums')) return y==='?'?z-x:x+y;
      if (id.endsWith('-products')) return x*y;
      if (id==='g4-divide') return x/y;
      if (id==='g7-integers') return sign([x,y].map(s=>parseInt(s.replace('−','-'),10)).reduce(total));
      assert.equal(id,'g6-percent');
      const rate=parseInt(y,10);
      return typeof x==='string' ? '$'+Number(x.slice(1))*(100-rate)/100 : x*rate/100;
    }
    case 'garden': {
      if(v.w===null) {
        const given=Number(q.prompt.en.match(/\d+/)[0]);
        const length=v.edge?given/2-v.h:given/v.h;
        assert.equal(v.span,length);
        return length+' cm';
      }
      return v.edge ? 2*(v.w+v.h)+' cm' : v.w*v.h+' cm²';
    }
    case 'whole-bars': case 'unit-line': case 'mixed-equation': {
      const d = v.d;
      assert(d>=2 && d<=12 && Number.isInteger(d));
      let n;
      if(v.kind==='whole-bars') {
        n=i===0 ? v.filled : Number(q.prompt.en.match(/(\d+)\//)[1]);
        assert.equal(v.total,Math.ceil(n/d));
        assert(i===0 || (i===2 && v.filled===0 && q.visualSolution.filled===n && q.onlinePrompt));
      } else if(v.kind==='unit-line') {
        const [w,r]=i===1?[v.start,v.mark]:q.prompt.en.match(/\d+/g).map(Number);
        assert.equal(w,v.start);
        assert(i===1 || (i===3 && v.mark===null && q.visualSolution.mark===r && q.onlinePrompt));
        n=w*d+r;
      } else {
        n=i===4?v.other:v.whole*d+v.numerator;
        assert.equal(q.visualSolution.other,n);
        assert.equal(q.visualSolution.whole,Math.floor(n/d));
        assert.equal(q.visualSolution.numerator,n%d);
        assert(i===4?v.whole===null && v.numerator===null:v.other===null);
      }
      assert(n>d && n%d!==0 && n*3!==7*d);
      const expected = i%2===0 ? Math.floor(n/d)+' '+(n%d)+'/'+d : n+'/'+d;
      for (const choice of q.choices) {
        const [a,b,c]=choice.en.match(/\d+/g).map(Number);
        const value = c ? (a*c+b)/c : a/b;
        assert.equal(value===n/d,choice.en===expected);
      }
      return expected;
    }
    case 'percent':
      assert(v.percent%5===0 && v.percent>0 && v.percent<100);
      return v.off ? '$'+v.total*(100-v.percent)/100 : v.total*v.percent/100;
    case 'balance': {
      const lhs=v.left.includes('x')?v.left:v.right;
      const target=Number(lhs===v.left?v.right:v.left);
      const [,factor,op,k]=lhs.match(/^(\d*)x(?: ([+−÷]) (\d+))?$/);
      const n=op==='+'?target-Number(k):op==='−'?target+Number(k):op==='÷'?target*Number(k):target;
      return n/Number(factor||1);
    }
    case 'machine':
      return v.steps.reduceRight((num,s)=>{
        const k=Number(s.slice(2));
        return s[0]==='+'?num-k:s[0]==='−'?num+k:s[0]==='×'?num/k:num*k;
      },v.target);
    default: throw Error(v.kind);
  }
}
let questions=0,graphics=0;
const kinds=new Set(), comparison=new Set();
for(const {id,grade,subject} of window.JIYU_CONTENT) {
  if(subject!=='math' || require('./check-baseline.cjs').dedicated(id)) continue;
  for (const level of ['guided','standard','challenge']) {
    const signatures=new Set();
    for(const set of [...Array.from({length:100},(_,i)=>i+1),9999]) {
      const items=engine.generate(id,level,set);
      assert.equal(items.length,6);
      assert.deepEqual(items,engine.generate(id,level,set));
      const identity=items.map(q=>q.prompt.en+JSON.stringify(q.visual));
      signatures.add(JSON.stringify(identity));
      assert.equal(new Set(identity).size,6,id+' '+level+' '+set);
      items.forEach((q,i)=>{
        kinds.add(q.visual.kind);questions++;
        const correct=String(solve(q,id,i));
        assert.equal(q.choices[q.answer].en.replaceAll("  "," "),correct,JSON.stringify(q.visual));
        if(grade<=3 && id!=='g0-patterns') assert(Number(correct)>=0 && Number(correct)<=grades[grade]);
        if(id==='g5-fractions' && i===5) comparison.add(correct);
        for (const lang of locales) {
          assert.equal(new Set(q.choices.map(c=>c[lang])).size,3);
          for (const text of [q.prompt,q.section,...q.choices,q.explanation,q.followUp?.prompt,q.followUp?.sample].filter(Boolean))
            assert(text[lang]?.trim() && !/NaN|undefined|null|@\d|�/.test(text[lang]),text[lang]);
          if(set<=5 || set===9999) {
            for(const solved of [false,true]) {
              const svg=engine.render(q,lang,solved);
              assert(/^<svg .*role="img" aria-label="[^"]+".*<\/svg>$/.test(svg));
              assert(!/NaN|Infinity|undefined|null|@\d|<script|<image|<foreignObject| href=|on\w+=| id=/.test(svg));
              if (!solved && q.visualSolution) assert.notEqual(svg,engine.render(q,lang,true));
              graphics++;
            }
          }
        }
      });
    }
    assert(signatures.size>90,id+' '+level+' '+signatures.size);
  }
}
assert.equal(comparison.size,3);
for(const id of ['g1-rhymes','bad','constructor']) assert.throws(()=>engine.generate(id,'standard',1));
for(const set of [-1,0,1.5,10000,'1']) assert.throws(()=>engine.generate('g5-fractions','standard',set));
console.log('Verified '+questions+' mathematics keys, '+kinds.size+' visual model types, '+graphics+' SVGs (four languages).');
