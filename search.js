// 全站搜尋：首頁與所有單元頁共用。按下才載入 search-index.js（由 engine/build_search.py 產生）。
(()=>{
const css=`.gs-btn{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:8px;min-height:48px;padding:10px 18px;border:0;border-radius:99px;background:#116755;color:#fff;font:650 15px/1.2 "PingFang TC","Microsoft JhengHei",sans-serif;box-shadow:0 6px 20px #0b3b3045;cursor:pointer}
.gs-btn:hover{background:#094e42;color:#fff}.gs-btn svg{width:18px;height:18px}.gs-btn:focus-visible,.gs-box :focus-visible{outline:3px solid #db9222;outline-offset:2px}
.gs-box{width:min(780px,94vw);height:min(84vh,820px);margin:auto;padding:0;border:0;border-radius:16px;color:#1b3534;background:#fff;font:16px/1.6 "PingFang TC","Microsoft JhengHei",sans-serif;box-shadow:0 20px 60px #0b2b2466;overflow:hidden}
.gs-box::backdrop{background:#0f2a2599}.gs-in{display:flex;flex-direction:column;height:100%}
.gs-top{padding:16px 18px 12px;border-bottom:1px solid #d6e1da}.gs-row{display:flex;gap:10px}
.gs-row input{flex:1;min-width:0;height:46px;padding:0 14px;border:1px solid #b9cfc4;border-radius:10px;font:inherit;font-size:17px;color:inherit;background:#fff}
.gs-x{min-width:62px;height:46px;border:1px solid #cad9d0;border-radius:10px;background:#fff;font:inherit;font-size:14px;color:inherit;cursor:pointer}
.gs-f{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.gs-f select{height:38px;max-width:100%;padding:0 8px;border:1px solid #d6e1da;border-radius:9px;background:#fff;font:inherit;font-size:14px;color:inherit}
.gs-n{margin:10px 0 0;font-size:13.5px;color:#576d69}.gs-list{flex:1;overflow:auto;padding:4px 18px 22px;overscroll-behavior:contain}
.gs-list h3{margin:18px 0 6px;font-size:14px;color:#116755}.gs-a{display:block;padding:11px 13px;margin-bottom:7px;border:1px solid #d6e1da;border-radius:11px;color:inherit;text-decoration:none}
.gs-a:hover,.gs-a:focus{border-color:#116755;background:#f1f8f4}.gs-a b{display:block;font-size:16px;line-height:1.5}.gs-m{font-size:13px;color:#576d69}.gs-s{margin:4px 0 0;font-size:14px;color:#35514e}
.gs-a mark{background:#ffe9a8;color:inherit;border-radius:3px;padding:0 1px}.gs-w{display:inline-block;margin-top:5px;padding:1px 8px;border-radius:6px;background:#eef3f0;font-size:12.5px;color:#48625c}
.gs-more{width:100%;min-height:44px;border:1px solid #b9cfc4;border-radius:10px;background:#fff;color:#116755;font:inherit;cursor:pointer}
@media(max-width:640px){.gs-btn{right:12px;bottom:14px;padding:10px 15px}.gs-box{width:100vw;max-width:100vw;height:100dvh;max-height:100dvh;border-radius:0}.gs-top{padding:12px}.gs-list{padding:4px 12px 20px}.gs-f select{flex:1 1 30%}}
@media print{.gs-btn,.gs-box{display:none!important}}`;
const base=new URL('.',document.currentScript?document.currentScript.src:location.href),here=decodeURIComponent(location.pathname.split('/').pop()||'').replace(/\.html$/,'');
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// 逐字正規化並保留原位置，才能在原文上標出命中處：全形／上下標轉半形，臺＝台、醣＝糖、希臘字母併入英文名
const VAR={'臺':'台','醣':'糖','峯':'峰','裏':'裡','着':'著','′':"'",'’':"'"};
function norm(s){let out='',pos=[];s=String(s??'');for(let i=0;i<s.length;i++){let c=s[i].normalize('NFKC').toLowerCase();if(/[\s\u200b]/.test(c))c=' ';for(let ch of c){out+=VAR[ch]||ch;pos.push(i)}}return {out,pos}}
let D=null,loading=null,limit=60,timer=0;
function load(){return D?Promise.resolve():loading??=new Promise((ok,no)=>{let s=document.createElement('script');s.src=new URL('search-index.js',base);s.onload=()=>{D=window.BIO_INDEX;for(let r of D.q)r.f=[r.t,r.s,r.a,r.e,r.m].map(x=>norm(x).out);ok()};s.onerror=()=>{loading=null;s.remove();no()};document.head.append(s)})}
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
const btn=document.createElement('button');btn.type='button';btn.className='gs-btn';btn.title='搜尋全部單元（快捷鍵 /）';btn.innerHTML=icon+'搜尋全站';
const box=document.createElement('dialog');box.className='gs-box';box.setAttribute('aria-label','搜尋全部單元');
box.innerHTML='<div class="gs-in"><div class="gs-top"><div class="gs-row"><input type="search" id="gs-q" placeholder="輸入關鍵字，可用空格分開多個詞" aria-label="關鍵字" autocomplete="off" enterkeyhint="search"><button type="button" class="gs-x" id="gs-x">關閉</button></div><div class="gs-f"><select id="gs-w" aria-label="搜尋範圍"><option value="all">題目、答案與詳解</option><option value="q">只搜題目</option></select><select id="gs-k" aria-label="來源"><option value="">教甄＋生奧</option><option>教甄</option><option>生奧</option></select><select id="gs-t" aria-label="題型"><option value="">全部題型</option><option value="mc">選擇題</option><option value="open">非選題</option></select></div><p class="gs-n" id="gs-n" role="status"></p></div><div class="gs-list" id="gs-l"></div></div>';
document.body.append(btn,box);
const $=x=>box.querySelector('#gs-'+x),list=$('l'),note=$('n');
function hi(raw,ws){let {out,pos}=norm(raw),on=new Set();for(let w of ws)for(let i=out.indexOf(w);i>=0;i=out.indexOf(w,i+w.length))for(let j=i;j<i+w.length;j++)on.add(pos[j]);let h='',m=false;for(let i=0;i<raw.length;i++){if(on.has(i)!==m){m=!m;h+=m?'<mark>':'</mark>'}h+=esc(raw[i])}return h+(m?'</mark>':'')}
function snip(raw,ws){let {out,pos}=norm(raw),at=Math.min(...ws.map(w=>out.indexOf(w)).filter(i=>i>=0));if(!isFinite(at))at=0;let a=Math.max(0,(pos[at]||0)-24),t=raw.slice(a,a+110).replace(/\n/g,' ');return (a?'…':'')+hi(t,ws)+(a+110<raw.length?'…':'')}
function run(){
  let raw=$('q').value.trim(),ws=[...new Set(norm(raw).out.split(' ').filter(Boolean))],all=$('w').value==='all',k=$('k').value,t=$('t').value;
  if(!ws.length){note.textContent=D?'可搜尋 '+D.u.length+' 個單元、'+D.q.length+' 題。例如：逆流倍增、115 師大附中 作圖':'';list.innerHTML='';return}
  if(!D)return;
  let hit=[];
  for(let r of D.q){if(k&&r.k!==k||t&&(r.o?'mc':'open')!==t)continue;let sc=0,where=9,ok=ws.every(w=>{let i=r.f.findIndex((x,j)=>(all||j===0||j===1||j===4)&&x.includes(w));if(i<0)return false;sc+=[50,20,8,3,16][i];return true});if(!ok)continue;
    let inQ=ws.every(w=>r.f[0].includes(w)||r.f[1].includes(w)||r.f[4].includes(w));hit.push({r,sc:sc+(inQ?30:0),inQ})}
  hit.sort((a,b)=>b.sc-a.sc);let best={};for(let h of hit)best[h.r.u]=Math.max(best[h.r.u]||0,h.sc);
  let units=[...new Set(hit.map(h=>h.r.u))];
  note.textContent=hit.length?'找到 '+hit.length+' 題，分布在 '+units.length+' 個單元':'找不到「'+raw+'」。可減少關鍵字、換個說法，或把範圍改成「題目、答案與詳解」。';
  let show=hit.slice(0,limit),order=[...new Set(show.map(h=>h.r.u))];
  list.innerHTML=order.map(u=>{let a=show.filter(h=>h.r.u===u),[slug,name]=D.u[u];return '<h3>'+esc(name)+'（'+hit.filter(h=>h.r.u===u).length+' 題）'+(slug===here?' · 目前這一頁':'')+'</h3>'+a.map(({r,inQ})=>'<a class="gs-a" href="'+esc(new URL(slug+'.html',base).href)+'#q='+encodeURIComponent(r.i)+'"><b>'+hi(r.t,ws)+'</b><span class="gs-m">'+esc(r.k)+' · '+hi(r.m,ws)+'</span><p class="gs-s">'+snip(r.s,ws)+'</p>'+(inQ?'':'<span class="gs-w">關鍵字出現在答案或詳解</span>')+'</a>').join('')}).join('')+(hit.length>limit?'<button type="button" class="gs-more">再顯示 60 題（還有 '+(hit.length-limit)+' 題）</button>':'')
}
function open(){if(!box.open)box.showModal();$('q').focus();$('q').select();if(!D){note.textContent='正在載入題目索引…';load().then(run,()=>{note.textContent='索引載入失敗，請確認網路後關閉再試一次。'})}else run()}
btn.onclick=open;$('x').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
$('q').oninput=()=>{clearTimeout(timer);timer=setTimeout(()=>{limit=60;run();list.scrollTop=0},120)};
for(let x of ['w','k','t'])$(x).onchange=()=>{limit=60;run()};
list.onclick=e=>{if(e.target.closest('.gs-more')){let y=list.scrollTop;limit+=60;run();list.scrollTop=y}else if(e.target.closest('.gs-a')&&!(e.metaKey||e.ctrlKey||e.shiftKey))box.close()};
addEventListener('keydown',e=>{if(box.open)return;let typing=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');if(e.key==='/'&&!typing&&!e.metaKey&&!e.ctrlKey||(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
})();
