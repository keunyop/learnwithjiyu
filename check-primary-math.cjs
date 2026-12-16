// Re-solve the K–3 representations. No external data, packages or random seeds.
'use strict';
const assert = require('node:assert/strict');
global.window={};for(let f of ['content','visual-math','visual-ela','visual'])require('./'+f);
const {JIYU_CONTENT:units,JIYU_WORKSHEETS:V}=window;
const primary=units.filter(t=>t.subject==='math'&&t.grade<4&&t.questions[0].primary);
const tags=['en','ko','ja','zh'];
const sum=(s,v)=>s+v;
const pick=(a,b)=>a>b?'X':a<b?'Y':'Same';
function solve(v) {
  const {a,b,action,row}=v;
  switch(v.type) {
    case 'graph':
      if(action==='value')return [a,b][v.k];
      if(action==='more')return pick(a,b);
      if(action==='fewer')return pick(b,a);
      if(action==='gap')return Math.abs(a-b);
      return a+b;
    case 'bag': {
      const m=row.filter(x=>x===v.target).length, rest=row.length-m;
      if(action==='sure') return !m?'Never':!rest?'Always':'Sometimes';
      if(m===rest)return 'Same';
      return (m>rest)===(action==='likely')?v.target:v.other;
    }
    case 'coin':return (action==='worth'?['5¢','10¢','25¢','$1','$2']:['nickel','dime','quarter','loonie','toonie'])[v.j];
    case 'cash': {
      const total=v.parts.reduce(sum);
      assert(total<=100&&v.out<total);
      return v.dollars?'$'+(total-v.out):(total-v.out)+'¢';
    }
    case 'compare':return v.low?pick(b,a):pick(a,b);
    case 'ruler':return (v.n*v.step+' '+v.unit).trim();
    case 'pair':return (v.less?Math.abs(a-b):a+b)+' '+v.unit;
    case 'solid':{
      const faces={1:3,2:4,3:4,5:2,6:6,7:1,8:6,9:5,10:5};
      const vertices={6:8,8:8,9:6,10:5};
      const n=faces[v.j],k=vertices[v.j];
      // Euler's relation for convex polyhedra.
      return (v.feature===2?n+k-2:v.feature===1?k:n)*v.count;
    }
    case 'match': {
      const ok=(j,i)=>j===v.j && v.large[i]===v.big;
      assert.equal(row.filter(ok).length,1);
      assert.equal(row.filter(x=>x===v.j).length,2);
      assert.equal(v.large.filter(x=>x===v.big).length,2);
      return 'XYZ'[row.findIndex(ok)];
    }
    case 'sort': {
      const valid=[[0],[1],[2],[4],[5],[6,8]][v.r];
      assert.equal(row.filter(j=>valid.includes(j)).length,1);
      return 'XYZ'[row.findIndex(j=>valid.includes(j))];
    }
    case 'join':return v.n-a;
    case 'change': case 'facts':{
      const [x,y,z]=v.vals||v.seq,plus=v.type==='facts'?!v.minus:v.add;
      return x==='?'?plus?z-y:z+y:y==='?'?plus?z-x:x-z:plus?x+y:x-y;
    }
    case 'weigh':{
      const a=v.A.reduce(sum),b=v.B.reduce(sum);
      return v.symbolic?(a>b?'>':a<b?'<':'='):pick(a,b);
    }
    case 'place':{
      const n=v.parts.reduce(sum);
      return v.which===-1?n:Number(String(n)[v.which])*Math.pow(10,v.parts.length-v.which-1);
    }
    case 'benchmark':{
      const nearest=[25,50,100].sort((a,b)=>Math.abs(v.n-a)-Math.abs(v.n-b))[0];
      return v.gap?Math.abs(v.n-nearest):nearest;
    }
    case 'symbols':{
      const k=row.indexOf('?'), p=[2,3,4].find(period=>row.every((val,i)=>
        val==='?'||i+period>=row.length||row[i+period]==='?'||val===row[i+period]));
      return k>=p?row[k-p]:row[k+p];
    }
    case 'rule': case 'run':{
      const step=row[1]!=='?'&&row[0]!=='?'?row[1]-row[0]:row[3]-row[2];
      if(v.type==='rule')return (step<0?'Subtract ':'Add ')+Math.abs(step);
      return row[0]+row.indexOf('?')*step;
    }
    case 'shares':return v.n+'/'+v.total;
    case 'time':return v.reverse?v.a/[60,60,24,7,12][v.j]:v.a*[60,60,24,7,12][v.j];
    default:throw Error('Unrecognised model '+v.type);
  }
}
let checked=0,rendered=0;
function local(txt,max) {
  for(const l of tags)assert(typeof txt[l]==='string'&&txt[l].trim()&&txt[l].length<=max&&!/undefined|NaN|Infinity|@\d|�/.test(txt[l]),txt[l]);
}
for(const t of primary){
  local(t.example,40);local(t.title,34);local(t.workedExample.goal,60);local(t.workedExample.model,58);
  const first=[];
  for(const level of ['guided','standard','challenge']){
    let previous;
    for(const seed of [...Array.from({length:100},(_,i)=>i+1),9999]){
      const code=V.encode(t.id,'visual',level,seed);
      const questions=V.generate(t.id,'choose',level,seed);
      const pics=V.generate(t.id,'visual',level,seed);
      const checks=V.generate(t.id,'check',level,seed);
      assert.deepEqual(V.decode(code),{topicId:t.id,type:'visual',level,setNumber:seed});
      assert.equal(pics.length,6,code);
      if (/^g[01]-shapes$/.test(t.id)) assert.equal(new Set(questions.map(q=>q.choices[q.answer].en)).size,3,code);
      if(seed===1){previous=questions.map(q=>q.prompt.en);first.push(previous.join(';'));}
      if(seed===2)assert(questions.some(q=>!previous.includes(q.prompt.en)),code);
      for(const l of tags)assert.equal(new Set(questions.map(q=>q.prompt[l])).size,6,code+' '+l);
      for(const [i,q] of questions.entries()) {
        const p=pics[i],chk=checks[i],v=p.visual;
        assert.equal(p.choices[p.answer].en,String(solve(v)),code+' '+JSON.stringify(v));
        assert.deepEqual(p.choices,q.choices);
        assert.equal(p.answer,q.answer);
        local(p.prompt,160);local(q.prompt,160);local(q.explanation,160);
        for(const x of q.choices)local(x,40);
        for(const l of tags){
          const answers=q.choices.map(c=>c[l]);
          assert.equal(new Set(answers).size,3,code);
          const guess=chk.prompt[l].split('\n').at(-1).split(/[:：]/).slice(1).join(':').trim();
          assert.equal(guess===answers[q.answer],chk.answer===0,code);
          if(seed===1||seed===2||seed===9999){
            const svg=V.render(t.id,p,l);
            assert(svg.startsWith('<svg')&&svg.endsWith('</svg>')&&svg.includes('aria-label="'),code);
            assert(!/undefined|NaN|Infinity|@\d|<script|href=/.test(svg),code);
            rendered++;
          }
        }
        checked++;
      }
    }
  }
  assert.equal(new Set(first).size,3,t.id);
}
// Includes a formerly over-budget five-twenties challenge.
for (const q of V.generate('g3-coins','visual','challenge',358)) assert.equal(q.choices[q.answer].en,solve(q.visual));
assert.equal(primary.length,42);
console.log('K–3 Math:',primary.length,'topics;',checked,'questions solved + checked in all forms;',rendered,'SVG renders.');
