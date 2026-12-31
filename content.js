/* ------------------------------------------------------------------
   CES OS CONTENT. Add mail, photos, documents and websites here.
   Photos: put the picture in assets/ and set src:'assets/name.jpg'.
   An entry with src:'' shows as "awaiting upload".
------------------------------------------------------------------- */
const PHOTOS=[
 {name:'D01_scene_01.jpg',note:'Room, from the door',src:''},
 {name:'D01_scene_02.jpg',note:'Room, reverse angle',src:''},
 {name:'D01_scene_03.jpg',note:'Exhibit 01, table, as found',src:''},
 {name:'D01_scene_04.jpg',note:'Exhibit 02, cups and plate, as found',src:''},
 {name:'D01_scene_05.jpg',note:'Exhibit 02, metal cup, detail',src:''},
 {name:'D01_scene_06.jpg',note:'Exhibit 03, shoes, as found',src:''},
 {name:'D01_scene_07.jpg',note:'Exhibit 04, sweatshirt, as found',src:''},
 {name:'D01_scene_08.jpg',note:'Personal effects',src:''}
];
/* Media Player. Put an mp3 in assets/ and add a line: {title:'...',artist:'...',src:'assets/name.mp3'} */
const MUSIC=[
 {title:'StemChop Performance 8',artist:'',src:'assets/stemchop-performance-8.mp3'}
];
const DOCS={
summary:{name:'Case summary.txt',text:`COGITO ERGO SUM
EST. 19██

CASE D01
STATUS: OPEN

SUBJECT:         ██████ ████
AGE:             23
OCCUPATION:      Actress
CLASSIFICATION:  D-EVENT, TYPE C (HIGH-PROFILE)

Police were called on a missing person report.
CES attended the subject's room.

Belongings present. No remains.
No sign of violence.

The table was set for two.

Second party attributed to X-98.
Identity not established.

ANALYSIS REQUIRED`},
register:{name:'Exhibit register.txt',text:`CASE D01 / EXHIBIT REGISTER

CASE D01 / EXHIBIT 01
ITEM:    TABLE
MAKER:   LUIGI BANUCCI
STATUS:  LOGGED

CASE D01 / EXHIBIT 02
ITEM:    CUP AND PLATE SET (2 CUPS, 1 PLATE)
MAKER:   鉄円 (TETSUEN)
STATUS:  LOGGED

CASE D01 / EXHIBIT 03
ITEM:    SHOES
MAKER:   FALMET
STATUS:  LOGGED

CASE D01 / EXHIBIT 04
ITEM:    SWEATSHIRT
MAKER:   ABLAGE
STATUS:  LOGGED

Do not remove without authorization.`},
cookies:{name:'Classic Butter Cookies.txt',text:`Classic Butter Cookies

Ingredients

225g unsalted butter, softened
150g caster sugar
1 egg
1 teaspoon vanilla extract
300g plain flour
1 teaspoon baking powder
A pinch of salt

Method

Cream the butter and sugar together until the mixture becomes light and smooth. Add the egg and vanilla
extract before mixing thoroughly. Sift the flour, baking powder, and salt into a separate bowl, then
gradually fold the dry ingredients into the butter mixture until a soft dough forms.

Wrap the dough and chill for thirty minutes before rolling it onto a lightly floured surface. Cut into equal
shapes and place each cookie onto a lined baking tray, leaving enough room for them to spread during
baking.

Bake at 180 degrees Celsius for approximately twelve minutes, or until the edges become lightly golden.
 Allow the cookies to cool before serving.

Serving Notes

These cookies travel well and remain fresh for several days when stored in an airtight container. They are
suitable for gatherings, welcoming new neighbours, or sharing with friends around the world. A simple
handwritten hello placed beside the plate makes the presentation feel more personal. Every agent of
 good hospitality knows that thoughtful preparation creates memorable experiences, whether entertaining
at home or working together in the field.`}
};
const MAIL=[
 {id:'m6',from:'Evidence Division',subject:'D01: maker enquiries',date:'29 Dec',body:`Agent,

The exhibits in Case D01 carry maker's marks. Four makers are identified.

Their websites have been added to the permitted list on your workstation. Review each listing against the exhibit register and report any difference.

Purchasing remains disabled.

Evidence Division
CASE D01`,links:[['www.luigibanucci.it','Luigi Banucci'],['www.tetsuen.jp','鉄円 TETSUEN'],['www.falmet.com','FALMET'],['www.ablage.de','ABLAGE']]},
 {id:'m5',from:'Evidence Division',subject:'D01: Exhibit 02',date:'28 Dec',body:`Agent,

Exhibit 02 is two cups and one plate. The cups share one design. One is a natural material. One is metal.

The metal cup has been photographed, measured and numbered. No conclusion is recorded.

Second party attributed to X-98.

ANALYSIS REQUIRED

Evidence Division
CASE D01 / EXHIBIT 02`},
 {id:'m4',from:'Transmission Network',subject:'Bureau status',date:'27 Dec',body:`TOKYO: ONLINE
TORONTO: OFFLINE
PARIS: OFFLINE
LONDON: OFFLINE
MILAN: OFFLINE

Transmission 001 is available on the Radio.

Transmission Network`},
 {id:'m3',from:'Records Division',subject:'D01: scene photographs',date:'26 Dec',body:`Agent,

Scene photographs for Case D01 are being transferred to your workstation. Files appear in the case folder as they clear review.

Do not copy. Do not print.

Records Division
CASE D01`},
 {id:'m2',from:'Records Division',subject:'D01: assignment',date:'25 Dec',body:`Agent,

You are assigned to Case D01.

A missing person report was received by police and referred to CES. The subject is an actress, aged 23. Her name is withheld from this message.

The case folder is on your desktop.

Records Division
CASE D01`},
 {id:'m1',from:'Workstation Services',subject:'Conditions of use',date:'25 Dec',body:`Welcome Agent. You may proceed.

This workstation is property of CES. It connects to permitted websites only. Outgoing mail, purchasing and external drives are disabled.

Chess is permitted during breaks.

Workstation Services`}
];
const BUREAUS=[['Toronto','America/Toronto',0],['Paris','Europe/Paris',0],['London','Europe/London',0],['Milan','Europe/Rome',0],['Tokyo','Asia/Tokyo',1]];
const pic=(file,src='')=>src?`<img src="${src}" alt="${file}">`:`<div class="noimg"><i></i>${file}</div>`;
const teHead=on=>`
<div class="te"><header><h1 lang="ja">鉄円</h1><p>TETSUEN</p></header>
<nav>${[['','器','Tableware'],['company','会社案内','Company'],['contact','お問い合わせ','Contact']].map(([k,j,e])=>`<a href="#" data-go="www.tetsuen.jp${k&&'/'+k}"${k===on?' aria-current="page"':''}><span lang="ja">${j}</span> ${e}</a>`).join('')}</nav>`;
const haPage=(on,body)=>`
<div class="ha">${on?'<h1 class="sm"><a href="#" data-go="www.falmet.com">FALMET</a></h1>':''}<div class="md">${body}</div>
<footer><a href="#" data-go="www.falmet.com/contact">Contact</a><i></i><a href="#" data-go="www.falmet.com/legal">Legal notice</a>
<details><summary aria-label="Menu"><u></u><u></u><u></u></summary><nav>${[['footwear','Footwear'],['contact','Contact'],['legal','Legal notice']].map(([k,l])=>`<a href="#" data-go="www.falmet.com/${k}"${k===on?' aria-current="page"':''}>${l}</a>`).join('')}</nav></details></footer></div>`;
/* ABLAGE photos. Portrait 3:4 works best. Put the file in assets/ and its path here, for example ['Front','assets/ablage-front.jpg']. */
const AB_VIEWS=[['Front',''],['Back',''],['Detail','']];
const abPic=(v,p)=>p?`<img src="${p}" alt="${v}">`:`<div class="slot" role="img" aria-label="${v}, photograph to follow"></div>`;
const abPage=(on,body)=>`<div class="ab${on?'':' front'}"><header><details><summary>Menu</summary><nav>${[['','Home'],['/clothing','Clothing'],['/contact','Contact']].map(([k,l])=>`<a href="#" data-go="www.ablage.de${k}"${k.slice(1)===on?' aria-current="page"':''}>${l}</a>`).join('')}</nav></details><h1><a href="#" data-go="www.ablage.de">ABLAGE</a></h1><a href="#" data-go="www.ablage.de/contact">Contact</a></header><main>${body}</main><footer>ABLAGE</footer></div>`;
/* Luigi Banucci. LB_ITEMS = the product cards: [number, Italian, English, group, page, photo]. Cards with no photo show only the number. */
const LB_ITEMS=[['T01','Tavolo basso','Low table','tav','www.luigibanucci.it/t01','assets/luigi-cut.jpg'],['T02','Tavolo da pranzo','Dining table','tav'],['S01','Sedia','Chair','sed'],['P01','Poltrona','Armchair','sed'],['M01','Madia','Sideboard','con'],['L01','Letto','Bed','let']];
const LB_GROUPS=[['tut','Tutti','All'],['tav','Tavoli','Tables'],['sed','Sedute','Seating'],['con','Contenitori','Storage'],['let','Letti','Beds']];
const lbCards=l=>`<ul class="lbg">${l.map(([n,i,e,g,u,p])=>{const c=`<span class="lbp">${p?`<img src="${p}" alt="">`:`<i>${n}</i>`}</span><b>${p?n+' ':''}${i}</b><small>${e}</small>`;return `<li class="g-${g}">${u?`<a href="#" data-go="${u}">${c}</a>`:`<div>${c}</div>`}</li>`}).join('')}</ul>`;
const lbPage=(on,path,body)=>`<div class="lb"><div class="lbt"><span>Italia</span><a href="#" data-go="www.luigibanucci.it/contatti">Contatti</a></div><header><h1><a href="#" data-go="www.luigibanucci.it">Luigi Banucci</a></h1><nav>${[['prodotti','Prodotti'],['t01','Tavolo T01'],['contatti','Contatti']].map(([k,l])=>`<a href="#" data-go="www.luigibanucci.it/${k}"${k===on?' aria-current="page"':''}>${l}</a>`).join('')}</nav></header>${path?`<p class="lbb"><a href="#" data-go="www.luigibanucci.it">Luigi Banucci</a>${path.map(([l,u])=>` / ${u?`<a href="#" data-go="www.luigibanucci.it/${u}">${l}</a>`:`<b>${l}</b>`}`).join('')}</p>`:''}<main>${body}</main><section class="lbn"><div><b>Prodotti</b><p>Tavoli, sedute, contenitori e letti.</p><p>Tables, seating, storage and beds.</p><a href="#" data-go="www.luigibanucci.it/prodotti">Vedi tutti</a></div><div><b>Contatti</b><p>Per prezzi e ordini.</p><p>For prices and orders.</p><a href="#" data-go="www.luigibanucci.it/contatti">Scrivici</a></div></section><footer>Luigi Banucci</footer></div>`;
/* Each website: title + html. A key such as 'www.site.jp/page' is a second page of that site. Links use data-go, order buttons use data-buy. */
const SITES={
'www.luigibanucci.it':{title:'Luigi Banucci',html:lbPage('',0,`<a class="lbh" href="#" data-go="www.luigibanucci.it/t01"><img src="assets/luigi-room.jpg" alt="The T01 low table in an empty room with sun on the wall"></a>
<div class="lbi"><h2>Tavolo T01</h2><p>Un piano quadrato su una base lunga. Tutto in legno scuro.</p><p>A square top on a long base. All in dark wood.</p><a class="lbk" href="#" data-go="www.luigibanucci.it/t01">Vedi il tavolo</a></div>`)},
'www.luigibanucci.it/prodotti':{title:'Prodotti - Luigi Banucci',html:lbPage('prodotti',[['Prodotti']],`<div class="lbv"><img src="assets/luigi-room.jpg" alt=""><div><h2>Prodotti</h2><p>Mobili per la casa</p></div></div>
<div class="lbi"><p>Tavoli, sedute, contenitori e letti.</p><p>Tables, seating, storage and beds.</p></div>
<fieldset class="lbr"><legend>Filtri</legend>${LB_GROUPS.map(([k,i,e],x)=>`<label><input type="radio" name="lbf" id="lb-${k}"${x?'':' checked'}><span title="${e}">${i} (${x?LB_ITEMS.filter(t=>t[3]===k).length:LB_ITEMS.length})</span></label>`).join('')}</fieldset>${lbCards(LB_ITEMS)}`)},
'www.luigibanucci.it/t01':{title:'Tavolo T01 - Luigi Banucci',html:lbPage('t01',[['Prodotti','prodotti'],['T01']],`<img class="lbw" src="assets/luigi-angle.jpg" alt="T01 low table seen from the corner">
<div class="lbi"><h2>T01</h2><p>Tavolo basso</p><p>Un piano quadrato su una base lunga. La base sporge ai due lati.</p><p>A square top on a long base. The base extends past the top on both sides.</p><button data-buy>Ordina</button></div>
<div class="lbd"><img src="assets/luigi-front.jpg" alt="T01 seen from the side"><img src="assets/luigi-detail.jpg" alt="Close view of the dark wood top and base"></div>
<dl class="lbs">${[['Materiale','Material','Legno scuro','Dark wood'],['Piano','Top','75 × 75 cm',''],['Base','Base','120 cm',''],['Altezza','Height','37,5 cm',''],['Prezzo','Price','Su richiesta','On request']].map(([i,e,v,w])=>`<div><dt>${i}${e!==i?`<small>${e}</small>`:''}</dt><dd>${v}${w?`<small>${w}</small>`:''}</dd></div>`).join('')}</dl>`)},
'www.luigibanucci.it/contatti':{title:'Contatti - Luigi Banucci',html:lbPage('contatti',[['Contatti']],`<div class="lbi"><h2>Contatti</h2><p>Per prezzi e ordini.</p><p>For prices and orders.</p></div><form data-contact autocomplete="off">${[['n','Nome','Name','text',1],['e','Email','','email',1],['p','Telefono','Phone number','tel',0],['a','Indirizzo','Address','text',0]].map(([k,l,e,t,r])=>`<label for="lb-${k}">${l}${e?` <small>${e}</small>`:''}</label><input id="lb-${k}" type="${t}"${r?' required':''}>`).join('')}
<label for="lb-m">Messaggio <small>Message</small></label><textarea id="lb-m" rows="4" required></textarea><button>Invia</button></form>`)},
'www.tetsuen.jp':{title:'鉄円 TETSUEN',html:teHead('')+`
<main><div>${pic('Two cups and one plate','assets/tetsuen-hero.jpg')}<br>${pic('The set from above','assets/tetsuen-top.jpg')}</div>
<div><h2 lang="ja">器揃 二客一皿</h2><h3>Cup and plate set</h3>
<p lang="ja">湯呑二客と皿一枚の揃いです。</p><p class="en">Two cups and one plate, made as a set.</p>
<p lang="ja">湯呑の一客は、皿の口に収まります。</p><p class="en">One cup sits in the opening of the plate.</p>
<dl><dt><span lang="ja">内容</span> Contents</dt><dd><span lang="ja">湯呑 二客、皿 一枚</span><br>Two cups, one plate</dd>
<dt><span lang="ja">素材</span> Material</dt><dd><span lang="ja">赤土、金属</span><br>Red clay, metal</dd>
<dt><span lang="ja">寸法</span> Size</dt><dd><span lang="ja">湯呑</span> Cup: 63 × 80 mm<br><span lang="ja">皿</span> Plate: 200 × 20 mm</dd>
<dt><span lang="ja">価格</span> Price</dt><dd><span lang="ja">お問い合わせください</span><br>Price on request</dd></dl>
<button data-buy><span lang="ja">注文する</span> Order</button></div></main></div>`},
'www.tetsuen.jp/company':{title:'会社案内 Company - 鉄円 TETSUEN',html:teHead('company')+`
<section class="co"><img src="assets/tetsuen-detail.jpg" alt="Close view of the red clay cup in its plate">
<div class="tag"><h2 lang="ja">鉄は、円を描く。</h2><h3>Metal moves in circles.</h3></div>
<div class="two"><h2><span lang="ja">会社概要</span><small>Company profile</small></h2>
<dl><dt><span lang="ja">会社名</span> Name</dt><dd><span lang="ja">株式会社 鉄円</span><br>TETSUEN Co., Ltd.</dd>
<dt><span lang="ja">創業</span> Founded</dt><dd><span lang="ja">大正十五年</span><br>1926</dd>
<dt><span lang="ja">所在地</span> Location</dt><dd><span lang="ja">愛知県常滑市</span><br>Tokoname, Aichi, Japan</dd>
<dt><span lang="ja">事業内容</span> Business</dt><dd><span lang="ja">陶器および金属製食器の製造、販売</span><br>Making and selling clay and metal tableware</dd></dl></div></section></div>`},
'www.tetsuen.jp/contact':{title:'お問い合わせ Contact - 鉄円 TETSUEN',html:teHead('contact')+`
<section class="co"><div class="two"><div><h2 lang="ja">お問い合わせ</h2><h3>Contact</h3><p lang="ja">下記の項目をご記入ください。</p><p class="en">Please fill in the fields below.</p></div>
<form data-contact autocomplete="off">
<label for="te-n"><span lang="ja">お名前</span> Name</label><input id="te-n" required>
<label for="te-e"><span lang="ja">メールアドレス</span> Email</label><input id="te-e" type="email" required>
<label for="te-p"><span lang="ja">電話番号</span> Phone number</label><input id="te-p" type="tel">
<label for="te-a"><span lang="ja">ご住所</span> Address</label><input id="te-a">
<label for="te-s"><span lang="ja">お問い合わせ項目</span> Subject</label><select id="te-s"><option>商品について Products</option><option>ご注文について Orders</option><option>お取引について Business</option><option>その他 Other</option></select>
<label for="te-m"><span lang="ja">お問い合わせ内容</span> Message</label><textarea id="te-m" rows="6" required></textarea>
<button><span lang="ja">送信する</span> Send</button></form></div></section></div>`},
'www.falmet.com':{title:'FALMET',html:haPage('',`<h1 class="nm"><a href="#" data-go="www.falmet.com/footwear">FALMET</a></h1>`)},
'www.falmet.com/footwear':{title:'FALMET - Footwear',html:haPage('footwear',`<figure>${pic('Draped shoe, side view','assets/falmet-side.jpg')}${pic('Draped shoe, from above','assets/falmet-above.jpg')}<figcaption><b>Draped shoe</b><span>Upper draped by hand. Metal eyelets. One continuous lace.</span><span>Price on request</span><button data-buy>Order</button></figcaption></figure>`)},
'www.falmet.com/contact':{title:'FALMET - Contact',html:haPage('contact',`<form data-contact autocomplete="off">
${[['n','Name','text',1],['e','Email','email',1],['p','Phone number','tel',0],['a','Address','text',0]].map(([k,l,t,r])=>`<label for="ha-${k}">${l}</label><input id="ha-${k}" type="${t}"${r?' required':''}>`).join('')}
<label for="ha-m">Message</label><textarea id="ha-m" rows="3" required></textarea><button>Send</button></form>`)},
'www.falmet.com/legal':{title:'FALMET - Legal notice',html:haPage('legal',`<p class="lg">All names, forms and images on this website belong to FALMET.<br>No part may be reproduced.</p>`)},
'www.ablage.de':{title:'ABLAGE',html:abPage('',`<a class="hero" href="#" data-go="www.ablage.de/clothing" aria-label="Clothing"><img src="assets/ablage-1.jpg" alt=""></a>
<div class="duo">${['assets/ablage-2.jpg','assets/ablage-3.jpg'].map(p=>`<a href="#" data-go="www.ablage.de/clothing" aria-label="Clothing"><img src="${p}" alt=""></a>`).join('')}</div>`)},
'www.ablage.de/clothing':{title:'Clothing - ABLAGE',html:abPage('clothing',`<ul class="grid">${AB_VIEWS.map(([v,p])=>`<li><a href="#" data-go="www.ablage.de/sweatshirt">${abPic(v,p)}<span>A01_SW | ${v}</span></a></li>`).join('')}</ul>`)},
'www.ablage.de/sweatshirt':{title:'Sweatshirt - ABLAGE',html:abPage('clothing',`<div class="item"><div>${AB_VIEWS.map(([v,p])=>abPic(v,p)).join('')}</div><section><h2>A01_SW</h2><p>Sweatshirt</p><p>Graphics stitched on.</p><p>Price on request</p><button data-buy>Order</button></section></div>`)},
'www.ablage.de/contact':{title:'Contact - ABLAGE',html:abPage('contact',`<form data-contact autocomplete="off">${[['n','Name','text',1],['e','Email','email',1],['p','Phone number','tel',0],['a','Address','text',0]].map(([k,l,t,r])=>`<label for="ab-${k}">${l}</label><input id="ab-${k}" type="${t}"${r?' required':''}>`).join('')}
<label for="ab-m">Message</label><textarea id="ab-m" rows="4" required></textarea><button>Send</button></form>`)}
};
