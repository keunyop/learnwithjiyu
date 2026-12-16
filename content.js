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
    return { int, mix, six, ask };
  }

  function generate(id, setNumber = 1) {
    if (!makers.has(id) || !Number.isSafeInteger(setNumber) || setNumber < 1) {
      throw new RangeError("Invalid practice ID or set number");
    }
    return makers.get(id)(generator(id, setNumber));
  }
  function topic(grade, subject, key, title, example, make) {
    const id = `g${grade}-${key}`;
    const path = subject === "ela" ? "english-language-arts" : "mathematics";
    const source = `https://curriculum.gov.bc.ca/curriculum/${path}/${grade || "k"}/core`;
    makers.set(id, make);
    topics.push({ id, grade, subject, title, example, source, questions: generate(id) });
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
