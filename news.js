/* NEWS. Headlines are made automatically from the lines below, in English and Japanese.
   Every visitor sees the same news at the same time, because it is worked out from the clock.

   HOW TO WRITE A STORY: four lines (and a photo line if you like), then an empty line.
     English headline / English text / Japanese headline / Japanese text
   {city} {city2} {co} {food} {item} {animal} {team} {team2} {wcity} {shop} {event} pick something from the lists.
   {20-90} picks a number. Use the same {20-90} in all four lines to get the same number.
   In business stories: {co} {dir} {pc} {price} {idx} {idir} {ipc} come from the Stocks app, so they are true to it. */
const NEWS={
name:'Korpai News', full:'Korpai News Station', url:'korpainews.ces', logo:'assets/korpai-news-logo.svg',
everyMinutes:10,        /* about one new story every 10 minutes. Bigger number = slower */
outlets:['Korpai News'],      /* who the stories are credited to */

/* PHOTOS for the automatic stories: name:'file'. To use one, add a fifth line to a story, like  photo: clock
   photo: street/alley picks one of the two. photo: {animal} uses the photo with that animal's name, if there is one.
   The photos come from Wikimedia Commons, where their photographers released them as CC0 (free to use, no credit needed). */
photos:{train:'assets/news/train.webp',clock:'assets/news/clock.webp',bench:'assets/news/bench.webp',power:'assets/news/power.webp',library:'assets/news/library.webp',cafe:'assets/news/cafe.webp',bridge:'assets/news/bridge.webp',boat:'assets/news/boat.webp',theatre:'assets/news/theatre.webp',office:'assets/news/office.webp',meeting:'assets/news/meeting.webp',concert:'assets/news/concert.webp',museum:'assets/news/museum.webp',mic:'assets/news/mic.webp',pitch:'assets/news/pitch.webp',track:'assets/news/track.webp',pool:'assets/news/pool.webp',moon:'assets/news/moon.webp',stars:'assets/news/stars.webp',room:'assets/news/room.webp',chair:'assets/news/chair.webp',street:'assets/news/street.webp',alley:'assets/news/alley.webp',tabby:'assets/news/tabby.webp',cat:'assets/news/cat.webp',dog:'assets/news/dog.webp',goat:'assets/news/goat.webp',duck:'assets/news/duck.webp',
 umbrellas:'assets/news/umbrella.webp',bakery:'assets/news/bread.webp'},

/* STORY NEWS for a collection. Empty until you need it. It appears at the time you give and stays at the top until `until`.
   Example:
   {at:'2027-03-01 21:00', until:'2027-03-08 21:00', cat:'business',
    en:['Headline','Text of the story.'], ja:['見出し','本文。'], img:'assets/photo.jpg'}, */
story:[],

tabs:{top:['Top','主要'],korpai:['Korpai','コルパイ'],world:['World','国際'],business:['Business','経済'],fun:['Entertainment','エンタメ'],sport:['Sports','スポーツ'],tech:['Tech','IT・科学'],life:['Life','ライフ']},

/* The small adverts at the side. [picture, English, Japanese, address] */
ads:[
['assets/name-one.webp','Staples. ¥880.','ステープル 880円','www.name.co.jp'],
['assets/tetsuen-hero.jpg','Metal moves in circles.','鉄は、円を描く。','www.tetsuen.jp'],
['assets/luigi-cut.jpg','Low table T01','ローテーブル T01','www.luigibanucci.it/t01'],
['assets/falmet-side.jpg','FALMET footwear','FALMET フットウェア','www.falmet.com']
],

lists:{
city:[['Korshin','コルシン'],['Meza','メザ'],['Oriku','オリク'],['Nodova','ノドヴァ'],['Temanu','テマヌ'],['Kossa','コッサ'],['Pedashi','ペダシ']],
team:[['Korshin','コルシン'],['Meza','メザ'],['Oriku','オリク'],['Nodova','ノドヴァ'],['Temanu','テマヌ'],['Kossa','コッサ'],['Pedashi','ペダシ']],
wcity:[['Toronto','トロント'],['Paris','パリ'],['London','ロンドン'],['Milan','ミラノ'],['Tokyo','東京']],
food:[['curry bread','カレーパン'],['cold noodles','冷麺'],['rice balls','おにぎり'],['lemon cake','レモンケーキ'],['fried squid','イカフライ'],['potato croquettes','コロッケ'],['bean soup','豆のスープ'],['custard buns','クリームパン']],
item:[['umbrellas','傘'],['single gloves','片方だけの手袋'],['lunch boxes','弁当箱'],['house keys','家の鍵'],['reading glasses','老眼鏡'],['water bottles','水筒'],['phone chargers','充電器']],
animal:[['cat','猫'],['goat','ヤギ'],['duck','カモ'],['tortoise','カメ'],['dog','犬'],['heron','サギ'],['pony','ポニー']],
shop:[['bakery','パン屋'],['bookshop','書店'],['barber shop','理髪店'],['hardware shop','金物店'],['public bath','銭湯'],['noodle shop','麺店'],['clock repair shop','時計修理店']],
event:[['film festival','映画祭'],['jazz weekend','ジャズ祭'],['lantern night','灯籠祭り'],['book fair','ブックフェア'],['food market','フードマーケット'],['flower show','花の展覧会']]
},

stories:{
korpai:`
{city} trains back to normal after 3-minute delay
Trains in {city} were up to three minutes late this morning because of a stuck door. The operator apologised twice and handed out {120-900} delay slips.
{city}の電車 3分遅れで謝罪
今朝、{city}でドアの不具合により電車に最大3分の遅れが出た。運行会社は2度謝罪し、遅延証明書{120-900}枚を配った。
photo: train

Lost {item} pile up at {city} station
Staff at {city} station are looking after {120-900} {item}. Anyone who recognises theirs has until the end of the month.
{city}駅 {item}の忘れ物が山積み
{city}駅で{item}の忘れ物が{120-900}点に達した。保管は今月末まで。心当たりのある人は窓口へ。
photo: {item}

{animal} stops traffic in {city} for {11-48} minutes
A {animal} sat down at a crossing in {city} and would not move for {11-48} minutes. Drivers turned off their engines and waited. No one was hurt.
{city}で{animal}が道路に 車列{11-48}分停止
{city}の交差点に{animal}が座り込み、車が{11-48}分にわたり動けなくなった。運転手らはエンジンを切って待った。けが人はいない。
photo: {animal}

{city} to replace every street clock
The city says {20-90} public clocks will be replaced because no two of them agree. Work starts on the one that is furthest ahead.
{city} 街の時計をすべて交換へ
市内の公共時計{20-90}台の時刻がそろわないため、すべて交換する。最も進んでいる時計から作業を始める。
photo: clock

Residents divided over new bench in {city}
A new bench in {city} faces a wall. Some residents want it turned round. Others say it is the best seat in the city.
{city}の新ベンチ 向きめぐり賛否
{city}に設置された新しいベンチが壁を向いている。向きを変えるべきだという声がある一方、「街で一番落ち着く」という人もいる。
photo: bench

{city} {shop} closes after {31-94} years
The owner said it was time to sleep in. Customers queued on the last day and the shelves were empty by noon.
{city}の{shop} {31-94}年の歴史に幕
店主は「そろそろ朝寝坊がしたい」と話した。最終日は列ができ、昼前に売り切れた。
photo: {shop}

Power restored to {city} after short blackout
About {1200-9800} homes in {city} lost power for {11-48} minutes. The cause was a balloon on a power line.
{city}で一時停電 {1200-9800}戸 すでに復旧
{city}で約{1200-9800}戸が{11-48}分間停電した。電線に風船が引っかかったのが原因。すでに復旧している。
photo: power

{city} and {city2} argue over who has the longest queue
Both cities say they have the longest lunch queue in the country. Officials from a third city will measure them.
最長の行列はどこ {city}と{city2}が主張
昼の行列が国内で最も長いのは自分たちだと、{city}と{city2}がともに主張している。第三の市の職員が計測する。

Bus route {11-48} in {city} gets one more stop
The new stop is 90 metres from the old one. Passengers asked for it for {11-29} years.
{city} {11-48}番バスに新停留所
新しい停留所は隣から90メートル。利用者が{11-29}年にわたり求めていた。

{city} library gets book back {31-94} years late
The book came in an envelope with no name and a note saying sorry. The library will not charge a fine.
{city}の図書館 {31-94}年ぶりに本が返却
差出人のない封筒に、おわびのメモとともに入っていた。図書館は延滞料を求めない方針。
photo: library
`,

world:`
{wcity} café opens for one hour a day
The owner says one good hour is enough. The queue starts two hours before.
{wcity}のカフェ 営業は1日1時間
店主は「良い1時間があれば十分」と話す。開店の2時間前から列ができる。
photo: cafe

{animal} travels six stops on {wcity} underground
Passengers made room. The {animal} got off by itself and has not been seen since.
{wcity}の地下鉄に{animal} 6駅乗車
乗客は席を譲った。{animal}は自分で降り、その後の行方は分かっていない。
photo: {animal}

Collector in {wcity} owns {1200-9800} {item}
None of them match. The collector is looking for somewhere bigger to live.
{wcity}の収集家 {item}を{1200-9800}点所有
同じものは一つもない。収集家は広い家を探している。

World record for {food} falls in {wcity}
Cooks made a portion weighing {120-900} kilograms. It was gone in {11-48} minutes.
{wcity}で{food}の世界記録
重さ{120-900}キロの一皿が作られ、{11-48}分でなくなった。

{wcity} painter finishes wall after {11-29} years
The wall is one colour. The painter says it is finally the right one.
{wcity}の画家 {11-29}年かけ壁を完成
壁は一色。画家は「ようやく正しい色になった」と話した。

{wcity} bridge closed for cleaning, found to be green
The bridge had been grey for as long as anyone could remember. The city has not decided whether to keep it green.
{wcity}の橋 清掃したら緑色だった
長年灰色だと思われていた橋が、清掃で緑色と判明した。市は色を残すか決めていない。
photo: bridge

Wrong statue stood in {wcity} square for {31-94} years
The mistake was noticed by a school group. The statue will stay because people are used to it.
{wcity}の広場 {31-94}年間別人の像
見学の児童が間違いに気づいた。市民が見慣れているため、像はそのまま残す。

Ferry in {wcity} leaves on time, without the captain
The boat was tied up again two minutes later. The captain was buying {food}.
{wcity}の渡し船 船長を乗せず定刻出発
船は2分後に戻された。船長は{food}を買っていた。
photo: boat

{wcity} theatre sells every seat for a play with no actors
The stage has one chair. Reviews have been very good.
{wcity}の劇場 俳優のいない舞台が完売
舞台には椅子が一脚。評判は上々だという。
photo: theatre

{wcity} tower lift stops between floors for {11-48} minutes
Everyone inside was fine. Two of them have agreed to have dinner.
{wcity}のタワー エレベーター{11-48}分停止
乗っていた人は全員無事。うち2人は夕食の約束をした。
`,

business:`
{co} {dir} {pc}% in Tokyo
Shares in {co} were at ¥{price}, a move of {pc}% on the day. The company did not comment.
{co}株 {pc}%{dir}
東京市場で{co}の株価は{price}円、前日比{pc}%の{dir}となった。会社はコメントしていない。

Tokyo 225 {idir} {ipc}%, stands at {idx}
The index stood at {idx}. Traders said it had been a long day, as they usually do.
東京225 {ipc}%{idir} {idx}
指数は{idx}。市場関係者は「長い一日だった」といつも通り話した。

{co} moves head office across the road
Staff carried their own chairs. The company says the new building has better light in the morning.
{co} 本社を道の向かいに移転
社員は自分の椅子を運んだ。新社屋は朝の光が良いという。
photo: office

{co} to cut meetings by {20-90}%
The plan was agreed after {11-29} meetings. It starts next month.
{co} 会議を{20-90}%削減へ
方針は{11-29}回の会議を経て決まった。来月から始める。
photo: meeting

{co} recalls {1200-9800} products over wrong screw
The screw works but is the wrong one. Customers can ask for the right screw free of charge.
{co} ねじ違いで{1200-9800}個を回収
使用に問題はないが、本来と違うねじだった。希望者には正しいねじを無料で送る。

{co} names new president, the third this year
The new president said he hopes to stay longer than the last one. Shares were at ¥{price}.
{co} 新社長を発表 今年3人目
新社長は「前任より長く続けたい」と話した。株価は{price}円。

{co} and {co2} deny merger talks
Both companies sent out the same statement with the same spelling mistake.
{co}と{co2} 合併報道を否定
両社は同じ誤字のある同じ声明を出した。

Price of {food} up again in {city}
Shops in {city} raised prices by about {3-9}%. Portions are the same size, they say.
{city}で{food}また値上げ
{city}の店が約{3-9}%値上げした。量は変わらないとしている。

{co} gives staff an extra day off to rest from holidays
About {120-900} staff can use it straight after a long weekend. Managers were surprised it took this long.
{co} 休み疲れ用の休暇を導入
約{120-900}人の社員が連休明けに使える。管理職からは「今までなかったのが不思議」との声。

{co} opens first shop in {city}
The first customer waited since 5 a.m. and bought nothing. He said he was just looking.
{co} {city}に初出店
最初の客は午前5時から並び、何も買わなかった。「見に来ただけ」という。
`,

fun:`
{city} {event} sells out in {11-48} minutes
Organisers will add one more day. They ask people to check their tickets, because there are two dates now.
{city}の{event} {11-48}分で完売
主催者は1日追加すると発表した。日付が2種類あるため、券の確認を呼びかけている。

Drama finale watched by {20-44}% of homes
Viewers are still arguing about the last scene. The writer says it was just a door.
ドラマ最終回 視聴率{20-44}%
最後の場面をめぐり議論が続いている。脚本家は「ただのドアです」と話した。

Singer stops concert in {city} to find lost ring
{1200-9800} people looked under their seats. The ring was in the singer's pocket.
{city}の公演中断 歌手の指輪探し
観客{1200-9800}人が座席の下を探した。指輪は歌手のポケットにあった。
photo: concert

Quiz show gives the wrong answer for {3-9} weeks
Nobody noticed until a {shop} owner in {city} wrote in. She will be invited as a guest.
クイズ番組 {3-9}週間誤った正解を放送
{city}の{shop}の店主が手紙で指摘するまで誰も気づかなかった。店主はゲストとして招かれる。

Band from {city} back after {11-29} years
The four members had been living on the same street. They will play three nights.
{city}のバンド {11-29}年ぶり再結成
4人はずっと同じ通りに住んでいた。公演は3夜。

{animal} steals scene in new film
The {animal} was not in the script. The director kept it in and cut an actor.
新作映画 {animal}が主役を食う
台本にない{animal}が映り込んだ。監督はそのまま残し、俳優の場面を削った。
photo: {animal}

{city} museum hangs painting the right way up
It had been on its side for {3-9} years. Visitors say they liked it better before.
{city}の美術館 絵の向きを修正
{3-9}年間、横向きに飾られていた。来館者からは「前の方が良かった」との声も。
photo: museum

Radio host in {city} falls asleep on air
The silence lasted {3-9} minutes and got the best ratings of the week.
{city}のラジオ司会者 放送中に居眠り
無音は{3-9}分続き、その週で最も聴かれた。
photo: mic

Comic ends after {120-900} chapters
The last page is blank. The publisher says it is not a printing mistake.
長寿漫画 {120-900}話で完結
最後のページは白紙。出版社は「印刷ミスではない」と説明した。

{event} in {city} moves indoors
Organisers found a hall at the last minute. The echo was described as interesting.
{city}の{event} 屋内開催に変更
主催者は直前に会場を確保した。音の響きは「興味深い」と評された。
`,

sport:`
{team} beat {team2} {3-5}-{0-2}
{team} scored early and stayed in front. {team2} had more of the ball and nothing to show for it.
{team} {3-5}-{0-2}で{team2}に勝利
{team}が序盤に先制し、逃げ切った。{team2}は押し込みながらも得点につなげられなかった。
photo: pitch

{team} and {team2} draw {1-3}-{1-3}
Both goalkeepers were named player of the match. They shared the trophy on the bus.
{team}と{team2} {1-3}-{1-3}引き分け
両チームのGKがそろって最優秀選手に選ばれた。トロフィーは分け合うという。

{team} fan walks to away game in {team2}
It took {11-29} hours. He arrived at half-time and got a lift home.
{team}サポーター 敵地{team2}まで徒歩で観戦
{11-29}時間かけて歩き、着いたのはハーフタイム。帰りは車で送ってもらった。

{team} coach says sorry for celebrating too early
The other side scored twice after the coach began to dance. {team} finished level.
{team}監督 早すぎた喜びを謝罪
監督が踊り始めた後に2失点し、{team}は引き分けに終わった。

Marathon in {city} 400 metres too long
{1200-9800} runners finished. Organisers will take a little off everyone's time.
{city}マラソン 400メートル長かった
{1200-9800}人が完走した。主催者は全員の記録を少し縮めるとしている。
photo: track

{team} extend winning run to {4-11}
The captain put it down to {food} before every game. The cook has signed a new contract.
{team} {4-11}連勝
主将は試合前の{food}のおかげだと話した。料理人は契約を延長した。

{team2} lose {4-11} in a row
The manager said the mood in the team was excellent.
{team2} {4-11}連敗
監督は「チームの雰囲気は最高」と話した。

{animal} on the pitch stops {team} match
Play stopped for {11-29} minutes. The {animal} got the loudest cheer of the night.
{team}の試合に{animal}乱入
試合は{11-29}分中断した。この日一番の歓声は{animal}に送られた。
photo: {animal}

Age {61-88} and still swimming in {city}
She swims every morning before the pool opens. She has her own key.
{city}で毎朝水泳 {61-88}歳
プールが開く前に毎朝泳ぐ。合鍵を持っているという。
photo: pool

{team} sign striker by mistake
The club meant to sign his brother. He scored twice in his first game and will stay.
{team} 人違いでFW獲得
本来は弟を獲得する予定だった。初戦で2得点を挙げ、残留が決まった。
`,

tech:`
Chai down for {11-48} minutes, people talk to each other
The service came back in the afternoon. Some users said they had a nice time.
Chaiが{11-48}分停止 利用者同士が会話
午後に復旧した。「楽しかった」という利用者もいた。

CCTube tests button that stops the next video
The button stops the next video from starting by itself. In tests, people slept {11-48} minutes longer.
CCTube 次の動画を止めるボタンを試験
次の動画が自動で始まらないようにする機能。試験では睡眠が{11-48}分延びた。

CO-OP update takes {3-9} hours, changes one icon
Users were asked not to turn off their computers. The icon is slightly bluer.
CO-OPの更新 {3-9}時間かけ変更はアイコン1つ
利用者は電源を切らないよう求められた。アイコンは少し青くなった。

Researchers find {animal} can count to {3-9}
It stops there and walks away. The team does not know if it could go on.
{animal}が{3-9}まで数えると判明
そこでやめて立ち去るという。続けられるのかは分かっていない。
photo: {animal}

Most common password in {city} revealed
It is the name of the city. {20-90}% of people who were told did not change it.
{city}で最も多いパスワードが判明
市の名前だった。指摘を受けた人の{20-90}%は変更しなかった。

Robot cleaner from {city} found in {city2}
It had been missing for {11-29} days. The battery was full.
{city}の掃除ロボット {city2}で見つかる
{11-29}日間行方が分からなかった。電池は満タンだった。

New stain on the moon is a mark on the lens
The observatory near {city} said the discovery had been exciting for {11-29} hours.
月に新たな染み 実はレンズの汚れ
{city}近郊の天文台は「{11-29}時間は興奮した」と話した。
photo: moon

Printer in {city} office works first time
Staff took photographs. An engineer has been asked to find out why.
{city}の会社 プリンターが一度で動く
社員は写真を撮った。原因を調べるため技術者が呼ばれた。

Study: people look at their phone {120-280} times a day
The person who counted looked {20-90} times while counting.
スマホを見る回数 1日{120-280}回 調査
数えていた担当者も、その間に{20-90}回見ていた。

Small comet will pass on a weekday
It can be seen for {11-29} minutes before sunrise. It will be back in {120-900} years.
小さな彗星 平日に接近
日の出前の{11-29}分間見える。次に来るのは{120-900}年後。
photo: stars
`,

life:`
How to keep {food} fresh until tomorrow
Wrap it, cool it and hide it. The third step matters most if you live with other people.
{food}を明日までおいしく保つ方法
包む、冷やす、隠す。同居人がいる場合は3つ目が最も大切だという。

{20-90}% of people say hello to cats
Only {3-9}% say they get an answer. Most say they will carry on.
猫にあいさつする人 {20-90}%
返事があると答えたのは{3-9}%。多くは「続ける」と答えた。
photo: tabby

{city} {shop} has a three-week waiting list
The owner works alone and does not answer the phone. A letter is best.
{city}の{shop} 3週間待ち
店主は一人で営み、電話には出ない。手紙が確実だという。
photo: {shop}

Doing nothing for {11-29} minutes is harder than it looks
In a test in {city}, most people gave up and tidied something.
何もしない{11-29}分 意外に難しい
{city}で行った実験では、多くの人が途中で何かを片付け始めた。
photo: room

Recipe: {food} for people who are tired
Four steps and one pan. The last step is to sit down.
レシピ 疲れた日の{food}
4工程でフライパン一つ。最後の工程は「座る」。

The {item} everyone is buying in {city}
Shops in {city} sold {120-900} in a week. Nobody can say who started it.
{city}で{item}が売れている理由
{city}の店では1週間で{120-900}点が売れた。誰が始めたのかは分かっていない。

{city} block eats dinner together every Thursday
It began when someone cooked too much. {20-90} people came last week.
{city}の集合住宅 木曜は全員で夕食
作りすぎたのがきっかけ。先週は{20-90}人が集まった。

Is your chair too low? Probably
An expert from {city} looked at {20-90} chairs. He stood for the whole interview.
あなたの椅子は低すぎるかも
{city}の専門家が{20-90}脚を調べた。取材中はずっと立っていた。
photo: chair

Letter arrives in {city} after {11-29} years
It was an invitation to lunch. The two are now planning one.
{city}に{11-29}年遅れの手紙
内容は昼食の誘いだった。2人は改めて食事をする予定だ。

Walk of the week: the back streets of {city}
Allow {31-58} minutes, or longer if you meet the {animal}.
今週の散歩道 {city}の裏通り
所要{31-58}分。{animal}に会うともう少しかかる。
photo: street/alley
`
}};
