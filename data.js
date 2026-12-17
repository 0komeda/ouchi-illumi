/* スポットと光のレシピのデータ。毎シーズンの更新は、このファイルだけで済む。

   更新のしかた
   - 日付（startDate・endDate・checkedAt）は 'YYYY-MM-DD'。まだ分からない項目は null（「確認中」と表示）
   - 公式サイトで確かめたら、そのスポットの checkedAt を確かめた日に書き換える
   - id は変えない。お気に入りや訪問済みの記録が id でつながっているため
   - presetId で、下の光のレシピと結びつける。mx・my はイラスト地図での位置（%） */
const spots=[
 {
  id:'marunouchi',name:'丸の内イルミネーション',event:'丸の内イルミネーション 2026',
  pref:'東京都',region:'関東',area:'千代田区',address:'東京都千代田区 丸の内仲通り・行幸通りほか',
  lat:35.6795,lng:139.764,mx:73,my:46,presetId:'p1',
  startDate:'2026-11-12',endDate:'2027-02-14',checkedAt:'2026-12-13',
  lightingHours:'16:00〜23:00（12月は24:00まで延長予定）。行幸通りは11月27日〜12月25日の16:00〜24:00',
  admissionFee:'無料（街路での開催）',
  officialUrl:'https://www.marunouchi.com/lp/brightholiday2026/',imageUrl:null,
  description:'並木道に連なる、やわらかなシャンパンゴールドの光。落ち着いた大人の冬の街並みをイメージした演出です。'
 },
 {
  id:'aonodokutsu',name:'青の洞窟 SHIBUYA',event:'青の洞窟 SHIBUYA 2026',
  pref:'東京都',region:'関東',area:'渋谷区',address:'東京都渋谷区 渋谷公園通り〜代々木公園ケヤキ並木',
  lat:35.6655,lng:139.6985,mx:69,my:52,presetId:'p2',
  startDate:'2026-12-11',endDate:'2026-12-27',checkedAt:'2026-12-13',
  lightingHours:'17:00〜22:00（雨天などで変更の場合あり）',
  admissionFee:'無料（並木道での開催）',
  officialUrl:'https://shibuya-aonodokutsu.jp/',imageUrl:null,
  description:'足もとまで青に包まれる、深い海の底のような光。青から水色へゆっくり移ろう演出です。'
 },
 {
  id:'germanvillage',name:'東京ドイツ村',event:'ウインターイルミネーション 2026-2027',
  pref:'千葉県',region:'関東',area:'袖ケ浦市',address:'千葉県袖ケ浦市永吉419',
  lat:35.4035,lng:140.0333,mx:80,my:62,presetId:'p3',
  startDate:'2026-10-31',endDate:'2027-04-04',checkedAt:'2026-12-13',
  lightingHours:'日没〜20:00（最終入園19:30）',
  admissionFee:'大人1,500円・小人（4歳〜小学生）800円。駐車料金は別',
  officialUrl:'https://t-doitsumura.co.jp/',imageUrl:null,
  description:'丘いっぱいに広がる色とりどりの光の絨毯。にぎやかで楽しい多色の光の玉で表現します。'
 },
 {
  id:'ebisu',name:'恵比寿ガーデンプレイス',event:'Baccarat ETERNAL LIGHTS',
  pref:'東京都',region:'関東',area:'渋谷区',address:'東京都渋谷区恵比寿4-20 センター広場ほか',
  lat:35.6424,lng:139.7137,mx:66,my:58,presetId:'p4',
  startDate:'2026-11-14',endDate:'2027-01-11',checkedAt:'2026-12-13',
  lightingHours:'バカラシャンデリアは11:00〜23:00。施設全体のイルミネーションは16:00〜23:00（2027年2月28日まで）',
  admissionFee:'無料',
  officialUrl:'https://gardenplace.jp/',imageUrl:null,
  description:'ガラスのドームの下で、クリスタルのシャンデリアが金と白にきらめく。金色のツリーと、ばら色の石畳のぬくもりも重ねました。実際に訪れた写真から色を拾った演出です。'
 },
 {
  id:'ashikaga',name:'あしかがフラワーパーク',event:'光の花の庭 Flower Fantasy 2026-27',
  pref:'栃木県',region:'関東',area:'足利市',address:'栃木県足利市迫間町607',
  lat:36.3138,lng:139.5199,mx:62,my:30,presetId:'p5',
  startDate:'2026-10-17',endDate:'2027-02-14',checkedAt:'2026-12-13',
  lightingHours:'15:30〜20:30（土日祝は21:00まで）。11月上旬〜1月上旬は延長あり。点灯は16:30〜17:00頃。12月31日は休園',
  admissionFee:'夜の部 大人1,500円・子ども（4歳〜小学生）800円',
  officialUrl:'https://www.ashikaga.co.jp/flowerfantasy_special2026/jp',imageUrl:null,
  description:'藤の花を思わせる、紫とピンクの静かなまたたき。光の花が咲いては消えていくような演出です。'
 },
 {
  id:'huistenbosch',name:'ハウステンボス',event:'ザ・スターライト・ミリオン',
  pref:'長崎県',region:'九州',area:'佐世保市',address:'長崎県佐世保市ハウステンボス町1-1',
  lat:33.0856,lng:129.7877,mx:18,my:74,presetId:'p6',
  startDate:'2026-11-06',endDate:'2027-02-25',checkedAt:'2026-12-13',
  lightingHours:'日没後に点灯。開園時間は日によって異なります',
  admissionFee:'1DAYパスポート 大人7,600円ほか（券種により異なる）',
  officialUrl:'https://www.huistenbosch.co.jp/',imageUrl:null,
  description:'ヨーロッパの街並みを包む、青と紫と金の光。夜空に揺れるオーロラのような演出です。'
 }
];
/* 光のレシピ。effectType は effects のどれか。brightness・speed は 0〜100 */
const presets={
 p1:{id:'p1',name:'シャンパンゴールドの並木',description:'並木道に連なる、やわらかな金色の光の玉。',en:'Champagne Avenue',effectType:'bokeh',backgroundColor:'#14232E',palette:['#FFE4AD','#C6A568','#F4EBD7','#FFCF8A'],brightness:80,speed:40,density:1,particleSize:1.4,twinkleIntensity:.25},
 p2:{id:'p2',name:'青の海底',description:'青から水色へゆっくり移ろうグラデーション。',en:'Blue Grotto',effectType:'wave',backgroundColor:'#06142a',palette:['#1F5BFF','#3AA0FF','#6FD3FF','#BFE8FF'],brightness:75,speed:30,density:1.3,particleSize:1,twinkleIntensity:.5},
 p3:{id:'p3',name:'光の丘',description:'色とりどりの光の玉が丘いっぱいに漂う。',en:'Hill of Lights',effectType:'bokeh',backgroundColor:'#101826',palette:['#FF6B6B','#FFD27A','#7BE495','#6FB8FF','#C79BFF'],brightness:85,speed:55,density:1.4,particleSize:.9,twinkleIntensity:.5},
 p4:{id:'p4',name:'ガラスドームのシャンデリア',description:'シャンデリアの金と白のきらめきに、ばら色のぬくもりを重ねて。',en:'Chandelier Dome',effectType:'bokeh',backgroundColor:'#0f1d1c',palette:['#F2C46B','#FFE2A0','#FFF6E0','#C98A6E','#E8B04F'],brightness:85,speed:30,density:1.3,particleSize:1,twinkleIntensity:.6},
 p5:{id:'p5',name:'藤の花のまたたき',description:'紫とピンクの小さな光が静かにまたたく。',en:'Wisteria Twinkle',effectType:'star',backgroundColor:'#140f22',palette:['#B48CFF','#E39BD6','#FFC6E0','#8A6BE0'],brightness:70,speed:45,density:1.4,particleSize:.7,twinkleIntensity:.85},
 p6:{id:'p6',name:'運河のオーロラ',description:'青と紫と金がゆったり揺れるオーロラ。',en:'Canal Aurora',effectType:'aurora',backgroundColor:'#0b1226',palette:['#3A6BFF','#8A6BE0','#C6A568','#6FD3FF'],brightness:75,speed:25,density:.7,particleSize:1.8,twinkleIntensity:.2}
};
const effects=[['bokeh','光の玉'],['wave','グラデーション'],['star','星のまたたき'],['aurora','オーロラ'],['candle','キャンドル']];
const themes={gold:['シャンパンゴールド',['#FFE4AD','#C6A568','#F4EBD7','#FFCF8A']],blue:['ブルー',['#1F5BFF','#3AA0FF','#6FD3FF','#BFE8FF']],classic:['クラシッククリスマス',['#B3313D','#2F7A55','#C6A568','#FFE4AD']],pink:['ピンク',['#FF9EC7','#FFC6E0','#E86BB0','#FFF0F6']],rainbow:['レインボー',['#FF6B6B','#FFD27A','#7BE495','#6FB8FF','#C79BFF']]};

/* 地図画像の配信元。変えるときは、出典の表示も配信元の指定に合わせる */
const mapTiles={
 url:'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
 attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
 maxZoom:18
};
