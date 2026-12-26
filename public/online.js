// RPGフェーズと対戦をつなぐ
(()=>{
const base=render,basePlay=play;
const css=document.createElement('style');css.textContent=`
body.home{background:linear-gradient(#5cc8ff 0%,#c9efff 55%,#8fd46a 55.2%,#6cbf52) fixed}
.home h1{color:#fff;text-shadow:0 3px 0 #e8433f,0 6px 0 #2b1d3f55;transform:none}
.home h1 b{display:block;font:900 100px/1 Georgia,serif;color:#ffd23f;-webkit-text-stroke:4px #e8433f;paint-order:stroke fill}
#parade{display:flex;justify-content:center;gap:6px;min-height:80px;align-items:flex-end}
#parade img{width:58px;border-radius:50%;border:3px solid #fff;animation:hop .7s ease-in-out infinite alternate}#parade img:nth-child(even){animation-delay:-.7s}
@keyframes hop{to{transform:translateY(-16px)}}
#fx .ulton{animation:aura .25s infinite alternate!important}
@keyframes aura{from{filter:drop-shadow(0 0 8px #ffd23f) drop-shadow(0 0 20px #ff3d00);transform:scale(1.1)}to{filter:drop-shadow(0 0 24px #fff176) drop-shadow(0 0 48px #ff3d00);transform:scale(1.35)}}
#fx .ulttag{color:#ffd23f;font-size:22px}
#res{position:fixed;inset:0;z-index:7;overflow:hidden;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:16px;padding:24px;color:#fff;text-align:center}
#res.win{background:radial-gradient(circle,#fff3a0,#ffb300 45%,#ff5a3c)}
#res.lose{background:linear-gradient(#141a33,#3b4a70)}
#res.draw{background:linear-gradient(#5a6b8c,#9aa8c0)}
#res h2{font-size:64px;margin:0;text-shadow:0 5px 0 #0006;animation:pop .7s;position:relative}
#res.lose h2{animation:sink 1s}@keyframes sink{from{transform:translateY(-120px);opacity:0}70%{transform:translateY(14px) rotate(-4deg)}}
#res button{max-width:300px;position:relative}
#res i{position:absolute;top:-20px;animation:fall linear infinite;pointer-events:none}
@keyframes fall{to{transform:translateY(110vh) rotate(720deg)}}
#res.win:before{content:'';position:absolute;width:200vmax;height:200vmax;background:repeating-conic-gradient(#fff5 0 8deg,transparent 8deg 20deg);animation:spin 14s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}`;document.head.appendChild(css);
const parade=()=>{const p=document.getElementById('parade');if(p&&MM&&!p.children.length)for(const id of ['puni','gao','dora','ahir','zero']){const e=document.createElement('img');e.src='data:image/svg+xml,'+encodeURIComponent(window.rpgArt(id));p.append(e)}};
function result(){const old=document.getElementById('res');const me=S&&S.ps[S.me];
 if(!S||S.ph!=='over'||!me){if(old)old.remove();return}
 const k=S.win===2?'draw':S.win===S.me?'win':'lose';let d=old;
 if(!d){d=document.createElement('div');d.id='res';d.className=k;
  const bits=Array.from({length:k==='win'?60:k==='lose'?50:0},(_,n)=>{const c=['#ff4d4d','#3d7bff','#2fc55e','#fff','#ff8fc7'][n%5];return `<i style="left:${Math.random()*100}%;width:${k==='win'?10:2}px;height:${k==='win'?14:24}px;background:${k==='win'?c:'#9cc4ff88'};animation-duration:${k==='win'?2+Math.random()*2:.7+Math.random()*.6}s;animation-delay:-${Math.random()*3}s"></i>`}).join('');
  d.innerHTML=bits+`<h2>${{win:'🏆 かち！',lose:'まけ…',draw:'ひきわけ'}[k]}</h2><button class="big tap" id="r1">もういちど</button><button class="big tap" id="r2">タイトルへ</button>`;document.body.appendChild(d);
  d.querySelector('#r1').onclick=()=>{d.querySelector('#r1').disabled=true;d.querySelector('#r1').textContent='あいてを待っています…';post({t:'again'})};
  d.querySelector('#r2').onclick=()=>post({t:'leave'}).finally(()=>location.reload())}}
play=function(L,n){basePlay(L,n);const me=n.me<0?0:n.me;
 for(const [id,k] of [['fm',me],['fo',1-me]])if(L.ult&&L.ult[k]){const e=document.getElementById(id);e.classList.add('ulton');e.insertAdjacentHTML(id==='fm'?'afterend':'beforebegin','<div class="ulttag">🔥必殺！</div>')}};let frame=null;
const ready=fetch('/m').then(r=>r.json()).then(j=>{MONS=MONS||j.MONS;TR=j.TR;MM=MM||Object.fromEntries(j.MONS.map(m=>[m.id,m]))});
window.rpgArt=id=>art(MM[id]).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
function open(q){if(frame)return;frame=document.createElement('iframe');frame.src='/rpg'+q;frame.style.cssText='position:fixed;left:0;top:env(safe-area-inset-top);width:100%;height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom));border:0;z-index:8;background:#c9efff';document.body.appendChild(frame)}
ready.then(parade);
window.closeRpg=()=>{if(frame){frame.remove();frame=null}};
window.rpgDone=team=>post({t:'box',team});
render=function(){
 document.body.classList.toggle('home',!S);result();
 if(!S){closeRpg();base();
  $('#app h1').innerHTML='ビタミンRPG<b>Ⅰ</b><small>-クロード地方-</small>';
  const pd=document.createElement('div');pd.id='parade';$('#app h1').after(pd);ready.then(parade);
  $('#go').textContent='🔑 ルームで対戦する';
  const b=document.createElement('button');b.className='big tap';b.style.cssText='margin-top:12px;background:#8fd46a';b.textContent='🌱 ひとりで冒険する';
  b.onclick=()=>ready.then(()=>open(''));$('#go').after(b);return}
 for(const p of S.ps)if(p)for(const c of [...(p.team||[]),...(p.box||[])])if(c.m)MM[c.id]=c.m;
 const me=S.ps[S.me];
 if(S.ph==='rpg'){sel=[];
  if(me&&!me.ready){open('?online');return}
  closeRpg();$('#app').innerHTML=`<div class="box wait">${me?'冒険おつかれさま！<br>あいてが終わるのを待っています…':'2人が冒険しています…'}</div>`;return}
 closeRpg();
 const after=()=>{const u=$('#ult');if(u&&me&&me.ult&&!ult)u.textContent='🔥 必殺（当たるまで残る）'};
 if(S.ph==='pick'&&me&&me.box)MONS=me.box.map(c=>c.m);
 base();after()};
render();
})();
