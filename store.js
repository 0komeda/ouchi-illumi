/* 画面の状態と、この端末への保存（localStorage）・バックアップ */
const S={fav:new Set(),visited:new Set(),favLights:[],pref:'すべて',q:'',col:'fav',il:{preset:'p1',spot:'marunouchi',effect:'bokeh',colors:presets.p1.palette,theme:null,br:80,sp:40,hide:false,eco:true,tm:0,lit:false}};

const KEY='illumination-collection:v1';
const num=(v,a,b,f)=>typeof v==='number'&&v>=a&&v<=b?v:f;
const has=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k);
const hexes=a=>Array.isArray(a)?a.filter(c=>/^#[0-9a-f]{6}$/i.test(c)).slice(0,8):[];
const okSpot=id=>typeof id==='string'&&spots.some(s=>s.id===id);
const okEffect=e=>effects.some(x=>x[0]===e);
const ids=a=>Array.isArray(a)?a.filter(okSpot):[];

/* 保存データやバックアップから、正しい項目だけを取り出す。おかしな値はレシピの値に置きかえる */
function cleanLight(l){
 if(!l||typeof l!=='object'||!/^l[0-9a-z]{1,20}$/.test(l.id)||!has(presets,l.presetId))return null;
 const p=presets[l.presetId],pal=hexes(l.palette);
 return {id:l.id,presetId:l.presetId,spotId:okSpot(l.spotId)?l.spotId:null,effectType:okEffect(l.effectType)?l.effectType:p.effectType,palette:pal.length?pal:p.palette,theme:has(themes,l.theme)?l.theme:null,brightness:num(l.brightness,20,100,p.brightness),speed:num(l.speed,10,100,p.speed),savedAt:num(l.savedAt,0,1e14,0)};
}
const lights=a=>Array.isArray(a)?a.map(cleanLight).filter(Boolean):[];

function load(){
 let raw=null;
 try{raw=localStorage.getItem(KEY)}catch(e){}
 if(!raw)return;
 let d;
 try{d=JSON.parse(raw)}catch(e){try{localStorage.setItem(KEY+':broken',raw)}catch(e2){}return} // 読めないデータも、別名で残す
 if(!d||typeof d!=='object')return;
 S.fav=new Set(ids(d.favoriteSpotIds));S.visited=new Set(ids(d.visitedSpotIds));S.favLights=lights(d.favoriteLights);
 if(has(presets,d.selectedPresetId)){
  const p=presets[d.selectedPresetId],pal=hexes(d.palette);
  Object.assign(S.il,{eco:d.powerSave!==false,preset:d.selectedPresetId,spot:okSpot(d.selectedSpotId)?d.selectedSpotId:null,effect:okEffect(d.effectType)?d.effectType:p.effectType,colors:pal.length?pal:p.palette,theme:has(themes,d.theme)?d.theme:null,br:num(d.brightness,20,100,p.brightness),sp:num(d.speed,10,100,p.speed)});
 }
}
const toSave=()=>{const I=S.il;return {powerSave:I.eco,selectedPresetId:I.preset,selectedSpotId:I.spot,brightness:I.br,speed:I.sp,effectType:I.effect,palette:I.colors,theme:I.theme,favoriteSpotIds:[...S.fav],visitedSpotIds:[...S.visited],favoriteLights:S.favLights}};
/* 保存できたら true */
function save(){try{localStorage.setItem(KEY,JSON.stringify(toSave()));return true}catch(e){return false}}

/* ===== バックアップ ===== */
const BACKUP_APP='illumination-collection';
const backupText=()=>JSON.stringify({app:BACKUP_APP,version:1,savedAt:new Date().toISOString(),data:toSave()});
/* 今あるものは消さずに、足りないものだけを加える。{error} か {added:加えた件数} を返す */
function restore(txt){
 let j;try{j=JSON.parse(txt)}catch(e){}
 if(!j||j.app!==BACKUP_APP||!j.data||typeof j.data!=='object')return {error:'イルミネーションコレクションのバックアップではないようです。'};
 if(j.version!==1)return {error:'このアプリでは読み込めない版のバックアップです。'};
 const old=[S.fav,S.visited,S.favLights],n=()=>S.fav.size+S.visited.size+S.favLights.length,before=n();
 S.fav=new Set([...S.fav,...ids(j.data.favoriteSpotIds)]);
 S.visited=new Set([...S.visited,...ids(j.data.visitedSpotIds)]);
 const seen=new Set(S.favLights.map(l=>l.id));
 S.favLights=[...S.favLights,...lights(j.data.favoriteLights).filter(l=>!seen.has(l.id)&&seen.add(l.id))];
 if(!save()){[S.fav,S.visited,S.favLights]=old;return {error:'この端末に保存できなかったため、復元していません。'}}
 return {added:n()-before};
}
load();
