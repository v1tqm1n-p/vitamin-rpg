// RPGフェーズと対戦をつなぐ
(()=>{
const base=render;let frame=null;
const ready=fetch('/m').then(r=>r.json()).then(j=>{MONS=MONS||j.MONS;TR=j.TR;MM=MM||Object.fromEntries(j.MONS.map(m=>[m.id,m]))});
window.rpgArt=id=>art(MM[id]).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ');
function open(q){if(frame)return;frame=document.createElement('iframe');frame.src='/rpg'+q;frame.style.cssText='position:fixed;left:0;top:env(safe-area-inset-top);width:100%;height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom));border:0;z-index:8;background:#c9efff';document.body.appendChild(frame)}
window.closeRpg=()=>{if(frame){frame.remove();frame=null}};
window.rpgDone=team=>post({t:'box',team});
render=function(){
 if(!S){closeRpg();base();
  $('#app h1').innerHTML='ビタミンRPG <span style="font-size:52px;color:#e8433f">Ⅰ</span><br><small>-クロード地方-</small>';
  $('#go').textContent='🔑 ルームで対戦する';
  const b=document.createElement('button');b.className='big tap';b.style.cssText='margin-top:12px;background:#8fd46a';b.textContent='🌱 ひとりで冒険する';
  b.onclick=()=>ready.then(()=>open(''));$('#go').after(b);return}
 for(const p of S.ps)if(p)for(const c of [...(p.team||[]),...(p.box||[])])if(c.m)MM[c.id]=c.m;
 const me=S.ps[S.me];
 if(S.ph==='rpg'){sel=[];
  if(me&&!me.ready){open('?online');return}
  closeRpg();$('#app').innerHTML=`<div class="box wait">${me?'冒険おつかれさま！<br>あいてが終わるのを待っています…':'2人が冒険しています…'}</div>`;return}
 closeRpg();
 if(S.ph==='pick'&&me&&me.box)MONS=me.box.map(c=>c.m);
 base()};
render();
})();
