/* ===== 光の描画エンジン（全スポット共通。光のレシピを渡して表現を変える） =====
   省電力の工夫：
   - ぼかした光は低い解像度で描いて拡大する（見た目はほぼ同じで、描くピクセル数が大幅に減る）
   - 省電力モードでは30fps、通常は60fps、動きを減らす設定の端末では24fpsに抑える
   - 光の画像は色ごとに一度だけ作って使い回し、毎フレーム新しいオブジェクトを作らない
   - 画面が見えていないときは描画を止める */
const E=(()=>{
 let cv=null,cx=null,W=0,H=0,sc=1,raf=0,last=0,lastDraw=0,t=0,on=false,rec=null,key='',spr=[],strip=null,drawn=0;
 let dim=1,fFrom=1,fTo=1,fStart=0,fDur=0,fCb=null;
 const ps=[];const cache=new Map();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
 function sprite(col,kind){
  const k=col+kind;if(cache.has(k))return cache.get(k);
  const s=document.createElement('canvas');s.width=s.height=128;
  const g=s.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
  if(kind==='star'){gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.07,rgba(col,1));gr.addColorStop(.22,rgba(col,.35));gr.addColorStop(1,rgba(col,0))}
  else if(kind==='soft'){gr.addColorStop(0,rgba(col,.8));gr.addColorStop(.45,rgba(col,.35));gr.addColorStop(1,rgba(col,0))}
  else{gr.addColorStop(0,rgba(col,.95));gr.addColorStop(.6,rgba(col,.75));gr.addColorStop(.82,rgba(col,.22));gr.addColorStop(1,rgba(col,0))}
  g.fillStyle=gr;g.fillRect(0,0,128,128);cache.set(k,s);return s;
 }
 function makeStrip(c){
  const s=document.createElement('canvas');s.width=512;s.height=1;
  const g=s.getContext('2d'),gr=g.createLinearGradient(0,0,512,0),k=c.length;
  for(let i=0;i<=k*2;i++)gr.addColorStop(i/(k*2),c[i%k]);
  g.fillStyle=gr;g.fillRect(0,0,512,1);return s;
 }
 const R=(a,b)=>a+Math.random()*(b-a);
 // エフェクトごとの描画解像度（CSSピクセルに対する倍率）
 function scaleFor(){
  const d=Math.min(window.devicePixelRatio||1,2),eco=S.il.eco;
  return {star:eco?Math.min(d,1.25):d,bokeh:eco?.6:Math.min(d,1),wave:eco?.3:.5,aurora:eco?.3:.5,candle:eco?.3:.5}[rec.effect];
 }
 const fps=()=>reduce.matches?24:S.il.eco?30:60;
 function build(){
  if(!rec||!W)return;
  const c=rec.palette,kind=rec.effect==='star'?'star':rec.effect==='aurora'||rec.effect==='candle'?'soft':'bokeh';
  spr=c.map(x=>sprite(x,kind));
  strip=rec.effect==='wave'?makeStrip(c):null;
  const area=Math.min(2.5,Math.max(.6,W*H/(390*844))),u=Math.min(W,H)/390;
  const base={bokeh:26,wave:10,star:140,aurora:6,candle:0}[rec.effect];
  const n=Math.round(base*rec.density*(rec.effect==='aurora'?1:area)*(S.il.eco&&rec.effect==='star'?.75:1));
  ps.length=n;
  for(let i=0;i<n;i++){
   const p=ps[i]||(ps[i]={});
   p.x=R(0,W);p.y=R(0,H);p.x0=p.x;p.y0=p.y;p.ci=i%c.length;p.ph=R(0,6.283);p.v=R(.5,1.3);p.dx=R(-6,6);
   p.r=rec.effect==='star'?R(5,13)*rec.size:rec.effect==='aurora'?Math.max(W,H)*R(.4,.65)*rec.size/1.5:R(22,64)*rec.size*u*(rec.effect==='wave'?.8:1);
  }
 }
 function size(){
  if(!cv||!rec)return;
  W=innerWidth;H=innerHeight;sc=scaleFor();
  cv.width=Math.max(1,Math.round(W*sc));cv.height=Math.max(1,Math.round(H*sc));
  cx.setTransform(sc,0,0,sc,0,0);cx.imageSmoothingEnabled=true;build();
 }
 function frame(now){
  if(!on)return;
  raf=requestAnimationFrame(frame);
  if(now-lastDraw<1000/fps()-2)return; // フレームを間引いて描画回数を抑える
  lastDraw=now;
  const dt=Math.min(.1,(now-last)/1000);last=now;
  if(fDur){const k=Math.min(1,(now-fStart)/fDur);dim=fFrom+(fTo-fFrom)*k;if(k>=1){fDur=0;const cb=fCb;fCb=null;cb&&cb()}}
  const spd=S.il.sp/50*(reduce.matches?.6:1),B=S.il.br/100*dim,tw=rec.twinkle;t+=dt*spd;
  cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.fillStyle=rec.bg;cx.fillRect(0,0,W,H);
  if(dim<1){cx.globalAlpha=1-dim;cx.fillStyle='#000';cx.fillRect(0,0,W,H)}
  if(rec.effect==='wave'){cx.globalAlpha=B*.9;cx.drawImage(strip,(t*14)%256,0,256,1,0,0,W,H)}
  if(rec.effect==='candle'){
   // ゆっくりした揺らぎだけを重ねて、速い点滅にならないようにする
   const f=.86+.06*Math.sin(t*2.1)+.04*Math.sin(t*3.3+1.3)+.03*Math.sin(t*5.1+.4)*tw,big=Math.max(W,H)*1.7;
   cx.globalCompositeOperation='lighter';
   cx.globalAlpha=B*f;cx.drawImage(spr[0],W/2-big/2,H*.72-big/2,big,big);
   cx.globalAlpha=B*f*.6;cx.drawImage(spr[1%spr.length],W/2-big*.3,H*.72-big*.3,big*.6,big*.6);
  }else{
   cx.globalCompositeOperation='lighter';
   for(let i=0;i<ps.length;i++){
    const p=ps[i];let a,x=p.x,y=p.y;
    p.ph+=dt*spd*p.v*(rec.effect==='star'?1.1:.6);
    if(rec.effect==='star'){const s=(Math.sin(p.ph)+1)/2;a=B*((1-tw)*.55+tw*s*s)}
    else if(rec.effect==='aurora'){x=p.x0+Math.sin(t*.12*p.v+p.ph)*W*.28;y=p.y0+Math.sin(t*.09+p.ph)*H*.14;a=B*.55}
    else{
     p.y-=dt*spd*p.v*16;p.x+=dt*spd*p.dx;
     if(p.y<-p.r){p.y=H+p.r;p.x=R(0,W)}if(p.x<-p.r)p.x=W+p.r;else if(p.x>W+p.r)p.x=-p.r;
     x=p.x;y=p.y;a=B*(rec.effect==='wave'?.35:.6)*(1-tw*.5+tw*.5*Math.sin(p.ph));
    }
    if(a<.004)continue;
    cx.globalAlpha=a;cx.drawImage(spr[p.ci],x-p.r,y-p.r,p.r*2,p.r*2);
   }
  }
  drawn++;
 }
 function start(){if(on||!cv||document.hidden)return;on=true;last=lastDraw=performance.now()-1000;raf=requestAnimationFrame(frame)}
 function stop(){on=false;cancelAnimationFrame(raf)}
 // レシピが変わったときだけ光を作り直す（明るさ・速さは毎フレーム読むだけ）
 function set(){
  const I=S.il,p=presets[I.preset];
  rec={effect:I.effect,bg:p.backgroundColor,palette:I.colors,density:p.density,size:p.particleSize,twinkle:p.twinkleIntensity};
  const k=[I.preset,I.effect,I.colors.join(),I.eco].join('|');
  if(k!==key){key=k;size()}
 }
 function attach(c){stop();cv=c;cx=cv.getContext('2d',{alpha:false});key='';dim=1;fDur=0;set();start()}
 function detach(){stop();cv=null;key=''}
 function fade(to,ms,cb){fFrom=dim;fTo=to;fStart=performance.now();fDur=Math.max(1,ms);fCb=cb||null;if(!on&&cb){dim=to;fDur=0;fCb=null;cb()}}
 let rz=0;const onResize=()=>{if(!cv)return;clearTimeout(rz);rz=setTimeout(()=>{key='';set()},150)};
 document.addEventListener('visibilitychange',()=>{document.hidden?stop():start()});
 addEventListener('pagehide',stop);
 addEventListener('resize',onResize);
 screen.orientation?.addEventListener?.('change',onResize);
 return {attach,detach,start,stop,set,fade,info:()=>({w:cv&&cv.width,h:cv&&cv.height,scale:sc,fps:fps(),drawn,on})};
})();
