(function(g){
var K=['🏠','🌳','🌾','🏭','🏪','💧'],W=5,H=6,N=20,BASE={'🏠':1,'🌳':1,'🌾':1,'🏭':4,'🏪':2,'💧':0};
var RULES=[
{t:'خانه کنار پارک شاد است: ۲+ برای هر 🌳 کنارش',f:function(c,n){return c==='🏠'?2*n['🌳']:0}},
{t:'مزرعه کنار دریاچه: ۳+',f:function(c,n){return c==='🌾'&&n['💧']?3:0}},
{t:'کارخانه از خانه فراری است: ۳− برای هر 🏠 کنارش',f:function(c,n){return c==='🏭'?-3*n['🏠']:0}},
{t:'بازارِ بی‌رقیب (بدون بازارِ کنارش): ۳+',f:function(c,n){return c==='🏪'&&!n['🏪']?3:0}},
{t:'کارخانه کنار مزرعه: ۲+ برای هر 🌾',f:function(c,n){return c==='🏭'?2*n['🌾']:0}},
{t:'دریاچه‌ی تنها (بی‌همسایه): ۲−',f:function(c,n,k){return c==='💧'&&k===0?-2:0}},
{t:'خانه کنار بازار: ۲+',f:function(c,n){return c==='🏠'&&n['🏪']?2:0}},
{t:'پارکِ میان دو خانه (دو 🏠 یا بیشتر کنارش): ۴+',f:function(c,n){return c==='🌳'&&n['🏠']>1?4:0}}
];
function rng(a){return function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function seq(s){var r=rng(s*7919+13),w=[0,0,0,0,1,1,1,2,2,2,3,3,4,4,5,5],o=[];for(var i=0;i<=N;i++)o.push(K[w[(r()*w.length)|0]]);return o}
function nb(b,i){var x=i%W,y=(i/W)|0,n={},k=0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=x+d[0],e=y+d[1];if(a<0||e<0||a>=W||e>=H)return;var c=b[e*W+a];if(c){n[c]=(n[c]||0)+1;k++}});K.forEach(function(c){n[c]=n[c]||0});return[n,k]}
function score(b,s){var t=0;for(var i=0;i<W*H;i++){var c=b[i];if(!c)continue;var q=nb(b,i);t+=BASE[c];for(var r=0;r<=s&&r<RULES.length;r++)t+=RULES[r].f(c,q[0],q[1])}return t}
var cache={};
function greedy(s){if(cache[s]!=null)return cache[s];var b=new Array(W*H).fill(0),q=seq(s);for(var k=0;k<N;k++){var best=-1e9,bi=0;for(var i=0;i<b.length;i++){if(b[i])continue;b[i]=q[k];var v=score(b,s);b[i]=0;if(v>best){best=v;bi=i}}b[bi]=q[k]}return cache[s]=score(b,s)}
var rc={};
function rnd(s){if(rc[s]!=null)return rc[s];var r=rng(s*31+7),q=seq(s),t=0,T=40;for(var j=0;j<T;j++){var b=new Array(W*H).fill(0),e=[];for(var i=0;i<W*H;i++)e.push(i);for(var k=0;k<N;k++){var x=(r()*e.length)|0;b[e[x]]=q[k];e.splice(x,1)}t+=score(b,s)}return rc[s]=t/T}
function tiers(s){var g=greedy(s),r=Math.min(rnd(s),g),a=Math.round(r+.6*(g-r)),b=Math.max(a+1,Math.round(r+.85*(g-r)));return[a,b,Math.max(b+1,g)]}
function target(s){return tiers(s)[0]}
g.Logic={K:K,W:W,H:H,N:N,BASE:BASE,RULES:RULES,seq:seq,score:score,greedy:greedy,target:target,tiers:tiers,rnd:rnd};
if(typeof module!=='undefined')module.exports=g.Logic;
})(typeof window!=='undefined'?window:globalThis);
