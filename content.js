// Learn with Jiyu • Original, locally generated practice. See CONTENT.md.
// Content IDs and ordering belong to this generator, not the older FN1 format.
(() => {
  "use strict";

  const L = (en, ko, ja, zh) => ({ en, ko, ja, zh });
  const S = v => L(...Array(4).fill(String(v)));
  const fill = (text, ...parts) => Object.fromEntries(Object.entries(text)
    .map(([key, str]) => [key, str.replace(/@(\d)(을|로|예요)?/g, (_, n, suffix) => {
      const x = String(parts[n]);
      if (!suffix || key !== "ko") return x + (suffix || "");
      if (suffix === "로") return x + (/[036]$/.test(x) ? "으로" : "로");
      if (/[2459]$/.test(x)) return x + (suffix === "을" ? "를" : "예요");
      return x + (suffix === "을" ? "을" : "이에요");
    })]));
  const asText = value => typeof value === "object" ? value : S(value);
  const topics = [];
  const makers = new Map();

  // Shuffle indices rather than translated text so switching language preserves responses.
  function generator(id, set) {
    let state = set >>> 0;
    for (const c of id) state = Math.imul(state ^ c.charCodeAt(0), 16777619);
    function int(lo, hi) {
      state = (state + 0x6D2B79F5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return lo + Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * (hi - lo + 1));
    }
    function mix(values) {
      const copy = values.slice();
      for (let i = copy.length - 1; i > 0; --i) {
        const j = int(0, i);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }
    function six(values) {
      // The first two sets of each ELA bank draw from disjoint halves.
      if ((values.length === 12 || values.length === 26) && set <= 2) return mix(values.filter((_, i) => (i % 2) === set - 1)).slice(0, 6);
      return mix(values).slice(0, 6);
    }
    function ask(prompt, correct, wrong1, wrong2, explanation) {
      const options = [correct, wrong1, wrong2].map(asText);
      const order = mix([0, 1, 2]);
      return {
        prompt: asText(prompt),
        choices: order.map(i => options[i]),
        answer: order.indexOf(0),
        explanation: asText(explanation)
      };
    }
    return { int, mix, six, ask, set };
  }

  function generate(id, setNumber = 1) {
    if (!makers.has(id) || !Number.isSafeInteger(setNumber) || setNumber < 1) {
      throw new RangeError("Invalid practice ID or set number");
    }
    return makers.get(id)(generator(id, setNumber));
  }
  function topic(grade, subject, key, title, example, make, workedExample) {
    const id = `g${grade}-${key}`;
    const path = subject === "ela" ? "english-language-arts" : "mathematics";
    const source = `https://curriculum.gov.bc.ca/curriculum/${path}/${grade || "k"}/core`;
    makers.set(id, make);
    topics.push({ id, grade, subject, title, example, source, questions: generate(id), ...(workedExample?{workedExample}:{}) });
  }
  const math = (grade, ...args) => topic(grade, "math", ...args);
  const ela = (grade, ...args) => topic(grade, "ela", ...args);
  const range = (lo, hi) => Array.from({length:hi-lo+1}, (_,i) => lo+i);

  math(0, "count", L("Count to 10", "10까지 세기", "10まで かぞえよう", "数到10"),
    L("How many dots?", "점이 몇 개일까요?", "てんは いくつ？", "有几个圆点？"),
    ({six, ask, mix, guided, challenge}) => six(range(challenge ? 3 : 1, guided ? 7 : 10)).map(n => {
      if (challenge) {
        const row = mix([...Array(n).fill("●"), ...Array(10-n).fill("▲")]).join("\u2009");
        return ask(fill(L("Count only dots. @0", "동그라미만 세요. @0", "まるだけ かぞえよう。@0", "只数圆点。@0"),row),
          n,n-1,n === 10 ? 8 : n+1,
          fill(L("Skip the triangles. @0 dots.", "세모는 빼고 동그라미 @0개예요.", "さんかくは とばすよ。まるは @0こ。", "不数三角形，共@0个圆点。"),n));
      }
      const dots = Array.from({length:n}, (_,i) => (i === 5 ? "  " : "") + "●").join("\u2009");
      const prompt = L(`How many?  ${dots}`, `몇 개일까요?  ${dots}`, `いくつ？  ${dots}`, `有几个？  ${dots}`);
      const steps = range(1,n).join(", ");
      return ask(prompt, n, n-1, n === 10 ? 8 : n+1,
        L(`Touch each dot once: ${steps}.`, `하나씩 짚어 봐요. ${steps}.`,
          `ひとつずつ ゆびで さそう。${steps}。`, `一个一个地点着数：${steps}。`));
    }));

  math(0, "patterns", L("Repeating shapes", "반복되는 모양", "くりかえす かたち", "图形规律"),
    S("●  ▲  ●  ▲  ?"), ({six, ask, int, guided, challenge}) => {
      const shapes = ["●", "▲", "■"];
      const bank = shapes.flatMap((a,i) => [1,2].flatMap(j => {
        const b = shapes[(i+j)%3];
        return [[a,b], [a,a,b], [a,b,b], [a,b,shapes[(i+3-j)%3]]];
      }));
      const units = guided ? bank.filter(u=>u.length === 2)
        : challenge ? bank.filter(u=>u.length === 3) : bank;
      return six(units).map(unit => {
        if (challenge) {
          const row = [...unit,...unit,...unit], k = int(3,5);
          const missing = row[k];
          row[k] = "?";
          const [x,y] = shapes.filter(v => v !== missing);
          return ask(row.join(" "),missing,x,y,fill(
            L("Repeat @0. Fill in @1.", "@0 순서대로 빈자리에 @1 모양을 넣어요.",
              "「@0」を くりかえすと、こたえは @1。","按“@0”重复，空缺处填@1。"),unit.join(" "),missing));
        }
        const sequence = (guided && int(0,1) ? [...unit,...unit,...unit] : [...unit,...unit]).join("  ");
        const [x,y] = shapes.filter(v => v !== unit[0]);
        return ask(`${sequence}  ?`,unit[0],x,y, fill(
          L("Repeat @0. Start again with @1.", "@0 순서가 반복돼요. 다시 @1부터 시작해요.",
            "「@0」を くりかえそう。つぎは @1。", "按“@0”重复，下一个是@1。"), unit.join(" "), unit[0]));
      });
    });

  math(1, "add", L("Add to 20", "20까지의 덧셈", "20までの たしざん", "20以内的加法"),
    S("8 + 4 = ?"), ({six, int, ask, guided, challenge}) => {
      // Challenge bridges ten; both facts still stay within 20.
      const starts = guided ? range(1,8) : challenge ? range(3,9) : range(5,17);
      return six(starts).map(a => {
        const b = guided ? int(1,Math.min(3,10-a)) : challenge ? int(11-a,9) : int(2,Math.min(7,20-a));
        const n = a+b;
        const steps = range(a+1,n).join(", ");
        return ask(`${a} + ${b} = ?`, n, n-1, n === 20 ? n-2 : n+1, fill(
          L("Count on @1 from @0: @2.", "@0에서 @1만큼 더 세요. @2.",
            "@0から @1つ すすもう。@2。", "从@0往后数@1个数：@2。"), a,b,steps));
      });
    });

  math(1, "subtract", L("Subtract within 20", "20까지의 뺄셈", "20までの ひきざん", "20以内的减法"),
    S("13 − 5 = ?"), ({six, int, ask, guided, challenge}) => {
      const starts = guided ? range(3,10) : challenge ? range(11,18) : range(7,20);
      return six(starts).map(a => {
        const b = guided ? int(1,Math.min(a-1,3)) : challenge ? int(a-9,9) : int(2,6);
        const n = a-b;
        return ask(`${a} − ${b} = ?`, n, n-1, n+1, fill(
          L("Count back @1 from @0: @2.", "@0에서 @1만큼 거꾸로 세요. @2.",
            "@0から @1つ もどろう。@2。", "从@0倒着数@1个数：@2。"), a,b,range(n,a-1).reverse().join(", ")));
      });
    });

  // Primary practice shares one model between the text, picture and check forms.
  // Record only problem data here; the answer and distractors are shuffled by ask().
  function installPrimaryMath() {
    const tx = s => typeof s === "object" ? s : String(s).includes("|") ? L(...s.split("|")) : S(s);
    const fmt = (s,...args) => L(...["en","ko","ja","zh"].map(lang =>
      tx(s)[lang].replace(/@(\d)/g, (_,i)=>tx(args[i])[lang])));
    const tally = (n,t) => t.repeat(n);
    const near = (n, step=1) => [n, n+step, n<step ? n+step*2 : n-step];
    const sections = [
      "Read the picture|그림을 살펴봐요|絵を見よう|看图",
      "Look for a clue|단서를 찾아요|手がかりを探そう|找线索",
      "Try it yourself|스스로 풀어요|自分でやってみよう|自己试一试"
    ].map(tx);
    const letters = ["X","Y","Z"];
    const signs = ["●","▲","■"];
    function register(g,key,title,example,model,goal,make) {
      const generate = rng => {
        const level = rng.guided ? 0 : rng.challenge ? 2 : 1;
        const seen = new Set();
        const positions = key==="shapes" ? rng.mix([0,1,2,0,1,2]) : [];
        return range(0,5).map(i=>{
          for (let attempt=0;attempt<150;attempt++) {
            const pick = a=>a[rng.int(0,a.length-1)];
            const r = make({g,i,level,easy:level===0,hard:level===2,pick,position:positions[i],...rng});
            const prompt = fmt("@0  @1",r.cue,r.desc);
            if (seen.has(prompt.en)) continue;
            seen.add(prompt.en);
            const [a,b,c] = r.answers.map(tx);
            const result = rng.ask(prompt,a,b,c,tx(r.work));
            const {answers,work,...model} = r;
            result.primary = { ...model, kind:"primary", desc:tx(r.desc), cue:tx(r.cue),
              section:sections[Math.floor(i/2)] };
            return result;
          }
          throw Error("Insufficient practice variation: "+key);
        });
      };
      math(g,key,tx(title),tx(example),generate,{model:tx(model),goal:tx(goal)});
    }
    const fillGap = "Find the missing number.|빈칸에 넣을 수는?|空らんの数は？|填入缺少的数。";
    const pairCompare = ["X","Y","Same|같아요|同じ|相同"];
    const select = (xs,index) => [xs[index],...xs.filter((_,j)=>index!==j)];
    const compare = (a,b) => a>b ? 0 : a<b ? 1 : 2;
    const cmpSign = (a,b) => a>b ? ">" : a<b ? "<" : "=";
    const show = (a,b)=>a+" "+cmpSign(a,b)+" "+b;
    const words = (n,unit) => n+" "+unit;
    const steps = (a,b)=>a+(b<0?" − ":" + ")+Math.abs(b)+" = "+(a+b);

    for (const g of range(0,3)) {
      const graphTitle = [
        "Picture graphs|그림그래프|絵グラフ|象形图",
        "One object, one vote|한 개가 한 표예요|1つで1票|一物一票",
        "Graphing with symbols|기호로 나타낸 그래프|記号のグラフ|符号统计图",
        "Tables and bar graphs|표와 막대그래프|表と棒グラフ|表格与条形图"
      ];
      register(g,"graphs",graphTitle[g],"X: ●●●   Y: ▲▲","X: ●●●   Y: ▲▲   →   3 > 2",
        "One mark stands for one object.|표시 하나는 물건 한 개예요.|印1つがもの1つを表すよ。|一个符号表示一个物品。",
        ({i,level,easy,hard,int,pick})=>{
          const max = Math.min(10,[4,5,6,8][g]+level);
          const a = int(1,max), b=int(1,max), which=i%2;
          const table=g===3 && i%2===1;
          const desc = table ? "X: "+a+"   Y: "+b : "X: "+tally(a,"●")+"   Y: "+tally(b,"▲");
          const common={type:"graph",a,b,table,bar:g>=2 && !table && i!==2,desc};
          if ((i<2 && !(g>=2 && hard)) || (easy && i>=4 && g===0)){
            const k=i<2?which:1-which, n=[a,b][k];
            return {...common,action:"value",k,cue:fmt("How many in @0?|@0에는 몇 개 있나요?|@0はいくつ？|@0有几个？",letters[k]),
              answers:near(n),work:letters[k]+": "+range(1,n).join(", ")};
          }
          if (i<4 || g===0) {
            const more=which===0;
            return {...common,action:more?"more":"fewer",choice:true,
              cue:more?"Which has more, or the same?|어디가 더 많나요? 같나요?|多いのはどっち？ 同じ？|哪组更多，还是一样多？":
                "Which has fewer, or the same?|어디가 더 적나요? 같나요?|少ないのはどっち？ 同じ？|哪组更少，还是一样多？",
              answers:select(pairCompare,more?compare(a,b):compare(b,a)),
              work:"X: "+a+"   Y: "+b+"   →   "+show(a,b)};
          }
          const total=i===4 && !hard;
          const u=Math.max(a,b),v=Math.min(a,b);
          return {...common,action:total?"total":"gap",cue:total?
              "How many in all?|모두 몇 개인가요?|合わせていくつ？|一共有几个？":
              "How many more in the larger group? Write 0 for a tie.|많은 쪽이 몇 개 더 많나요? 같으면 0이에요.|多い方は何こ多い？ 同じなら0。|较多的组多几个？一样多就填0。",
            answers:near(total?a+b:u-v),work:total?steps(a,b):steps(u,-v)};
        });

      const chanceTitle=[
        "Likely or unlikely?|일어날 것 같은 일|おこりそうかな？|很可能还是不太可能？",
        "What is more likely?|더 일어나기 쉬운 일|どちらが起こりやすい？|哪种更可能？",
        "Compare chances|가능성 비교하기|起こりやすさを比べよう|比较可能性",
        "Chance experiments|가능성 실험|確率の実験|可能性实验"
      ];
      register(g,"chance",chanceTitle[g],"● ● ● ▲ → ?",
        fmt("● ● ▲  →  @0","● more likely|●가 더 잘 나와요|●が出やすい|更可能抽到●"),
        "Pick one ticket without looking.|보지 않고 한 장 뽑아요.|見ずに1まい引こう。|不看图案，随机抽一张。",
        ({i,int,level,easy,hard,mix,pick})=>{
          const n=int(3+level,Math.min(10,5+g+level)), target=pick(signs);
          const other=pick(signs.filter(x=>x!==target));
          const always=g>0 && (i===2||i===3);
          const m=always ? pick([0,n,int(1,n-1)]) : int(1,n-1);
          const row=mix([...Array(m).fill(target),...Array(n-m).fill(other)]);
          const desc=row.join(" ");
          const bag={type:"bag",choice:true,desc,row,target,other};
          if (always) {
            const opts=["Never|절대 안 나와요|出ない|不可能","Sometimes|가끔 나와요|時々出る|有可能","Always|항상 나와요|必ず出る|一定"];
            return {...bag,action:"sure",cue:fmt("Draw a lunch ticket at random. Will you get @0?|급식표 한 장을 뽑아요. @0가 나올까요?|給食券を1まい引くと@0は出る？|随机抽一张餐券，会抽到@0吗？",target),
              answers:select(opts,m===0?0:m===n?2:1),work:fmt("@0 out of @1 tickets show @2.|@1장 중 @0장이 @2예요.|@1まいのうち@0まいが@2。|@1张中有@0张是@2。",m,n,target)};
          }
          const more=i%2===0||easy;
          const opts=[target,other,"Same|같아요|同じ|一样"];
          return {...bag,action:more?"likely":"unlikely",
            cue:more?"Draw a ticket. Which is likelier, or are they tied?|한 장 뽑아요. 어느 쪽이 더 잘 나올까요? 같나요?|1まい引くよ。出やすいのは？同じ？|随机抽一张。哪种更可能，还是一样？":
              "Draw a ticket. Which is less likely, or are they tied?|한 장 뽑아요. 어느 쪽이 덜 나올까요? 같나요?|1まい引くよ。出にくいのは？同じ？|随机抽一张。哪种可能性更小，还是一样？",
            answers:select(opts,more?compare(m,n-m):compare(n-m,m)),
            work:target+": "+m+"   "+other+": "+(n-m)+"   →   "+show(m,n-m)};
        });

      const coinTitle=["Canadian coins|캐나다 동전|カナダのコイン|加拿大硬币",
        "Coin values|동전의 가치|コインのねだん|硬币的面值","Spend or save|쓰거나 저축하기|使う・貯める|消费和储蓄",
        "Bills and coins|지폐와 동전|お札とコイン|纸币与硬币"];
      const names=["nickel","dime","quarter","loonie","toonie"];
      const values=["5¢","10¢","25¢","$1","$2"];
      const motifs=["beaver|비버|ビーバー|海狸","sailboat|범선|帆船|帆船","caribou|순록|トナカイ|驯鹿","loon|아비새|アビ|潜鸟","polar bear|북극곰|ホッキョクグマ|北极熊"];
      const cash=(x,d)=>d?"$"+x:x+"¢";
      register(g,"coins",coinTitle[g],["5¢ → ?","5¢ + 5¢","25¢ + 10¢ + 5¢","$5 + $2 + $1"][g],
        ["loonie → $1","$1 + $1 = $2","5¢ + 10¢ + 10¢ = 25¢","$10 + $5 + $1 = $16"][g],
        g===0?"Match the usual Canadian coins.|캐나다 동전을 짝지어요.|カナダのコインを見分けよう。|把常见的加拿大硬币配对。":
          "Count the value, not the number of pieces.|개수가 아니라 금액을 세어요.|枚数ではなく金額を数えよう。|数总金额，不是钱币的数量。",
        ({i,mix,int,pick,easy,hard,level})=>{
          if (g===0 || g===1 && i<2) {
            const j=int(0,4), image=g===0&&(hard?i<4:!easy?i>=4:i===5);
            const toName=image || g===0 && i%2===0;
            const clues=image?motifs:toName?values:names,answers=toName?names:values;
            const cue=image?"Which coin usually has this picture?|보통 이 그림이 있는 동전은?|ふつうこの絵があるのは？|哪种硬币通常有这个图案？":
              toName?"What is this coin called?|이 동전의 이름은?|このコインの名前は？|这枚硬币叫什么？":
              "How much is this coin worth?|이 동전의 값은?|このコインはいくら？|这枚硬币的面值是多少？";
            return {type:"coin",action:image?"motif":toName?"name":"worth",choice:true,j,desc:clues[j],cue,
              answers:[answers[j],...mix(answers.filter((_,k)=>j!==k)).slice(0,2)],
              work:fmt("@0  ·  @1  ·  @2",names[j],values[j],motifs[j])};
          }
          const dollars=g===3 || g===1 && i>=4;
          let parts;
          if (g===1) parts=Array(int(2,3+level)).fill(pick(dollars?[1,2]:[5,10]));
          if (g===2) {
            const count=int(2+level,3+level);
            parts=mix([5,pick([10,25]),...range(3,count).map(()=>pick([5,10,25]))]);
            if (parts.reduce((a,b)=>a+b)>100) parts[parts.indexOf(25)]=10;
          }
          if(g===3) {
            parts=mix([pick([5,10,20]),pick([1,2]),...range(3,int(3+level,4+level)).map(()=>pick([1,2,5,10,20]))]);
            // Five $20 bills plus a coin can otherwise exceed the $100 bound.
            if (parts.reduce((a,b)=>a+b)>100) parts[parts.indexOf(20)]=10;
          }
          const total=parts.reduce((a,b)=>a+b);
          const spend=g>=2 && (hard ? i>=2 : i>=4);
          const step=dollars?1:5;
          const out=spend?int(1,Math.floor((total-step)/step))*step:0;
          const desc=parts.map(x=>cash(x,dollars)).join(" + ");
          const net=total-out;
          return {type:"cash",action:spend?"spend":"sum",parts,dollars,out,desc,
            cue:spend?fmt("Spend @0. How much is left to save?|@0 쓰고 남는 돈은?|@0使うと、いくら残る？|花掉@0，还能存多少钱？",cash(out,dollars)):
              "What is the total value?|합계는 얼마인가요?|合わせていくら？|一共是多少钱？",
            answers:near(net,step).map(x=>cash(x,dollars)),
            work:desc+" = "+cash(total,dollars)+(out?"; "+cash(total,dollars)+" − "+cash(out,dollars)+" = "+cash(net,dollars):"")};
        });
    }

    const forms = ["circle|동그라미|丸|圆形","triangle|세모|三角形|三角形","square|정사각형|正方形|正方形",
      "long rectangle|긴 직사각형|細長い長方形|长方形","ball|공|ボール|球","can|캔|缶|罐子","cube|정육면체|立方体|正方体","cone|원뿔|円すい|圆锥",
      "box|상자|箱|盒子","triangular prism|삼각기둥|三角柱|三棱柱","square pyramid|사각뿔|四角すい|四棱锥"];
    for (const g of range(0,3)) {
      const geoTitles=["Sort by one feature|한 가지 특징으로 분류하기|1つの特徴で分けよう|按一个特征分类",
        "Compare shapes and objects|모양과 물체 비교|形と物を比べよう|比较图形和物体",
        "Sides and flat faces|변과 평평한 면|辺と平らな面|边和面","Build solid shapes|입체도형 만들기|立体を組み立てよう|搭建立体图形"];
      register(g,g===3?"solids":"shapes",geoTitles[g],
        g===3?"Cube: how many faces?|정육면체의 면은 몇 개?|立方体の面はいくつ？|正方体有几个面？":"○   △   □",
        g===3?"cube → 8 corners|정육면체 → 꼭짓점 8개|立方体 → 頂点8つ|正方体 → 8个顶点":"△ → 3",
        g===3?"Count hidden edges too. Try building the model.|안 보이는 모서리도 세고 모형을 만들어 봐요.|かくれた辺も数え、模型を組み立てよう。|别漏掉看不见的棱。试着搭模型。":
          "Trace a shape. Look for corners and curves.|모양을 따라가며 모서리와 곡선을 찾아요.|形をなぞり、かどや曲がった線を探そう。|描一遍图形，找出角和曲线。",
        ({i,level,easy,hard,int,mix,pick,position:k})=>{
          if(g===3){
            const j=pick(easy?[6,8,9]:[6,8,9,10]);
            const feature=i<2?0:i<4?1:2;
            const sizes={6:[6,8,12],8:[6,8,12],9:[5,6,9],10:[5,5,8]}[j];
            const cues=["How many flat faces?|평평한 면은 몇 개인가요?|平らな面はいくつ？|有几个平面？",
              "How many vertices?|꼭짓점은 몇 개인가요?|頂点はいくつ？|有几个顶点？",
              "How many edges in all?|모서리는 모두 몇 개인가요?|辺は全部で何本？|一共有几条棱？"];
            const sums={6:["2 + 4 = 6","4 + 4 = 8","4 + 4 + 4 = 12"],8:["2 + 4 = 6","4 + 4 = 8","4 + 4 + 4 = 12"],
              9:["2 + 3 = 5","3 + 3 = 6","3 + 3 + 3 = 9"],10:["1 + 4 = 5","4 + 1 = 5","4 + 4 = 8"]}[j];
            const count=hard&&i%2===1?2:1;
            return {type:"solid",j,feature,count,
              cue:cues[feature],desc:count===1?forms[j]:fmt("2 × @0",forms[j]),
              answers:near(sizes[feature]*count),work:sums[feature]+(count===2?"; 2 × "+sizes[feature]+" = "+(sizes[feature]*count):""),
              ...i===5?{followUp:{style:"draw",prompt:tx("Sketch the shape. Mark one edge.|모양을 그리고 모서리 하나를 표시해요.|立体をかいて、辺を1本示そう。|画出立体图，标出一条棱。"),
                sample:tx("An edge joins two vertices along a face.|면 위에서 두 꼭짓점을 잇는 모서리를 찾아요.|面の上で頂点どうしを結ぶ辺を探そう。|找一条连接两个顶点的棱。")}}:{}};
          }
          if(g===2 && i>=2){
            const j=pick(i<4?[1,2,3]:[5,6,7,8]);
            const n=[0,3,4,4,0,2,6,1,6][j];
            const cue=i<4?"Count the straight sides.|곧은 변은 몇 개인가요?|直線の辺は何本？|有几条直边？":
              "How many flat faces?|평평한 면은 몇 개인가요?|平らな面はいくつ？|有几个平面？";
            const many=hard?int(2,3):1;
            return {type:"solid",j,count:many,feature:i<4?"sides":"flat",desc:fmt("@0 × @1",many,forms[j]),
              cue,answers:near(n*many),work:fmt("Each: @0. @1|하나에 @0개. @1|1つあたり@0。@1|每个有@0个。@1",n,many+" × "+n+" = "+(n*many))};
          }
          // Compare two attributes. Each distractor matches just one clue.
          if (g===2 || (g===1 && (hard || (!easy && i<2)))) {
            const solid=i>=3;
            const pool=solid?[4,5,6,7]:[0,1,2];
            const j=pick(pool), other=pick(pool.filter(x=>x!==j)), big=Boolean(i%2);
            const cards=mix([[j,!big],[other,big]]);
            cards.splice(k,0,[j,big]);
            const row=cards.map(c=>c[0]), large=cards.map(c=>c[1]);
            const name=(shape,size)=>fmt(size?"big @0|큰 @0|大きい@0|大@0":"small @0|작은 @0|小さい@0|小@0",forms[shape]);
            const desc=fmt("X: @0   Y: @1   Z: @2",...cards.map(([shape,size])=>name(shape,size)));
            const target=name(j,big);
            return {type:"match",choice:true,desc,row,large,j,big,
              cue:fmt("Find the @0.|찾아봐요: @0|@0を探そう。|找出@0。",target),
              answers:select(letters,k),work:fmt("@0: @1",letters[k],target)};
          }
          const rules=[
            ["Find the round shape.|둥근 모양을 찾아요.|丸い形を探そう。|找出圆形。",0,[1,2,3],"○"],
            ["Find 3 corners.|꼭짓점이 3개인 모양은?|かどが3つあるのは？|哪个有3个角？",1,[0,2,3],"△ → 3"],
            ["Find 4 equal sides.|같은 길이의 변이 4개인 것은?|同じ長さの辺が4つあるのは？|哪一个有4条等长的边？",2,[1,0,3],"□"],
            ["Which has no flat part?|평평한 곳이 없는 물체는?|平らな所がないのは？|哪个没有平面？",4,[5,6,8],"○"],
            ["Find two flat round ends.|평평하고 둥근 양 끝이 있는 것은?|平らな円が両はしにあるのは？|哪个有两个圆形底面？",5,[4,6,7,8],"○ + ○"],
            ["Find only flat faces.|평평한 면만 있는 것은?|平らな面だけでできたのは？|哪个全是平面？",6,[4,5,7],"6 □"]
          ];
          const r=hard?pick(i<3?[1,2]:[4,5]):i<2 ? (easy?i:pick([0,1,2])):i<4 ? (easy?i+1:pick([2,3,4])):pick([3,4,5]);
          const [cue,j,others,why]=rules[r], row=mix(others).slice(0,2);
          row.splice(k,0,j);
          const desc=fmt("X: @0   Y: @1   Z: @2",...row.map(x=>forms[x]));
          return {type:"sort",r,row,cue,desc,choice:true,answers:select(letters,k),work:fmt("@0: @1  ·  @2",letters[k],forms[j],why)};
        });

      const measureNames=["Longer, shorter, heavier|길이와 무게 비교|長さ・重さ比べ|比较长度和轻重",
        "Measure with blocks|블록으로 길이 재기|ブロックで測ろう|用积木测量",
        "Metres and centimetres|미터와 센티미터|メートルとセンチメートル|米和厘米",
        "Length, mass and capacity|길이·무게·들이|長さ・重さ・かさ|长度、质量和容量"];
      register(g,"measure",measureNames[g],["X: ━━    Y: ━━━","▭ ▭ ▭ → ?","2 cm → 8 cm","350 mL + 100 mL"][g],
        ["X: ━━━  Y: ━  →  X > Y","□ □ □ → 3","8 cm − 3 cm = 5 cm","500 mL + 250 mL = 750 mL"][g],
        g<2?"Start at the same line. Leave no gaps.|같은 선에서 시작해 빈틈없이 놓아요.|同じ線からすきまなく並べよう。|从同一条线开始，不留空隙。":
          "Use the same unit. Read both ends.|단위를 맞추고 양 끝을 살펴봐요.|単位をそろえて両端を見よう。|统一单位，看清两端。",
        ({i,level,easy,hard,int,pick})=>{
          if(g===0){
            const attr=i<2?0:i<4?1:2;
            const low=i%2===1;
            const a=int(1,4+level),b=int(1,4+level);
            const cue=[
              ["Which is longer, or equal?|더 긴 것은? 같나요?|長い方は？同じ？|哪个更长，还是一样？","Which is shorter, or equal?|더 짧은 것은? 같나요?|短い方は？同じ？|哪个更短，还是一样？"],
              ["Which is heavier, or equal?|더 무거운 것은? 같나요?|重い方は？同じ？|哪个更重，还是一样？","Which is lighter, or equal?|더 가벼운 것은? 같나요?|軽い方は？同じ？|哪个更轻，还是一样？"],
              ["Which holds more, or equal?|더 많이 담는 것은? 같나요?|多く入る方は？同じ？|哪个装得更多，还是一样？","Which holds less, or equal?|더 적게 담는 것은? 같나요?|少なく入る方は？同じ？|哪个装得更少，还是一样？"]
            ][attr][Number(low)];
            const desc=fmt(["Same blocks: X @0, Y @1|같은 블록: X @0, Y @1|同じ積み木：X @0、Y @1|相同积木：X @0，Y @1",
              "Equal weights: X @0, Y @1|같은 추: X @0, Y @1|同じおもり：X @0、Y @1|相同砝码：X @0，Y @1",
              "Cups to fill: X @0, Y @1|가득 채우는 컵 수: X @0, Y @1|満杯までのコップの数：X @0、Y @1|装满所需杯数：X @0，Y @1"][attr],a,b);
            return {type:"compare",a,b,attr,low,cue,desc,choice:true,
              visualCue:attr===2?fmt("Cups to fill: @0|가득 채울 때: @0|満杯までの数：@0|装满所需杯数：@0",cue):tx(cue),
              answers:select(pairCompare,low?compare(b,a):compare(a,b)),
              work:"X: "+a+"   Y: "+b+"   →   "+show(a,b)};
          }
          if(g===3 && i>=2){
            const unit=i<4?"g":"mL";
            const increment=[100,50,25][level];
            const a=int(4,Math.floor(700/increment))*increment;
            const b=int(1,Math.min(Math.floor(300/increment),a/increment-1))*increment;
            const less=i%2===1;
            const desc=words(a,unit)+"   "+words(b,unit);
            return {type:"pair",unit,a,b,less,desc,cue:less?
              "What is the difference?|차이는 얼마인가요?|差はいくら？|相差多少？":
              "What is the total?|합계는 얼마인가요?|合わせていくつ？|合计是多少？",
              answers:near(less?a-b:a+b,increment).map(x=>words(x,unit)),work:steps(a,less?-b:b)+" "+unit};
          }
          const unit=g===1?"":i%2===0?"cm":"m";
          const start=(easy&&i<4)||g===1?0:int(1,3+level);
          const step=g===3?pick(hard?[2,5,10]:[1,2]):1;
          const n=int(2,7+level*2);
          const a=start*step,b=a+n*step;
          const desc=g===1?((i<2?"□ ":i<4?"▭ ":"▯ ").repeat(n).trim()):words(a,unit)+" → "+words(b,unit);
          return {type:"ruler",a,b,unit,n,step,desc,shape:Math.floor(i/2),cue:g===1?
            "How many blocks long?|블록 몇 개 길이인가요?|ブロック何こ分の長さ？|有几块积木长？":
            "Find the length.|길이를 구해요.|長さはいくつ？|长度是多少？",
            answers:near(b-a,step).map(x=>words(x,unit).trim()),work:g===1?range(1,n).join(", "):steps(b,-a)+" "+unit};
        });
    }

    // Represent complements as part-whole models before using missing-number equations.
    for(const [g,key,title,example,model,goal] of [
      [0,"five","Make 5|5 만들기|5をつくろう|凑5","2 + ? = 5","2 + 2 + 1 = 5",
        "Fill all five spots.|다섯 칸을 모두 채워요.|5ます全部うめよう。|把五格填满。"],
      [0,"split","Break apart numbers to 10|10까지의 수 가르기|10までの数を分けよう|分解10以内的数","6 = 4 + ?","8 = 5 + 3",
        "The two parts make one whole.|두 부분을 합치면 전체가 돼요.|2つを合わせると全体になるよ。|两部分合起来是整体。"],
      [1,"ten","Make 10|10 만들기|10をつくろう|凑10","6 + ? = 10","5 + 3 + 2 = 10",
        "Find the partner that makes ten.|더해서 10이 되는 짝을 찾아요.|合わせて10になる数を探そう。|找出凑成10的另一个数。"]
    ]){
      register(g,key,title,example,model,goal,({i,int,hard,easy})=>{
        const n=key==="split"?int(4,10):g===0?5:10;
        const a=int(g?1:0,n-1), b=n-a;
        const left=i>=4 || (hard && i>1), pic=easy || i<2;
        const desc=left?"? + "+a+" = "+n:a+" + ? = "+n;
        const prompt=pic?"How many empty spots?|빈칸은 몇 개인가요?|空いたますはいくつ？|有几个空格？":fillGap;
        const distract=[b,...[b-1,b+1,b-2,b+2].filter(x=>x>=0&&x<=n).slice(0,2)];
        return {type:"join",n,a,left,pic,desc,cue:fillGap,visualCue:tx(prompt),
          answers:distract,work:left?steps(b,a):steps(a,b)};
      });
    }
    for(const g of [0,1,2,3]){
      const names=["Add or take away|더하고 덜어 내기|ふやす・へらす|添一添，拿一拿",
        "How did it change?|몇 개가 달라졌나요?|いくつ変わった？|数量的变化",
        "Represent a change|변화량 나타내기|変化を表す|表示变化量",
        "One-step equations|한 단계 덧셈·뺄셈식|たし算・ひき算の式|一步加减方程"];
      const model=["3 + 2 = 5","9 − 2 = 7","18 + 2 = 20","? + 7 = 29  →  29 − 7 = 22"][g];
      const goal=g<2?"Use counters. Say how your set changed.|물건을 옮겨 보고 어떻게 바뀌는지 말해요.|おはじきを動かして変化を話そう。|移动小物件，说说数量的变化。":
        "Check by putting your number in the gap.|빈칸에 답을 넣어 식을 확인해요.|答えを入れて式を確かめよう。|把答案代入空格检查。";
      register(g,g===3?"solve":"change",names[g],["5 − 1 = ?","4 + ? = 7","20 − ? = 14","? + 9 = 34"][g],model,goal,
        ({i,int,easy,hard,level})=>{
          const max=[[6,8,10],[10,15,20],[20,50,100],[30,100,500]][g][level];
          const add=i%2===0;
          const k=int(1,Math.min(Math.floor(max/2),[2,5,20,100][g]));
          const low=int(1,max-k),a=add?low:low+k,b=add?low+k:low;
          const pos=g===0?2:g===1?(i<4&&!hard?2:1):g===2?(easy&&i<2?2:1):i<2?2:i<4?1:0;
          const vals=[a,k,b], wanted=vals[pos];vals[pos]="?";
          const desc=vals[0]+(add?" + ":" − ")+vals[1]+" = "+vals[2];
          const cue=g<2?"Use counters. Fill the gap.|물건을 놓고 빈칸을 채워요.|おはじきで空らんをうめよう。|用小物件试一试，填空。":fillGap;
          const work=pos===0?steps(b,add?-k:k):pos===1?steps(Math.max(a,b),-Math.min(a,b)):steps(a,add?k:-k);
          return {type:"change",g,pos,add,vals,desc,cue,answers:near(wanted),work};
        });

      if(g<3){
        const label=["Balance two sets|두 무리의 수 비교|2つの数を比べよう|比较两组数量",
          "Equal or not equal?|같을까요, 다를까요?|同じ？違う？|相等还是不相等？",
          "Compare equations|식의 크기 비교|式の大きさ比べ|比较算式的大小"][g];
        register(g,"balance",label,"X: 3 + 2    Y: 5","X: 2 + 2    Y: 4    →   X = Y",
          "Compare the total on each side.|양쪽의 합을 비교해요.|両方の数を比べよう。|比较两边的总数。",
          ({i,int,level,easy,hard,pick})=>{
            const max=[[5,7,10],[10,15,20],[20,40,90]][g][level];
            const a=int(2,max-1),b=a+pick([-1,0,1]);
            const split=(n,flag)=>flag?[int(1,n),0]:[n];
            const A=split(a,g>0&&(i>=2||!easy)),B=split(b,g>0&&(i>=4||hard));
            if(A.length===2)A[1]=a-A[0];
            if(B.length===2)B[1]=b-B[0];
            const desc="X: "+A.join(" + ")+"    Y: "+B.join(" + ");
            const symbolic=g===2&&(i>=2||!easy);
            const cue=symbolic?"Compare X to Y. Which sign?|X와 Y 사이에 들어갈 기호는?|XとYの間に入る記号は？|X和Y之间填哪个符号？":
              "Which has more, or are they equal?|어느 쪽이 더 많나요? 같나요?|どっちが多い？同じ？|哪组更多，还是一样多？";
            return {type:"weigh",g,A,B,desc,cue,choice:true,symbolic,
              answers:select(symbolic?[">","<","="]:pairCompare,compare(a,b)),work:"X: "+a+"   Y: "+b+"   →   "+show(a,b)};
          });
      }
      if(g>0){
        const label=["","Numbers to 20|20까지의 수|20までの数|20以内的数","Tens and ones|십의 자리와 일의 자리|十の位と一の位|十位和个位",
          "Hundreds, tens and ones|백·십·일의 자리|百・十・一の位|百位、十位和个位"][g];
        register(g,"numbers",label,["","10 + 5 = ?","40 + 6 = ?","300 + 5 = ?"][g],
          ["","10 + 7 = 17","70 + 2 = 72","600 + 30 + 9 = 639"][g],
          "Read the place of each digit.|각 숫자의 자리를 살펴봐요.|数字の位を確かめよう。|看清每个数字所在的数位。",
          ({i,level,easy,hard,int,pick})=>{
            if(g===1&&(i>=2||hard)){
              const step=easy?1:pick([1,2,5]);
              const sign=i%2?-1:1;
              const start=int(0,20-step*3);
              const row=range(0,3).map(j=>start+(sign===1?j:3-j)*step);
              const spot=hard?int(1,2):3;
              const n=row[spot]; row[spot]="?";
              const cue=fmt("Count by @0. Fill the gap.|@0씩 세고 빈칸을 채워요.|@0ずつ数えて空らんをうめよう。|每@0个一数，填空。",step);
              return {type:"run",row,desc:row.join(", "),cue,answers:near(n,1),work:steps(row[spot-1],step*sign)};
            }
            const n=g===1?int(11,19):g===2?int(11,99):hard&&i===0?int(2,9)*100+int(1,9):int(101,999);
            const parts=[...String(n)].map((d,j)=>Number(d)*10**(String(n).length-1-j));
            const which=g===1||easy||i<2?-1:hard?int(0,g-1):(i-2)%g;
            const expected=which===-1?n:parts[which];
            const placeName=["ones|일|一|个","tens|십|十|十","hundreds|백|百|百"][g-1-which];
            const cue=which===-1?"What number is shown?|어떤 수인가요?|どの数になる？|表示哪个数？":
              fmt("What is the value of the @0 digit?|@0의 자리 숫자가 나타내는 값은?|@0の位の数字が表す数は？|@0位上的数字表示多少？",placeName);
            const desc=which===-1?parts.join(" + ")+" = ?":String(n);
            return {type:"place",g,desc,cue,which,parts,
              answers:near(expected,which<0?1:10**(g-1-which)),work:parts.join(" + ")+" = "+n+(which<0?"":"; "+String(n)[which]+" × "+10**(g-1-which)+" = "+expected)};
          });
      }
    }
    register(2,"benchmarks","Benchmarks: 25, 50, 100|기준 수 25, 50, 100|基準の数 25、50、100|基准数 25、50、100",
      "47 → 25, 50, 100?","51 → 50  (51 − 50 = 1)",
      "Find the shortest distance to a benchmark.|가장 가까운 기준 수를 찾아요.|一番近い基準の数を探そう。|找出最接近的基准数。",
      ({i,int,easy,hard,pick})=>{
        const markers=[25,50,100], base=markers[Math.floor(i/2)];
        const offset=int(1,easy?3:hard?12:8);
        const n=base+(base===100||i%2===0?-offset:offset);
        const gap=(i>=4||hard)&&i%2===0;
        const cue=gap?fmt("How far from @0?|@0에서 얼마나 떨어져 있나요?|@0との差は？|与@0相差多少？",base):
          "Which is closest: 25, 50 or 100?|25, 50, 100 중 가장 가까운 수는?|25、50、100の中で一番近いのは？|25、50、100中哪个最近？";
        return {type:"benchmark",n,base,gap,desc:String(n),cue,answers:gap?near(offset):select(markers,markers.indexOf(base)),
          work:steps(Math.max(base,n),-Math.min(n,base))};
      });
    for(const g of [2,3]){
      register(g,"facts",g===2?"Facts within 20|20까지의 기초 연산|20までの計算|20以内的口算":
        "Related facts to 20|20까지의 연산 관계|20までの計算のつながり|20以内的运算关系","7 + 8 = ?","8 + 6 = 8 + 2 + 4 = 14",
        g===2?"Make ten or use a double.|10을 만들거나 같은 수를 두 번 더해요.|10を作るか同じ数を足そう。|用凑十法或相同数相加。":
          "Use addition to check subtraction.|덧셈으로 뺄셈을 확인해요.|たし算でひき算を確かめよう。|用加法检查减法。",
        ({i,int,easy,hard})=>{
          const a=int(easy?3:6,9), b=easy?int(1,10-a):i<2?a:int(11-a,10);
          const n=a+b;
          const minus=i%2===1;
          const pos=hard?(i<3?1:0):2;
          const seq=minus?[n,b,a]:[a,b,n],ans=seq[pos];
          seq[pos]="?";
          const desc=seq[0]+(minus?" − ":" + ")+seq[1]+" = "+seq[2];
          const work=!minus&&n>10&&a!==b?a+" + "+(10-a)+" + "+(n-10)+" = "+n:steps(a,b)+"; "+steps(n,-b);
          return {type:"facts",desc,cue:fillGap,seq,minus,answers:near(ans),work};
        });
    }
    for(const g of [1,2]){
      register(g,g===1?"patterns":"repeat",g===1?
        "Repeating patterns|모양과 순서의 규칙|くり返しのきまり|重复的规律":"Pattern cores|반복 규칙과 기본 묶음|くり返すまとまり|重复单元",
        "▲ ▲ ● ▲ ? ●","■ ● ■ ● ■ → ●",
        "Spot the shortest part that repeats.|반복되는 가장 짧은 묶음을 찾아요.|くり返す一番短いまとまりを探そう。|找出最短的重复单元。",
        ({i,int,mix,easy,hard})=>{
          const [a,b,c]=mix(signs);
          const cycle=(easy&&g===1&&i<4)?[a,b]:hard?[a,b,a,c]:i%2?[a,b,c]:[a,a,b];
          const hole=easy?cycle.length*2:hard?int(0,cycle.length*2-1):int(cycle.length,cycle.length*2);
          const row=range(0,cycle.length*2).map(j=>j===hole?"?":cycle[j%cycle.length]);
          const ans=cycle[hole%cycle.length];
          return {type:"symbols",row,choice:true,desc:row.join(" "),cue:"Which shape is missing?|빈칸에 올 모양은?|空らんに入る形は？|缺少哪个图形？",
            answers:select(signs,signs.indexOf(ans)),work:fmt("Repeat @0 → @1|@0 반복 → @1|@0のくり返し → @1|重复@0 → @1",cycle.join(" "),ans)};
        });
    }
    for(const rule of [false,true]){
      register(3,rule?"rules":"patterns",rule?"Describe a pattern rule|규칙 설명하기|きまりを説明しよう|描述规律":
        "Growing and shrinking patterns|커지고 작아지는 규칙|増える・減るきまり|递增和递减规律",
        rule?"8, 12, 16 → +?":"48, 45, 42, ?","16 → 20 → 24  (+4)",
        "Compare neighbouring values.|이웃한 두 수의 차이를 찾아요.|となり合う数の差を見よう。|比较相邻两个数。",
        ({i,int,pick,easy,hard})=>{
          const d=(easy?pick([1,2,5]):hard?int(6,25):int(2,10))*(i%2?-1:1);
          const low=int(1,hard?210:40);
          const row=range(0,4).map(j=>low+Math.abs(d)*(d>0?j:4-j));
          const start=row[0], next=row[1], hole=hard?int(1,3):4;
          const n=row[hole];
          if(!rule)row[hole]="?";
          const describe=x=>fmt(x>0?"Add @0|@0씩 더해요|@0ずつ足す|每次加@0":"Subtract @0|@0씩 빼요|@0ずつ引く|每次减@0",Math.abs(x));
          return {type:rule?"rule":"run",row,desc:row.join(", "),cue:rule?
            "Which rule repeats?|어떤 규칙인가요?|どんなきまり？|规律是什么？":fillGap,choice:rule,
            answers:rule?[describe(d),describe(-d),describe(d+Math.sign(d))]:near(n),
            work:rule?steps(start,d)+"; "+steps(next,d):steps(row[hole-1],d)};
        });
    }
    register(3,"fractions","Equal shares and fractions|똑같이 나누기와 분수|等分と分数|平均分与分数",
      "■■□□ → ?","■ □ □ → 1/3","Count marked parts over all equal parts.|전체를 똑같이 나눈 뒤 표시된 부분을 세어요.|等分した中の印がついた数を数えよう。|数一数平均分的份数和标出的份数。",
      ({i,int,easy,hard})=>{
        const total=int(easy?2:hard?5:3,easy?5:hard?10:8), n=int(1,total-1);
        const urn=i<2?"strip":i<4?"buttons":"line";
        const desc=fmt(urn==="line"?"@0 of @1 equal steps from 0 to 1|0에서 1까지 @1등분 중 @0칸|0と1の間を@1等分して@0つ分|0到1平均分成@1份，走了@0份":
          urn==="buttons"?"@0 of @1 buttons marked|단추 @1개 중 @0개 표시|ボタン@1このうち@0こに印|@1颗纽扣中标出@0颗":
          "@0 of @1 equal parts marked|@1칸 중 @0칸 표시|@1等分して@0つに印|平均分成@1份，标出@0份",n,total);
        const ans=n+"/"+total;
        return {type:"shares",urn,total,n,desc,cue:urn==="line"?"What fraction is at the dot?|점이 나타내는 분수는?|点を表す分数は？|圆点表示哪个分数？":
            "Which fraction is marked?|표시된 부분을 분수로 쓰면?|印の部分を分数で表そう。|标记部分占几分之几？",
          answers:[ans,(n+1)+"/"+total,n+"/"+(total+1)],work:fmt("@0 parts out of @1 → @2|@1개 중 @0개 → @2|@1このうち@0こ → @2|@1份中的@0份 → @2",n,total,ans)};
      });
    register(3,"time","Units of time|시간의 단위|時間の単位|时间单位",
      "2 weeks → ? days|2주 → 며칠?|2週間 → 何日？|2周 → 几天？","1 week = 7 days|1주 = 7일|1週間 = 7日|1周 = 7天",
      "Connect larger units to smaller ones.|큰 시간 단위를 작은 단위로 바꿔요.|大きい時間の単位を小さくしよう。|把较大的时间单位换成较小的单位。",
      ({i,int,mix,easy,hard,pick})=>{
        const pairs=[
          ["min","s",60],["h","min",60],
          ["days|일|日|天","h",24],["weeks|주|週間|周","days|일|日|天",7],
          ["years|년|年|年","months|개월|か月|个月",12]
        ];
        const j=pick(i<2?[0,1]:i<4?[2,3]:[3,4]);
        const [big,small,rate]=pairs[j];
        const num=int(2,easy?4:hard?12:7);
        const reverse=hard&&i%2===1;
        const from=reverse?small:big,to=reverse?big:small;
        const a=reverse?num*rate:num, n=reverse?num:num*rate;
        const desc=fmt("@0 @1 → ? @2",a,from,to);
        return {type:"time",a,j,reverse,from:tx(from),to:tx(to),rate,desc,guide:easy,
          cue:easy?fmt("1 @0 = @1 @2.",j<2?big:["day|일|日|天","week|주|週間|周","year|년|年|年"][j-2],rate,small):fillGap,
          visualCue:tx(fillGap),
          answers:near(n,reverse?1:rate),work:num+" × "+rate+" = "+(num*rate)};
      });
  }
  installPrimaryMath();

  function splitSum(grade, limit, title, example) {
    math(grade,"sums",title,S(example),({six, int, ask, guided, challenge}) => {
      const min = limit/10;
      // Choose a first operand with nonzero ones for controlled regrouping.
      const bank = range(min*3,min*6).filter(a => !challenge || (a%10 >= 2 && a%10 <= 8));
      return six(bank).map((a,i) => {
        const minus = i%2 !== 0;
        const tens = guided ? min : min + 10*int(0,min/10-1);
        const ones = guided ? int(0,minus ? a%10 : 9-a%10)
          : challenge ? int(minus ? a%10+1 : 10-a%10,9) : int(1,9);
        const b = tens+ones;
        const op = minus ? "−" : "+";
        const n = minus ? a-b : a+b;
        const step = minus ? a-tens : a+tens;
        const work = `${a} ${op} ${tens} = ${step}; ${step} ${op} ${ones} = ${n}.`;
        return ask(`${a} ${op} ${b} = ?`, n, n+10, n-1, fill(
          L("Use tens first. @0", "10씩 먼저 계산해요. @0", "まず10のまとまりで計算。@0", "先算整十的部分。@0"),work));
      });
    });
  }
  splitSum(2,100,L("Add and subtract to 100","100까지의 덧셈과 뺄셈","100までのたし算とひき算","100以内的加减法"),"46 + 17 = ?");
  splitSum(3,1000,L("Three-digit sums and differences","세 자리 수의 덧셈과 뺄셈","3けたのたし算とひき算","三位数加减法"),"326 − 145 = ?");

  math(2,"sequences", L("Growing number patterns","커지는 수의 규칙","ふえる数のきまり","递增数列"),
    S("15, 20, 25, 30, ?"), ({six,int,ask,guided,challenge}) => {
      if (guided || challenge) {
        const steps = guided ? [2,5,10] : [3,4,6,7,8,9];
        const bank = steps.flatMap(step => range(1,7).map(k=>[step, guided ? 5*k : 5*k+1]));
        return six(bank).map(([step,start]) => {
          const seq = range(0,4).map(i=>start+i*step), missing = guided ? 4 : int(1,3);
          const answer = seq[missing];
          seq[missing] = "?";
          const row = seq.join(", ");
          const prompt = guided ? fill(L("Count by @0: @1", "@0씩 세요. @1", "@0ずつ かぞえよう。@1", "每次加@0：@1"),step,row) : row;
          return ask(prompt,answer,answer+step,answer-1,fill(
            L("Add @0 each time. @1 + @0 = @2.", "@0씩 더해요. @1 + @0 = @2.",
              "@0ずつふえるよ。@1 + @0 = @2。","每次加@0。@1 + @0 = @2。"),step,seq[missing-1],answer));
        });
      }
      return six(range(2,10)).map(step => {
        const start = int(1,100-5*step);
        const seq = range(0,4).map(i => start+i*step);
        return ask(seq.slice(0,4).join(", ")+", ?",seq[4],seq[4]+step,seq[4]-1,fill(
          L("Add @0 each time. @1 + @0 = @2.", "@0씩 더해요. @1 + @0 = @2.",
            "@0ずつふえるよ。@1 + @0 = @2。","每次加@0。@1 + @0 = @2。"),step,seq[3],seq[4]));
      });
    });

  math(3,"groups",L("Equal groups","같은 수씩 묶기","同じ数ずつのまとまり","每组一样多"),
    L("3 rows of 4 shells","조개껍데기 4개씩 3줄","貝がらが4こずつ3列","3排贝壳，每排4个"),
    ({six,mix,ask,guided,challenge}) => {
      if (challenge) {
        const groups = range(3,6).flatMap(a=>range(3,6).map(b=>[a,b]));
        return six(groups).map(([a,b])=>ask(fill(
          L("@0 shells in @1 equal rows. How many in each?", "조개 @0개를 @1줄에 똑같이 나눠요. 한 줄에 몇 개일까요?",
            "貝がら@0こを@1列に同じ数ずつならべるよ。1列に何こ？", "@0个贝壳平均排成@1排。每排几个？"),a*b,a),
          b,b-1,b+1,`${Array(a).fill(b).join(" + ")} = ${a*b}. ${a*b} ÷ ${a} = ${b}.`));
      }
      const scenes = mix([
        L("@0 logs, @1 seals on each. How many seals?", "통나무 @0개에 물범이 @1마리씩 있어요. 모두 몇 마리일까요?", "丸太が@0本。それぞれにアザラシが@1頭ずつ。全部で何頭？","@0根原木上各有@1只海豹。共有几只？"),
        L("@0 boats, @1 paddlers in each. How many paddlers?", "배 @0척에 @1명씩 타고 있어요. 모두 몇 명일까요?", "ボートが@0そう。それぞれに@1人ずつ。全部で何人？","@0条船，每条船上有@1人。共有几人？"),
        L("@0 rows of @1 shells. How many shells?", "조개껍데기가 @0줄로 놓여 있어요. 한 줄에 @1개씩이면 모두 몇 개일까요?", "貝がらが@0列。それぞれ@1こずつ。全部で何こ？","贝壳排成@0排，每排@1个。共有几个？"),
        L("@0 trails, @1 signs on each. How many signs?", "산책로 @0곳에 표지판이 @1개씩 있어요. 모두 몇 개일까요?", "道が@0本。道ごとにかんばんが@1まい。全部で何まい？","@0条小路，每条有@1块路牌。共有几块？"),
        L("@0 bags, @1 cones in each. How many pine cones?", "봉지 @0개에 솔방울을 @1개씩 넣어요. 모두 몇 개일까요?", "ふくろが@0つ。それぞれに松ぼっくりが@1こずつ。全部で何こ？","@0个袋子，每袋装@1个松果。共有几个？"),
        L("@0 docks, @1 gulls on each. How many gulls?", "부두 @0곳에 갈매기가 @1마리씩 있어요. 모두 몇 마리일까요?", "船着き場が@0か所。それぞれにカモメが@1羽。全部で何羽？","@0个码头，每个码头有@1只海鸥。共有几只？")
      ]);
      const pairs = range(2,guided ? 3 : 5).flatMap(a=>range(2,guided ? 5 : 6).map(b=>[a,b]));
      return six(pairs).map(([a,b],i) => ask(fill(scenes[i],a,b),a*b,a*b-b,a*b+1,
        Array(a).fill(b).join(" + ")+` = ${a} × ${b} = ${a*b}.`));
    });

  function products(grade, max, title, example) {
    math(grade,"products",title,S(example),({six,int,ask,guided,challenge}) => {
      const low = challenge ? (grade === 4 ? 62 : 107) : 11;
      const high = guided ? (grade === 4 ? 29 : 59) : challenge && grade === 5 ? 139 : max;
      const bank = range(low,high).filter(x=>challenge ? x%10 >= 5 : x%10 !== 0);
      return six(bank).map(a => {
        const b = guided ? int(2,3) : challenge ? int(6,Math.min(9,Math.floor(999/a)))
          : int(2, Math.min(grade === 4 ? 9 : 12, Math.floor(999/a)));
        const first = a-a%10, last = a%10, n = a*b;
        return ask(`${a} × ${b} = ?`,n,n-10,n+last,fill(
          L("Split @0. @1", "@0을 나눠서 곱해요. @1", "@0を分けてかけよう。@1", "把@0拆开乘。@1"),
          a,`${first} × ${b} + ${last} × ${b} = ${first*b} + ${last*b} = ${n}.`));
      });
    });
  }
  products(4,99,L("Multiply by one digit","한 자리 수로 곱하기","1けたの数をかける","乘一位数"),"26 × 4 = ?");
  products(5,199,L("Larger products","큰 수의 곱셈","大きい数のかけ算","多位数乘法"),"126 × 7 = ?");

  math(4,"divide",L("Divide by one digit","한 자리 수로 나누기","1けたの数でわる","除以一位数"),
    S("132 ÷ 6 = ?"),({six,int,ask,guided,challenge}) => {
      const quotients = guided ? range(5,15) : challenge ? range(53,98) : range(11,52);
      return six(quotients).map(n => {
        const b = guided ? int(2,4) : challenge ? int(6,9) : int(2,9);
        return ask(`${n*b} ÷ ${b} = ?`,n,n-1,n+10,fill(
          L("Multiply to check: @0 × @1 = @2.", "곱해서 확인해요. @0 × @1 = @2.",
            "かけ算で確かめよう。@0 × @1 = @2。", "用乘法验算：@0 × @1 = @2。"),n,b,n*b));
      });
    });

  math(5,"fractions",L("Equivalent fractions","크기가 같은 분수","大きさの等しい分数","相等的分数"),
    S("2/3 = ?/12"),({six,int,ask,guided,challenge}) => {
      const parts = [[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[5,6],[3,8],[5,8],[7,8]];
      return six(parts).map(([a,b],i) => {
        const k = guided ? 2 : challenge ? int(3,6) : int(2,5), n=a*k, d=b*k;
        const top = guided || i%2===0;
        if (challenge) {
          const key = top ? a : b;
          return ask(top ? `${n}/${d} = ?/${b}` : `${n}/${d} = ${a}/?`,key,key-1,key+1,fill(
            L("Divide both by @0: @1", "분자와 분모를 각각 @0로 나눠요. @1",
              "分子と分母を@0で割るよ。@1","分子和分母同时除以@0：@1"),k,`${n} ÷ ${k} = ${a}, ${d} ÷ ${k} = ${b}.`));
        }
        const answer = top ? n : d;
        return ask(top ? `${a}/${b} = ?/${d}` : `${a}/${b} = ${n}/?`,answer,answer-1,answer+1,fill(
          L("Multiply top and bottom by @0: @1", "분자와 분모에 각각 @0을 곱해요. @1",
            "分子と分母に同じ数@0をかけるよ。@1", "分子和分母同时乘@0：@1"),k,`${a} × ${k} = ${n}, ${b} × ${k} = ${d}.`));
      });
    });

  math(5,"area",L("Area and perimeter","넓이와 둘레","面積と周りの長さ","面积和周长"),
    L("A 4 cm by 6 cm rectangle","가로 4 cm, 세로 6 cm인 직사각형","たて4 cm、横6 cmの長方形","4厘米 × 6厘米的长方形"),
    ({six,ask,guided,challenge}) => {
      const pairs = range(3,guided ? 5 : 8).flatMap(a=>range(a+1,guided ? 8 : 12).map(b=>[a,b])).filter(([a,b])=>a*b !== 2*(a+b));
      return six(pairs).map(([a,b],i) => {
        const area = i%2===0, n = area ? a*b : 2*(a+b), unit = area ? " cm²" : " cm";
        if (challenge) {
          const request = area
            ? L("Rectangle: area @0 cm², width @1 cm. Length?", "넓이 @0 cm², 세로 @1 cm인 직사각형의 가로는?", "面積@0 cm²、たて@1 cmの長方形の横の長さは？","长方形面积@0平方厘米，宽@1厘米。长是多少？")
            : L("Rectangle: perimeter @0 cm, width @1 cm. Length?", "둘레 @0 cm, 세로 @1 cm인 직사각형의 가로는?", "周り@0 cm、たて@1 cmの長方形の横の長さは？","长方形周长@0厘米，宽@1厘米。长是多少？");
          const work = area ? `${n} ÷ ${a} = ${b} cm.` : `${n} ÷ 2 − ${a} = ${b} cm.`;
          return ask(fill(request,n,a), b+" cm", (a+b)+" cm", (b-1)+" cm", work);
        }
        const request = area
          ? L("Rectangle: @0 cm × @1 cm. Area?", "가로 @0 cm, 세로 @1 cm인 직사각형의 넓이는?", "たて@0 cm、横@1 cmの長方形の面積は？","长方形宽@0厘米，长@1厘米。面积是多少？")
          : L("Rectangle: @0 cm × @1 cm. Perimeter?", "가로 @0 cm, 세로 @1 cm인 직사각형의 둘레는?", "たて@0 cm、横@1 cmの長方形の周りの長さは？","长方形宽@0厘米，长@1厘米。周长是多少？");
        const explain = area
          ? L("Count the squares: @0", "단위 정사각형 수를 구해요. @0", "1 cm²の正方形を数えよう。@0", "数一数有多少个1平方厘米的小方格：@0")
          : L("Add all four sides: @0", "네 변의 길이를 더해요. @0", "4辺の長さを足そう。@0", "把四条边的长度加起来：@0");
        const work = area ? `${a} × ${b}` : `${a} + ${b} + ${a} + ${b}`;
        return ask(fill(request,a,b),n+unit,(a+b)+unit,(area ? 2*(a+b) : a*b)+unit,
          fill(explain,`${work} = ${n}${unit}.`));
      });
    });

  // Grade 4–7 extensions. Integer-scaled calculations avoid floating-point
  // comparisons and keep text, pictures and the two practice modes together.
  function intermediate() {
    const T=(en,ko,ja,zh)=>L(en,ko,ja,zh);
    const F=(x,d=0)=>d?(x/10**d).toFixed(d):String(x).replace('-','−');
    const clock=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
    const money=n=>'$'+F(n,2);
    const calc=T('Calculate.','계산해요.','計算しよう。','计算。');
    const next=T('What comes next?','다음 수는 무엇인가요?','次の数は？','下一个数是多少？');
    const value=T('What is the missing value?','빈칸에 들어갈 수는?','空欄の数は？','空格里填什么数？');
    const xValue=T('Find x.','x의 값을 구해요.','xを求めよう。','求 x 的值。');
    const add=(grades,key,title,model,goal,make)=>{
      for(const g of grades) math(g,key,title,S(model),rng=>{
        const level=rng.guided?0:rng.challenge?2:1;
        const R=(a,b)=>rng.int(a,b), pick=xs=>xs[R(0,xs.length-1)];
        const out=[],seen=new Set();
        for(let tries=0;out.length<6 && tries<300;tries++) {
          const i=out.length;
          const q=make({g,i,L:level,R,pick,even:i%2===0});
          if(q.skip) continue;
          const {ask,details,n,method,data,view='tokens',values}=q;
          const text=typeof details==='string'?S(details):details;
          const prompt=L(...['en','ko','ja','zh'].map(l=>(ask[l]+' '+text[l]).trim()));
          if(seen.has(prompt.en) || (text.en.length>=3 && model.startsWith(text.en))) continue;
          const fmt=q.format||F0, correct=fmt(n);
          const diff=q.delta||1;
          const other=q.wrong || (n-diff>=(q.min??0)?[n-diff,n+diff]:[n+diff,n+diff*2]);
          const item=rng.ask(prompt,correct,fmt(other[0]),fmt(other[1]),method);
          item.scene={kind:'lesson',view,data,values:values||[details],alt:text,caption:ask};
          out.push(item); seen.add(prompt.en);
        }
        if(out.length!==6) throw Error('Unable to generate '+key+' for '+g);
        return out;
      },{model,goal});
    };
    const F0=n=>F(n);
    const usual=[4,5,6,7], lower=[4,5], higher=[6,7];
    add([4,5,6],'numbers',T('Place value','자릿값','位取り','数位与位值'),'4,072 → 4 × 1,000 = 4,000',
      T('Read the value of a digit.','각 숫자의 자릿값을 구해요.','数字の位の値を読もう。','读出指定数字的位值。'),({g,L,R,i})=>{
        const k=R(2,({4:4,5:6,6:10})[g]-(2-L>0 && g>4 ? 2-L : 0));
        const places=g===6 && i%2===0 ? L+1 : 0;
        const p=places ? R(0,places-1) : R(0,k-1);
        const digits=Array.from({length:places ? places+2 : k},()=>R(0,9));
        digits[0]=R(1,8); digits[digits.length-1-p]=R(1,9);
        const x=Number(digits.join('')),digit=Math.floor(x/10**p)%10,n=digit*10**p;
        const multiplier=F(10**p,places);
        return {ask:T('Find the marked digit’s value.','표시된 숫자의 자릿값을 구해요.','印の数字の値は？','求标出数字的位值。'),
          details:F(x,places).replace(/./g,(c,pos,str)=>pos===str.length-1-p-(p>=places&&places>0?1:0)?'['+c+']':c),
          n,delta:10**p,format:a=>F(a,places),method:digit+' × '+multiplier+' = '+F(n,places)+'.',
          data:[x,p,places],view:'digit',values:[F(x,places),p,places]};
      });
    add(lower,'decimals',T('Fractions as decimals','분수를 소수로','分数を小数に','把分数化为小数'),'3/10 = 0.3',
      T('Count the places after the decimal point.','소수점 아래 자릿수를 세어 봐요.','小数点以下の桁数を数えよう。','数一数小数点后的位数。'),({g,L,R,i})=>{
        const d=(L===0&&i<3)?1:g-2, k=10**d, n=R(1,k-1);
        return {ask:T('Write as a decimal.','소수로 써요.','小数で書こう。','写成小数。'),details:n+'/'+k,n,format:a=>F(a,d),
          method:n+' ÷ '+k+' = '+F(n,d)+'.',data:[n,d],view:'frac',values:[n,k]};
      });
    add([4],'compare',T('Compare fractions','분수의 크기 비교','分数の大小','比较分数'),'2/7 < 4/7',
      T('Same denominator? Compare the tops.','분모가 같다면 분자를 비교해요.','分母が同じなら分子を比べよう。','同分母时比较分子。'),({L,R,i,even})=>{
        const d=R(4,6+L*4),a=R(1,d-2),b=R(a+1,d-1);
        const first=R(0,1)?a:b, second=a+b-first;
        const n=even?b:a, alt=even?a:b;
        return {ask:even?T('Which is greater?','더 큰 분수는?','大きいのはどちら？','哪个分数更大？'):T('Which is smaller?','더 작은 분수는?','小さいのはどちら？','哪个分数更小？'),
          details:first+'/'+d+'   '+second+'/'+d,n,format:x=>x+'/'+d,wrong:[alt,[1,2,3].find(x=>x!==alt&&x!==n)],
          method:a+' < '+b+' → '+a+'/'+d+' < '+b+'/'+d+'.', data:[first,second,d,even],view:'bars',values:[first,second,d]};
      });
    add([5],'benchmarks',T('Fraction benchmarks','분수 어림하기','分数の目安','分数估算'),'7/10 → 1/2',
      T('Choose the nearest of 0, ½ and 1.','0, ½, 1 중 가장 가까운 값을 찾아요.','0、½、1でいちばん近い数を探そう。','在0、½和1中找最接近的数。'),({L,R,pick,even})=>{
        const d=pick([[6,10],[10,14,18],[22,26,30]][L]),a=R(1,d-1),n=Math.round(a*2/d);
        const k=['0','1/2','1'],text=even||d!==10?a+'/'+d:F(a,1);
        const distances=[a,Math.abs(a-d/2),d-a];
        return {ask:T('Closest to 0, ½ or 1?','0, ½, 1 중 가장 가까운 값은?','0、½、1のどれに近い？','最接近0、½还是1？'),
          details:text,n,format:k0=>k[k0],wrong:[0,1,2].filter(v=>v!==n),data:[a,d],view:'axis',values:[a,d],
          method:fill(T('Smallest gap: @0/@1 from @2.','@2와의 차이가 @0/@1로 가장 작아요.','@2との差が@0/@1で最小。','与@2的差最小，为@0/@1。'),distances[n],d,k[n])};
      });
    const algorithm=(d=0)=>({g,L,R,even,i})=>{
      const places=d?Math.min(g-2,L+1):0;
      const span=d?10**(places+1):10**(g===4?4:6);
      const x=R(10,Math.floor(span*(.25+.1*L))),y=R(2,Math.floor(span*(.1+.13*L)));
      const a=even?x:x+y,b=y,n=even?a+b:a-b,op=even?'+':'−';
      const fmt=k=>F(k,places),details=fmt(a)+' '+op+' '+fmt(b);
      return {ask:calc,details,n,format:fmt,method:fmt(n)+' '+(even?'−':'+')+' '+fmt(b)+' = '+fmt(a)+'.',
        data:[a,b,even,places],view:'columns',values:[fmt(a),op,fmt(b)]};
    };
    const lineUp=T('Line up matching places.','같은 자리를 맞춰요.','位をそろえよう。','相同数位要对齐。');
    add(lower,'sums',T('Large sums and differences','큰 수의 덧셈·뺄셈','大きな数のたし算・ひき算','大数加减法'),'1,896 + 304 = 2,200',lineUp,algorithm());
    add(lower,'decimalops',T('Add and subtract decimals','소수의 덧셈·뺄셈','小数のたし算・ひき算','小数加减法'),'1.26 + 0.4 = 1.66',lineUp,algorithm(1));
    add(lower,'facts',T('Make 10 to calculate','10을 만들어 계산하기','10を作る計算','凑十计算'),'8 + 7 = 10 + 5 = 15',
      T('Break a part off to make 10.','일부를 떼어 10을 만들어요.','数を分けて10を作ろう。','拆分一个数来凑十。'),({L,R,even})=>{
        const a=R(3+L,9),n=R(11,Math.min(19,a+10)),b=n-a;
        const nums=even?[a,'+',b]:[n,'−',a];
        return {ask:calc,details:nums.join(' '),n:even?n:b,method:even?a+' + '+(10-a)+' + '+(n-10)+' = '+n+'.':
          (n-10)+' + (10 − '+a+') = '+b+'.',data:[a,b,even],view:'frames',values:[a,b,even]};
      });
    add(usual,'tables',T('Times tables and division','곱셈구구와 나눗셈','九九とわり算','乘除法口诀'),'5 × 8 = 40 → 40 ÷ 5 = 8',
      T('Use equal groups to check the inverse.','똑같이 묶고 반대 연산으로 확인해요.','同じ数ずつまとめて逆算しよう。','分成相等的组，用逆运算验算。'),({g,L,R,pick,even})=>{
        const a=pick(g===4&&L===0?[2,5,10]:L===0?[2,3,4,5,10]:L===1?[3,4,5,6,7,8]:[6,7,8,9,10]),b=R(2+L,10),p=a*b;
        const details=even?a+' × '+b:p+' ÷ '+a;
        return {ask:calc,details,n:even?p:b,method:even?p+' ÷ '+a+' = '+b+'.':a+' × '+b+' = '+p+'.',
          data:[a,b,even],view:'groups',values:[a,b,even]};
      });
    add([5],'remainders',T('Division with remainders','나머지 있는 나눗셈','余りのあるわり算','有余数的除法'),'38 ÷ 5 → 38 = 5 × 7 + 3',
      T('7 full groups of 5, with 3 left over.','5개씩 7묶음이 되고 3개가 남아요.','5個ずつで7組でき、3個余るよ。','每5个一组，分成7组，还余3个。'),({L,R,even})=>{
        const b=R(3,5+L*2),div=R(4,10+L*41),r=R(1,b-1),a=b*div+r;
        return {ask:even?T('Whole-number quotient?','몫은 얼마인가요?','整数の商は？','整数商是多少？'):T('Remainder?','나머지는 얼마인가요?','余りは？','余数是多少？'),
          details:a+' ÷ '+b,n:even?div:r,wrong:even?[div-1,div+1]:[r-1,r===b-1?r-2:r+1],
          method:b+' × '+div+' + '+r+' = '+a+'.',data:[a,b,even],
          view:'division',values:[a,'=',b,'×',even?'?':div,'+',even?r:'?']};
      });
    add(lower,'solve',T('Find the unknown','빈칸의 수 구하기','未知数を見つけよう','求未知数'),'x + 9 = 14 → x = 5',
      T('Undo the operation on both sides.','양변에서 반대 연산을 해요.','両辺に逆の計算をしよう。','等式两边同时做逆运算。'),({L,R,i})=>{
        const n=R(3,10+L*15),k=R(2,4+2*L),op=['+','−','×','÷'][i%4],a=op==='÷'?n*k:n;
        const z=op==='+'?a+k:op==='−'?a-k:op==='×'?a*k:n;
        const unknown=op==='÷'?n:op==='−'?n+k:n;
        const right=op==='−'?n:z;
        const lhs=op==='÷'?a+' ÷ x':op==='×'?k+'x':'x '+op+' '+k;
        const rhs=op==='÷'?k:right;
        return {ask:xValue,details:lhs+' = '+rhs,n:unknown,method:lhs.replace('x',op==='×'?' × '+unknown:String(unknown))+' = '+rhs+'.',
          data:[op,k,rhs,a],view:'balance',values:[lhs,rhs]};
      });
    add([4],'relations',T('Equal supplies per group','모둠에 똑같이 나누기','班ごとの道具の数','每组所需的物品'),'3 × 6 = 18',
      T('Groups × items per group = total.','모둠 수 × 모둠당 개수 = 전체 개수','班の数 × 各班の個数 = 全体','组数 × 每组数量 = 总数。'),({L,R,even})=>{
        const a=R(2,7+L*2),b=R(3,6+L*3),p=a*b;
        const text=even?T('@0 teams get @1 cones each. Total?','@0팀에 고깔을 @1개씩 줘요. 모두 몇 개?','@0チームにコーンを@1個ずつ。合計は？','@0队各领@1个标志筒。共几个？'):
          T('@0 cones, @1 equal teams. How many per team?','고깔 @0개를 @1팀에 똑같이 나눠요. 한 팀에 몇 개?','コーン@0個を@1チームに等分。何個ずつ？','@0个标志筒平分给@1队。每队几个？');
        const prompt=even?fill(text,a,b):fill(text,p,a);
        return {ask:prompt,details:'',n:even?p:b,method:a+' × '+b+' = '+p+'.',data:[a,b,even],view:'tally',values:[a,even?b:'?',even?'?':p]};
      });
    add(usual,'patterns',T('Patterns and rules','수의 규칙 찾기','数のきまり','数字规律'),'3, 7, 11 → 11 + 4 = 15',
      T('Compare consecutive values.','이웃한 두 수를 비교해요.','となり合う数を比べよう。','比较相邻的两个数。'),({g,L,R,even,i})=>{
        const d=(even?1:-1)*R(2,5+L*4),start=R(4,30)+(d<0?Math.abs(d)*4:0);
        const y=[0,1,2,3,4].map(j=>start+d*j);
        const direct=g>=5&&i>=2;const idx=direct?R(5,7+L*2):5,n=start+(idx-1)*d;
        if(g<7&&n<0) return {ask:next,details:y.slice(0,4).join(', '),n:y[4],method:y[3]+' − '+(-d)+' = '+y[4]+'.',
          data:[start,d,5],view:'sequence',values:y.slice(0,4)};
        const ask=direct?fill(T('Same step each time. Term @0?', '일정하게 변해요. @0번째 수는?', '同じずつ変わるよ。@0番目は？','每步变化相同。第@0项是？'),idx):next;
        return {ask,details:y.slice(0,4).join(', '),n,min:g===7?-999:0,method:start+' '+(d>0?'+':'−')+' '+Math.abs(d)+' × '+(idx-1)+' = '+F(n)+'.',
          data:[start,d,idx],view:'sequence',values:y.slice(0,4)};
      });
    add(higher,'decimalops',T('Decimal calculations','소수 계산','小数の計算','小数运算'),'1.25 × 4 = 5.00',
      T('Use whole numbers first, then rescale.','먼저 정수로 계산하고 소수점을 맞춰요.','整数で計算してから位を戻そう。','先用整数计算，再调整小数点。'),({g,L,R,even,i})=>{
        const d=L+1, k=R(2,9), a=R(11,20+50*L),b=g===7&&i>=2?R(3,19):0;
        const left=even?a:a*k,n=even?a*k+b:a+b;
        const expr=F(left,d)+(even?' × ':' ÷ ')+k+(b?' + '+F(b,d):'');
        return {ask:calc,details:expr,n,format:x=>F(x,d),method:left+(even?' × ':' ÷ ')+k+(b?' + '+b:'')+' = '+n+' → '+F(n,d)+'.',
          data:[left,k,b,d,even],values:expr.split(' ')};
      });
    add([6],'order',T('Order of operations','혼합 계산 순서','計算の順序','运算顺序'),'3 + 5 × 2 = 3 + 10 = 13',
      T('Brackets first; multiply before adding.','괄호 안부터, 덧셈보다 곱셈 먼저.','かっこの中が先。足す前にかけよう。','先算括号内，再先乘后加。'),({L,R,even})=>{
        const a=R(2,12+L*6),b=R(2,5+L*3),c=R(2,5+L*2);
        const n=even?a+b*c:(a+b)*c;
        const expr=even?a+' + '+b+' × '+c:'('+a+' + '+b+') × '+c;
        return {ask:calc,details:expr,n,wrong:[even?(a+b)*c:a+b*c,n+1],method:(even?a+' + '+b*c:(a+b)+' × '+c)+' = '+n+'.',
          data:[a,b,c,even],values:expr.split(' ')};
      });
    add([7],'signed',T('Integer operations','정수 혼합 계산','整数の計算','整数运算'),'−3 × (−2) = 6',
      T('Check the sign as well as the quantity.','수의 크기와 부호를 둘 다 확인해요.','符号と大きさを確認しよう。','注意数值和正负号。'),({L,R,i,even})=>{
        const a=R(2,6+L*4),b=R(2,6+L*2), c=L===2?R(2,10):0, op=i%3;
        const left=op===2?-a*b:-a,right=even?-b:b;
        const expr=F(left)+' '+['−','×','÷'][op]+' ('+F(right)+')'+(c?' + '+c:'');
        const partial=op===0?left-right:op===1?left*right:left/right,n=partial+c;
        return {ask:calc,details:expr,n,min:-1000,method:(c?F(partial)+' + '+c:expr)+' = '+F(n)+'.',
          data:[left,right,op,c],values:expr.split(' ')};
      });
    add([6],'factors',T('Common factors and multiples','공약수와 공배수','公約数と公倍数','公因数与公倍数'),'GCF(6, 9) = 3  ·  LCM(6, 9) = 18',
      T('A factor divides; a multiple is a product.','약수는 나누어떨어지는 수, 배수는 곱한 수예요.','約数は割り切る数、倍数はかけた数。','因数能整除原数，倍数由相乘得到。'),({L,R,pick,even})=>{
        const k=R(2,5+L*4),[a,b]=pick([[2,3],[3,4],[2,5],[3,5],[4,5]].slice(0,3+L));
        const x=a*k,y=b*k,n=even?k:k*a*b;
        return {ask:even?T('Greatest common factor?','최대공약수는?','最大公約数は？','最大公因数是多少？'):T('Least common multiple?','최소공배수는?','最小公倍数は？','最小公倍数是多少？'),
          details:x+', '+y,n,wrong:even?[1,x]:[x,y],method:even?x+' = '+k+' × '+a+'; '+y+' = '+k+' × '+b+'.':
            x+' × '+b+' = '+y+' × '+a+' = '+n+'.',data:[x,y,even],view:'tree',values:[x,y]};
      });
    add([6],'ratios',T('Equivalent ratios','같은 비','等しい比','等值比'),'2 : 5 = 6 : 15',
      T('Scale both quantities by the same factor.','두 양에 같은 수를 곱해요.','両方に同じ数をかけよう。','两项同时乘以相同的数。'),({L,R,even})=>{
        const a=R(2,5+L),b=R(a+1,9+L),k=R(2,4+L*2),n=even?a*k:b*k;
        const pair=[a,b,even?'?':a*k,even?b*k:'?'];
        return {ask:value,details:a+' : '+b+' = '+pair[2]+' : '+pair[3],n,method:a+' × '+k+' = '+a*k+'; '+b+' × '+k+' = '+b*k+'.',
          data:[...pair],view:'ratio',values:pair};
      });
    add([7],'convert',T('Fractions, ratios and percents','분수·비·백분율','分数・比・百分率','分数、比和百分比'),'3/4 = 0.75 = 75%',
      T('Scale the denominator to 100.','분모를 100으로 맞춰요.','分母を100にそろえよう。','把分母化为100。'),({L,R,i})=>{
        const d=[10,20,25][L],a=R(1,d-1),n=a*100/d;
        const text=[a+'/'+d,a+' : '+d,F(n,2)][i%3];
        return {ask:T('Write as a percent.','백분율로 써요.','百分率にしよう。','写成百分数。'),details:text,n,format:k=>k+'%',delta:2,
          method:a+' ÷ '+d+' × 100 = '+n+' → '+n+'%.',data:[a,d],view:'hundred',values:[n]};
      });
    add([4],'time',T('Read the 24-hour clock','24시간제 시각 읽기','24時間制の時刻','24小时制时间'),'2:15 pm → 14:15',
      T('After noon, add 12 to hours 1 to 11.','오후 1~11시는 12를 더해요.','午後1〜11時には12を足すよ。','下午1至11时加12。'),({L,R,even})=>{
        const h=R(1,11),m=R(0,[3,11,59][L])*[15,5,1][L],n=(h+(even?12:0))*60+m;
        const period=even?'pm':'am';
        return {ask:T('Use 24-hour time.','24시간제로 써요.','24時間制で書こう。','用24小时制表示。'),
          details:clock(h*60+m)+' '+period,n,format:clock,wrong:[n+(even?-720:720),n+5],
          method:h+(even?' + 12':' + 0')+' = '+(even?h+12:h)+' → '+clock(n)+'.',data:[h,m,even],view:'clock',values:[h,m,period]};
      });
    add([5],'time',T('Elapsed time','걸린 시간','経過時間','经过的时间'),'08:40 → 09:15 = 35 min',
      T('Count the minutes across the hour.','정각을 지나 몇 분이 걸렸는지 구해요.','何分たったか数えよう。','跨过整点数一数经过的分钟数。'),({L,R})=>{
        const k=[15,5,1][L],a=R(7,17)*60+R(0,60/k-1)*k,n=R(1,60/k*(1+L))*k,b=a+n;
        const hours=Math.floor(b/60)-Math.floor(a/60);
        return {ask:T('How many minutes passed?','몇 분이 지났나요?','何分たった？','经过了几分钟？'),details:clock(a)+' → '+clock(b),n,
          method:hours+' × 60 + '+b%60+' − '+a%60+' = '+n+' min.',data:[a,b],view:'timeline',values:[clock(a),clock(b)]};
      });
    add(lower,'coins',T('Count the change','거스름돈 계산','おつりの計算','计算找零'),'$20.00 − $6.75 = $13.25',
      T('Price plus change equals the payment.','가격과 거스름돈을 더하면 낸 돈이에요.','代金とおつりの合計が支払った金額。','价格加找零等于付款金额。'),({g,L,R,pick})=>{
        const a=pick(g===4?[10,20,50,100]:[100,200,500,1000])*100;
        const step=[100,25,5][L],b=R(1,a/step-1)*step,n=a-b;
        return {ask:T('Paid − price. Change?','낸 돈 − 가격. 거스름돈은?','支払い − 代金。おつりは？','付款 − 价格。找零多少？'),
          details:money(a)+' − '+money(b),n,format:money,delta:step,method:money(b)+' + '+money(n)+' = '+money(a)+'.',
          data:[a,b],view:'cash',values:[money(a),money(b)]};
      });
    add([6],'budget',T('Saving for a goal','목표 금액 모으기','目標額までの貯金','为目标储蓄'),'($40 − $10) ÷ $5 = 6',
      T('Subtract savings, then count full weeks.','가진 돈을 빼고 필요한 주 수를 구해요.','貯金を引いて必要な週数を求めよう。','减去已有存款，再求需要的周数。'),({L,R})=>{
        const a=R(2,12)*5,k=R(2,6+L*4),n=R(2,8+L*6),target=a+k*n-(L===2?R(1,k-1):0);
        const ask=fill(T('Goal $@0. Have $@1. Save $@2 each week. Weeks needed?','목표 $@0, 현재 $@1. 매주 $@2씩 모으면 몇 주가 걸리나요?',
          '目標は$@0。今$@1あり、毎週$@2貯めると何週間かかる？','目标为$@0，已有$@1，每周存$@2。至少需要几周？'),target,a,k);
        return {ask,details:'',n,method:a+' + '+(n-1)+' × '+k+' < '+target+' ≤ '+a+' + '+n+' × '+k+'.',
          data:[target,a,k],view:'cash',values:['$'+a,'+$'+k,'$'+target]};
      });
    add([7],'budget',T('Tips and discounts','팁과 할인','チップと値引き','小费与折扣'),'$40 × 1.10 = $44',
      T('Add a tip or subtract a discount.','팁은 더하고 할인은 빼요.','チップなら足し、値引きなら引こう。','加上小费或减去折扣金额。'),({L,R,pick,even})=>{
        const a=R(6,34)*[500,250,100][L],p=pick([[10,20],[10,20,30],[8,12,15,18,25]][L]),n=a+(even?1:-1)*a*p/100;
        return {ask:even?T('Total after a tip?','팁 포함 금액은?','チップ込みの金額は？','加小费后的总额？'):T('Price after a discount?','할인 후 가격은?','値引き後の価格は？','折后价格是多少？'),
          details:money(a)+', '+p+'%',n,format:money,delta:25,method:money(a)+(even?' + ':' − ')+money(a*p/100)+' = '+money(n)+'.',
          data:[a,p,even],view:'cash',values:[money(a),(even?'+':'−')+p+'%']};
      });
    add([4],'polygons',T('Sides of polygons','다각형의 변','多角形の辺','多边形的边'),'△ + □ → 3 + 4 = 7',
      T('Count straight edges around each closed shape.','닫힌 도형의 곧은 변을 세어요.','閉じた図形のまっすぐな辺を数えよう。','数封闭图形的直边。'),({L,R,even})=>{
        const a=R(3,6+L*2),b=R(3,6+L*2),n=even?a+b:Math.abs(a-b);
        if(even && a*b===12) return {skip:true};
        const ask=even?T('Two polygons: total sides?', '두 다각형의 변은 모두 몇 개인가요?', '二つの多角形の辺の合計は？','两个多边形共有几条边？'):
          T('Difference in side counts?', '두 다각형의 변 개수의 차는?', '二つの多角形の辺の数の差は？','两个多边形的边数相差多少？');
        return {ask,details:'('+a+', '+b+')',n,method:even?a+' + '+b+' = '+n+'.':Math.max(a,b)+' − '+Math.min(a,b)+' = '+n+'.',
          data:[a,b,even],view:'poly',values:[a,b]};
      });
    add([4,6],'perimeter',T('Find the perimeter','도형의 둘레','周りの長さ','求周长'),'2 × (3 + 5) = 16 cm',
      T('Trace the outside edge once.','바깥 테두리를 한 바퀴 따라가요.','外側を一周しよう。','沿外边缘走一圈。'),({g,L,R})=>{
        const a=R(6,10+L*6),b=R(3,9+L*4),c=g===6?R(1,a-2):0,d=g===6?R(1,b-1):0;
        const ask=g===6?T('Perimeter (cm) after cutting a rectangle out of a corner?', '모서리에서 직사각형을 잘라낸 뒤 둘레(cm)는?',
          '角から長方形を切り取った後の周りの長さ（cm）は？','从角上剪去一个长方形后，周长是多少厘米？'):T('Rectangle perimeter (cm)?','직사각형의 둘레(cm)는?','長方形の周りの長さ（cm）は？','长方形的周长是多少厘米？');
        const n=2*(a+b);
        return {ask,details:a+' × '+b+(c?' → −('+c+' × '+d+')':''),n,delta:2,method:[a,b-d,c,d,a-c,b].filter(x=>x).join(' + ')+' = '+n+' cm.',
          data:[a,b,c,d],view:'edge',values:[a,b,c,d]};
      });
    add([4],'symmetry',T('Mirror a point','점의 대칭이동','点を線対称に移す','点的轴对称'),'5 | 5 → 5 + 5 = 10',
      T('The mirror line is halfway between the points.','대칭축은 두 점의 가운데에 있어요.','対称の軸は二つの点の真ん中。','对称轴在两点正中间。'),({R,L,even})=>{
        const a=R(1,7+L*3),n=even?2*a:a;
        if(a===5) return {skip:true};
        return {ask:even?T('Point to mirror line. Distance to its image?', '점에서 대칭축까지의 거리예요. 대칭점까지의 거리는?',
          '点から対称の軸までの距離です。対称な点までの距離は？','已知点到对称轴的距离。点到对称点的距离是？'):
          T('Between mirror points. Distance to the mirror line?', '두 대칭점 사이 거리예요. 한 점에서 축까지의 거리는?',
          '対称な二点間の距離です。点から軸までの距離は？','已知两对称点的距离。一点到轴的距离是？'),details:String(even?a:a*2),n,
          method:a+' + '+a+' = '+2*a+'.',data:[even?a:a*2,even],view:'mirror',values:[a,even]};
      });
    add([5],'solids',T('Prisms and pyramids','각기둥과 각뿔','角柱と角すい','棱柱与棱锥'),'□ → 4 + 2 = 6',
      T('Count side faces and bases.','옆면과 밑면을 세어요.','側面と底面を数えよう。','数出侧面和底面。'),({L,R,even})=>{
        const a=R(3,7+L*2),b=even?2:1;
        if(even && a===4) return {skip:true};
        return {ask:even?T('Prism: total faces for this base?', '이 밑면을 가진 각기둥의 면은 몇 개인가요?', 'この底面の角柱の面はいくつ？','以此为底的棱柱共有几个面？'):
          T('Pyramid: total faces for this base?', '이 밑면을 가진 각뿔의 면은 몇 개인가요?', 'この底面の角すいの面はいくつ？','以此为底的棱锥共有几个面？'),
          details:fill(T('@0 sides','변 @0개','@0辺','@0条边'),a),n:a+b,method:a+' + '+b+' = '+(a+b)+'.',data:[a,b],view:'poly',values:[a]};
      });
    add([6],'area',T('Bases and heights','밑변과 높이','底辺と高さ','底和高'),'6 × 3 ÷ 2 = 9 cm²',
      T('Use the perpendicular height.','밑변에 수직인 높이를 사용해요.','垂直な高さを使おう。','使用垂直高度。'),({L,R,i})=>{
        const a=R(3,7+L*3)*2,h=R(2,5+L*3),b=R(1,a/2-1)*2,k=i%3;
        const ask=[T('Triangle: base and height. Area (cm²)?','삼각형의 밑변과 높이예요. 넓이(cm²)는?','三角形の底辺と高さです。面積（cm²）は？','已知三角形的底和高，面积是多少平方厘米？'),
          T('Parallelogram: base and height. Area (cm²)?','평행사변형의 밑변과 높이예요. 넓이(cm²)는?','平行四辺形の底辺と高さです。面積（cm²）は？','已知平行四边形的底和高，面积是多少平方厘米？'),
          T('Trapezoid: bases and height. Area (cm²)?','사다리꼴 두 밑변과 높이예요. 넓이(cm²)는?','台形の上底・下底と高さです。面積（cm²）は？','已知梯形的两底和高，面积是多少平方厘米？')][k];
        const n=k===0?a*h/2:k===1?a*h:(a+b)*h/2;
        return {ask,details:[a,...(k===2?[b]:[]),h].join(', '),n,delta:h,method:(k===2?'('+a+' + '+b+')':a)+' × '+h+(k===1?'':' ÷ 2')+' = '+n+' cm².',
          data:[a,b,h,k],view:'height',values:[a,b,h,k]};
      });
    add([6],'angles',T('Identify angles','각의 종류','角の種類','角的分类'),'35° < 90°',
      T('Compare the angle to a right angle.','직각과 각도를 비교해요.','直角と比べよう。','与直角进行比较。'),({L,R,i,pick})=>{
        const step=[10,5,1][L],a=i===2?90:pick(range(1,180/step-1).filter(k=>k*step!==90))*step;
        const labels=[T('Acute','예각','鋭角','锐角'),T('Right','직각','直角','直角'),T('Obtuse','둔각','鈍角','钝角')],n=Math.sign(a-90)+1;
        return {ask:T('What kind of angle?', '어떤 각인가요?','どんな角？','这是什么角？'),details:a+'°',n,
          format:k=>labels[k],wrong:[0,1,2].filter(k=>k!==n),method:a+'° '+['<','=','>'][n]+' 90°.',data:[a],view:'angle',values:[a]};
      });
    add([6],'triangles',T('Triangles by side length','변의 길이로 삼각형 분류','辺の長さで三角形を分類','按边长给三角形分类'),'3, 3, 4 → 2',
      T('Count sides of the same length.','길이가 같은 변을 세어요.','長さが同じ辺を数えよう。','数一数长度相同的边。'),({L,R,i})=>{
        const a=R(4,8+L*5),b=a+(i%3===0?0:1),c=a+(i%3===2?2:0);
        const n=i%3===0?3:i%3===1?2:0;
        return {ask:T('How many sides share a length?', '길이가 같은 변은 몇 개인가요?', '同じ長さの辺はいくつ？','有几条边长度相同？'),
          details:[a,b,c].join(', '),n,wrong:[0,2,3].filter(k=>k!==n),
          method:n===3?a+' = '+b+' = '+c+'.':n===2?a+' = '+c+' ≠ '+b+'.':a+' < '+b+' < '+c+'.',
          data:[a,b,c],view:'triangle',values:[a,b,c]};
      });
    add([7],'circles',T('Circumference and area','원주와 원의 넓이','円周と円の面積','圆的周长和面积'),'π × 2 × 3 = 6π',
      T('Use π as a factor, not a rounded decimal.','π는 어림하지 않고 그대로 두어요.','円周率はπのままにしよう。','保留π，不取近似值。'),({R,L,even})=>{
        const r=R(2,8+L*6),n=even?2*r:r*r;
        return {ask:even?T('Circumference in terms of π?', 'π로 나타낸 원주는?', 'πを使って円周を求めよう。','用π表示圆周长。'):
          T('Area in terms of π?', 'π로 나타낸 원의 넓이는?', 'πを使って円の面積を求めよう。','用π表示圆面积。'),details:'r = '+r,n,format:k=>k+'π',
          method:(even?'2 × '+r:r+' × '+r)+' × π = '+n+'π.',data:[r,even],view:'circle',values:[r]};
      });
    add(higher,'volume',T('Volume and layers','부피와 층','体積と層','体积与分层'),'3 × 5 × 2 = 30 cm³',
      T('Multiply the base area by the height.','밑넓이에 높이를 곱해요.','底面積に高さをかけよう。','底面积乘高。'),({g,L,R,even})=>{
        const a=R(2,5+L*4),b=R(2,6+L*4),h=R(2,5+L*2),cylinder=g===7&&!even,n=(cylinder?a*a:a*b)*h;
        const ask=cylinder?T('Cylinder volume in terms of π?', 'π로 나타낸 원기둥의 부피는?', 'πを使って円柱の体積を求めよう。','用π表示圆柱体积。'):
          T('Volume of this box (cm³)?', '직육면체의 부피(cm³)는?', '直方体の体積（cm³）は？','长方体的体积是多少立方厘米？');
        return {ask,details:cylinder?'r = '+a+', h = '+h:a+' × '+b+' × '+h,n,format:k=>k+(cylinder?'π':''),
          method:a+' × '+(cylinder?a:b)+' × '+h+(cylinder?' × π':'')+' = '+n+(cylinder?'π.':' cm³.'),
          data:[a,b,h,cylinder],view:'solid',values:[a,b,h,cylinder]};
      });
    add([5,6,7],'moves',T('Slide a shape','도형의 평행이동','図形の平行移動','图形的平移'),'x = 2 → (+3) → x = 5',
      T('Track the horizontal position after each slide.','가로 방향으로 옮긴 위치를 따라가요.','横に動かした位置をたどろう。','记录每次平移后的横向位置。'),({g,L,R})=>{
        const a=R(g===7?-6:5,10+L*3),b=R(1,3+L*2),c=g===5?0:R(1,5);
        const n=a+b-c;
        const ask=T('Slide the triangle. Where does point A land?','삼각형을 옮기면 점 A의 가로 위치는?','三角形を動かすと点Aの横の位置は？','平移三角形后，点A的横向位置是？');
        return {ask,details:'A: '+F(a)+'   → '+b+(c?'   ← '+c:''),n,min:g===7?-999:0,
          method:F(a)+' + '+b+(c?' − '+c:'')+' = '+F(n)+'.',data:[a,b,c],view:'moves',values:[F(a),b,c]};
      });
    add([7],'coordinates',T('Cartesian coordinates','좌표평면','座標平面','直角坐标'),'x = 3, y = −2 → (3, −2)',
      T('Read horizontal x, then vertical y.','가로 x, 세로 y 순서로 읽어요.','横のx、縦のyの順に読もう。','先读横坐标x，再读纵坐标y。'),({L,R,even})=>{
        const x=R(1,3+L)*(R(0,1)?1:-1),y=R(1,3+L)*(R(0,1)?1:-1);
        const n=even?x:y;
        return {ask:even?T('Find the x-coordinate.', 'x좌표는?', 'x座標は？','横坐标是多少？'):T('Find the y-coordinate.', 'y좌표는?', 'y座標は？','纵坐标是多少？'),
          details:'('+F(x)+', '+F(y)+')',n,min:-999,method:'x = '+F(x)+', y = '+F(y)+'.',data:[x,y,even],view:'coordinate',values:[x,y]};
      });
    add([4,5,6],'graphs',T('Read a graph','그래프 읽기','グラフを読む','读图表'),'6 − 2 = 4',
      T('Read the scale before comparing values.','눈금을 먼저 확인한 다음 비교해요.','目盛りを見てから比べよう。','先看刻度，再比较数值。'),({g,L,R,even})=>{
        const step=[1,2,5][L],a=R(1,8),b=R(1,8),c=R(1,8),d=R(1,8),n=(even?a+b:Math.abs(a-b))*step;
        const ask=even?T('Find A + B.', 'A와 B의 합은?', 'AとBの合計は？','A与B的和是多少？'):T('How far apart are A and B?', 'A와 B의 차이는?', 'AとBの差は？','A与B相差多少？');
        const details='A: '+a*step+'   B: '+b*step;
        return {ask,details,n,delta:step,method:Math.max(a,b)*step+(even?' + ':' − ')+Math.min(a,b)*step+' = '+n+'.',
          data:[a,b,step,even],view:'graph',values:[a,b,c,d,g,step]};
      });
    add([7],'graphs',T('Read a circle graph','원그래프 읽기','円グラフを読む','读扇形统计图'),'50% × 60 = 30',
      T('Multiply the total by the marked percentage.','전체에 표시된 백분율을 곱해요.','全体に表示の百分率をかけよう。','总数乘以标出的百分比。'),({L,R,pick})=>{
        const p=pick([[25,50,75],[10,20,30,60,80],[15,35,45,55,65,85]][L]),a=R(2,12)*20,n=a*p/100;
        return {ask:T('How many in the shaded part?', '칠한 부분은 몇 개인가요?', 'ぬった部分はいくつ？','涂色部分有几个？'),details:p+'% × '+a,n,
          method:a+' × '+p+' ÷ 100 = '+n+'.',data:[a,p],view:'pie',values:[a,p]};
      });
    add(usual,'chance',T('Observed probability','실험으로 본 확률','実験で得た確率','实验概率'),'3 + 7 = 10  ·  3/(3 + 7) = 3/10',
      T('Compare observed outcomes with all trials.','실제로 나온 횟수와 총 실험 횟수를 비교해요.','結果が出た回数と試した回数を比べよう。','比较出现次数和总次数。'),({g,L,R,even})=>{
        const trials=g===4?R(5,10+L*7):R(3,6+7*L)*2,count=R(1,trials-1),tail=trials-count;
        const event=g===7?T('Two heads','앞면 두 개','表が2枚','两个正面'):T('Heads','앞면','表','正面');
        const other=g===7?T('Other','그 외','その他','其他'):T('Tails','뒷면','裏','反面');
        const details=T(...['en','ko','ja','zh'].map(l=>event[l]+': '+count+', '+other[l]+': '+tail));
        const test=g===6&&!even, grade4=g===4;
        const ask=grade4?T('How many tosses?', '모두 몇 번 던졌나요?', '全部で何回投げた？','共抛了几次？'):
          test?T('Expected heads for this many fair tosses?', '공정한 동전이라면 기대하는 앞면 횟수는?', '公平なコインで予想される表の回数は？','均匀硬币预计出现几次正面？'):
          g===7?T('Two independent coins: observed fraction for two heads?', '독립인 동전 두 개가 모두 앞면인 비율은?', '独立な2枚が両方表だった割合は？','独立抛两枚硬币，两枚都为正面的实际比例？'):
          T('Observed fraction of heads?', '앞면이 나온 비율은?', '表が出た割合は？','正面出现的实际比例？');
        const n=grade4?trials:test?trials/2:count, frac=!grade4&&!test;
        return {ask,details,n,format:x=>frac?x+'/'+trials:F(x),method:count+' + '+tail+' = '+trials+(test?'; '+trials+' ÷ 2 = '+n:frac?'; '+count+'/'+trials:'')+'.',
          data:[count,tail,test],view:'event',values:[event,other,count,tail]};
      });
  }
  intermediate();

  // Mixed and improper notation share a denominator. The worked example 7/3
  // is deliberately outside this bank. No whitespace-sensitive parsing in J3.
  math(6,"mixed",L("Mixed numbers & improper fractions","대분수와 가분수","帯分数と仮分数","带分数与假分数"),
    S("7/3 = 2 1/3"),({six,ask,guided,challenge,set}) => {
      const denoms = guided ? [2,3,4] : challenge ? [5,6,7,8,9,10,12] : [2,3,4,5,6,8];
      const gcd = (a,b) => b ? gcd(b,a%b) : a;
      const options = denoms.flatMap(d=>range(challenge ? 2 : 1,guided ? 2 : challenge ? 5 : 3)
        .flatMap(w=>range(1,d-1).filter(r=>gcd(d,r)===1 && !(d===3 && w===2 && r===1))
          .map(r=>[w,r,d])));
      const values = set===1 && !guided && !challenge
        ? [[2,2,3],[2,1,5],[2,1,4],[1,3,5],[2,5,6],[3,1,4]] : six(options);
      return values.map(([w,r,d],i)=>{
        const n=w*d+r, mixed=(a,b)=>a+" "+b+"/"+d;
        const prompt = i%2===0
          ? L("Write @0 as a mixed number.", "@0을 대분수로 써요.", "@0を帯分数にしよう。","把 @0 写成带分数。")
          : L("Write @0 as an improper fraction.", "@0을 가분수로 써요.", "@0を仮分数にしよう。","把 @0 写成假分数。");
        const eq = w+" × "+d+" + "+r+" = "+n+".";
        const method = i%2===0
          ? L("@0 makes @1 wholes with @2 parts left.", "@0에서 완성한 묶음은 @1개, 남은 조각은 @2개예요.",
            "@0は、整数部分が@1で、@2こ余るよ。","@0 可以分成 @1 个整体，还剩 @2 份。")
          : L("@0 wholes and @1 more parts: @2", "전체 @0개와 남은 @1조각을 더해요. @2",
            "全体@0こ分と残り@1こ分を足そう。@2","@0 个整体再加 @1 份：@2");
        const steps = i%2===0 ? fill(method,n+"/"+d,w,r) : fill(method,w,r,eq);
        const q = i%2===0
          ? ask(fill(prompt,n+"/"+d),mixed(w,r),mixed(w+1,r),d===2 ? mixed(w+2,r) : mixed(w,r===1 ? 2 : r-1),steps)
          : ask(fill(prompt,mixed(w,r)),n+"/"+d,(n-1)+"/"+d,(n+1)+"/"+d,steps);
        return {...q,parts:{w,r,d}};
      });
    });

  math(6,"percent",L("Percent and discounts","백분율과 할인","百分率と値引き","百分数和折扣"),
    L("25% off $40","$40에서 25% 할인","$40の25%引き","$40 降价25%"),
    ({six,int,ask,guided,challenge}) => six(range(1,14)).map((k,i) => {
      const rates = guided ? [10,25] : challenge ? [15,35,45,55,65,85] : [10,25,40,20,75,15];
      const a = k*20, pct = rates[int(0,rates.length-1)];
      const part = a*pct/100, left = a-part;
      const percent = L("@0% of @1 = ?", "@1의 @0%는 얼마일까요?", "@1の@0%はいくつ？","@1的@0%是多少？");
      const discount = L("@0% off $@1. New price?", "$@1에서 @0% 할인한 가격은?", "$@1の@0%引き。値段は？","原价$@1，降价@0%。现价是多少？");
      const work = `${a} × ${pct} ÷ 100 = ${part}`;
      if (guided || (!challenge && i%2===0)) return ask(fill(percent,pct,a),part,left,part+1,fill(
        L("Percent means out of 100. @0.", "백분율은 100을 기준으로 해요. @0.",
          "百分率は100を基準に表すよ。@0。", "百分数表示每100份中的份数。@0。"),work));
      return ask(fill(discount,pct,a),"$"+left,"$"+part,"$"+(a+part),fill(
        L("Subtract the saving. @0", "할인 금액을 빼요. @0", "値引き分を引こう。@0","减去优惠金额。@0"),
        `${work}; $${a} − $${part} = $${left}.`));
    }));

  math(6,"solve",L("One-step equations","한 단계 방정식","1ステップの方程式","一步方程"),
    S("x + 7 = 19"),({six,int,ask,guided,challenge}) => six(range(3,guided ? 10 : 31)).map((x,i) => {
      const k = guided ? int(2,4) : int(2,9), add = i%2===0;
      if (challenge) {
        const key = add ? x+k : x*k;
        const left = add ? `x − ${k}` : `x ÷ ${k}`;
        const work = add ? `${x} + ${k} = ${key}.` : `${x} × ${k} = ${key}.`;
        return ask(`${left} = ${x}; x = ?`,key,key-1,key+1,fill(
          L("Undo the operation. @0", "반대 연산을 해요. @0", "逆の計算をしよう。@0","用逆运算求解。@0"),work));
      }
      const equation = add ? `x + ${k} = ${x+k}` : `${k}x = ${k*x}`;
      const method = add
        ? L("Subtract @0 from both sides. @1", "양변에서 @0을 빼요. @1", "両辺から@0を引こう。@1", "等式两边都减去@0。@1")
        : L("Divide both sides by @0. @1", "양변을 @0로 나눠요. @1", "両辺を@0で割ろう。@1","等式两边都除以@0。@1");
      return ask(equation+"; x = ?",x,x+1,x-2,fill(method,k,
        add ? `x = ${x+k} − ${k} = ${x}.` : `x = ${k*x} ÷ ${k} = ${x}.`));
    }));

  const sign = n => String(n).replace("-","−");
  math(7,"integers",L("Adding integers","정수의 덧셈","正負の数の加法","整数加法"),
    S("−8 + 5 = ?"),({six,int,ask,guided,challenge}) =>
      six(range(challenge ? 24 : 2, guided ? 9 : challenge ? 65 : 23)).map((v,i) => {
        const a = i%3===1 ? v : -v;
        const step = guided ? int(2,5) : challenge ? int(16,78) : int(2,14);
        const b = i%3===0 ? step : -step;
        const n=a+b, op = b<0 ? `(${sign(b)})` : String(b);
        const method = b>0
          ? L("Start at @0. Move @1 right to @2.", "수직선에서 @0부터 오른쪽으로 @1칸 가면 @2예요.", "数直線の@0から右へ@1進むと@2。","从@0向右移动@1格，到达@2。")
          : L("Start at @0. Move @1 left to @2.", "수직선에서 @0부터 왼쪽으로 @1칸 가면 @2예요.", "数直線の@0から左へ@1進むと@2。","从@0向左移动@1格，到达@2。");
        return ask(`${sign(a)} + ${op} = ?`,sign(n),sign(a-b),sign(n+1),fill(method,sign(a),Math.abs(b),sign(n)));
      }));

  math(7,"equations",L("Two-step equations","두 단계 방정식","2ステップの方程式","两步方程"),
    S("4x + 6 = 26"),({six,int,ask,guided,challenge}) => six(range(2,guided ? 10 : 21)).map(x => {
      const a = int(challenge ? 5 : 2,guided ? 4 : 9), b = int(2,guided ? 6 : 14), c = a*x+b;
      if (challenge) {
        const sub = Math.min(a,b), target = a*x-sub;
        return ask(`${target} = ${a}x − ${sub}; x = ?`,x,x+1,x-1,fill(
          L("Add @0 to both sides, then divide by @1. @2", "양변에 @0을 더한 뒤 @1로 나눠요. @2",
            "両辺に@0を足し、@1で割ろう。@2","两边先加@0，再除以@1。@2"),sub,a,`(${target} + ${sub}) ÷ ${a} = ${x}.`));
      }
      const work = `(${c} − ${b}) ÷ ${a} = ${x}.`;
      return ask(`${a}x + ${b} = ${c}; x = ?`,x,x+1,x-1,fill(
        L("Subtract @0, then divide by @1. @2", "양변에서 @0을 뺀 뒤 @1로 나눠요. @2",
          "両辺から@0を引き、@1で割ろう。@2","两边先减去@0，再除以@1。@2"),b,a,work));
    }));

  // The English being learned stays in English. Directions and explanations switch languages.
  ela(0,"letters",L("Match the letters","대문자와 소문자","大もじと小もじ","字母大小写"),
    S("A → a"), ({six,mix,ask,challenge}) => {
      const abc = [..."abcdefghijklmnopqrstuvwxyz"];
      return six(abc).map(small => {
        const big = small.toUpperCase();
        const [a,b] = mix(abc.filter(c => c !== small));
        if (challenge) {
          const offset = abc.indexOf(small);
          return ask(fill(L("Find the capital for @0.", "@0의 대문자를 찾아요.", "@0の 大もじは どれ？","找出@0的大写字母。"),small),
            big,abc[(offset+1)%26].toUpperCase(),abc[(offset+25)%26].toUpperCase(),fill(
              L("@0 matches @1.", "@0의 대문자는 @1.", "@0の 大もじは @1。","@0的大写字母是@1。"),small,big));
        }
        return ask(fill(L("Find the lowercase @0.", "@0의 소문자를 찾아요.", "@0の小もじは どれ？","找出@0的小写字母。"),big),small,a,b,fill(
          L("@0 and @1 are the same letter.", "대문자 @0, 소문자 @1. 같은 글자예요.",
            "@0と@1は おなじ もじだよ。","@0和@1是同一个字母。"),big,small));
      });
    });

  ela(1,"rhymes",L("Rhyming words","끝소리가 같은 낱말","おわりのおと","押韵的单词"),
    S("tree → bee"), ({six,ask,challenge}) => {
      if (challenge) {
        // Focus on sound rather than simply matching letters.
        const pairs = [
          ["blue","shoe","bus","shop"],["sky","pie","skin","pen"],["day","play","dog","pool"],
          ["boat","goat","bat","gut"],["night","kite","nest","kit"],["tree","key","ten","cat"],
          ["snow","toe","sun","toy"],["see","me","sit","mat"],["rain","plane","ran","plan"],
          ["cake","break","cook","brick"],["chair","bear","child","bed"],["sea","bee","seed","boy"]
        ];
        return six(pairs).map(([word,match,x,y]) => ask(
          fill(L("What rhymes with @0?", "@0처럼 끝나는 낱말은?", "@0と おわりのおとが おなじ ことばは？","哪个单词和@0押韵？"),word),
          match,x,y,fill(L("Listen to the ending: @0, @1.", "끝소리를 들어 봐요. @0, @1.",
            "おわりのおとを きいてね。@0, @1。","听听末尾的发音：@0，@1。"),word,match)));
      }
      // [starting sound, second starting sound, shared ending, other words]
      const bank = [
        ["c","h","at","cup","hen"], ["d","l","og","dig","leg"],
        ["s","b","un","sit","bed"], ["f","d","ish","fan","den"],
        ["p","w","in","pot","web"], ["b","r","ug","bag","red"],
        ["l","m","ake","lip","mud"], ["b","t","all","box","leaf"],
        ["s","m","oon","sand","map"], ["r","s","ock","run","sit"],
        ["p","j","et","pat","jam"], ["r","s","ing","rock","sun"]
      ];
      return six(bank).map(([a,b,end,x,y]) => {
        const word = a+end, match = b+end;
        return ask(fill(L("What rhymes with @0?", "@0처럼 끝나는 낱말은?", "@0と おわりのおとが おなじ ことばは？","哪个单词和@0押韵？"),word),
          match,x,y,fill(L("Say @0 and @1. Hear -@2?", "@0, @1. 둘 다 -@2 소리로 끝나요.",
            "@0と@1をいってみよう。どちらも おわりは -@2 だよ。","读一读@0和@1。它们都以-@2的音结尾。"),word,match,end));
      });
    });

  ela(2,"endmarks",L("End punctuation","문장 끝의 부호","文の終わりの記号","句末标点"),
    S("Is it raining ___"), ({six,ask,challenge}) => {
      const questions = challenge
        ? ["Where is the cat hiding","Has the bus left yet","Which way should we go","Did the bell ring twice","When will the rain stop","Why do leaves fall"]
        : ["Is the bus here","Can otters swim","Where is my hat","Do you see a seal","Who has a map","Are we there yet"];
      const statements = challenge
        ? ["I know where the cat is hiding","I wonder if the bus has left","We know which way to go","I heard the bell ring twice","I wonder when the rain will stop","We learned why leaves fall"]
        : ["The bus is late","Otters can swim","My hat is blue","We see a seal","Jiyu has a map","We are here"];
      const direction = L("End the sentence: @0 ___","끝에 알맞은 부호는? @0 ___","文の最後につける記号は？ @0 ___","句末用什么标点？@0 ___");
      const query = L("A question ends with a question mark (?).", "묻는 문장은 물음표(?)로 끝나요.", "質問の文の最後は、はてなマーク（?）だよ。","问句末尾用问号（?）。");
      const statement = L("A statement ends with a period (.).","사실을 알려 주는 문장 끝에는 마침표(.)를 써요.","何かを伝える文の最後はピリオド（.）だよ。","陈述句末尾用句点（.）。");
      const bank = questions.flatMap((q,i) => {
        const pair = [[q,true],[statements[i],false]];
        return i%2 ? pair.reverse() : pair;
      });
      return six(bank).map(([line,askIt]) => {
        return ask(fill(direction,line),
          askIt ? "?" : ".", askIt ? "." : "?", ",", askIt ? query : statement);
      });
    });

  ela(3,"contractions",L("Contractions","영어 줄임말","英語の短縮形","英语缩略形式"),
    S("I am → I’m"), ({six,ask,challenge}) => {
      // [full phrase, letters kept at left, omitted letters, letters kept at right]
      const bank = [
        ["we are","we","a","re"],["I am","I","a","m"],
        ["he is","he","i","s"],["they are","they","a","re"],
        ["she is","she","i","s"],["you are","you","a","re"],
        ["did not","didn","o","t"],["do not","don","o","t"],
        ["is not","isn","o","t"],["has not","hasn","o","t"],
        ["should not","shouldn","o","t"],["could not","couldn","o","t"]
      ];
      if (challenge) {
        const lines = [
          ["___ almost there.","we are","We’re","Were","We’are"],
          ["___ ready.","I am","I’m","Im’","I’am"],
          ["___ good at chess.","he is","He’s","Hes’","He’is"],
          ["___ going home.","they are","They’re","Their","There"],
          ["___ at the park.","she is","She’s","Shes’","She’is"],
          ["___ my friend.","you are","You’re","Your","You’are"],
          ["I ___ see it.","did not","didn’t","did’nt","didnt’"],
          ["We ___ agree.","do not","don’t","do’nt","dont’"],
          ["It ___ far.","is not","isn’t","is’nt","isnt’"],
          ["Sam ___ left yet.","has not","hasn’t","has’nt","hasnt’"],
          ["We ___ rush.","should not","shouldn’t","should’nt","shouldnt’"],
          ["I ___ reach it.","could not","couldn’t","could’nt","couldnt’"]
        ];
        return six(lines).map(([line,full,key,x,y]) => ask(
          fill(L("Shorten “@0”: @1","@0의 줄임말은? @1","@0の短縮形は？ @1","用@0的缩略形式填空：@1"),full,line),
          key,x,y,fill(L("The apostrophe marks missing letters: @0 → @1.", "빠진 글자 자리에 ’를 넣어요. @0 → @1.",
            "省いた文字の所に ’ を入れるよ。@0 → @1。","用撇号代替省去的字母：@0 → @1。"),full,key)));
      }
      return six(bank).map(([full,left,missing,right]) => ask(
        fill(L("Shorten: @0","줄여 써 보세요: @0","短縮形はどれ？ @0","选出缩略形式：@0"),full),
        left+"’"+right,left+right,left+right+"’",fill(
          L("The apostrophe replaces @0: @1.", "빠진 글자 @0 자리에 ’를 넣어요. @1.",
            "省いた@0の所に ’ を入れよう。@1。","用撇号 ’ 代替省去的字母@0：@1。"),missing,left+"’"+right)));
    });

  ela(4,"verbs",L("Subjects and verbs","주어와 동사의 짝","主語と動詞","主谓一致"),
    S("The ferry ___ at noon."), ({six,ask,challenge}) => {
      const bank = [
        ["A seal","Two seals","rests","rest","resting","on a rock."],
        ["The bus","The buses","stops","stop","stopping","near the park."],
        ["A heron","Herons","hunts","hunt","hunting","in the marsh."],
        ["My cousin","My cousins","rides","ride","riding","to school."],
        ["The ferry","The ferries","leaves","leave","leaving","at noon."],
        ["A gull","The gulls","flies","fly","flying","over the dock."],
        ["My neighbour","Our neighbours","grows","grow","growing","mint."],
        ["Jiyu","Jiyu and Sam","walks","walk","walking","to the lake."],
        ["The drummer","The drummers","plays","play","playing","a tune."],
        ["One otter","Three otters","floats","float","floating","on the water."],
        ["Our coach","Our coaches","watches","watch","watching","the game."],
        ["A train","Two trains","passes","pass","passing","by the bay."]
      ];
      const direction = L("Simple present: @0","현재형으로 완성해요. @0","現在形で文を完成させよう。@0","用一般现在时填空：@0");
      const one = L("Third-person singular: @0 @1.", "주어가 3인칭 단수예요. @0 @1.",
        "主語が三人称単数だよ。@0 @1。","主语是第三人称单数：@0 @1。");
      const many = L("With a plural subject, use @1: @0 @1.", "주어가 복수라서 동사 원형을 써요. @0 @1.",
        "主語が複数なので原形を使うよ。@0 @1。","主语是复数，用动词原形：@0 @1。");
      // In Challenge, put a noun of the opposite number between the subject and the verb.
      const phrases = challenge ? [
        ["near the boats","by the dock"],["with blue stripes","on this route"],
        ["among the reeds","by the pond"],["in red boots","on a bike path"],
        ["with two decks","with a red flag"],["above the boats","near the sea"],
        ["with two cats","with a dog"],["in red boots","with a dog"],
        ["with two sticks","in the band"],["near the rocks","by the shore"],
        ["in blue shoes","in the stand"],["with ten cars","on this line"]
      ] : null;
      return six(bank).map(([single,plural,sverb,pverb,ing,end],i) => {
        const isOne = i%2===0, subject = isOne ? single : plural, verb = isOne ? sverb : pverb;
        const details = challenge ? " "+phrases[bank.findIndex(row=>row[0]===single)][isOne ? 0 : 1] : "";
        return ask(fill(direction,`${subject}${details} ___ ${end}`),verb,isOne ? pverb : sverb,ing,fill(isOne ? one : many,subject,verb));
      });
    });

  ela(5,"imagery",L("Figurative language","직유와 은유","直喩と隠喩","明喻与暗喻"),
    S("The city is a beehive."), ({six,ask,challenge}) => {
      const terms = [L("Simile","직유","直喩","明喻"), L("Metaphor","은유","隠喩","暗喻"), L("Literal","있는 그대로","文字通り","字面意思")];
      const bank = challenge ? [
        ["At dusk, the water was as smooth as silk.",0,"water","silk"],
        ["His hands felt as cold as ice.",0,"hands","ice"],
        ["My desk became a mountain of paper.",1,"desk","mountain"],
        ["The field became a sea of flowers.",1,"field","sea"],
        ["I like walking along the beach.",2],["They like to watch the stars.",2],
        ["Her laugh sounded like a silver bell.",0,"laugh","bell"],
        ["In the fog, the trees stood like giants.",0,"trees","giants"],
        ["The open book became a door to the past.",1,"book","door"],
        ["The distant windows were tiny stars.",1,"windows","stars"],
        ["The garden was full of red flowers.",2],["The two hikers were on a trail.",2]
      ] : [
        ["The lake shone like a mirror.",0,"lake","mirror"],
        ["The rain fell like silver threads.",0,"rain","silver threads"],
        ["Our classroom was a beehive.",1,"classroom","beehive"],
        ["The moon was a lantern.",1,"moon","lantern"],
        ["The crow landed on a branch.",2],["A boat passed the dock.",2],
        ["The clouds floated like balloons.",0,"clouds","balloons"],
        ["The skater glided like a swan.",0,"skater","swan"],
        ["The snowy field was a blanket.",1,"snowy field","blanket"],
        ["The stars were tiny lamps.",1,"stars","tiny lamps"],
        ["We walked along the seawall.",2],["A path led to the beach.",2]
      ];
      const directions = L("How is this written? @0","어떤 표현인가요? @0","どの表現かな？ @0","用了哪种表达方式？@0");
      const methods = [
        L("“Like” compares @0 and @1.", "like로 두 대상을 비교해요: @0, @1.", "like を使ってたとえているよ。@0 と @1。","用 like 比较两者：@0 和 @1。"),
        L("It calls one thing another: @0 → @1.", "한 대상을 다른 대상이라고 표현해요. @0 → @1.",
          "あるものを別のものと言い表しているよ。@0 → @1。","把一种事物直接说成另一种：@0 → @1。"),
        L("It describes what happened without a comparison.", "비유 없이 있었던 일을 그대로 말해요.",
          "何かにたとえず、起きたことをそのまま伝えているよ。","直接描述发生的事，没有用比喻。")
      ];
      if (challenge) methods[0] = L("“As” or “like” compares @0 and @1.", "as나 like로 비교해요: @0, @1.",
        "as や like でたとえているよ。@0 と @1。","用 as 或 like 比较@0和@1。");
      return six(bank).map(([line,j,a,b]) => ask(fill(directions,line),terms[j],terms[(j+1)%3],terms[(j+2)%3],fill(methods[j],a,b)));
    });

  ela(6,"context",L("Context clues","문맥으로 낱말 뜻 찾기","文脈から意味を探る","根据上下文猜词义"),
    S("The dim room had little light."), ({six,ask,challenge}) => {
      // Short independent passages. Each clue makes the intended sense explicit.
      const bank = [
        ["The tide receded, exposing more sand.","receded","moved back","rose","froze",L("More sand shows when water moves back.","물이 물러나면 모래가 더 드러나요.","水が引くと砂がもっと見えるよ。","水退去时，更多沙地露了出来。")],
        ["Our stop was brief, just a minute.","brief","short","late","noisy",L("One minute is a short stop.","1분밖에 머물지 않았어요.","1分だけの短い停車だよ。","只停了一分钟，时间很短。")],
        ["After a ten-hour hike, I was exhausted and went straight to bed.","exhausted","very tired","curious","lonely",L("A long hike and immediate rest suggest tiredness.","오래 걷고 곧장 잠자리에 들었으니 몹시 피곤했겠죠.","長く歩いたあと、すぐに寝たのが手がかりだよ。","走了很久，一回来就睡，说明很累。")],
        ["We could barely see the trees in the dense fog.","dense","thick","warm","thin",L("Thick fog hides trees.","안개가 짙어서 나무가 잘 안 보여요.","霧が濃いと木が見えにくいよ。","雾太浓，所以看不清树。")],
        ["A boat was visible: I could see it from the beach.","visible","in sight","hidden","broken",L("“Could see it” gives the meaning.","could see it은 눈에 보였다는 뜻이에요.","could see it は見えたという意味だよ。","could see it 就是看得见。")],
        ["The path was narrow. Only one bike could fit.","narrow","not wide","slippery","endless",L("Room for one bike tells us about width.","자전거 한 대만 지나갈 만큼 폭이 좁아요.","自転車1台分の幅しかないね。","只能容下一辆自行车，说明路很窄。")],
        ["The crowd was silent. No one made a sound.","silent","quiet","angry","cheerful",L("No sound means quiet.","아무 소리도 들리지 않았어요.","音がしないので静かだね。","没有声音，就是很安静。")],
        ["The tunnel was illuminated by rows of lamps.","illuminated","lit up","blocked","widened",L("Lamps give off light.","등불이 터널을 환하게 밝혀요.","ランプの光がトンネルを照らすよ。","一排排灯照亮了隧道。")],
        ["We postponed the game from Monday to Friday.","postponed","delayed","cancelled","started",L("The game moved to a later day.","경기를 나중 날짜로 미뤘어요.","試合の日を後にずらしたよ。","比赛改到更晚的日期了。")],
        ["The soup was scalding, far too hot to taste.","scalding","very hot","too salty","cold",L("“Too hot to taste” tells us the temperature.","너무 뜨거워서 맛볼 수도 없었어요.","味見できないほど熱かったんだね。","汤太烫，没法尝。")],
        ["The canoe was stationary. It did not move at all.","stationary","still","fast","upside down",L("It did not move.","카누가 전혀 움직이지 않았어요.","カヌーは少しも動かなかったよ。","独木舟一动不动。")],
        ["We spotted an enormous seal, twice as big as the others.","enormous","very large","young","tiny",L("Twice as big is a clue to size.","다른 물범보다 두 배나 컸어요.","ほかの2倍という大きさが手がかりだよ。","它有其他海豹的两倍大。")]
      ];
      const question = L("What does “@0” mean? @1","@0의 뜻은? @1","@0 の意味は？ @1","@0 是什么意思？@1");
      // Keep the target senses but replace direct definitions with contextual evidence.
      const infer = challenge ? [
        ["As the tide receded, we walked farther out on the sand.","walked farther out"],
        ["The visit was brief. We had time for one song.","one song"],
        ["Exhausted, she fell asleep before dinner.","fell asleep"],
        ["In the dense fog I could not see the next lamp.","could not see"],
        ["At dawn the island became visible. I saw its cliffs.","saw its cliffs"],
        ["The trail was narrow, so we walked single file.","single file"],
        ["The hall fell silent. I could hear a pin drop.","hear a pin drop"],
        ["A flash illuminated the cave. We saw every crack.","saw every crack"],
        ["We postponed the trip until next week.","until next week"],
        ["The tea was scalding, so I let it cool.","let it cool"],
        ["The bike stayed stationary while its wheels spun on a stand.","on a stand"],
        ["An enormous wave rose higher than the roof.","higher than the roof"]
      ] : null;
      return six(bank).map(([line,word,a,b,c,why]) => {
        if (challenge) {
          const [passage,clue] = infer[bank.findIndex(row=>row[1]===word)];
          return ask(fill(question,word,passage),a,b,c,fill(
            L("Clue: “@0” → @1.", "단서: “@0” → @1.", "手がかり：「@0」 → @1。","线索：“@0” → @1。"),clue,a));
        }
        return ask(fill(question,word,line),a,b,c,why);
      });
    });

  ela(7,"transitions",L("Linking ideas","문장을 잇는 표현","考えをつなぐ表現","连接语"),
    S("It rained, so we went inside."), ({six,ask,challenge}) => {
      const links = [
        ["Contrast","대조","対比","转折","However","Therefore","For example"],
        ["A result","결과","結果","结果","Therefore","However","For example"],
        ["An example","예시","例示","举例","For example","However","Therefore"]
      ];
      const why = [
        L("“However” introduces a contrast.","However는 앞 내용과 대조되는 내용을 이어요.","However は前の内容と対照的なことを示すよ。","However 表示转折。"),
        L("“Therefore” introduces a result.","Therefore는 앞 내용에 따른 결과를 이어요.","Therefore は前の内容から導かれる結果を示すよ。","Therefore 引出结果。"),
        L("“For example” introduces a specific case.","For example은 구체적인 예를 들어요.","For example は具体例を示すよ。","For example 引出具体例子。")
      ];
      const bank = [
        ["It rained hard. ___, the game went ahead.",0],
        ["The trail was steep. ___, we reached the top with ease.",0],
        ["We missed the last ferry. ___, we had to stay overnight.",1],
        ["The road flooded. ___, the bus took a detour.",1],
        ["Some birds dive for food. ___, loons catch fish underwater.",2],
        ["We can reuse things. ___, an old jar can hold pencils.",2],
        ["Kai practised daily. ___, the solo still felt difficult.",0],
        ["The bag looked heavy. ___, it felt light.",0],
        ["The tide covered the path. ___, we turned back.",1],
        ["We had only one paddle. ___, we had to take turns.",1],
        ["Many tools measure length. ___, a ruler measures short lengths.",2],
        ["Vancouver has many parks. ___, Stanley Park is by the sea.",2]
      ];
      const direction = L("Show @0: @1","@0를 나타내는 표현은? @1","@0を示す語句は？ @1","选择表示@0的连接语：@1");
      return six(bank).map(([line,j]) => {
        const [en,ko,ja,zh,a,b,c] = links[j];
        const cue = L(en.toLowerCase(),ko,ja,zh);
        const prompt = L(...Object.keys(cue).map(lang => fill(direction,cue[lang],line)[lang]));
        // Infer the relationship independently rather than naming it in the prompt.
        return ask(challenge ? line : prompt,a,b,c,why[j]);
      });
    });


  // English mini-lessons. Each strand contains two disjoint pairs before mixing.
  // The reading selection stays in English; the teacher prompts are localized.
  const readerHints = {};
  function strand(title, prompt, rule, lines, view='passage') {
    const parse = text => {
      const [line, key, alternative, other, evidence, image] = text.split('|');
      return {line,key,alternative,other,evidence,image};
    };
    return {title,prompt,rule,view,items:lines.map(line=>line.split('~').map(parse))};
  }
  function reading(grade, slug, title, intro, goal, model, hint, extra, sample, sections) {
    const id = 'g'+grade+'-'+slug;
    readerHints[id] = hint;
    const select = (bank, mix, n) => mix(n>2 ? bank : bank.filter((_,i)=>i%2===n-1)).slice(0,2);
    const build = (take, ask, hard) => sections.flatMap(group =>
      take(group.items).map(pair => {
        const v = pair[hard ? 1 : 0];
        const explanation = L(...Object.values(group.rule).map(rule=>rule+' '+v.evidence));
        return ask(group,v,explanation);
      })
    );
    ela(grade, slug, title, S(intro), ({mix, ask, challenge, set}) => build(
      bank=>select(bank,mix,set),
      (group,v,why)=>ask(L(...Object.values(group.prompt).map(p=>p+' '+v.line)),v.key,v.alternative,v.other,why),
      challenge), {model,goal});
    topics.at(-1).readingLines = sections.flatMap(group=>group.items.flatMap(pair=>pair.map(v=>v.line)));
    topics.at(-1).reader = ({sample: pick,make,hard}) => {
      const items = build(bank=>pick(bank,2), (group,v,why)=>
        make(group.title,group.prompt,{kind:"reader",line:v.line,view:group.view,image:v.image||''},
          [v.key,v.alternative,v.other],why),hard);
      items[5].followUp = {
        style:grade===0?'draw':'lines',prompt:extra,
        sample:L('Example: '+sample,'예시: '+sample,'例：'+sample,'示例：'+sample)
      };
      return items;
    };
  }

  const checkClue = L("Find a clue.","단서를 찾아요.","手がかりを探そう。","找线索。");
  const pointWords = L("Point and read.","짚으며 읽어요.","ゆびで なぞろう。","指着读。");
  const editTip = L("Read it aloud.","소리 내어 읽어요.","声に出そう。","读出声来。");
  const setting = L("Setting","배경","場所","地点");
  const where = L("Where are they?","어디에 있나요?","どこに いる？","在哪里？");
  const placeRule = L("Place clue:","장소 단서:","場所のヒント：","地点线索：");
  const whatLesson = L("Which lesson fits?","어떤 교훈을 얻나요?","どんなことが学べる？","有什么启示？");
  const themeRule = L("Look at what changed:","변화를 봐요:","変化に注目：","注意变化：");
  const message = L("Message","주제","伝えたいこと","主题");

  reading(3,'story',L("Story clues","이야기의 실마리","物語の手がかり","故事线索"),
    "Who has a problem?",L("Use details to find the setting, problem and lesson.","단서를 바탕으로 배경과 문제, 교훈을 찾아요.","手がかりから場所、問題、教訓を見つけよう。","从细节找出地点、困难和道理。"), "Tia pets a cow by a barn. Place: a farm.",
    checkClue, L("Write a new ending that shows kindness.","친절이 드러나는 새로운 결말을 써요.","親切さが伝わる新しい結末を書こう。","另写一个表现善意的结尾。"),
    "A friend offered help, and they finished together.",[
    strand(setting,where,placeRule,[
      "A ferry tied up at our dock.|harbour|field|forest|ferry, dock~Masts swayed. A ferry tied up.|harbour|station|airport|masts, ferry",
      "Kit borrowed a book at the library.|library|pool|farm|library~Kit scanned a library card to borrow a book.|library|bookshop|cinema|borrow, library card",
      "We waved to the goalie on the ice rink.|rink|beach|shop|ice rink~A goalie skated past the net.|rink|field|pool|skated, goalie",
      "We carried seeds into the garden.|garden|gym|desk|garden~We knelt by the rows of tomato plants.|garden|market|kitchen|rows of plants"
    ]),
    strand(L("The problem","문제 상황","困ったこと","遇到的困难"),L("What gets in the way?","무엇이 방해가 되나요?","何がじゃまをした？","遇到了什么障碍？"), L("The obstacle is here:","방해가 된 부분:","ここの言葉に注目：","困难在这里："),[
      "Max needs a ride. His bike has a flat.|flat tire|lost key|no food|a flat~Max pumped all night. The tire went flat again.|air leak|wet path|lost lock|flat again",
      "Jo has a kite but no wind.|still air|torn kite|no string|no wind~Jo ran with the kite. Not a leaf moved.|no wind|torn tail|no room|not a leaf moved",
      "Lin wants to read but lost her glasses.|no glasses|no book|loud music|lost her glasses~Lin held the book closer. Her glasses were gone.|blurry view|loud room|late bus|held it closer",
      "Gus cannot cross. The bridge is gone.|no bridge|no hat|late train|bridge is gone~A flood took the only bridge on Gus’s route.|no crossing|lost map|heavy pack|only bridge"
    ]),
    strand(message,whatLesson,themeRule,[
      "Lea fell, tried again and skated.|keep trying|go fast|give up|tried again~On her tenth try, Lea glided past the cones.|persistence|luck|fairness|tenth try",
      "Ava shared her lunch. Now both ate.|share|hurry|hide|both ate~Ava split her last roll so Ben could eat.|generosity|speed|patience|last roll",
      "One could not lift it. Together they could.|teamwork|quiet|speed|together~A second pair of hands got the cart moving.|teamwork|curiosity|luck|second pair",
      "Bo told the truth about the broken cup.|honesty|speed|fitness|truth~No one saw, but Bo admitted breaking the cup.|honesty|patience|practice|admitted"
    ])
  ]);

  // Beginning readers can point to each word as a partner reads the prompt.
  const syllable = L("Clap each beat.","리듬에 맞춰 손뼉 쳐요.","はくしゅを しよう。","一拍一拍地读。");
  const claps = L("How many syllables?","몇 음절인가요?","音のまとまりは いくつ？","有几个音节？");
  const sound = L("First sound","첫소리","はじめの おと","首音");
  const rhyme = L("Rhyming words","운이 맞는 낱말","おわりの おと","押韵词");
  const soundTip = L("Say both endings:","끝소리를 비교해요:","おわりの おと：","比较韵尾：");
  const soundPair = L("Which word rhymes?","끝소리가 같은 말은?","おわりの おとが おなじことばは？","哪个词押韵？");
  reading(0,'sounds',L("Sounds and beats","소리와 리듬","ことばの おと","语音和节奏"),"Which rhymes with fox?",
    L("Listen for the first sound, rhyme and syllables.","첫소리와 운, 음절을 들어요.","はじめの おとや ことばの リズムを きこう。","听首音、韵脚和音节。"),
    "fox · box: both end in the sound of ox.",pointWords,
    L("Draw a cat. Say a word that rhymes.","고양이를 그리고 cat과 운이 맞는 말을 해요.","ねこを かいて、cat と おわりの おとが おなじ ことばを いおう。","画一只猫，说一个和 cat 押韵的词。"),"cat, hat",[
    strand(sound,L("Same starting sound?","첫소리가 같은 말은?","はじめの おとが おなじ ことばは？","哪个词的首音相同？"),L("Start together:","같은 첫소리:","おなじ はじまり：","相同的首音："),[
      "cat|cup|sun|tree|cat, cup|cat~kite|cat|pie|dog|kite, cat|kite",
      "dog|dig|hat|cat|dog, dig|dog~shoe|ship|sun|sock|shoe, ship|shoe",
      "ball|bat|pie|fish|ball, bat|ball~fish|fan|ship|hat|fish, fan|fish",
      "sun|sock|tip|bat|sun, sock|sun~tree|toy|dry|bee|tree, toy|tree"
    ]),
    strand(rhyme,soundPair,soundTip,[
      "hat|mat|ham|man|hat, mat|hat~pie|sky|pin|pan|pie, sky|pie",
      "bell|shell|bus|pet|bell, shell|bell~bee|key|bed|bag|bee, key|bee",
      "sock|rock|sit|run|sock, rock|sock~boat|note|bit|book|boat, note|boat",
      "moon|spoon|mud|sip|moon, spoon|moon~lake|cake|lip|lick|lake, cake|lake"
    ]),
    strand(L("Beat count","음절 세기","おとの まとまり","数音节"),claps,syllable,[
      "egg|1|2|3|egg|egg~umbrella|3|2|1|um-brel-la|umbrella",
      "apple|2|1|3|ap-ple|apple~banana|3|2|1|ba-na-na",
      "nest|1|2|3|nest|nest~lemon|2|1|3|lem-on",
      "zipper|2|1|3|zip-per|zipper~rabbit|2|1|3|rab-bit"
    ],"print")
  ]);

  const seq = [
    L("Beginning","처음","はじめ","开头"),L("Middle","중간","なか","经过"),L("End","끝","おわり","结尾")
  ];
  const verbs3 = [
    [["dig","plant","water","bloom"],["wake","wash","dress","eat"],["mix","bake","cool","eat"],["draw","cut","glue","show"]],
    [["sit","read","close","stand"],["pack","walk","camp","sleep"],["fall","cry","rest","smile"],["look","pick","wash","bite"]],
    [["hop","run","jump","land"],["scoop","pour","stir","sip"],["wave","board","ride","leave"],["open","read","fold","mail"]]
  ];
  reading(0,'story',L("A story in order","순서대로 이야기해요","おはなしの じゅんばん","故事顺序"),"Wake up → eat → play",
    L("Find the first, middle and last action.","처음·가운데·마지막 행동을 찾아요.","はじめ・なか・おわりを さがそう。","找出开始、中间和最后的动作。"),
    "Roll → catch → toss. First: roll.", pointWords,
    L("Draw what happens after you wake up.","잠에서 깬 다음 하는 일을 그려요.","おきた あとに する ことを かこう。","画出起床后做的事。"),"I brush my teeth.",
    verbs3.map((group,j)=>strand(seq[j],[
      L("What comes first?","맨 처음은?","さいしょは？","最先是什么？"),
      L("What happens second?","두 번째는?","２ばんめは？","第二步是什么？"),
      L("What happens last?","마지막은?","さいごは？","最后是什么？")
    ][j],[
      L("Start on the left:","왼쪽부터 읽어요:","ひだりから：","从左边开始："),
      L("One step after the start:","처음 바로 다음:","はじめの つぎ：","第一步之后："),
      L("Finish on the right:","오른쪽 끝:","みぎの はし：","看最右边：")
    ][j],group.map(actions=>[actions.slice(0,3),actions].map(steps=>{
      const k=j===2?steps.length-1:j;
      return [steps.join(" → "),steps[k],...steps.filter((_,i)=>i!==k).slice(-2),steps[k]].join("|");
    }).join("~")),"steps")));

  const printWord = L("Word spaces","띄어쓰기","ことばの あいだ","单词间隔");
  const spaceRule = L("Read each word:","낱말을 하나씩 읽어요:","ひとつずつ よもう：","逐词读：");
  const caps = L("Capitals","대문자","大文字","大写");
  const sentences = [
    ["Dogs run.","Ants march.","Frogs hop.","Birds sing."],
    ["We see her.","You like milk.","They pick pears.","She reads books."],
    ["I can go.","Kai can swim.","Mia is here.","We are home."]
  ];
  const printWhy = L("Read left to right:","왼쪽에서 오른쪽으로:","ひだりから みぎへ：","从左向右读：");
  const markRule = L("A period tells. A question mark asks.","설명은 마침표, 질문은 물음표예요.","文は .、質問は ? でおわるよ。","陈述用句号，提问用问号。");
  const reviseShort = L("Write a sentence about a pet. Check spaces.","동물에 대해 한 문장을 쓰고 띄어쓰기를 확인해요.","ペットの文を書き、ことばの間を見よう。","写一句关于宠物的话，检查空格。");
  const endBank = [
    "Is it hot ___|?|.|,|Is it…?~Has Dan left ___|?|.|,|Has Dan…?",
    "I am full ___|.|?|,|I am… .~We can start now ___|.|?|,|We can… .",
    "Can we go ___|?|.|,|Can we…?~Did it stop raining ___|?|.|,|Did it…?",
    "We sit down ___|.|?|,|We sit… .~My brother has a turtle ___|.|?|,|My brother has… ."
  ];
  reading(0,'print',L("Read the words","낱말 읽기","ことばを よもう","认读单词"),"We can hop.",
    L("Read from left to right. Notice spaces and marks.","왼쪽부터 낱말과 문장부호를 읽어요.","ひだりから ことばと しるしを みよう。","从左向右读，注意空格和标点。"),
    "I can jump. First word: I.",pointWords,
    L("Draw a sun. Write the word sun.","해를 그리고 sun이라고 써요.","おひさまを かいて sun と かこう。","画太阳，写上 sun。"),"sun",[
    strand(L("Start here","시작 낱말","はじめの ことば","第一个词"), L("First word?","첫 낱말은?","はじめの ことばは？","第一个词是？"),printWhy,
      sentences[1].map((s,i)=>[s,sentences[2][i]].map(line=>{
        const words=line.slice(0,-1).split(' '); return [line,...words,words[0]].join('|');
      }).join('~')),'print'),
    strand(printWord,L("How many words?","몇 낱말인가요?","ことばは いくつ？","有几个单词？"),spaceRule,
      [["Cats nap.","A cat is here."],["I can hop.","A dog ran."],["Bees buzz.","I like green peas."],["Ana likes art.","We see red."]].map(pair=>pair.map(s=>{
        const parts=s.split(' '),n=parts.length;return [s,n,n-1,n+1,parts.join(' / ')].join('|');
      }).join('~')),'print'),
    strand(L("End marks","끝 부호","おわりの しるし","句末标点"),L("Which mark fits?","어떤 부호가 맞나요?","どの しるし？","用哪个标点？"),markRule,endBank,'print')
  ]);
  reading(1,'print',L("Sentence workshop","문장 만들기","文を つくろう","写句子"),"Sam / runs / fast.",
    L("Check word order, capitals and end marks.","어순과 대문자, 문장부호를 살펴요.","ことばの 順番、大文字、文のおわりを 見よう。","检查语序、大写和标点。"),
    "play / I → I play.",editTip,reviseShort,"My dog likes sticks.",[
    strand(L("Make sense","뜻이 통하는 문장","よく わかる文","通顺的句子"),L("Which word fits?","알맞은 낱말은?","どの ことばが あう？","填哪个词？"),spaceRule,[
      "Birds ___ high.|fly|blue|rug|Birds fly high.~At noon, birds ___ high.|fly|flying|flies|birds fly",
      "The ___ barks.|dog|jumps|fast|The dog barks.~Our small ___ barks.|dog|dogs|ran|small dog barks",
      "I ___ a pen.|have|soft|his|I have a pen.~Today I ___ two pens.|have|has|with|I have",
      "A ___ can swim.|fish|and|go|A fish can swim.~A tiny ___ can swim.|fish|quick|swims|tiny fish"
    ],'print'),
    strand(caps,L("Which form fits?","어떤 표기가 맞나요?","どう 書く？","怎样写才对？"),L("Use a capital:","대문자 쓰기:","大文字にしよう：","用大写："),[
      "___ am six.|I|i|me|I am~Kai and ___ play. (i)|I|i|me|Kai and I",
      "My name is ___. (leo)|Leo|leo|leO|Leo~My friend is ___. (ali)|Ali|ali|alI|Ali",
      "___ is my dog. (this)|This|this|thiS|This~___ can we go? (when)|When|when|wHen|When",
      "___ like peas. (we)|We|we|wE|We~___ is that? (what)|What|what|whAt|What"
    ],'print'),
    strand(L("Tell or ask","말하기와 묻기","言う・聞く","陈述和提问"),L("Finish the sentence.","문장을 마쳐요.","文を しあげよう。","完成句子。"),markRule,[
      "Is Ana here ___|?|.|,|Is Ana…?~Where does Ana live ___|?|.|,|Where…?",
      "Tom likes juice ___|.|?|,|Tom likes… .~I know where that is ___|.|?|,|I know… .",
      "What is this ___|?|.|,|What…?~Will our bus be late ___|?|.|,|Will…?",
      "This is my house ___|.|?|,|This is… .~My sister can skate ___|.|?|,|My sister can… ."
    ],'print')
  ]);

  // Read a miniature scene; move from literal details to dialogue and order.
  const actor=L("Characters","등장인물","登場人物","人物");
  const who=L("Who does it?","누가 했나요?","だれが した？","是谁做的？");
  const actorTip=L("Find the action:","행동을 찾아요:","動きを さがそう：","找出动作：");
  const nounBank=[
    ["Ava","Eli","Rio","kicks","ball","field","grass","tree","ball"],
    ["Ian","Joy","Bea","picks","apple","farm","barn","lake","apple"],
    ["Kim","Bo","Ari","flies","kite","park","swings","store","kite"],
    ["Sol","Eve","Ada","sails","boat","lake","water","room","boat"]
  ];
  const tinyStory=L("Add a sentence that tells what happens next.","다음에 일어날 일을 한 문장으로 써요.","つぎに おこることを 一文で 書こう。","用一句话接着写。");
  reading(1,'story',L("Who, where and what","누가 어디에서 무엇을","だれが どこで なにを","人物、地点和事件"),"Who finds the shell?",
    L("Find a character, a place and an action.","인물과 장소, 행동을 찾아요.","人・場所・動きを さがそう。","找人物、地点和动作。"),
    "Maya runs in the rain. Who? Maya.", pointWords,tinyStory,"The friends go home.",[
    strand(actor,who,actorTip,nounBank.map(([a,b,c,v,x])=>
      [a+' '+v+' '+(x==='apple'?'an ':'a ')+x+'.',a,b,c,a+' '+v].join('|')+'~'+
      [b+' watches. '+c+' '+v+' the '+x+'.',c,b,a,c+' '+v].join('|'))),
    strand(setting,where,placeRule,[
      "We sit on a beach.|beach|class|farm|on a beach~We dig in sand by the sea.|beach|pool|field|sand, sea",
      "We walk in the woods.|woods|bus|shop|in the woods~We hike among tall pines.|woods|gym|class|tall pines",
      "We ride a train.|train|bus|car|a train~We ride on rails.|train|boat|horse|rails",
      "We shop at a market.|market|barn|den|at a market~We buy fruit at a stall.|market|gym|camp|buy fruit"
    ]),
    strand(L("What happens?","무슨 일이 생겼나요?","何が おきた？","发生了什么？"), L("Which thing is in the story?","이야기에 나온 물건은?","お話に 出てくるものは？","故事里有什么？"),L("Read after the action:","행동 뒤를 읽어요:","動きの あと：","读动作后的词："),
      nounBank.map(([a,b,c,v,x,,,,img],i)=>[
        [a+' '+v+' the '+x+'.',x,nounBank[(i+1)%4][4],nounBank[(i+2)%4][4],v+' the '+x,img],
        [b+' waves as '+c+' '+v+' a red '+x+'.',x,nounBank[(i+2)%4][4],nounBank[(i+3)%4][4],v+' a red '+x]
      ].map(row=>row.join('|')).join('~')))
  ]);
  reading(2,'story',L("Who said it? What came next?","말한 사람과 사건 순서","話した人と出来事の順序","说话人和事件顺序"),"“Wait!” said Ona.",
    L("Use speech and details to retell a scene.","대화와 단서를 보고 사건을 다시 말해요.","会話と手がかりでお話を伝えよう。","根据对话和细节复述故事。"),
    "“Come in,” said Ben. Speaker: Ben.",checkClue,tinyStory,"They head back to class.",[
    strand(L("Speaker","말한 사람","話した人","说话人"),L("Who spoke?","누가 말했나요?","だれの言葉？","谁说的？"),L("The speech tag tells us:","말한 사람의 단서:","話し手の手がかり：","说话人线索："),
      nounBank.map(([a,b,c],i)=>{
        const line=['Wait!','Look!','All aboard!','Over here!'][i];
        return ['“'+line+'” said '+a+'.',a,b,c,'said '+a].join('|')+'~'+
          [a+' saw '+b+'. “'+line+'” called '+c+'.',c,b,a,'called '+c].join('|');
      }),'quote'),
    strand(setting,where,placeRule,[
      "Crabs hide under rocks by the sea.|shore|shop|city|sea~Waves leave shells at our feet.|shore|road|farm|waves, shells",
      "We pick books from a library shelf.|library|barn|yard|library~Our books are due back today.|library|bus|zoo|books due back",
      "Bats fly from a dark cave.|cave|sea|park|cave~We turn on lights in a rocky tunnel.|tunnel|meadow|beach|rocky tunnel",
      "We row on a quiet lake.|lake|road|desk|lake~We row on calm water all ringed by land.|lake|ocean|road|ringed by land"
    ]),
    strand(seq[1],L("What came second?","두 번째 일은?","二番目は？","第二件事是？"),L("Between the other events:","두 사건 사이:","二つの出来事の間：","在另两件事之间："),[
      "Mia ran, fell and got up.|fell|ran|got up|ran → fell~After Mia ran, she fell. Then she got up.|fell|got up|ran|ran → fell",
      "Tao drew, cut and taped.|cut|drew|taped|drew → cut~Tao taped it after he drew and cut it.|cut|taped|drew|drew → cut",
      "Lee dug, planted and watered.|planted|dug|watered|dug → planted~Lee watered after digging and planting.|planted|watered|dug|dug → planted",
      "Zoe sat, read and waved.|read|sat|waved|sat → read~Before waving, Zoe sat and read.|read|waved|sat|sat → read"
    ])
  ]);

  const parts=L("Parts of a text","글의 구성","文章の部分","文本的组成");
  const titleHelp=L("A heading names the topic:","제목이 알려 주는 주제:","見出しからわかる話題：","标题说明主题：");
  const textPurpose=L("Purpose","글의 목적","目的","目的");
  const readingLook=L("Look at the layout.","글의 배치를 봐요.","配置を見よう。","看看版式。");
  const role=L("Which part?","어떤 부분인가요?","どの部分？","哪一部分？");
  const direction=L("Follow this clue:","이 단서를 봐요:","ここに注目：","注意这个线索：");
  const chooseTitle=L("Which heading fits?","알맞은 제목은?","合う見出しは？","哪一个标题合适？");
  const useTitle=L("Write a heading for a page about rain.","비에 관한 글의 제목을 써요.","雨についての文に見出しをつけよう。","给有关雨的一页写标题。");
  const featureBank=[
    ["The name of a book","The name on a book cover","title","author","page","name"],
    ["The writer of a book","Who wrote the words?","author","title","chapter","writer"],
    ["The person who drew the pictures","Who made the book art?","illustrator","title","page","art"],
    ["One numbered side of a sheet","A book has 24 of these numbered sides","page","author","title","numbered side"],
    ["A section in a longer book","Part of a novel with its own title","chapter","author","cover","section"],
    ["A place to type what you seek","Type a word here to find a site","search box","heading","page","type to find"],
    ["A group of linked pages online","A school’s linked pages online","website","cover","chapter","online pages"],
    ["A label above a section","Words above a section naming its topic","heading","diagram","author","section label"]
  ];
  const feature=(rows)=>rows.map(([a,b,k,d,e,why])=>[a,b].map(line=>[line,k,d,e,why].join('|')).join('~'));
  const readCover = [
    ["Sun Boats","Rain Hats","Pia","Bea"],["My Dog","Snow","Tom","Joe"],
    ["Tiny Crab","Giant Sky","Uma","Leo"],["Lilies","Lost Map","Ken","Ava"]
  ];
  reading(1,'books',L("Books and screens","책과 화면 읽기","本と画面","图书和屏幕"),"A book by Nia",
    L("Find the title, the author and parts of a text.","제목과 글쓴이, 글의 구성을 찾아요.","題名と作者、本の部分を見つけよう。","找出书名、作者和各个部分。"),
    "A Blue Door / by Sal. Author: Sal.",pointWords,useTitle,"Rain on the Roof",[
    strand(L("Book covers","책 표지","表紙","封面"),L("Who wrote the book?","누가 글을 썼나요?","だれが 書いた？","谁写了这本书？"), L("Look after by:","by 뒤를 봐요:","by の あと：","看 by 后面："),
      readCover.map(([x,y,a,b])=>[x+' / by '+a,a,b,'Lin','by '+a].join('|')+'~'+[y+' / by '+b+' / art: '+a,b,a,'Kai','by '+b].join('|'))),
    strand(parts,role,direction,feature(featureBank.slice(0,4)),'print'),
    strand(L("Book or web?","책과 웹","本とウェブ","书和网页"),role,direction,feature(featureBank.slice(4)),'print')
  ]);
  const lookupRows=[
    ["Paws","Fur","Claws"],["Nests","Eggs","Chicks"],["Seed","Root","Leaf"],["Sky","Rain","Snow"]
  ];
  reading(2,'books',L("Use a contents page","차례와 시각 자료","目次と図を使う","目录和图示"),"Plants / Roots 2 • Leaves 6",
    L("Read headings, labels and page numbers.","제목·이름표·쪽 번호로 정보를 찾아요.","見出し・ラベル・ページ番号を読もう。","看标题、标签和页码。"),
    "Contents: Trees 3, Birds 8. Birds start on p. 8.",readingLook,useTitle,"Why Rain Falls",[
    strand(parts,role,direction,feature([
      ["Picture with labels","An image naming each part","diagram","index","author","labels"],
      ["List of chapters with page numbers","List at the front showing where topics start","contents","cover","website","list at the front"],
      ["The line under a picture about it","Words describing a photo beneath it","caption","page","title","under a picture"],
      ["A site’s home screen","One screen of text and links on a site","web page","book","chapter","on a site"]
    ]),'print'),
    strand(L("Page numbers","쪽 번호","ページ番号","页码"), L("First page of the last topic?","마지막 주제는 몇 쪽부터인가요?","最後の話題は何ページから？","最后一个主题从哪页开始？"),
      L("Read the last entry:","마지막 항목을 봐요:","最後の項目：","看最后一项："),lookupRows.map(([a,b,c],i)=>
        [a+' '+(i+2)+' • '+b+' '+(i+5),i+5,i+2,i+3,b+' '+(i+5)].join('|')+'~'+[a+' '+(i+1)+' • '+b+' '+(i+4)+' • '+c+' '+(i+7),i+7,i+4,i+1,c+' '+(i+7)].join('|'))),
    strand(L("Heading clues","제목 단서","見出しのヒント","标题线索"),chooseTitle,titleHelp,[
      "A cub grows into a bear.|Bears|Stars|Boots|cub, bear~A cub learns to catch fish.|Bear cubs|Stars|Boats|cub",
      "Rain fills a puddle.|Rain|Clocks|Hair|rain~Drops fall and umbrellas open.|Rainy days|Sunny days|Lunch|umbrellas",
      "A plant needs water.|Plant care|Games|Glass|plant~Water the roots and give it light.|Plant care|Races|Rocks|roots, light",
      "We walk to school.|School trip|Toys|Boats|school~On our walk, we pass the school gate.|Our walk|Our boat|Our kite|walk"
    ])
  ]);

  // Two grade bands revisit spelling families before joining related thoughts.
  const bridge=L("Join ideas","생각 잇기","文をつなぐ","连接句子");
  const punct=L("Fix the sentence","문장 고치기","文を直す","修改句子");
  const chooseEdit=L("Which edit is correct?","올바르게 고친 것은?","正しく直したのは？","哪种修改正确？");
  const spellingClue=L("Look at the spelling:","철자를 봐요:","つづりに注目：","观察拼写：");
  const joinClue=L("Use the link that shows:","이런 관계를 나타내요:","文の関係：","前后关系：");
  const linker=L("Which link fits?","어떤 말로 이을까요?","どの語でつなぐ？","用哪个连接词？");
  const soundBanks=[
    ["cat","hat","can","dog","bat","mat","bet","map"],["pin","tin","pie","sun","win","fin","wine","fan"],
    ["hop","top","hot","bed","mop","pop","map","pool"],["run","bun","rug","bag","sun","fun","sung","fan"],
    ["light","sight","lit","song","bright","night","bite","net"],["reach","teach","read","red","beach","peach","bee","bench"],
    ["train","rain","ran","trim","brain","chain","lane","chin"],["float","boat","flat","flood","goat","coat","cot","note"]
  ];
  const familyTitle=L("Word families","낱말 묶음","ことばの仲間","词族");
  const familyQuestion=L("Same spelling from first vowel?","모음부터 철자가 같은 말은?","母音から後のつづりが同じ語は？","从元音起拼写相同的是？");
  const editAtEnd=L("Write two sentences. Join them with and.","두 문장을 쓰고 and로 연결해요.","二つの文を and で結ぼう。","用 and 把两个句子连起来。");
  const edits=[
    ["my cat naps","My cat naps.","my cat naps.","My cat naps?","we sing","We sing.","we sing.","We sing"],
    ["can i go","Can I go?","Can i go?","Can I go.","do i fit","Do I fit?","Do i fit?","Do I fit."],
    ["we saw sam","We saw Sam.","We saw sam.","we saw Sam.","liz came in","Liz came in.","may came in.","Liz came In."],
    ["where is bob","Where is Bob?","Where is bob?","Where is Bob.","who saw jo","Who saw Jo?","Who saw jo?","Who saw Jo."],
    ["i will help","I will help.","i will help.","I will help","we cannot go","We cannot go.","we cannot go.","We cannot go"],
    ["did ray ask","Did Ray ask?","Did ray ask?","Did Ray ask.","will i miss it","Will I miss it?","Will i miss it?","Will I miss it."],
    ["i need a coat","I need a coat.","i need a coat.","I need a coat","we won again","We won again.","We won Again.","we won again."],
    ["when is art","When is art?","when is art?","When is art.","can pat stay","Can Pat stay?","Can pat stay?","Can Pat stay."]
  ];
  const links=[
    ["It rained, ___ we got wet.","It snowed, ___ the yard turned white.","so","result"],
    ["Are you in, ___ are you out?","Do we turn left, ___ do we turn right?","or","choice"],
    ["It was cold, ___ we wore coats.","The sun set, ___ we lit a lamp.","so","result"],
    ["Will we run, ___ will we walk?","Should I wait, ___ should I leave?","or","choice"],
    ["We were tired, ___ we kept going.","It was noon, ___ the sky was dark.","but","contrast"],
    ["I forgot my pen, ___ I borrowed one.","My bus broke down, ___ I was late.","so","result"],
    ["It was sunny, ___ I felt cold.","We lost the race, ___ we still smiled.","but","contrast"],
    ["The jar fell, ___ it broke.","The river rose, ___ the path flooded.","so","result"]
  ];
  for (const grade of [2,3]) {
    const band=rows=>rows.slice((grade-2)*4,(grade-1)*4);
    reading(grade,'build',grade===2?L("Words into sentences","낱말로 문장 만들기","ことばから文へ","组词造句"):L("Word patterns and editing","철자 규칙과 문장 다듬기","つづりの規則と推敲","拼写规律与改句"),
      grade===2?"cat, hat, ___":"Which word joins these ideas?",
      L("Match endings, join ideas and edit a sentence.","끝 철자를 맞추고 생각을 이어 문장을 고쳐요.","語尾を合わせ、考えをつなぎ、文を直そう。","匹配词尾，连接想法，修改句子。"),
      grade===2?"pan, fan: both end in an.":"It got late, so I left. So shows a result.",editTip,editAtEnd,"Lou ran, and I walked.",[
      strand(familyTitle,familyQuestion,spellingClue,band(soundBanks).map(row=>[0,4].map(n=>{
        const [a,b,c,d]=row.slice(n,n+4);return [a,b,c,d,a+' / '+b].join('|');
      }).join('~')),'print'),
      strand(bridge,linker,joinClue,band(links).map(([a,b,k,why])=>[a,b].map(s=>
        [s,k,...(grade===2?['so','or','nor']:['but','so','nor']).filter(x=>x!==k),why].join('|')).join('~')),'print'),
      strand(punct,chooseEdit,L("Check capitals and end marks:","대문자와 부호를 살펴요:","大文字と文末を確かめる：","检查大写和标点："),band(edits).map(row=>
        [0,4].map(n=>[...row.slice(n,n+4),row[n+1]].join('|')).join('~')),'print')
    ]);
  }

  // A class magazine: different excerpts by grade. Read across story, guide,
  // fact file and notice, then use the layout rather than guessing by length.
  const textTypes=['fantasy','instructions','field notes','invitation'];
  const samples=[
    [
      ["My coat grew wings.","My boots argued over which way was north."],
      ["Fold twice. Cut along the line.","First shake the jar. Now wait for the sand to settle."],
      ["Pond, 9 am: two frogs.","11 am, pond edge: a frog hopped into the reeds."],
      ["Please come to my party!","Will you join us at the book swap on Friday?"]
    ],[
      ["The moon borrowed my bike.","My shadow slipped away to start its own school."],
      ["Set the dial. Press start.","Before you plant, soak the seeds in warm water."],
      ["Dawn, beach: six gulls feeding.","Low tide, bay: counted three crabs under one rock."],
      ["Join us for a picnic on Saturday.","We hope you can attend our garden opening at noon."]
    ],[
      ["The troll packed a jar of dreams.","By law every cloud had to apply for a passport."],
      ["Add yeast, then stir.","Keep the lid loose until the dough doubles."],
      ["Trail, 6 pm: one deer seen.","July 4, south slope: two does grazing, no fawns seen."],
      ["Come to the play at 6 pm.","Your presence is requested at the opening night gala."]
    ],[
      ["The river whispered my future.","The last spell locked the rain in a glass bell."],
      ["Number the cards, then sort them.","Remove the sample only after the timer sounds."],
      ["Estuary, noon: 15 geese landed.","West marsh, 6:40: a flock split into two groups."],
      ["Be our guest at the library launch.","We saved you a seat for the launch. Please join us."]
    ],[
      ["The wizard froze time for a fee.","A century passed in the mirror before I blinked."],
      ["Record the date and seal the jar.","To avoid damage, wrap each tile before packing."],
      ["Glacier, noon: 2°C in shade.","12:15, ridge: meltwater pooling below the ice."],
      ["Please join our public debate.","We would be honoured to host you at our forum."]
    ]
  ];
  const topicsByGrade=[
    [["Rain","Snow","Fog"],["Fish","Seals","Birds"],["Runs","Hikes","Swims"],["Trees","Vines","Moss"]],
    [["Maps","Trails","Rivers"],["Buds","Leaves","Seeds"],["Spiders","Bees","Ants"],["Fins","Tails","Scales"]],
    [["Light","Sound","Heat"],["Soil","Compost","Roots"],["Wind","Waves","Tides"],["Geese","Loons","Owls"]],
    [["Ice","Rain","Runoff"],["Solar","Wind","Hydro"],["Lakes","Oceans","Rivers"],["Milk","Eggs","Bread"]],
    [["Transit","Housing","Parks"],["Lab","Survey","Sources"],["Plays","Poetry","Essays"],["Styles","Words","Voice"]]
  ];
  const medium=L("Choose a format","전달 방식 고르기","伝え方を選ぶ","选择形式");
  const audience=L("Which format works best?","가장 알맞은 형식은?","最も合う伝え方は？","最合适的形式是？");
  const pickLayout=[
    ["Show where the gym is","Show a new student how to find the art room","map","recipe","poem","find the location"],
    ["Explain a life in dates","Show the order of a writer’s life events","timeline","menu","map","dates"],
    ["Compare two teams’ totals","Show visitors which club sold more tickets","bar graph","letter","map","compare totals"],
    ["Label the parts of a leaf","Identify each part of a flower in a textbook","diagram","diary","recipe","parts"],
    ["Give live music news by voice","Deliver a spoken update without a screen","audio clip","poster","chart","spoken"],
    ["Display a daily timetable","Let visitors look up each room and time","table","poem","portrait","schedule"],
    ["Show precise exits at a glance","Guide new visitors along three marked routes","map","song","memo","locations"],
    ["Show change by month","Show the rise and fall in monthly readings","line graph","portrait","poem","over time"]
  ];
  for(let g=3;g<=7;g++) {
    const subject=topicsByGrade[g-3];
    const heading=g<5?L("Book parts and genres","책의 구성과 글의 종류","本の構成とジャンル","书的结构和体裁"):L("Purpose and presentation","글의 목적과 전달 방식","目的と伝え方","目的和表达形式");
    const mediumRows=pickLayout.slice(Math.max(0,g-3),Math.max(0,g-3)+4);
    reading(g,'books',heading,"Diary, news or a how-to?",
      L("Use the form and layout to find meaning.","형식과 배치를 보고 정보를 찾아요.","形式と配置から意味を読み取ろう。","利用形式与版式理解内容。"),
      "Day 5: I miss home. A personal diary.",readingLook,
      g<6 ? L("Name a format for showing a route. Say why.","길 안내에 알맞은 형식과 이유를 써요.","道順を伝える方法と理由を書こう。","写出适合指路的形式和理由。"):
        L("Guide new students. Pick a format and two steps.","신입생을 안내할 형식과 두 단계를 써요.","新入生への案内の形式と二つの手順を決めよう。","为新同学选一种指路方式，写出两个步骤。"),
      g<6?"A map can show each turn.":"Map: start at the gate. Follow the path to class.",[
      strand(textPurpose,L("What kind of text is it?","어떤 종류의 글인가요?","何の文章？","这是什么类型的文本？"),
        L("Clue to its purpose:","목적을 알려 주는 단서:","目的の手がかり：","目的线索："),
        samples[g-3].map((pair,i)=>pair.map((line,j)=>[line,textTypes[i],textTypes[(i+1+j)%4],textTypes[(i+2+j)%4],
          ['magic','steps','observations','an event to join'][i]].join('|')).join('~'))),
      strand(L("Read the index","찾아보기 읽기","索引を読む","读索引"),
        L("Which entry covers page 8?","8쪽이 포함된 항목은?","8ページを含む項目は？","哪一项包含第8页？"),
        L("Find the range with 8:","8이 있는 범위:","8を含む範囲：","找出包含8的范围："),subject.map((names,i)=>
          [0,1].map(hard=>{
            const pick=(i+hard)%3, intervals=hard?['7–10','11–14','3–6']:['8–9','2–3','4–6'];
            const line=names.map((name,j)=>name+' '+intervals[(j-pick+3)%3]).join(' • ');
            return [line,names[pick],...names.filter((_,j)=>j!==pick),intervals[0]].join('|');
          }).join('~'))),
      strand(medium,audience,direction,feature(mediumRows))
    ]);
  }

  // Craft: a sound, a comparison and a sensory detail all serve distinct purposes.
  const soundDetails=[
    ["bees buzz","socks slide","birds hum","wet feet"],["cats climb","mice march","dogs bark","soft paws"],
    ["red roses","cool caves","wind blows","warm sand"],["fins flash","bright boats","rain falls","gold coin"],
    ["puddles pop","frogs flutter","pools shine","black cat"],["lazy lizards","tall trees","gold coins","red leaves"]
  ];
  const compareBank=[
    ["The sky is like a sheet.","The sky is a sheet of silk."],
    ["Heat rose like steam.","Heat was a thick blanket."],
    ["A stream curved like a snake.","A stream was a blue ribbon."],
    ["That bike is a rocket.","The bike flew like a bird."],
    ["Clouds were ships.","The clouds were as soft as cotton."],
    ["That path was a puzzle.","That path wound like a rope."]
  ];
  const feelings=[
    ["the scent of pine","a whiff of mint","smell","touch","sight"],
    ["a sharp tap at the door","gravel crunching under boots","sound","smell","sight"],
    ["a rough towel against skin","a stinging wind on my cheek","touch","smell","sound"],
    ["bright gold dots","a flash of blue in the dark","sight","sound","touch"],
    ["a howl in the distance","rain drumming on the roof","sound","touch","taste"],
    ["sour lemon on my tongue","a sweet hint of honey in my tea","taste","touch","sight"]
  ];
  const senseTitle=L("Sensory details","감각적 묘사","五感の描写","感官描写");
  const sensePrompt=L("Which sense stands out?","어떤 감각이 두드러지나요?","どの感覚が中心？","哪种感官最突出？");
  const soundTitle=L("Repeated first sounds","첫소리 반복","語頭の音の繰り返し","头韵");
  const literary=L("What device is used?","어떤 표현법을 썼나요?","使った技法は？","用了什么手法？");
  const simileRule=L("Look for a comparison:","무엇을 빗대는지 봐요:","たとえ方に注目：","观察比喻方式：");
  for (const g of [3,4,6,7]) {
    const idx = [3,4,6,7].indexOf(g);
    const four=values=>Array.from({length:4},(_,i)=>values[(i+idx)%values.length]);
    reading(g,'craft',L("Sound, senses and comparisons","소리·감각과 비유","音・感覚・たとえ","声音、感官和比喻"),
      "Five fish flip.",
      L("Notice repeated sounds and pictures made by words.","반복되는 소리와 말로 그린 장면을 살펴요.","音の繰り返しや表現から情景を想像しよう。","注意重复的声音和文字描绘的画面。"),
      "Seven seals: both words start with the s sound.",editTip,
      L("Describe the wind using like.","like로 바람을 묘사해요.","like で風をたとえよう。","用 like 描写风。"),"The wind felt like a cold hand.",[
      strand(soundTitle,L("Which pair repeats the sound?","첫소리가 반복되는 짝은?","同じ音で始まるのは？","哪一对重复了首音？"),
        L("Listen to both beginnings:","두 첫소리를 들어요:","二つの語の初め：","听两个词的首音："),four(soundDetails).map(([a,b,c,d])=>
          ['Find two '+a[0].toUpperCase()+' sounds.',a,c,d,a].join('|')+'~'+
          ['A line with alliteration ('+b[0].toUpperCase()+')',b,d,c,b].join('|')),'print'),
      strand(L("Simile or metaphor?","직유와 은유","直喩と隠喩","明喻和暗喻"),literary,simileRule,
        four(compareBank).map(pair=>pair.map(line=>{
          const marker=line.includes(' like ')?'like':line.includes(' as ')?'as':'';
          return [line,marker?'simile':'metaphor',marker?'metaphor':'simile','literal',marker||line].join('|');
        }).join('~'))),
      strand(senseTitle,sensePrompt,direction,four(feelings).map(([a,b,k,d,e])=>
        [a,b].map(s=>[s,k,d,e,s].join('|')).join('~')))
    ]);
  }
  const characterBank=[
    ["Jae kept trying after five falls.","Jae tied her skates for a sixth try.","persistent","careless","lazy","another try"],
    ["Tom split his only snack with me.","Tom had one bun. He gave me half.","generous","selfish","forgetful","shared food"],
    ["Ivy checked each knot twice.","Ivy tugged every knot before the climb.","careful","reckless","lost","checked knots"],
    ["Aya owned up to a mistake.","No one saw. Aya still admitted it.","honest","greedy","dishonest","told the truth"],
    ["Mo waited calmly in the long line.","The long delay did not upset Mo.","patient","angry","rushed","calm wait"],
    ["Ash asked how the engine worked.","Ash filled a notebook with questions.","curious","bored","sleepy","questions"],
    ["Paz let the new kid join in.","Paz pulled up a chair for the newcomer.","welcoming","unkind","jealous","invitation"]
  ];
  const scenes=[
    ["At sea, a storm broke our mast.","Waves rose and snapped the boat’s mast.","storm","lost key","traffic","broke the mast"],
    ["At camp we ran out of water.","All the camping flasks were empty.","no water","too much sun","wet tent","empty flasks"],
    ["At the rink my skate blade broke.","One broken blade stopped my ice routine.","broken skate","score","rain","blade"],
    ["The cave went dark. My torch failed.","A dead torch left me in a dark cave.","no light","noise","heat","torch failed"],
    ["Fog at the port hid our boat.","Mist erased the boat from sight.","poor view","no ticket","rough road","out of sight"],
    ["The hill was too steep to ride.","The slope forced us to push our bikes.","steep hill","traffic","mud","uphill climb"],
    ["A downpour flooded the stage.","The outdoor stage was under water.","flooding","lost script","noise","water on stage"]
  ];
  const infer = L("Reading between the lines","숨은 뜻 찾기","行間を読む","推断隐含信息");
  const voice = L("Point of view","시점","視点","叙述视角");
  const voiceLines = [
    ["I parked my bike and waved.","We turned back before the tide came in."],
    ["She waved at the racing ferry.","Luz thought of her old garden."],
    ["We hid the letter.","Against my better judgment, I opened it."],
    ["He quietly picked the lock.","Both boys wished they had stayed."]
  ];
  const storyIdeas=[
    ["They took turns. Both got to play.","By sharing one kite, both had a turn.","sharing","speed","secrecy","both had a turn"],
    ["A lie cost him his friends’ trust.","After one lie, her friends doubted the next tale.","trust","luck","sport","doubt after a lie"],
    ["We fixed it together, not alone.","Only with three sets of hands did it work.","teamwork","solitude","fame","many hands"],
    ["She practised daily and improved.","The same tune rang clear after 50 tries.","practice","luck","weather","many attempts"],
    ["Mali included a lonely classmate.","A spare chair ended Jon’s lonely lunches.","inclusion","travel","strength","no longer alone"],
    ["Our shortcuts caused more repairs.","Skipping checks meant fixing it twice.","care matters","luck","winning","repairs"],
    ["Bo faced his fear and spoke.","Hands shaking, Bo stepped up to the mic.","courage","wealth","silence","faced fear"]
  ];
  const pairRows=bank=>bank.map(([s,t,...rest])=>[s,t].map(line=>[line,...rest].join('|')).join('~'));
  for(let g=4;g<=7;g++) {
    const take=items=>items.slice(g-4,g);
    reading(g,'story',g===5?L("Narrators and characters","서술자와 인물","語り手と人物","叙述者和人物"):L("Character, conflict and theme","인물·갈등·주제","人物・葛藤・主題","人物、冲突与主题"),
      "What do actions reveal?", L("Infer meaning from what a character does.","인물의 행동을 보고 의미를 추론해요.","人物の行動から意味を読み取ろう。","从人物的行动推断含义。"),
      "Neve thanked the driver. Trait: polite.",checkClue,
      g===4?L("Quote a clue to a character trait. Explain.","성격을 드러내는 단서를 인용하고 설명해요.","人物の性格がわかる言葉を抜き出して説明しよう。","引用线索，解释它表现了什么性格。"):
        L("Show courage in a new setting. Write one line.","새로운 장소에서 용기를 보이는 장면을 한 문장으로 써요.","別の場所で勇気を示す場面を一文で書こう。","换一个地点，用一句话表现勇气。"),
      g===4?"“Gave me half” suggests generosity.":"At the pool Sam tried the high board at last.",[
      strand(actor,L("Which trait fits best?","가장 어울리는 성격은?","どの性格が合う？","哪种性格最合适？"),actorTip,pairRows(take(characterBank))),
      g===5 ? strand(voice,L("Who tells the story?","누가 이야기를 들려주나요?","だれの視点？","谁在叙述？"),
        L("Check the pronouns:","대명사를 봐요:","代名詞に注目：","看代词："),
        voiceLines.map((pair,i)=>pair.map(s=>[s,i%2?'third person':'first person',i%2?'first person':'third person','second person',s.split(' ').slice(0,5).join(' ')].join('|')).join('~'))):
      strand(infer,L("What blocks the plan?","계획을 막는 것은?","計画をさえぎるのは？","是什么阻碍了计划？"),direction,pairRows(take(scenes))),
      strand(message,whatLesson,themeRule,pairRows(take(storyIdeas)))
    ]);
  }

  // Newspaper workshop: short, fictional claims are examples, not real statistics.
  const evidence=L("Choose evidence","근거 선택","根拠を選ぶ","选择证据");
  const whatSupports=L("What supports this claim?","주장을 뒷받침하는 것은?","主張の根拠になるのは？","什么能支持这个论点？");
  const counter=L("A different view","다른 관점","別の視点","不同观点");
  const claims=[
    ["We need more chairs.","Our hall needs more seating.","8 stood","chairs are red","10 maps","8 had no seats"],
    ["The rink is popular.","Demand for skating is high.","full sessions","cold ice","new paint","no spots left"],
    ["The room is noisy.","Sound distracts our readers.","loud drills","round desks","blue books","drill noise"],
    ["A ramp helps access.","The new slope improved entry.","carts get in","a new roof","blue rail","carts can enter"],
    ["Our wait fell.","Service times improved.","9 to 4 min","3 to 9 min","red pens","5 min faster"],
    ["Waste went down.","We now discard less trash.","6 to 2 kg","6 to 9 kg","3 blue bins","4 kg less"],
    ["Fewer kids cycled.","Bike trips declined.","18 to 7","7 to 18","a bell","11 fewer trips"],
    ["The club grew.","Membership went up.","8 to 14","14 to 8","6 balls","6 more members"]
  ];
  const support=items=>strand(evidence,whatSupports,L("Relevant detail:","관련 근거:","関係する事実：","相关细节："),pairRows(items));
  reading(6,'persuade',L("What makes it convincing?","설득하는 방법","説得のくふう","怎样说服人"),"A feeling or a reason?",
    L("Tell emotional appeals from reasons and evidence.","감정에 호소하는 표현과 논리적 근거를 구별해요.","感情への訴えと論拠を区別しよう。","区分情感诉求和逻辑依据。"),
    "Think of their joy! This appeals to emotion.",checkClue,
    L("Give a reason to add a bench at a park.","공원에 벤치가 필요하다는 근거를 써요.","公園にベンチを増やす理由を書こう。","写出公园需要加长椅的理由。"),
    "Walkers need places to rest.",[
    strand(L("Type of appeal","설득 방식","訴え方","诉求类型"),L("What does this appeal to?","무엇에 호소하나요?","何に訴えている？","主要诉诸什么？"),direction,pairRows([
      ["Think how lonely that pup feels!","Imagine a puppy spending every night alone.","emotion","numbers","rules","lonely puppy"],
      ["Save $4 per ride: buy the pass.","Five rides cost $20; a pass costs $12.","savings","pity","fear","cost comparison"],
      ["Picture the joy on their faces!","Imagine their delight at our surprise.","emotion","law","data","joy"],
      ["Walk: it takes 5 min, not 12.","A 12-minute drive or a 5-minute walk?","time saved","sympathy","fear","5 vs. 12"]
    ])),
    support(claims.slice(0,4)),
    strand(L("Action words","행동을 촉구하는 말","行動の呼びかけ","行动呼吁"),L("What should the reader do?","독자에게 바라는 행동은?","読者に何を求める？","希望读者做什么？"),L("Look for a request:","요청 표현을 봐요:","依頼に注目：","找出请求："),pairRows([
      ["Join the clean-up!","Litter everywhere. Lend a hand on clean-up day.","help clean","buy a bag","eat lunch","join in"],
      ["Vote for our plan!","No new park without your yes vote!","vote yes","plant now","draw plans","vote"],
      ["Donate a coat today.","A spare jacket could keep a neighbour warm. Give one.","give a coat","buy shoes","sell wool","give one"],
      ["Bring a mug. Cut waste.","Skip a paper cup. Carry your own mug.","bring a mug","pick fruit","order lunch","your own mug"]
    ]),'quote')
  ]);
  reading(7,'argument',L("Claims and counterarguments","주장과 반론","主張と反論","论点和反驳"),"Claim, evidence or objection?",
    L("Weigh a claim against evidence and objections.","근거와 반론을 바탕으로 주장을 검토해요.","根拠と反論から主張を考えよう。","结合证据和反对意见审视论点。"),
    "Claim: We need trees. Reason: The yard lacks shade.",checkClue,
    L("Write an objection to making recess longer.","쉬는 시간을 늘리자는 주장에 반론을 써요.","休み時間の延長に反論を書こう。","写一条反对延长课间休息的理由。"),
    "It could leave less time for class.",[
    strand(L("Claims and data","주장과 자료","主張とデータ","主张和数据"),L("What kind of statement is it?","어떤 종류의 말인가요?","どんな文？","这是什么陈述？"),L("Notice the wording:","표현을 봐요:","言い方に注目：","注意措辞："),pairRows([
      ["We should open earlier.","An earlier opening is our best move.","proposal","count","question","suggests a change"],
      ["32 students entered.","The gate counter recorded 15 arrivals.","count","proposal","question","a number recorded"],
      ["Our club needs a new room.","We ought to relocate the club.","proposal","count","question","suggests a change"],
      ["Do we have enough time?","Could we finish before the deadline?","question","count","proposal","asks about time"]
    ])),
    support(claims.slice(4)),
    strand(counter,L("Which is an objection?","반론이 될 만한 것은?","反対する理由は？","哪项是反对理由？"),L("Find a drawback:","단점을 찾아요:","不利な点を探そう：","找出不利之处："),pairRows([
      ["Buy tablets for every class.","Equip every class with tablets.","high cost","less paper","quick lookup","budget"],
      ["Move the concert outside.","Let’s hold the concert in the field.","rain risk","more room","fresh air","weather"],
      ["End all weekend buses.","Stop weekend bus service to save fuel.","lost access","less fuel","lower costs","no transport"],
      ["Replace grass with pavement.","Pave the lawn for year-round use.","less habitat","less mud","no mowing","lost plant life"]
    ]))
  ]);

  // Paragraph editing and Canadian English. Distractors are samples to revise,
  // not judgements about a learner's dialect or the quality of their voice.
  const detailsBank=[
    ["Our dog loves water.","Rex will do anything for a swim.","dives in","likes bones","is brown","swimming"],
    ["My aunt fixes bikes.","Aunt May repairs every bike on our block.","mends tires","reads maps","walks miles","bike repair"],
    ["The hill is icy.","The hill is slippery today.","we skid","we yawn","we wave","loss of grip"],
    ["Our garden draws insects.","Bugs visit our garden all day.","bees land","gulls fly","rain falls","insects"],
    ["Our class reuses things.","We give old objects another use.","jars as cups","new pens","hot tea","a new use"],
    ["The ferry was crowded.","Every corner of the ferry was packed.","no seats left","loud engine","blue sky","crowding"],
    ["Our library saves energy.","The library cut its power use.","lights dimmed","new covers","free loans","lower lighting"],
    ["Our club grew this term.","More students joined our group this term.","ten new names","more paper","warm room","new members"]
  ];
  const verbs4=[
    ["Yesterday I ___ home.","Yesterday we ___ home.","walked","walk","will walk","yesterday"],
    ["Each day she ___ here.","Each day one of us ___ here.","sings","sing","singing","one singer"],
    ["We ___ tomorrow. (go)","The trip is tomorrow. They ___. (go)","will go","went","gone","tomorrow"],
    ["Every day the birds ___ early.","At sunrise the birds in our garden ___.","wake","wakes","waking","birds"],
    ["The team ___ yesterday.","Last Sunday our team ___.","won","wins","will win","past time"],
    ["Each of us ___ a bag.","Every one of those kids ___ a bag.","has","have","having","each or every"],
    ["Next week we ___. (visit)","After next week the twins ___. (visit)","will visit","visited","visiting","future time"],
    ["The cats ___ outside daily.","Those cats by the gate ___ outside daily.","play","plays","playing","cats"]
  ];
  const capitalBank=[
    ["___ we stop?","___ we turn back?","Should","should","shOuld","capital at start"],
    ["Please ___ Tom.","Please ___ Ava.","wait,","wait.","wait?","address a person"],
    ["I met ___ yesterday.","My sister met ___ today.","Liam","liam","liAm","a name"],
    ["That is ___ hat. (one boy)","I found the ___ ball. (one boy)","the boy’s","the boys","the boys’","one owner"],
    ["Use Canadian -our: ___","Canadian -our: Add more ___.","colour","color","colur","-our"],
    ["The sign says ___ (place name)","The ferry reaches ___ today.","Victoria","victoria","VictOria","place name"],
    ["It belongs to us. ___ ours.","That is mine. ___ blue.","It’s","Its","Its’","It is"],
    ["We need pens___ paper and ink.","Pack boots___ hats and gloves.",",","?","!","a list"],
    ["I spoke to ___ (title + name)","We thanked ___ (title + name)","Dr. Li","dr. li","Dr. li","a name"],
    ["Canadian -re: town ___","Canadian -re: sports ___","centre","center","centr","-re"],
    ["The ___ wheels (one bike)","The ___ seat (one bike)","bike’s","bikes","bikes’","one owner"]
  ];
  const registerBank=[
    ["Formal note to a teacher","Request help from a principal","May I ask?","Yo!","Hey!","polite request"],
    ["Informal greeting to a friend","Casual text to a close friend","Hey!","Dear Sir,","Regards,","casual greeting"],
    ["Formal thanks in a letter","Thank the council in writing","Thank you.","Thx!","Cheers, pal!","formal thanks"],
    ["Formal request for a reply","Ask an editor to write back","Please reply.","Text me!","Ping me!","formal request"],
    ["Casual farewell to a friend","End a quick text to a buddy","See ya!","Sincerely,","Yours truly,","informal close"],
    ["Formal apology","Apologize to the board in writing","I apologize.","My bad!","Oops!","formal apology"],
    ["Casual way to say yes","Agree in a casual chat","Yep!","I concur.","Affirmative.","informal agreement"],
    ["Formal way to ask for more time","Ask for an extension in a letter","May I have time?","Hang on!","Gimme a sec!","formal request"]
  ];
  const focusParagraph=rows=>strand(L("Paragraph focus","문단의 중심","段落の主題","段落中心"),L("Which detail belongs?","어떤 세부 내용이 어울리나요?","合う具体例は？","哪条细节切题？"),L("Stay on this topic:","중심 내용과 연결해요:","話題と結びつけよう：","紧扣主题："),pairRows(rows));
  const conventions=rows=>strand(L("Proofreading","교정","校正","校对"),L("Complete the text.","빈칸을 채워요.","空欄を埋めよう。","补全句子。"),L("Check this convention:","확인할 규칙:","確認する表記：","注意这条规则："),pairRows(rows),'print');
  for(let g=4;g<=7;g++) {
    const index=g-4;
    reading(g,'edit',g<6?L("From sentence to paragraph","문장부터 문단까지","文から段落へ","从句子到段落"):L("Edit for your audience","독자에 맞게 다듬기","読み手に合う推敲","根据读者修改"),
      g<6?"Which detail fits?":"How formal should this be?",
      L("Choose details, edit a draft and check spelling.","내용을 고르고 초안과 표기를 다듬어요.","内容を選び、下書きと表記を見直そう。","选择细节，修改草稿，检查书写。"),
      "My room is tidy. Detail: Books sit in neat rows.", editTip,
      L("Give two details for “Our class is friendly.”","‘친절한 우리 반’을 뒷받침할 두 문장을 써요.","「親切なクラス」の具体例を二文で書こう。","用两句话说明班里的同学很友善。"),
      "We invite new kids to play. We share our books.",[
      focusParagraph(detailsBank.slice(index,index+4)),
      g<6 ? strand(L("Subjects and time","주어와 시제","主語と時制","主语与时态"),L("Which verb fits?","알맞은 동사는?","どの動詞が合う？","填哪个动词？"),
        L("Check subject and time:","주어와 시점을 봐요:","主語と時を確認：","核对主语和时间："),pairRows(verbs4.slice(index*4,index*4+4)),'print'):
        strand(L("Tone and audience","어조와 독자","口調と相手","语气和对象"),L("Which phrase fits?","알맞은 표현은?","どの表現が合う？","哪个表达合适？"),
          L("Match the situation:","상황에 어울려요:","場面に合わせよう：","符合情境："),pairRows(registerBank.slice((g-6)*4,(g-6)*4+4)),'quote'),
      conventions(g===4?[...capitalBank.slice(0,3),["Canadian -our: my ___","Canadian -our: I need a ___.","favour","favor","favur","-our"]]:g===5?capitalBank.slice(4,8):g===6?capitalBank.slice(6,10):capitalBank.slice(7))
    ]);
  }
  const sentenceParts=[
    ["___ and I smiled.","___ and I won the race.","She","Her","Hers","subject"],
    ["Call ___ later.","Give the map to ___.","him","he","his","object"],
    ["The twins ___ ready.","The twins in our club ___ ready.","are","is","am","twins"],
    ["One player ___ late.","One of the players ___ late.","is","are","am","one"],
    ["___ and Kai waited.","___ and the coach stayed late.","We","Us","Our","subject"],
    ["Sam greeted ___.","Sam offered a seat to ___.","them","they","their","object"],
    ["My shoes ___ wet.","The shoes on the mat ___ wet.","are","is","am","shoes"],
    ["Each boat ___ a sail.","Each of the boats ___ a sail.","has","have","having","each"]
  ];
  const boundaries=[
    ["A gull flew.","A gull crossed the bay."],
    ["When I arrived","Although I ran fast"],
    ["I ran she cheered.","I sang they danced."],
    ["Our dog barked.","The dog by the gate barked."],
    ["Before we left","Even though we called"],
    ["Rain fell we ran.","The storm ended we emerged."],
    ["I left when it rang.","When it rang, we left."],
    ["Because the ferry left","Unless the ferry returns"]
  ];
  const bkeys=['complete','fragment','run-on','complete','fragment','run-on','complete','fragment'];
  const bReason=['one full thought','needs a main clause','two thoughts fused'];
  const bChoice=['complete','fragment','run-on'];
  for (const g of [6,7]) {
    const band=rows=>rows.slice(g===6?0:4,g===6?4:8);
    reading(g,'syntax',L("Complete and connected sentences","문장의 완성과 연결","文の完成とつながり","完整连贯的句子"),
      "A fragment or a full sentence?",L("Check pronouns, agreement, links and sentence breaks.","대명사·수 일치·연결어·문장 경계를 살펴요.","代名詞・一致・接続語と文の切れ目を確認しよう。","检查代词、主谓一致、连接词和断句。"),
      "While we waited → While we waited, we talked.",editTip,
      L("Finish this thought: After the race ended, …","After the race ended, …를 완성해요.","After the race ended, … の続きを書こう。","补全句子：After the race ended, …"),
      "After the race ended, we rested.",[
      strand(L("Pronouns and verbs","대명사와 동사","代名詞と動詞","代词和动词"),L("Which word fits?","어떤 단어가 맞나요?","どの語が合う？","填哪个词？"),direction,pairRows(band(sentenceParts)),'print'),
      strand(bridge,linker,joinClue,band(links).map(([a,b,k,why])=>[a,b].map(s=>[s,k,...['but','or','so','nor'].filter(x=>x!==k && x!=='or').slice(-2),why].join('|')).join('~')),'print'),
      strand(L("Sentence boundaries","문장 경계","文の区切り","句子边界"),L("Classify the line.","문장을 구분해요.","文を分類しよう。","判断句子类型。"),direction,
        band(boundaries).map((pair,i)=>pair.map(s=>{const key=band(bkeys)[i];return [s,key,...bChoice.filter(x=>x!==key),bReason[bChoice.indexOf(key)]].join('|');}).join('~')))
    ]);
  }

  reading(2,'wordplay',L("Words that paint pictures","말로 그리는 그림","ことばで描く絵","用词语画画"),
    "I see a bee in a tree.",
    L("Read aloud. Notice sounds and sensory words.","소리 내어 읽고 말소리와 감각 표현을 찾아요.","音読してことばの音や感じに注目しよう。","朗读，注意声音和感官词。"),
    "The rope can float like a boat. Float and boat rhyme.",editTip,
    L("Finish the rhyme: Look at that cat in a ___.","운이 맞게 채워요: Look at that cat in a ___.","韻を合わせよう：Look at that cat in a ___.","押韵填空：Look at that cat in a ___."),"Look at that cat in a hat.",[
      strand(rhyme,L("Which ending rhymes?","운이 맞는 말은?","韻を踏むことばは？","哪个结尾押韵？"),soundTip,[
        "A log for a ___|frog|toad|beetle|log / frog~A log is home to a spotted ___|frog|snake|lizard|log / frog",
        "A fox in a ___|box|den|cave|fox / box~A fox fell asleep in a ___|box|hole|bush|fox / box",
        "A snail on a ___|rail|leaf|wall|snail / rail~A snail slides along the garden ___|rail|wall|fence|snail / rail",
        "A goat in a ___|coat|barn|pen|goat / coat~A goat wears a bright red ___|coat|scarf|hat|goat / coat"
      ]),
      strand(soundTitle,L("Same first sound as the name?","이름과 첫소리가 같은 말은?","名前と同じ音で始まるのは？","哪个词和名字的首音相同？"),L("Say both words:","두 낱말을 말해요:","二語を言おう：","读这两个词："),[
        "Mia likes ___.|mice|toys|games|Mia and mice~Mia makes little ___.|masks|boats|stars|Mia and masks",
        "Ben eats ___.|beans|rice|eggs|Ben and beans~Ben buys fresh ___.|bread|milk|fruit|Ben and bread",
        "Sam sees ___.|seals|birds|fish|Sam and seals~Sam sees three ___.|snails|cats|dogs|Sam and snails",
        "Tia draws ___.|trees|cars|birds|Tia and trees~Tia draws tiny ___.|turtles|leaves|snakes|Tia and turtles"
      ]),
      strand(senseTitle,sensePrompt,L("Notice these words:","표현을 살펴봐요:","この表現に注目：","看这些词："),[
        "A red kite|sight|smell|taste|red~A bright green line on the wall|sight|smell|taste|bright green",
        "A loud bang|sound|sight|taste|loud~A bell rings in the distance|sound|touch|taste|rings",
        "Soft wool on my hand|touch|taste|smell|soft~A prickly leaf tickles my arm|touch|sight|taste|prickly",
        "A sour plum|taste|sound|sight|sour~I bite a sweet peach|taste|sound|sight|sweet"
      ])
    ]);

  reading(4,'evidence',L("Find the proof","근거를 찾아요","根拠を見つけよう","寻找证据"),
    "Which words support your idea?",
    L("Match a claim to a clue. Check what is actually said.","주장에 맞는 단서를 찾고 실제로 한 말을 확인해요.","意見に合う根拠を探し、実際の発言を確かめよう。","寻找支持说法的线索，核对原话。"),
    "Clue: My socks drip. Claim: My feet got wet.",checkClue,
    L("Quote a clue from the page. What does it show?","이 글의 단서를 인용하고 알 수 있는 점을 써요.","本文から根拠を抜き出し、わかることを書こう。","引用一处线索，说说它说明什么。"),
    "“I yawned” could show that I am tired.",[
      strand(evidence,whatSupports,L("The sign to look for:","이런 단서가 있어요:","このしるしが根拠：","注意这个迹象："),pairRows([
        ["It rained last night.","The path got wet overnight.","new puddles","dry leaves","tall trees","water on the ground"],
        ["The puppy is hungry.","The pup is asking for food.","licks bowl","naps","sees a bee","an empty bowl"],
        ["The room is cold.","The heater may not work.","we shiver","we read","we wave","feeling cold"],
        ["The bus is full.","All the bus seats are taken.","no seats","long trip","blue seats","no free seats"]
      ])),
      strand(L("Exact words","정확한 인용","そのまま引用","准确引用"),L("Which words were spoken?","실제로 한 말은?","実際に言った言葉は？","原话是什么？"),
        L("Read inside the quotes:","따옴표 안을 봐요:","引用符の中：","读引号内的原话："),pairRows([
          ["“I can help,” said Pam.","Ned waved. “I can help,” Pam said.","I can help","I can swim","We can help","I can help"],
          ["Jo asked, “Is it time?”","At the door, Jo asked, “Is it time?”","Is it time?","Is it mine?","It is time.","Is it time?"],
          ["“Slow down!” Kai cried.","Kai cried, “Slow down!” We stopped.","Slow down!","We stopped.","Sit down!","Slow down!"],
          ["Max said, “We saw two.”","“We saw two,” Max said after lunch.","We saw two.","We saw one.","We see two.","We saw two"]
        ]),'quote'),
      strand(L("What you know","확인할 수 있는 내용","わかること","可以确定的事"),L("Which fact is certain?","확실한 사실은?","確かなことは？","哪项是确定的事实？"),
        L("The text says:","글에 나온 내용:","本文には：","原文写道："),pairRows([
          ["Kit paid for two buns.","With her last coin Kit bought two buns.","bought two","ate both","took three","two buns"],
          ["Sol ran past the gate.","Sol ran past the gate before the bell.","ran","was late","won","ran past"],
          ["Bea took a blue umbrella.","Bea carried a blue umbrella all day.","had an umbrella","it rained","got wet","blue umbrella"],
          ["Noor opened a book.","Noor opened a book she had borrowed.","opened book","finished it","liked it","opened a book"]
        ]))
    ]);
  // Use the same questions for both formats at a given level, never the
  // learner's answers or their language to seed the generator.
  function byLevel(id,level,set) {
    const rng = generator(id+"-"+level,set);
    const guided = level === "guided";
    const items = makers.get(id)({...rng, guided, challenge: !guided});
    if (!guided || !Object.hasOwn(readingHints,id)) return items;
    // Support early readers with a cue and a smaller decision set, keeping
    // the English text intact. The cue also appears in Check mode.
    const hint = readingHints[id];
    return items.map(q => {
      const key = q.choices[q.answer];
      const other = rng.mix(q.choices.filter(c=>c !== key))[0];
      const choices = rng.mix([key,other]);
      const prompt = L(...Object.keys(hint).map(lang => hint[lang]+" "+q.prompt[lang]));
      return {...q, prompt, choices, answer:choices.indexOf(key)};
    });
  }
  const readingHints = {
    ...readerHints,
    "g0-letters": L("Look at the shape.", "모양을 살펴봐요.", "かたちを みよう。","看看字形。"),
    "g1-rhymes": L("Say it aloud.", "소리 내어 읽어 봐요.", "こえに だしてね。","读出声来。"),
    "g2-endmarks": L("Is it asking?", "묻는 문장인가요?", "質問かな？","是问句吗？"),
    "g3-contractions": L("Which letter drops out?", "빠진 글자를 찾아요.", "消えた文字を探そう。","找出省掉的字母。"),
    "g4-verbs": L("One or more?", "주어는 단수일까요, 복수일까요?", "単数かな、複数かな？","单数还是复数？"),
    "g5-imagery": L("Look for a comparison.", "무엇을 빗대어 표현했나요?", "たとえがあるかな？","找找有没有比喻。"),
    "g6-context": L("Try each meaning.", "뜻을 넣어 봐요.", "意味を入れてみよう。","试试每个词义。"),
    "g7-transitions": L("Check the clue.", "힌트를 봐요.", "ヒントに合う語を探そう。","根据提示选择。")
  };

  // The original generator stays unchanged: paper J1 codes still restore the
  // same items, choices and explanations. J2 encodes only format, level and set.
  const types = {
    choose: L("Choose an answer", "정답 고르기", "答えを選ぶ", "选择答案"),
    check: L("Check an answer", "맞는지 확인하기", "答えを確かめる", "判断对错")
  };
  const levels = {
    guided: L("Guided", "기초", "やさしい", "基础"),
    standard: L("Standard", "표준", "ふつう", "标准"),
    challenge: L("Challenge", "도전", "チャレンジ", "挑战")
  };
  const codes = { choose: "Q", check: "T", guided: "G", standard: "S", challenge: "C" };
  function encode(id, type, level, set = 1) {
    if (!makers.has(id) || !Number.isSafeInteger(set) || set < 1 || set > 9999 ||
        typeof type !== "string" || !Object.hasOwn(types,type) ||
        typeof level !== "string" || !Object.hasOwn(levels,level)) {
      throw new RangeError("Unknown worksheet setting");
    }
    const n = String(set).padStart(2,"0");
    return type === "choose" && level === "standard"
      ? `J1-${id.toUpperCase()}-${n}`
      : `J2-${id.toUpperCase()}-${codes[type]}${codes[level]}-${n}`;
  }
  function decode(text) {
    if (typeof text !== "string" || text.length > 64) return null;
    const value = text.trim();
    const v1 = /^J1-(G[0-7]-[A-Z]+)-(\d{1,4})$/i.exec(value);
    if (v1) {
      const topicId = v1[1].toLowerCase(), setNumber = Number(v1[2]);
      return setNumber && makers.has(topicId) ? {topicId, type:"choose", level:"standard", setNumber} : null;
    }
    const v2 = /^J2-(G[0-7]-[A-Z]+)-([QT])([GSC])-(\d{2,4})$/i.exec(value);
    if (!v2) return null;
    const topicId = v2[1].toLowerCase(), setNumber = Number(v2[4]);
    if (!setNumber || !makers.has(topicId)) return null;
    const type = v2[2].toUpperCase() === "Q" ? "choose" : "check";
    const level = {G:"guided", S:"standard", C:"challenge"}[v2[3].toUpperCase()];
    return value.toUpperCase() === encode(topicId,type,level,setNumber)
      ? {topicId,type,level,setNumber} : null;
  }

  function checkAnswers(items, rng) {
    const correct = L("Correct", "맞아요", "合っている", "正确");
    const incorrect = L("Incorrect", "아니에요", "ちがう", "错误");
    const display = label => [".",",","?"].includes(label.en) ? S("“"+label.en+"”") : label;
    // Mix successes and mistakes on every worksheet. Stable across languages.
    const right = rng.mix([true,true,true,false,false,false]);
    return items.map(({prompt,choices,answer,explanation}, i) => {
      const proposal = display(right[i] ? choices[answer] : rng.mix(choices.filter((_,k)=>k !== answer))[0]);
      const key = display(choices[answer]);
      return {
        prompt:L(`${prompt.en}\nProposed answer: ${proposal.en}`, `${prompt.ko}\n제시한 답: ${proposal.ko}`,
          `${prompt.ja}\n答えの例：${proposal.ja}`, `${prompt.zh}\n给出的答案：${proposal.zh}`),
        choices: [correct, incorrect], answer: right[i] ? 0 : 1,
        explanation: L(`Answer: ${key.en} · ${explanation.en}`, `정답: ${key.ko} · ${explanation.ko}`,
          `正解：${key.ja} · ${explanation.ja}`, `正确答案：${key.zh} · ${explanation.zh}`)
      };
    });
  }

  function variant(id, type, level, set = 1) {
    const code = encode(id,type,level,set);
    const items = level === "standard" ? generate(id,set) : byLevel(id,level,set);
    return type === "check" ? checkAnswers(items,generator(code,set)) : items;
  }
  window.JIYU_VARIANTS = {types, levels, encode, decode, generate:variant};

  window.JIYU_CONTENT = topics.sort((a,b) => a.grade-b.grade);
  window.JIYU_GENERATE = generate;
})();
