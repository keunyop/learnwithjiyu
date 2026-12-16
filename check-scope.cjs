// Compare curriculum links against the real catalog, not fixed availability numbers.
const assert=require('node:assert/strict');
global.window={};
for(const f of ['content','strings','curriculum-math','curriculum-ela']) require('./'+f+'.js');
const {JIYU_CONTENT:topics,JIYU_MATH_MAP:math,JIYU_ELA_MAP:ela}=window;
for (const [subject,groups] of Object.entries({math,ela})) {
  assert.equal(groups.length,8);
  for (const [grade,rows] of groups.entries()) {
    const lessons=topics.filter(t=>t.grade===grade && t.subject===subject);
    const covered=new Set();
    assert(rows.some(r=>r.mode==='competency'));
    const goals=rows.filter(r=>r.mode!=='competency');
    if(subject==='math') assert.equal(goals.length,[11,11,12,14,18,19,19,13][grade]);
    for (const row of rows) {
      assert(['practice','next','class','competency'].includes(row.mode));
      assert.equal(row.ids.length>0,row.mode==='practice');
      for(const lang of ['en','ko','ja','zh']) assert(row.title[lang]?.trim());
      for(const id of row.ids) {
        assert(lessons.some(t=>t.id===id),'Unplayable entry: '+id);
        covered.add(id);
      }
    }
    for(const t of lessons) assert(covered.has(t.id),'Missing mapping: '+t.id);
    console.log('G'+grade,subject,lessons.length+' lessons / '+goals.length+' content rows; '+goals.filter(r=>r.mode==='practice').length+' with linked practice');
  }
}
