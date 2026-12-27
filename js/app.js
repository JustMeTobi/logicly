'use strict';
const $=s=>document.querySelector(s),app=$('#app'),R=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const rng=n=>[...Array(n).keys()];
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()+o);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const LV=['Gentle','Easy','Medium','Hard','Expert'];
const G={
 sudoku:{n:'Sudoku',t:'Logic',d:'Fill every row, column and box with 1 to 9.'},
 picture:{n:'Picture logic',t:'Logic',d:'Use the number clues to uncover a hidden shape.'},
 memory:{n:'Pattern memory',t:'Memory',d:'See the tiles light up, then tap them from memory.'},
 maths:{n:'Mental maths',t:'Focus',d:'Ten sums, worked out in your head.'},
 words:{n:'Word scramble',t:'Words',d:'Read the clue and put the letters in order.'},
 quiz:{n:'Knowledge quiz',t:'Knowledge',d:'Eight questions. The ones you miss come back.'}};
const M={day:{n:'Morning',h:'Wake up your mind',s:['maths','words','sudoku']},road:{n:'On the road',h:'Think on the go',s:['quiz','memory','picture']},bed:{n:'Bedtime',h:'Wind down slowly',s:['sudoku','picture','quiz']}};

/* clue|answer, short words first */
const WORDS=`Small red fruit on a stone|cherry;Large body of salt water|ocean;Where you see art|museum;It tells the time|clock;It shows you the way north|compass;Frozen water|ice cube;Sweet food made by bees|honey;Bird that hunts at night|owlet;Yellow metal|gold;Opposite of day|night;Instrument with 88 keys|piano;It holds up a sail|mast;Season of falling leaves|autumn;Long yellow fruit|banana;Mountain that can erupt|volcano;You sleep on it|pillow;Planet with bright rings|saturn;Frozen river of ice|glacier;A person who bakes bread|baker;A very dry place|desert;Tool for looking at stars|telescope;A story of your own life, kept daily|diary;A long walk in nature|hiking;Building full of books|library;Black and white bear|panda;A light you can carry|lantern;The study of living things|biology;A hundred years|century;Someone who plans buildings|architect;The line where earth meets sky|horizon;Tool that measures temperature|thermometer;A word with the opposite meaning|antonym;A word with the same meaning|synonym;A scientist who studies the past through digging|archaeologist;Able to recover quickly from trouble|resilient;Lasting a very short time|ephemeral;Showing great attention to detail|meticulous;Found everywhere|ubiquitous;Unwilling to spend money|frugal;Easily understood, clear|lucid;A supposed explanation, to be tested|hypothesis;Plants turning light into food|photosynthesis;Wanting to know things|curious;Having two equal halves|symmetrical;To make something last longer|prolong;Wise and careful|prudent;Speaking many languages|polyglot;The force that pulls things down|gravity;Fear of closed spaces|claustrophobia;Good at expressing ideas in speech|eloquent;The smallest unit of an element|atoms;Hard to pin down or catch|elusive;Kind and generous|benevolent;Something out of its time|anachronism`.split(';').map(x=>x.split('|')).filter(x=>!/ /.test(x[1])&&!['owlet','atoms'].includes(x[1]));
/* question|right|wrong|wrong|wrong|fact */
const QUIZ=`Which planet is the largest in the solar system?|Jupiter|Saturn|Neptune|Earth|Jupiter has more mass than all the other planets put together.
What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth|Canberra was built as a compromise between Sydney and Melbourne.
Which gas do plants take in for photosynthesis?|Carbon dioxide|Oxygen|Nitrogen|Helium|They use it with water and light to make sugar, and release oxygen.
Who painted the Mona Lisa?|Leonardo da Vinci|Michelangelo|Raphael|Rembrandt|It hangs in the Louvre in Paris.
How many bones does a typical adult have?|206|186|236|306|Babies have more. Some bones fuse as they grow.
Which is the longest bone in the body?|The thigh bone|The shin bone|The upper arm bone|The collarbone|It is called the femur.
In which year did the Berlin Wall fall?|1989|1979|1991|1985|It opened on 9 November 1989. Germany was reunited in 1990.
What is the chemical symbol for gold?|Au|Ag|Go|Gd|It comes from the Latin word aurum.
Which ocean is the largest?|Pacific|Atlantic|Indian|Arctic|It covers about a third of the Earth's surface.
Who wrote Hamlet?|William Shakespeare|Charles Dickens|Christopher Marlowe|Oscar Wilde|The play is set at Elsinore, in Denmark.
Which country has the most people?|India|China|United States|Indonesia|The UN estimated that India passed China in 2023.
What does DNA stand for?|Deoxyribonucleic acid|Dinitrogen acid|Dual nuclear acid|Dynamic neural acid|Its double helix shape was described in 1953.
Which is the smallest prime number?|2|1|3|0|It is also the only even prime number. 1 does not count as a prime.
Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|Michael Collins|He stepped out on Apollo 11 in July 1969.
Which country gave the Statue of Liberty to the United States?|France|Britain|Italy|Spain|Gustave Eiffel's company designed the frame inside it.
What is the hardest natural mineral?|Diamond|Quartz|Topaz|Granite|It scores 10 on the Mohs scale of hardness.
Which organ makes insulin?|The pancreas|The liver|The kidneys|The spleen|Insulin helps sugar move from the blood into cells.
Which language has the most native speakers?|Mandarin Chinese|English|Spanish|Hindi|English has the most speakers if you count second languages.
What is the capital of Canada?|Ottawa|Toronto|Vancouver|Montreal|Ottawa lies in Ontario, on the border with Quebec.
Which artist painted The Starry Night?|Vincent van Gogh|Claude Monet|Paul Cézanne|Edvard Munch|He painted it in 1889, while staying at an asylum in southern France.
How many strings does a standard violin have?|4|5|6|3|They are tuned to G, D, A and E.
Which metal is liquid at room temperature?|Mercury|Lead|Tin|Zinc|It melts at about minus 39 °C.
Who developed the theory of general relativity?|Albert Einstein|Isaac Newton|Niels Bohr|Galileo Galilei|He published it in 1915.
Which is the largest hot desert?|The Sahara|The Gobi|The Kalahari|The Arabian|Antarctica is larger, but it is a cold desert.
What is the square root of 144?|12|14|11|16|12 × 12 = 144.
Which country is home to Machu Picchu?|Peru|Bolivia|Mexico|Chile|The Inca built it in the 15th century.
Which blood cells carry oxygen?|Red blood cells|White blood cells|Platelets|Stem cells|They carry it with haemoglobin, which contains iron.
Which is the closest star to Earth?|The Sun|Proxima Centauri|Sirius|Polaris|Its light takes about 8 minutes to reach us.
Who invented the World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs|Alan Turing|He proposed it in 1989 while working at CERN.
In which country did the Olympic Games begin?|Greece|Italy|Turkey|Egypt|The ancient games were held at Olympia.
Which animal is the largest ever known to have lived?|The blue whale|The African elephant|Tyrannosaurus rex|The sperm whale|It can grow to around 30 metres.
What is the currency of Japan?|Yen|Won|Yuan|Ringgit|Won is used in Korea and yuan in China.
Which part of a cell holds most of its DNA?|The nucleus|The membrane|The ribosome|The cytoplasm|Mitochondria carry a small amount of their own.
Which composer kept writing music after going deaf?|Beethoven|Mozart|Bach|Vivaldi|He could barely hear when his ninth symphony was first played.
At sea level, water boils at what temperature?|100 °C|90 °C|110 °C|120 °C|It boils at a lower temperature high up in the mountains.
Which river flows through Paris?|The Seine|The Rhône|The Loire|The Danube|It runs into the English Channel.
Which planet is known as the red planet?|Mars|Venus|Mercury|Jupiter|Iron oxide, or rust, gives it the colour.
Who was the first woman to win a Nobel Prize?|Marie Curie|Rosalind Franklin|Ada Lovelace|Florence Nightingale|She won in physics in 1903 and in chemistry in 1911.
How many sides does a hexagon have?|6|5|7|8|Bees build their honeycomb in hexagons.
Which war ended in 1945?|The Second World War|The First World War|The Korean War|The Vietnam War|It ended in Europe in May and in Asia in September.
Which physicist from Denmark won the Nobel Prize in 1922?|Niels Bohr|Ole Rømer|Tycho Brahe|H.C. Ørsted|He won for his work on the structure of atoms.
Which is the most common gas in the air?|Nitrogen|Oxygen|Carbon dioxide|Argon|Nitrogen makes up about 78 percent and oxygen about 21.
Where are your smallest bones?|In the ear|In the hand|In the foot|In the nose|The stirrup bone in the ear is only about 3 mm long.
Which country has the city of Marrakesh?|Morocco|Tunisia|Egypt|Algeria|The capital of Morocco is Rabat.
What does a barometer measure?|Air pressure|Temperature|Wind speed|Humidity|Falling pressure often means worse weather is coming.
Which sea lies between Europe and Africa?|The Mediterranean|The Baltic|The Black Sea|The Red Sea|It meets the Atlantic at the Strait of Gibraltar.
What is 15 percent of 200?|30|15|25|35|Take 10 percent (20) and add half of that (10).
Which philosopher taught Alexander the Great?|Aristotle|Socrates|Plato|Epicurus|Aristotle was himself a student of Plato.`.split('\n').map(x=>x.split('|'));

/* state */
const KEY='logicly.v1';
const fresh=()=>({lv:{sudoku:1,picture:1,memory:1,maths:1,words:1},win:{},done:{},days:{},run:{},miss:[],seen:[],seenW:[],check:true});
let S=fresh(),view='',m='day',keyFn=null,tok=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const auto=()=>{const h=new Date().getHours();return h>=4&&h<11?'day':h>=20||h<4?'bed':'road'};
const dk=()=>day()+m,doneL=()=>S.done[dk()]||[];
const next=()=>M[m].s.find(g=>!doneL().includes(g));

/* pictures */
const sq=(x,y,s,f,o='')=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="${f}" ${o}/>`;
const T=(x,y,s,t,f)=>`<text x="${x}" y="${y}" font-family="Gabarito,sans-serif" font-weight="700" font-size="${s}" text-anchor="middle" fill="${f}">${t}</text>`;
const grid=(n,on)=>rng(n*n).map(i=>{const s=72/n;return sq(4+i%n*s,4+Math.floor(i/n)*s,s-3,on.includes(i)?'var(--acc)':'var(--tint)')}).join('');
const icon=g=>`<svg viewBox="0 0 80 80" aria-hidden="true">${{
 sudoku:grid(3,[4])+T(16,24,19,5,'var(--ink)')+T(63,24,19,3,'var(--ink)')+T(39.5,47,19,9,'var(--on)')+T(16,71,19,1,'var(--ink)')+T(63,71,19,7,'var(--ink)'),
 picture:grid(5,[1,3,5,6,7,8,9,10,11,12,13,14,16,17,18,22]),
 memory:grid(3,[0,4,5,7]),
 maths:`<circle cx="40" cy="40" r="36" fill="var(--tint)"/><path d="M24 31h32M40 15v32M24 60h32" stroke="var(--acc)" stroke-width="8" stroke-linecap="round"/>`,
 words:sq(4,12,38,'var(--tint)')+sq(36,32,40,'var(--acc)')+T(21,38,28,'W','var(--ink)')+T(56,62,30,'A','var(--on)'),
 quiz:`<path d="M8 8h64a5 5 0 015 5v44a5 5 0 01-5 5H38L22 77V62H8a5 5 0 01-5-5V13a5 5 0 015-5z" fill="var(--tint)"/>`+T(40,53,46,'?','var(--acc)')}[g]}</svg>`;
const tick='<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="var(--acc)"/><path d="M23 41l12 12 23-25" fill="none" stroke="var(--on)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const scene=()=>`<svg class="sc" viewBox="0 0 960 560" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<circle cx="640" cy="${m=='day'?270:170}" r="${m=='day'?120:62}" fill="var(--orb)"/>${m=='bed'?'<circle cx="614" cy="154" r="56" fill="var(--sky)"/>':''}
<g class="star" fill="var(--orb)">${[[330,190],[420,225],[520,190],[770,60],[800,210],[250,215],[880,120],[130,200],[470,170]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="${5+i%3*3}" height="${5+i%3*3}" rx="1.5" transform="rotate(45 ${x} ${y})"/>`).join('')}</g>
<path d="M0 330C130 240 240 260 360 320S600 230 740 270s160 20 220-10V560H0z" fill="var(--h1)"/>
<path d="M0 400c160-60 280-40 420 0s330-90 540-40V560H0z" fill="var(--h2)"/>
<g class="house" transform="translate(0 -94)"><path d="M596 372v-62l42-34 42 34v62z" fill="var(--h3)"/><path d="M638 276l42 34v62h-24v-80z" fill="#0003"/><rect x="614" y="322" width="22" height="24" rx="2" fill="var(--orb)"/><rect x="662" y="282" width="10" height="24" fill="var(--h3)"/></g>
<g class="bus"><path d="M0 330C130 240 240 260 360 320S600 230 740 270s160 20 220-10" fill="none" stroke="var(--h3)" stroke-width="12"/><g transform="translate(530 192) rotate(-4)"><rect width="150" height="66" rx="12" fill="var(--acc)"/><path d="M0 46h150v8a12 12 0 01-12 12H12A12 12 0 010 54z" fill="#0003"/>${[12,44,76,108].map(x=>`<rect x="${x}" y="13" width="26" height="23" rx="4" fill="var(--orb)"/>`).join('')}<circle cx="34" cy="67" r="13" fill="#10262b"/><circle cx="116" cy="67" r="13" fill="#10262b"/><circle cx="34" cy="67" r="5" fill="var(--orb)"/><circle cx="116" cy="67" r="5" fill="var(--orb)"/></g></g>
<path d="M0 470c200-60 420-30 560 0s260 10 400-30V560H0z" fill="var(--h3)"/></svg>`;

/* home */
function streak(){let n=0,o=S.days[day()]?0:-1;while(S.days[day(o)]){n++;o--}return n}
function home(){
 const d=doneL(),nx=next(),st=streak(),mon=-((new Date().getDay()+6)%7);
 app.innerHTML=`<section class="hero">${scene()}<div class="w"><div class="row tabs" role="group" aria-label="When are you playing?">${Object.keys(M).map(k=>`<button id="m-${k}" data-m="${k}" aria-pressed="${k==m}">${M[k].n}</button>`).join('')}</div>
 <h1 class="top">${M[m].h}</h1>
 <div class="steps">${M[m].s.map(g=>`<button id="s-${g}" data-g="${g}">${d.includes(g)?tick:icon(g)}${G[g].n}<small>${d.includes(g)?'Done today':G[g].t}</small></button>`).join('')}</div>
 ${nx?`<button class="go" id="go" data-g="${nx}">${d.length?'Continue with':'Start with'} ${G[nx].n.toLowerCase()}</button>`:`<button class="go" id="go" data-g="${M[m].s[0]}">Set done. Play one more</button>`}</div></section>
 <section class="w sec"><h2>All puzzles</h2><div class="games">${Object.keys(G).map(g=>`<button id="g-${g}" data-g="${g}">${icon(g)}<span><b>${G[g].n}</b><span>${G[g].d}</span><span>${g=='quiz'?(S.miss.length?S.miss.length+' to practise again':QUIZ.length+' questions'):'Level '+S.lv[g]+', '+LV[S.lv[g]-1].toLowerCase()}${S.run[g]&&!S.run[g].over?'. In progress':''}</span></span></button>`).join('')}</div></section>
 <section class="w sec"><h2>${st?st+(st>1?' days':' day')+' in a row':'Your week starts with one puzzle'}</h2><div class="week">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((n,i)=>{const c=S.days[day(mon+i)]||0;return `<div><i class="${c?'on':''}">${c||''}</i>${n}</div>`}).join('')}</div><p class="soft" style="margin-top:12px">Puzzles finished each day. Two good rounds in a row move you up a level.</p></section><section class="w sec" id="inst"></section>`;
 installBox();
 app.querySelectorAll('button[data-m]').forEach(b=>b.onclick=()=>{setM(b.dataset.m);home();$('#m-'+m).focus()});
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{location.hash=b.dataset.g});
}
const setM=x=>{m=x;document.documentElement.dataset.m=x;$('#tc').content=getComputedStyle($('#tcs')).backgroundColor;try{sessionStorage.setItem(KEY+'m',x)}catch{}};

/* install help, hidden once the app runs from the home screen */
let ask=null,offline=false;
function installBox(){
 const e=$('#inst');if(!e)return;if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){e.hidden=true;return}
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
 e.innerHTML=`<h2>Put Logicly on your phone</h2><div class="inst">${ask?'<button class="go" id="add">Install the app</button>':`<p>${ios?'Open this page in Safari, tap the Share button, then choose Add to Home Screen.':'Open the browser menu and choose Add to Home screen or Install app.'}</p>`}<p class="soft">${offline?'Saved for offline play on this device.':'Open it once with internet, and it will work offline afterwards.'} Progress stays on this device.</p></div>`;
 const b=$('#add');if(b)b.onclick=async()=>{const a=ask;ask=null;await a.prompt();installBox()};
}

/* shell */
function shell(g,html){
 app.innerHTML=`<div class="game"><div class="bar"><button id="back">Back</button><h2>${G[g].n}</h2></div>${g=='quiz'?'':`<div class="lv" role="group" aria-label="Level">${LV.map((n,i)=>`<button data-l="${i+1}" aria-pressed="${S.lv[g]==i+1}">${n}</button>`).join('')}</div>`}<div id="b">${html}</div></div>`;
 $('#back').onclick=()=>{location.hash='home'};
 app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const l=+b.dataset.l;if(l==S.lv[g])return;arm(b,g,()=>{S.lv[g]=l;S.win[g]=0;S.run[g]=null;save();play(g)})});
}
/* ask twice before throwing away a started puzzle */
function arm(b,g,f){const r=S.run[g];if(!r||r.over||!r.touched||b.dataset.arm)return f();b.dataset.arm=1;const t=b.textContent;b.textContent='Replace?';setTimeout(()=>{delete b.dataset.arm;b.textContent=t},3000)}
const say=t=>{const e=$('#say');if(e)e.textContent=t};
const dots=(r,n)=>`<div class="dots" aria-label="${r.length} of ${n} done">${rng(n).map(i=>`<i class="${i<r.length?(r[i]?'y':'n'):''}"></i>`).join('')}</div>`;
function play(g){tok++;keyFn=null;view=g;scrollTo(0,0);if(S.run[g]?.over)S.run[g]=null;PLAY[g]()}
function finish(g,good,title,text,extra=''){
 keyFn=null;const r=S.run[g];let up='';
 if(!r.over){r.over=true;S.days[day()]=(S.days[day()]||0)+1;const k=dk();S.done[k]=[...new Set([...(S.done[k]||[]),g])];
  for(const x in S.done)if(x.slice(0,10)<day(-7))delete S.done[x];
  if(g!='quiz'){if(good){S.win[g]=(S.win[g]||0)+1;if(S.win[g]>=2&&S.lv[g]<5){S.lv[g]++;S.win[g]=0;up=`You move up to level ${S.lv[g]}, ${LV[S.lv[g]-1].toLowerCase()}.`}}else S.win[g]=0}
  save()}
 const n=next();
 $('#b').innerHTML=`${extra}<div class="end">${good?tick:icon(g)}<h2 tabindex="-1" id="et">${title}</h2><p>${text}${up?' <b>'+up+'</b>':''}</p><div class="row">${n?`<button class="go" id="nx">Next: ${G[n].n.toLowerCase()}</button>`:`<button class="go" id="nx">${M[m].n} set done</button>`}<button id="ag">Play again</button></div></div>`;
 $('#nx').onclick=()=>{location.hash=n||'home';if(n==g)play(g)};$('#ag').onclick=()=>{S.run[g]=null;play(g)};$('#et').focus({preventScroll:true});
 app.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.l==S.lv[g]));
}

/* sudoku engine */
const PE=rng(81).map(i=>{const r=i/9|0,c=i%9,b=(r/3|0)*3+(c/3|0);return rng(81).filter(j=>j!=i&&((j/9|0)==r||j%9==c||((j/27|0)*3+(j%9/3|0))==b))});
function solve(g,lim,rand){let n=0,out=null;
 (function go(){let bi=-1,bc=null;for(let i=0;i<81;i++)if(!g[i]){let u=0;for(const p of PE[i])u|=1<<g[p];const c=[];for(let v=1;v<10;v++)if(!(u>>v&1))c.push(v);if(!bc||c.length<bc.length){bi=i;bc=c;if(c.length<2)break}}
  if(bi<0){n++;out=out||[...g];return}
  for(const v of rand?shuf(bc):bc){g[bi]=v;go();if(n>=lim)break}g[bi]=0})();
 return{n,out}}
function makeSudoku(l){const sol=solve(Array(81).fill(0),1,true).out,g=[...sol],goal=[46,39,34,30,26][l-1];let k=81;
 for(const i of shuf(rng(81))){if(k<=goal)break;const v=g[i];g[i]=0;if(solve([...g],2).n>1)g[i]=v;else k--}return{p:g,sol}}
/* picture engine */
const clue=a=>{const o=[];let n=0;for(const x of a){if(x)n++;else if(n){o.push(n);n=0}}if(n)o.push(n);return o};
function lines(c,n){const out=[];(function go(k,pos,a){if(k==c.length){out.push([...a,...Array(n-a.length).fill(0)]);return}
 const rest=c.slice(k).reduce((s,x)=>s+x+1,-1);for(let p=pos;p+rest<=n;p++){const b=[...a];while(b.length<p)b.push(0);for(let i=0;i<c[k];i++)b.push(1);if(k<c.length-1)b.push(0);go(k+1,b.length,b)}})(0,0,[]);return out}
function lineOK(s,n){const g=Array(n*n).fill(-1),L=[];for(let i=0;i<n;i++){const r=rng(n).map(j=>i*n+j),c=rng(n).map(j=>j*n+i);for(const x of[r,c])L.push({x,o:lines(clue(x.map(k=>s[k])),n)})}
 let ch=true;while(ch){ch=false;for(const q of L){q.o=q.o.filter(o=>o.every((v,i)=>g[q.x[i]]<0||g[q.x[i]]==v));q.x.forEach((k,i)=>{if(g[k]<0&&q.o.every(o=>o[i]==q.o[0][i])){g[k]=q.o[0][i];ch=true}})}}return !g.includes(-1)}
function makePic(l){const n=[5,6,8,10,10][l-1],d=[.68,.64,.62,.62,.54][l-1];let s;for(let t=0;t<600;t++){s=Array(n*n).fill(0);const sym=t<300;
 for(let r=0;r<n;r++)for(let c=0;c<n;c++)s[r*n+c]=sym&&c>=n/2?s[r*n+n-1-c]:+(Math.random()<d);
 if(rng(n).every(i=>rng(n).some(j=>s[i*n+j])&&rng(n).some(j=>s[j*n+i]))&&s.includes(0)&&lineOK(s,n))return{n,s}}
 return{n,s:s.map((_,i)=>+(i%n!=(i/n|0)))}}

const PLAY={
sudoku(){
 let r=S.run.sudoku;if(!r){const x=makeSudoku(S.lv.sudoku);r=S.run.sudoku={p:x.p,sol:x.sol,v:[...x.p],n:Array(81).fill(0),h:[],hints:0,sel:40};save()}
 let notes=false;
 shell('sudoku',`<div class="sud" role="group" aria-label="Sudoku board">${rng(81).map(i=>`<button data-i="${i}"></button>`).join('')}</div><p class="say" id="say" aria-live="polite">Choose a square, then a number.</p><div class="pad">${rng(9).map(i=>`<button data-v="${i+1}">${i+1}<small></small></button>`).join('')}</div><div class="row"><button id="nt" aria-pressed="false">Notes</button><button id="er">Erase</button><button id="un">Undo</button><button id="hi">Hint</button><button id="ck" aria-pressed="${S.check}">Show mistakes</button><button id="nw">New puzzle</button></div>`);
 const C=[...app.querySelectorAll('.sud button')],P=[...app.querySelectorAll('.pad button')];
 const draw=()=>{const sv=r.v[r.sel];C.forEach((b,i)=>{const v=r.v[i];b.className=[r.p[i]&&'giv',PE[r.sel].includes(i)&&'peer',sv&&v==sv&&'same',v&&!r.p[i]&&S.check&&v!=r.sol[i]&&'bad',i==r.sel&&'sel'].filter(Boolean).join(' ');
   b.innerHTML=v||(r.n[i]?`<span class="nt">${rng(9).map(k=>`<i>${r.n[i]>>(k+1)&1?k+1:''}</i>`).join('')}</span>`:'');b.tabIndex=i==r.sel?0:-1;b.setAttribute('aria-label',`Row ${(i/9|0)+1}, column ${i%9+1}, ${v||'empty'}`)});
  P.forEach((b,i)=>{const k=9-r.v.filter(v=>v==i+1).length;b.lastChild.textContent=Math.max(0,k)});$('#un').disabled=!r.h.length;save()};
 const keep=()=>{r.h.push([[...r.v],[...r.n]]);if(r.h.length>60)r.h.shift();r.touched=true};
 const set=(i,v)=>{r.v[i]=v;r.n[i]=0;if(v)for(const p of PE[i])r.n[p]&=~(1<<v)};
 const end=()=>{if(r.v.every((v,i)=>v==r.sol[i]))finish('sudoku',r.hints<=2,'Solved',r.hints?`Finished with ${r.hints} hint${r.hints>1?'s':''}.`:'Finished without a single hint.');else if(!r.v.includes(0))say('The board is full, but something is wrong. Turn on Show mistakes.')};
 const put=v=>{const i=r.sel;if(r.p[i])return say('That number is part of the puzzle.');if(notes&&v){if(r.v[i])return;keep();r.n[i]^=1<<v}else{if(!v&&!r.v[i]&&!r.n[i])return;keep();set(i,r.v[i]==v?0:v)}say('');draw();end()};
 const togg=()=>{notes=!notes;$('#nt').setAttribute('aria-pressed',notes);say(notes?'Notes on. Numbers are added as small marks.':'')};
 C.forEach((b,i)=>b.onclick=()=>{r.sel=i;draw()});P.forEach((b,i)=>b.onclick=()=>put(i+1));
 $('#nt').onclick=togg;$('#er').onclick=()=>put(0);
 $('#un').onclick=()=>{const h=r.h.pop();if(h){[r.v,r.n]=h;draw()}};
 $('#ck').onclick=e=>{S.check=!S.check;e.currentTarget.setAttribute('aria-pressed',S.check);draw()};
 $('#nw').onclick=e=>arm(e.currentTarget,'sudoku',()=>{S.run.sudoku=null;play('sudoku')});
 $('#hi').onclick=()=>{const wrong=rng(81).find(i=>r.v[i]&&r.v[i]!=r.sol[i]);let i=wrong,why='That square was wrong. This is the right number.';
  if(i==null){const e=rng(81).filter(i=>!r.v[i]),cand=i=>rng(9).map(x=>x+1).filter(v=>!PE[i].some(p=>r.v[p]==v));i=e.find(i=>cand(i).length==1);
   if(i!=null)why=`Only ${r.sol[i]} fits here. The row, column and box use all the others.`;
   else{i=e.find(i=>{const R0=i/9|0,c=i%9,bx=j=>(j/27|0)*3+(j%9/3|0);return[j=>(j/9|0)==R0,j=>j%9==c,j=>bx(j)==bx(i)].some(f=>e.filter(j=>j!=i&&f(j)).every(j=>!cand(j).includes(r.sol[i])))});
    if(i!=null)why=`This is the only place left for ${r.sol[i]} in its row, column or box.`;else{i=e[R(e.length)];why=`The number here is ${r.sol[i]}.`}}}
  keep();r.hints++;set(i,r.sol[i]);r.sel=i;say(why);draw();end()};
 keyFn=e=>{const a={ArrowUp:-9,ArrowDown:9,ArrowLeft:-1,ArrowRight:1}[e.key];if(a){e.preventDefault();r.sel=(r.sel+a+81)%81;draw();C[r.sel].focus()}else if(/^[1-9]$/.test(e.key))put(+e.key);else if(['Backspace','Delete','0'].includes(e.key))put(0);else if(e.key=='n')togg()};
 draw()},

picture(){
 let r=S.run.picture;if(!r){const x=makePic(S.lv.picture);r=S.run.picture={...x,v:Array(x.n*x.n).fill(0),h:[],hints:0};save()}
 const n=r.n,row=i=>rng(n).map(j=>i*n+j),col=i=>rng(n).map(j=>j*n+i),cl=x=>{const c=clue(x.map(k=>r.s[k]));return c.length?c:[0]};let mode=1;
 shell('picture',`<div class="non" style="grid-template-columns:minmax(44px,auto) repeat(${n},minmax(0,1fr))"><span></span>${rng(n).map(i=>`<div class="c t" data-c="${i}">${cl(col(i)).map(x=>`<span>${x}</span>`).join('')}</div>`).join('')}${rng(n).map(i=>`<div class="c" data-r="${i}">${cl(row(i)).map(x=>`<span>${x}</span>`).join('')}</div>${row(i).map(k=>`<button data-k="${k}" class="k"></button>`).join('')}`).join('')}</div><p class="say" id="say" aria-live="polite">Each number is a run of filled squares, in order.</p><div class="row"><button id="mf" aria-pressed="true">Fill</button><button id="mx" aria-pressed="false">Mark empty</button><button id="un">Undo</button><button id="hi">Hint</button><button id="nw">New puzzle</button></div>`);
 const C=[...app.querySelectorAll('.k')],eq=x=>clue(x.map(k=>r.v[k]==1)).join()==clue(x.map(k=>r.s[k])).join();
 const draw=()=>{C.forEach((b,k)=>{const v=r.v[k];b.className='k'+(v==1?' f':'')+(n>5&&k%n==4&&n!=6?' r5':'')+(n>6&&(k/n|0)==4?' b5':'');b.textContent=v==2?'×':'';b.setAttribute('aria-label',`Row ${(k/n|0)+1}, column ${k%n+1}, ${['blank','filled','marked empty'][v]}`)});
  rng(n).forEach(i=>{$(`[data-r="${i}"]`).classList.toggle('ok',eq(row(i)));$(`[data-c="${i}"]`).classList.toggle('ok',eq(col(i)))});$('#un').disabled=!r.h.length;save()};
 const pic=()=>`<svg viewBox="0 0 ${n} ${n}" style="display:block;width:min(240px,60vw);margin:18px auto 0" role="img" aria-label="The finished shape"><rect width="${n}" height="${n}" fill="var(--tint)"/>${r.s.map((v,k)=>v?`<rect x="${k%n}" y="${k/n|0}" width="1.02" height="1.02" fill="var(--acc)"/>`:'').join('')}</svg>`;
 const end=()=>{if(rng(n).every(i=>eq(row(i))&&eq(col(i))))finish('picture',r.hints<=2,'Shape uncovered',r.hints?`Finished with ${r.hints} hint${r.hints>1?'s':''}.`:'Finished without a single hint.',pic())};
 const keep=()=>{r.h.push([...r.v]);if(r.h.length>60)r.h.shift();r.touched=true};
 let paint=null;const box=$('.non');
 const at=(k)=>{if(paint==null||r.v[k]==paint)return;if(paint&&r.v[k]&&drag)return;r.v[k]=paint;draw()};let drag=false;
 box.onpointerdown=e=>{const b=e.target.closest('.k');if(!b||e.button)return;const k=+b.dataset.k;keep();paint=r.v[k]==mode?0:mode;drag=false;at(k);drag=true;try{box.setPointerCapture(e.pointerId)}catch{}};
 box.onpointermove=e=>{if(paint==null)return;const b=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.k');if(b)at(+b.dataset.k)};
 box.onpointerup=box.onpointercancel=()=>{if(paint!=null){paint=null;end()}};
 C.forEach((b,k)=>b.onclick=e=>{if(e.detail)return;keep();r.v[k]=r.v[k]==mode?0:mode;draw();end()});
 const md=x=>{mode=x;$('#mf').setAttribute('aria-pressed',x==1);$('#mx').setAttribute('aria-pressed',x==2)};
 $('#mf').onclick=()=>md(1);$('#mx').onclick=()=>md(2);$('#un').onclick=()=>{const h=r.h.pop();if(h){r.v=h;draw()}};
 $('#hi').onclick=()=>{const bad=rng(n*n).filter(k=>r.v[k]&&(r.v[k]==1)!=!!r.s[k]),e=bad.length?bad:rng(n*n).filter(k=>!r.v[k]&&r.s[k]);if(!e.length)return;const k=e[R(e.length)];keep();r.hints++;r.v[k]=r.s[k]?1:2;say(`${bad.length?'Corrected':'Filled'} row ${(k/n|0)+1}, column ${k%n+1}.`);draw();end()};
 $('#nw').onclick=e=>arm(e.currentTarget,'picture',()=>{S.run.picture=null;play('picture')});
 keyFn=e=>{const k=C.indexOf(document.activeElement),a={ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[e.key];if(k>=0&&a){e.preventDefault();C[k+a]?.focus()}};
 draw()},

memory(){
 const r=S.run.memory||(S.run.memory={res:[],len:S.lv.memory+2}),my=tok,N=6;let set,hit,open=false,n;
 const round=()=>{if(my!=tok)return;if(r.res.length>=N){const g=r.res.filter(Boolean).length;return finish('memory',g>=5,`${g} of ${N} patterns`,g>=5?'Strong round.':g>=3?'Good work. Try grouping the tiles into shapes.':'Try giving each pattern a name, such as a letter or an animal.')}
  save();n=r.len<5?3:r.len<8?4:r.len<13?5:6;set=shuf(rng(n*n)).slice(0,r.len);hit=[];open=false;
  shell('memory',`${dots(r.res,N)}<p class="say" id="say" aria-live="polite">Ready to remember ${r.len} tiles?</p><div class="mem" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${rng(n*n).map(i=>`<button data-i="${i}" aria-label="Tile ${i+1}" disabled></button>`).join('')}</div><div class="row" style="justify-content:center"><button class="go" id="sh">Show the pattern</button></div>`);
  const C=[...app.querySelectorAll('.mem button')];
  $('#sh').onclick=()=>{$('#sh').style.visibility='hidden';say('Look closely');set.forEach(i=>C[i].classList.add('on'));setTimeout(()=>{if(my!=tok||!C[0].isConnected)return;C.forEach(b=>{b.classList.remove('on');b.disabled=false});open=true;say(`Tap the ${r.len} tiles`)},900+r.len*250)};
  C.forEach((b,i)=>b.onclick=()=>{if(!open||hit.includes(i))return;if(set.includes(i)){hit.push(i);b.classList.add('on');if(hit.length==set.length)over(true)}else{b.classList.add('no');set.forEach(x=>C[x].classList.add('on'));over(false)}});
  const over=ok=>{open=false;r.touched=true;r.res.push(ok);r.len=Math.max(3,r.len+(ok?1:-1));save();say(ok?'Correct. One more tile next time.':'Not that one. Here is the whole pattern.');const b=$('#sh');b.textContent=r.res.length<N?'Next pattern':'See result';b.style.visibility='';b.onclick=round;b.focus({preventScroll:true})};
 };round()},

maths(){
 const l=S.lv.maths,mk=()=>{const a=(x,y)=>x+R(y-x+1),o=R(l<2?2:l<4?4:5);let x,y;
  if(o==0){const t=[20,60,150,400,900][l-1];x=a(t/5|0,t);y=a(t/5|0,t);return[`${x} + ${y}`,x+y]}
  if(o==1){const t=[20,60,150,400,900][l-1];x=a(t/2|0,t);y=a(2,x-1);return[`${x} − ${y}`,x-y]}
  if(o==2){x=a(3,[0,9,12,19,35][l-1]);y=a(3,[0,6,9,9,12][l-1]);return[`${x} × ${y}`,x*y]}
  if(o==3){y=a(3,[0,6,9,12,15][l-1]);const q=a(3,[0,9,12,15,25][l-1]);return[`${y*q} ÷ ${y}`,q]}
  const p=[5,10,15,20,25,75][R(6)],b=a(2,20)*20;return[`${p}% of ${b}`,p*b/100]};
 const r=S.run.maths||(S.run.maths={q:rng(10).map(mk),res:[],t:0}),N=10;let inp='',wait=false,t0=Date.now();
 const step=()=>{if(r.res.length>=N){const g=r.res.filter(Boolean).length,s=Math.round(r.t/1000);return finish('maths',g>=8,`${g} of ${N} correct`,m=='bed'?'No clock at bedtime.':`Total thinking time: ${s} seconds.`)}
  inp='';wait=false;t0=Date.now();const q=r.q[r.res.length];
  shell('maths',`${dots(r.res,N)}<div class="big">${q[0]}</div><div class="big" id="an" aria-live="polite" style="color:var(--acc);margin-top:0">?</div><p class="say" id="say" style="text-align:center" aria-live="polite"></p><div class="keys">${[1,2,3,4,5,6,7,8,9,'Clear',0,'OK'].map(k=>`<button data-k="${k}">${k}</button>`).join('')}</div>`);
  app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>key(b.dataset.k))};
 const key=k=>{if(wait){if(k=='OK')step();return}if(k=='Clear')inp='';else if(k=='back')inp=inp.slice(0,-1);else if(k!='OK'){if(inp.length<5)inp+=k}else if(inp){const q=r.q[r.res.length],ok=+inp==q[1];r.res.push(ok);r.touched=true;r.t+=Math.min(6e4,Date.now()-t0);save();wait=true;if(ok){say('Correct');const c=r.res.length;setTimeout(()=>{if(view=='maths'&&wait&&S.run.maths==r&&r.res.length==c&&$('#an'))step()},500)}else say(`${q[0]} = ${q[1]}. Press OK to go on.`);return}
  $('#an').textContent=inp||'?'};
 keyFn=e=>{if(/^\d$/.test(e.key))key(e.key);else if(e.key=='Backspace')key('back');else if(e.key=='Enter'&&!e.target.closest?.('button')){e.preventDefault();key('OK')}};
 step()},

words(){
 let r=S.run.words;const N=5,l=S.lv.words;
 if(!r){const by=[...WORDS].sort((a,b)=>a[1].length-b[1].length),w=by.length/7,pool=by.slice(Math.floor((l-1)*w),Math.ceil((l+2)*w));let p=pool.filter(x=>!S.seenW.includes(x[1]));if(p.length<N){S.seenW=S.seenW.filter(x=>!pool.some(y=>y[1]==x));p=pool}
  p=shuf(p).slice(0,N);S.seenW.push(...p.map(x=>x[1]));r=S.run.words={q:p.map(([c,w])=>{let s,t=0;do s=shuf([...w]).join('');while(s==w&&t++<9);return[c,w,s]}),res:[],put:[],h:0};save()}
 const step=()=>{if(r.res.length>=N){const g=r.res.filter(Boolean).length;return finish('words',g>=4,`${g} of ${N} words`,g>=4?'Here are the words, to help them stick.':'Words solved with one hint or none count. Here they are again.',`<div class="note">${r.q.map(q=>`<p><b>${q[1]}</b>: ${q[0].toLowerCase()}</p>`).join('')}</div>`)}
  const [c,w,s]=r.q[r.res.length],full=r.put.length==w.length,ok=full&&r.put.map(i=>s[i]).join('')==w;
  shell('words',`${dots(r.res,N)}<h3 style="margin-top:22px;text-align:center">${c}</h3><div class="tiles">${rng(w.length).map(i=>`<button data-p="${i}" class="${i<r.put.length?'put':'slot'}" aria-label="${i<r.put.length?'Remove '+s[r.put[i]]:'Empty place'}">${i<r.put.length?s[r.put[i]].toUpperCase():''}</button>`).join('')}</div><p class="say" id="say" style="text-align:center" aria-live="polite">${ok?'Correct':full?'Not quite. Tap a letter to take it back.':''}</p><div class="tiles">${[...s].map((x,i)=>`<button data-i="${i}" ${r.put.includes(i)||ok?'disabled':''}>${x.toUpperCase()}</button>`).join('')}</div><div class="row" style="justify-content:center">${ok?'<button class="go" id="ok">Go on</button>':'<button id="cl">Clear</button><button id="hi">Hint</button><button id="sk">Show the word</button>'}</div>`);
  const go=()=>{r.touched=true;save();step()};
  if(ok){$('#ok').onclick=()=>{r.res.push(r.h<2);r.put=[];r.h=0;go()};$('#ok').focus({preventScroll:true})}
  else{app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{r.put.push(+b.dataset.i);go()});app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{if(+b.dataset.p<r.put.length){r.put.splice(+b.dataset.p,1);go()}});
   $('#cl').onclick=()=>{r.put=[];go()};
   const hint=()=>{let k=0;while(k<r.put.length&&s[r.put[k]]==w[k])k++;r.put=r.put.slice(0,k);r.put.push([...s].findIndex((x,i)=>x==w[k]&&!r.put.includes(i)));r.h++};
   $('#hi').onclick=()=>{hint();go()};$('#sk').onclick=()=>{r.h=9;while(r.put.map(i=>s[i]).join('')!=w)hint();go()}}
  keyFn=e=>{if(ok)return;const k=e.key.toLowerCase();if(k=='backspace'){r.put.pop();go()}else if(/^[a-z]$/.test(k)&&r.put.length<w.length){const i=[...s].findIndex((x,i)=>x==k&&!r.put.includes(i));if(i>=0){r.put.push(i);go()}}}};
 step()},

quiz(){
 let r=S.run.quiz;const N=8;
 if(!r){const back=shuf(S.miss).slice(0,3);let p=rng(QUIZ.length).filter(i=>!S.seen.includes(i)&&!S.miss.includes(i));if(p.length<N-back.length){S.seen=[];p=rng(QUIZ.length).filter(i=>!back.includes(i))}
  r=S.run.quiz={q:shuf([...back,...shuf(p).slice(0,N-back.length)]).map(i=>[i,shuf([1,2,3,4])]),res:[],pick:0};save()}
 const step=()=>{if(r.res.length>=N&&!r.pick){const g=r.res.filter(Boolean).length;return finish('quiz',g>=6,`${g} of ${N} correct`,g<N?'The ones you missed will come back in a later round.':'You knew every one.')}
  const k=r.pick?r.res.length-1:r.res.length,[i,o]=r.q[k],q=QUIZ[i];
  shell('quiz',`${dots(r.res,N)}<h2 style="margin-top:22px;line-height:1.15">${q[0]}</h2><div class="opts">${o.map(x=>`<button data-o="${x}" ${r.pick?'disabled':''} class="${r.pick?(x==1?'yes':x==r.pick?'no':''):''}">${q[x]}</button>`).join('')}</div>${r.pick?`<div class="note" role="status"><b>${r.pick==1?'Correct.':'The answer is '+q[1]+'.'}</b> ${q[5]}</div><button class="go" id="ok">${r.res.length<N?'Next question':'See result'}</button>`:''}`);
  if(r.pick){$('#ok').onclick=()=>{r.pick=0;save();step()};$('#ok').focus({preventScroll:true})}
  else app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{r.pick=+b.dataset.o;const ok=r.pick==1;r.res.push(ok);r.touched=true;S.seen.push(i);S.miss=S.miss.filter(x=>x!=i);if(!ok)S.miss.push(i);save();step()})};
 step()}
};

const route=()=>{const h=location.hash.slice(1);if(G[h])play(h);else{tok++;keyFn=null;view='';home();scrollTo(0,0)}};
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(keyFn&&!e.ctrlKey&&!e.metaKey&&!e.altKey)keyFn(e)});
if(location.hostname=='localhost')window.__t={makeSudoku,makePic,solve,lineOK,QUIZ,WORDS,get S(){return S}};

/* start: load the save, then show the right set for the time of day */
try{const o=JSON.parse(localStorage.getItem(KEY));if(o){const f=fresh();S={...f,...o,lv:{...f.lv,...o.lv}}}}catch{}
let m0;try{m0=sessionStorage.getItem(KEY+'m')}catch{}
setM(M[m0]?m0:auto());route();
navigator.storage?.persist?.().catch(()=>{});
/* the files that make the app work offline */
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});navigator.serviceWorker.ready.then(()=>{offline=true;if(!view)installBox()})}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!view)installBox()});
addEventListener('appinstalled',()=>{ask=null;if(!view)installBox()});
/* back in the app after a while: a new time of day means a new set */
let away=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(!view&&away&&Date.now()-away>18e5){setM(auto());home()}});
