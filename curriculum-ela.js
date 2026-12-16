// BC English Language Arts, K–7. Province's content grouped for families by Jiyu.
// https://curriculum.gov.bc.ca/curriculum/english-language-arts/{k|1|2|3|4|5|6|7}/core
// A practice link develops part of a goal; it is not a proficiency assessment.
(() => {
  'use strict';
  const L = (en,ko,ja,zh)=>({en,ko,ja,zh});
  const registered = new Set(window.JIYU_CONTENT.filter(t=>t.subject==='ela').map(t=>t.id));
  window.JIYU_ELA_MAP = Array.from({length:8},(_,g)=>{
    const rows=[];
    const add = (mode,title,ids=[])=>rows.push({mode,title,ids});
    const practice = (keys,...label)=>{
      const ids=keys.split(' ').map(k=>'g'+g+'-'+k).filter(id=>registered.has(id));
      add(ids.length?'practice':'next',L(...label),ids);
    };
    const live=(...label)=>add('class',L(...label));
    const skill=(...label)=>add('competency',L(...label));

    // Stories and other texts
    if(!g) practice('story','First, next and last in a story','이야기의 처음·중간·끝','お話の始め・中・終わり','故事的开头、经过和结尾');
    if(g===1) practice('story','Who, where and what happens','등장인물·장소·사건','登場人物・場所・出来事','人物、地点和事件');
    if(g===2) practice('story','Characters, setting, dialogue and plot order','인물·배경·대화와 사건 순서','人物・舞台・会話と筋の順序','人物、背景、对话与情节顺序');
    if(g===3) practice('story','A character’s setting, problem and lesson','인물의 배경·갈등과 교훈','登場人物のいる場所、問題と教訓','人物所处的环境、困难与启示');
    if(g>=4) practice('story','Character traits and themes in short scenes','짧은 이야기 속 인물의 성격과 주제','短い場面から性格と主題を読む','短篇故事中的人物性格和主题');
    if(g>=3) live('Retell a plot; change the setting and imagine a new ending','줄거리를 말하고 배경을 바꿔 결말 상상하기','筋を語り、場所を変えて結末を考える','复述情节，改变场景，想象新结局');
    if(g>=3) practice('books','Text types, purposes and genres','글의 형태·목적·장르','文章の形式・目的・ジャンル','文本形式、目的与体裁');
    if(g===1||g===2) practice('books','Words for parts of books and web pages','책과 웹페이지의 구성 용어','本やウェブページの各部の名称','书籍和网页的组成术语');
    if(g===2) practice('books','Find information with headings and page numbers','제목·쪽수로 정보 찾기','見出し・ページ番号から探す','通过标题和页码寻找信息');
    if(g>=3) practice('books','Read an index and choose a useful visual','찾아보기 읽고 알맞은 시각 자료 고르기','索引を読み、役立つ図を選ぶ','读索引，选择有用的图示');
    if(g<3) practice(['sounds','rhymes','wordplay'][g],'Rhymes and sound play','운율과 말소리 놀이','韻と音遊び','押韵和声音游戏');
    else practice(g===5?'imagery':'craft','Descriptive and figurative language','감각 묘사와 비유 표현','情景描写と比喩','感官描写和修辞');
    if(g===4) practice('evidence story','Using evidence from the text','글에서 근거 찾기','本文に根拠を探す','寻找文本依据');
    if(g===5) practice('story','Narrator and point of view','서술자와 관점','語り手と視点','叙述者与视角');
    if(g===6) practice('persuade','Persuading through feeling and reasoning','감정과 논리를 활용한 설득','感情と論理による説得','情感和逻辑说服');
    if(g===7) practice('argument','Claims, supporting evidence and objections','주장·근거와 반론','主張・根拠・反論','论点、证据和反驳');

    // Strategies and processes
    if(!g) practice('print story','Recognize words and follow an event sequence','낱말을 읽고 사건 순서 따라가기','ことばを読み、出来事をたどる','认读单词，理清事件顺序');
    else if(g<4) practice('story books','Read closely for key details','중요한 단서를 찾아 읽기','大切な手がかりを探して読む','细读，找出重要信息');
    else practice(g===6?'context story':'story','Make inferences from context','문맥으로 추론하기','文脈から読み取る','根据上下文推断');
    live(...(g<4?['Predict, reread and retell together','함께 예측하고 다시 읽고 이야기하기','一緒に予想し、読み返して語る','一起预测、重读和复述']:
      ['Preview, ask a question and summarize aloud','훑어보고 질문한 뒤 말로 요약하기','下読みし、質問を考えて要約を話す','预读、提问，口头概括']));
    live('Listen, take turns, ask and respond','듣기·차례 지키기·질문하고 답하기','話を聞き、順番に質問・応答する','倾听、轮流发言、提问与回应');
    live('Reflect on reading and writing; set a goal','읽기와 쓰기를 돌아보고 목표 정하기','読み書きを振り返り目標を立てる','反思读写，制定目标');
    if(!g) practice('print','Draw and write a label on paper','종이에 그리고 이름 쓰기','紙に絵を描き、名前を書く','在纸上画图并写上名称');
    else practice(g===1?'print':g<4?'build':'edit','Write and edit short sentences','짧은 문장 쓰고 다듬기','短い文を書いて直す','写短句并修改');
    live('Plan for a reader and revise together','독자를 생각하며 계획하고 함께 고쳐 보기','読者を考えて計画し、共に推敲する','考虑读者，一起构思并修改');

    // Features and conventions of language
    if(g>=2) live('Voice, pace, expression and gesture','목소리·속도·표정·몸짓','声・速さ・表現・身振り','声音、语速、表情和手势');
    if(g<2) {
      practice(g?'print':'letters print','Letters, words, spaces and marks','글자·단어·띄어쓰기·부호','文字・語・空白・記号','字母、单词、空格和符号');
      if(!g) practice('letters','Uppercase and lowercase letters','대문자와 소문자','大文字と小文字','大小写字母');
      practice(g?'rhymes':'sounds',...(g?['Listen for matching word endings','낱말의 끝소리 듣고 짝 찾기','語末の響きが合う語を探す','听出相同的韵尾']:['First sounds, syllables and rhymes','첫소리·음절·운 맞추기','語頭の音・音節・韻','首音、音节和韵脚']));
      live('Say, segment and blend sounds with a partner','소리 내어 말하고 소리를 나누고 합치기','声に出し、音を分けてつなぐ','和同伴读出、拆分并拼合语音');
      if(!g) live('Connect speaking, reading and writing','말하기·읽기·쓰기 연결하기','話す・読む・書くをつなげる','联系说、读和写');
    }
    if(g===2||g===3) practice('build','Word families and spelling patterns','같은 철자 묶음과 낱말 규칙','語の仲間とつづりの規則','词族和拼写规律');
    if(g<=3) live('Form letters and space words by hand','글씨 쓰기와 낱말 간격','文字を手で書き、語の間を空ける','手写字母和词间留空');
    if(g===1) practice('print','Simple sentences, capitals and end marks','짧은 문장·대문자·문장 끝 부호','単文・大文字・文末の記号','简单句、大写与句末标点');
    if(g===2||g===3) {
      practice('build','Joining two complete thoughts','완전한 두 문장 연결하기','二つの文を結び重文にする','连接两个完整分句');
      if(g===2) practice('endmarks build','Sentence punctuation and capitals','문장부호와 대문자','句読点と大文字','标点和大写');
      else practice('contractions build','Punctuation and apostrophes in contractions','문장부호와 축약형의 아포스트로피','句読点と短縮形のアポストロフィ','标点与缩略词中的撇号');
    }
    if(g>=4) {
      practice('edit','Focused paragraphs with connected details','중심 생각과 뒷받침 내용이 이어지는 문단','主題と具体例がつながる段落','中心明确、细节连贯的段落');
      if(g<=5) practice(g===4?'verbs edit':'edit','Sentence parts, verb tense and agreement','문장 성분·시제·수 일치','文の要素・時制・主語と動詞の一致','句子成分、时态和主谓一致');
      else {
        practice('edit','Language varieties, audience and register','언어의 다양성·독자와 격식','英語の地域差・相手・言葉遣い','语言变体、读者和语体');
        practice(g===7?'transitions syntax':'syntax','Sentence flow, pronouns, agreement and boundaries','문장 흐름·대명사·수 일치와 문장 구분','文の流れ・代名詞・一致と区切り','语句衔接、代词、主谓一致和断句');
        practice('books','Choose and organize a presentation for an audience','청중에 맞는 발표 형식과 구성','聞き手に合った発表形式と構成','面向听众选择和组织展示形式');
        live('Present to others; respond to feedback','발표하고 의견 반영하기','発表し、意見を取り入れる','展示作品，回应反馈');
      }
      practice('edit','Punctuation, capitalization and Canadian spelling','문장부호·대문자와 캐나다식 철자','句読点・大文字とカナダ式つづり','标点、大写与加拿大拼写');
    }
    // Curricular competency clusters: neither a list of textbook chapters nor auto-graded mastery.
    if(g<4) {
      skill('Connect what you see, hear and read with your experience','보고 듣고 읽은 내용을 자신의 경험과 연결하기','見聞きしたことや読んだことを経験とつなぐ','把所见、所闻、所读与经验联系起来');
      if(g) skill('Read fluently and explain how a story works','유창하게 읽고 이야기 구성을 설명하기','すらすら読み、物語の組み立てを話す','流利阅读，说明故事的结构');
      skill('Share ideas and create stories through talk, pictures and writing','말·그림·글로 생각을 나누고 이야기 만들기','会話・絵・文で考えを伝え、物語を作る','用语言、图画和文字交流并创作故事');
    } else {
      skill('Connect sources, perspectives, language and identity','다양한 자료·관점·언어와 정체성 연결하기','複数の資料・視点・言葉と自分らしさを結ぶ','联系多种资料、视角、语言和身份');
      skill('Explain how structure and literary choices shape meaning','글의 구성과 표현이 의미에 미치는 영향 설명하기','構成や表現が意味に与える効果を説明する','说明结构和表达如何影响含义');
      if(g>=6) skill('Check source reliability, compare evidence and justify responses','자료의 신뢰도와 근거를 비교하고 의견 뒷받침하기','情報源の信頼性を確かめ、根拠を比べて意見を述べる','核实来源、比较证据并说明理由');
      skill('Discuss ideas; design, revise and share original texts','의견을 나누고 독창적인 글을 기획·수정·발표하기','対話し、自分の作品を構想・推敲・発表する','交流观点，构思、修改并分享原创作品');
    }
    skill('Tell stories aloud and listen to other perspectives','이야기를 들려주고 다른 관점에 귀 기울이기','物語を語り、異なる視点に耳を傾ける','口头讲故事并倾听其他观点');
    if(g>=1) skill(...(g<3?['Explore the role of stories in First Peoples cultures','원주민 문화에서 이야기의 역할 살펴보기','先住民族の文化で物語が果たす役割を知る','了解故事在原住民族文化中的作用']:['First Peoples stories, oral traditions and connections to land','원주민의 이야기·구전 전통과 땅과의 관계','先住民族の物語・口承と土地とのつながり','原住民族的故事、口述传统与土地的联系']));
    return rows;
  });
})();
