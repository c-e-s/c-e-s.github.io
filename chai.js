/* CHAI. The live feed. Everything you can edit is in this file.

   One line = one post. Add, change or delete lines freely.
   The headings decide when a line can appear, using the visitor's own clock:
   any = always, then morning, noon, evening, night, late (midnight to 5), monday, friday, weekend,
   winter, spring, summer, autumn. */
const CHAI={
name:'Chai', url:'chai.ces',
keep:20,          /* posts on screen. The oldest one disappears when a new one arrives. */
every:[5,20],     /* seconds between new posts, shortest and longest */

/* STORY POSTS for a new collection. Write one post per line in en and ja (you can add fr, es, ko and so on the same way), then change on to true.
   oneIn:15 means about 1 post in 15 is a story post. Change on back to false to stop them. */
story:{on:false, oneIn:15, en:`
`, ja:`
`},

en:{
any:`
why is it always the day i wash my car
i have said "no worries" four times today and there were so many worries
my neighbour is learning the trumpet. he is not learning it well
just walked into a room and completely forgot who i am
i think my plant is faking it
told my boss i had a hard stop at 5. the hard stop is soup
nobody warned me being an adult is mostly cleaning the same cup
my phone is at 4% and so am i
the guy next to me on the train is eating a whole cucumber. just holding it. respect
i need a holiday from planning this holiday
accidentally waved back at someone who was not waving at me. moving cities
bought a book about procrastination. you know how this ends
genuinely who is buying the blue yoghurt
does anyone else practise phone calls before making them
it is raining sideways. i did not know it could do that here
umbrella count this year: bought 5, own 0
weather app says sunny. the window disagrees
that wind just stole my receipt and honestly keep it
i'm not late i'm building suspense
my mum just discovered voice messages. pray for me
my dad texts like he's paying per letter
cat knocked a full glass of water on my laptop and then looked at ME
dog has learned the word "walk" in three languages
i've been calling my coworker the wrong name for 8 months and now it's too late
there are two types of people and both of them are in front of me in this queue
self checkout just told me to seek help
ordered a small. this is a bucket
tried cooking without the recipe. there is a smell
ok the trick with rice is you leave it ALONE
hot take: cold pizza is better
i made bread. it's a weapon
someone in this office microwaves fish and i will find them
burnt my tongue at 9am so the day is basically over
if you put the milk in first we can't be friends
what a goal. WHAT a goal
i can't watch penalties i'm in the kitchen
ref needs his eyes checked i'm being serious
we always do this. 2 up and then we just forget how to play
i don't even support them and i'm shaking
ran 5k today. nobody asked but i need you to know
knees: no. me: one more set. knees: NO
signed up for the gym again. see you all in march
went bouldering once and now i can't open jars
new personal best: 11 snoozes
my hairdresser said "trust me" and i did
got a haircut and nobody has noticed. 3 days now
i own 40 tshirts and wear 3
these jeans were a mistake in the shop and they're a mistake now
anyone know how to get red wine out of a white ceiling
the lift is broken again so i guess i'm an athlete
my landlord just replied "ok 👍" to a question with two options
moved the sofa 10cm to the left and my life has changed
found money in my coat. past me is my best friend
unsubscribed from one newsletter and got three emails about it
the printer knows when you're in a hurry
"quick call?" it was not
this meeting has a meeting before it
if one more person says circle back
replied "sounds good!" to something that did not sound good
logged in to do one thing. it has been 2 hours. i did not do the thing
just spent 20 minutes looking for the glasses on my face
i love when a song you forgot comes on and your whole body remembers
third time listening to the same song on this walk. no notes
who gave this pigeon so much confidence
saw a dog in a raincoat. that's it that's the post
an old man on the bench just said "lovely day for it" and didn't say for what
bus driver waited for me. cried a bit
train delayed because of "a situation"
finally saw that film everyone talks about. it's fine??
2 episodes in and i already hate the brother
no spoilers but WHAT
my sister named her baby what i was going to name my cat
she said she's 5 min away. she is in the shower
ok but why do we all stop talking when the plane takes off
i'd be so powerful if i drank water
did everyone just learn how taxes work without telling me
happy birthday to me i guess. 27 feels like 26 but with a back
sold my old bike today. weirdly emotional
learning guitar. my fingers would like to speak to a lawyer
`,
morning:`
alarm went off and i negotiated
morning. that's all i've got
coffee first, then opinions
why is it so bright
missed my stop because i was asleep standing up
made my bed so today already counts as a success
birds need to calm down it's 6am
good morning to everyone except the man with the leaf blower
breakfast was a handful of cereal over the sink
i will not be a morning person and you can't make me
`,
noon:`
is it lunch. can it be lunch
lunch was 11:15 today because i have no self control
everyone at work is eating the same salad and pretending
ate at my desk again. crumbs in the keyboard. it's fine
just had the best sandwich of my life and nobody was there to see it
half the day down. the worse half to go
`,
evening:`
home. shoes off. that's the whole plan
what are we all having for dinner i need to copy someone
the sky is doing something right now go look
dinner is toast. dinner is often toast
rush hour train and i have someone's elbow in my soul
going for one drink
`,
night:`
one more episode
just remembered something embarrassing from 2014. goodnight
why am i only ever productive at 11pm
washing machine is singing. i have to get up. i can't
going to bed early tonight (lie)
phone down in 5 min
`,
late:`
why am i awake
3am and i'm reading about how lighthouses work
the fridge is so loud at night
fell asleep at 9 and now it's the middle of the night and i'm a person again
everyone awake right now how are you actually
can hear someone's tv through the wall. good show i think
`,
monday:`
monday again?? we just had one
it is monday and someone has already said "happy monday"
nobody talk to me until wednesday
`,
friday:`
friday!!!! i have done nothing today and i'm proud
it's friday and my brain left at 2
any plans this weekend? mine is lying down
`,
weekend:`
slept until 11 and i'd do it again
did all my errands in one go. i am unstoppable
went out for milk, came back with a lamp
the weekend is two days long and that's a scandal
sunday feeling started at saturday lunchtime
`,
winter:`
so cold my teeth hurt
it's dark at 4:30. who approved this
wearing two pairs of socks and still losing
my nose has been running since november
can see my own breath INSIDE the flat
soup season and i will not be stopped
`,
spring:`
ok who turned on the pollen
first day without a coat. feel naked
everything's blooming and i'm sneezing at all of it
it was warm for one hour and the whole city sat on the grass
`,
summer:`
it's too hot to have bones
slept with a bag of frozen peas
the office aircon has two settings: off and arctic
ice cream for dinner. it's medicinal
mosquito in my room. only one of us is leaving
`,
autumn:`
big jacket weather. finally i can dress
stepped on a crunchy leaf. 10/10
hot drinks are back and so am i
it was summer on tuesday. what happened
`},

ja:{
any:`
傘さすか迷うくらいの雨がいちばん困る
洗濯物干した瞬間に降ってきた。もう信じない
天気予報、毎回ちょっとだけ外すのやめて
風が強すぎて前髪が終わった
コンビニ寄ったら買う予定のなかったものだけ買ってた
レジ前のお菓子に毎回負ける
自炊しようと思って買った野菜が静かに冷蔵庫で眠ってる
カレー作りすぎた。三日はカレー
ラーメン食べたあとに「明日から」って言うの何回目だろ
卵きれいに割れただけで今日はいい日
納豆のタレ、飛ばさずに開けられたことがない
電車で隣の人が寝てて肩が重い。起こせない
反対方向の電車に乗ってた。二駅気づかなかった
電車遅れてるのに誰も怒ってなくてみんな偉い
改札で残高不足。後ろの人ごめんなさい
乗り換え案内の「徒歩3分」は走った場合だと思う
うちの猫、高い方のごはんしか食べなくなった
猫が膝にいるので今日は何もできません
犬の散歩してたら犬より先に疲れた
隣の家の犬に覚えられた。うれしい
今の入ったでしょ!?
後半だけで寿命が縮んだ
勝ってるときに見るのやめると負ける気がして寝れない
応援してるチームが勝つとごはんがおいしい
審判どこ見てたの
久しぶりに走ったら500mで限界だった
筋肉痛が二日後に来た。そういうことか
ジムの会費だけ払い続けて半年
階段で息切れしたのは荷物のせいってことにしてる
「了解です」だけのメールに10分悩んでる
「お手すきの際に」って言われると急いじゃう
会議のための会議の資料つくってる
プリンター、急いでるときだけ紙詰まりする
電話の保留音がずっと頭に残ってる
上司の「一瞬いい?」は一瞬じゃない
今日何したか聞かれても説明できないけど疲れてる
パスワード変えろって言うから変えたら忘れた
メガネ探してたけどかけてた
部屋に来た理由を忘れて戻る、を三回やった
母からのLINE、スタンプだけで会話が成立してる
父がようやく絵文字を覚えた。全部に使う
実家から野菜が届いた。量がおかしい
美容院で「お任せで」って言える人になりたい
髪切ったのに誰も気づかない三日目
服はあるのに着る服がない
白い服の日に限って麺を選んでしまう
靴下が片方だけ増えていく現象なに
本屋に行くと読んでない本があるのにまた買う
映画館のポップコーン、始まる前に半分なくなる
最終回つらすぎて何も手につかない
推しが元気ならそれでいい
このイントロ聞くと高校の帰り道を思い出す
カラオケで一曲目に入れる曲だけが決まらない
ゲームは一日一時間って決めたの誰。守ってる人いる?
近所の小さい定食屋、いつも混んでてうれしいような困るような
知らない人に道聞かれて自信満々に逆を教えてしまった気がする
手を振られたと思って振り返したら後ろの人だった
エレベーターで一緒になった人とまた外で会うと気まずい
鳩が全然よけてくれない
ベンチのおじいさんに「いい天気だね」って言われてなんか泣きそうになった
財布に小銭が増えるとなんか負けた気分
ポイントカード出したときに限って期限切れ
掃除始めたら昔の写真出てきて終わった
模様替えしたら部屋が狭くなった
観葉植物、元気がないのか眠いのかわからない
水をたくさん飲んだので今日は健康
27歳になりました。とくに変わりません
ギター始めた。指が痛い。以上です
英語の勉強、一日目だけは完璧
写真撮るの忘れて食べ終わってから思い出す
隣の席の人のごはんの方がおいしそうに見える
誰かの「お疲れさま」で一日なんとかなる
`,
morning:`
おはよう。眠い
アラーム五個かけて六個目で起きた
満員電車、今日もよろしくお願いします
朝ごはん食べる人、本当に尊敬してる
布団が離してくれない
今日は早起きできたので優勝
朝の味噌汁ってなんであんなに効くんだろ
家出てから鍵閉めたか不安になって戻った。閉まってた
`,
noon:`
お昼なににしよう、で昼休みが終わりそう
今日の日替わり唐揚げだった。勝ち
コンビニのおにぎり、結局いつもツナマヨ
食べたら眠くなるのわかってたのに
お弁当作ったのに家に置いてきた
午後の会議、起きていられる自信がない
`,
evening:`
帰り道のカレーの匂い、どこの家ですか
今日の夕焼けすごい。みんな外見て
スーパーの半額シール待ってる人の目が本気
帰ってきた。靴下脱いだ。もう動かない
一杯だけって言って一杯だったことがない
定時で帰れた。外が明るい。なにこれ
`,
night:`
お風呂入るまでが長い
明日のこと考えたくないのでアイス食べます
寝る前のスマホやめたい(スマホで書いてる)
洗濯機回したの忘れてた。もう夜
あと一話だけ
今日も一日みんなえらかった
終電まだあると思ってる人、ないよ
`,
late:`
寝れない
こんな時間にお腹すいたらどうすればいいの
夜中の冷蔵庫の音、意外と大きい
起きてる人いる?
九時に寝たら変な時間に目が覚めた
深夜のコンビニってなんであんなに落ち着くんだろ
`,
monday:`
月曜日、もう来たの
月曜なので今日は生きてるだけで満点
週末の記憶がもうない
`,
friday:`
金曜日!!
花金とか言いつつ家で寝る
あと数時間で自由
`,
weekend:`
起きたら昼だった。最高
休みの日に限って早く目が覚める
掃除して買い物して一日終わった。えらい
日曜の夕方の気持ちに名前をつけてほしい
並んでまで食べるか迷って並んでる
`,
winter:`
寒すぎて布団から出る理由がない
手袋、片方だけなくす天才です
こたつに入ったら負け。負けました
静電気でドアノブがこわい
鍋の締めはうどん派です。異論は認めます
息が白い。部屋の中なのに
`,
spring:`
花粉、もう許してほしい
桜、気づいたら散ってた
上着いるのかいらないのか誰か決めて
春眠いのは春のせい
`,
summer:`
暑すぎて溶ける
駅まで歩いただけなのに一日分の汗
素麺しか食べてない一週間
蚊が一匹いる。今夜は寝れない
エアコンの設定温度で家族会議
`,
autumn:`
急に寒い。秋どこ
金木犀の匂いがした気がする
食欲の秋って言えば全部許される
さつまいもは何個食べてもいいって聞いた
`},

fr:{any:`
j'ai dit "j'arrive" et je suis encore en pyjama
le voisin perce un mur. depuis 2019 je crois
qui a fini le fromage. je veux des noms
ma plante est morte mais on fait comme si de rien n'était
le métro s'est arrêté et tout le monde a soupiré en même temps
j'ai acheté un parapluie donc il ne pleuvra plus jamais
la réunion aurait pu être un mail. le mail aurait pu être rien
mon chat me juge et il a raison
"on se fait un café bientôt" on sait tous que non
j'ai couru après le bus. le bus a gagné
encore une baguette finie avant d'arriver à la maison
quel but. mais quel but
je regarde la recette, je fais autre chose, je suis surpris du résultat
ma mère m'a appelé pour me dire qu'elle allait m'appeler
j'ai retrouvé 10 euros dans un manteau. je suis riche
le serveur a dit "bon appétit" j'ai dit "vous aussi"
trois jours que j'ai une chanson dans la tête et je connais que le refrain
j'ai rangé un truc dans un endroit sûr. je le reverrai jamais
pourquoi le chargeur est toujours trop court de 10 cm
il y a toujours quelqu'un qui parle au téléphone en haut-parleur dans le train
`,morning:`
le réveil a sonné et j'ai fait semblant de ne pas comprendre
pas de café, pas de personnalité
`,evening:`
on mange quoi ce soir (personne ne répond)
je suis rentré, j'ai enlevé mes chaussures, c'est fini pour aujourd'hui
`,late:`
pourquoi je pense à un truc gênant de 2012 à cette heure-ci
impossible de dormir, du coup je range les épices
`,monday:`
lundi. encore lui
`,friday:`
c'est vendredi laissez-moi tranquille
`,winter:`
il fait tellement froid que j'ai remis le pull par-dessus le pull
raclette ce soir, aucune autre info à partager
`,summer:`
il fait 34 et le ventilateur brasse de l'air chaud, merci à lui
`},

es:{any:`
dije "cinco minutos" hace cuarenta minutos
mi vecino ha descubierto el karaoke. ayuda
¿quién ha dejado el cartón de leche vacío en la nevera?
salí sin paraguas porque hacía sol. ya sabéis cómo sigue
mi madre: "no compres nada". también mi madre: tres bolsas llenas
he saludado a alguien que no me estaba saludando a mí
qué golazo, no tengo voz
el árbitro necesita gafas y unas vacaciones
empecé la dieta. terminé la dieta. todo bien
la tortilla con cebolla y no voy a discutirlo
me he comprado una planta. lo siento por ella
la reunión era de quince minutos. llevo una hora
mi gato ha tirado el vaso mirándome a los ojos
fui a por pan y volví con todo menos pan
llevo dos días cantando la misma canción y ni me gusta
el ascensor vuelve a estar roto, así que hoy toca deporte
mi abuela dice que estoy flaco. mi abuela es la mejor
escribí "jajaja" con la cara totalmente seria
no encuentro las gafas. las llevo puestas
qué bonito está el cielo ahora mismo, en serio, asomaos
`,morning:`
buenos días a todos menos al despertador
no me habléis antes del café
`,noon:`
¿ya es hora de comer? para mí sí
`,evening:`
una caña y a casa (mentira)
`,late:`
son las tres y estoy viendo vídeos de gente limpiando alfombras
¿por qué estoy despierto?
`,monday:`
lunes otra vez, qué poca originalidad
`,friday:`
viernes, por fin, te quiero
`,winter:`
hace un frío que no es normal
`,summer:`
me derrito. literal
siesta obligatoria con este calor
`},

ko:{any:`
우산 안 가져온 날만 비 와
다이어트는 내일부터. 어제도 이 말 했음
지하철에서 졸다가 두 정거장 지나침
배달 시키고 설거지 안 해서 행복하다
우리 고양이 또 키보드 위에서 잔다
회의하려고 회의하는 회의
엄마가 "밥 먹었어?" 세 번 물어봤다. 사랑이다
방금 골 진짜 미쳤다
이걸 지네
오늘 만 보 걸었음. 칭찬해줘
옷장은 꽉 찼는데 입을 옷이 없어
안경 찾았는데 쓰고 있었음
카페 왔는데 사람들 다 노트북 하고 있어서 나도 켰다
라면 하나만 끓인다는 게 두 개 끓임
엘리베이터 놓쳤는데 안에 있던 사람이랑 눈 마주침
알람 여섯 개 다 껐는데 기억이 없다
택배 온다고 해서 하루 종일 기다리는 중
충전기 꽂아놓고 콘센트는 안 꽂았네
노래방 가면 첫 곡이 제일 어려움
이 노래 들으면 고등학교 때 생각나
하늘 색깔 지금 예쁘다 다들 창문 봐
떡볶이는 언제 먹어도 맞는 말이야
`,morning:`
출근하기 싫다
아침에 일어난 나 자신 대단해
`,noon:`
점심 뭐 먹지가 오늘 제일 어려운 결정
`,evening:`
퇴근!!!
집에 오자마자 누웠다. 안 일어날 거야
`,night:`
야식 참는 중. 방금 졌다
`,late:`
잠이 안 와
새벽에 냉장고 소리 왜 이렇게 커
`,monday:`
월요일 누가 만들었어
`,friday:`
불금인데 집에 있음. 만족
`,winter:`
너무 추워서 이불 밖은 위험해
붕어빵 세 개에 얼마인지 그게 요즘 경제임
`,summer:`
너무 더워서 아무 생각이 안 나
`},

pt:{any:`
fui comprar uma coisa e voltei com doze. nenhuma era a coisa
o vizinho tá ouvindo a mesma música desde ontem e agora eu sei a letra
que golaço meu deus
falei "tô chegando" e ainda tô no banho
meu cachorro latiu pra própria sombra de novo
alguém mais ensaia antes de ligar pra alguém
esqueci o guarda-chuva e o céu percebeu
pão de queijo resolve 80% dos problemas
minha mãe mandou um áudio de 7 minutos. o resumo era "compra arroz"
a internet caiu e eu conheci minha família. gente boa
`,morning:`
bom dia só depois do café
`,late:`
três da manhã e eu pesquisando quanto vive uma tartaruga
`,monday:`
segunda-feira de novo, não acredito
`,friday:`
SEXTOU
`},

de:{any:`
ich wollte nur kurz in den Baumarkt. das war vor drei Stunden
der Zug hat Verspätung, weil der andere Zug Verspätung hat
mein Nachbar mäht den Rasen. bei Regen. Respekt
wer hat den letzten Kaffee genommen und keinen neuen gekocht
Brot von gestern ist auch Brot
was für ein Tor, ich hab den halben Block geweckt
habe "Mahlzeit" gesagt. bin jetzt offiziell alt
Termin für einen Termin bekommen
die Katze sitzt auf dem Paket, in dem das Katzenspielzeug ist
fünf Regenschirme gekauft, keiner ist noch bei mir
`,morning:`
vor dem ersten Kaffee bin ich nicht zuständig
`,evening:`
Feierabend. mehr muss man nicht sagen
`,late:`
warum bin ich wach und warum habe ich Hunger
`,winter:`
es ist 16 Uhr und stockdunkel
`},

it:{any:`
mia nonna dice che ho mangiato poco. ho preso il bis due volte
chi ha messo la panna nella carbonara. parliamone
ho detto "arrivo" dal divano
che gol, sto ancora urlando
il treno è in ritardo ma almeno siamo tutti arrabbiati insieme
ho comprato i biscotti per gli ospiti. gli ospiti sono io
il gatto ha deciso che la mia sedia è sua
ho parcheggiato al primo tentativo e nessuno mi ha visto
la pasta la butto quando arrivi, non prima
ho perso le chiavi. erano in mano
`,morning:`
buongiorno a chi ha già preso il caffè
`,evening:`
stasera non cucino. (ho cucinato)
`,late:`
non dormo e penso a una risposta che dovevo dare nel 2016
`,summer:`
fa troppo caldo anche per lamentarsi
`},

zh:{any:`
出門沒帶傘，馬上就下雨，天氣是不是在看我
說好只喝一杯，結果手搖飲買了三杯
貓又把杯子推下去了，還看著我
捷運上睡著，醒來已經過站
今天只想躺著，謝謝大家
這球也太扯了吧
開會開到忘記為什麼要開會
媽媽傳來早安圖，今天是蓮花
冰箱打開又關上，第四次了，還是沒有變出東西
減肥從明天開始，今天先吃鹽酥雞
剛剛對著陌生人揮手，想搬家
夜市走一圈，錢包變輕，肚子變重
`,morning:`
鬧鐘響了五次，我贏了四次
`,noon:`
午餐要吃什麼是每天最難的題目
`,late:`
為什麼越晚越清醒
`,monday:`
又是星期一，它都不會累嗎
`,winter:`
太冷了，棉被不放我走
`},

hi:{any:`
चाय के बिना दिन शुरू ही नहीं होता
बस पाँच मिनट बोला था, एक घंटा हो गया
छाता घर पर, बारिश सड़क पर, मैं बीच में
माँ ने पूछा खाना खाया? मैंने कहा हाँ। फिर भी परोस दिया
क्या छक्का मारा यार
ट्रैफिक में इतना बैठा हूँ कि अब यही मेरा घर है
पड़ोसी ने फिर ड्रिल चालू कर दी
चश्मा ढूँढ रहा था, नाक पर था
एक समोसा लेने गया था, छह ले आया
वाई-फाई गया तो पूरे परिवार से मुलाकात हो गई
`,morning:`
अलार्म बजा, मैंने अनसुना कर दिया
`,evening:`
शाम की चाय और थोड़ी गपशप, बस यही चाहिए
`,late:`
रात के तीन बजे हैं और भूख लगी है
`},

/* THE ACCOUNTS. name | handle | picture. All made up. Pictures: cat dog bowl hill moon flower ball cup fish sun person a (a = first letter) */
people:{en:`
mel | melmostly | person
Tom Ridley | tridley_ | hill
soupthoughts | soupthoughts | bowl
Priya N | priyanotpriya | flower
gaz | gazza_88x | ball
Hannah 🌿 | hannahgrowsbad | sun
dee | deedotdee | moon
Marcus B. | marcusbwrites | a
oh no its jo | ohnoitsjo | cat
Ellis | ellisonthebus | person
Big Len | biglen_fishing | fish
nour | nouronline | moon
Steph Carter-Lowe | stephcl | person
kev from work | kevfromwork | cup
Ana | anabananna | sun
rory | roryroryrorry | dog
Theo Lindqvist | theolindq | hill
bean | beanbeanbeann | bowl
Jules | julesinthecity_ | flower
C. Okafor | cokafor_ | a
wren | wrenwakesup | fish
not dave | notdave_tho | ball
`,ja:`
みか | mika_hirune | flower
たくや | takuya_teiji | person
しろ | shiro_no_neko | cat
ゆい | yui_yui_yuii | moon
けんじ@減量中 | kenji_genryo | bowl
なお | nao_norikae | person
もち | mochi_yaketa | sun
さとう | satou_desu_yo | a
はるか | haruka_koucha | cup
りょう | ryo_hashiranai | ball
まめ柴と私 | mameshiba_to | dog
あおい | aoi_sora_mita | hill
おかゆ | okayu_san_ | bowl
ひろ | hiro_shuden | moon
小林 | kobayashi_hiru | person
えび | ebi_ebi_ten | fish
ななこ | nanako_nemui | flower
経理のたなか | keiri_tanaka | cup
ぽんず | ponzu_kakesugi | cat
そら | sora_kasanai | sun
ゆうと | yuto_hosokunai | ball
まつもと | matsumoto_niwa | hill
`,fr:`
Camille | camille_enretard | sun
Jérôme | jerome_du_3e | person
léa | leaboitducafe | cup
Mamie Odile | mamie_odile | flower
Bastien R. | bastien_rr | ball
chat de gouttière | chatdegouttiere_ | cat
Inès | ines_pasdispo | moon
Théo | theo_baguette | hill
`,es:`
Lucía | lucia_sinparaguas | sun
Paco | paco_elde2b | person
Marta 🌵 | marta_cactus | flower
Nacho | nacho_tarde | ball
la abuela Pili | abuelapili_ | cup
Diego | diegoalas3am | moon
Carmen R | carmenr_casi | a
Javi | javi_ynada | dog
`,ko:`
민지 | minji_jolryeo | moon
준호 | junho_toegeun | person
떡볶이러버 | tteok_every_day | bowl
수아 | sua_haneul | sun
냥집사 | nyang_jipsa_ | cat
현우 | hyunwoo_goal | ball
지은 | jieun_coffee2 | cup
하늘 | haneul_bwa | hill
`,pt:`
Bia | bia_atrasada | sun
Seu Jorge Luiz | seujorgeluiz_ | fish
Rafa | rafa_noonibus | dog
Duda | duda_cafe3x | cup
`,de:`
Lena | lena_imzug | person
Uwe | uwe_baumarkt | hill
Jonas K. | jonas_kk | ball
Frau Müller-Ott | fraumuellerott | flower
`,it:`
Giulia | giulia_arrivo | sun
Nonno Piero | nonnopiero_ | fish
Ale | ale_sulDivano | cat
Chiara | chiara_macchiato | cup
`,zh:`
小宇 | xiaoyu_guozhan | moon
阿芳 | afang_milktea | cup
胖橘 | fat_orange_tw | cat
志明 | zhiming_rain | person
`,hi:`
रोहन | rohan_trafficmein | person
नेहा | neha_chaiplease | cup
शर्मा जी | sharmaji_3rdfloor | a
आरव | aarav_six | ball
`},

/* How often each language comes up. Bigger number = more posts. 0 turns a language off. */
mix:{en:30,ja:30,ko:9,fr:9,es:9,pt:3,de:3,it:3,zh:3,hi:3},

/* The Hot list at the side */
hot:{en:`
leftovers
that last goal
group chats
the wind
5 more minutes
toast
packing light
parallel parking
`,ja:`
半額シール
前髪
折りたたみ傘
今日の晩ごはん
乗り換え
二度寝
唐揚げ
充電3%
`,fr:`
la raclette
`,es:`
la siesta
`,ko:`
점심 메뉴
퇴근
`,zh:`
手搖飲
`,hi:`
शाम की चाय
`}
};
