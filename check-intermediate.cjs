// Independently solve the intermediate practice from the same givens supplied
// to the text and model layers. No DOM, network or stored answers needed.
const assert=require('node:assert/strict');
global.window={};
for (const f of ['content','visual-math']) require('./'+f+'.js');
const {JIYU_CONTENT:topics,JIYU_VARIANTS:v,JIYU_VISUAL_MATH:visual}=window;
const list=topics.filter(t=>t.subject==='math' && t.questions[0]?.scene?.kind==='lesson');
assert.equal(list.length,61);
const decimal=(x,d)=>(x/10**d).toFixed(d);
const cash=cents=>'$'+decimal(cents,2);
const pair=n=>String(n).padStart(2,'0');
const gcd=(x,y)=>y?gcd(y,x%y):x;
const locales=['en','ko','ja','zh'];
function solve(id,[a,b,c,d,e]) {
  const grade=Number(id[1]);
  switch(id.split('-')[1]) {
    case 'numbers': return decimal(Math.floor(a/10**b)%10*10**b,c);
    case 'decimals': return decimal(a,b);
    case 'compare': return (d?Math.max:Math.min)(a,b)+'/'+c;
    case 'benchmarks': return 4*a<b?'0':4*a>3*b?'1':'1/2';
    case 'sums': return decimal(c?a+b:a-b,d);
    case 'decimalops': return grade<6 ? decimal(c?a+b:a-b,d) : decimal((e?a*b:a/b)+c,d);
    case 'facts': return c?a+b:b;
    case 'tables': case 'relations': return c?a*b:b;
    case 'remainders': return c?Math.trunc(a/b):a%b;
    case 'solve': return {'+':c-b,'−':c+b,'×':c/b,'÷':d/c}[a];
    case 'patterns': return a+b*(c-1);
    case 'order': return d?a+b*c:(a+b)*c;
    case 'signed': return [a-b,a*b,a/b][c]+d;
    case 'factors': return c?gcd(a,b):a*b/gcd(a,b);
    case 'ratios': return c==='?'?a*d/b:b*c/a;
    case 'convert': return a*100/b+'%';
    case 'time': return grade===4?pair(a+(c?12:0))+':'+pair(b):b-a;
    case 'coins': return cash(a-b);
    case 'budget': return grade===6?Math.ceil((a-b)/c):cash(a*(100+(c?b:-b))/100);
    case 'polygons': return c?a+b:Math.abs(a-b);
    case 'perimeter': return (a-c)+(b-d)+a+b+c+d;
    case 'symmetry': return b?a*2:a/2;
    case 'solids': return a+b;
    case 'area': return [a*c/2,a*c,(a+b)*c/2][d];
    case 'angles': return a<90?['Acute','예각','鋭角','锐角']:a>90?['Obtuse','둔각','鈍角','钝角']:['Right','직각','直角','直角'];
    case 'triangles': assert(a+b>c && b+c>a && a+c>b); return [0,3,2,0][new Set([a,b,c]).size];
    case 'circles': return (b?2*a:a*a)+'π';
    case 'volume': return d?a*a*c+'π':a*b*c;
    case 'moves': return a+b-c;
    case 'coordinates': return c?a:b;
    case 'graphs': return grade<7?(d?a+b:Math.abs(a-b))*c:a*b/100;
    case 'chance': return grade===4?a+b:c?(a+b)/2:a+'/'+(a+b);
    default: throw Error('Missing independent key for '+id);
  }
}
let n=0,rendered=0;
for(const {id,workedExample} of list) for(const level of ['guided','standard','challenge']) {
  for(const seed of [...Array.from({length:100},(_,i)=>i+1),9999]) {
    const tag=[id,level,seed].join(' ');
    const items=visual.generate(id,level,seed);
    const checks=v.generate(id,'check',level,seed);
    assert.equal(items.length,6,tag);
    assert.equal(checks.length,6,tag);
    assert(workedExample?.model && workedExample.model.length<=58,tag);
    for(const lang of locales) {
      assert(workedExample.goal[lang]?.trim(),tag);
      const prompts=items.map(q=>q.prompt[lang]+' '+q.visual.alt[lang]);
      assert.equal(new Set(prompts).size,6,tag+' '+lang);
    }
    for(const [i,q] of items.entries()) {
      const answer=solve(id,q.visual.data);
      if(id==='g5-remainders') {
        const [a,b,quotient]=q.visual.data;
        const given=q.visual.values;
        assert.equal(q.visual.view,'division');
        assert.equal(given.indexOf('?'),quotient?4:6);
        assert.deepEqual(given.map(x=>x==='?'?answer:x),[a,'=',b,'×',Math.floor(a/b),'+',a%b]);
        assert.equal(b*Number(quotient?answer:given[4])+Number(quotient?given[6]:answer),a);
      }
      for(const [j,lang] of locales.entries()) {
        const expected=Array.isArray(answer)?answer[j]:String(answer).replace('-','−');
        const vals=q.choices.map(x=>x[lang]);
        assert.equal(vals[q.answer],expected,tag+' '+lang);
        assert.equal(new Set(vals).size,3,tag+' '+lang);
        const yes=checks[i].prompt[lang].endsWith(({en:': ',ko:': ',ja:'：',zh:'：'})[lang]+expected);
        assert.equal(checks[i].answer,yes?0:1,tag+' '+lang);
        assert(!/NaN|Infinity|undefined|null|@\d/.test(q.explanation[lang]),tag+' '+lang);
        if(seed<=5 || seed===9999) for(const key of [false,true]) {
          const svg=visual.render(q,lang,key);
          assert(/^<svg .+role="img" aria-label="[^"]+"/.test(svg), tag);
          assert(!/NaN|Infinity|undefined|null|@\d|\[object Object\]/.test(svg),tag+' '+lang);
          if(id.endsWith('-patterns')) {
            const target=q.visual.data[2];
            assert(svg.includes('>#'+target+'</text>'),tag);
            assert.equal(svg.includes('>…</text>'),target>5,tag);
          }
          rendered++;
        }
      }
      n++;
    }
  }
}
console.log(list.length+' added intermediate units; '+n+' re-solved keys + check proposals across 4 languages; '+rendered+' student/answer visuals.');
