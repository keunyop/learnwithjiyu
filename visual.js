// Visual worksheet version 3. J1 and J2 continue to use only the legacy engine.
(() => {
  'use strict';
  const previous = window.JIYU_VARIANTS;
  const subjects = new Map(window.JIYU_CONTENT.map(unit => [unit.id, unit.subject]));
  const levelCode = {guided:'G',standard:'S',challenge:'C'};
  const codeLevel = {G:'guided',S:'standard',C:'challenge'};
  const typeLabels = {
    visual: {en:'Illustrated', ko:'그림·표 문제', ja:'図で練習', zh:'图示练习'},
    ...previous.types,
  };
  function encode(id,type,level,set=1) {
    if (type!=='visual') return previous.encode(id,type,level,set);
    if (!subjects.has(id) || !Object.hasOwn(levelCode,level) || !Number.isSafeInteger(set) || set<1 || set>9999) {
      throw new RangeError('Unknown illustrated worksheet setting');
    }
    return `J3-${id.toUpperCase()}-${levelCode[level]}-${String(set).padStart(2,'0')}`;
  }
  function decode(code) {
    if (typeof code!=='string' || code.length>64) return null;
    const match = /^J3-(g[0-7]-[a-z]+)-([gsc])-(\d{2,4})$/i.exec(code.trim());
    if (!match) return previous.decode(code);
    const topicId = match[1].toLowerCase(), level = codeLevel[match[2].toUpperCase()], setNumber = Number(match[3]);
    if (!subjects.has(topicId) || !setNumber) return null;
    return encode(topicId,'visual',level,setNumber)===code.trim().toUpperCase()
      ? {topicId,type:'visual',level,setNumber} : null;
  }
  const recipe = id => subjects.get(id)==='math' ? window.JIYU_VISUAL_MATH : window.JIYU_VISUAL_ELA;
  function generate(id,type,level,set=1) {
    if (type!=='visual') return previous.generate(id,type,level,set);
    encode(id,type,level,set);
    const items = recipe(id).generate(id,level,set);
    if (id!=='g5-fractions') return items;
    // The same models/answers are used online; only pencil-and-paper verbs change.
    return items.map(q=>{
      const model=q.visual, solved=q.visualSolution;
      if (model.kind==='bars' && solved?.kind==='bars' && model.bottom[0]===0) {
        return {...q,onlinePrompt:{
          en:'How many lower parts would you shade to match the top?',
          ko:'위와 같게 하려면 아래 몇 칸을 칠해야 할까요?',
          ja:'上と同じにするには、下を何ますぬればいい？',
          zh:'下条要涂几格才和上条一样？',
        }};
      }
      if (model.kind==='mosaic' && solved?.kind==='mosaic' && model.filled===0) {
        const fraction=`${solved.filled}/${model.cols}`;
        return {...q,onlinePrompt:{
          en:`How many tiles would you shade to show ${fraction}?`,
          ko:`${fraction}을 나타내려면 타일 몇 개를 칠해야 할까요?`,
          ja:`${fraction}を表すにはタイルを何枚ぬればいい？`,
          zh:`要表示 ${fraction}，应涂多少格？`,
        }};
      }
      return q;
    });
  }
  function render(id,question,lang,answerKey=false) {
    return recipe(id).render(question,lang,answerKey);
  }
  window.JIYU_WORKSHEETS = Object.freeze({
    types:Object.freeze(typeLabels), levels:previous.levels, encode, decode, generate, render,
  });
})();
