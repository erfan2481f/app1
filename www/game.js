(function(){
var L=window.Logic,A=document.getElementById('app'),ac,mg,nt=0,sp=0,SC=[0,3,7,10,12,10,7,3],
S={stars:[0,0,0,0,0,0,0,0],snd:1,vib:1},G={b:[],i:0,sel:-1,s:0,sq:[]};
try{var v=JSON.parse(localStorage.getItem('pxabad'));if(v&&typeof v==='object')Object.assign(S,v);
if(!Array.isArray(S.stars))S.stars=[];S.stars=L.RULES.map(function(_,k){var x=S.stars[k]|0;return x>=0&&x<=3?x:0})}catch(e){}
function save(){try{localStorage.setItem('pxabad',JSON.stringify(S))}catch(e){}}
function fa(n){return String(n).replace(/\d/g,function(d){return'۰۱۲۳۴۵۶۷۸۹'[d]}).replace('-','−')}
function vib(m){if(S.vib)try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}}
function tone(f,d,t,vl,at){if(!ac||!S.snd)return;try{var o=ac.createOscillator(),g=ac.createGain(),w=at||ac.currentTime;o.type=t||'square';o.frequency.value=f;g.gain.setValueAtTime(vl||.07,w);g.gain.exponentialRampToValueAtTime(.0001,w+d);o.connect(g);g.connect(mg);o.start(w);o.stop(w+d)}catch(e){}}
function music(){if(!ac)return;if(!S.snd||document.hidden||ac.state!=='running'){nt=Math.max(nt,ac.currentTime+.1);return}
while(nt<ac.currentTime+.25){var f=110*Math.pow(2,SC[sp%8]/12)*(sp%32<16?1:1.2);tone(f*2,.18,'triangle',.05,nt);if(sp%2===0)tone(f/2,.25,'square',.025,nt);sp++;nt+=.2}}
function audio(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.connect(ac.destination);nt=ac.currentTime+.1;setInterval(music,50)}ac.resume()}catch(e){}}
function md(h){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="md">'+h+'</div>';A.appendChild(o);return o}
function cl(){var o=A.querySelector('.ov');if(o)o.remove()}
function intro(){A.innerHTML='<div class="hm"><div class="lg">🏙️</div><h1>پیکسل‌آباد</h1><p>شهرت را بساز. هر مرحله یک قانون تازه!</p><button class="bt" id="go">شروع</button></div>';
A.querySelector('#go').onclick=function(){audio();tone(660,.1);menu()}}
function menu(){var h='<div class="mn"><h2>مرحله‌ها</h2><div class="sg">';
S.stars.forEach(function(s,k){var lk=k>0&&S.stars[k-1]<1;h+='<button class="st'+(lk?' lk':'')+'" data-k="'+k+'">'+(lk?'🔒':fa(k+1))+'<small>'+(lk?'&nbsp;':'★'.repeat(s)+'☆'.repeat(3-s))+'</small></button>'});
A.innerHTML=h+'</div><button class="bt s2" id="se">⚙️ تنظیمات</button></div>';
A.querySelector('.sg').onclick=function(e){var b=e.target.closest('.st');if(b&&!b.classList.contains('lk')){tone(520,.08);play(+b.dataset.k)}};
A.querySelector('#se').onclick=settings}
function settings(){var o=md('<h3>تنظیمات</h3><button class="bt s2" id="a1"></button><button class="bt s2" id="a2"></button><button class="bt s2" id="a3">پاک‌کردن پیشرفت</button><button class="bt" id="ok">بستن</button>'),a1=o.querySelector('#a1'),a2=o.querySelector('#a2'),a3=o.querySelector('#a3'),arm=0;
function sync(){a1.textContent='صدا و موسیقی: '+(S.snd?'روشن':'خاموش');a2.textContent='لرزش: '+(S.vib?'روشن':'خاموش')}sync();
a1.onclick=function(){S.snd=S.snd?0:1;save();sync()};a2.onclick=function(){S.vib=S.vib?0:1;save();sync()};
a3.onclick=function(){if(!arm){arm=1;a3.textContent='مطمئنی؟ دوباره بزن'}else{S.stars=S.stars.map(function(){return 0});save();menu()}};
o.querySelector('#ok').onclick=cl}
function rules(isNew){var h='<h3>'+(isNew?'قانون تازه!':'قوانین شهر')+'</h3>'+(isNew&&G.s===0?'<p>یک خانه‌ی خالی را لمس کن تا امتیازش را ببینی، دوباره لمسش کن تا ساخته شود.</p>':'')+'<ul class="rl">';
for(var r=0;r<=G.s;r++)h+='<li'+(r===G.s&&isNew?' class="nw"':'')+'>'+L.RULES[r].t+'</li>';
md(h+'</ul><small>امتیاز پایه: '+L.K.map(function(c){return c+fa(L.BASE[c])}).join(' ')+'</small><button class="bt" id="ok">باشه</button>').querySelector('#ok').onclick=cl}
function play(s){G={b:new Array(L.W*L.H).fill(0),i:0,sel:-1,s:s,sq:L.seq(s)};
A.innerHTML='<div class="gm"><div class="hd"><button class="ib" id="bk">✕</button><b>مرحله '+fa(s+1)+'</b><button class="ib" id="rl">📜</button></div><div class="sc">امتیاز <b id="sv"></b> از '+fa(L.target(s))+' · <span id="lf"></span> ساختمان مانده</div><div class="gr" id="gr"></div><div class="nx"><div class="cu" id="cu"></div><div id="n2"></div></div></div>';
A.querySelector('#bk').onclick=menu;A.querySelector('#rl').onclick=function(){rules(false)};A.querySelector('#gr').onclick=tap;draw();rules(true)}
function draw(){var g=A.querySelector('#gr'),cur=G.i<L.N?G.sq[G.i]:'',h='',d=0;
if(G.sel>=0){var t=G.b.slice();t[G.sel]=cur;d=L.score(t,G.s)-L.score(G.b,G.s)}
for(var i=0;i<G.b.length;i++)h+='<div class="c'+(G.b[i]?' f':'')+(i===G.sel?' s':'')+'" data-i="'+i+'">'+(G.b[i]||'')+(i===G.sel?'<u class="'+(d<0?'ng':'')+'">'+(d>0?'+':'')+fa(d)+'</u>':'')+'</div>';
g.innerHTML=h;g.style.setProperty('--s',g.clientWidth/L.W+'px');
A.querySelector('#sv').textContent=fa(L.score(G.b,G.s));A.querySelector('#lf').textContent=fa(L.N-G.i);
A.querySelector('#cu').textContent=cur||'';A.querySelector('#n2').textContent=G.i+1<L.N?'بعدی: '+G.sq[G.i+1]:G.i<L.N?'آخرین ساختمان':''}
function pop(i,d){var c=A.querySelector('[data-i="'+i+'"]');if(!c)return;var u=document.createElement('u');u.className='pp'+(d<0?' ng':'');u.textContent=(d>0?'+':'')+fa(d);c.appendChild(u)}
function tap(e){var c=e.target.closest('.c');if(!c||G.i>=L.N)return;var i=+c.dataset.i;if(G.b[i])return;
if(G.sel!==i){G.sel=i;tone(380,.05,'square',.04);draw();return}
var b0=L.score(G.b,G.s);G.b[i]=G.sq[G.i];G.i++;G.sel=-1;var d=L.score(G.b,G.s)-b0;
tone(300+Math.max(-4,Math.min(12,d))*45,.14);vib(d<0?40:15);
draw();pop(i,d);if(G.i>=L.N)setTimeout(fin,600)}
function fin(){var t=L.score(G.b,G.s),ti=L.tiers(G.s),T=ti[0],n=t>=ti[2]?3:t>=ti[1]?2:t>=T?1:0,last=G.s===L.RULES.length-1;
if(n>S.stars[G.s]){S.stars[G.s]=n;save()}
if(n)[523,659,784,1047].forEach(function(f,k){tone(f,.2,'square',.07,ac?ac.currentTime+k*.12:0)});else tone(110,.5,'sawtooth',.08);
vib(n?[30,40,30]:80);
var o=md('<h3>'+(!n?'کم آوردی':last?'شهر کامل شد! 🎉':'آفرین!')+'</h3><div class="stars">'+'★'.repeat(n)+'☆'.repeat(3-n)+'</div><p>امتیاز '+fa(t)+' از هدف '+fa(T)+'</p><button class="bt" id="r1">دوباره</button>'+(n&&!last?'<button class="bt s2" id="r2">مرحله‌ی بعد</button>':'')+'<button class="bt s2" id="r3">منو</button>');
o.querySelector('#r1').onclick=function(){play(G.s)};var r2=o.querySelector('#r2');if(r2)r2.onclick=function(){play(G.s+1)};o.querySelector('#r3').onclick=menu}
document.addEventListener('visibilitychange',function(){try{if(document.hidden){save();if(ac)ac.suspend()}else if(ac&&S.snd)ac.resume()}catch(e){}});
window.addEventListener('pagehide',save);
intro();
})();
