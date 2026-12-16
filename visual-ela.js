// J3 English. Original artwork, examples and answer keys. No network or learner data.
// Words and passages stay in English; directions, labels and feedback are localized.
(() => {
  "use strict";
  const L = (en, ko, ja, zh) => ({en, ko, ja, zh});
  const word = x => typeof x === "string" ? L(x,x,x,x) : x;
  const local = (fn) => L(...["en","ko","ja","zh"].map(fn));
  const upper = s => s[0].toUpperCase() + s.slice(1);
  const escape = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;")
    .replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");

  // 40 × 40 line drawings: silhouette and internal features survive monochrome print.
  const ink = "#173f43", sea = "#94d6c7", gold = "#ffd272", berry = "#f6a38d";
  const path = (d,fill="none") => `<path d="${d}" fill="${fill}"/>`;
  const dot = (x,y,r,fill=ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const art = {
    apple: path("M20 12 C-6 1 7 43 20 34 C34 43 46 1 20 12Z",berry)+path("M20 12Q21 6 17 3M21 8Q28 8 30 3Q23 2 21 8Z",sea)+path("M11 20Q11 16 14 16"),
    ball: dot(20,20,16,gold)+path("M5 15Q19 14 29 33M10 8Q25 12 30 8M18 36Q14 23 35 17M16 5Q26 22 6 28"),
    cat: path("M6 18L7 5L16 12Q20 10 24 12L33 5L34 18C42 40 -2 40 6 18Z",gold)+dot(14,20,1.3)+dot(26,20,1.3)+path("M18 24H22L20 26Z M16 27Q18 29 20 26Q22 29 24 27M11 24L2 22M11 27H2M29 24L38 22M29 27H38"),
    dog: path("M7 16C6 1 34 1 33 16V23C33 40 7 40 7 23Z",gold)+path("M13 7C2 2 -2 30 7 23ZM27 7C38 2 42 30 33 23Z",berry)+dot(15,18,1)+dot(25,18,1)+path("M16 23Q20 20 24 23L20 26Z M15 27Q17 31 20 26Q23 31 25 27"),
    egg: path("M20 3C9 3 -4 36 20 36C44 36 31 3 20 3Z","#fff")+path("M12 21Q12 16 16 12"),
    fish: path("M29 19L37 10V30L29 21C20 33 9 32 2 20Q15 1 29 19Z",sea)+path("M15 11Q9 20 15 29M20 16Q24 20 20 24M24 16Q28 20 24 24")+dot(8,19,1),
    gift: path("M6 16H34V35H6Z M4 11H36V17H4Z",berry)+path("M17 11H23V35H17ZM20 11C1 12 12 -6 20 11C28 -6 39 12 20 11Z",gold),
    hat: path("M9 25C9 -2 31 -2 31 25C45 26 39 33 20 33C1 33 -5 26 9 25Z",gold)+path("M9 25Q20 29 31 25L30 20Q20 24 10 20Z",sea),
    ice: path("M5 11L24 4L35 12V30L16 36L5 28Z","#e6f6fc")+path("M5 11L16 18L35 12M16 18V36M22 24L27 19M23 29L31 21"),
    jar: path("M11 9V13L7 17V33Q7 36 10 36H30Q33 36 33 33V17L29 13V9Z","#fff")+path("M10 5H30V10H10ZM7 22H33V31H7Z",sea)+path("M12 17H17"),
    kite: path("M5 15L15 3L31 11L22 29Z",gold)+path("M5 15L31 11L22 29Z",berry)+path("M15 3L22 29C25 39 31 27 36 36M28 30L31 35"),
    leaf: path("M8 31C1 7 23 12 34 3C34 27 25 37 8 31Z",sea)+path("M4 36L28 11M15 25L15 18M15 25H23M21 19V15"),
    moon: path("M30 30A16 16 0 1 1 18 4A15 15 0 0 0 30 30Z",gold)+path("M29 4L31 10L37 12L31 14L29 20L27 14L21 12L27 10Z",sea),
    nest: dot(14,17,7,"#fff")+dot(26,16,7,"#fff")+path("M3 19Q21 23 37 19Q35 35 20 35Q5 35 3 19Z",gold)+path("M9 29L30 24M6 23L28 31M24 23L31 28"),
    owl: path("M7 14L5 4L16 9H24L35 4L33 14C41 42 -1 42 7 14Z",sea)+dot(14,17,6,"#fff")+dot(26,17,6,"#fff")+dot(14,17,1)+dot(26,17,1)+path("M17 23L20 27L23 23Z",gold)+path("M13 34V37M26 34V37"),
    pie: path("M4 15Q20 -6 36 15L31 32H9Z",gold)+path("M3 15Q7 20 12 15Q16 20 20 15Q24 20 28 15Q33 20 37 15M16 10L14 8M24 10L26 8M10 21H30L28 26H12Z",berry),
    queen: path("M9 16C0 42 40 42 31 16Z","#fff")+path("M9 16L5 4L15 10L20 3L25 10L35 4L31 16Z",gold)+dot(15,22,1)+dot(25,22,1)+path("M16 27Q20 31 24 27"),
    rain: path("M8 22C-1 21 1 9 10 12C11 0 29 1 30 13C40 11 40 23 32 22Z",sea)+path("M10 27L7 32M21 27L16 36M31 27L28 32"),
    sun: dot(20,20,10,gold)+path("M20 2V6M20 34V38M2 20H6M34 20H38M7 7L10 10M30 30L33 33M7 33L10 30M30 10L33 7"),
    tree: path("M17 24V36H23V24Z",gold)+path("M15 28C-1 30 3 14 9 13C7 0 27 -1 29 12C42 13 38 32 25 28Z",sea)+path("M20 29V17M14 19L20 23L26 18"),
    umbrella: path("M3 21C3 0 37 0 37 21Q31 17 26 21Q20 17 14 21Q9 17 3 21Z",berry)+path("M20 3V5Q14 9 14 20M20 5Q26 9 26 20M20 20V31C20 38 12 38 12 31"),
    van: path("M3 9H25L36 19V29H3Z",sea)+path("M23 12H25L32 19H23ZM7 12H17V19H7Z","#fff")+dot(11,29,4,"#fff")+dot(29,29,4,"#fff"),
    whale: path("M3 23C3 8 23 12 24 22Q30 24 33 16Q25 16 27 8Q32 9 33 12Q34 9 38 8Q39 14 36 16C37 39 3 38 3 23Z",sea)+dot(10,21,1)+path("M4 25Q8 28 13 25M16 9Q16 3 11 4M19 9Q20 5 24 5"),
    xylophone: path("M6 6H12V34H6ZM23 10H29V30H23Z",sea)+path("M14 8H21V32H14ZM31 12H37V28H31Z",gold)+path("M3 35L15 14")+dot(15,14,4,berry),
    yarn: dot(19,19,15,berry)+path("M7 10Q22 16 24 33M5 15Q18 19 19 34M4 20Q13 23 14 33M14 14L28 7M18 18L32 12M21 22L33 16M24 34C28 30 32 38 37 33"),
    zipper: path("M13 4H27V36H13Z",sea)+path("M13 7H20V10H27M13 13H20V16H27M13 19H20V22H27M13 25H20V28H27M13 31H20V34H27")+path("M16 4H24L26 15H14Z",gold)+path("M19 10H21"),
    boat: path("M3 25H37L29 34H11Z",sea)+path("M20 25V3L5 21H20M23 10V21H34Z",gold),
    bee: dot(14,11,7,"#fff")+dot(26,11,7,"#fff")+path("M4 22Q12 3 33 18L38 22L33 25Q12 40 4 22Z",gold)+path("M15 14Q11 22 15 30M21 14Q17 22 21 30M27 15Q24 22 27 28")+dot(9,21,1),
    star: path("M20 3L25 14L37 16L28 24L30 36L20 30L10 36L12 24L3 16L15 14Z",gold),
    shoe: path("M6 8H16Q19 19 34 22Q39 24 36 32H4Z",berry)+path("M5 27H36M19 15L14 18M24 18L19 21"),
    key: dot(13,13,10,gold)+dot(11,11,3,"#fff")+path("M22 17L37 32L32 37L28 33L31 30L28 27L25 30L16 21Z",gold),
    bell: path("M8 24C8 0 32 0 32 24L36 30H4Z",gold)+path("M20 3V6M16 32Q20 39 24 32M11 24H29"),
    cloud: path("M8 30C0 30 0 17 9 17C10 4 29 4 30 19C40 17 40 30 32 30Z","#e6f6fc"),
    shell: path("M16 34L3 17Q2 10 9 11Q9 5 15 8Q20 1 25 8Q31 5 31 11Q38 10 37 17L24 34Z",berry)+path("M9 11L17 29M15 8L19 29M25 8L21 29M31 11L23 29"),
    sock: path("M14 3H31V29Q31 36 24 36H8C0 36 1 25 9 25Q14 25 14 20Z",gold)+path("M14 9H31M14 14H31M24 35Q23 28 30 27"),
    lake: path("M3 23L12 9L17 16L26 6L37 23Z",sea)+path("M3 27H26M10 31H36M4 35H19M20 14L24 15L27 12L32 15")
  };
  const picture = name => {
    if (!Object.hasOwn(art,name)) throw RangeError("Unknown picture");
    return `<svg aria-hidden="true" focusable="false" width="52" height="52" viewBox="0 0 40 40" style="display:block;flex:0 0 3.2em;width:3.2em;height:3.2em" fill="none" stroke="${ink}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${art[name]}</svg>`;
  };
  // Three adjacent pairs progress through a skill. Alternate banks for sets 1 and 2,
  // then rotate through the whole bank. Don't use the selected language to seed keys.
  const builders = new Map();
  function generate(id, level, set=1) {
    if (!builders.has(id) || !["guided","standard","challenge"].includes(level) ||
        !Number.isInteger(set) || set<1 || set>9999) throw RangeError("Unknown English worksheet");
    let seed = set;
    for (const c of id+level) seed = Math.imul(seed ^ c.charCodeAt(0), 16777619);
    const mix = source => {
      const a = source.slice();
      for(let i=a.length-1;i>0;i--) {
        seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
        let bits = Math.imul(seed ^ seed>>>16,0x7feb352d);
        bits = Math.imul(bits ^ bits>>>15,0x846ca68b);
        const j = Math.floor(((bits ^ bits>>>16)>>>0)/4294967296*(i+1));
        [a[j],a[i]] = [a[i],a[j]];
      }
      return a;
    };
    const guided = level==="guided", hard = level==="challenge";
    const make = (section,prompt,visual,answers,explanation,extras={}) => {
      const options = answers.slice(0,guided ? 2 : 3).map(word);
      const choices = mix(options);
      return {section,prompt,visual,choices,answer:choices.indexOf(options[0]),explanation,
        visualSolution:{key:options[0]}, ...extras};
    };
    const sample = (bank,n=6) => mix(set>2 ? bank : bank.filter((_,i)=>i%2===set-1)).slice(0,n);
    const questions = builders.get(id)({guided,hard,sample,mix,make});
    questions[5].followUp ??= extension(questions[5]);
    return questions;
  }

  // Only the sixth item has a paper extension. Its sample belongs on the answer
  // key; the online task scores only the preceding objective choice.
  function extension(q) {
    const v = q.visual, key = q.choices[q.answer].en;
    const sample = (prompt, example, style="lines") => ({
      prompt, style,
      sample: local(lang => ({en:"Example: ",ko:"예시: ",ja:"例：",zh:"示例："}[lang] + word(example)[lang]))
    });
    switch (v.kind) {
      case "match":
        return sample(L("Draw the picture. Add both letters.","그림을 그리고 대문자와 소문자를 써요.","えを かいて、大もじと 小もじを かこう。","画一画，写出大小写字母。"),
          `${v.image} · ${v.from.toUpperCase()} ${v.from.toLowerCase()}`,"draw");
      case "rhyme":
        return sample(L("Write the two rhyming words together.","끝소리가 같은 두 낱말을 나란히 써요.","おわりの おとが おなじ ことばを ふたつ かこう。","把两个押韵的词写在一起。"),v.image+" · "+key);
      case "speech":
        return sample(L("Write a new question about this picture.","그림을 보고 새로운 질문을 써요.","絵を見て別の質問を書こう。","看图另写一个问句。"),{
          cat:"What is the cat doing?",kite:"Who made this kite?",boat:"Where is the boat going?",
          hat:"How much is the hat?",rain:"Do you like the rain?",bell:"Can you hear the bell?"
        }[v.image]);
      case "join":
        return sample(L("Rewrite the sentence without a contraction.","줄임말을 풀어서 문장을 다시 써요.","短縮形を使わずに文を書き直そう。","不用缩略形式，重写句子。"),
          v.sentence.replace("___",v.left+" "+v.last));
      case "grammar":
        return sample(L("Rewrite the sentence with a plural subject.","주어를 복수로 바꿔 문장을 다시 써요.","主語を複数にして文を書き直そう。","把主语改为复数，重写句子。"),
          v.pluralSentence);
      case "scene":
        return sample(L("Write a new simile for the picture using like or as.","그림을 보고 like나 as를 써서 새 직유 표현을 만들어요.","絵を見て、like や as で新しい直喩を作ろう。","用like或as为这幅图另写一个明喻。"),{
          moon:"The moon curved like a smile.", tree:"The tree swayed like a dancer.",
          rain:"Rain tapped like tiny fingers.", lake:"The lake was as blue as a robin’s egg.",
          cloud:"The cloud floated like a feather.", whale:"The whale rose like a tiny island."
        }[v.image]);
      case "log":
        return sample(L("Rewrite the observation using the new meaning.","찾은 뜻을 넣어 관찰 문장을 다시 써요.","選んだ意味で観察文を書き直そう。","用选出的词义改写观察记录。"),
          v.line.replace(v.target,key));
      case "flow":
        return sample(L("Name the relationship between these ideas.","두 내용이 어떤 관계인지 써요.","二つの内容の関係を書こう。","写出两个想法之间的关系。"),v.relationship);
    }
  }

  builders.set("g0-letters", ({hard,sample,mix,make}) => {
    const sections = [
      L("Match lowercase letters","소문자 찾기","小もじを さがそう","找小写字母"),
      L("Match capitals","대문자 찾기","大もじを さがそう","找大写字母"),
      L("Look at the first letter","첫 글자 살펴보기","さいしょの もじ","看首字母")
    ];
    const alphabet = "apple ball cat dog egg fish gift hat ice jar kite leaf moon nest owl pie queen rain sun tree umbrella van whale xylophone yarn zipper".split(" ");
    return sample(alphabet).map((name,i) => {
      const lower = name[0], capital = lower.toUpperCase();
      const toSmall = i<2 || i===4;
      const change = s => toSmall ? s : s.toUpperCase();
      const from = toSmall ? capital : lower;
      const near = ["bdpq","ceoa","uvwy","hnmr","ijlft","kxzs","gqa"].find(row=>row.includes(lower));
      const other = mix([...(hard ? near : "abcdefghijklmnopqrstuvwxyz")].filter(c=>c!==lower));
      const visual = {kind:"match",image:name,from,focus:i>=4};
      return make(sections[i>>1],toSmall ?
        L(`Find lowercase ${from}.`,`${from}의 소문자는?`,`${from} の 小もじは？`,`${from}的小写字母是？`) :
        L(`Find the capital for ${from}.`,`${from}의 대문자는?`,`${from} の 大もじは？`,`${from}的大写字母是？`),
        visual,[lower,...other.slice(0,2)].map(change),
        L(`Same letter: ${upper(name)}, ${name}.`,`같은 글자예요: ${upper(name)}, ${name}.`,
          `${capital} と ${lower} は おなじ もじだよ。${upper(name)}, ${name}。`,`${capital}和${lower}是同一个字母：${upper(name)}, ${name}。`));
    });
  });

  builders.set("g1-rhymes", ({hard,guided,sample,make}) => {
    const sections = [
      L("Name the picture","그림 속 낱말 읽기","えの ことばを よもう","读图说词"),
      L("Listen to the ending","끝소리 듣기","おわりの おと","听尾音"),
      L("Finish a rhyme","운율 맞추기","おとを そろえよう","完成押韵句")
    ];
    // [picture, onset length, rhyme, same-initial distractor, other distractor, verse]
    const words = hard ? [
      ["tree",2,"key","train","tray","By the tree, I found a ___."],
      ["pie",1,"sky","pig","pea","A giant pie flew in the ___."],
      ["rain",1,"plane","run","pan","Through the rain, we saw a ___."],
      ["bee",1,"sea","box","bay","A little bee flew to the ___."],
      ["whale",2,"snail","wheel","sell","A blue whale met a ___."],
      ["kite",1,"night","kit","net","We flew a kite late at ___."],
      ["shoe",2,"blue","show","bow","My shoe is bright ___."],
      ["leaf",1,"reef","loaf","roof","A floating leaf passed a ___."],
      ["key",1,"pea","king","pet","Beside the key was a ___."],
      ["ice",0,"mice","ink","miss","Across the ice ran three ___."],
      ["boat",1,"note","boot","nut","On my boat I wrote a ___."],
      ["sun",1,"one","sand","own","Under the sun, we counted to ___."]
    ] : [
      ["cat",1,"hat","cup","hen","The little cat wore a ___."],
      ["sun",1,"bun","sit","bed","In the sun I ate a ___."],
      ["fish",1,"dish","fan","dog","The little fish swam in a ___."],
      ["moon",1,"spoon","map","star","Under the moon I found a ___."],
      ["bell",1,"shell","bat","shop","By the bell was a ___."],
      ["hat",1,"bat","hen","bin","Under my hat slept a ___."],
      ["sock",1,"rock","sit","row","I left my sock on a ___."],
      ["boat",1,"goat","bus","gift","On the boat stood a ___."],
      ["bee",1,"tree","bag","top","A tiny bee sat in a ___."],
      ["star",2,"car","stop","cow","Under a star we saw a ___."],
      ["lake",1,"cake","leg","cook","By the lake we ate a ___."],
      ["shell",2,"bell","ship","bag","Inside the shell was a ___."]
    ];
    return sample(words).map(([name,cut,rhyme,x,y,verse],i) => make(sections[i>>1],
      L(`What rhymes with ${name}?`,`${name}: 끝소리가 같은 말은?`,`${name} と おわりの おとが おなじ ことばは？`,`哪个词和${name}押韵？`),
      {kind:"rhyme",image:name,cut:guided||(!hard&&i<2) ? cut : 0,verse:i>=4 ? verse : ""},
      [rhyme,x,y],L(`Say ${name}, ${rhyme}. The endings sound alike.`,`${name}, ${rhyme}. 끝소리가 같아요.`,
        `${name}, ${rhyme}。おわりの おとが おなじだよ。`,`读一读${name}和${rhyme}，它们的尾音相同。`)));
  });

  builders.set("g2-endmarks", ({hard,guided,sample,mix,make}) => {
    const scenes = [
      ["cat","Is the cat here","The cat is here","Where is the cat","I know where the cat is"],
      ["kite","Can the kite fly","The kite can fly","How high can it fly","We saw how high it flew"],
      ["boat","Did the boat leave","The boat left","When did the boat leave","I wonder when the boat left"],
      ["hat","Is this your hat","This is my hat","Whose hat is this","We know whose hat this is"],
      ["rain","Did the rain stop","The rain stopped","When will the rain stop","I wonder when the rain will stop"],
      ["bell","Did the bell ring","The bell rang","Why did the bell ring","I heard why the bell rang"]
    ];
    return sample(scenes,3).flatMap(([image,q,s,q2,s2]) => mix([true,false]).map(isQuestion => {
      const line = isQuestion ? (hard?q2:q) : (hard?s2:s);
      const section = {
        cat:L("A missing cat","사라진 고양이","ねこを探して","找小猫"),
        kite:L("Flying a kite","연날리기","たこあげ","放风筝"),
        boat:L("At the dock","부두에서","船着き場で","码头上"),
        hat:L("A lost hat","잃어버린 모자","おとしものの帽子","丢失的帽子"),
        rain:L("After the rain","비가 온 뒤","雨のあと","雨后"),
        bell:L("The school bell","학교 종","学校のベル","学校的铃声")
      }[image];
      const prompt = guided ? L("Asking or telling?","묻나요, 알려 주나요?","質問かな、お話かな？","在提问还是陈述？") :
        L("Add the end mark.","끝에 부호를 넣어요.","最後の記号を入れよう。","加上句末标点。");
      const why = isQuestion ?
        L("A direct question needs a question mark (?).","직접 묻는 말은 ?로 끝나요.","直接の質問には ? をつけるよ。","直接提问用问号（?）。") :
        L("This tells us something. Use a period.","묻지 않고 알려 주는 말이니 마침표를 써요.","これは質問ではないのでピリオドをつけるよ。","这是陈述句，句末用句点（.）。");
      return make(section,prompt,{kind:"speech",image,line},isQuestion?["?",".",","]:[".","?",","],why,{printStyle:"embedded"});
    }));
  });

  builders.set("g3-contractions", ({hard,guided,sample,make}) => {
    const sections = [
      L("Join the words","두 단어 합치기","二語をつなごう","合并两个词"),
      L("Find the missing letter","빠진 글자 찾기","消えた文字を探そう","找省略的字母"),
      L("Shorten in a sentence","문장에서 줄여 쓰기","文の中で短くしよう","用缩略形式填句子")
    ];
    const pairs = [
      ["we","are","We are going home."],["I","am","I am next."],
      ["he","is","He is my friend."],["they","are","They are at the pool."],
      ["she","is","She is on time."],["you","are","You are a good sport."],
      ["did","not","I did not go."],["do","not","We do not agree."],
      ["is","not","It is not far."],["has","not","He has not left."],
      ["could","not","I could not see."],["should","not","We should not rush."]
    ];
    return sample(pairs).map(([first,last,line],i) => {
      const full = first+" "+last;
      const position = line.toLowerCase().indexOf(full.toLowerCase());
      const context = i>=4 || hard;
      const left = context && !position ? upper(first) : first;
      const cut = last==="not" ? 1 : 0;
      const lost = last[cut], start = left+last.slice(0,cut), end=last.slice(cut+1);
      const key = start+"’"+end;
      const findLetter = i===2 || i===3;
      const answers = findLetter ? [lost,...["a","i","o"].filter(l=>l!==lost)] :
        [key,start+end,hard?start+"’"+lost+end:start+end+"’"];
      const visual = {kind:"join",left,last,cut,mark:guided && !findLetter,short:findLetter?key:"",
        sentence:context ? line.slice(0,position)+"___"+line.slice(position+full.length) : ""};
      return make(sections[i>>1],findLetter ?
        L("Which letter did ’ replace?","’가 대신한 글자는?","’ で省いた文字は？","撇号代替了哪个字母？") :
        L("Make one short word.","한 단어로 줄여요.","一語に縮めよう。","缩成一个词。"),
        visual,answers,L(`The ’ replaces ${lost}: ${key}.`,`${lost} 대신 ’를 써요: ${key}.`,`${lost} の代わりに ’ を使うよ：${key}。`,`用 ’ 代替 ${lost}：${key}。`),{printStyle:findLetter?"write":"embedded"});
    });
  });
  const labels = {
    subject:L("Subject","주어","主語","主语"),
    verb:L("Verb","동사","動詞","动词"),
    rest:L("Rest of sentence","나머지","続き","句子其余部分"),
    observation:L("Observation","관찰","観察","观察"),
    evidence:L("Evidence","근거","根拠","依据"),
    blank:L("blank","빈칸","空欄","空格")
  };

  builders.set("g4-verbs", ({hard,guided,sample,make}) => {
    const sections = [
      L("Singular subjects","단수 주어","単数の主語","单数主语"),
      L("More than one","여럿을 가리키는 주어","複数の主語","复数主语"),
      L("Read the whole sentence","문장 전체 읽기","文全体を読もう","通读整句")
    ];
    const actions = [
      ["A cat","The cats","sits","sit","sitting","on a mat.","near the boxes","by the box"],
      ["A dog","Both dogs","runs","run","running","to the gate.","with white paws","with a ball"],
      ["One owl","Two owls","rests","rest","resting","in a nest.","above the trees","above the pond"],
      ["A van","The vans","stops","stop","stopping","near the park.","with blue stripes","with a blue stripe"],
      ["The bee","Those bees","lands","land","landing","on a rose.","near the daisies","near the hive"],
      ["The boat","The boats","waits","wait","waiting","at the dock.","with two sails","with one sail"],
      ["A whale","Two whales","dives","dive","diving","at dawn.","near the rocks","near the island"],
      ["The queen","Both queens","waves","wave","waving","at the crowd.","with two rings","in the parade"],
      ["My kite","Our kites","flies","fly","flying","over the hill.","with red dots","with a blue tail"],
      ["The bell","The bells","rings","ring","ringing","at noon.","above the doors","above the door"],
      ["A leaf","Three leaves","falls","fall","falling","to the ground.","with spots","on that twig"],
      ["The tree","The trees","grows","grow","growing","by the stream.","near the cabins","near the cabin"]
    ];
    return sample(actions).map(([one,many,s,p,ing,end,extra1,extra2],i) => {
      const singular = i<2 || i===5;
      const subject = singular ? one : many;
      const detail = hard ? singular ? extra1 : extra2 : "";
      const key = singular ? s : p;
      return make(sections[i>>1],L(`Use “${p}” in the simple present.`,`${p}의 현재형을 골라요.`,`${p} を現在形にしよう。`,`选择${p}的一般现在时形式。`),
        {kind:"grammar",subject,detail,end,guided,singular,pluralSentence:`${many}${hard?" "+extra2:""} ${p} ${end}`},
        [key,singular?p:s,ing],singular ?
        L(`One: ${subject} ${key}.`,`단수 주어: ${subject} ${key}.`,`単数の主語：${subject} ${key}。`,`单数主语：${subject} ${key}。`) :
        L(`Plural: ${subject} ${key}.`,`복수 주어: ${subject} ${key}.`,`複数の主語：${subject} ${key}。`,`复数主语：${subject} ${key}。`));
    });
  });

  builders.set("g5-imagery", ({sample,mix,make,hard}) => {
    const terms = [L("Simile","직유","直喩","明喻"), L("Metaphor","은유","隠喩","暗喻"), L("Literal","있는 그대로","文字通り","字面意思")];
    // Each scene contains a contrast. Pairing pictures with the *subject*, not
    // the literary device, lets readers notice when the same scene is reimagined.
    const scenes = [
      ["moon",L("Moonlight","달빛","月明かり","月光"),
        ["The moon glowed like a lamp.","The moon was as round as a coin.",0,"moon","lamp","coin"],
        ["The moon rose over the hill.","I like watching the moon rise.",2]],
      ["tree",L("In the forest","숲속에서","森の中","森林里"),
        ["The tree stood like a guard.","The tree was as tall as a tower.",0,"tree","guard","tower"],
        ["The tree had three nests.","I like the shade of this tree.",2]],
      ["rain",L("Rainy day","비 오는 날","雨の日","下雨天"),
        ["The rain was a curtain.","The rain became a wall of silver.",1,"rain","curtain","wall"],
        ["Rain fell like strings of pearls.","The rain sounded like a line of drums.",0,"rain","pearls","drums"]],
      ["lake",L("On the lake","호수에서","湖で","湖面上"),
        ["The lake was a mirror.","At dawn the lake became a sheet of glass.",1,"lake","mirror","glass"],
        ["The lake sparkled like a jewel.","The lake was as still as a statue.",0,"lake","jewel","statue"]],
      ["cloud",L("In the sky","하늘에서","空で","天空中"),
        ["The cloud was a pillow.","In the sunset the cloud became a flame.",1,"cloud","pillow","flame"],
        ["A cloud hid the sun.","I like the colours of that cloud.",2]],
      ["whale",L("At sea","바다에서","海で","海上"),
        ["The whale was a submarine.","The whale was a mountain of muscle.",1,"whale","submarine","mountain"],
        ["A whale swam past the boat.","We like to watch whales from the shore.",2]]
    ];
    return sample(scenes,3).flatMap(([image,section,...lines]) => mix(lines).map(([easy,difficult,j,a,b,c]) => {
      const imageWord = hard ? c : b;
      const why = j===0 ?
        L(`Like or as compares ${a} and ${imageWord}.`,`like 또는 as로 비교해요: ${a}, ${imageWord}.`,`like や as で比較しているよ：${a}, ${imageWord}。`,`用like或as来比较${a}和${imageWord}。`) :
        j===1 ? L(`One thing becomes another: ${a} → ${imageWord}.`,`한 대상을 다른 대상이라고 표현해요. ${a} → ${imageWord}.`,
          `別のものにたとえているよ：${a} → ${imageWord}。`,`把一种事物直接说成另一种：${a} → ${imageWord}。`) :
        L("This states a fact or preference without a comparison.","비유 없이 사실이나 취향을 말해요.","たとえず、事実や好みを述べているよ。","只陈述事实或喜好，没有打比方。");
      return make(section,L("How is the scene described?","어떤 표현인가요?","どの表現かな？","用了哪种表达？"),
        {kind:"scene",image,line:hard?difficult:easy},[terms[j],terms[(j+1)%3],terms[(j+2)%3]],why);
    }));
  });

  builders.set("g6-context", ({sample,hard,guided,make}) => {
    const sections = [
      L("Field notes","야외 관찰 기록","野外観察メモ","野外观察记录"),
      L("A change in plans","계획 변경","予定の変更","计划变动"),
      L("On the trail","산길에서","山道で","在小路上")
    ];
    // Each mini field log supplies independent evidence for the target sense.
    const bank = [
      [
        ["The tide receded.","receded","Water moved away.","More sand appeared.","moved back","rose","froze"],
        ["The fog was dense.","dense","It was thick.","I lost sight of my hand.","thick","thin","dry"],
        ["The shore was visible.","visible","We could see it.","I counted trees on it.","in sight","hidden","empty"],
        ["A rock was enormous.","enormous","It was very large.","It towered over our bus.","huge","tiny","round"]
      ], [
        ["Our visit was brief.","brief","We stayed one minute.","We barely had time to wave.","short","late","long"],
        ["We postponed lunch.","postponed","We moved it to later.","We changed noon to 2 p.m.","delayed","cancelled","started"],
        ["The road was blocked.","blocked","We could not pass.","A fallen tree forced a detour.","closed off","clear","straight"],
        ["Our bus was idle.","idle","It was not in use.","It sat unused all week.","unused","busy","full"]
      ], [
        ["The path was narrow.","narrow","It was not wide.","We had to walk single file.","not wide","slippery","endless"],
        ["I felt exhausted.","exhausted","I was tired out.","I fell asleep mid-snack.","worn out","excited","rested"],
        ["The cave was silent.","silent","There was no noise.","We could hear a pin drop.","quiet","noisy","bright"],
        ["The trail was dim.","dim","It had little light.","We could barely see our feet.","dark","wide","bright"]
      ]
    ];
    return bank.flatMap((rows,j) => sample(rows,2).map(([line,target,easy,harder,a,b,c]) => {
      const indirect = {
        receded:"The tide line moved farther out.",
        dense:"Even nearby signs disappeared.",
        visible:"I made out the docks at last.",
        enormous:"Our bus looked tiny beside it.",
        brief:"We left before the tea had cooled.",
        postponed:"Our table is now booked for a later hour.",
        blocked:"We had to find another way through.",
        idle:"Not a wheel had turned all week.",
        narrow:"Two bikes could not pass side by side.",
        exhausted:"I could barely keep my eyes open.",
        silent:"Even a falling leaf was easy to hear.",
        dim:"I switched on a torch to see the path."
      };
      const clue=guided ? easy : hard ? indirect[target] : harder;
      return make(sections[j],L(`What does “${target}” mean?`,`${target}의 뜻은?`,`${target} の意味は？`,`${target}是什么意思？`),
        {kind:"log",line,target,clue,hard},[a,b,c],
        L(`“${clue}” points to “${a}”.`,`단서: “${clue}” → ${a}.`,`手がかり：「${clue}」→ ${a}。`,`线索：“${clue}” → ${a}。`));
    }));
  });

  builders.set("g7-transitions", ({sample,hard,guided,make,mix}) => {
    const sections = [
      L("Game day","경기 날","試合の日","比赛日"),
      L("A trip outdoors","야외 활동","野外活動","户外出行"),
      L("Studio notes","작업 일지","制作ノート","创作笔记")
    ];
    const words = ["However","Therefore","For example"];
    const relation = [L("Contrast","대조","対比","转折"),L("Result","결과","結果","结果"),L("Example","예시","具体例","举例")];
    const why = [
      L("However introduces a contrast.","However는 대조되는 내용을 이어요.","However は対照的な内容を示すよ。","However表示转折。"),
      L("Therefore introduces a result.","Therefore는 앞 내용의 결과를 나타내요.","Therefore は結果を示すよ。","Therefore引出结果。"),
      L("For example gives a specific case.","For example은 구체적인 예를 들어요.","For example は具体例を示すよ。","For example引出具体例子。")
    ];
    const bank = [
      [
        ["It rained hard.","the game went ahead.",0],
        ["Our team was new.","we beat the champions.",0],
        ["The field flooded.","we had to move inside.",1],
        ["The gym closed.","we had to cancel practice.",1]
      ], [
        ["We missed the last ferry.","we had to stay overnight.",1],
        ["We forgot our tent.","we had to rent one.",1],
        ["Some birds swim.","loons dive for fish.",2],
        ["We packed warm clothes.","I brought a wool coat.",2]
      ], [
        ["We reuse old materials.","jars become pencil pots.",2],
        ["Tools can measure length.","a ruler measures lines.",2],
        ["The drum looked heavy.","it was easy to lift.",0],
        ["We rehearsed for weeks.","the solo was still hard.",0]
      ]
    ];
    return bank.flatMap((rows,j) => mix(sample(rows,2)).map(([first,second,k]) => {
      const prompt = guided ? local(lang=>({
        en:"Show this link: ",ko:"연결할 내용: ",ja:"関係を示そう：",zh:"表示以下关系："
      }[lang]+relation[k][lang])) : L("Which link fits?","어떤 표현으로 이을까요?","どの表現でつなぐ？","哪个连接语合适？");
      // Hard mode: infer the relationship and use less familiar equivalent links.
      const links = hard ? ["Nevertheless","As a result","For instance"] : words;
      const answer = links[k];
      const explanation = hard ? local(lang=>answer+" · "+relation[k][lang]) : why[k];
      return make(sections[j],prompt,{kind:"flow",first,second,relationship:relation[k]},
        [answer,links[(k+1)%3],links[(k+2)%3]],explanation);
    }));
  });
  // Reader banks share the same English passages and goals across formats.
  for (const topic of window.JIYU_CONTENT) {
    if (topic.subject==='ela' && topic.reader) builders.set(topic.id,topic.reader);
  }
  // Keep all English as selectable text. Decorative drawings are redundant with
  // visible words; tables expose real column and row headers to screen readers.
  function render(q,lang="en",answerKey=false) {
    const v = q.visual;
    if(!v) return "";
    const label = k => escape(labels[k][lang] || labels[k].en);
    const a = answerKey ? escape(q.visualSolution.key.en) : "";
    const slot = (width=3) => a ? `<strong style="color:#07594f;text-decoration:underline">${a}</strong>` :
      `<span style="display:inline-block;border-bottom:1.3px solid ${ink};min-width:${width}em" role="img" aria-label="${label("blank")}">&nbsp;</span>`;
    const row = (children,extra="") => `<div lang="en" style="display:flex;align-items:center;gap:.5em;line-height:1.27;max-width:100%;overflow-wrap:anywhere;${extra}">${children}</div>`;
    const tile = (s,em=1) => `<span style="display:inline-block;padding:.11em .3em;font-weight:700;border:1.25px solid ${ink};border-radius:.23em;background:#f0faf6;font-size:${em}em">${s}</span>`;
    const arrow = '<span aria-hidden="true" style="font-size:1.32em">→</span>';
    switch (v.kind) {
      case "reader": {
        const line = escape(v.line);
        const frame = "border:1.2px solid #52706d;border-radius:.25em;padding:.23em .42em;min-width:0;";
        const vertical = "display:grid;grid-template-columns:auto 1fr;align-items:center;gap:.18em .42em;";
        const en = contents=>'<div lang="en" style="overflow-wrap:anywhere;line-height:1.23">'+contents+'</div>';
        if(v.image) return row(picture(v.image)+en('<strong>'+line+'</strong>'),'gap:.55em');
        if(v.view==='steps' && line.includes(' → ')) return row(line.split(' → ').map(part=>tile(part)).join(arrow),'flex-wrap:wrap;gap:.22em');
        if(v.view==='print') return en('<div style="'+frame+'font-size:1.12em;letter-spacing:.03em">'+line+'</div>');
        if(v.view==='quote') return en('<div style="'+frame+'border-bottom-left-radius:0;border-top-right-radius:.8em">'+line+'</div>');
        if(line.includes(' • ')) return en('<div style="'+vertical+'">'+line.split(' • ').map((part,i)=>'<span aria-hidden="true" style="font-weight:700">'+(i+1)+'</span><span>'+part+'</span>').join('')+'</div>');
        if(line.includes(' / ')) return en('<div style="'+frame+'">'+line.split(' / ').map((part,i)=>i?'<div>'+part+'</div>':'<strong>'+part+'</strong>').join('')+'</div>');
        return en('<div style="border-left:2px solid #43796a;padding:.15em .46em;font-family:Georgia,serif;font-size:1.06em">'+line+'</div>');
      }
      case "match": {
        const name = v.from===v.from.toLowerCase() ? v.image : upper(v.image);
        const first = `<strong style="color:#07594f;text-decoration:underline">${escape(v.from)}</strong>`;
        const card = v.focus ? first+escape(name.slice(1)) : first;
        return row(picture(v.image)+tile(card,v.focus?1.24:1.65)+arrow+tile(slot(1.1),1.45),
          "flex-wrap:wrap;column-gap:.42em;row-gap:.15em");
      }
      case "rhyme": {
        const name = escape(v.image.slice(0,v.cut))+`<strong style="${v.cut ? "text-decoration:underline;text-underline-offset:.14em;color:#07594f" : ""}">${escape(v.image.slice(v.cut))}</strong>`;
        const text = v.verse ? escape(v.verse).replace("___",slot()) :
          `<span style="font-size:1.38em">${name}</span> ${arrow} ${slot(3.3)}`;
        return row(picture(v.image)+`<span>${text}</span>`);
      }
      case "speech":
        return row(picture(v.image)+`<span style="border:1.4px solid ${ink};border-radius:.9em .9em .9em 0;padding:.5em .62em">${escape(v.line)}<span style="display:inline-block;vertical-align:middle;margin-left:.28em;border:1.3px dashed ${ink};width:1.65em;line-height:1.55;text-align:center">${a||`<span role="img" aria-label="${label("blank")}">&nbsp;</span>`}</span></span>`);
      case "join": {
        const tail = v.mark ? escape(v.last.slice(0,v.cut))+"<s>"+escape(v.last[v.cut])+"</s>"+escape(v.last.slice(v.cut+1)) : escape(v.last);
        const out = v.short ? tile(escape(v.short)) : !v.sentence ? slot(5.5) : "";
        const chain = row(tile(escape(v.left))+" + "+tile(tail)+(out ? arrow+out : ""),"flex-wrap:wrap;gap:.33em");
        return chain + (v.sentence && !v.short ? `<div style="margin-top:.4em" lang="en">${escape(v.sentence).replace("___",slot(5.5))}</div>` : "");
      }
      case "grammar": {
        const badges = v.guided ? `<span aria-hidden="true" style="display:block;color:#07594f">${v.singular?"●":"● ●"}</span>` : "";
        const who = (v.detail ? escape(v.subject)+" "+escape(v.detail) : `<strong>${escape(v.subject)}</strong>`);
        return `<table style="width:100%;line-height:1.25"><thead><tr>${["subject","verb","rest"].map(k=>`<th scope="col" style="background:#e8f5ef">${label(k)}</th>`).join("")}</tr></thead><tbody><tr lang="en"><td>${badges}${who}</td><td>${slot(2.8)}</td><td>${escape(v.end)}</td></tr></tbody></table>`;
      }
      case "scene":
        return row(picture(v.image)+`<span style="padding:.32em .6em;border-left:2px solid #528a7b;font-family:Georgia,serif;font-size:1.16em">“${escape(v.line)}”</span>`);
      case "log": {
        const sentence = v.hard ? escape(v.line) : escape(v.line).replace(escape(v.target),`<strong style="text-decoration:underline">${escape(v.target)}</strong>`);
        const header = key=>`<th scope="row" style="width:33%;background:#e8f5ef">${label(key)}</th>`;
        return `<table style="width:100%;line-height:1.3"><tbody><tr>${header("observation")}<td lang="en">${sentence}</td></tr><tr>${header("evidence")}<td lang="en">${escape(v.clue)}</td></tr></tbody></table>`;
      }
      case "flow":
        return `<div lang="en" style="display:grid;grid-template-columns:auto 1fr;gap:.24em .55em;line-height:1.26;align-items:center"><span aria-hidden="true" style="text-align:center;border:1px solid #426d68;border-radius:50%;width:1.48em;line-height:1.36">1</span><span>${escape(v.first)}</span><span aria-hidden="true" style="text-align:center">↓</span><span>${slot(6)},</span><span aria-hidden="true" style="text-align:center;border:1px solid #426d68;border-radius:50%;width:1.48em;line-height:1.36">2</span><span>${escape(v.second)}</span></div>`;
      default: throw RangeError("Unknown English visual");
    }
  }
  window.JIYU_VISUAL_ELA = Object.freeze({generate,render});
})();
