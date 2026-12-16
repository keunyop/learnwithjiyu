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

  function lessonModel(scene,lang) {
    const {view,values:v,alt,caption}=scene;
    const [a,b,c,d,k,s]=v;
    let describe=alt[lang] || caption[lang];
    if(view==='digit') {
      const place=a.replace('.','').length-b;
      describe=fmt(L('@0. Marked digit: number @1 from the left, ignoring the decimal point.',
        '@0. 소수점을 제외하고 왼쪽에서 @1번째 숫자에 표시했어요.',
        '@0。小数点を数えず、左から@1番目の数字が印です。','@0。不计小数点，标出从左往右数第@1个数字。'),a,place)[lang];
    }
    if(view==='division') describe+='; '+v.join(' ');
    const picture=(body,h=68)=>xml(describe,body,h);
    const poly=(pts,fill=ice)=>'<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" stroke="'+ink+'" fill="'+fill+'"/>';
    const single=(width,items,y=38,size=17)=>{
      const w=width/items.length;
      return items.map((text,i)=>label(144-width/2+(i+.5)*w,y,text,Math.min(size,Math.floor(w*1.55/String(text).length)))).join('');
    };
    const ribbons=(x,y,w,h,n,on)=>{
      const step=w/n;
      return box(x,y,w,h)+ (on?box(x,y,on*step,h,mint):'')+
        repeat(n-1,j=>line(x+(j+1)*step,y,x+(j+1)*step,y+h,ink,1))+
        repeat(on,j=>line(x+(j+.23)*step,y+h-3,x+(j+.77)*step,y+3,teal,1));
    };
    switch(view) {
      case 'digit': {
        const chars=a.split(''),w=Math.min(27,272/chars.length);
        const position=chars.length-b-1-(c&&b>=c?1:0),x=144-w*chars.length/2;
        return picture(repeat(chars.length,i=>box(x+i*w,6,w,36,i===position?gold:white,1)+label(x+(i+.5)*w,32,chars[i],21)+
          (i===position?line(x+i*w+3,47,x+(i+1)*w-3,47,ink,3):'')),52);
      }
      case 'frac':
        return picture(stack(97,a,b)+label(144,41,'=',20)+box(170,17,72,34,white,4,teal)+label(205,41,'?',22));
      case 'bars':return picture(strip([a,c],6)+strip([b,c],39));
      case 'axis':
        return picture(line(15,25,273,25)+repeat(b+1,i=>line(15+i*258/b,18,15+i*258/b,32))+
          dot(15+258*a/b,25,5,teal)+label(15,53,'0')+label(144,53,'½')+label(273,53,'1'),58);
      case 'columns': {
        const w=23,m=Math.max(a.length,c.length),left=144-w*m/2;
        const row=(value,y)=>value.split('').map((ch,i)=>label(left+(m-value.length+i+.5)*w,y,ch,20)).join('');
        return picture(repeat(m,i=>box(left+i*w,3,w,52,i%2?ice:white,0,'#95aba8'))+
          label(left-18,47,b,20)+row(a,23)+row(c,47)+line(left-30,57,144+w*m/2,57,ink,2),61);
      }
      case 'frames': {
        const total=a+b,each=(i,x,y)=>box(x,y,22,21,i<a?mint:i<total?white:ice)+
          (i<total?dot(x+11,y+10,5,i<a?ink:white):'')+
          (!c&&i<a?line(x+4,y+17,x+18,y+4,ink,2.2):'');
        return picture(label(19,36,c?'+':'−',21)+repeat(20,i=>each(i,38+(i%10)*23,5+Math.floor(i/10)*24)),55);
      }
      case 'groups': {
        if(!c) return picture(box(12,5,264,26,ice,3)+label(144,24,a*b,18)+
          repeat(a,j=>box(12+j*264/a,34,264/a,25)+label(12+(j+.5)*264/a,52,'?',15)),62);
        const w=Math.min(23,224/b),h=Math.min(14,61/a);
        return picture(repeat(a,i=>repeat(b,j=>dot(144+(j-(b-1)/2)*w,34+(i-(a-1)/2)*h,Math.min(4.7,h*.38),teal))));
      }
      case 'division':
      case 'tokens': {
        const text=v.join(' ');
        return picture(box(10,4,268,44,ice,6)+label(144,33,text,Math.min(23,Math.floor(408/text.length))),52);
      }
      case 'balance': return picture(box(27,8,100,31,ice,5)+box(161,8,100,31,ice,5)+label(77,30,a,18)+label(211,30,b,18)+
        line(18,41,270,41,ink,3)+poly([[144,41],[125,62],[163,62]],gold));
      case 'tally': return picture(single(262,[a,'×',b,'=',c],32,21),44);
      case 'sequence': {
        // The target isn't always term five. Mark any skipped terms explicitly.
        const target=scene.data[2],gap=target>5?23:0,w=(272-gap)/5;
        const table=repeat(5,i=>{
          const x=8+i*w+(i===4?gap:0),cx=x+w/2;
          return box(x,3,w,24,ice)+box(x,27,w,35)+
            label(cx,21,'#'+(i===4?target:i+1),15)+label(cx,51,i===4?'?':v[i],18);
        });
        return picture(table+(gap?label(8+4*w+gap/2,39,'…',16):''));
      }
      case 'tree': return picture(v.map((num,i)=>{
        const x=80+i*128;
        return label(x,18,num,19)+line(x,23,x-31,39)+line(x,23,x+31,39)+
          [-31,31].map(dx=>box(x+dx-16,39,32,24,white,3)+label(x+dx,57,'?',16)).join('');
      }).join(''));
      case 'ratio': return picture(repeat(4,i=>box(67+(i%2)*77,3+31*Math.floor(i/2),77,31,i<2?ice:white)+
        label(105+(i%2)*77,24+31*Math.floor(i/2),v[i],18)));
      case 'hundred': return picture(repeat(10,i=>ribbons(11,5+5.6*i,133,5.6,10,Math.min(10,Math.max(0,a-i*10))))+
        label(209,40,describe,18));
      case 'clock': {
        const pos=(unit,r)=>[112+Math.sin(2*Math.PI*unit)*r,34-Math.cos(2*Math.PI*unit)*r];
        return picture(dot(112,34,31,white)+repeat(60,j=>line(...pos(j/60,j%5===0?24:28),...pos(j/60,30),ink,j%5===0?1.7:.75))+
          line(112,34,...pos((a*60+b)/720,15),ink,3)+line(112,34,...pos(b/60,25),teal,1.6)+dot(112,34,1.8,ink)+label(208,39,describe,17));
      }
      case 'timeline':return picture(line(36,19,252,19)+dot(36,19,5,teal)+dot(252,19,5,teal)+
        label(36,46,a,16)+label(252,46,b,16)+label(144,46,'? min'),52);
      case 'cash':return picture(v.map((text,i)=>{
        const w=270/v.length,x=9+i*w;
        return box(x+2,8,w-4,36,i===0?ice:white,4)+label(x+w/2,32,text,17);
      }).join(''),51);
      case 'poly':return picture(v.map((n,i)=>{
        const x=v.length===1?144:87+114*i;
        return poly(Array.from({length:n},(_,j)=>{
          const radius=v.length===2&&i===1&&j!==0?22:30;
          return [x+radius*Math.sin(2*Math.PI*j/n),34-radius*Math.cos(2*Math.PI*j/n)];
        }));
      }).join(''));
      case 'edge':
        return picture(poly([[61,8],[227,8],[227,55],...(c?[[164,55],[164,34],[61,34]]:[[61,55]])])+
          label(147,25,a,15)+label(246,36,b,15)+(c?label(101,51,c,15)+label(149,51,d,14):''));
      case 'mirror': return picture(line(48,23,240,23)+dot(48,23,6,teal)+dot(240,23,6,white)+
        repeat(4,i=>line(144,1+10*i,144,6+10*i,ink,1.4))+label(b?95:144,b?45:62,b?a:2*a,17));
      case 'height': {
        const pts=d===0?[[74,53],[226,53],[113,9]]:d===1?[[48,53],[217,53],[244,9],[75,9]]:[[42,53],[246,53],[206,9],[99,9]];
        const x=pts[pts.length-1][0];
        return picture(poly(pts)+line(x,9,x,53,teal)+line(x,45,x+8,45)+line(x+8,45,x+8,53)+
          label(147,49,a,14)+label(x+13,28,c,14)+(d===2?label(158,23,b,14):''));
      }
      case 'angle': {
        const rad=a*Math.PI/180;
        return picture(line(98,54,151,54,ink,2)+line(98,54,98+48*Math.cos(rad),54-48*Math.sin(rad),ink,2)+label(213,39,a+'°',21));
      }
      case 'triangle': {
        const scale=50/Math.max(a,b,c), x=(a*a+b*b-c*c)/(2*a),y=Math.sqrt(b*b-x*x);
        const left=144-a*scale/2, peak=left+x*scale;
        return picture(poly([[left,49],[left+a*scale,49],[peak,49-y*scale]])+label(144,64,a,15)+label(left-13,28,b,15)+label(left+a*scale+13,28,c,15));
      }
      case 'circle':return picture(dot(121,34,31,ice)+dot(121,34,2,ink)+line(121,34,152,34)+label(187,40,'r = '+a));
      case 'solid': {
        const form=d?box(95,14,84,36,ice)+
          '<ellipse cx="137" cy="50" rx="42" ry="10" fill="'+ice+'" stroke="'+ink+'"/><ellipse cx="137" cy="14" rx="42" ry="10" fill="white" stroke="'+ink+'"/>'+
          line(137,14,179,14)+label(213,19,'r = '+a,15)+label(204,51,'h = '+c,15):
          poly([[87,19],[163,19],[163,48],[87,48]])+poly([[87,19],[115,5],[191,5],[163,19]],white)+
          poly([[163,19],[191,5],[191,34],[163,48]],mint)+label(122,64,a,15)+label(190,52,b,15)+label(70,38,c,15);
        return picture(form);
      }
      case 'moves': {
        const shape=(x,text)=>poly([[x,38],[x+18,8],[x+40,38]])+dot(x,38,3.2,teal)+label(x+14,58,'A: '+text,15);
        return picture(shape(24,a)+line(80,27,198,27)+poly([[198,27],[189,23],[189,31]],ink)+label(135,18,b)+
          (c?line(197,43,95,43)+poly([[94,43],[103,39],[103,47]],ink)+label(146,62,c):'')+shape(222,'?'));
      }
      case 'coordinate': {
        const sx=x=>144+x*11,sy=y=>34-y*5.65;
        return picture(repeat(11,j=>line(sx(j-5),sy(-5),sx(j-5),sy(5),j===5?ink:'#8aa6a2',j===5?1.6:.8)+
          line(sx(-5),sy(j-5),sx(5),sy(j-5),j===5?ink:'#8aa6a2',j===5?1.6:.8))+
          label(230,39,'x',16)+label(228,14,'y ↑',13)+dot(sx(a),sy(b),3.7,teal)+
          label(72,39,'−5',13)+label(211,39,'5',13)+label(73,12,'5',12)+label(73,65,'−5',12));
      }
      case 'graph': {
        const y=n=>54-n*5;
        const axes=repeat(4,j=>line(40,y(j*2+1),251,y(j*2+1),'#b6cbc7',.7))+repeat(5,j=>line(40,y(j*2),251,y(j*2),'#8aa6a2',1)+label(22,y(j*2)+4,j*2*s,12));
        if(k===6) return picture(axes+line(65,y(c),111,y(a))+line(111,y(a),165,y(b))+line(165,y(b),218,y(d))+
          [c,a,b,d].map((n,j)=>dot([65,111,165,218][j],y(n),3,teal)).join('')+label(111,66,'A',13)+label(165,66,'B',13));
        const bar=(x,n,fill)=>box(x-14,y(n),28,54-y(n),fill);
        return picture(axes+bar(83,a,mint)+bar(k===4?195:115,b,gold)+label(83,66,'A',13)+label(k===4?195:115,66,'B',13)+
          (k===5?bar(173,c,mint)+bar(205,d,gold):''));
      }
      case 'pie': {
        const t=b*Math.PI/50;
        return picture(dot(91,34,30,white)+'<path d="M91 34V4A30 30 0 '+(b>50?1:0)+' 1 '+(91+30*Math.sin(t))+' '+(34-30*Math.cos(t))+'Z" fill="'+mint+'" stroke="'+ink+'"/>'+
          label(188,41,b+'% × '+a,18));
      }
      case 'event':return picture(box(18,3,252,28,ice)+box(18,31,252,31)+line(144,3,144,62)+
        single(252,[a[lang],b[lang]],23,15)+single(252,[c,d],52,18));
      default: throw Error('Unknown lesson visual: '+view);
    }
  }

  function adaptLesson(q,i) {
    const phase=[L('Read the model','그림을 살펴봐요','図を読もう','读图示'),
      L('Try it yourself','스스로 풀어요','自分で解こう','自己试一试'),explain][Math.floor(i/2)];
    return item(q,q.scene.caption,q.scene,phase,'write',i>=4?{style:'lines',
      prompt:L('How did you decide?', '어떻게 구했나요?', 'どう考えたのかな？','你是怎么想的？')}:undefined);
  }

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
    if (v.kind==='lesson') return lessonModel(v,lang);
    if (v.kind==='bars') {
      const desc=L('Top: @0 of @1 shaded. Bottom: @2 of @3 shaded.','위 @1칸 중 @0칸, 아래 @3칸 중 @2칸이 칠해져 있어요.',
        '上は@1ますのうち@0ます、下は@3ますのうち@2ますがぬってあります。','上条@1格中涂了@0格，下条@3格中涂了@2格。');
      return xml(say(desc,...v.top,...v.bottom),strip(v.top,6)+strip(v.bottom,39));
    }
    if (v.kind==='whole-bars') {
      const {d,filled,total}=v;
      const width=(278-(total-1)*6)/total, step=width/d;
      const words=L('@0 equal bars, @1 parts per bar. @2 parts shaded in order.',
        '같은 크기의 막대 @0개가 각각 @1칸으로 나뉘고, 왼쪽부터 @2칸이 칠해져 있어요.',
        '同じ長さの棒@0本がそれぞれ@1等分され、左から@2区画ぬってあります。',
        '@0根等长的条，每根分成@1份，从左起涂了@2份。');
      return xml(say(words,total,d,filled),repeat(total,k=>{
        const x=5+k*(width+6), shaded=Math.max(0,Math.min(d,filled-k*d));
        return box(x,8,width,32)+(shaded?box(x,8,shaded*step,32,mint):'')+
          repeat(d-1,j=>line(x+(j+1)*step,8,x+(j+1)*step,40,ink,1.1))+
          repeat(shaded,j=>line(x+(j+.2)*step,35,x+(j+.8)*step,13,teal,1.1));
      }),48);
    }
    if (v.kind==='unit-line') {
      const {start,d,mark}=v;
      const base=say(L('@0 to @1 in @2 equal steps.', '@0에서 @1까지 @2등분한 수직선.',
        '@0から@1まで@2等分した数直線。','从@0到@1分成@2等份的数轴。'),start,start+1,d);
      const alt=mark===null?'':say(L(' Point @0 steps after @1.', ' @1에서 오른쪽으로 @0칸에 점.',
        ' @1から右に@0目盛りの点。',' 点在@1右侧第@0格。'),mark,start);
      return xml(base+alt,line(16,20,272,20)+repeat(d+1,j=>{
        const x=16+256*j/d, h=j===0||j===d ? 11 : 7;
        return line(x,20-h,x,20+h)+ (j===mark ? dot(x,20,6,teal) : '');
      })+label(16,49,start)+label(272,49,start+1),55);
    }
    if (v.kind==='mixed-equation') {
      const {whole,numerator,d,other}=v;
      const abb=q.visual.other===null, x=abb?66:176;
      const mark=whole===null?box(x-17,20,34,28,white,4,teal):label(x,43,whole,25);
      const lhs=(whole??'?')+' '+(numerator??'?')+'/'+d, rhs=(other??'?')+'/'+d;
      return xml(abb?lhs+' = '+rhs:rhs+' = '+lhs,mark+stack(x+43,numerator,d)+
        label(144,42,'=',24)+stack(abb?202:86,other,d));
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
    if(v.kind==="primary") return primaryDiagram(v,lang);
    return otherModel(v,lang,say);
  }
  function generate(id,level='standard',set=1) {
    const base=window.JIYU_VARIANTS.generate(id,'choose',level,set);
    if (id==='g5-fractions') return fractions(level,set);
    if (base[0]?.scene?.kind==='lesson') return base.map(adaptLesson);
    if(base[0]?.primary) return base.map(q=>{
      const v=q.primary;
      return item(q,v.visualCue||v.cue,v,v.section,v.choice?"choose":"write",v.followUp);
    });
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
      case 'g6-mixed': {
        const {w,r,d}=q.parts, n=w*d+r;
        const names=[model,L('Draw the amount','양을 그림으로 나타내요','図に表そう','画一画'),explain];
        const bars=filled=>({kind:'whole-bars',total:w+1,d,filled});
        const track=mark=>({kind:'unit-line',start:w,d,mark});
        const mixed=(whole,numerator,other)=>({kind:'mixed-equation',whole,numerator,d,other});
        const converted=mixed(w,r,n);
        const amount=n+'/'+d, value=w+' '+r+'/'+d;
        if(i===0) return make(L('One bar is one whole. Write the shaded amount as a mixed number.',
          '막대 하나가 1이에요. 칠한 양을 대분수로 써요.','棒1本が1です。ぬった量を帯分数で書こう。','每条表示1。用带分数写出涂色的量。'),
          bars(n),names[0]);
        if(i===1) return make(L('Write the point as an improper fraction.', '점이 나타내는 수를 가분수로 써요.',
          '点が表す数を仮分数で書こう。','用假分数写出这个点表示的数。'),track(r),names[0]);
        if(i===2) {
          const ask=fmt(L('Shade @0. Write it as a mixed number.', '@0만큼 칠하고 대분수로 써요.',
            '@0の分をぬり、帯分数で書こう。','涂出 @0，再写成带分数。'),amount);
          return {...make(ask,bars(0),names[1]),onlinePrompt:q.prompt,visualSolution:bars(n)};
        }
        if(i===3) {
          const ask=fmt(L('Mark @0. Write it as an improper fraction.', '@0 위치에 점을 찍고 가분수로 써요.',
            '@0に点を打ち、仮分数で書こう。','标出 @0，再写成假分数。'),value);
          return {...make(ask,track(null),names[1]),onlinePrompt:q.prompt,visualSolution:track(r)};
        }
        if(i===4) return {...item(q,L('Complete the mixed number.','대분수를 완성해요.','帯分数を完成させよう。','补全带分数。'),
          mixed(null,null,n),names[2],'embedded',follow(S(n+' = '+w+' × '+d+' + '+r+'.'),
            L('Show how you grouped the pieces.', '어떻게 묶었는지 식으로 써요.', 'どうまとめたか式で示そう。','用算式说明你是怎样分组的。'))),
          visualSolution:converted};
        return {...item(q,L('Complete the improper fraction.','가분수를 완성해요.','仮分数を完成させよう。','补全假分数。'),
          mixed(w,r,null),names[2],'embedded'),
          onlinePrompt:q.prompt, visualSolution:converted,
          followUp:follow(S(w+' × '+d+' = '+(w*d)+'.'),L('How many parts make up the whole units?',
            '자연수 부분은 몇 조각인가요?', '整数部分は何こ分かな？','整数部分一共有多少份？'))};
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
  // Primary models use strokes, not colour alone. Each SVG has a text equivalent.
  function primaryDiagram(v,lang) {
    const {a,b,row,desc}=v;
    const card=(body,h=68)=>xml(desc[lang],body,h);
    const path=(d,fill=ice,w=1.8)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="'+w+'"/>';
    const group=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
    const ellipse=(y,fill)=>'<ellipse cx="0" cy="'+y+'" rx="18" ry="6" stroke="'+ink+'" fill="'+fill+'"/>';
    const dash=d=>'<path d="'+d+'" fill="none" stroke="'+ink+'" stroke-dasharray="3 3"/>';
    const token=(t,x,y,s=1)=>{
      const body=t==="●"?dot(0,0,10,mint):t==="▲"?path("M0 -11L11 9H-11Z",white):
        t==="■"?box(-9,-9,18,18,gold):label(0,7,t,23);
      return group(x,y,s,body);
    };
    function form(j) {
      if (j===0) return dot(0,0,21,ice);
      if (j===1) return path("M0 -23L24 18H-24Z");
      if (j===2) return box(-19,-19,38,38,ice);
      if (j===3) return box(-28,-15,56,30,ice);
      if (j===4) return dot(0,0,22,ice)+path("M-22 0Q0 16 22 0","none",1.3)+dash("M-22 0Q0 -16 22 0");
      if (j===5) return path("M-18 -17V17C-18 25 18 25 18 17V-17Z")+ellipse(-17,white)+dash("M-18 17Q0 5 18 17");
      if (j===7) return path("M0 -25L-18 16C-18 25 18 25 18 16Z")+dash("M-18 16Q0 3 18 16");
      if (j===9) return path("M-25 20L-10 -11L16 -23L31 8L5 20Z")+path("M-10 -11L5 20L31 8L16 -23Z",mint)+dash("M-25 20L1 8L31 8M1 8L16 -23");
      if (j===10) return path("M0 -25L-29 20H14L29 5Z")+path("M0 -25L14 20L29 5Z",mint)+dash("M-29 20L-14 5H29M-14 5L0 -25");
      const w=j===6?34:52,h=j===6?34:24,x=-w/2-6,y=-h/2+6;
      return box(x,y,w,h,ice)+path("M"+x+" "+y+"l12 -12h"+w+"l-12 12Z",white)+
        path("M"+(x+w)+" "+y+"l12 -12v"+h+"l-12 12Z",mint)+dash("M"+(x+12)+" "+(y-12)+"v"+h+"h"+w+"M"+(x+12)+" "+(y+h-12)+"l-12 12");
    }
    switch(v.type) {
      case "graph": case "compare": {
        if(v.table) return card(["X","Y"].map((l,i)=>box(46+98*i,4,98,28,ice)+box(46+98*i,32,98,31)+label(95+98*i,24,l)+label(95+98*i,54,[a,b][i])).join(""));
        const shape=(i,n)=>{
          const y=i*31+18;
          const t=label(18,y+6,i?"Y":"X");
          if(v.type==="compare"){
            if(v.attr===0) return t+repeat(n,j=>box(38+32*j,y-11,32,22,j%2?ice:mint,1));
            if(v.attr===1) return t+repeat(n,j=>group(52+j*34,y,0.9,dot(0,-7,5,white)+path("M-9 -4H9L13 11H-13Z",mint)));
            return t+repeat(n,j=>group(52+j*34,y,1,path("M-12 -10H12L8 10H-8Z",ice)+line(-8,-5,8,-5,teal,2)));
          }
          if(v.bar) return t+repeat(n,j=>box(38+j*23,y-10,23,20,i?ice:mint)+line(42+j*23,y+7,56+j*23,y-7,ink,1));
          return t+repeat(n,j=>token(i?"▲":"●",49+j*23,y,0.88));
        };
        return card(line(33,3,33,64,ink,2)+shape(0,a)+shape(1,b));
      }
      case "bag": case "symbols": {
        const w=Math.min(35,264/row.length);
        return card((v.type==="bag"?box(4,4,280,46,ice,18):"")+row.map((t,i)=>{
          const x=144+(i-(row.length-1)/2)*w;
          return (v.type==="bag"||t==="?"?box(x-w*.44,12,w*.88,30,white,4):"")+token(t,x,27,Math.min(1,w/28));
        }).join(""),54);
      }
      case "coin": {
        const t=desc[lang], w=Math.max(44,Math.min(220,t.length*16+28));
        return card(dot(144,33,30,'#fff0ca')+dot(144,33,24,'#fff0ca')+box(144-w/2,18,w,30,white,5,teal)+label(144,39,t,18));
      }
      case "cash": {
        const w=Math.min(54,282/v.parts.length);
        return card(v.parts.map((n,i)=>{
          const x=144+(i-(v.parts.length-1)/2)*w;
          const bill=v.dollars&&n>=5;
          return (bill?box(x-w*.46,7,w*.92,46,ice,3)+box(x-w*.4,12,w*.8,36,white,1,teal):
            dot(x,30,w*.43,n===2?gold:ice)+dot(x,30,w*.37,white,teal))+
            label(x,35,v.dollars?"$"+n:n+"¢",n>=10?15:17);
        }).join(""),60);
      }
      case "sort": case "match": return card(row.map((j,i)=>label(11+96*i,40,"XYZ"[i])+
        group(53+96*i,33,v.large && !v.large[i] ? .54 : .96,form(j))).join(""));
      case "solid": return card(repeat(v.count,i=>group(144+(i-(v.count-1)/2)*88,33,1.15,form(v.j))));
      case "pair":
        return card([a,b].map((n,i)=>{
          const x=i*136+76;
          return group(x,33,1,v.unit==="g"?dot(0,-18,10,white)+path("M-36 -13H36L47 26H-47Z"):path("M-42 -26H42L36 25H-36Z")+line(-37,-12,37,-12,teal,3))+
            label(x,44,n+" "+v.unit,18);
        }).join(""));
      case "ruler": {
        const dx=244/v.n;
        if(!v.unit) {
          const w=Math.min(dx,[26,36,17][v.shape]), x=144-v.n*w/2;
          return card(box(x,4,w*v.n,16,mint,4)+repeat(v.n,i=>box(x+i*w,25,w,25,ice,2)+dot(x+i*w+w/2,37,5,white,teal)),56);
        }
        return card(box(22,5,244,15,mint,3)+line(22,27,266,27)+repeat(v.n+1,i=>{
          const x=22+i*dx;
          return line(x,22,x,37)+(!i||i===v.n?label(x,55,a+i*v.step,16):"");
        })+label(144,55,v.unit,16),62);
      }
      default: return morePrimary(v,lang);
    }
  }
  function morePrimary(v,lang) {
    const alt=v.desc[lang];
    const {n,a,g,parts,row,seq}=v;
    const tile=(x,y,n,w=42)=>box(x-w/2,y-18,w,36,n==="?"?white:ice,5,n==="?"?teal:ink)+label(x,y+7,n,20);
    const equation=(seq,add)=>seq.map((n,i)=>tile(43+i*100,31,n,65)+
      (i<2?label(93+i*100,38,i===0?add?"+":"−":"=",20):"")).join("");
    switch(v.type){
      case "join":{
        if(!v.pic) return xml(alt,equation(v.left?["?",a,n]:[a,"?",n],true),63);
        const cols=Math.min(5,n), h=n>5?66:39;
        return xml(alt,repeat(n,j=>{
          const r=Math.floor(j/cols),c=j%cols,x=144-14*cols+c*28;
          return box(x,4+r*28,28,28)+((v.left?j>=n-a:j<a)?dot(x+14,18+r*28,9,mint):"");
        }),h);
      }
      case "change":{
        if(g>1)return xml(alt,equation(v.vals,v.add),63);
        const [start,k,end]=v.vals;
        const cells=repeat(start,i=>{
          const x=18+(i%10)*16,y=16+Math.floor(i/10)*20;
          return dot(x,y,6.2,mint);
        });
        return xml(alt,cells+label(92,62,start,17)+label(186,33,v.add?"+":"−",20)+tile(213,26,k,32)+
          label(239,33,"=",19)+tile(264,26,end,36),66);
      }
      case "weigh": {
        const pans=[v.A,v.B].map((xs,i)=>{
          const x=70+i*148;
          const content=g===0?repeat(xs[0],k=>dot(x+((k%5)-2)*18,16+Math.floor(k/5)*17,6.5,mint)):
            label(x,29,xs.join(" + "),19);
          return box(x-62,3,124,42,ice,5)+content+label(x,63,i===0?"X":"Y",17);
        });
        return xml(alt,pans.join("")+(v.symbolic?label(144,31,"?",22):""));
      }
      case "run": case "rule":{
        const dx=280/row.length;
        return xml(alt,row.map((n,i)=>tile(4+(i+.5)*dx,26,n,dx-6)).join(""),52);
      }
      case "place":{
        const dx=276/g;
        const cols=parts.map((val,i)=>{
          const place=10**(g-1-i);
          return box(6+i*dx,3,dx,26,i===v.which?gold:ice)+box(6+i*dx,29,dx,32)+
            label(6+(i+.5)*dx,22,"× "+place,15)+label(6+(i+.5)*dx,52,val/place,20);
        });
        if(g===1) return xml(alt,
          repeat(20,i=>box(28+(i%10)*23,5+Math.floor(i/10)*28,23,28)+
            (i<parts[0]+parts[1]?dot(39.5+(i%10)*23,19+Math.floor(i/10)*28,7,mint):"")));
        return xml(alt,cols.join(""));
      }
      case "benchmark":{
        return xml(alt,line(16,34,272,34,ink,2)+[0,25,50,100].map(val=>
          line(16+2.56*val,28,16+2.56*val,42)+label(16+2.56*val,58,val,15)).join("")+
          dot(16+2.56*n,34,4,mint)+label(Math.min(270,16+2.56*n),19,n,16));
      }
      case "facts":{
        const [x,y,z]=seq;
        const total=v.minus?x:z, left=v.minus?z:x;
        return xml(alt,line(144,17,82,49)+line(144,17,206,49)+
          box(119,2,50,28,ice,14)+label(144,22,total,18)+box(57,35,50,28,white,14)+
          box(181,35,50,28,white,14)+label(82,55,left,18)+label(206,55,y,18));
      }
      case "shares":{
        const dx=236/v.total;
        if(v.urn==="strip")return xml(alt,strip([n,v.total],16),54);
        if(v.urn==="buttons")return xml(alt,repeat(v.total,i=>{
          const x=26+(i+.5)*dx;
          return dot(x,26,11,i<n?mint:white)+(i<n?line(x-7,33,x+7,19,ink,2):"");
        }),54);
        return xml(alt,line(26,25,262,25)+repeat(v.total+1,i=>line(26+i*dx,20,26+i*dx,30))+
          dot(26+n*dx,25,6,teal)+label(26,47,0)+label(262,47,1),54);
      }
      case "time":{
        return xml(alt,tile(63,23,a,84)+tile(225,23,"?",84)+label(63,60,v.from[lang],16)+
          label(225,60,v.to[lang],16)+(v.guide?label(144,49,"× "+v.rate,16):"")+line(112,23,174,23)+line(165,16,174,23)+line(165,30,174,23));
      }
      default:throw Error("Unknown primary visual: "+v.type);
    }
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
