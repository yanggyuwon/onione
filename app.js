/* 상명대학교 소프트웨어학과 홈페이지 (비공식 학습용). 화면 글은 공식 사이트에 있는 글만 사용 */
var PG=document.body.getAttribute('data-page');
var NAV=(window.performance&&performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
var LEAVING=NAV.type==='reload'&&PG!=='first';
if(LEAVING)location.replace('index.html');
function getTheme(){var t=null;try{t=localStorage.getItem('theme');}catch(e){}return t==='light'?'light':'dark';}
function paintToggle(){var lt=document.documentElement.getAttribute('data-theme')==='light';document.querySelectorAll('.tg').forEach(function(tg){tg.textContent=lt?'\u2600':'\u263E';tg.title=lt?'어두운 화면으로 바꾸기':'밝은 화면으로 바꾸기';tg.setAttribute('aria-label',tg.title);});}
function applyTheme(){document.documentElement.setAttribute('data-theme',getTheme());paintToggle();}
function setTheme(t){try{localStorage.setItem('theme',t);}catch(e){}applyTheme();}
applyTheme();
window.addEventListener('pageshow',applyTheme);
window.addEventListener('storage',function(e){if(e.key==='theme')applyTheme();});
var win=document.getElementById('win');
function L(t){return t.replace(/@([ktvsncpfmeju])\[\[(.*?)\]\]/g,function(a,c,x){return '<span class="'+c+'">'+x+'</span>';});}
function ln(n,t){return '<div class="ln"><span class="no">'+n+'</span><span class="tx">'+t+'</span></div>';}
function act(el,fn){el.setAttribute('role','button');el.setAttribute('tabindex','0');el.onclick=fn;el.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}};}
function T(rows){var h='';rows.forEach(function(r){h+='<div'+(r[0]==='m'?' class="mt"':'')+'>'+(r[0]==='p'?'<span class="pr">$</span> ':r[0]==='g'?'<span class="pr">&gt;&gt;</span> ':'')+r[1]+'</div>';});document.getElementById('term').innerHTML=h;}
var aud=new URLSearchParams(location.search).get('from')==='student'?'s':'p';
var TO={'교육과정':'curr','교수진과 연구실':'fac','공지와 학사일정':'notice'};
function menu(items,cur,sp,spc,acc){
  var m=document.getElementById('menu');m.innerHTML='';
  items.forEach(function(x){var e=document.createElement('span');e.textContent=x;if(x===cur)e.className='cur';
    act(e,function(){go(x==='홈'?(aud==='s'?'stu':'home'):TO[x]);});m.appendChild(e);});
  if(sp){var e=document.createElement('span');e.className='sp';e.style.setProperty('--o',spc);e.textContent=sp;act(e,function(){go(sp.indexOf('재학생')===0?'stu':'home');});m.appendChild(e);}
  var tg=document.createElement('span');tg.className='tg'+(sp?'':' solo');
  act(tg,function(){setTheme(getTheme()==='light'?'dark':'light');});m.appendChild(tg);paintToggle();
  m.style.display='flex';
  win.style.setProperty('--a',acc);
}
function menuFor(cur){
  if(aud==='s')menu(['홈','공지와 학사일정','교육과정','교수진과 연구실'],cur,'입학 희망자 쪽으로 ↗','#FF8A1F','#4DB8F5');
  else menu(['홈','교육과정','교수진과 연구실'],cur,'재학생 쪽으로 ↗','#4DB8F5','#FF8A1F');
}
function blocks(data,sel,onSel){
  var n=1,h='';
  data.forEach(function(b,bi){
    if(b.lens){h+='<div class="lens" role="button" tabindex="0" data-to="'+b.to+'">'+b.lens+'</div>';return;}
    var rows='';b.l.forEach(function(t){rows+=ln(n++,L(t));});
    if(b.g){h+='<div class="grp '+b.g+(sel===bi?' sel':'')+'" role="button" tabindex="0" data-b="'+bi+'">'+(b.run?'<span class="run">▶ 실행</span>':'')+rows+'</div>';}else h+=rows;
  });
  var ed=document.getElementById('ed');ed.innerHTML=h;
  ed.querySelectorAll('.grp').forEach(function(g){act(g,function(){onSel(+g.dataset.b);});});
  ed.querySelectorAll('.lens').forEach(function(g){act(g,function(){go(g.dataset.to);});});
}
var FIRST=[
 {l:['@c[[// 상명대학교 소프트웨어학과 홈페이지]]','@p[[#include]] @s[[&lt;stdio.h&gt;]]','@p[[#include]] @s[[&lt;software.smu&gt;]]','']},
 {g:'a',run:1,k:'입학 희망자',l:['@c[[// 입학 희망자]]','@j[[const]] @k[[char]] *@f[[prospective]](@k[[void]]) {','    @p[[return]] @s[["학과 소개 · 교육과정 · 교수진"]];','}']},
 {l:['']},
 {g:'b',run:1,k:'재학생',l:['@c[[// 재학생]]','@j[[const]] @k[[char]] *@f[[student]](@k[[void]]) {','    @p[[return]] @s[["공지와 학사일정 · 교육과정 · 교수진"]];','}']},
 {l:['']},
 {l:['@k[[int]] @f[[main]](@k[[void]]) {','    @u[[printf]](@s[["반갑습니다! 상명대학교 소프트웨어학과에 오신 것을 환영합니다.]]@e[[\\n]]@s[["]]);','    @p[[return]] @n[[0]];','}']}
];
function showFirst(sel,msg){
  win.className='win none';menu([],'',null,'','#2A2B2C');document.getElementById('years').style.display='none';
  blocks(FIRST,sel,function(bi){go(FIRST[bi].k==='재학생'?'stu':'home');});
  var r=[['p','gcc software.smu.c -o software.smu &amp;&amp; ./software.smu'],['','반갑습니다! 상명대학교 소프트웨어학과에 오신 것을 환영합니다.']];if(msg)r.push(['g',msg]);T(r);
  document.getElementById('stt').textContent='UTF-8 · 상명대학교 소프트웨어학과';
}
var HOME=[
 {l:['@c[[// 상명대학교 소프트웨어학과 · 입학 희망자]]','@p[[#include]] @s[[&lt;stdio.h&gt;]]','']},
 {l:['@p[[#define]] @m[[SLOGAN]] @s[["흔들리지 않는 기본, 미래 지향적 AI 융합"]]','@p[[#define]] @m[[IDEAL]]  @s[["창조적 엔지니어"]]','']},
 {l:['@c[[// 학과 소개]]','@p[[#define]] @m[[PRIME]] @s[["교육부 PRIME 사업에 선정된 학과"]]','@j[[const]] @k[[char]] *@v[[goal]] = @s[["실용적인 소프트웨어 개발, 기획, 운영에 능한 창의적 전문인력 양성"]];','@j[[const]] @k[[char]] *@v[[objectives]][@n[[4]]] = {','    @s[["소프트웨어 분야의 실무 문제해결 능력을 갖춘 실무인력"]],','    @s[["설계와 응용에 창의적 능력을 적용하는 전문인력"]],','    @s[["전문소양과 책임의식을 갖춘 기술인력"]],','    @s[["국제화 사회에서 능력과 의사를 표현하는 선도적 리더"]],','};','']},
 {l:['@c[[// 이런 걸 배워요]]','@j[[const]] @k[[char]] *@v[[fields]][@n[[6]]] = {','    @s[["사물인터넷"]], @s[["블록체인"]], @s[["정보보안"]],','    @s[["빅데이터"]], @s[["인공지능 시스템"]], @s[["자율주행 자동차"]],','};','']},
 {l:['@c[[// 교육과정 미리보기]]','@j[[const]] @k[[char]] *@v[[year]][@n[[4]]][@n[[3]]] = {','    {@s[["컴퓨터프로그래밍Ⅰ"]], @s[["소프트웨어개론"]], @s[["이산수학"]]},','    {@s[["데이터구조"]], @s[["알고리즘"]], @s[["데이터베이스"]]},','    {@s[["운영체제"]], @s[["인공지능"]], @s[["소프트웨어프로젝트"]]},','    {@s[["소프트웨어캡스톤디자인Ⅰ"]], @s[["컴퓨터비전"]], @s[["고성능컴퓨팅"]]},','};']},
 {lens:'▶ 교육과정에서 전체 과목 보기',to:'curr'},
 {l:['','@c[[// 졸업 후 진로]]','@j[[const]] @k[[char]] *@v[[career]][@n[[8]]] = {','    @s[["네이버 라인, 카카오, 넥슨, SK C&amp;C, KT, LG CNS, 삼성전자 등 빅데이터 분석 및 모델링 전문가"]],','    @s[["머신러닝, 인공지능 소프트웨어 시스템 설계 및 개발자"]],','    @s[["사물인터넷/네트워크 소프트웨어 개발자 및 기획자"]],','    @s[["모바일 응용 소프트웨어 개발자"]],','    @s[["임베디드, 인터넷서비스 소프트웨어 개발자 및 기획자"]],','    @s[["정보보호/보안 전문가 및 데이터베이스 전문가"]],','    @s[["기술고시를 통한 변리사, 고급공무원"]],','    @s[["국내외 대학원 진학 후 교수, 연구원, 벤처창업가"]],','};','']},
 {l:['@c[[// 학과사무실]]','@k[[struct]] @t[[office]] @v[[info]] = {','    .@v[[hours]] = @s[["9:00 ~ 17:30"]],','    .@v[[place]] = @s[["충남 천안시 동남구 상명대길 31, 한누리관 309호"]],','    .@v[[tel]]   = @s[["000-0000-0000"]],','};']}
];
function showHome(){
  win.className='win';menu(['홈','교육과정','교수진과 연구실'],'홈','재학생 쪽으로 ↗','#4DB8F5','#FF8A1F');document.getElementById('years').style.display='none';
  blocks(HOME,null,function(){});T([['p','./software.smu --home'],['','흔들리지 않는 기본, 미래 지향적 AI 융합']]);
  document.getElementById('stt').textContent='UTF-8 · 상명대학교 소프트웨어학과';
}
var STU=[
 {l:['@c[[// 재학생]]','@p[[#include]] @s[[&lt;stdio.h&gt;]]','']},
 {l:['@c[[// 최근 공지 · 2026-12 기준]]','@k[[struct]] @t[[notice]] @v[[recent]][@n[[3]]] = {']},
 {g:'n',l:['    {@s[["2026-12-10"]], @s[["[설문] 학과명 변경 관련 학생 의견 수렴"]], .@v[[due]] = @s[["12/17"]]},']},
 {g:'n',l:['    {@s[["2026-11-24"]], @s[["2027학년도 1학기 진입 미래설계학기(학점)제 신청 안내"]], .@v[[due]] = @s[["12/11"]]},']},
 {g:'n',l:['    {@s[["2026-11-20"]], @s[["학과 전공교육과정 의견 수렴 설문조사 [필수]"]], .@v[[due]] = @s[["11/24"]]},']},
 {l:['};']},
 {lens:'▶ 공지와 학사일정에서 전체 보기',to:'notice'},
 {l:['','@c[[// 다가오는 일정]]','@k[[struct]] @t[[schedule]] @v[[upcoming]][@n[[4]]] = {','    {@s[["12.15 ~ 12.21"]], @s[["2026-2학기 자율보강(기말고사)주간"]]},','    {@s[["12.22"]], @s[["2026-동계방학 시작"]]},','    {@s[["01.11"]], @s[["2026-2학기 성적확정"]]},','    {@s[["01.29 ~ 02.01"]], @s[["2027-1학기 장바구니 수강신청(1차)"]]},','};','']},
 {l:['@c[[// 학과사무실]]','@k[[struct]] @t[[office]] @v[[info]] = {','    .@v[[hours]] = @s[["9:00 ~ 17:30"]],','    .@v[[place]] = @s[["충남 천안시 동남구 상명대길 31, 한누리관 309호"]],','    .@v[[tel]]   = @s[["000-0000-0000"]],','};']}
];
function showStu(sel,msg){
  win.className='win';menu(['홈','공지와 학사일정','교육과정','교수진과 연구실'],'홈','입학 희망자 쪽으로 ↗','#FF8A1F','#4DB8F5');document.getElementById('years').style.display='none';
  blocks(STU,sel===undefined?null:sel,function(bi){go('notice');});
  var r=[['p','./software.smu --student'],['','재학생 홈. 공지를 눌러 보세요.']];if(msg)r.push(['g',msg]);T(r);
  document.getElementById('stt').textContent='UTF-8 · 2026-12 기준';
}
var C=[
[1,1,"컴퓨터프로그래밍Ⅰ(PBL)","전선",3,"소프트웨어전공을 원활히 이수하기 위한 기본 지식인 프로그래밍에 익숙해지고 컴퓨터 프로그램 개발에 자신감을 갖는다. 프로그래밍 언어 구문구조, 데이터구조, 언어적 의미학습을 통해 효과적인 컴퓨터소프트웨어 프로그래밍을 하기 위한 기술 및 지식을 쌓는다."],
[1,1,"소프트웨어개론(SW)","전선",3,"소프트웨어의 특강 컨텐츠를 컴퓨터 소프트웨어의 전반적 파급효과를 고려한 현재의 기술동향, 미래사회의 변화예측과 추이에 이르는 여러가지의 주제로 구성한다. 5년, 10년 후 미래사회를 전망해보고, 유비쿼터스컴퓨팅과 사물인터넷의 세계가 어떻게 변화할 것인지를 자신있게 설명할 수 있도록 학습하며, 사회에 진출하기 직전의 4학년 학생들에게 자신의 장래취업 및 취업준비에 만전을 기하는 것을 교과목의 목적으로 한다."],
[1,1,"확률통계(Flip)","전선",3,"기본적인 확률과 통계에 대해 배워서 실생활에 응용할 수 있는 능력을 배양한다. 변이와 분포, 이산확률분포, 순열과 조합 등 기초부터 정규분포, 신뢰구간, 상관과 회귀까지 확률/통계와 관련된 내용들을 사례 중심으로 진행함으로써, 보다 쉽게 접근할 수 있게 한다."],
[1,1,"컴퓨터프로그래밍실습I(PBL)","전선",3,"컴퓨터프로그래밍I 에서 익힌 프로그래밍 기술을 토대로 보다 복잡하고 큰 규모의 프로그램 작성 능력을 실습한다. LINUX/UNIX 환경에서 실습함으로써, 서버로 많이 사용되는 LINUX/UNIX 사용환경에 익숙해지도록 한다."],
[1,1,"전공체험(소프트웨어학과)","전선",2,"본 교과목은 소프트웨어학과에서 배우는 주요 주제와 연계 분야를 소개하며, 소프트웨어의 핵심 교과목과 세부 교육과정을 다룬다. 전공 과정에서 습득할 이론과 기술뿐 아니라 관련 분야 간의 연계성을 이해할 수 있도록 구성되었다. 이를 통해 학생들이 소프트웨어학과 전공의 내용과 미래 전망을 명확히 이해하도록 돕는 것을 목표로 한다."],
[1,2,"컴퓨터프로그래밍Ⅱ(PBL)","전선",3,"컴퓨터프로그래밍Ⅰ 에서 익힌 프로그래밍 기술을 토대로 보다 복잡하고 큰 규모의 프로그램 작성 능력을 배양한다. LINUX/UNIX 환경에서 실습함으로써, 서버로 많이 사용되는 LINUX/UNIX 사용환경에 익숙해지도록 한다."],
[1,2,"컴퓨터프로그래밍실습Ⅱ(PBL)","전선",3,"컴퓨터프로그래밍I,Ⅱ 에서 익힌 프로그래밍 기술을 토대로 보다 복잡하고 큰 규모의 프로그램 작성 능력을 실습한다. LINUX/UNIX 환경에서 실습함으로써, 서버로 많이 사용되는 LINUX/UNIX 사용환경에 익숙해지도록 한다."],
[1,2,"전공체험(소프트웨어학과)","전선",2,"본 교과목은 소프트웨어학과에서 배우는 주요 주제와 연계 분야를 소개하며, 소프트웨어의 핵심 교과목과 세부 교육과정을 다룬다. 전공 과정에서 습득할 이론과 기술뿐 아니라 관련 분야 간의 연계성을 이해할 수 있도록 구성되었다. 이를 통해 학생들이 소프트웨어학과 전공의 내용과 미래 전망을 명확히 이해하도록 돕는 것을 목표로 한다."],
[1,2,"이산수학","전선",3,"자료의 정리와 배열에 관한 집합이론과 자료사이의 인과관계를 다루는 논리구조와 확률의 개념, 귀납법및 순환법을 통해 주어진 문제를 논리적이고 오류없이 해결하는 방법을 이해한다."],
[1,2,"웹프로그래밍 및 AI에이전트 활용","전선",3,"본 교과목에서는 웹 시스템 설계 및 구현을 위한 기본 기술을 교육한다. 클라이언트 프로그래밍을 위한 HTML, XML 등의 마크업 언어, CSS, Javascript를 학습한다. 특히, AI 에이전트를 이용한 개발 방법을 학습한다."],
[2,1,"컴퓨터구조","전선",3,"컴퓨터의 기본이 되는 구성소자 및 장치들의 특성을 이해하고, 관련된 원리와 기술의 발달과정을 이해하고 향후 발전 방향을 검토하고 토론한다."],
[2,1,"객체지향프로그래밍","전선",3,"객체 지향 개념들을 이해하고, 대표적 객체 지향 언어인 Java 언어를 이용한 객체 지향 프로그래밍 기술을 습득한다."],
[2,1,"데이터구조실습(PBL)","전선",3,"컴퓨터를 이용하여 실세계의 많은 문제들을 해결하기 위해서는 그 문제에 적합한 자료의 형태를 컴퓨터 내에 어떻게 표현할 것인가가 중요하다. 이 과목에서는 데이터구조 수업을 통해 습득한 정수, 실수, 문자 등의 기본 자료 이상의 배열, 스택, 큐, 리스트, 트리, 그래프 등 구조화된 자료 구조들을 이해 및 사용하고, 가장 적합한 자료 구조를 선택함으로써 문제를 효과적으로 해결하는 방법을 실습한다."],
[2,1,"데이터구조(PBL)","전선",3,"컴퓨터를 이용하여 실세계의 많은 문제들을 해결하기 위해서는 그 문제에 적합한 자료의 형태를 컴퓨터 내에 어떻게 표현할 것인가가 중요하다. 이 과목에서는 정수, 실수, 문자 등의 기본 자료 이상의 배열, 스택, 큐, 리스트, 트리, 그래프 등 구조화된 자료 구조들을 이해하고, 가장 적합한 자료 구조를 선택함으로써 문제를 효과적으로 해결하는 방법을 습득한다."],
[2,1,"리눅스프로그래밍(PBL)","전선",3,"리눅스 환경에서 프로그래밍하기 위한 기본적인 기법과 지식에 대해 배운다. 리눅스 운영체제를 위한 기본적인 명령어, 시스템콜, API, 라이브러리 사용 등을 주로 다룬다. 이를 통해 리눅스 운영체제 하에서 C/C++, Java, Python, 웹, 네트워크 프로그램(socket programming) 등을 개발하기 위한 기본 지식을 습득한다."],
[2,2,"알고리즘(PBL)","전선",3,"컴퓨터를 사용하여 주어진 문제를 풀고 해답을 얻어내는 과정을 기술한 것을 알고리즘이라고 한다. 이 과목에서는 정렬 문제와 트리 및 그래프로 추상화된 문제들에 대해 여러 알고리즘을 이해하고, 각 알고리즘의 시간적, 공간적 측면의 효율을 비교 분석, 평가하는 기법을 배운다."],
[2,2,"데이터베이스","전선",3,"데이터베이스시스템에 관련된 기본 이론인 데이터베이스 시스템의 구조, 기본기능, 질의 언어 등에 대한 이론을 습득한다. 데이터베이스 설계 기법을 이해하고, 데이터베이스 프로그래밍에 필요한 이론을 습득한다."],
[2,2,"모바일프로그래밍","전선",3,"스마트폰이나 태블릿PC의 운영체제로 사용되는 아이폰 운영체제나 안드로이드 운영체제 환경에서 응용프로그램 (애플리케이션)을 기획, 설계, 개발할 수 있는 기법을 교육한다. 개발 환경 설치, 애플리케이션 빌드, 기본적인 사용자 인터페이스 설계, 이벤트 처리, 자료관리 기법, GPS 등 센서 API 활용 등을 위한 기법을 교육한다."],
[2,2,"알고리즘실습(PBL)","전선",3,"기존 알고리즘 수업을 통해 습득한 정렬 문제와 트리 및 그래프로 추상화된 문제들에 대해 여러 알고리즘을 이해 및 사용하고, 각 알고리즘의 시간적, 공간적 측면의 효율을 비교 분석, 평가하는 기법을 사용하여 문제해결능력을 향상시킨다."],
[2,2,"선형대수학","전심",3,"선형대수는 수(number)의 체계와 논리의 전개 방법 등 수학적인 개념을 이용하여 연관된 공학 문제의 해결 방법을 찾고자 하는 과목이다. 수학적인 측면에서는 기본적인 기하학의 개념을 비롯하여 수의 체계, 벡터공간(vector space)의 개념을 다룬다. 이러한 논리 체계의 연장선상에서 일반적인 벡터공간과 함수 벡터공간을 소개함으로써 현대 수학의 기본적인 발전 방향을 이해하도록 한다. 특히, 선형대수는 인공지능과 머신러닝, 데이터과학 등의 핵심 이론을 구성하는 기본 학문으로서, 고차원 데이터의 표현, 특성 추출, 모델 학습 과정을 이해하는 데 필수적인 기반을 제공한다. 본 교과목에서는 수학적인 논리와 해결 방법들이 공학 문제 및 인공지능 관련 문제를 해결하기 위하여 어떻게 사용되는지를 학습하고, 이들 문제를 수학적 관점에서 체계화하는 방법을 익힌다."],
[3,1,"운영체제(PBL)","전선",3,"운영체제는 사용자가 컴퓨터를 보다 편리하고, 효율적으로 사용할 수 있도록 하드웨어와 소프트웨어 자원을 관리하는 프로그램들의 집합이다. 운영체제의 구성과 메모리 관리, 프로세스 관리, 입출력 관리 등 주요 구성요소에 대해 배운다."],
[3,1,"네트워크(PBL)","전선",3,"각종 컴퓨터 통신망의 기본 구성과 원리를 알아보고 컴퓨터 통신에 관련된 OSI 7계층 모델, 근거리 통신망, 인터넷, TCP/IP 기술 등에 대해 학습한다."],
[3,1,"프로그래밍트레이닝(PBL)","전선",3,"본 교과목은 온라인 프로그래밍 연습 플랫폼을 통해 프로그래밍 능력을 높이고자 한다. 소프트웨어 개발에 필요한 주요 자료구조, 알고리즘, 컴퓨터 구조 및 운영체제 개념을 온라인 프로그래밍 연습 플랫폼을 통해 학생 스스로 학습하고 배워 나가도록 한다."],
[3,1,"소프트웨어공학(PBL)","전선",3,"소프트웨어 공학은 소프트웨어 개발을 위한 구조화된 방법을 강의하는 과목이다. 요구사항 분석부터 유지보수까지 연구된 이론들을 살펴보고, 계별로 최신 관련 연구를 통해 현재의 연구 방향을 이해한다. 이러한 이론을 바탕으로 체계적인 방법을 통해 소프트웨어를 개발할 수 있도록 교육한다."],
[3,1,"컴퓨터그래픽스(PBL)","전심",3,"컴퓨터 그래픽스의 이론적인 이해와 다양한 응용을 통하여 실질적인 지식을 습득"],
[3,1,"인공지능(PBL)","전선",3,"본 교과목에서는 인공지능의 고전적인 방법 및 최신 기술의 원리를 이해하고 프로그래밍 실습을 통하여 실무적인 인공지능 기술을 학습한다. 특히, 규칙과 학습 기반 방법을 이해하고 실습하여 원리부터 실제 응용까지 인공지능 분야의 폭넓은 내용을 다룬다."],
[3,1,"인간-컴퓨터 상호작용(PBL)","전선",3,"인간-컴퓨터 상호작용(HCI: Human Computer Interaction)은 컴퓨터가 사용자의 요구를 보다 유용하게 수용하게 하여 사용자와 컴퓨터 사이의 상호작용을 개선하는 것을 목표로 하며, 그 내용은 컴퓨터 공학은 물론 인지과학, 사회과학, 상호작용 디자인 등 여러 학문분야가 다양하게 유기적으로 연결되어 있다. 본 과목은 인간-컴퓨터 상호작용 전반에 걸친 기본 원칙들과 응용사례들을 소개하고, 상호작용 가능한 컴퓨터 시스템을 사용자 중심의 방법론 안에서 디자인 하고 구현하는 방법, 그리고 이러한 시스템을 사용성 측면에서 평가하는 방법 등을 배우게 된다."],
[3,2,"웹서버프로그래밍(PBL)","전심",3,"웹 및 모바일 기반 어플리케이션 개발을 위한 back-end, 즉 서버관련 구현 방법을 배운다. 본 강의는 크게 1) 웹 프로그래밍 2) 스마트 웹 어플리케이션 두 부분으로 나뉜다. 첫번째 '웹 프로그래밍' 부분은 기초 back-end 웹 프로그래밍 언어인 JSP와 Serlvet, JDBC 기술을 배운다. 두번째 '스마트 웹 어플리케이션' 부분은 기초 back-end 웹 프로그래밍 언어와 기초 데이터 마이닝 기술을 활용하여 어플리케이션의 목적과 데이터 및 사용자 특성에 따라 다양하게 변화하는 웹 어플리케이션 개발 프로젝트를 수행한다."],
[3,2,"영상처리(PBL)","전선",3,"본 과목에서는 인공지능, 기계학습 및 사물인터넷 등에서 가장 중요한 기술 중의 하나인 영상처리에 대한 기초적인 지식과 응용에 대해 학습한다. 본 과목은 크게 세가지 부분으로 구성되어 있다. 1) 영상처리에 대한 기초 지식 학습 - 카메라, 픽셀, 이미지 포맷, 영상 압축, 컬러 이미지 처리, 영상 품질 향상, 필터, 영상분할, 영상 분류 등에 대한 내용을 다룬다. - 영상처리 응용 등을 살펴본다. 2) OpenCV 등을 이용한 영상처리 프로그래밍 연습 - 과제 수행을 통해 기초적인 영상처리 프로그래밍 연습을 수행한다. - 개인별 혹은 팀별 기말 프로젝트를 수행한다. 5-6주 안에 완성할 수 있는 영상처리 응용 프로그램을 개발하게 된다. 3) 영상처리에 관련된 논문, 기사 등을 읽고 토론을 통한 학습 - 영상처리에 관련된 논문, 기사 등을 읽고 약 반-1페이지 분량의 비평문(critique)을 작성하는 과제를 수행한다. - 작성한 비평문을 통해 토론식 수업을 진행한다."],
[3,2,"임베디드loT프로그래밍(PBL)","전심",3,"임베디드 IOT프로그래밍은 차량, 스마트폰, TV, 선박 등의 전자기기에 탑제된 컴퓨터시스템에서 구동되는 제반 소프트웨어로서 운영체제, 디바이스 드라이버 등 시스템 소프트웨어와 각종 운영체제가 포함 된다. 본 교과목에서는 임베디드 소프트웨어를 구성하는 시스템 및 응용소프트웨어 관련 실무지식을 학습한다. 동시에 컴퓨터관련 최근의 응용분야의 핵심인 안드로이드 프로그램의 이해와 실무지식 함양을 목표로 하는 교과목으로서 컴퓨터 전공자는 반드시 이수해야할 교과목이다."],
[3,2,"데이터과학개론(PBL)","전심",3,"빅데이터에 대한 기초 개념과 주요 기술, 그리고 기업에서의 실제 활용 사례를 습득한다. 빅데이터에 관련 된 주요 기술을 배우고 익힘으로써 데이터를 활용한 소프트웨어 개발과 분석 능력을 향상 시키도록 한다."],
[3,2,"소프트웨어프로젝트(PBL)","전선",3,"본 과목은 인공지능, 웹서비스, 모바일어플리케이션, 데이터 분석, 영상처리 등 다양한 소프트웨어 프로젝트에 대해 주제를 선정하고 하나의 소프트웨어 시스템(프로그램)을 단계별로 설계 및 개발하는 방식으로 진행된다. 현업과 실무에서 사용되는 다양한 소프트웨어 개발 기술을 경험할 수 있으며 팀워크를 통한 협업 또한 경험할 수 있는 수업이다."],
[3,2,"심층학습(PBL)","전심",3,"본 교과목에서는 딥러닝의 방법 및 최신 기술의 원리를 이해하고 프로그래밍 실습을 통하여 실무적인 딥러닝 기술을 학습한다. 특히, 고전적인 기계학습과 인공 신경망 기반의 원리를 이해하고 분류/예측/생성/제어 등의 실제 응용까지 딥러닝 분야의 다양한 내용을 다룬다."],
[3,2,"정보보호(PBL)","전심",3,"컴퓨터 시스템을 보호하기 위한 정보보호를 기밀성, 무결성, 가용성 관점에서 다룬다. 특히, 정보보호를 위한 암호화 기법, 해쉬함수, 인증기법 등을 학습하며 분산인증시스템, 침입탐지시스템, 방화벽과 같은 정보보호 시스템들을 소개한다."],
[3,2,"취업과창업(공과대학)","전선",1,"취업과창업 교과는 전공과정 3학년 학생을 대상으로 취, 창업 트렌드와 최신 정보 제공, 취업 선배 현직자 및 전문가 특강, 직업 선호도 검사, 자기소개서 작성 지도 및 면접스킬 특강 등을 통해 졸업 후 진로 설정에 도움을 주며, 취·창업 전략을 수립, 설계하고 준비할 수 있도록 한다."],
[4,1,"소프트웨어캡스톤디자인Ⅰ","전선",3,"본 과목은 2,3명씩 한 팀을 이루어 프로젝트 주제를 선정하고, 개발 내용을 분담한 후, 팀원들이 서로 협력하여 하나의 큰 소프트웨어 시스템(프로그램)을 단계별로 설계, 개발하는 방식으로 진행된다. 개발된 내용은 매주 수업시간에 발표, 토의하며, 학기말에는 팀원 각자가 작성한 프로그램들을 통합한 후 최종 데모를 해야 한다. 또한, 완성된 프로젝트 작품은 졸업작품 전시회에 전시되어 학생, 교수, 졸업생들에게 발표하게 된다."],
[4,1,"병렬프로그래밍(PBL)","전심",3,"시스템 프로그래밍을 위한 기본적인 기법과 지식에 대해 배운다. 리눅스 운영체제를 위한 기본적인 명령어, 시스템콜, API, 라이브러리 사용 등을 주로 다룬다. 이를 통해 리눅스 운영체제 하에서 메모리, 프로세스, IPC 을 활용한 시스템 프로그램을 개발한다."],
[4,1,"컴퓨터비전(PBL)","전심",3,"과목은 기본 원리부터 최신 기술에 이르기까지 컴퓨터 비전의 전반적인 내용을 다룬다. 이 과목은 딥러닝 이전의 전통적인 컴퓨터 비전 기술에서 시작하여 딥러닝의 도입이 가져온 혁신적인 변화에 초점을 맞춘다. 또한, 컴퓨터 비전 분야의 최신 트렌드인 생성 모델에 대해서도 심도 있게 탐구한다. 이론적 학습과 함께 OpenCV, PyTorch 등의 최신 프레임워크를 활용한 실습이 포함되어 있어, 학생들이 실제 산업 환경에서 필요한 기술을 습득할 수 있는 기회를 제공한다."],
[4,1,"시계열 데이터 분석 및 예측","전심",3,"이 교과목은 시간 흐름에 따른 데이터를 이해하고 분석·예측하는 시계열(Time Series) 분석을 다룬다. 전통적 모델(ARIMA)부터 딥러닝 기반 모델(RNN, LSTM, GRU, TCN, Transformer 등)까지 학습한다. 또한 자연어처리(NLP)도 토큰 시퀀스(Sequence)라는 관점에서 접근하여, 텍스트를 시계열의 특수 형태로 소개한다."],
[4,2,"소프트웨어캡스톤디자인Ⅱ","전선",3,"캡스톤디자인 I 교과목의 연장으로서 캡스톤 디자인 I에서 진행되었던 프로젝트를 완성한다. 소프트웨어 설계/제작에 많은 시간과 노력이 요구됨을 고려하여 캡스톤 디자인 교과목은 두 학기에 걸쳐 진행된다. 완성된 소프트웨어는 작품 전시회를 통해 일반에 발표 전시되며, 졸업 인증에 중요한 평가기준으로 사용된다."],
[4,2,"지능형소프트웨어(PBL)","전심",3,"컴퓨터 과학의 관점에서 인공 지능의 기본 개념을 연구한다. 게임 플레이, 우주 탐색 및 로봇과 같이 어렵고 독립적으로 동기를 부여받은 문제에 대한 혁신적인 솔루션을 찾는 방법을 배운다."],
[4,2,"고성능컴퓨팅(PBL)","전심",3,"고성능 컴퓨팅(High Performance Computing; HPC)은 대용량 데이터 처리 및 병렬 연산에 뛰어난 성능을 제공하기 위해 딥러닝, 빅데이터 등 다양한 분야에서 중요한 역할을 한다. 본 교과목에서는 GPU 기반의 HPC cluster와 NVIDIA CUDA를 통해 GPU 기반의 고성능 병렬프로그램을 작성하며, 병렬로 동작하는 다중 컴퓨터 시스템의 집중된 컴퓨팅 리소스를 사용하여 매우 복잡한 문제나 데이터 집약적인 문제를 처리하는 능력을 배양한다."],
[4,2,"소프트웨어특강(PBL)","전심",3,"소프트웨어 특강은 공학적인 관점에서 소프트웨어를 다루는 학문이다. 단순한 프로그래밍 지식을 기반으로 소프트웨어를 개발하는 것을 넘어서 소프트웨어의 생명 주기 전반에 대한 이해와 공학의 적용을 목표로 한다. 본 교과목에서는 소프트웨어의 개발, 운용, 유지보수 등의 생명 주기 전반을 체계적으로 이해하고 운용하기 위한 기반 기술들을 학습한다."]
];
var TR=["네트워크/사물인터넷(IoT) 소프트웨어 전문가","블록체인, 정보보호 및 보안 전문가","빅데이터 소프트웨어 전문가","임베디드소프트웨어 전문가","데이터베이스 전문가","빅데이터 및 인공지능 소프트웨어 전문가"];
var ME=["현장실무프로젝트","국내외 인턴십","전문가 세미나","CEO 강좌"];
var year=1,cur=-1;
function showCurr(){
  win.className='win';menuFor('교육과정');
  var ye=document.getElementById('years');ye.style.display='flex';
  var yh='<span class="yl">학년 선택</span>';for(var y=1;y<=4;y++)yh+='<span class="yb'+(y===year?' on':'')+'" role="button" tabindex="0" data-y="'+y+'">'+y+'학년</span>';
  ye.innerHTML=yh;
  var n=1,h=ln(n++,'<span class="c">// 교육과정 : 눌러서 자세히 보기</span>');
  [1,2].forEach(function(s){
    h+=ln(n++,'<span class="c">// '+year+'학년 '+s+'학기</span>');
    h+=ln(n++,'<span class="j">const</span> <span class="k">char</span> *<span class="v">semester'+s+'</span>[] = {');
    var ch='';C.forEach(function(c,i){if(c[0]===year&&c[1]===s)ch+='<span class="chip'+(i===cur?' on':'')+'" data-i="'+i+'">'+c[2]+'</span>';});
    h+=ln(n++,'    '+ch);h+=ln(n++,'};');
  });
  var m=1;h+='<div class="sub">';
  h+=ln(m++,'<span class="c">// 전문가 트랙 (SM-CDR)</span>');
  h+=ln(m++,'<span class="j">const</span> <span class="k">char</span> *<span class="v">track</span>[<span class="n">6</span>] = {');
  TR.forEach(function(t){h+=ln(m++,'    <span class="s">"'+t+'"</span>,');});
  h+=ln(m++,'};');h+=ln(m++,'');h+=ln(m++,'<span class="c">// 배우는 방식</span>');
  h+=ln(m++,'<span class="j">const</span> <span class="k">char</span> *<span class="v">method</span>[<span class="n">4</span>] = {');
  ME.forEach(function(t){h+=ln(m++,'    <span class="s">"'+t+'"</span>,');});
  h+=ln(m++,'};');h+='</div>';
  var ed=document.getElementById('ed');ed.innerHTML=h;
  ye.querySelectorAll('.yb').forEach(function(b){act(b,function(){year=+b.dataset.y;cur=-1;showCurr();});});
  ed.querySelectorAll('.chip').forEach(function(e){act(e,function(){cur=+e.dataset.i;showCurr();});});
  currInfo();document.getElementById('stt').textContent='UTF-8 · 2026학년도 기준';
}
function split(t){var m=t.match(/[^.]+\.(\s|$)|[^.]+$/g)||[t];return m.map(function(x){return x.trim();});}
function currInfo(){
  var t=document.getElementById('term');t.innerHTML='';var p=document.createElement('div');
  if(cur<0){p.innerHTML='<span class="pr">$</span> ./software.smu --year '+year;t.appendChild(p);var q=document.createElement('div');q.textContent=year+'학년 과목입니다.';t.appendChild(q);return;}
  var c=C[cur];p.innerHTML='<span class="pr">$</span> man ';var nm=document.createElement('span');nm.textContent=c[2];p.appendChild(nm);t.appendChild(p);
  var m=document.createElement('div');m.className='mt';m.textContent=c[0]+'학년 '+c[1]+'학기 · 1'+c[3]+' · '+c[4]+'학점';t.appendChild(m);
  var d=document.createElement('div');if(!c[5]){d.textContent=N;t.appendChild(d);return;}
  var s=split(c[5]),sh=[],len=0;for(var k=0;k<s.length;k++){if(k>0&&len>100)break;sh.push(s[k]);len+=s[k].length;}
  var short=sh.join(' '),sp=document.createElement('span');sp.textContent=short;d.appendChild(sp);
  if(sh.length<s.length){var b=document.createElement('span');b.className='more';b.textContent='더보기';act(b,function(){if(b.textContent==='더보기'){sp.textContent=c[5];b.textContent='접기';}else{sp.textContent=short;b.textContent='더보기';}});d.appendChild(b);}
  t.appendChild(d);
}
var P=[["백선욱","컴퓨터공학(PhD) / 국제개발학(MSc)","한누리관 I612","","000-0000-0001","prof1@example.com",1],["김현철","인터넷 시스템 엔지니어링","한누리관 I616","","000-0000-0002","prof2@example.com",1],["이성주","기계학습 및 지식처리","한누리관 I615","","000-0000-0003","prof3@example.com",1],["양희경","컴퓨터그래픽스 및 생성형인공지능","한누리관 I617","","000-0000-0004","prof4@example.com",1],["배동성","","한누리관 I613","학과장","000-0000-0005","prof5@example.com",1],["성광제","상태추정 및 자료동화","한누리관 I614","","000-0000-0006","prof6@example.com",1],["박한샘","인공지능 및 데이터마이닝","식물과학관 N305","","000-0000-0007","prof7@example.com",0]];
var LB=[["DSPlab","배동성",4],["LOG:Lab","이성주",2]];
var pc=-1,lb=-1;
function showFac(){
  win.className='win';menuFor('교수진과 연구실');document.getElementById('years').style.display='none';
  var h=ln(1,'<span class="c">// 교수진과 연구실 : 눌러서 자세히 보기</span>');
  h+=ln(2,'<span class="k">struct</span> <span class="t">professor</span> <span class="v">faculty</span>[<span class="n">7</span>] = {');
  h+='<div class="grid">';
  P.forEach(function(p,i){var ph=p[6]?'<img class="pimg" src="assets/faculty/'+p[0]+'.jpg" width="72" height="108" alt="'+p[0]+' 사진 (출처: 상명대학교 소프트웨어학과 공식 사이트 교수소개)">':'<div class="ph ini">'+p[0].charAt(0)+'</div>';
    h+='<div class="card'+(i===pc?' on':'')+'" data-i="'+i+'">'+ph+'<div><div class="nm">'+p[0]+'</div>'+(p[3]?'<div class="c">// '+p[3]+'</div>':'')+(p[1]?'<div class="fd">'+p[1]+'</div>':'')+'<div class="of">'+p[2]+'</div></div></div>';});
  h+='</div>';h+=ln(3,'};');h+=ln(4,'');h+=ln(5,'<span class="c">// 연구실</span>');
  h+=ln(6,'<span class="k">struct</span> <span class="t">lab</span> <span class="v">labs</span>[<span class="n">2</span>] = {');
  h+='<div class="labs">';LB.forEach(function(l,i){h+='<span class="lab'+(i===lb?' on':'')+'" data-l="'+i+'">'+l[0]+'<small>'+l[1]+'</small></span>';});
  h+='</div>';h+=ln(7,'};');
  var ed=document.getElementById('ed');ed.innerHTML=h;
  ed.querySelectorAll('.card').forEach(function(e){act(e,function(){pc=+e.dataset.i;lb=-1;showFac();});});
  ed.querySelectorAll('.lab').forEach(function(e){act(e,function(){lb=+e.dataset.l;pc=LB[lb][2];showFac();});});
  var t=document.getElementById('term');t.innerHTML='';var a=document.createElement('div');
  if(pc<0){a.innerHTML='<span class="pr">$</span> ./software.smu --faculty';t.appendChild(a);var b=document.createElement('div');b.textContent='교수 7명 · 연구실 2곳. 카드나 연구실을 눌러 보세요.';t.appendChild(b);}
  else{var p=P[pc];a.innerHTML='<span class="pr">$</span> ./software.smu --faculty ';var nm=document.createElement('span');nm.textContent=p[0];a.appendChild(nm);t.appendChild(a);
    var r=document.createElement('div');r.textContent=p[0]+(p[3]?' ('+p[3]+')':'');t.appendChild(r);
    var m=document.createElement('div');m.className='mt';m.textContent=(p[1]?'세부전공: '+p[1]+' · ':'')+'연구실 위치: '+p[2];t.appendChild(m);
    var c=document.createElement('div');c.textContent='전화: '+p[4]+'  이메일: '+p[5];t.appendChild(c);
    if(lb>=0){var q=document.createElement('div');q.textContent='연구실: '+LB[lb][0]+' (담당 '+LB[lb][1]+')';t.appendChild(q);}}
  document.getElementById('stt').textContent='UTF-8 · 상명대학교 소프트웨어학과';
}

var NOW=new Date();var TODAY=new Date(NOW.getFullYear(),NOW.getMonth(),NOW.getDate());
function esc(x){return x.replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function TN(rows){var t=document.getElementById('term');t.innerHTML='';rows.forEach(function(r){var d=document.createElement('div');if(r[0]==='m')d.className='mt';if(r[0]==='p'){d.innerHTML='<span class="pr">$</span> ';var a=document.createElement('span');a.textContent=r[1];d.appendChild(a);}else d.textContent=r[1];t.appendChild(d);});}
var NO=[["2026-12-10","[설문] 학과명 변경 관련 학생 의견 수렴","12/17"],["2026-11-24","2027학년도 1학기 진입 미래설계학기(학점)제 신청 안내","12/11"],["2026-11-20","학과 전공교육과정 의견 수렴 설문조사 [필수]","11/24"],["2026-11-13","[혁신] 2026학년도 제2학기 캡스톤디자인 경진대회 참가신청 및 결과보고서 제출 안내",""],["2026-11-03","[소프트웨어학과] SM-CDR+ 나비오름 신청 안내",""],["2026-10-22","[모집] 상명대학교 인공지능 연구실(SMAI Lab) 학생 연구원 모집",""]];
var CAL={"12월":[["12.01 ~ 01.05","2026-2학기 기말강의평가"],["12.08 ~ 12.14","2026-2학기 기말고사"],["12.08 ~ 12.27","2026-2학기 성적입력"],["12.15 ~ 12.21","2026-2학기 자율보강(기말고사)주간"],["12.22","2026-동계방학 시작"],["12.22 ~ 01.08","2026-동계 계절수업"]],
"1월":[["01.01 ~ 01.03","2026-2학기 이의신청"],["01.01 ~ 01.04","2026-2학기 성적정정"],["01.01 ~ 01.05","2026-2학기 성적확인"],["01.08 ~ 01.11","2026-동계 계절수업 성적입력 기간"],["01.11","2026-2학기 성적확정"],["01.11 ~ 01.15","2027-1학기 대상 학적 변동 기간"],["01.13 ~ 01.14","2026-동계 계절수업 성적 확인, 이의신청 및 정정 기간"],["01.15","2026-동계 계절수업 성적 확정"],["01.29 ~ 02.01","2027-1학기 장바구니 수강신청(1차)"]],
"2월":[["02.02 ~ 02.04","2027-1학기 수강신청(재학생 1차)"],["02.10 ~ 02.11","2027-1학기 교차 수강신청(서울↔천안)"],["02.16","2027-1학기 장바구니 수강신청(2차)"],["02.17 ~ 02.19","2027-1학기 수강신청(신·편입생)"],["02.19","2027-1학기 수강신청(재학생2차)"],["02.23","2026학년도 전기 학위수여식(천안)"],["02.24","2027학년도 입학식(천안)"],["02.25","2026학년도 전기 학위수여식(서울)"],["02.26","2027학년도 입학식(서울)"]]};
var BODY=[["안녕하세요, 소프트웨어학과 학우 여러분.", "학과에서는 AI 기술의 발전과 산업 수요의 변화에 능동적으로 대응하고, 학과의 교육 내용과 비전을 학과명에 더 분명히 반영하기 위해 학과명을 '소프트웨어학과'에서 'AI소프트웨어학과'로 변경하는 안을 검토하고 있습니다.", "학과명 변경은 재학생 모두에게 영향을 미치는 중요한 사안이므로, 결정에 앞서 학우 여러분의 의견을 듣고자 설문을 실시합니다.", "바쁘시겠지만 잠시 시간을 내어 응답해 주시면 학과의 앞날을 정하는 데 큰 도움이 됩니다.", "■ 설문 대상: 소프트웨어학과 재학생 전체 (1~4학년)", "■ 설문 기간: 2026년 12월 10일(목) ~ 12월 17일(목)", "■ 소요 시간: 약 1분", "■ 설문 링크: [학생용 설문 링크]", "■ 설문 내용", "학년", "학과명 변경에 대한 찬반 의견 (찬성 / 반대 / 잘 모르겠다·중립)", "찬성 또는 반대 이유 (선택)", "기타 제안 및 의견 (선택)", "※ 응답은 익명으로 처리되며, 수렴한 의견은 학과명 변경 논의에만 활용합니다.", "※ 학년과 찬반 선택 외 문항은 선택 사항입니다.", "학우 여러분의 많은 관심과 참여를 부탁드립니다. 감사합니다."], ["소프트웨어학과 · 2027-1학기 진입", "내가 설계한 프로젝트를 학점으로", "미래설계학기(학점)제 신청하세요", "스스로 설계한 프로젝트를 지도교수와 함께 수행해 학점으로 인정받는 제도입니다.", "", "■ 신청 기간: 11.23(월) ~ 12.11(금) (2027-1학기 재학생 대상, 복학 예정 휴학생도 신청 가능)", "", "어떤 유형이 있나요", "■ 미래설계학점제 3~11학점", "  - 전공선택 또는 일반선택", "  - 학교 수업을 반드시 병행", "  - 재학 중 최대 24학점까지 인정", "■ 미래설계학기제 12~18학점", "  - 전공선택 또는 일반선택", "  - 학교 수업 병행 여부는 선택", "  - 미래설계학기만 수강하는 것도 가능", "", "학생설계형 신청 방법", "① 지도교수 정하기: 프로그램을 구상하고 지도교수께 사전 수락을 받습니다.", "② 온라인 신청: 신청서·계획서를 쓰고 발표자료(PPT, 7쪽 이내)를 올립니다.", "③ 심의 후 수행: 승인되면 정규학기 15주 동안 수행하고 산출물을 냅니다.", "샘물통합정보시스템 ▶ 학생기본 ▶ 교육과정 ▶ 미래설계학기(학점)신청 (온라인 신청만 가능)", "", "심사 일정", "① 신청 11.23 ~ 12.11", "② 사전심의 12.14 ~ 12.28 (단과대학)", "③ 총괄심의 12.29 ~ 1.5 (심의위원회)", "④ 결과발표 2027. 1. 8(금) (홈페이지·개별 알림)", "", "※ 마감(12.11)이 기말고사 기간 안입니다. 지도교수 수락부터 미리 받아 두세요.", "※ 성적은 P/F. 수강정정 뒤 임의 포기·최종 미이수는 F, 취소는 개강일 전까지만 가능합니다.", "※ 외부사업·연구과제 연계, 외부기관·기업이 설계한 연수, 방학이 걸치는 프로그램은 불가합니다.", "", "교수설계형: 교수님이 설계한 프로그램에 참여할 수도 있습니다. 교원이 학생 1~5명을 모집해 신청하며, 학생은 참여동의서를 내면 수강신청이 완료되고 수강신청 제한 학점(학기 최대 19학점)에 포함됩니다.", "", "문의: 학사운영팀(천안) 000-0000-0000", "※ 일정은 학사 운영에 따라 변경될 수 있습니다."], ["소프트웨어학과 학생 여러분의 의견이 더 나은 교육환경을 만듭니다.", "", "[소프트웨어학과 재학생 대상] 전공교육과정, 여러분의 생각이 필요합니다", "■ 응답 기한: 11월 24일(화)까지", "■ 설문 내용: 과목별 평가 · 개설 희망 교과목 · 수업 방식 · 캡스톤·졸업작품 · 진로·취업", "", "참여 방법", "① QR 스캔 또는 링크로 접속", "② 구글 계정으로 로그인", "③ 설문을 작성하고 제출", "", "여러분의 의견은 전공교육과정 개편의 기초 자료로 활용됩니다.", "※ 휴대폰·PC 모두 응답할 수 있습니다.", "", "상명대학교 소프트웨어학과 · 2026학년도 2학기 전공교육과정 개편 의견수렴"], ["2026학년도 2학기 캡스톤디자인 과제계획서 제출한 강좌 중 출전 희망 팀에 한해 경진대회를 출전할 수 있습니다.", "경진대회를 원하시는 팀은 [붙임2]를 작성하여 수합해 주시기 바랍니다.", "1. 경진대회 참가신청서 제출 안내", "가. 참가 대상: 2026-2 캡스톤디자인 과제계획서 제출 강좌 내 출전 희망 팀", "나. 운영 계획: 붙임 1 참고", "다. 제출 서류: 참가신청서(붙임 2 참고)", "라. 신청 방법: 학부(과)·전공별로 학생이 제출한 참가신청서를 수합하여 기한내 전자공문 제출", "마. 신청 기한: 2026. 11. 16.(월) 오후 1시까지(교학팀 2026. 11. 12.(목)까지 제출)", "※ 학생은 담당 교수님께 제출 후 교수님께서 수합하여 교학팀 전달 예정", "2. 결과보고서 제출 안내", "가. 제출 대상: 경진대회 참가 유무와 관계없이 2026-2 캡스톤디자인 과제계획서 제출 강좌 내 모든 팀", "나. 제출 서류: 결과보고서 및 영상(영상은 경진대회 참가팀만 해당)", "※ 제출기한 변경 아래 내용 참고 제출 항목", "변경 전", "변경 후", "참가신청서", "2026. 11. 16.(월) 13:00", "2026. 11. 23.(월) 13:00", "참가팀 결과물", "2026. 11. 30.(월)", "2026. 12. 4.(금)", "※ '최종 미참가자 명단(붙임 4)'은 캡스톤디자인 교과목 수강 명단에 기재된 팀 구성한 학생들 중 개인과제 진행, 취업계, 휴학, 수강포기, 제적 등의 사유로 중도하차 하게 된 학생들의 명단을 작성 후 제출하는 용도임", "다. 제출 방법: 각 교학팀에 제출(example@example.com) ※ 결과보고서는 팀별 1부 제출", "감사합니다."], ["2026학년도 제2학기 SM-CDR 나비오름 신청", "1. 신청기간: 2026. 11. 2.(월)~2026. 12. 4.(금)", "2. 신청대상: 2017학년도 이후 입학한 1학년 2학기 이상 재학중인 SM-CDR 미신청자", "3. 신청방법: 아래 가이드 참고", "● SM-CDR+ 나비오름 신청 가이드 ●", "① 샘물 종합정보시스템-학생기본-교육과정-‘SM-CDR신청’", "② ~ ③ 학번 입력 및 조회", "④ 신청(여러개의 SM-CDR 신청 가능)", "- 여러개의 SM-CDR을 신청할 경우 ‘주 SM-CDR 여부’에 체크", "- 변경/취소 할 경우 ‘취소’ 버튼 클릭", "- 타 학부(과)/전공의 SM-CDR을 신청할 경우 학부(과) 검색", "⑤ 저장"], ["상명대학교 인공지능 연구실 SMAI Lab 학생 연구원 모집", "AI 알고리즘에서 실제 시스템까지, 함께 질문하고 실험하며 답을 찾습니다.", "", "무엇을 연구하나요?", "01 강화학습 · 의사결정: 상호작용 기반 학습과 정책 최적화 (Self-Play, Multi-Agent, Policy Optimization)", "02 이상 탐지 · 멀티모달 인지: 영상·시계열·센서 데이터의 상태 이해 (Vision, Time Series, Multi-Modal)", "03 생성형 AI · 표현학습: 데이터 부족 환경의 모델링과 지식 전이 (Generative Models, Knowledge Transfer)", "04 AI 기반 응용 시스템: 산업·로봇·보안의 진단과 지능형 제어 (Simulation, Diagnostics, Control)", "", "진행 중인 연구", "  - 다양한 정부 기관 AI 연구 프로젝트", "  - 국가 연구소 및 기업과 함께하는 영리/비영리 AI 프로젝트", "", "이런 학생을 기다립니다", "  - AI 알고리즘과 실제 문제 해결에 관심 있는 학생", "  - 연구 경험을 쌓고 대학원 진학 및 연구소 취업을 고민하는 학생", "", "지원 및 문의", "  - example1@example.com (박사과정)", "  - example2@example.com (지도교수)", "간단한 자기소개와 관심 분야를 이메일로 보내주세요!", "천안캠퍼스 학생 연구실 · 학무관 M405 (방문 환영)"]];
var MON=["12월","1월","2월"];var onlyOpen=false,mon="12월",selN=-1,selC=-1;
function mdd(x){var p=x.split('.');var m=+p[0],d=+p[1];return new Date(m===12?2026:2027,m-1,d);}
function daysB(a,b){return Math.round((b-a)/86400000);}
function noticeState(due){if(!due)return {past:false,tag:''};var p=due.split('/');var m=+p[0],d=+p[1];var dt=new Date(m>=10?2026:2027,m-1,d);var g=daysB(TODAY,dt);if(g<0)return {past:true,tag:'마감'};return {past:false,tag:g===0?'D-day':'D-'+g};}
function calState(per){var q=per.split(' ~ ');var a=mdd(q[0]),e=mdd(q[q.length-1]);if(q.length===1)e=a;if(daysB(TODAY,e)<0)return '종료';if(daysB(TODAY,a)<=0)return '진행 중';return 'D-'+daysB(TODAY,a);}
function showNotice(){
  document.getElementById('term').style.height='';
  aud='s';win.className='win';menuFor('공지와 학사일정');document.getElementById('years').style.display='none';
  var n=1,h='';
  h+=ln(n++,'<span class="c">// 재학생 · 공지와 학사일정</span>');h+=ln(n++,'');
  h+=ln(n++,'<span class="c">// 공지 보기</span>');
  h+=ln(n++,'<span class="k">int</span> <span class="v">onlyOpen</span> = <span class="chip'+(onlyOpen?'':' on')+'" data-f="0">0 : 전체</span><span class="chip'+(onlyOpen?' on':'')+'" data-f="1">1 : 마감 전</span>');
  h+=ln(n++,'');
  var list=[];NO.forEach(function(x,i){var st=noticeState(x[2]);if(onlyOpen&&st.past)return;list.push([x,st,i]);});
  h+=ln(n++,'<span class="c">// 공지 · 최신 순</span>');
  h+=ln(n++,'<span class="k">struct</span> <span class="t">notice</span> <span class="v">list</span>[<span class="n">'+list.length+'</span>] = {');
  list.forEach(function(r){var x=r[0],st=r[1];var due=x[2]?', .<span class="v">due</span> = <span class="s">"'+x[2]+'"</span>':'';var tag=st.tag?'  <span class="'+(st.past?'c':'tag')+'">// '+st.tag+'</span>':'';
    h+='<div class="grp n'+(st.past?' past':'')+(selN===r[2]?' sel':'')+'" role="button" tabindex="0" data-n="'+r[2]+'">'+ln(n++,'    {<span class="s">"'+x[0]+'"</span>, <span class="s">"'+esc(x[1])+'"</span>'+due+'},'+tag)+'</div>';});
  h+=ln(n++,'};');h+=ln(n++,'');h+=ln(n++,'<span class="c">// 학사일정 · 달 고르기</span>');
  var mc='';MON.forEach(function(m){mc+='<span class="chip'+(m===mon?' on':'')+'" data-m="'+m+'">'+m+'</span>';});
  h+=ln(n++,'<span class="k">int</span> <span class="v">month</span> = '+mc);h+=ln(n++,'');
  var cs=CAL[mon];
  h+=ln(n++,'<span class="k">struct</span> <span class="t">schedule</span> <span class="v">calendar</span>[<span class="n">'+cs.length+'</span>] = {');
  cs.forEach(function(c,i){var st=calState(c[0]);h+='<div class="grp n'+(st==='종료'?' past':'')+(selC===i?' sel':'')+'" role="button" tabindex="0" data-c="'+i+'">'+ln(n++,'    {<span class="s">"'+c[0]+'"</span>, <span class="s">"'+esc(c[1])+'"</span>},  <span class="'+(st==='종료'?'c':'tag')+'">// '+st+'</span>')+'</div>';});
  h+=ln(n++,'};');
  var ed=document.getElementById('ed');ed.innerHTML=h;
  ed.querySelectorAll('[data-f]').forEach(function(e){act(e,function(){onlyOpen=e.dataset.f==='1';selN=-1;showNotice();TN([['p','./software.smu --notice '+(onlyOpen?'--open':'--all')],['','공지 '+(onlyOpen?'마감 전만':'전체')+' 보기']]);});});
  ed.querySelectorAll('[data-m]').forEach(function(e){act(e,function(){mon=e.dataset.m;selC=-1;showNotice();TN([['p','./software.smu --calendar '+mon],['',mon+' 학사일정']]);});});
  ed.querySelectorAll('[data-n]').forEach(function(e){act(e,function(){selN=+e.dataset.n;selC=-1;showNotice();var x=NO[selN],st=noticeState(x[2]);var rows=[['p','cat notice'],['',x[1]],['m','작성일 '+x[0]+(x[2]?' · 마감 '+x[2]+' ('+st.tag+')':' · 마감 없음')],['','']];BODY[selN].forEach(function(l){rows.push(['',l]);});TN(rows);var tm=document.getElementById('term');tm.style.height='44vh';tm.style.whiteSpace='pre-wrap';tm.scrollTop=0;});});
  ed.querySelectorAll('[data-c]').forEach(function(e){act(e,function(){selC=+e.dataset.c;selN=-1;showNotice();var c=CAL[mon][selC];TN([['p','cat calendar'],['',c[1]],['m','기간 '+c[0]+' · '+calState(c[0])]]);});});
  if(selN<0&&selC<0)TN([['p','./software.smu --notice'],['','공지를 눌러 보세요. 달을 바꾸면 학사일정이 바뀝니다.']]);
  document.getElementById('stt').textContent='UTF-8 · 2026-12 기준';
}
var PAGE={first:'index.html',home:'admission.html',stu:'student.html',curr:'curriculum.html',fac:'faculty.html',notice:'notice.html'};
function go(s){
  if(s==='home')aud='p';if(s==='stu')aud='s';
  location.href=PAGE[s]+((s==='curr'||s==='fac')&&aud==='s'?'?from=student':'');
}
if(!LEAVING){
if(PG==='stu')aud='s';
({first:showFirst,home:showHome,stu:showStu,curr:showCurr,fac:showFac,notice:showNotice})[PG]();
}
