{
const lvD=d=>d<.8?'少なめ':d<1.2?'ふつう':'多め',lvS=s=>s<.8?'小さめ':s<1.2?'ふつう':s<1.6?'大きめ':'特大',lvT=t=>t<.35?'弱':t<.7?'中':'強';
const app=document.getElementById('app');
/* お知らせ。保存に失敗したことを伝える */
let noticeTm=0;
function notice(t){
 let e=document.getElementById('notice');
 if(!e){e=document.createElement('div');e.id='notice';e.className='notice';e.setAttribute('role','status');document.body.append(e)}
 e.textContent=t;e.hidden=false;clearTimeout(noticeTm);noticeTm=setTimeout(()=>{e.hidden=true},7000);
}
let warned=false;
// お気に入りなど、自分で押して残すもの。失敗したら毎回知らせる
function keep(){const ok=save();if(!ok){warned=true;notice('この端末に保存できませんでした。画面を閉じると消えてしまいます。')}return ok}
// 明るさなど、自動で覚える設定。失敗は一度だけ知らせる
function remember(){if(!save()&&!warned){warned=true;notice('この端末では設定を保存できません。プライベートモードや空き容量を確かめてください。')}}
// 別のタブで変えた内容を取り込み、古い内容で上書きしないようにする
addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){const il={...S.il};load();Object.assign(S.il,il)}});
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sp=id=>spots.find(s=>s.id===id);
const photo=p=>{const c=p.palette,pts=[[22,30,34],[68,22,26],[45,58,40],[82,64,30],[12,72,24],[58,84,22],[34,14,18]];return `background:${pts.map(([x,y,r],i)=>`radial-gradient(circle at ${x}% ${y}%,${c[i%c.length]}cc 0,${c[i%c.length]}55 ${r*.35}%,transparent ${r}%)`).join(',')},radial-gradient(circle at 50% 120%,${c[0]}44,transparent 60%),${p.backgroundColor}`};
const sw=c=>`<div class="sw">${c.map(x=>`<i style="background:${x}"></i>`).join('')}</div>`;
const holly=c=>`<svg class="holly ${c||''}" aria-hidden="true"><use href="#holly"/></svg>`;
const jp=d=>{const [y,m,n]=d.split('-').map(Number);return `${y}年${m}月${n}日`};
const ended=s=>!!s.endDate&&new Date()>new Date(s.endDate+'T23:59:59+09:00');
// いちばん古い確認日を「時点」として示す
const NOTE='<p class="sample">※ 開催情報は'+jp(spots.map(s=>s.checkedAt).filter(Boolean).sort()[0])+'時点の公開情報です。変更される場合があるので、お出かけ前に公式サイトでご確認ください。光の演出は各スポットをイメージしたオリジナルで、実際の照明の再現ではありません。</p>';

function home(){
 const lights=Array.from({length:22},(_,i)=>{const t=i/21,y=60+t*150,w=18+t*70,x=160+Math.sin(i*1.9)*w;return `<circle class="tw" style="animation-delay:${(i*.37)%3}s" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" fill="${['#FFE4AD','#C6A568','#D9505E','#FFE4AD'][i%4]}"/>`}).join('');
 const snow=Array.from({length:26},(_,i)=>`<circle cx="${(i*47)%320}" cy="${(i*71)%230}" r="${1+(i%3)*.6}" fill="#F4EBD7" opacity=".55"/>`).join('');
 return `
 <header class="hero frame">${holly('l')}${holly('r')}
  <h1>Illumination<br>Collection</h1>
  <p class="ja">イルミネーションコレクション</p>
  <p class="copy">街のきらめきを、あなたの部屋へ。</p>
  <svg class="scene" viewBox="0 0 320 240" role="img" aria-label="金色の灯りをまとったモミの木と雪の夜">
   <defs><radialGradient id="hg"><stop offset="0" stop-color="#FFE4AD" stop-opacity=".55"/><stop offset="1" stop-color="#FFE4AD" stop-opacity="0"/></radialGradient></defs>
   ${snow}
   <ellipse cx="160" cy="130" rx="130" ry="110" fill="url(#hg)"/>
   <path d="M160 30 108 105h20l-36 50h26l-40 58h164l-40-58h26l-36-50h20Z" fill="#1d4a33" stroke="#2f6b4c"/>
   <rect x="150" y="213" width="20" height="18" fill="#5a3a26"/>
   <path d="M0 236h320" stroke="#C6A568" stroke-width="1"/>
   ${lights}
   <path d="m160 14 4.8 10.2 11.2 1.2-8.4 7.4 2.4 11-10-5.8-10 5.8 2.4-11-8.4-7.4 11.2-1.2Z" fill="#FFE4AD" class="tw"/>
   <g fill="#742E36"><rect x="40" y="200" width="34" height="30" rx="2"/><rect x="246" y="196" width="40" height="34" rx="2" fill="#18382D" stroke="#C6A568"/></g>
   <path d="M57 200v30M40 214h34M266 196v34M246 212h40" stroke="#C6A568" stroke-width="3"/>
  </svg>
 </header>
 <div class="entries">
  ${[['map','pin','光を探す','Find the Lights','イルミネーションマップ'],['illumi','candle','おうちに灯す','Light at Home','前回の光：'+((S.il.spot&&sp(S.il.spot)||{}).name||presets[S.il.preset].name)],['collection','holly','光を集める','My Collection','マイコレクション']].map(([h,ic,t,en,s])=>`
  <a class="entry frame" href="#${h}"><span class="ic"><svg><use href="#${ic}"/></svg></span><span><span class="en">${en}</span><b>${t}</b><small>${s}</small></span><svg><use href="#arrow"/></svg></a>`).join('')}
 </div>
 <section class="sec">
  <h3><svg><use href="#bell"/></svg>今季のおすすめ<span class="en">Seasonal Picks</span></h3>
  <div class="rail">${spots.map(s=>{const p=presets[s.presetId];return `<a class="frame" href="#spot-${s.id}"><div class="photo" style="${photo(p)}"></div><b>${s.name}</b><small>${s.pref}・${p.name}</small>${sw(p.palette)}</a>`}).join('')}</div>
  ${NOTE}
 </section>`;
}

function map(){
 const prefs=['すべて',...new Set(spots.map(s=>s.region)),...new Set(spots.map(s=>s.pref))];
 return `
 <div class="top"><a class="iconbtn" href="#home" aria-label="ホームへ戻る"><svg><use href="#back"/></svg></a><h2><span class="en">Find the Lights</span>光を探す</h2></div>
 <label class="search"><svg><use href="#star"/></svg><input id="q" type="search" placeholder="スポット名・地名で探す" value="${esc(S.q)}" aria-label="スポット名で探す"></label>
 <div class="chips" id="prefs">${prefs.map(p=>`<button data-p="${p}" aria-pressed="${S.pref===p}">${p}</button>`).join('')}</div>
 <div class="mapbox frame${mapFailed?' illus':''}" id="mapbox">
  <div class="illus-l">
  <svg class="land" viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="rgba(24,56,45,.15)" stroke-width=".3">${[10,20,30,40,50,60,70].map(y=>`<path d="M0 ${y}h100"/>`).join('')}${[15,30,45,60,75,90].map(x=>`<path d="M${x} 0v80"/>`).join('')}</g><path d="M8 72c6-6 14-4 20-9s14-3 22-8 12-10 18-14 10-9 14-15 6-12 10-18" fill="none" stroke="rgba(116,46,54,.35)" stroke-width=".6" stroke-dasharray="1.5 1.5"/></svg>
  <svg class="rose" viewBox="0 0 24 24" aria-hidden="true"><use href="#star"/></svg>
  <div id="pins"></div>
  <span class="tag">地図画像を読み込めない環境のため、イラスト地図で表示しています</span>
  </div>
  <div id="lmap" aria-label="イルミネーションスポットの地図"></div>
 </div>
 <div class="list" id="list"></div>`;
}
function filtered(){const q=S.q.toLowerCase();return spots.filter(s=>(S.pref==='すべて'||s.pref===S.pref||s.region===S.pref)&&(!q||[s.name,s.event,s.pref,s.area,s.address].join(' ').toLowerCase().includes(q)))}
/* ===== 地図（Leaflet + OpenStreetMap）。地図画像が読めない環境ではイラスト地図に切り替える ===== */
let LM=null,LMlayer=null,mapFailed=false;
function mapOff(){if(LM){LM.remove();LM=null;LMlayer=null}}
function useIllus(){mapFailed=true;mapOff();const b=document.getElementById('mapbox');if(b){b.classList.add('illus');drawPins(filtered())}}
// Leaflet は地図を初めて開いたときに読み込む。integrity で、中身が改ざんされていないことを確かめる
const LEAFLET='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/';
let leaflet=null;
function loadLeaflet(){
 const add=(tag,attrs)=>new Promise((ok,ng)=>{
  const e=Object.assign(document.createElement(tag),attrs,{crossOrigin:'anonymous',onload:ok,onerror:ng});
  document.head.prepend(e); // このアプリの見た目の指定が優先されるよう、先頭に入れる
  setTimeout(ng,8000);
 });
 return leaflet||(leaflet=Promise.all([
  add('link',{rel:'stylesheet',href:LEAFLET+'leaflet.css',integrity:'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='}),
  add('script',{src:LEAFLET+'leaflet.js',integrity:'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='})
 ]));
}
async function initMap(){
 mapOff();
 if(mapFailed){useIllus();return}
 const box=document.getElementById('lmap');
 try{await loadLeaflet()}catch(e){if(box.isConnected)useIllus();else mapFailed=true;return}
 if(!box.isConnected)return; // 読み込み中に別の画面へ移った
 const m=L.map('lmap',{scrollWheelZoom:false,zoomSnap:.5}).setView([35.7,139.7],6);LM=m;
 let loaded=0,errs=0;
 const fail=()=>{if(LM===m&&!loaded)useIllus()};
 L.tileLayer(mapTiles.url,{maxZoom:mapTiles.maxZoom,attribution:mapTiles.attribution})
  .on('tileload',()=>{loaded++;document.getElementById('mapbox')?.classList.add('real')})
  .on('tileerror',()=>{if(++errs>=2)fail()}).addTo(m);
 setTimeout(fail,5000);
 LMlayer=L.layerGroup().addTo(m);
 drawPins(filtered());
}
const pinIcon=()=>L.divIcon({className:'lpin',html:'<svg><use href="#pin"/></svg>',iconSize:[34,34],iconAnchor:[17,34],popupAnchor:[0,-30]});
function drawPins(f){
 if(LM){
  LMlayer.clearLayers();
  f.forEach(s=>L.marker([s.lat,s.lng],{icon:pinIcon(),title:s.name,alt:s.name,keyboard:true}).bindPopup(`<b>${s.name}</b><br><small>${s.pref} ${s.area}</small><br><a href="#spot-${s.id}">詳しく見る</a>`).addTo(LMlayer));
  if(f.length===1)LM.setView([f[0].lat,f[0].lng],13);else if(f.length)LM.fitBounds(f.map(s=>[s.lat,s.lng]),{padding:[36,36],maxZoom:12});
  return;
 }
 const pins=document.getElementById('pins');if(pins)pins.innerHTML=f.map(s=>`<a class="pinb" href="#spot-${s.id}" style="left:${s.mx}%;top:${s.my*1.25}%" aria-label="${s.name}"><svg><use href="#pin"/></svg></a>`).join('');
}
function drawList(){
 const f=filtered();
 drawPins(f);
 document.getElementById('list').innerHTML=f.length?f.map(s=>{const p=presets[s.presetId];return `<a class="card frame" href="#spot-${s.id}"><div class="photo" style="${photo(p)}"></div><span><b>${s.name}</b><small>${s.pref} ${s.area}</small>${sw(p.palette)}</span><button class="fav" data-fav="${s.id}" aria-pressed="${S.fav.has(s.id)}" aria-label="お気に入り"><svg><use href="#heart"/></svg></button></a>`}).join(''):'<p class="empty">見つかりませんでした。別の言葉で探してみてください。</p>';
}

function detail(id){
 const s=sp(id);if(!s)return home();
 const p=presets[s.presetId];
 return `
 <div class="dhero"><a class="iconbtn" href="#map" aria-label="一覧へ戻る"><svg><use href="#back"/></svg></a><div class="photo" style="${photo(p)}"></div></div>
 <article class="dbody frame">${holly()}
  <h2>${s.name}</h2>
  <p class="loc">${s.pref} ${s.area}</p>${s.event?`<p class="ev en">${s.event}</p>`:''}
  <div class="acts">
   <button data-fav="${s.id}" aria-pressed="${S.fav.has(s.id)}"><svg><use href="#heart"/></svg>お気に入り</button>
   <button class="vis" data-vis="${s.id}" aria-pressed="${S.visited.has(s.id)}"><svg><use href="#check"/></svg>行った</button>
  </div>
  <a class="go" href="#illumi-${s.id}"><svg><use href="#candle"/></svg>この光をおうちで楽しむ</a>
  <dl class="info">${[['所在地',s.address,`${s.pref} ${s.area}（番地は未登録）`],['開催期間',s.startDate&&s.endDate?`${jp(s.startDate)}〜${jp(s.endDate)}${ended(s)?'（終了しました）':''}`:null,'確認中'],['点灯時間',s.lightingHours,'確認中'],['入場料金',s.admissionFee,'確認中'],['公式サイト',s.officialUrl?`<a href="${s.officialUrl}" rel="noopener">公式サイトを開く</a>`:null,'登録準備中'],['情報確認日',s.checkedAt&&jp(s.checkedAt),'未確認']].map(([k,v,f])=>`<dt>${k}</dt><dd${v?'':' class="tbd"'}>${v||f}</dd>`).join('')}</dl>
  <h4><svg><use href="#star"/></svg>光の特徴</h4><p>${s.description}</p>
  <h4><svg><use href="#star"/></svg>光のカラーパレット</h4>
  <div class="pal">${p.palette.map(c=>`<div><i style="background:${c};--g:${c}88"></i>${c}</div>`).join('')}</div>
  <h4><svg><use href="#candle"/></svg>光のレシピ「${p.name}」</h4>
  <div class="recipe">${[['エフェクト',effects.find(e=>e[0]===p.effectType)[1]],['明るさ',p.brightness],['速さ',p.speed],['密度',lvD(p.density)],['大きさ',lvS(p.particleSize)],['またたき',lvT(p.twinkleIntensity)]].map(([k,v])=>`<span>${k}：${v}</span>`).join('')}</div>
  ${NOTE}
 </article>`;
}

/* スポットIDかプリセットIDを受け取り、そのレシピをおうちイルミに適用する */
function applyRecipe(pid,spotId){
 const p=presets[pid];
 Object.assign(S.il,{preset:pid,spot:spotId||(spots.find(x=>x.presetId===pid)||{}).id||null,effect:p.effectType,colors:p.palette,theme:null,br:p.brightness,sp:p.speed,hide:S.il.keep?S.il.hide:false});
 S.il.keep=false;
}
function applyArg(arg){
 const s0=arg&&sp(arg);
 if(s0)applyRecipe(s0.presetId,s0.id);else if(arg&&presets[arg])applyRecipe(arg);
 else if(arg&&arg.startsWith('light-')){const l=S.favLights.find(x=>x.id===arg.slice(6));if(l){applyRecipe(l.presetId,l.spotId);Object.assign(S.il,{effect:l.effectType,colors:l.palette,theme:l.theme,br:l.brightness,sp:l.speed})}}
}
/* おうちイルミ画面。操作のたびに作り直さず、syncIl() で表示だけ更新する */
function illumi(arg){
 applyArg(arg);
 const I=S.il;
 return `
 <div class="il ${I.hide?'hide':''}" id="il">
  <canvas id="ilc" aria-label="光のアニメーション"></canvas>
  <div class="lvl" id="lvl" aria-hidden="true"><i></i></div>
  <div class="slp"><p>おやすみタイマーで消灯しました</p><button id="relit">もう一度灯す</button></div>
  <div class="ui head"><a class="iconbtn" id="ilback" href="#home" aria-label="閉じる"><svg><use href="#back"/></svg></a><div><span class="en" id="ilen"></span><b id="ilname"></b><small class="thm" id="ilthm"></small></div></div>
  <div class="ui sheet frame" id="sheet">
   <div class="lrow"><p class="lbl">スポットの光</p><span><button class="nav" data-step="-1" aria-label="前のスポットの光"><svg><use href="#back"/></svg></button><button class="nav" data-step="1" aria-label="次のスポットの光"><svg><use href="#arrow"/></svg></button></span></div>
   <div class="row" id="ps">${spots.map(s=>{const v=presets[s.presetId];return `<button data-go="${s.id}"><i style="background:linear-gradient(90deg,${v.palette.join(',')})"></i>${s.name}</button>`}).join('')}</div>
   <button class="reset" id="rst" data-reset="1" hidden></button>
   <p class="lbl">エフェクト</p>
   <div class="row">${effects.map(([k,n])=>`<button data-ef="${k}">${n}</button>`).join('')}</div>
   <p class="lbl">カラーテーマ</p>
   <div class="row">${Object.entries(themes).map(([k,[n,cs]])=>`<button data-th="${k}"><i style="background:linear-gradient(90deg,${cs.join(',')})"></i>${n}</button>`).join('')}</div>
   <label class="sl">明るさ<input id="br" type="range" min="20" max="100"></label>
   <label class="sl">速さ<input id="spd" type="range" min="10" max="100"></label>
   <p class="lbl">省電力・おやすみタイマー</p>
   <div class="row"><button id="eco" data-eco="1">省電力モード</button>${[[0,'タイマーなし'],[15,'15分'],[30,'30分'],[60,'60分']].map(([m,n])=>`<button data-tm="${m}">${n}</button>`).join('')}</div>
   <p class="st" id="wkst"></p>
   <div class="sbtns"><button id="favl"></button><button class="pri" id="fs"><svg><use href="#star"/></svg><span>全画面で灯す</span></button></div>
   <p class="tip" id="tip"></p>
  </div>
 </div>`;
}
function syncIl(){
 const q=id=>document.getElementById(id),il=q('il');if(!il)return;
 const I=S.il,p=presets[I.preset],spot=I.spot&&sp(I.spot);
 il.style.setProperty('--ilbg',p.backgroundColor);il.classList.toggle('hide',I.hide);
 q('ilback').href=spot?'#spot-'+spot.id:'#home';q('ilback').setAttribute('aria-label',spot?'スポットの詳細へ戻る':'閉じる');
 q('ilen').textContent=p.en;q('ilname').textContent=spot?spot.name:p.name;q('ilthm').textContent=I.theme?'カラーテーマ：'+themes[I.theme][0]:'';
 const press=(sel,f)=>il.querySelectorAll(sel).forEach(b=>b.setAttribute('aria-pressed',f(b.dataset)));
 press('[data-go]',d=>d.go===I.spot);press('[data-ef]',d=>d.ef===I.effect);press('[data-th]',d=>d.th===I.theme);press('[data-tm]',d=>+d.tm===I.tm);press('[data-eco]',()=>I.eco);
 const changed=I.theme||I.effect!==p.effectType||I.br!==p.brightness||I.sp!==p.speed;
 q('rst').hidden=!changed;q('rst').textContent=`「${p.name}」のレシピに戻す`;
 q('br').value=I.br;q('spd').value=I.sp;
 q('favl').innerHTML='<svg><use href="#heart"/></svg>この光を保存';
 q('tip').textContent=(P.fsOK?'':'iPhoneは「ホーム画面に追加」して開くと、全画面で使えます。')+'光をタップでメニューの表示切替・左右スワイプでスポット切替・上下スワイプで明るさ調整';
 const row=q('ps'),on=row.querySelector('[aria-pressed=true]');if(on)row.scrollLeft=on.offsetLeft-row.offsetLeft-12;
 P.status();P.fsLabel();E.set();remember();
}

function collection(){
 const tabs=[['fav','お気に入り'],['visited','行った場所'],['lights','保存した光']];
 const efN=k=>effects.find(e=>e[0]===k)[1];
 const items=S.col==='lights'?S.favLights.map(l=>{const p=presets[l.presetId],s=l.spotId&&sp(l.spotId);return {p:{...p,palette:l.palette},t:s?s.name:p.name,en:p.en,sub:efN(l.effectType)+(l.theme?'・'+themes[l.theme][0]:''),href:'#illumi-light-'+l.id,rm:'lights:'+l.id}})
  :[...(S.col==='fav'?S.fav:S.visited)].map(id=>{const s=sp(id),p=presets[s.presetId];return {p,t:s.name,en:p.en,sub:s.pref,href:'#illumi-'+s.id,rm:S.col+':'+id,more:'#spot-'+s.id}});
 const emp={fav:'お気に入りの場所はまだありません。<br>スポットの♡を押すとここに集まります。',visited:'訪問済みの場所はまだありません。<br>行ったスポットの詳細画面で「行った」を押してみましょう。',lights:'保存した光はまだありません。<br>おうちイルミの「この光を保存」で集められます。'}[S.col];
 return `
 <div class="top"><a class="iconbtn" href="#home" aria-label="ホームへ戻る"><svg><use href="#back"/></svg></a><h2><span class="en">My Collection</span>光を集める</h2></div>
 <div class="seg" id="seg">${tabs.map(([k,n])=>`<button data-col="${k}" aria-pressed="${S.col===k}">${n}</button>`).join('')}</div>
 ${items.length?`<p class="cnt">${items.length}枚のカード</p><div class="xgrid">${items.map(x=>`<div class="xc frame">${holly()}<button class="rm" data-rm="${x.rm}" aria-label="「${x.t}」をコレクションから外す">×</button>${x.more?`<a class="ph" href="${x.more}" aria-label="${x.t}の詳細">`:'<div class="ph">'}<div class="photo" style="${photo(x.p)}"></div>${x.more?'</a>':'</div>'}<span class="en">${x.en}</span><b>${x.t}</b><small>${x.sub}</small><a class="lit" href="${x.href}"><svg><use href="#candle"/></svg>灯す</a></div>`).join('')}</div>`:`<p class="empty">${emp}</p>`}
 <div class="bk"><button id="bkout">コレクションをファイルに保存</button><button id="bkpick">ファイルから復元</button><input type="file" id="bkin" accept=".json,application/json" hidden></div>
 <div style="padding:0 14px">${NOTE}</div>`;
}

/* ===== 画面のスリープ対策・全画面・おやすみタイマー・メニューの自動非表示 ===== */
const P=(()=>{
 let wl=null,asking=false,state='off',active=false,tmId=0,hideId=0;
 const de=document.documentElement;
 const fsOK=!!(de.requestFullscreen||de.webkitRequestFullscreen);
 const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const asleep=()=>document.getElementById('il')?.classList.contains('asleep');
 function status(){
  const el=document.getElementById('wkst');if(!el)return;
  el.dataset.s=state;
  el.textContent={on:'画面のスリープ防止：オン',off:'画面のスリープ防止：待機中',unsupported:'この端末は自動スリープ防止に対応していません。端末の自動ロックを長めにしてお使いください',failed:'スリープ防止をオンにできませんでした（低電力モード中などは使えないことがあります）'}[state];
 }
 async function lock(){
  if(asking||wl||!active||document.hidden||asleep())return;
  if(!('wakeLock' in navigator)){state='unsupported';status();return}
  asking=true; // 二重に取ると、片方が解放されずに残る
  try{
   const w=await navigator.wakeLock.request('screen');
   if(!active||asleep())w.release().catch(()=>{}); // 待っている間に画面を離れていたら、すぐ返す
   else{wl=w;state='on';w.addEventListener('release',()=>{if(wl===w)wl=null;if(state==='on')state='off';status()})}
  }catch(e){state='failed'}
  asking=false;status();
 }
 function unlock(){try{wl&&wl.release()}catch(e){}wl=null;if(state==='on')state='off';status()}
 function fsLabel(){const b=document.querySelector('#fs span');if(b)b.textContent=fsEl()?'全画面を終了':fsOK?'全画面で灯す':'光だけにする'}
 async function enterFs(){try{if(de.requestFullscreen)await de.requestFullscreen({navigationUI:'hide'});else if(de.webkitRequestFullscreen)de.webkitRequestFullscreen()}catch(e){}}
 function exitFs(){try{const r=(document.exitFullscreen||document.webkitExitFullscreen);if(fsEl()&&r){const x=r.call(document);x&&x.catch&&x.catch(()=>{})}}catch(e){}}
 function armHide(){
  clearTimeout(hideId);
  if(!active||S.il.hide||!S.il.lit||asleep())return;
  hideId=setTimeout(()=>{if(!active)return;S.il.hide=true;document.getElementById('il')?.classList.add('hide')},10000);
 }
 function setTimer(min){clearTimeout(tmId);S.il.tm=min;if(min)tmId=setTimeout(sleep,min*60000)}
 function sleep(){
  S.il.tm=0;S.il.hide=false;
  E.fade(0,8000,()=>{E.stop();const il=document.getElementById('il');if(il){il.classList.add('asleep');il.classList.remove('hide')}unlock();exitFs()});
 }
 function wakeUp(){const il=document.getElementById('il');if(!il)return;il.classList.remove('asleep');E.start();E.fade(1,1500);lock();syncIl()}
 function enter(){active=true;lock();armHide()}
 function leave(){active=false;clearTimeout(tmId);clearTimeout(hideId);S.il.tm=0;unlock();exitFs()}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)lock()});
 ['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{fsLabel();lock()}));
 return {fsOK,fsEl,enterFs,exitFs,fsLabel,status,lock,armHide,setTimer,wakeUp,enter,leave};
})();

function route(){
 const h=location.hash.slice(1)||'home';
 let r=h,arg=null;
 if(h.startsWith('spot-')){r='spot';arg=h.slice(5)}
 if(h.startsWith('illumi')){r='illumi';arg=h.slice(7)||null}
 // おうちイルミ表示中のスポット切り替えは、画面を作り直さずに中身だけ更新する
 if(r==='illumi'&&document.getElementById('il')){applyArg(arg);syncIl();return}
 app.innerHTML=r==='map'?map():r==='spot'?detail(arg):r==='illumi'?illumi(arg):r==='collection'?collection():home();
 if(r==='map'){initMap();drawList()}else mapOff();
 document.documentElement.classList.toggle('lit',r==='illumi');
 if(r==='illumi'){E.attach(document.getElementById('ilc'));syncIl();P.enter()}else{E.detach();P.leave()}
 const tab=r==='spot'?'map':['map','illumi','collection'].includes(r)?r:'home';
 document.querySelectorAll('#tabs a').forEach(a=>a.dataset.r===tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.getElementById('tabs').style.display=r==='illumi'?'none':'';
 window.scrollTo(0,0);
}
/* スポットの光を切り替える（履歴を増やさないよう replace で遷移） */
function goSpot(id,keep){S.il.keep=!!keep;location.replace('#illumi-'+id)}
function stepSpot(dir,keep){const i=Math.max(0,spots.findIndex(s=>s.id===S.il.spot));goSpot(spots[(i+dir+spots.length)%spots.length].id,keep)}
/* 光の上のジェスチャー：左右でスポット切り替え、上下で明るさ調整 */
let g=null,swipedAt=0,lvTm=0;
function showLvl(){const l=document.getElementById('lvl');if(!l)return;l.firstChild.style.height=((S.il.br-20)/80*100)+'%';l.classList.add('show');clearTimeout(lvTm);lvTm=setTimeout(()=>l.classList.remove('show'),900)}
app.addEventListener('touchstart',e=>{g=null;if(!e.target.closest('#il')||e.target.closest('.ui,.slp')||e.touches.length>1)return;const t=e.touches[0];g={x:t.clientX,y:t.clientY,br:S.il.br,m:null}},{passive:true});
app.addEventListener('touchmove',e=>{
 if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
 if(!g.m&&Math.hypot(dx,dy)>14)g.m=Math.abs(dx)>Math.abs(dy)?'h':'v';
 if(g.m==='v'){S.il.br=Math.round(Math.min(100,Math.max(20,g.br-dy/3)));showLvl()}
},{passive:true});
app.addEventListener('touchend',e=>{
 if(!g)return;const m=g.m,dx=e.changedTouches[0].clientX-g.x;g=null;
 if(m)swipedAt=Date.now();
 if(m==='h'&&Math.abs(dx)>60)stepSpot(dx<0?1:-1,true);
 if(m==='v'){const r=document.getElementById('br');if(r)r.value=S.il.br;remember()}
});
app.addEventListener('pointerdown',e=>{if(e.target.closest('#sheet'))P.armHide()});
addEventListener('keydown',e=>{if(!document.getElementById('il')||e.target.matches('input'))return;if(e.key==='ArrowRight')stepSpot(1,true);if(e.key==='ArrowLeft')stepSpot(-1,true);if(e.key==='f'||e.key==='F')document.getElementById('fs')?.click()});

app.addEventListener('click',e=>{
 const b=e.target.closest('button,#il');if(!b)return;
 const d=b.dataset;
 if(d.fav){e.preventDefault();S.fav.has(d.fav)?S.fav.delete(d.fav):S.fav.add(d.fav);keep();b.setAttribute('aria-pressed',S.fav.has(d.fav));return}
 if(d.vis){S.visited.has(d.vis)?S.visited.delete(d.vis):S.visited.add(d.vis);keep();b.setAttribute('aria-pressed',S.visited.has(d.vis));return}
 if(d.p){S.pref=d.p;document.querySelectorAll('#prefs button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.p===S.pref));drawList();return}
 if(d.col){S.col=d.col;app.innerHTML=collection();return}
 if(d.go){goSpot(d.go);return}
 if(d.step){stepSpot(+d.step);return}
 if(d.reset){applyRecipe(S.il.preset,S.il.spot);syncIl();return}
 if(d.ef){S.il.effect=d.ef;syncIl();return}
 if(d.th){S.il.theme=d.th;S.il.colors=themes[d.th][1];syncIl();return}
 if(d.eco){S.il.eco=!S.il.eco;syncIl();return}
 if(d.tm!==undefined){P.setTimer(+d.tm);syncIl();return}
 if(b.id==='bkout'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}));a.download='illumination-collection.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);return}
 if(b.id==='bkpick'){document.getElementById('bkin').click();return}
 if(b.id==='relit'){P.wakeUp();return}
 if(b.id==='favl'){
  const I=S.il,same=S.favLights.find(l=>l.presetId===I.preset&&l.spotId===I.spot&&l.effectType===I.effect&&l.theme===I.theme&&l.brightness===I.br&&l.speed===I.sp);
  if(!same){S.favLights.unshift({id:'l'+Date.now().toString(36),presetId:I.preset,spotId:I.spot,effectType:I.effect,palette:I.colors,theme:I.theme,brightness:I.br,speed:I.sp,savedAt:Date.now()})}
  const ok=same||keep();
  b.innerHTML='<svg><use href="#heart"/></svg>'+(same?'保存済みです':ok?'保存しました':'保存できませんでした');return}
 if(d.rm){const [k,id]=d.rm.split(':');if(k==='fav')S.fav.delete(id);else if(k==='visited')S.visited.delete(id);else S.favLights=S.favLights.filter(l=>l.id!==id);keep();app.innerHTML=collection();return}
 if(b.id==='fs'){if(P.fsEl()){P.exitFs();return}P.enterFs();S.il.lit=true;S.il.hide=true;document.getElementById('il').classList.add('hide');P.lock();return}
 if(b.id==='il'&&Date.now()-swipedAt<450)return;
 if(b.id==='il'&&!e.target.closest('.ui,.slp')){S.il.lit=true;S.il.hide=!S.il.hide;b.classList.toggle('hide',S.il.hide);P.armHide()}
});
app.addEventListener('input',e=>{
 if(e.target.id==='q'){S.q=e.target.value.trim();drawList()}
 if(e.target.id==='br')S.il.br=+e.target.value;
 if(e.target.id==='spd')S.il.sp=+e.target.value;
});
app.addEventListener('change',e=>{if(e.target.id==='br'||e.target.id==='spd')remember();
 if(e.target.id==='bkin'&&e.target.files[0])e.target.files[0].text().then(t=>{const r=restore(t);notice(r.error||(r.added?r.added+'件を復元しました。':'新しく加えるものはありませんでした。'));app.innerHTML=collection()},()=>notice('ファイルを読み込めませんでした。'));
});
addEventListener('hashchange',route);
route();
}
