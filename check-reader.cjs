// Independent editorial answer sheets. Keys follow the reading selection,
// never the shuffled position; compare with the actual question printed.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const scope={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'content.js'),'utf8'),scope);
const sheets={
  "g3-story":"harbour|harbour|library|library|rink|rink|garden|garden|flat tire|air leak|still air|no wind|no glasses|blurry view|no bridge|no crossing|keep trying|persistence|share|generosity|teamwork|teamwork|honesty|honesty",
  "g0-sounds":"cup|cat|dig|ship|bat|fan|sock|toy|mat|sky|shell|key|rock|note|spoon|cake|1|3|2|3|1|2|2|2",
  "g0-story":"dig|dig|wake|wake|mix|mix|draw|draw|read|read|walk|walk|cry|cry|pick|pick|jump|land|stir|sip|ride|leave|fold|mail",
  "g0-print":"We|I|You|Kai|They|Mia|She|We|2|4|3|3|2|4|3|3|?|?|.|.|?|?|.|.",
  "g1-print":"fly|fly|dog|dog|have|have|fish|fish|I|I|Leo|Ali|This|When|We|What|?|?|.|.|?|?|.|.",
  "g1-story":"Ava|Rio|Ian|Bea|Kim|Ari|Sol|Ada|beach|beach|woods|woods|train|train|market|market|ball|ball|apple|apple|kite|kite|boat|boat",
  "g2-story":"Ava|Rio|Ian|Bea|Kim|Ari|Sol|Ada|shore|shore|library|library|cave|tunnel|lake|lake|fell|fell|cut|cut|planted|planted|read|read",
  "g1-books":"Pia|Bea|Tom|Joe|Uma|Leo|Ken|Ava|title|title|author|author|illustrator|illustrator|page|page|chapter|chapter|search box|search box|website|website|heading|heading",
  "g2-books":"diagram|diagram|contents|contents|caption|caption|web page|web page|5|7|6|8|7|9|8|10|Bears|Bear cubs|Rain|Rainy days|Plant care|Plant care|School trip|Our walk",
  "g2-build":"hat|mat|tin|fin|top|pop|bun|fun|so|so|or|or|so|so|or|or|My cat naps.|We sing.|Can I go?|Do I fit?|We saw Sam.|Liz came in.|Where is Bob?|Who saw Jo?",
  "g3-build":"sight|night|teach|peach|rain|chain|boat|coat|but|but|so|so|but|but|so|so|I will help.|We cannot go.|Did Ray ask?|Will I miss it?|I need a coat.|We won again.|When is art?|Can Pat stay?",
  "g3-books":"fantasy|fantasy|instructions|instructions|field notes|field notes|invitation|invitation|Rain|Snow|Seals|Birds|Swims|Runs|Trees|Vines|map|map|timeline|timeline|bar graph|bar graph|diagram|diagram",
  "g4-books":"fantasy|fantasy|instructions|instructions|field notes|field notes|invitation|invitation|Maps|Trails|Leaves|Seeds|Ants|Spiders|Fins|Tails|timeline|timeline|bar graph|bar graph|diagram|diagram|audio clip|audio clip",
  "g5-books":"fantasy|fantasy|instructions|instructions|field notes|field notes|invitation|invitation|Light|Sound|Compost|Roots|Tides|Wind|Geese|Loons|bar graph|bar graph|diagram|diagram|audio clip|audio clip|table|table",
  "g6-books":"fantasy|fantasy|instructions|instructions|field notes|field notes|invitation|invitation|Ice|Rain|Wind|Hydro|Rivers|Lakes|Milk|Eggs|diagram|diagram|audio clip|audio clip|table|table|map|map",
  "g7-books":"fantasy|fantasy|instructions|instructions|field notes|field notes|invitation|invitation|Transit|Housing|Survey|Sources|Essays|Plays|Styles|Words|audio clip|audio clip|table|table|map|map|line graph|line graph",
  "g3-craft":"bees buzz|socks slide|cats climb|mice march|red roses|cool caves|fins flash|bright boats|simile|metaphor|simile|metaphor|simile|metaphor|metaphor|simile|smell|smell|sound|sound|touch|touch|sight|sight",
  "g4-story":"persistent|persistent|generous|generous|careful|careful|honest|honest|storm|storm|no water|no water|broken skate|broken skate|no light|no light|sharing|sharing|trust|trust|teamwork|teamwork|practice|practice",
  "g4-craft":"cats climb|mice march|red roses|cool caves|fins flash|bright boats|puddles pop|frogs flutter|simile|metaphor|simile|metaphor|metaphor|simile|metaphor|simile|sound|sound|touch|touch|sight|sight|sound|sound",
  "g5-story":"generous|generous|careful|careful|honest|honest|patient|patient|first person|first person|third person|third person|first person|first person|third person|third person|trust|trust|teamwork|teamwork|practice|practice|inclusion|inclusion",
  "g6-craft":"red roses|cool caves|fins flash|bright boats|puddles pop|frogs flutter|lazy lizards|tall trees|simile|metaphor|metaphor|simile|metaphor|simile|metaphor|simile|touch|touch|sight|sight|sound|sound|taste|taste",
  "g6-story":"careful|careful|honest|honest|patient|patient|curious|curious|broken skate|broken skate|no light|no light|poor view|poor view|steep hill|steep hill|teamwork|teamwork|practice|practice|inclusion|inclusion|care matters|care matters",
  "g7-craft":"fins flash|bright boats|puddles pop|frogs flutter|lazy lizards|tall trees|bees buzz|socks slide|metaphor|simile|metaphor|simile|metaphor|simile|simile|metaphor|sight|sight|sound|sound|taste|taste|smell|smell",
  "g7-story":"honest|honest|patient|patient|curious|curious|welcoming|welcoming|no light|no light|poor view|poor view|steep hill|steep hill|flooding|flooding|practice|practice|inclusion|inclusion|care matters|care matters|courage|courage",
  "g6-persuade":"emotion|emotion|savings|savings|emotion|emotion|time saved|time saved|8 stood|8 stood|full sessions|full sessions|loud drills|loud drills|carts get in|carts get in|help clean|help clean|vote yes|vote yes|give a coat|give a coat|bring a mug|bring a mug",
  "g7-argument":"proposal|proposal|count|count|proposal|proposal|question|question|9 to 4 min|9 to 4 min|6 to 2 kg|6 to 2 kg|18 to 7|18 to 7|8 to 14|8 to 14|high cost|high cost|rain risk|rain risk|lost access|lost access|less habitat|less habitat",
  "g4-edit":"dives in|dives in|mends tires|mends tires|we skid|we skid|bees land|bees land|walked|walked|sings|sings|will go|will go|wake|wake|Should|Should|wait,|wait,|Liam|Liam|favour|favour",
  "g5-edit":"mends tires|mends tires|we skid|we skid|bees land|bees land|jars as cups|jars as cups|won|won|has|has|will visit|will visit|play|play|colour|colour|Victoria|Victoria|It’s|It’s|,|,",
  "g6-edit":"we skid|we skid|bees land|bees land|jars as cups|jars as cups|no seats left|no seats left|May I ask?|May I ask?|Hey!|Hey!|Thank you.|Thank you.|Please reply.|Please reply.|It’s|It’s|,|,|Dr. Li|Dr. Li|centre|centre",
  "g7-edit":"bees land|bees land|jars as cups|jars as cups|no seats left|no seats left|lights dimmed|lights dimmed|See ya!|See ya!|I apologize.|I apologize.|Yep!|Yep!|May I have time?|May I have time?|,|,|Dr. Li|Dr. Li|centre|centre|bike’s|bike’s",
  "g6-syntax":"She|She|him|him|are|are|is|is|so|so|or|or|so|so|or|or|complete|complete|fragment|fragment|run-on|run-on|complete|complete",
  "g7-syntax":"We|We|them|them|are|are|has|has|but|but|so|so|but|but|so|so|fragment|fragment|run-on|run-on|complete|complete|fragment|fragment",
  "g2-wordplay":"frog|frog|box|box|rail|rail|coat|coat|mice|masks|beans|bread|seals|snails|trees|turtles|sight|sight|sound|sound|touch|touch|taste|taste",
  "g4-evidence":"new puddles|new puddles|licks bowl|licks bowl|we shiver|we shiver|no seats|no seats|I can help|I can help|Is it time?|Is it time?|Slow down!|Slow down!|We saw two.|We saw two.|bought two|bought two|ran|ran|had an umbrella|had an umbrella|opened book|opened book",
};
const lookup=new Map();
for(const t of scope.window.JIYU_CONTENT.filter(t=>t.reader)) {
  assert(sheets[t.id],t.id);
  const expected=sheets[t.id].split('|');
  assert.equal(expected.length,t.readingLines.length,t.id);
  const lines=new Map();
  t.readingLines.forEach((line,i)=>{
    assert(line.trim() && expected[i].trim(),t.id);
    if(lines.has(line))assert.equal(lines.get(line),expected[i],line);
    lines.set(line,expected[i]);
  });
  lookup.set(t.id,Array.from(lines.entries()).sort((a,b)=>b[0].length-a[0].length));
}
module.exports=function solve(id,p) {
  const found=lookup.get(id)?.find(([line])=>p===line || p.endsWith(" "+line));
  assert(found,id+' • '+p);
  return found[1];
};
if(require.main===module) {
  assert.equal(Object.keys(sheets).length,lookup.size);
  let cases=0;
  for(const file of ['visual-ela.js','visual.js'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,file),'utf8'),scope);
  const w=scope.window.JIYU_WORKSHEETS;
  for(const [id,lines] of lookup) {
    const seen=new Set();
    for (const type of ['choose','check','visual'])for(const level of ['guided','standard','challenge'])for(const n of [1,2,3,4,21,98,9999]){
      const qs=w.generate(id,type,level,n);
      assert.equal(qs.length,6);
      const code=w.encode(id,type,level,n);
      assert.equal(w.decode(code).topicId,id);
      for (const q of qs) {
        const prompt=q.visual?.line??q.prompt.en.split('\n')[0];
        const answer=module.exports(id,prompt);
        if(type==='check')assert.equal(q.answer,q.prompt.en.split('\nProposed answer: ')[1].replace(/^“([.,?])”$/, '$1')===answer?0:1,prompt);
        else assert.equal(q.choices[q.answer].en,answer,prompt);
        if(q.visual)seen.add(q.visual.line);
        for(const language of ['en','ko','ja','zh']) {
          assert(new Set(q.choices.map(c=>c[language])).size===q.choices.length);
          for(const row of [q.prompt,q.explanation,...q.choices]){
            assert(row[language] && row[language].length<=160 && !/undefined|NaN|[<>]|�/.test(row[language]),id+' '+row[language]);
          }
        }
        cases++;
      }
    }
    assert.equal(seen.size,lines.length,id);
  }
  console.log('Reading practice:',lookup.size,'units;',cases,'choice, check and illustrated keys reviewed.');
}
