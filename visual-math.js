// Original, reproducible J3 mathematics. No images, fonts or calls to external services.
// J1 and J2 still use their unmodified generators. Do not reseed printed J3 sheets.
(() => {
  'use strict';
  const L = (en,ko,ja,zh) => ({ en,ko,ja,zh });
  const S = n => L(...Array(4).fill(String(n)));
  const fmt = (phrase,...args) => Object.fromEntries(Object.entries(phrase)
    .map(([lang,text])=>[lang,text.replace(/@(\d)/g, (_,i)=>args[i]?.[lang] ?? args[i])]));
  const sign = n => String(n).replace('-', '−');
  const list = (n,f) => Array.from({length:n}, (_,i)=>f(i));
  const repeat = (n,f) => list(n,f).join('');
  const item = (q,prompt,visual,section,printStyle='write',followUp) =>
    ({...q,prompt,visual,section,printStyle,...(followUp ? {followUp} : {})});
  const explain = L('Explain your thinking','생각을 설명해요','考え方を説明しよう','说说你的想法');
  const model = L('Read the model','그림을 살펴봐요','図を読み取ろう','读一读图示');
  const missing = L('Find the missing number','빈칸을 채워요','空欄をうめよう','填出缺少的数');
  const apply = L('Put it to work','생활 속에 적용해요','生活に生かそう','解决实际问题');

  function fractions(level,set) {
    const easy = level==='guided', hard = level==='challenge';
    // Separate streams for model values and the position of correct choices.
    let state = set + (hard ? 235 : easy ? 417 : 0);
    const pick = a => a[(state = Math.imul(state,1664525)+1013904223 >>> 0) % a.length];
    const bank = [[1,5],[1,2],[3,4],[4,5],[1,4],[1,3],[2,3],[2,5],[3,5],[1,6],[5,6],[3,8],[5,8],[7,8]];
    const pool = bank.filter(([n,d])=>easy ? d<=4 || (n===1 && d<=6) : !hard || d>=3);
    const take = () => pool.splice(pool.indexOf(pick(pool)),1)[0];
    const [shade,read,top,bottom,tiles,check] = level==='standard' && set===1 ? bank : list(6,take);
    const scale = (d,i) => easy ? 2 : !hard && set===1 ? [2,2,4,2,3][i] :
      pick((hard?[3,4,5]:[2,3,4]).filter(k=>k*d<=(i<2 ? 24 : i===4 ? 30 : 40)));
    const keys = [0,1,2,0,1,2];
    for (let i=5; i>0; i--) {
      const j=pick(list(i+1,i=>i));
      [keys[i],keys[j]]=[keys[j],keys[i]];
    }
    const questions=[];
    function add(prompt,options,explanation,visual,section,printStyle,followUp) {
      const answer=keys[questions.length];
      const choices=options.map(x=>typeof x==='object' ? x : S(x));
      choices.splice(answer,0,choices.shift());
      questions.push(item({choices,answer,explanation},prompt,visual,section,printStyle,followUp));
    }
    const readBars = L('Match equal amounts','같은 양을 나타내요','同じ大きさを表そう','表示相同的量');
    const bars = (a,b,c,d) => ({kind:'bars',top:[a,b],bottom:[c,d]});
    {
      const [a,b]=shade, k=scale(b,0), c=a*k, d=b*k;
      add(L('Shade the lower strip to match the top. How many parts?', '위와 같게 아래를 칠해요. 몇 칸을 칠했나요?',
        '上と同じだけ下をぬろう。何ますぬった？','把下条涂成和上条一样多。涂了几格？'),
        [c,c-1,c+1],fmt(L('Each top part covers @0 below. @1','위 한 칸은 아래 @0칸과 같아요. @1',
          '上の1ますは下の@0ます分。@1','上面1格等于下面@0格。@1'),k,`${a}/${b} = ${c}/${d}.`),
        bars(a,b,0,d),readBars);
      questions[0].visualSolution=bars(a,b,c,d);
    }
    {
      const [a,b]=read, k=scale(b,1), c=a*k, d=b*k;
      const pair=(m,n)=>`${m}/${b},  ${n}/${d}`;
      add(L('Write the shaded fractions, top then bottom.','색칠한 부분을 위부터 차례로 분수로 써요.',
        'ぬった部分を上から順に分数で表そう。','从上到下写出涂色部分的分数。'),
        [pair(a,c),pair(a,c-1),pair(a===1?a+1:a-1,c)],
        fmt(L('Count shaded parts out of all parts. @0','색칠한 칸 수를 전체 칸 수와 비교해요. @0',
          '全体のうち、ぬったますの数を数えよう。@0','数出涂色格数和总格数。@0'),`${a}/${b} = ${c}/${d}.`),
        bars(a,b,c,d),readBars);
    }
    [top,bottom].forEach(([a,b],i)=>{
      const k=scale(b,i+2), c=a*k, d=b*k;
      const [n,m,x,y]=hard ? [c,d,a,b] : [a,b,c,d];
      const terms=[n,m,i===0?null:x,i===1?null:y], ans=i===0?x:y;
      const op=hard?'÷':'×';
      const prompt=i===0 ? L('Find the numerator.','분자를 구해요.','分子はいくつ？','分子是多少？')
        : L('Find the denominator.','분모를 구해요.','分母はいくつ？','分母是多少？');
      add(prompt,[ans,ans===1?3:ans-1,ans+1],S(`${n} ${op} ${k} = ${x}; ${m} ${op} ${k} = ${y}.`),
        {kind:'fraction',terms},missing,'embedded');
      questions.at(-1).visualSolution={kind:'fraction',terms:[n,m,x,y]};
    });
    {
      const [a,b]=tiles, k=scale(b,4), c=a*k, total=b*k;
      add(fmt(L('Shade @0 of this mosaic. How many tiles is that?', '모자이크의 @0만큼 칠해요. 타일 몇 개일까요?',
        'モザイクの@0をぬろう。タイルは何枚？','给这幅拼图的@0涂色。一共涂几块？'),`${a}/${b}`),
        [c,c+1,c-1],S(`${total} ÷ ${b} × ${a} = ${c}. ${a}/${b} = ${c}/${total}.`),
        {kind:'mosaic',cols:b,rows:k,filled:0},explain,'write',{
          style:'lines',
          prompt:L('How did you group the tiles?', '타일을 어떻게 묶었나요?', 'どうやって分けたかな？','你把方格怎样分组？'),
          sample:fmt(L('I shaded @0 of @1 columns, with @2 tiles in each.', '세로 한 줄에 @2개씩, @1줄 중 @0줄을 칠했어요.',
            'たて1列に@2枚あるので、@1列のうち@0列をぬったよ。','每列有@2格，我涂了@1列中的@0列。'),a,b,k)
        });
      questions.at(-1).visualSolution={kind:'mosaic',cols:b,rows:k,filled:a};
    }
    {
      const [a,b]=check, k=easy ? 2 : hard ? 3 : 2, delta=set===1 ? 1 : pick([-1,0,1]);
      const c=a*k+delta, d=b*k;
      const opts=[L('Top','위','上','上面'),L('Same','같아요','同じ','一样多'),L('Bottom','아래','下','下面')];
      const right=opts.splice(delta+1,1)[0];
      add(L('Two ribbons, same length. Which has more shading, or are they equal?', '길이가 같은 두 리본 중 어디를 더 많이 칠했나요? 아니면 같나요?',
        '同じ長さのリボン。ぬった部分が長いのはどちら？ それとも同じ？','两条彩带一样长。哪条涂得多，还是一样多？'),
        [right,...opts],S(`${a}/${b} = ${a*k}/${d} ${delta===1?'<':delta===0?'=':'>'} ${c}/${d}.`),
        bars(a,b,c,d),explain,'write',{
          style:'lines',prompt:L('Use equal parts to explain.', '같은 크기의 조각으로 설명해요.', '同じ大きさに分けて説明しよう。','用同样大小的份来说明。'),
          sample:fmt(L('Split each top part into @0: @1 shaded parts above and @2 below.', '위 한 칸을 @0등분하면 위는 @1칸, 아래는 @2칸이 칠해져요.',
            '上の1ますを@0等分すると、ぬった部分は上が@1ます、下が@2ます。','把上面每格分成@0等份，上面涂了@1份，下面涂了@2份。'),k,a*k,c)
        });
    }
    return questions;
  }


  const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#39;');
  const ink='#143d45', teal='#00695f', mint='#82c7b5', ice='#e3f4ef', gold='#ffcf75', white='#fff';
  const box=(x,y,w,h,fill=white,r=0,stroke=ink) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const line=(x,y,a,b,stroke=ink,w=1.5) =>
    `<path d="M${x} ${y}L${a} ${b}" stroke="${stroke}" stroke-width="${w}" fill="none"/>`;
  const dot=(x,y,r,fill,stroke=ink) =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="${stroke}" fill="${fill}"/>`;
  const label=(x,y,s,size=17,col=ink) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="650" fill="${col}" stroke="none">${esc(s)}</text>`;
  const xml=(alt,body,h=68) =>
    `<svg class="math-model" role="img" aria-label="${esc(alt)}" viewBox="0 0 288 ${h}" width="288" height="${h}" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;

  // High-contrast diagonal strokes convey shading even on economy-mode monochrome printers.
  function strip([on,total],y) {
    const w=272/total;
    return box(8,y,272,23) + (on ? box(8,y,w*on,23,mint) : '') +
      repeat(total-1,i=>line(8+w*(i+1),y,8+w*(i+1),y+23))+
      repeat(on,i=>line(8+w*(i+0.29),y+18,8+w*(i+0.71),y+5,teal,1.1));
  }
  function stack(x,n,d) {
    const part=(num,y)=>num===null ? box(x-18,y-14,36,28,white,4,teal) : label(x,y+8,num,23);
    return part(n,17)+line(x-22,34,x+22,34,ink,2)+part(d,51);
  }
  function render(q,lang='en',answerKey=false) {
    const v=answerKey && q.visualSolution || q.visual;
    const say=(phrase,...args)=>fmt(phrase,...args)[lang];
    if (v.kind==='bars') {
      const desc=L('Top: @0 of @1 shaded. Bottom: @2 of @3 shaded.','위 @1칸 중 @0칸, 아래 @3칸 중 @2칸이 칠해져 있어요.',
        '上は@1ますのうち@0ます、下は@3ますのうち@2ますがぬってあります。','上条@1格中涂了@0格，下条@3格中涂了@2格。');
      return xml(say(desc,...v.top,...v.bottom),strip(v.top,6)+strip(v.bottom,39));
    }
    if (v.kind==='fraction') {
      const [a,b,c,d]=v.terms;
      return xml(`${a}/${b} = ${c??'?'}/${d??'?'}`,stack(91,a,b)+label(144,42,'=',24)+stack(197,c,d));
    }
    if (v.kind==='mosaic') {
      const {rows,cols,filled}=v, w=64/rows, x=(288-w*cols)/2;
      const desc=L('@0 rows, @1 columns; @2 columns shaded.', '가로 @0줄, 세로 @1줄 중 세로 @2줄이 칠해져 있어요.',
        '横@0行、縦@1列のうち@2列をぬってあります。','@0行，@1列，涂了@2列。');
      return xml(say(desc,rows,cols,filled),repeat(rows,r=>repeat(cols,c=>
        box(x+c*w+1,3+r*w,w-2,w-2,c<filled?mint:white,1.5))));
    }
    return otherModel(v,lang,say);
  }
  function generate(id,level='standard',set=1) {
    const base=window.JIYU_VARIANTS.generate(id,'choose',level,set);
    if (id==='g5-fractions') return fractions(level,set);
    return base.map((q,i)=>adapt(q,id,i,level));
  }
  window.JIYU_VISUAL_MATH={generate,render};


  // The frozen earlier sheets already provide varied, grade-bounded problems and
  // worked examples. Map their stable numeric notation to geometry, not the
  // selected language or the learner's answers. Tests solve the new diagrams.
  const shapes = {
    '●': L('circle','동그라미','まる','圆形'),
    '▲': L('triangle','세모','さんかく','三角形'),
    '■': L('square','네모','しかく','正方形'),
    '?': L('blank','빈칸','あな','空格')
  };
  const countWords=[
    L('How many fish?', '물고기가 몇 마리예요?', 'さかなは なんびき？', '有几条鱼？'),
    L('How many shells?', '조개가 몇 개예요?', 'かいは いくつ？', '有几个贝壳？'),
    L('How many leaves?', '잎이 몇 장이에요?', 'はっぱは なんまい？', '有几片叶子？')
  ];
  const counters=[L('fish','물고기','さかな','鱼'),L('shell','조개','かい','贝壳'),L('leaf','잎','はっぱ','叶子')];
  const howMany = L('How many in all?', '모두 몇 개일까요?', 'ぜんぶで いくつ？','一共几个？');
  const howLeft = L('How many are left?', '몇 개가 남았나요?','いくつ のこった？','还剩几个？');
  const move = L('Where do you land?', '어디에 도착할까요?', 'どの数に着くかな？', '最后到哪个数？');
  const jumps = L('Follow the jumps', '뛰어 세어요','ジャンプをたどろう','跟着箭头跳');
  const equal = L('Make equal groups','같은 수씩 나눠요','同じ数ずつ分けよう','平均分组');
  const howEach = L('How many in each equal group?', '똑같이 나누면 한 묶음에 몇 개일까요?',
    '同じ数ずつ分けると、1組に何こ？', '平均分后，每组有几个？');
  const numberWork = L('Show your calculation.', '계산 과정을 써 봐요.', '計算の式を書こう。', '写出计算过程。');
  const equation = L('Write a matching equation.', '알맞은 식을 써 봐요.', 'ぴったりの式をかこう。', '写出相应的算式。');
  const findX = L('Find x.', 'x의 값을 구해요.', 'xを求めよう。', '求出x。');
  const tableHeading = L('Read the table', '표를 읽어요','表を読もう','读表格');
  const total=L('Total','전체','全部','总数');
  const price=L('Price','가격','価格','原价'), sale=L('Discount','할인율','割引率','降价率');
  const product=L('Find the product.', '곱을 구해요.', '積を求めよう。','求出积。');
  const partial=L('Add the two products.','두 곱을 더해요.','2つの積をたそう。','把两个积相加。');
  const perimeter=L('Perimeter','둘레','周りの長さ','周长'), area=L('Area','넓이','面積','面积');
  const follow = (sample,prompt=numberWork) => ({style:'lines',prompt,sample});

  function adapt(q,id,i,level) {
    const p=q.prompt.en;
    const key=q.choices[q.answer].en;
    const [a,b,c]=(p.match(/−?\d+/g)||[]).map(x=>Number(x.replace('−','-')));
    const pair=Math.floor(i/2), hard=level==='challenge', easy=level==='guided';
    const plus=p.includes('+');
    const make=(prompt,v,section,more)=>{
      // The answer key already prints the worked method.
      if (more?.sample===q.explanation) more={style:more.style,prompt:more.prompt};
      return item(q,prompt,v,section,'write',more);
    };
    const table=(headers,values)=>({kind:'table',headers,values});
    const count=L('Count the pictures','그림을 세어 봐요','えを かぞえよう','数一数');
    const ops=p.split(' = ')[0];
    const jump=(start,steps)=>({kind:'jump',start,steps});
    const group=(n,size)=>({kind:'groups',n,size});
    switch (id) {
      case 'g0-count': {
        const row=p.match(/[●▲]/g), icon=i%3;
        if (hard) return make(L('Count only circles.','동그라미만 세요.','まるだけ かぞえよう。','只数圆形。'),
          {kind:'count',row,icon:-1},count);
        q.explanation=fmt(L('Point to each picture once. @0', '그림을 하나씩 짚어 봐요. @0',
          'ひとつずつ ゆびで さそう。@0','一个一个地指着数。@0'),list(row.length,i=>i+1).join(', '));
        return make(countWords[icon],{kind:'count',row,icon},count);
      }
      case 'g0-patterns': {
        const row=p.split(/\s+/);
        const direction=L('Which shape is missing?', '어떤 모양이 들어갈까요?', 'はいる かたちは どれ？', '缺了什么图形？');
        return {...item(q,direction,{kind:'pattern',row},L('Repeat the pattern','규칙을 찾아요','くりかえそう','找规律'),'embedded'),
          visualSolution:{kind:'pattern',row:row.map(x=>x==='?'?key:x)}};
      }
      case 'g1-add': case 'g1-subtract': {
        const sum=plus ? a+b : a-b;
        if (pair===2) return make(move,jump(a,[plus ? b : -b]),jumps,follow(S(ops+' = '+sum),equation));
        return make(plus?howMany:howLeft,{kind:'frames',a,b,plus},
          L('Use the ten-frames','열 칸 표로 세어요','10のわくで かぞえよう','用十格框数一数'));
      }
      case 'g2-sums': case 'g3-sums': {
        if (pair===0) return make(plus?L('Add.','더해요.','たそう。','相加。'):L('Subtract.','빼요.','ひこう。','相减。'),
          {kind:'columns',a,b,plus},L('Line up the digits','자리별로 계산해요','位をそろえよう','对齐数位'));
        if (pair===1) {
          const steps=[b-b%10,b%10].filter(Boolean).map(n=>plus?n:-n);
          return make(move,jump(a,steps),jumps);
        }
        return make(plus?L('How many books on both shelves?', '두 칸에 책이 모두 몇 권일까요?',
          '本だな2段に、本は合わせて何冊？','两层书架共放了几本书？'):
          L('How many books on the second shelf?', '두 번째 칸에는 책이 몇 권일까요?',
            '2段目の本は何冊？','第二层放了几本书？'),
          table([L('Shelf 1','첫 번째 칸','1段目','第一层'),L('Shelf 2','두 번째 칸','2段目','第二层'),total],plus?[a,b,'?']:[b,'?',a]),
          apply,follow(S(ops+' = '+key),equation));
      }
      case 'g2-sequences': {
        const row=p.split(': ').pop().split(', ');
        return make(easy ? fmt(L('Count by @0.', '@0씩 세어요.', '@0ずつ かぞえよう。','每次加@0。'),a) :
          L('What number belongs in the gap?', '빈칸에 어떤 수가 들어갈까요?', '空欄に入る数は？','空格里应填哪个数？'),
          {kind:'sequence',row},pair===2?explain:missing,pair===2?follow(q.explanation,L('What is the rule?', '규칙이 무엇인가요?', 'きまりは何かな？','规律是什么？')):undefined);
      }
      case 'g3-groups': {
        const n=hard?b:a, size=hard?null:b;
        if (pair===2) return make(q.prompt,hard?{...group(n,null),whole:a}:group(n,size),apply,follow(q.explanation,equation));
        if (pair===0 && !hard) return make(L('How many shells in all?', '조개가 모두 몇 개일까요?',
          'かいは全部で何こ？','一共有几个贝壳？'),{kind:'shells',n,size},model);
        return make(hard?howEach:howMany,{...group(n,size),whole:hard?a:null},equal);
      }
      case 'g4-products': case 'g5-products': {
        if (pair===2) return make(L('How many seats in this theatre?', '이 극장의 좌석은 모두 몇 개일까요?',
          '劇場の座席は全部で何席？', '剧场里一共有多少个座位？'),
          table([L('Rows','줄 수','列数','排数'),L('Seats/row','줄별 좌석','1列の席数','每排座位数'),total],[b,a,'?']),
          apply,follow(q.explanation));
        if (pair===0) return make(partial,{kind:'partition',a,b},
          L('Split the factor','수를 나누어 곱해요','数を分けてかけよう','分拆因数'));
        return make(product,table([L('Groups','묶음 수','組数','组数'),L('In each','한 묶음','1組分','每组数量'),total],[b,a,'?']),tableHeading);
      }
      case 'g4-divide': {
        if (pair===0) return make(howEach,{...group(b,null),whole:a},equal);
        return make(pair===1?howEach:L('Split the cards equally. How many does each player get?',
          '카드를 똑같이 나눠요. 한 명이 몇 장씩 받을까요?', 'カードを同じ枚数ずつ配ると、1人何枚？','平分卡片，每人分几张？'),
          table(pair===1?[total,L('Groups','묶음 수','組数','组数'),L('In each','한 묶음','1組分','每组数量')]:
            [L('Cards','카드','カード','卡片'),L('Players','인원','人数','人数'),L('Each','한 명당','1人分','每人')],[a,b,'?']),
          pair===1?tableHeading:apply,pair===2?follow(q.explanation,L('Check by multiplying.','곱셈으로 확인해요.','かけ算で確かめよう。','用乘法验算。')):undefined);
      }
      case 'g5-area': {
        const measure=(i%2===0)?area:perimeter;
        const direction= hard?L('Find the missing length.','빈칸에 들어갈 길이는 얼마일까요?',
          'わからない辺の長さは？','求出未知边长。'):fmt(L('Find the @0.', '@0 구하기','@0を求めよう。','求@0。'),
          {...measure,en:measure.en.toLowerCase()});
        const v={kind:'garden',w:hard?null:b,span:hard?(i%2===0 ? a/b : a/2-b):b,h:hard?b:a,tiled:!hard&&(pair===0||easy),edge:i%2===1};
        const task=hard ? fmt(L('@0: @1. @2', '@0: @1. @2', '@0は@1。@2','@0是@1。@2'),measure,a+(v.edge?' cm':' cm²'),direction):direction;
        return make(task,v,pair===2?explain:model,pair===2?follow(q.explanation):undefined);
      }
      case 'g6-percent': {
        const off=p.includes('off');
        const prompt=off?L('What is the sale price?', '할인 후 가격은 얼마인가요?', '値引き後の価格は？', '降价后多少钱？'):
          L('Find the shaded amount.', '색칠된 양은 얼마인가요?', 'ぬった部分はいくつ？', '涂色部分代表多少？');
        const v=pair===1?table(off?[price,sale]:[total,L('Percent','백분율','百分率','百分数')],[off?'$'+b:b,a+'%']):
          {kind:'percent',total:b,percent:a,off};
        const ask=pair===1&&!off ? L('Find this percent of the total.', '전체에서 이 비율만큼은 얼마일까요?',
          '全体のうちこの割合に当たる数は？','求总数的这个百分比是多少。') : prompt;
        return make(ask,v,[model,tableHeading,explain][pair],pair===2?follow(q.explanation):undefined);
      }
      case 'g6-solve': case 'g7-equations': {
        const left=p.split(';')[0].split(' = ');
        const coeff=id==='g7-equations' ? (hard ? b : a) : p.startsWith('x') ? 1 : a;
        const op=p.includes('÷')?'÷':plus?'+':'−';
        const term=id==='g7-equations'?(hard?c:b):coeff===1?a:0;
        const target=id==='g7-equations' && hard ? a : id==='g7-equations'?c:b;
        const steps=[...(coeff!==1?['× '+coeff]:[]),...(term?[op+' '+term]:[])];
        return make(findX,pair===1?{kind:'machine',steps,target}:{kind:'balance',left:left[0],right:left[1]},
          [L('Balance the scale','저울의 균형을 맞춰요','てんびんのつり合い','保持天平平衡'),
            L('Work backwards','거꾸로 계산해요','逆にたどろう','逆向推算'),explain][pair],pair===2?follow(q.explanation):undefined);
      }
      case 'g7-integers': {
        if (pair!==2) return make(move,jump(a,[b]),jumps);
        return make(L('What is the final temperature?', '마지막 온도는 몇 도인가요?', '最後の温度は何度？','最后是多少度？'),
          table([L('Start','처음','初め','开始'), L('Change','변화','変化','变化'),L('End','마지막','最後','最后')],
            [sign(a)+' °C',(b>0?'+':'')+sign(b)+' °C','? °C']),apply,follow(q.explanation));
      }
      default: throw new RangeError('Unknown visual mathematics topic');
    }
  }

  // A small collection of original coastal counters. Shape, texture and outline
  // carry the information, not just the colours used on screen.
  function picture(x,y,key,scale=1) {
    const paths=[
      '<path d="M-7 0L-14 -7V7Z" fill="#fbc977"/><path d="M-8 0Q2 -14 14 0Q3 14 -8 0Z" fill="#89d6ca"/><path d="M4 -5Q0 0 4 5" fill="none"/><circle cx="8" cy="-1" r="1.6" stroke="none" fill="#143d45"/>',
      '<path d="M-4 9L-12 -1Q-13 -6 -8 -6Q-7 -11 -3 -9Q0 -13 3 -9Q7 -11 8 -6Q13 -6 12 -1L4 9Z" fill="#ffcf8f"/><path d="M-7 -4L-2 5M0 -7V5M7 -4L2 5" fill="none"/>',
      '<path d="M-5 7Q-12 -8 10 -11Q13 8 -5 7Z" fill="#8ecdae"/><path d="M-10 11L6 -6M-4 -2L-3 4L5 4" fill="none"/>'
    ];
    return `<g transform="translate(${x} ${y}) scale(${scale})" stroke="${ink}" stroke-width="1.65">${paths[key]}</g>`;
  }
  function shape(x,y,ch) {
    if (ch==='●') return dot(x,y,10,mint);
    if (ch==='■') return box(x-10,y-10,20,20,'#b3d9fb',1);
    if (ch==='▲') return `<path d="M${x} ${y-11}l11 20h-22Z" stroke="${ink}" fill="${gold}"/>`;
    return box(x-13,y-14,26,28,white,3,teal);
  }
  function frames(v) {
    const count=v.plus?v.a+v.b:v.a, across=count>10?2:1;
    return repeat(across,j=>repeat(10,i=>{
      const n=j*10+i, x=(across===2?9:79)+j*140+26*(i%5), y=8+26*Math.floor(i/5);
      let body=box(x,y,26,26);
      if (n>=count) return body;
      const second=v.plus&&n>=v.a;
      body+=second ? shape(x+13,y+13,'▲'):shape(x+13,y+13,'●');
      if (!v.plus && n>=v.a-v.b) body+=line(x+3,y+3,x+23,y+23,ink,2.5)+line(x+3,y+23,x+23,y+3,ink,2.5);
      return body;
    }));
  }
  // Open number lines show labelled movements, not a uniform tick scale.
  function hops(start,steps) {
    const right=steps[0]>0 ? 1 : -1, dx=right*214/steps.length;
    let pos=right===1 ? 37:251;
    let body=line(11,36,277,36)+line(269,31,277,36)+line(269,41,277,36)+
      dot(pos,36,4,ink)+label(pos,61,sign(start));
    steps.forEach((s,i)=>{
      const end=pos+dx, mid=(pos+end)/2;
      const by=s>0?'+'+s:sign(s);
      body+=label(mid,16,by,16,teal)+
        `<path d="M${pos} 31Q${mid} 7 ${end} 31l${-right*9} -10M${end} 31l${-right*12} 1" stroke="${teal}" fill="none" stroke-width="2"/>`+
        dot(end,36,3.8,white);
      if(i===steps.length-1) body+=label(end,61,'?',20);
      pos=end;
    });
    return body;
  }
  function otherModel(v,lang,say) {
    switch(v.kind) {
      case 'count': {
        const width=46, half=Math.min(5,v.row.length);
        const alt=v.row.map(a=>(v.icon===-1?shapes[a]:counters[v.icon])[lang]).join(', ');
        return xml(alt,repeat(v.row.length,i=>{
          const x=144+(i%5-(half-1)/2)*width, y=v.row.length>5?17+34*Math.floor(i/5):34;
          return v.icon===-1?shape(x,y,v.row[i]):picture(x,y,v.icon,1.2);
        }));
      }
      case 'pattern': {
        const alt=v.row.map(ch=>shapes[ch][lang]).join(', ');
        return xml(alt,repeat(v.row.length,i=>shape(144+(i-(v.row.length-1)/2)*32,24,v.row[i])),48);
      }
      case 'frames': {
        const alt=v.plus?L('@0 circles and @1 triangles.', '동그라미 @0개와 세모 @1개.', 'まる@0こと さんかく@1こ。','@0个圆形和@1个三角形。'):
          L('@0 circles, @1 crossed out.', '동그라미 @0개 중 @1개에 가위표를 했어요.', 'まる@0このうち @1こにばつ。','@0个圆，划掉了@1个。');
        return xml(say(alt,v.a,v.b),frames(v));
      }
      case 'columns': {
        const size=String(v.a).length, x=144-(size+1)*14;
        const row=(n,y)=>repeat(size,i=>label(x+42+i*28,y,String(n).padStart(size)[i],21));
        return xml(v.a+(v.plus?' + ':' − ')+v.b,
          repeat(size,i=>box(x+28+i*28,2,28,56,i%2?ice:white,1,'#89b7ae'))+
          label(x+14,52,v.plus?'+':'−',21)+row(v.a,24)+row(v.b,51)+line(x,60,x+28*(size+1),60,ink,2));
      }
      case 'jump': return xml([sign(v.start),...v.steps.map(n=>n>0?'+'+n:sign(n)),'?'].join(' → '),hops(v.start,v.steps));
      case 'table': {
        const n=v.headers.length, w=282/n;
        const alt=v.headers.map((h,i)=>h[lang]+': '+v.values[i]).join('; ');
        return xml(alt,repeat(n,i=>box(3+i*w,5,w,27,ice)+box(3+i*w,32,w,30)+
          label(3+(i+0.5)*w,24,v.headers[i][lang],n===3?14:15)+label(3+(i+0.5)*w,53,v.values[i],17)));
      }
      case 'sequence':
        return xml(v.row.join(', '),line(30,26,258,26,teal,2)+repeat(5,i=>{
          const hole=v.row[i]==='?';
          return box(9+56*i,7,46,38,hole?white:ice,9,hole?teal:ink)+label(32+56*i,32,v.row[i],18);
        }),53);
      case 'shells': {
        const w=275/v.n;
        const alt=L('@0 trays of @1 shells.', '한 접시에 @1개씩, 접시가 @0개예요.', 'かいが@1こずつ、さらが@0まい。','@0个盘子，每盘@1个贝壳。');
        return xml(say(alt,v.n,v.size),repeat(v.n,j=>{
          const x=6.5+(j+0.5)*w;
          return box(x-w/2+2,3,w-4,62,ice,10)+repeat(v.size,i=>
            picture(x+((i%2)-0.5)*22,34+(Math.floor(i/2)-(Math.ceil(v.size/2)-1)/2)*19,1,0.78));
        }));
      }
      case 'groups': {
        const w=270/v.n;
        const alt=L('@0 equal parts of @1 each; total @2.', '@0묶음에 각각 @1개씩, 전체 @2개.',
          '@0組、1組あたり@1こ、全部で@2こ。','共@0组，每组@1个，合计@2个。');
        const full=v.whole??'?';
        return xml(say(alt,v.n,v.size??'?',full),
          line(9,14,113,14)+line(175,14,279,14)+line(9,14,9,21)+line(279,14,279,21)+label(144,20,full,19)
          +repeat(v.n,i=>box(9+i*w,27,w,33,i%2?white:ice)+label(9+(i+.5)*w,50,v.size??'?',18)));
      }
      case 'partition': {
        const x=v.a-v.a%10, y=v.a%10;
        return xml(`(${x} + ${y}) × ${v.b}`,box(36,3,44,28,ice)+label(58,23,'×')+
          box(36,31,44,34,ice)+label(58,54,v.b)+box(80,3,86,28,ice)+box(166,3,86,28,ice)+
          box(80,31,86,34)+box(166,31,86,34)+label(123,23,x)+label(209,23,y)+label(123,54,'?')+label(209,54,'?'));
      }
      case 'garden': {
        const width=v.span, height=v.h, side=Math.min(50/height,184/width), w=width*side, h=height*side;
        const x=154-w/2, y=16;
        const grid=v.tiled ? repeat(width-1,i=>line(x+(i+1)*side,y,x+(i+1)*side,y+h,'#537772',1))+
          repeat(height-1,i=>line(x,y+(i+1)*side,x+w,y+(i+1)*side,'#537772',1)):'';
        return xml(`${v.w??'?'} cm × ${height} cm`,box(x,y,w,h,v.edge?white:ice)+grid+
          label(154,12,(v.w??'?')+' cm',15)+label(x-28,y+h/2+5,height+' cm',15));
      }
      case 'percent': {
        const value=(v.off?'$':'')+v.total;
        const alt=v.off?L('@0, @1% off.', '@0에서 @1% 할인.', '@0の@1%引き。','原价@0，降价@1%。'):
          L('@1% of @0.', '@0의 @1%.', '@0の@1%。','@0的@1%。');
        const tag=v.off?sale[lang]+' ':'';
        return xml(say(alt,value,v.percent),label(54,18,value,17)+label(207,18,tag+v.percent+'%',16)+
          strip([v.percent/5,20],31));
      }
      case 'balance':
        return xml(v.left+' = '+v.right,
          `<path d="M124 62l20 -31 20 31Z" fill="${gold}" stroke="${ink}"/>`+
          line(24,41,264,41,ink,3)+dot(144,41,4,white)+
          box(25,8,92,31,ice,6)+label(71,30,v.left,18)+box(171,8,92,31,'#fff0ca',6)+label(217,30,v.right,18));
      case 'machine': {
        const cells=['x',...v.steps,v.target], gap=222/(cells.length-1);
        return xml(cells.join(' → '),repeat(cells.length,i=>{
          const x=33+i*gap;
          return (i===0 ? '' : line(x-gap+24,25,x-25,25)+line(x-32,20,x-25,25)+line(x-32,30,x-25,25))+
            box(x-24,7,48,36,i===0?white:i===cells.length-1?'#fff0ca':ice,7)+label(x,31,cells[i]);
        }),50);
      }
      default: throw new RangeError('Unknown mathematics model');
    }
  }
})();
