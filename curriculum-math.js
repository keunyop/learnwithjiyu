// Original guide to the BC content standards. Rows are not a school timetable,
// assessments of mastery or a prescribed sequence of textbook chapters.
// Each reference is resolved against the live catalog; no inert lesson links.
(() => {
  'use strict';
  const r = (keys,en,ko,ja,zh) => ({keys,title:{en,ko,ja,zh}});
  const content = [
    [
      r('count','Numbers to 10','10까지의 수','10までの数','10以内的数'),
      r('five','Ways to make 5','5 만들기','5の作り方','凑成5'),
      r('split','Break apart numbers to 10','10까지 수 가르기','10までの数の分け方','分解10以内的数'),
      r('patterns','Repeat two or three elements','두세 가지 요소의 반복 규칙','2、3種類のくり返し','两三种元素的重复规律'),
      r('change','Add or take away objects within 10','물건을 더하고 덜어 보기 (10 이내)','ものを増やす・減らす（10まで）','用实物表示10以内的增减'),
      r('balance','Balanced and unbalanced amounts','수량의 같음과 다름','つり合う量とつり合わない量','数量相等与不等'),
      r('measure','Compare length, mass and capacity directly','길이·무게·들이 직접 비교','長さ・重さ・かさの直接比較','直接比较长度、质量和容量'),
      r('shapes','Sort shapes and solids by one feature','한 가지 특징으로 평면·입체도형 분류','一つの特徴で平面や立体を分ける','按一个特征给平面图形和立体分类'),
      r('graphs','Show counts with objects or pictures','물건·그림으로 나타낸 그래프','ものや絵で表すグラフ','实物图和象形图'),
      r('chance','What could happen in daily life?','일상에서 일어날 가능성','身近なできごとの起こりやすさ','日常事件发生的可能性'),
      r('coins','Coin features and pretend shopping','동전의 특징과 가게 놀이','硬貨の特徴とお店ごっこ','认识硬币和模拟购物')
    ],[
      r('numbers','Numbers to 20','20까지의 수','20までの数','20以内的数'),
      r('ten','Ways to make 10','10 만들기','10の作り方','凑成10'),
      r('add subtract','Add and subtract within 20','20 이내 덧셈과 뺄셈','20までのたし算とひき算','20以内的加减法'),
      r('patterns','Repeating shapes, colours and other features','모양·색 등 다양한 반복 규칙','形や色などのくり返し','形状、颜色等重复规律'),
      r('change','Show and describe changes within 20','20 이내의 변화를 물건과 말로 표현','20までの変化をものと言葉で表す','用实物和语言描述20以内的变化'),
      r('balance','Equal and unequal amounts','수량의 같음과 다름','等しい量と等しくない量','数量相等与不等'),
      r('measure','Measure with everyday objects','주변 물건을 단위로 측정','身近なものを単位にして測る','用日常物品作单位测量'),
      r('shapes','Compare flat shapes and solids','평면·입체도형 비교','平面や立体を比べる','比较平面图形和立体'),
      r('graphs','Make graphs with one object per item','하나씩 대응하는 실물 그래프','一つずつ対応させる実物グラフ','一一对应的实物图'),
      r('chance','Compare how likely events are','일상 사건의 가능성 비교','身近なできごとの起こりやすさを比べる','比较日常事件发生的可能性'),
      r('coins','Coin values and exchanges','동전의 값과 교환','硬貨の金額と両替','硬币面值与兑换')
    ],[
      r('numbers','Numbers to 100','100까지의 수','100までの数','100以内的数'),
      r('benchmarks','Estimate using 25, 50 and 100','25·50·100을 기준으로 어림하기','25・50・100を目安にする','用25、50、100估算'),
      r('facts','Strategies for addition and subtraction to 20','20 이내 덧셈·뺄셈 전략','20までのたし算・ひき算の工夫','20以内的加减策略'),
      r('sums','Add and subtract within 100','100 이내 덧셈과 뺄셈','100までのたし算・ひき算','100以内的加减法'),
      r('sequences repeat','Repeating and growing patterns','반복·증가 규칙','くり返しと増えるきまり','重复和递增规律'),
      r('change','Show changes in pictures and symbols','양의 변화를 그림과 기호로 표현','量の変化を絵と記号で表す','用图与符号表示数量变化'),
      r('balance','Use symbols for equal and unequal amounts','기호로 같음과 다름 나타내기','記号で等しい・等しくないを表す','用符号表示相等与不等'),
      r('measure','Measure lengths with metric units','미터법으로 길이 재기','メートル法で長さを測る','用公制单位测长度'),
      r('shapes','Compare several features of flat shapes and solids','평면·입체도형의 여러 특징 비교','平面や立体のさまざまな特徴','平面图形和立体的多种特征'),
      r('graphs','Picture graphs with one picture per item','하나씩 대응하는 그림그래프','一つずつ対応する絵グラフ','一一对应的象形图'),
      r('chance','Describe and compare everyday chances','일상에서의 가능성 표현과 비교','身近なできごとの起こりやすさを比べる','描述并比较日常事件的可能性'),
      r('coins','Coin combinations to $1, spending and saving','1달러까지 동전 조합·소비와 저축','1ドルまでの硬貨の組み合わせ・消費と貯金','1加元以内的硬币组合、消费和储蓄')
    ],[
      r('numbers','Numbers to 1,000','1,000까지의 수','1,000までの数','1,000以内的数'),
      r('fractions','Fractions and equal parts','분수와 등분','分数と等分','分数与等分'),
      r('sums','Add and subtract within 1,000','1,000 이내 덧셈과 뺄셈','1,000までのたし算・ひき算','1,000以内的加减法'),
      r('facts','Recall addition and subtraction facts to 20','20 이내 덧셈·뺄셈 익히기','20までのたし算・ひき算の習熟','熟练掌握20以内的加减法'),
      r('groups','Multiplication and division through grouping','묶어 보는 곱셈과 나눗셈','まとめて考えるかけ算・わり算','用分组理解乘除法'),
      r('patterns','Growing and shrinking patterns','증가·감소 규칙','増えるきまりと減るきまり','递增和递减规律'),
      r('rules','Describe pattern rules in words and numbers','말과 수로 규칙 설명','言葉と数できまりを説明する','用文字和数字说明规律'),
      r('solve','Find an unknown in addition or subtraction','덧셈·뺄셈 식의 빈칸 찾기','たし算・ひき算の未知数','加减法中的未知数'),
      r('measure','Length, mass and capacity in standard units','표준 단위로 길이·무게·들이 측정','標準単位で長さ・重さ・かさを測る','用标准单位测量长度、质量和容量'),
      r('time','Time and calendar relationships','시간과 달력의 관계','時間とカレンダーの関係','时间和日历的关系'),
      r('solids','Construct three-dimensional objects','입체도형 만들기','立体を組み立てる','搭建立体模型'),
      r('graphs','Read one-to-one bar graphs, pictographs and tables','하나씩 대응하는 막대·그림그래프와 표','一対一の棒グラフ・絵グラフ・表','一一对应的条形图、象形图和表格'),
      r('chance','Compare likelihoods in simulations','모의 실험으로 가능성 비교','模擬実験で起こりやすさを比べる','比较模拟实验的可能性'),
      r('coins','Earn and pay with coins and bills to $100','100달러까지 동전과 지폐로 수입·지출 계산','100ドルまでの硬貨と紙幣・収入と支払い','用100加元以内的纸币和硬币计算收入与支出')
    ],[
      r('numbers','Numbers to 10,000','10,000까지의 수','10,000までの数','10,000以内的数'),
      r('decimals','Read decimals to hundredths','소수 둘째 자리까지 읽기','小数第2位までの数','读两位小数'),
      r('compare','Compare and order fractions','분수의 크기 비교와 순서','分数の大小と順序','比较分数并排序'),
      r('sums','Add and subtract within 10,000','10,000 이내 덧셈과 뺄셈','10,000までのたし算・ひき算','10,000以内的加减法'),
      r('products divide','Multiply and divide by one digit','한 자리 수로 곱하고 나누기','1桁の数をかける・1桁の数で割る','乘、除以一位数'),
      r('decimalops','Add and subtract decimals to hundredths','소수 두 자리 덧셈과 뺄셈','小数第2位までのたし算・ひき算','两位小数加减法'),
      r('facts','Addition and subtraction facts to 20','20 이내 덧셈·뺄셈 익히기','20までのたし算・ひき算の習熟','20以内的加减法口算'),
      r('tables','Strategies for multiplication and division to 100','100 이내 곱셈·나눗셈 전략','100までのかけ算・わり算の工夫','100以内的乘除策略'),
      r('patterns','Growing and shrinking patterns in tables','표에서 증가·감소 규칙 찾기','表の増減のきまり','表格中的递增、递减规律'),
      r('relations','Relationships between quantities','두 수량의 관계','二つの量の関係','数量之间的关系'),
      r('solve','One-step equations with all four operations','사칙연산 한 단계 식','四則を使う1ステップの方程式','四则运算的一步方程'),
      r('time','Read analogue and digital clocks in 12- and 24-hour time','아날로그·디지털 시계의 12·24시간제','時計の読み方と12・24時間制','指针钟与数字钟的12和24小时制'),
      r('polygons','Regular and irregular polygons','정다각형과 그 밖의 다각형','正多角形とその他の多角形','正多边形与不规则多边形'),
      r('perimeter','Measure perimeters of different shapes','여러 도형의 둘레','いろいろな形の周りの長さ','不同图形的周长'),
      r('symmetry','Line symmetry','선대칭','線対称','轴对称'),
      r('graphs','Bar and picture graphs with different scales','여러 눈금의 막대·그림그래프','目盛りの異なる棒グラフと絵グラフ','不同比例的条形图和象形图'),
      r('chance','Investigate probability with experiments','확률 실험','確率の実験','概率实验'),
      r('coins','Calculate change to $100 and choose how to spend','100달러까지 거스름돈과 소비 결정','100ドルまでのおつりと使い方','100加元以内的找零与消费选择')
    ],[
      r('numbers','Numbers to one million','100만까지의 수','100万までの数','一百万以内的数'),
      r('decimals','Read decimals to thousandths','소수 셋째 자리까지 읽기','小数第3位までの数','读三位小数'),
      r('fractions','Equivalent fractions','크기가 같은 분수','等しい分数','等值分数'),
      r('benchmarks','Estimate using whole numbers, fractions and decimals','자연수·분수·소수 기준으로 어림하기','整数・分数・小数を目安にする','用整数、分数和小数估算'),
      r('sums','Add and subtract within one million','100만 이내 덧셈과 뺄셈','100万までのたし算・ひき算','一百万以内的加减法'),
      r('products remainders','Multi-digit multiplication and division with remainders','여러 자리 곱셈·나머지 있는 나눗셈','複数桁のかけ算・余りのあるわり算','多位数乘法和有余数的除法'),
      r('decimalops','Add and subtract decimals to thousandths','소수 세 자리 덧셈과 뺄셈','小数第3位までのたし算・ひき算','三位小数加减法'),
      r('facts','Fluency with addition and subtraction facts to 20','20 이내 덧셈·뺄셈 숙달','20までのたし算・ひき算の習熟','熟练口算20以内的加减法'),
      r('tables','Multiplication and division facts to 100','100 이내 곱셈·나눗셈 익히기','100までのかけ算・わり算の習熟','100以内的乘除口算'),
      r('patterns','Describe growing and shrinking patterns using variables','변수로 증가·감소 규칙 표현','変数を使った増減のきまり','用变量描述递增和递减规律'),
      r('solve','One-step equations with variables','변수가 있는 한 단계 방정식','変数を含む1ステップの方程式','含变量的一步方程'),
      r('area','Areas of squares and rectangles','정사각형·직사각형의 넓이','正方形と長方形の面積','正方形和长方形的面积'),
      r('area','How area and perimeter relate','넓이와 둘레 사이의 관계','面積と周りの長さの関係','面积与周长的关系'),
      r('time','Calculate elapsed time','걸린 시간 구하기','経過時間','计算经过的时间'),
      r('solids','Sort prisms and pyramids','각기둥과 각뿔 분류','角柱と角すいの分類','区分棱柱和棱锥'),
      r('moves','Single transformations of shapes','도형의 한 단계 변환','図形の1回の移動','图形的单次变换'),
      r('graphs','Double bar graphs at different scales','여러 눈금의 이중 막대그래프','さまざまな目盛りの二重棒グラフ','不同比例的复式条形图'),
      r('chance','Single-event probability experiments','한 사건의 확률 실험','一つの事象の確率実験','单一事件的概率实验'),
      r('coins','Calculate change to $1,000 and make spending plans','1,000달러까지 거스름돈과 소비 계획','1,000ドルまでのおつりと金銭計画','1,000加元以内的找零与消费计划')
    ],[
      r('numbers','Place value from thousandths to billions','소수 셋째 자리부터 10억 단위까지','千分の一から十億の位まで','从千分位到十亿位'),
      r('tables','Fluency with multiplication and division to 100','100 이내 곱셈·나눗셈 숙달','100までのかけ算・わり算の習熟','熟练口算100以内的乘除法'),
      r('order','Order of operations with whole numbers','자연수 혼합 계산 순서','整数の計算の順序','非负整数的运算顺序'),
      r('factors','Factors, multiples, GCF and LCM','약수·배수·최대공약수·최소공배수','約数・倍数・最大公約数・最小公倍数','因数、倍数、最大公因数与最小公倍数'),
      r('mixed','Improper fractions and mixed numbers','가분수와 대분수','仮分数と帯分数','假分数与带分数'),
      r('ratios','Introductory ratios','비의 기초','比の基本','比的初步认识'),
      r('percent','Whole-number percentages and discounts','정수 백분율과 할인','整数の百分率と値引き','整数百分比与折扣'),
      r('decimalops','Multiply and divide decimals','소수의 곱셈과 나눗셈','小数のかけ算・わり算','小数乘除法'),
      r('patterns','Patterns as expressions, tables and graphs','식·표·그래프로 나타내는 규칙','式・表・グラフで表す規則性','用表达式、表格和图表示规律'),
      r('solve','One-step equations with whole numbers','자연수를 사용한 한 단계 방정식','整数を使う1ステップの方程式','非负整数的一步方程'),
      r('perimeter','Perimeter of composite shapes','복합도형의 둘레','複合図形の周りの長さ','组合图形的周长'),
      r('area','Areas of triangles, parallelograms and trapezoids','삼각형·평행사변형·사다리꼴의 넓이','三角形・平行四辺形・台形の面積','三角形、平行四边形与梯形的面积'),
      r('angles','Measure and classify angles','각도 측정과 각 분류','角度の測定と分類','测量角并分类'),
      r('volume','Volume and capacity','부피와 들이','体積と容積','体积和容量'),
      r('triangles','Properties of triangles','삼각형의 성질','三角形の性質','三角形的性质'),
      r('moves','Combine transformations','도형의 여러 변환 조합','図形の移動の組み合わせ','组合图形变换'),
      r('graphs','Line graphs','꺾은선그래프','折れ線グラフ','折线图'),
      r('chance','Compare theoretical and experimental probability','이론상 확률과 실험 결과 비교','理論上の確率と実験結果の比較','比较理论概率与实验概率'),
      r('budget','Simple budgets and shopping decisions','간단한 예산과 소비 결정','簡単な予算と買い物の判断','简单预算与消费选择')
    ],[
      r('tables','Extend multiplication and division fluency to 100','100 이내 곱셈·나눗셈 활용','100までのかけ算・わり算の活用','灵活运用100以内的乘除法'),
      r('integers signed','Calculate with integers in the correct order','정수의 사칙연산과 계산 순서','整数の四則演算と計算順序','整数四则运算与运算顺序'),
      r('decimalops','Calculate with decimals in the correct order','소수의 사칙연산과 계산 순서','小数の四則演算と計算順序','小数四则运算与运算顺序'),
      r('convert','Connect decimals, fractions, ratios and percentages','소수·분수·비·백분율의 관계','小数・分数・比・百分率の関係','小数、分数、比与百分比的联系'),
      r('patterns','Discrete linear relations in expressions, tables and graphs','식·표·그래프로 나타내는 이산 선형 관계','式・表・グラフで表す離散的な一次関係','离散线性关系的表达式、表格与图像'),
      r('equations','Two-step equations with whole numbers','자연수를 사용한 두 단계 방정식','整数を使う2ステップの方程式','非负整数的两步方程'),
      r('circles','Circumference and area of circles','원주와 원의 넓이','円周と円の面積','圆的周长与面积'),
      r('volume','Volumes of rectangular prisms and cylinders','직육면체와 원기둥의 부피','直方体と円柱の体積','长方体和圆柱的体积'),
      r('coordinates','Cartesian coordinates and plotting','좌표평면과 점 찍기','座標平面と点の位置','直角坐标与描点'),
      r('moves','Combined transformations of shapes','도형의 여러 변환 조합','図形の移動の組み合わせ','组合图形变换'),
      r('graphs','Circle graphs','원그래프','円グラフ','扇形统计图'),
      r('chance','Experiment with two independent events','서로 독립인 두 사건의 확률 실험','独立した二つの事象の確率実験','两个独立事件的概率实验'),
      r('budget','Percentages in financial decisions','금융 생활에서의 백분율','お金の計算に使う百分率','理财中的百分比')
    ]
  ];
  const skills = older => [
    older
      ? r('','Reason with logic and estimation; use tools to test patterns and conjectures.','논리와 어림셈을 활용하고 도구로 규칙과 추측을 확인해요.','論理や見積もりを活用し、道具で規則や予想を確かめる。','运用逻辑和估算，借助工具验证规律与猜想。')
      : r('','Estimate, use mental math and explore relationships with tools.','어림셈·암산과 도구를 활용해 수학적 관계를 탐색해요.','見積もりや暗算、道具を使って関係を探る。','用估算、心算和工具探索数量关系。'),
    r('','Try different solutions through play, pictures, inquiry and local experiences.','놀이·그림·탐구와 지역 경험을 통해 다양한 방법으로 해결해요.','遊びや図、探究、地域の体験を通して別の解き方を試す。','用游戏、图示、探究和本地生活体验尝试多种解法。'),
    r('','Discuss and justify ideas using objects, drawings, words and symbols.','실물·그림·말과 기호로 생각을 나누고 근거를 설명해요.','具体物、図、言葉、記号で考えと根拠を伝え合う。','用实物、图画、语言和符号交流并说明理由。'),
    r('','Reflect on connections to daily life and local First Peoples’ perspectives.','일상과 지역 원주민의 관점 속에서 수학의 연결점을 돌아봐요.','日常生活や地域の先住民の視点と数学のつながりを考える。','思考数学与日常生活及本地原住民视角的联系。')
  ];
  const catalog = new Set(window.JIYU_CONTENT.filter(t=>t.subject==='math').map(t=>t.id));
  window.JIYU_MATH_MAP=content.map((rows,g)=>[
    ...rows.map(({keys,title})=>{
      const ids=keys.split(' ').map(s=>'g'+g+'-'+s).filter(id=>catalog.has(id));
      return {ids,title,mode:ids.length?'practice':keys==='!'?'class':'next'};
    }),
    ...skills(g>=6).map(({title})=>({ids:[],title,mode:'competency'}))
  ]);
})();
