(() => {
  'use strict';

  // A worksheet is reproducible from a public topic id and its set number.
  // Nothing about the person practising is put into the code or the URL.
  const $ = id => document.getElementById(id);
  const main = $('main'), dialog = $('dialog'), footer = $('footer');
  const fractionExample = $('fraction-example');
  if (fractionExample && location.protocol==='file:') fractionExample.pathname += 'index.html';
  const topics = window.JIYU_CONTENT, variants = window.JIYU_WORKSHEETS;
  const languages = ['en', 'ko', 'ja', 'zh'];
  const preferred = (navigator.language || 'en').split('-')[0];
  const defaultLocale = languages.includes(preferred) ? preferred : 'en';
  let locale = defaultLocale;
  const langTag = lang => ({ en: 'en-CA', ko: 'ko', ja: 'ja', zh: 'zh-Hans' })[lang];
  const t = (name, value = '', lang = locale) =>
    window.JIYU_LABELS[name][languages.indexOf(lang)].replace('%', String(value));
  const gradeLabel = (g, lang = locale) => t(g ? 'gradeN' : 'kinder', g, lang);
  const esc = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#39;');
  const pad = n => String(n).padStart(2,'0');
  const letter = i => 'ABC'[i];

  const paths = {
    pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    check: 'M5 12l5 5L20 6',
    close: 'M6 6l12 12M6 18 18 6',
    play: 'M6.5 4.5Q6.5 2.5 8 3.5l13 8q1 .5 0 1l-13 8q-1.5.9-1.5-1z',
    print: 'M7 8V3h10v5M6 17H3V8h18v9h-3M7 14h10v7H7zM17 11h1',
    new: 'M21 12a9 9 0 1 1-3-6.5M18 1v6h-6',
    paper: 'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4',
    info: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 8v.4m-1 3h1v5',
  };
  const icon = name => `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='play'?0:2}" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  const mascots = {
    beaver: { face: 'jiyu.svg', banner: 'coast.svg', alt: 'friend' },
    sloth: { face: 'jiyu-sloth-icon.svg', banner: 'coast-sloth.svg', alt: 'friendSloth' },
    bear: { face: 'jiyu-bear-icon.svg', banner: 'coast-bear.svg', alt: 'friendBear' },
  };
  const mascotKey = 'jiyu:mascot';
  let selectedMascot = 'beaver';
  // Store only the character choice. Worksheets, answers and district choices stay in memory.
  try {
    const saved = window.localStorage.getItem(mascotKey);
    if (Object.hasOwn(mascots, saved)) selectedMascot = saved;
  } catch { /* The default still works where local storage is blocked. */ }
  const mascot = () => `<img class="buddy" src="${mascots[selectedMascot].face}" alt="" width="54" height="54">`;
  function applyMascot(choice) {
    if (!Object.hasOwn(mascots, choice)) return;
    selectedMascot = choice;
    updateHeaderMascot();
    const { face, banner, alt } = mascots[choice], scene = $('hero-mascot');
    if (scene) { scene.src = banner; scene.alt = t(alt); }
    main.querySelectorAll('.buddy').forEach(img=>{ img.src = face; });
    try { window.localStorage.setItem(mascotKey, choice); }
    catch { /* Keep the new choice in memory for the remainder of the visit. */ }
  }
  function updateHeaderMascot() {
    const { face } = mascots[selectedMascot];
    if ($('brand-mascot').getAttribute('src') !== face) $('brand-mascot').src = face;
    if ($('favicon').getAttribute('href') !== face) $('favicon').href = face;
  }
  const schoolBoards = ['Langley', 'Surrey', 'Delta', 'Richmond', 'Vancouver', 'New Westminster',
    'Burnaby', 'Maple Ridge–Pitt Meadows', 'Coquitlam', 'North Vancouver', 'West Vancouver'];
  const boards = schoolBoards.map((name,i)=>`${name} · SD${i+35}`);
  boards.push('Conseil scolaire francophone · SD93');
  const icons = {
    // Each topic family gets its own miniature stationery illustration.
    sum: '<rect x="5" y="3" width="34" height="39" rx="7" fill="#ffd26a"/><rect x="11" y="8" width="22" height="9" rx="2" fill="#fffdf0"/><path d="M11 25h7m-3.5-3.5v7m9-3.5h7m-19 7 5 5m-5 0 5-5m8 1h6m-6 4h6"/>',
    group: '<path fill="#72cde4" d="M4 21h19v19H4z"/><path fill="#ff8f6f" d="M24 24h17v16H24z"/><path fill="#ffda70" d="M21 2L6 21h30Z"/><path d="M10 29h7m-3.5-3.5v7m15 0h8"/>',
    area: '<path fill="#fcb590" d="M3 38V6h38v32z"/><path fill="#fff5bf" d="M10 31V13h24v18Z"/><path d="M15 6v3M27 6v3M3 16h3M3 27h3M15 35v3M27 35v3M38 16h3M38 27h3"/>',
    divide: '<path fill="#90d1f5" d="M20 4A18 18 0 1 0 38 22H20Z"/><path fill="#f99266" d="M25 3q16 1 16 15H25Z"/><path d="M20 22 5 32"/>',
    book: '<path fill="#ad9cf6" d="M2 10h40v29q-10-3-20 1Q12 36 2 39z"/><path fill="#fff9ea" d="M5 5q10-1 17 5 7-6 17-5v29q-7-2-17 3-10-5-17-3Z"/><path d="M22 10v27M10 13l7 1m-7 6 7 1m10-7 7-1m-7 8 7-1"/>',
  };
  function art(topic, i) {
    const name = topic.subject === 'ela' ? 'book' : topic.id.endsWith('area') ? 'area'
      : /fractions|mixed|divide|percent/.test(topic.id) ? 'divide'
      : (/count|patterns|groups|sequences/.test(topic.id) || i === 1) ? 'group' : 'sum';
    return `<svg aria-hidden="true" class="tool" viewBox="0 0 44 44" fill="none" stroke="#203a3c" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">${icons[name]}</svg>`;
  }

  let grade = 3, subject = '', topic = null, number = 1, type = 'visual', level = 'standard';
  let screen = 'choose', questions = [], round = [], pos = 0, picks = [];
  let choice = null, checked = false, district = '', printKey = true, printEnglish = false;
  const code = () => variants.encode(topic.id,type,level,number);
  const variantMeta = (lang = locale) => `${esc(variants.types[type][lang])} · ${esc(variants.levels[level][lang])}`;
  const directions = (lang = locale) => t(type==='visual'?'visualDirections':type==='check'?'judgePaper':'circle','',lang);
  const variantOptions = (options, selected) => Object.entries(options).map(([id,label])=>
    `<option value="${id}" ${id===selected?'selected':''}>${esc(label[locale])}</option>`).join('');
  const nextSet = () => number === 9999 ? 1 : number + 1;
  const missed = () => round.filter((q, index) => q.answer !== picks[index]);
  const title = () => `${gradeLabel(topic.grade)} · ${esc(topic.title[locale])}`;
  function select(unit, set = 1, form = type, difficulty = level) {
    topic = unit;
    grade = unit.grade;
    subject = unit.subject;
    number = set;
    type = form;
    level = difficulty;
    questions = variants.generate(topic.id,type,level,number);
    clearRound();
  }
  function clearRound() {
    pos = 0;
    picks = [];
    round = [];
    choice = null;
    checked = false;
    screen = 'choose';
  }
  function resetTopic() {
    topic = null;
    questions = [];
    number = 1;
    clearRound();
  }
  function start(items = questions) {
    clearRound();
    round = items;
    screen = 'practice';
    render('prompt', true);
  }

  function scopeGuide(units) {
    const rows=(subject==='math'?window.JIYU_MATH_MAP:window.JIYU_ELA_MAP)[grade];
    const list=(mode,label)=>{
      const selected=rows.filter(r=>r.mode===mode);
      if(!selected.length) return '';
      return `<section><h3>${t(label)}</h3><ul>${selected.map(row=>
        `<li>${esc(row.title[locale])}${row.ids.map(id=>{
          const linked=units.find(item=>item.id===id);
          return `<button type="button" data-action="topic" data-topic="${linked.id}">${esc(linked.title[locale])} <span aria-hidden="true">→</span></button>`;
        }).join('')}</li>`).join('')}</ul></section>`;
    };
    return `<details class="scope-guide">
      <summary>${t('scope')} · ${gradeLabel(grade)} · ${t(subject)}</summary>
      <p>${t('scopeNote')}</p>
      ${list('practice','scopeReady')}${list('next','scopeNext')}${list('class','scopeClass')}${list('competency','scopeSkills')}
      <a href="${esc(units[0].source)}" rel="noreferrer" target="_blank">${t('bc')} · ${gradeLabel(grade)} · ${t(subject)} ↗</a>
    </details>`;
  }

  function chooseView() {
    const units = topics.filter(item => item.grade === grade && item.subject === subject);
    return `<section class="hero">
      <div class="greeting">
        <label class="place" for="district">${icon('pin')}<span class="sr">${t('district')}</span>
          <select id="district">
            <option value="">${t('place')}</option>
            ${boards.map(d=>`<option ${district===d?'selected':''}>${d}</option>`).join('')}
          </select>
        </label>
        <h1 id="headline" tabindex="-1">${t('hero').replace('|','<br>')}</h1>
      </div>
      <img id="hero-mascot" class="scene" src="${mascots[selectedMascot].banner}" alt="${t(mascots[selectedMascot].alt)}" width="720" height="290">
    </section>
    <section class="chooser">
      <fieldset><legend>${t('chooseSubject')}</legend>
        <div class="subjects">${['math','ela'].map(key=>`<button type="button" class="subject-button"
          id="subject-${key}" data-action="subject" data-subject="${key}" aria-pressed="${subject===key}">${t(key)}</button>`).join('')}</div>
      </fieldset>
      ${units.length?`<fieldset><legend>${t('availableUnits')} <span class="unit-count">${units.length}</span></legend>
        <div class="units count-${units.length}">
          ${units.map((item,i)=>`<button type="button" class="unit" id="${item.id}" data-action="topic" data-topic="${item.id}" aria-pressed="${item===topic}">
            ${art(item,i)}
            <span class="description"><strong>${esc(item.title[locale])}</strong><span class="example">${esc(item.example[locale])}</span></span>
            <span class="tick">${icon('check')}</span>
          </button>`).join('')}
        </div>
      </fieldset>${scopeGuide(units)}`:''}
      ${topic?preview():''}
    </section>`;
  }

  // The numbered paper and on-screen preview render this exact ordered set.
  function questionList(lang, optionClass) {
    return `<ol class="question-list" role="list">${questions.map((q,i)=>`<li>
      <span class="item-number" aria-hidden="true">${pad(i+1)}</span>
      <div class="question-body">
        <strong class="question-prompt">${esc(q.prompt[lang])}</strong>
        <div class="${optionClass}">${q.choices.map((item,i)=>`<span><b>${letter(i)}</b><span>${esc(item[lang])}</span></span>`).join('')}</div>
        ${optionClass==='alternatives' && topic.subject==='math'?'<span aria-hidden="true" class="work-line"></span>':''}
      </div>
    </li>`).join('')}</ol>`;
  }

  function localized(text, lang) {
    return text ? esc(typeof text==='string'?text:text[lang] || text.en || '') : '';
  }

  function figure(q, lang, key=false) {
    return (q.visual || (key && q.visualSolution))
      ? `<div class="visual-figure">${variants.render(topic.id,q,lang,key)}</div>` : '';
  }

  function response(q, lang, paper) {
    if (q.printStyle==='embedded') return '';
    if (q.printStyle==='write') {
      return `<p class="visual-blank"><span>${t('answerBlank','',lang)}</span><i aria-hidden="true"></i></p>`;
    }
    return `<div class="${paper?'alternatives':'sample-options'}">${q.choices.map((item,i)=>
      `<span><b>${letter(i)}</b><span>${esc(item[lang])}</span></span>`).join('')}</div>`;
  }

  function extended(q, lang, key) {
    if (!q.followUp?.prompt) return '';
    if (key) return q.followUp.sample ? `<p class="visual-sample">${localized(q.followUp.sample,lang)}</p>` : '';
    const draw = q.followUp.style==='draw';
    return `<div class="visual-followup"><p>${localized(q.followUp.prompt,lang)}</p>
      ${draw?'<div class="draw-space" aria-hidden="true"></div>':'<div class="write-space" aria-hidden="true"><i></i><i></i></div>'}
    </div>`;
  }

  function visualList(lang, paper, key=false, translatedAnswers=lang) {
    const groups = [];
    questions.forEach((q,i) => {
      const heading = localized(q.section,lang) || t('visualGroup','',lang);
      if (groups.at(-1)?.heading!==heading) groups.push({heading, items:[]});
      groups.at(-1).items.push({q,index:i});
    });
    return `<div class="visual-lessons">${groups.map(({heading,items},i)=>`<section class="visual-group">
      <h3><span class="section-index" aria-hidden="true">${letter(i)||i+1}</span>${heading}</h3>
      <ol class="visual-grid${items.some(({q})=>q.wide||q.followUp)?' visual-grid-wide':''}" role="list" start="${items[0].index+1}">
        ${items.map(({q,index})=>`<li class="visual-cell" data-item="${index+1}">
          <span class="visual-num" aria-hidden="true">${index+1}</span>
          <div class="visual-task">
            ${key?`<p class="visual-key-answer" lang="${langTag(translatedAnswers)}"><strong>${q.printStyle==='write'||q.printStyle==='embedded'?'':letter(q.answer)+'. '}${esc(q.choices[q.answer][translatedAnswers])}</strong></p>`
              :`<p class="question-prompt">${esc(q.prompt[lang])}</p>`}
            ${figure(q,lang,key)}
            ${key?`<p class="visual-why">${esc(q.explanation[lang])}</p>`:response(q,lang,paper)}
            ${extended(q,lang,key)}
          </div>
        </li>`).join('')}
      </ol>
    </section>`).join('')}</div>`;
  }

  function preview() {
    return `<section class="worksheet${type==='visual'?' visual-preview':''}" aria-labelledby="worksheet">
      <header class="preview-header">
        <p class="eyebrow">${t('preview')}</p>
        <h2 id="worksheet" tabindex="-1">${esc(topic.title[locale])}</h2>
        <p class="worksheet-meta">${gradeLabel(topic.grade)} <span aria-hidden="true">·</span> ${t(topic.subject)}</p>
      </header>
      <div class="practice-config">
        <label for="practice-type"><span>${t('practiceType')}</span>
          <select id="practice-type">${variantOptions(variants.types,type)}</select></label>
        <label for="practice-level"><span>${t('practiceLevel')}</span>
          <select id="practice-level">${variantOptions(variants.levels,level)}</select></label>
      </div>
      <div class="actions">
        <div class="set"><span>${t('count',questions.length)} · ${t('set',pad(number))}</span>
          <button class="text" id="new" data-action="new">${icon('new')}${t('refresh')}</button>
        </div>
        <div class="buttons">
          <button class="primary" id="start" data-action="start">${icon('play')}${t('play')}</button>
          <button class="secondary" data-action="print">${icon('print')}${t('print')}</button>
        </div>
      </div>
      <p class="worksheet-directions">${directions()}</p>
      ${type==='visual'?visualList(locale,false):questionList(locale,'sample-options')}
      <p class="sample-code">${code()}</p>
    </section>`;
  }

  function practiceView() {
    const q = round[pos], good = choice === q.answer, prompt = (q.onlinePrompt || q.prompt)[locale];
    return `<section class="work">
      <div class="worktop"><button data-action="exit" class="close" aria-label="${t('finish')}">${icon('close')}</button>
        <div class="meter"><progress aria-label="${t('progress')}" max="${round.length}" value="${picks.length}">${picks.length}</progress></div>
        <b>${pos+1} / ${round.length}</b>
      </div>
      <div class="exercise">
        <p class="skill">${title()} <span class="quiz-mode">${variantMeta()}</span></p>
        <h1 id="prompt" tabindex="-1" class="${prompt.length>24?'long':''}">${esc(prompt)}</h1>
        ${type==='visual'?`<div class="online-visual">${figure(q,locale)}</div>`:''}
        <div role="group" class="choices" aria-labelledby="prompt">
          ${q.choices.map((item,i)=>`<button type="button" id="pick-${i}" data-action="pick" data-index="${i}"
            aria-pressed="${choice===i}" class="option ${checked?(q.answer===i?'yes':choice===i?'no':'') : ''}" ${checked?'disabled':''}>
            <span class="letter">${letter(i)}</span><span>${esc(item[locale])}</span>
            ${checked && q.answer===i ? icon('check') : checked && choice===i ? icon('close') : ''}
          </button>`).join('')}
        </div>
        ${checked?`<div class="feedback ${good?'ok':'help'}" tabindex="-1" id="feedback">
          ${mascot()}
          <div><b>${good?t('correct'):t('rethink')}</b>
          ${good?'':`<p>${t('solution',esc(q.choices[q.answer][locale]))}</p>`}
          <p>${esc(q.explanation[locale])}</p>
          ${type==='visual'&&q.visualSolution?`<div class="worked-visual">${figure(q,locale,true)}</div>`:''}</div>
        </div>`:''}
        <div class="advance"><button class="primary" id="advance" data-action="${checked?'next':'check'}"
          ${choice===null?'disabled':''}>${!checked?t('check'):pos+1===round.length?t('show'):t('next')}</button></div>
        ${type==='visual'&&q.followUp?.prompt?`<aside class="paper-note"><strong>${t('paperExtra')}</strong>
          <p>${localized(q.followUp.prompt,locale)}</p><p class="subtle">${t('notGraded')}</p></aside>`:''}
      </div>
    </section>`;
  }
  function resultsView() {
    const wrong = missed().length;
    return `<section class="results">
      <div class="cheer">
        ${mascot()}<h1 id="result" tabindex="-1">${wrong?t('done'):t('perfect')}</h1>
        <p>${t('score',(round.length-wrong)+' / '+round.length)}</p>
        <div class="buttons">
          <button class="primary" data-action="${wrong?'missed':'another'}">${wrong?t('missed'):t('another')}</button>
          <button class="secondary" data-action="home">${t('home')}</button>
        </div>
      </div>
      <details><summary>${t('recap')}</summary>
        <ol>${round.map((q,i)=>`<li>
          <strong>${esc((q.onlinePrompt || q.prompt)[locale])}</strong>
          ${picks[i]!==q.answer?`<p>${t('yours',esc(q.choices[picks[i]][locale]))}</p>`:''}
          <p class="solution">${t('solution',esc(q.choices[q.answer][locale]))}</p>
          <p>${esc(q.explanation[locale])}</p>
          ${type==='visual'&&q.visualSolution?figure(q,locale,true):''}
        </li>`).join('')}</ol>
      </details>
      <div class="after">
        <button class="text" data-action="again">${icon('new')}${t('again')}</button>
        <button class="text" data-action="print">${icon('print')}${t('print')} · ${t('count', questions.length)}</button>
      </div>
    </section>`;
  }

  // A short, ungraded teaching model precedes the six reproducible problems.
  // Only local, authored examples go here. Do not pull answers into the model.
  function lessonModel(lang) {
    const copy = (...lines) => lines[languages.indexOf(lang)];
    const bars = (num,den) => {
      const row=(y,n) => Array.from({length:n},(_,i)=>{
        const x=2+196*i/n, w=196/n, marked=i<n*num/den;
        return `<rect x="${x}" y="${y}" width="${w}" height="15" fill="${marked?'#96d4c2':'#fff'}"/>` +
          (marked?`<path d="M${x+3} ${y+12} l${w-6} -9"/>`:'');
      }).join('');
      return `<svg viewBox="0 0 200 40" width="156" height="32" stroke="currentColor" stroke-width="1.4" aria-hidden="true">${row(2,den)+row(23,den*2)}</svg>`;
    };
    const fraction = (n,d) => `<span class="worked-fraction"><span>${n}</span><span>${d}</span></span>`;
    const example = (model,...goal) => ({model, goal: copy(...goal)});
    const split = (left,right) => `<span>${left}</span><span>${right}</span>`;
    const math = (a,b) => `<span class="worked-pair">${split(a,b)}</span>`;
    const pair = (a,b) => `<span class="word-pair" lang="en">${split(a,b)}</span>`;
    switch (topic.id) {
      case 'g0-count':
        return example('<span class="count-model"><span>☆<b>1</b></span><span>☆<b>2</b></span><span>☆<b>3</b></span></span>',
          'Point to each picture once as you count.', '그림을 하나씩 짚으며 세어요.', 'ひとつずつ ゆびで さして かぞえよう。','一边指一边数，每个只数一次。');
      case 'g0-patterns':
        return example('<span class="pattern-model"><span>◆ ○</span><span>◆ ○</span><span>◆ ○</span></span>',
          'Find the part that repeats.', '되풀이되는 모양을 찾아요.', 'くりかえす まとまりを みつけよう。', '找出重复的部分。');
      case 'g0-letters': {
        // Pick a letter other than the six target letters in this set.
        const used = questions.map(q=>(q.visual?.from || q.prompt.en.match(/\b[A-Za-z]\b(?=[.?])/g)?.at(-1) || '').toLowerCase());
        const a = [...'bdgmehr'].find(c=>!used.includes(c));
        return example(`<span class="letter-model">${a.toUpperCase()} &nbsp; ${a}</span>`,
          'Match a capital to its lowercase letter.', '대문자에 맞는 소문자를 찾아요.', '大もじと 小もじを ペアにしよう。', '把同一字母的大小写配成一对。');
      }
      case 'g1-add':
        return example('● ● &nbsp; ▲ ▲ ▲ ▲ &nbsp; 2 + 4 = 6',
          'Put the two groups together.', '두 모둠을 합쳐서 세어요.', 'ふたつを あわせて かぞえよう。', '把两组放在一起数。');
      case 'g1-subtract':
        return example('● ● <s>● ● ● ●</s> &nbsp; 6 − 4 = 2',
          'Cross some out. Count what is left.', '지운 뒤 남은 수를 세어요.', 'けして のこりを かぞえよう。', '划去一些，再数一数还剩几个。');
      case 'g1-rhymes':
        return example('<span lang="en">m<u>oon</u> &nbsp; sp<u>oon</u></span>',
          'Say both words. Listen for the same ending sound.', '두 낱말을 읽고 같은 끝소리를 들어요.', 'こえに だして おなじ おわりの おとを きこう。', '读出两个词，听听相同的尾音。');
      case 'g2-sums':
        return example(math('23 + 14', '= 23 + 10 + 4 = 37'),
          'Work with tens first, then ones.', '십의 자리부터 계산한 뒤 일의 자리를 계산해요.', '十の位から計算して、次に一の位へ。', '先算整十数，再算个位数。');
      case 'g2-sequences':
        return example('2 &nbsp; 4 &nbsp; 6 &nbsp; <u>8</u> &nbsp; (+2)',
          'Use the same jump each time.', '같은 수만큼씩 뛰어 세어요.', '同じ数ずつとんで数えよう。', '每次增加相同的数。');
      case 'g2-endmarks':
        return example(pair('Are we ready<b>?</b>', 'We are ready<b>.</b>'),
          'Does the sentence ask or tell?', '묻는 문장과 알려 주는 문장을 구별해요.', 'たずねる文か、知らせる文かを考えよう。', '分清问句和陈述句。');
      case 'g3-sums':
        return example(math('248 − 126', '= 248 − 120 − 6 = 122'),
          'Break a number into parts to add or subtract.', '수를 나누어서 더하거나 빼요.', '数を分けて、たし算やひき算をしよう。', '将数拆开再做加减法。');
      case 'g3-groups':
        return example(math('7 + 7 = 14', '2 × 7 = 14'),
          'Use groups of the same size.', '똑같은 수씩 묶어 계산해요.', '同じ数ずつまとめて計算しよう。', '每组的数量相同，算一算。');
      case 'g3-contractions':
        return example('<span lang="en">it <s>i</s>s &nbsp;→&nbsp; it<b>’</b>s</span>',
          'Put an apostrophe where letters are left out.', '생략한 글자 자리에 아포스트로피(’)를 써요.', '省いた文字の所にアポストロフィ（’）を置こう。', '用撇号（’）代替省略的字母。');
      case 'g4-products':
      case 'g5-products': {
        const large=topic.grade===5, multiplier=large?4:3;
        const candidates = [3,5,2,6,8,4,7].map(n=>(large?120:20)+n);
        const a=candidates.find(n=>!questions.some(q=>q.explanation.en.includes(`Split ${n}.`)));
        const tens=a-a%10;
        return example(math(`${a} × ${multiplier}`,`= ${tens*multiplier} + ${a%10*multiplier} = ${a*multiplier}`),
          'Split a factor. Add the two products.', '한 수를 나누어 곱한 뒤 두 곱을 더해요.', 'かけられる数を分け、二つの積をたそう。', '将一个因数拆开，再把两个积相加。');
      }
      case 'g4-divide':
        return example(math('12 ÷ 3 = 4','4 × 3 = 12'),
          'Divide equally. Multiply to check.', '똑같이 나눈 뒤 곱셈으로 확인해요.', '等しく分け、かけ算で確かめよう。', '平均分，再用乘法验算。');
      case 'g4-verbs':
        return example(pair('One fox <u>runs</u>.','Two foxes <u>run</u>.'),
          'Match the verb to the subject.', '주어에 맞는 동사를 골라요.', '主語に合う動詞の形を選ぼう。', '选择与主语一致的动词形式。');
      case 'g5-fractions':
        return example(bars(2,7)+fraction(2,7)+' = '+fraction(4,14),
          'Split each part in two. The shaded amount stays the same.', '한 칸을 둘로 나눠도 색칠한 양은 같아요.', '一ますを二つに分けても、ぬった量は同じだよ。', '每格再分成两格，涂色部分的大小不变。');
      case 'g5-area':
        return example(math('3 × 2 = 6 cm²','3 + 2 + 3 + 2 = 10 cm'),
          'Find the space inside and the distance around a rectangle.', '직사각형의 넓이와 둘레를 구해요.', '長方形の面積と周りの長さを求めよう。', '求长方形的面积和周长。');
      case 'g5-imagery':
        return example(pair('Simile: Hair <u>like</u> silk.','Metaphor: Her hair <u>is</u> silk.'),
          'Spot how the writer compares two things.', '글쓴이가 두 대상을 어떻게 비교하는지 찾아요.', '二つのものをどう比べているか読み取ろう。', '找出作者比较两种事物的方式。');
      case 'g6-mixed':
        return example(fraction(7,3)+' = '+fraction(6,3)+' + '+fraction(1,3)+' = 2'+fraction(1,3),
          'Group equal parts into wholes and count the parts left over.', '한 단위씩 묶고 남은 조각을 세어요.', '１になるようにまとめ、残った部分を数えよう。', '把等份合成整数，再数剩余的份数。');
      case 'g6-percent':
        return example(math('$30 × 10 ÷ 100 = $3','$30 − $3 = $27'),
          'Find the percentage amount. For a sale, subtract the discount.', '비율에 해당하는 양을 구해요. 할인할 때는 그 금액을 빼요.', '割合に当たる量を求め、値引きならその分を引こう。', '先求所占的量。降价时减去优惠金额。');
      case 'g6-solve':
        return example(math('x + 10 = 18','x = 18 − 10 = 8'),
          'Undo the operation on both sides.', '양변에 같은 역연산을 해요.', '両辺に同じ逆の計算をしよう。', '等号两边同时做相同的逆运算。');
      case 'g6-context':
        return example(pair('The field was <u>soaked</u>.','Puddles everywhere → very wet'),
          'Use a nearby clue to work out a word’s meaning.', '주변의 단서로 낱말의 뜻을 짐작해요.', '前後の手がかりから語の意味を考えよう。', '用上下文的线索推断词义。');
      case 'g7-integers':
        return example('−1 + 3 = 2 &nbsp; · &nbsp; 2 + (−1) = 1',
          'Move right for a positive step and left for a negative one.', '양수는 오른쪽, 음수는 왼쪽으로 이동해요.', '正の数なら右へ、負の数なら左へ進もう。', '加正数向右移，加负数向左移。');
      case 'g7-equations':
        return example(math('3x + 1 = 13','3x = 12 &nbsp; → &nbsp; x = 4'),
          'Undo the last step first. Keep both sides equal.', '마지막 연산부터 거꾸로 풀고 양변을 같게 유지해요.', '最後の計算から逆にたどり、両辺を等しく保とう。', '从最后一步倒推，保持等号两边相等。');
      case 'g7-transitions':
        return example(pair('The pond froze.','<u>As a result</u>, we could skate.'),
          'Identify the link between ideas. Choose words to match.', '두 내용의 관계를 파악하고 알맞은 연결어를 골라요.', '二つの内容の関係に合うつなぎ言葉を選ぼう。', '判断前后关系，选择合适的连接语。');
      default: {
        const extra=topic.workedExample;
        if (!extra?.goal || !extra.model) return null;
        const label=typeof extra.model==='string'?extra.model:extra.model[lang] || extra.model.en;
        return {model:`<span class="extra-model">${esc(label)}</span>`,goal:extra.goal[lang] || extra.goal.en};
      }
    }
  }

  function paperHeading(lang, key) {
    const model=lessonModel(lang);
    const book='<svg width="22" height="18" viewBox="0 0 22 18" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><path d="M11 5Q7 2 1 3v11q5-1 10 2 5-3 10-2V3q-6-1-10 2v11"/></svg>';
    const student=`<div class="paper-lines"><span>${t('paperName','',lang)} <i></i></span><span>${t('paperDate','',lang)} <i></i></span></div>`;
    return `<header class="paperhead">
      <div class="paper-brand"><b>${book} Learn with Jiyu</b><span>BC · ${gradeLabel(topic.grade,lang)} · ${t(topic.subject,'',lang)}</span>
        ${key?`<strong>${t('key','',lang)}</strong>`:student}</div>
      <div class="paper-title"><h1>${esc(topic.title[lang])}</h1><span class="paper-meta">${variantMeta(lang)}</span></div>
      ${model && !key?`<aside class="paper-model"><div><b>${['Example','예시','例','示例'][languages.indexOf(lang)]}</b>
          <p>${esc(model.goal)}</p></div><div class="worked">${model.model}</div></aside>`:''}
      ${key && model?`<p class="paper-aim">${esc(model.goal)}</p>`:''}
      ${!key && (type!=='visual' || !model)?`<p class="paper-aim">${directions(lang)}</p>`:''}
    </header>`;
  }

  // Print only fresh, unanswered content, never a captured quiz screen.
  function paper() {
    if (!topic) { $('paper').innerHTML = ''; return; }
    const lang = printEnglish ? 'en' : locale;
    function page(key) {
      const l = key ? locale : lang;
      const body = type==='visual' ? visualList(l,true,key,lang) : !key ? questionList(l,'alternatives') :
        `<ol class="question-list" role="list">${questions.map((q,i)=>`<li>
          <span class="item-number" aria-hidden="true">${pad(i+1)}</span>
          <div class="question-body"><strong lang="${langTag(lang)}">${letter(q.answer)}. ${esc(q.choices[q.answer][lang])}</strong>
            <p>${esc(q.explanation[locale])}</p></div></li>`).join('')}</ol>`;
      return `<section class="sheet${key?' key':''}${type==='visual'?' visual-sheet':''}" data-topic="${topic.id}" data-subject="${topic.subject}" data-grade="${topic.grade}" data-type="${type}" lang="${langTag(l)}">
        ${paperHeading(l,key)}
        ${body}
        <div class="paperfoot"><span>${t('count',questions.length,l)}</span><span>${t('sheetCode','',l)} &nbsp; <b>${code()}</b></span></div>
      </section>`;
    }
    $('paper').innerHTML = page(false) + (printKey ? page(true) : '');
  }

  function modal(name, body) {
    dialog.innerHTML = `<div class="modalhead"><h2 id="dialog-title">${t(name)}</h2>
      <button class="close" data-action="close" aria-label="${t('close')}">${icon('close')}</button></div>${body}`;
    dialog.showModal();
  }
  function printDialog() {
    modal('choosePrint',`<p>${title()} · ${t('count',questions.length)}<br><span class="subtle">${variantMeta()}</span></p>
      <label class="checkrow"><input id="key" type="checkbox" ${printKey?'checked':''}>${t('answers')}</label>
      ${locale!=='en'?`<label class="checkrow"><input id="en-paper" type="checkbox" ${printEnglish?'checked':''}>${t('englishPrint')}</label>`:''}
      <p class="subtle">${t('printTip')}</p>
      <button class="primary" data-action="sendPrint">${icon('print')}${t('print')}</button>`);
  }
  function reopenDialog() {
    modal('reopen', `<form id="reopen" autocomplete="off">
       <label for="read-code">${t('code')}</label>
       <input id="read-code" placeholder="${topic?code():'J1-G5-FRACTIONS-01'}" autofocus spellcheck="false" maxlength="42" autocapitalize="characters" aria-describedby="error">
       <p id="error" role="alert"></p>
       <button type="submit" class="primary">${t('open')}</button>
     </form><a class="legacy" href="fn1.html">${t('older')}</a>`);
  }
  function settingsDialog() {
    modal('settings',`<fieldset><legend>${t('chooseMascot')}</legend>
      <div class="mascots">${Object.entries(mascots).map(([key, variant])=>`<label>
        <input type="radio" name="mascot" value="${key}" ${key===selectedMascot?'checked autofocus':''}>
        <span class="mascot-card"><img src="${variant.face}" width="58" height="58" alt="">
          <b>${t(key)}</b>${icon('check')}
        </span></label>`).join('')}</div>
      <p class="subtle" id="mascot-local">${t('mascotLocal')}</p>
    </fieldset>`);
  }
  function parentsDialog() {
    modal('parents',`<h3>${t('unit')}</h3><p>${t('about')}</p>
      <p>${t('curriculumShared')}</p>
      <a id="source" href="${topic?esc(topic.source):'https://www.curriculum.gov.bc.ca/curriculum/overview'}" rel="noreferrer" target="_blank">${t('bc')}${topic?' · '+gradeLabel(topic.grade)+' · '+t(topic.subject):''}</a>
      <p class="subtle">${t('private')}</p>
      <a class="legacy" href="fn1.html">${t('older')}</a>`);
  }
  function selectCode(value) {
    const parsed = variants.decode(value);
    const unit = parsed && topics.find(item => item.id === parsed.topicId);
    if (!unit) return false;
    select(unit,parsed.setNumber,parsed.type,parsed.level);
    return true;
  }
  dialog.addEventListener('submit', e=>{
    e.preventDefault();
    const input = $('read-code'), value = input.value.trim().toLowerCase();
    if (/^fn1-[fam]-(?:\d{2,4})$/.test(value) && Number(value.split('-').pop()) > 0) {
      // Only a validated, non-identifying worksheet id is passed to v3.
      location.href = 'fn1.html#' + value.toUpperCase(); return;
    }
    if (!selectCode(value)) {
      $('error').textContent = t('invalid');
      input.setAttribute('aria-invalid','true');
      input.focus();
      return;
    }
    dialog.close();
    render();
    enterPreview();
    $('notice').textContent = title()+' · '+t('set',number);
  });
  function render(focusId, scrollTop=false) {
    $('language').value = locale;
    $('language').setAttribute('aria-label', t('lang'));
    $('settings').setAttribute('aria-label', t('settings'));
    $('settings').title = t('settings');
    $('settings').hidden = false;
    updateHeaderMascot();
    $('grade-label').textContent = t('grade');
    $('grade-control').hidden = screen!=='choose';
    $('grade-picker').innerHTML = Array.from({length:8},(_,g)=>`<option value="${g}" ${g===grade?'selected':''}>${gradeLabel(g)}</option>`).join('');
    $('home').setAttribute('aria-label','Learn with Jiyu');
    document.documentElement.lang = langTag(locale);
    document.title = `Learn with Jiyu | ${screen==='choose'?t('place')+' · K–7':topic.title[locale]}`;
    main.innerHTML = screen==='choose'?chooseView():screen==='practice'?practiceView():resultsView();
    footer.innerHTML = screen==='choose'?`
      <button class="text" data-action="reopen">${icon('paper')}${t('reopen')}</button>
      <button class="text" data-action="parents">${icon('info')}${t('parents')}</button>`:'';
    if (screen==='choose' && fractionExample) {
      fractionExample.textContent = t('fractionExample');
      fractionExample.hash = locale===defaultLocale ? '' : locale;
      footer.insertBefore(fractionExample,footer.lastElementChild);
    }
    paper();
    if (focusId) $(focusId)?.focus({ preventScroll: scrollTop });
    if (scrollTop) window.scrollTo(0,0);
  }
  function enterPreview() {
    const heading = $('worksheet');
    heading.focus({preventScroll:true});
    heading.closest('.worksheet').scrollIntoView({block:'start'});
  }
  function leave() {
    if (screen==='practice' && (picks.length || choice!==null)) {
      modal('quit',`<p>${t('lose')}</p><div class="buttons">
        <button class="primary" data-action="close" autofocus>${t('stay')}</button>
        <button class="secondary" data-action="home">${t('finish')}</button>
      </div>`);
    } else {
      clearRound();
      render('headline',true);
    }
  }

  $('home').addEventListener('click', event => { event.preventDefault(); leave(); });
  document.addEventListener('change', event=>{
    const { id, name, value } = event.target;
    if (id === 'language') {
      locale = value;
      render();
    } else if (name === 'mascot') {
      applyMascot(value);
    } else if (id === 'grade-picker') {
      const next = Number(value);
      if (!Number.isInteger(next) || next < 0 || next > 7 || grade === next) return;
      grade = next;
      resetTopic();
      render(id);
    } else if (id === 'practice-type' || id === 'practice-level') {
      if (!topic || screen!=='choose') return;
      if (id==='practice-type' && Object.hasOwn(variants.types,value) && value!==type) {
        select(topic,number,value,level); render(id);
      } else if (id==='practice-level' && Object.hasOwn(variants.levels,value) && value!==level) {
        select(topic,number,type,value); render(id);
      }
    } else if (id === 'district') {
      district = boards.includes(value) ? value : '';
    } else if (id === 'key' || id === 'en-paper') {
      if (id==='key') printKey=event.target.checked;
      else printEnglish=event.target.checked;
      paper();
    }
  });
  document.addEventListener('click', event=>{
    const button = event.target.closest('button[data-action]');
    if (!button || button.disabled) return;
    switch(button.dataset.action) {
      case 'close': dialog.close(); break;
      case 'parents': parentsDialog(); break;
      case 'settings': settingsDialog(); break;
      case 'subject':
        if (!['math','ela'].includes(button.dataset.subject) || subject===button.dataset.subject) break;
        subject = button.dataset.subject;
        resetTopic();
        render(button.id);
        break;
      case 'topic': {
        const unit = topics.find(item => item.id === button.dataset.topic && item.grade === grade && item.subject === subject);
        if (!unit) break;
        if (unit!==topic) { select(unit); render(); }
        enterPreview();
        break;
      }
      case 'reopen': reopenDialog(); break;
      case 'print': printDialog(); break;
      case 'sendPrint':
        dialog.close(); paper(); window.print(); break;
      case 'new':
        select(topic,nextSet());
        render('new');
        $('notice').textContent = t('set',number);
        break;
      case 'exit': leave(); break;
      case 'start': start(); break;
      case 'pick':
        if (checked) return;
        choice = Number(button.dataset.index);
        document.querySelectorAll('.option').forEach(option=>option.setAttribute('aria-pressed',String(button===option)));
        $('advance').disabled=false;
        break;
      case 'check':
        if (choice===null || checked) return;
        checked = true;
        picks.push(choice);
        render('feedback');
        $('advance').scrollIntoView({block:'nearest'});
        break;
      case 'next':
        if (!checked) return;
        if (++pos < round.length) {
          choice=null; checked=false;
          render('prompt', true);
        } else {
          screen='results';
          render('result', true);
        }
        break;
      case 'home':
        if (dialog.open) dialog.close();
        clearRound();
        render('headline', true);
        break;
      case 'missed': start(missed()); break;
      case 'another': select(topic, nextSet()); start(); break;
      case 'again': start(round); break;
    }
  });

  // The sample links carry just a fixed recipe, action and UI language.
  // Consume the fragment once so changing topics cannot leave a stale worksheet URL.
  const sample = /^#(J3-G5-FRACTIONS-S-01)\/(solve|print)\/(en|ko|ja|zh)$/.exec(location.hash);
  if (sample && selectCode(sample[1])) {
    locale = sample[3];
    if (location.protocol !== 'file:') history.replaceState(null,'',location.pathname + location.search);
    if (sample[2] === 'solve') start();
    else {
      render();
      enterPreview();
      printDialog();
    }
  } else render();
})();
