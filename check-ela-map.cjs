// Run: node check-ela-map.cjs [--detail]
// Editorial reconciliation against the BC English Language Arts Content lists.
// The numbers below are one-based positions WITHIN each grade's official Content
// list, in page order. They exclude elaborations, examples and competencies.
// Links are to short Jiyu supports, not official unit titles or mastery claims.
// Revisit this hand-reviewed crosswalk when BC revises its Content headings.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const scope = {window:{}};
for (const file of ['content','visual-ela','visual','curriculum-ela'])
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, file+'.js'),'utf8'),scope);
const {JIYU_ELA_MAP:map,JIYU_CONTENT,JIYU_WORKSHEETS:worksheets} = scope.window;
const totals = {units:0,practice:0,class:0,competency:0,content:0,liveOnly:0};
const detail = process.argv.includes('--detail');
const tags = ['en','ko','ja','zh'];
assert.equal(map.length,8);
for (const [g,rows] of map.entries()) {
  const source = 'https://curriculum.gov.bc.ca/curriculum/english-language-arts/'+(g||'k')+'/core';
  const units = JIYU_CONTENT.filter(t=>t.grade===g && t.subject==='ela');
  const matched = new Set(), seen = new Set(), linked = new Set(), listed = new Set();
  const n = [11,13,13,13,13,13,15,15][g];
  if(detail) console.log(source);

  // # matches a section with its own question pair; ? matches actual learner
  // prompts; + is a separate draw/write extension with a sample on the key.
  // Match the target, not just a shared text, title or worked example.
  function verify(label, positions, tasks) {
    const candidates = rows.filter(r=>r.title.en.startsWith(label));
    assert.equal(candidates.length,1,'G'+g+': '+label);
    const row=candidates[0];
    assert(!matched.has(row)); matched.add(row);
    assert.equal(row.mode,tasks?'practice':'class');
    for(const pos of [].concat(positions)) {
      assert(pos>=1 && pos<=n);
      seen.add(pos);
      if(tasks)linked.add(pos);
    }
    for(const lang of tags)assert(row.title[lang].trim());
    const criteria=tasks||{};
    const identifiers=Object.keys(criteria).map(k=>'g'+g+'-'+k).sort();
    assert.deepEqual(Array.from(row.ids).sort(),identifiers);
    if(detail) console.log('  '+positions+' '+row.title.en+' :: '+(tasks?JSON.stringify(tasks):'guided/live'));
    for(const [slug,markers] of Object.entries(criteria)) {
      const id='g'+g+'-'+slug;
      const topic=units.find(t=>t.id===id);
      assert.equal(topic?.source,source);
      listed.add(id);
      for(const level of ['guided','standard','challenge']) for(const set of [1,2]) {
        const qs=worksheets.generate(id,'visual',level,set);
        for(const marker of markers.split('|')) {
          const cue=marker.slice(1);
          const matches=qs.filter(q=>marker.startsWith('#')?q.section.en===cue:
            marker.startsWith('?')?cue.split('/').some(s=>q.prompt.en.includes(s)):q.followUp?.prompt.en.includes(cue));
          const hand=marker.startsWith('+');
          assert(matches.length>=(hand?1:2),[id,marker,level,set].join(' '));
          for(const q of matches) {
            if(hand) {
              assert(['draw','lines'].includes(q.followUp.style));
              for(const lang of tags)assert(q.followUp.prompt[lang].trim() && q.followUp.sample[lang].trim());
            } else assert(q.visual && q.choices[q.answer]?.en.trim());
          }
        }
      }
    }
  }
  if(g===0) {
    verify('First, next',1,{story:'#Beginning|#Middle|#End'});
    verify('Rhymes and',2,{sounds:'#Rhyming words'});
    verify('Recognize words',3,{story:'#Middle',print:'#Start here'});
    verify('Draw and write',6,{print:'+Write the word sun'});
    verify('Letters, words',7,{letters:'#Look at the first letter',print:'#Start here|#Word spaces|#End marks'});
    verify('Uppercase and',8,{letters:'#Match lowercase letters|#Match capitals'});
    verify('First sounds',9,{sounds:'#First sound|#Rhyming words|#Beat count'});
    verify('Connect speaking',11);
  }
  if(g===1) {
    verify('Who, where',1,{story:'#Characters|#Setting|#What happens?'});
    verify('Rhymes and',2,{rhymes:'#Finish a rhyme'});
    verify('Words for parts',3,{books:'#Book covers|#Parts of a text|#Book or web?'});
    verify('Letters, words',[8,9],{print:'#Make sense|#Capitals|#Tell or ask|+Check spaces'});
    verify('Listen for matching',10,{rhymes:'#Listen to the ending'});
    verify('Simple sentences',[12,13],{print:'#Make sense|#Capitals|#Tell or ask'});
  }
  if(g===2) {
    verify('Characters, setting',1,{story:'#Speaker|#Setting|#Middle'});
    verify('Rhymes and',2,{wordplay:'#Rhyming words|#Repeated first sounds|#Sensory details'});
    verify('Find information',3,{books:'#Page numbers|#Heading clues'});
    verify('Words for parts',4,{books:'#Parts of a text'});
    verify('Sentence punctuation',13,{endmarks:'?Asking or telling?/Add the end mark.',build:'#Fix the sentence'});
  }
  if(g===3) {
    verify('A character',1,{story:'#Setting|#The problem|#Message'});
    verify('Punctuation and apostrophes',13,{contractions:'#Find the missing letter',build:'#Fix the sentence'});
  }
  if(g===2||g===3){
    verify('Word families',10,{build:'#Word families'});
    verify('Joining two',12,{build:'#Join ideas|+Join them with and'});
  }
  if(g>=3){
    verify('Text types',g===3?2:1,{books:'#Purpose'});
    verify('Read an index',g===3?3:2,{books:'#Read the index|#Choose a format'});
    verify('Descriptive and',4,g===5?{imagery:'?How is the scene described?'}:{craft:'#Simile or metaphor?|#Sensory details'});
    verify('Retell a plot',g===3?1:3);
  }
  if(g>=4){
    verify('Character traits',3,{story:'#Characters|#Message'});
    verify('Make inferences',6,g===6?{story:'#Reading between the lines',context:'?What does'}:{story:'#Characters'});
    verify('Focused paragraphs',11,{edit:'#Paragraph focus|+Give two details'});
    if(g===4)verify('Using evidence',5,{evidence:'#Choose evidence|#Exact words|#What you know',story:'+Quote a clue'});
    if(g===5)verify('Narrator and',5,{story:'#Point of view'});
    if(g===6)verify('Persuading',5,{persuade:'#Type of appeal|#Choose evidence|#Action words'});
    if(g===7)verify('Claims, supporting',5,{argument:'#Claims and data|#Choose evidence|#A different view'});
    if(g<=5)verify('Sentence parts',12,g===4?{edit:'#Subjects and time',verbs:'#Singular subjects|#More than one'}:{edit:'#Subjects and time'});
    else {
      verify('Language varieties',12,{edit:'#Tone and audience'});
      const syntax='#Pronouns and verbs|#Join ideas|#Sentence boundaries';
      verify('Sentence flow',13,g===6?{syntax}:{syntax,transitions:'#Game day'});
      verify('Choose and organize',15,{books:'#Choose a format|+Pick a format and two steps'});
      verify('Present to others',15);
    }
    verify('Punctuation, capitalization',g<=5?13:14,{edit:'#Proofreading'});
  }
  const read = g===0?3:g===1?4:g<=3?5:6;
  if(g>0&&g<4)verify('Read closely',read,g===1?{story:'#Setting',books:'#Book covers'}:g===2?
    {story:'#Speaker',books:'#Page numbers'}:{story:'#Setting',books:'#Read the index'});
  verify(g<4?'Predict, reread':'Preview, ask',read);
  verify('Listen, take turns',read+1);
  verify('Reflect on reading',read+2);
  verify('Plan for a reader',read+3);
  if(g>0)verify('Write and edit',read+3,g===1?{print:'#Capitals|+Write a sentence'}:
    g<=3?{build:'#Fix the sentence|+Write two sentences'}:{edit:'#Proofreading|+Give two details'});
  if(g<2)verify('Say, segment',g===0?9:10);
  else verify('Voice, pace',g<4?9:10);
  if(g<4)verify('Form letters',g===0?10:11);

  assert.equal(matched.size,rows.filter(r=>r.mode!=='competency').length);
  assert.equal(seen.size,n);
  assert.equal(listed.size,units.length);
  const handOnly=Array.from(seen).filter(i=>!linked.has(i)).sort((a,b)=>a-b);
  console.log('G'+g+' '+listed.size+' units; '+linked.size+'/'+n+' Content headings have some exercise support; guided only: '+handOnly);
  totals.content+=n; totals.liveOnly+=handOnly.length; totals.units+=listed.size;
  for(const row of rows){
    assert(['practice','class','competency'].includes(row.mode));
    if(row.mode!=='practice')assert.equal(row.ids.length,0);
    totals[row.mode]++;
  }
}
console.log('ELA scope:',totals);
