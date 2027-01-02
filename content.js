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
/* The video site and app. Change its name and address here. The icon is I.tube in os.js. */
const TV_NAME='CCTube',TV_URL='cctube.ces';
/* url = the video's YouTube link, by = channel, cat = tab. Only videos with play:true can be watched.
   The others show "This video is blocked". seen:64 draws the red bar under the picture, 64% watched.
   TV_BECAUSE is the "Because you watched ..." row: the name to show, then three video links' codes. It moves to the next line of the list each time the home screen changes. */
/* The home screen changes by itself: TV_EVERY = hours between changes, TV_HOME = [videos that play, blocked videos] shown each time.
   To release a video with a collection, add from:'2027-03-01 21:00' to it. It stays hidden until then. Add pin:'2027-03-08 21:00' to keep it first on the home screen until that date. */
const TV_EVERY=3,TV_HOME=[8,16];
const TV_BECAUSE=[
 {name:'Gyotaku Fish Printing',videos:['ujH1VmhDQQQ','kEubj3c2How','M4bF4mpvIIE']},
 {name:'Sonezaki Shinjū',videos:['kEUQNvn8EJQ','0UoG6Y8N-k4','oc3dWwbctw4']},
 {name:'What Descartes actually meant',videos:['LmxlcJFTaYU','UHwVyplU3Pg','tlTKTTt47WE']},
 {name:'100 Year Forge!',videos:['tRhh-hINOVs','QiSZEJG30Z8','NDzBswHxr7s']}
];
const VIDEOS=[
 {title:"Grand Theft Auto VI Launch Trailer",by:"Rockstar Games",cat:"Gaming",url:'https://www.youtube.com/watch?v=rz1B4B2yBZY'},
 {title:"Grand Theft Auto VI Trailer 2",by:"Rockstar Games",cat:"Gaming",url:'https://www.youtube.com/watch?v=VQRLujxTm3c'},
 {title:"My Octopus Teacher | Official Trailer | Netflix",by:"Netflix",cat:"Nature",url:'https://www.youtube.com/watch?v=3s0LTDhqe5A',play:true,seen:100},
 {title:"ROSÉ & Bruno Mars - APT. (Official Music Video)",by:"ROSÉ",cat:"Music",url:'https://www.youtube.com/watch?v=ekr2nIex040'},
 {title:"Chikamatsu's First Domestic Masterpiece EXPLAINED・Sonezaki Shinjū (1719)",by:"Kabuki In-Depth",cat:"Art",url:'https://www.youtube.com/watch?v=YG_lShXr8LA',play:true,seen:64},
 {title:"$456,000 Squid Game In Real Life!",by:"MrBeast",cat:"Entertainment",url:'https://www.youtube.com/watch?v=0e3GPea1Tyg'},
 {title:"100 Year Forge! The Slow Handmade Process Behind One Japanese Knife",by:"Japanese Food Craftsman",cat:"Craft",url:'https://www.youtube.com/watch?v=McOMs8opatg',play:true,seen:38},
 {title:"Rick Owens | Fall/Winter 2026/27 | Paris Fashion Week",by:"Fashion Feed",cat:"Fashion",url:'https://www.youtube.com/watch?v=cVUY03BMJMs'},
 {title:"What Descartes actually meant",by:"Philosophy for Everyday Life",cat:"Ideas",url:'https://www.youtube.com/watch?v=kkktP9gp_dk',play:true,seen:82},
 {title:"YOASOBI「アイドル」 Official Music Video",by:"YOASOBI",cat:"Music",url:'https://www.youtube.com/watch?v=ZRtdQ81jPUQ'},
 {title:"Math's Fundamental Flaw",by:"Veritasium",cat:"Ideas",url:'https://www.youtube.com/watch?v=HeQX2HjkcNo'},
 {title:"Gyotaku Fish Printing with Dwight Hwang",by:"Smithsonian's National Museum of Natural History",cat:"Art",url:'https://www.youtube.com/watch?v=ooAj0jnTk4c',play:true,seen:100},
 {title:"The Egg - A Short Story",by:"Kurzgesagt – In a Nutshell",cat:"Ideas",url:'https://www.youtube.com/watch?v=h6fcK_fRYaI'},
 {title:"NewJeans (뉴진스) 'Super Shy' Official MV",by:"HYBE LABELS",cat:"Music",url:'https://www.youtube.com/watch?v=ArmDp-zijuc'},
 {title:"Traditional Japanese Puppetry: Beyond Bunraku (人形浄瑠璃)",by:"Dym Sensei",cat:"Art",url:'https://www.youtube.com/watch?v=wnc7PEQ13aw',play:true,seen:47},
 {title:"Glitter Bomb 1.0 vs Porch Pirates",by:"Mark Rober",cat:"Entertainment",url:'https://www.youtube.com/watch?v=xoxhDk-hwuo'},
 {title:"Böcklin, Self-Portrait with Death Playing the Fiddle",by:"Smarthistory",cat:"Art",url:'https://www.youtube.com/watch?v=3oeLGKeNPj0',play:true,seen:91},
 {title:"Sabrina Carpenter - Espresso",by:"SabrinaCarpenterVEVO",cat:"Music",url:'https://www.youtube.com/watch?v=eVli-tstM5E'},
 {title:"COSTA RICA IN 4K 60fps HDR (ULTRA HD)",by:"Jacob + Katie Schwarz",cat:"Nature",url:'https://www.youtube.com/watch?v=LXb3EKWsInQ'},
 {title:"White Light Festival 2019: Sugimoto Bunraku Sonezaki Shinju",by:"Lincoln Center",cat:"Art",url:'https://www.youtube.com/watch?v=84tavwAlPXM',play:true,seen:23},
 {title:"Why No One Has Measured The Speed Of Light",by:"Veritasium",cat:"Ideas",url:'https://www.youtube.com/watch?v=pTn6Ewhb27k'},
 {title:"Miley Cyrus - Flowers (Official Video)",by:"MileyCyrusVEVO",cat:"Music",url:'https://www.youtube.com/watch?v=G7KNmW9a75Y'},
 {title:"Grand Theft Auto VI Trailer 1",by:"Rockstar Games",cat:"Gaming",url:'https://www.youtube.com/watch?v=QdBZY2fkU-0'},
 {title:"God of War Laufey - Story Trailer | PS5 Games",by:"PlayStation",cat:"Gaming",url:'https://www.youtube.com/watch?v=wtjGNj3tBtg'},
 {title:"Inside the Brain of an Octopus (Full Episode) | Secrets of the Octopus | Nat Geo Animals",by:"Nat Geo Animals",cat:"Nature",url:'https://www.youtube.com/watch?v=ujH1VmhDQQQ',play:true,seen:71},
 {title:"Dior Summer 2027 Women's Show",by:"Christian Dior",cat:"Fashion",url:'https://www.youtube.com/watch?v=DB7oO82OeD4'},
 {title:"The production process of Nambu Tetsubin (Japanese cast iron kettle) at Nambu Ironware Studio Oitomi",by:"Nambu Ironware Studio Oitomi Global",cat:"Craft",url:'https://www.youtube.com/watch?v=DsquAxKLeqg',play:true,seen:56},
 {title:"Avengers: Doomsday | Official Trailer | In Theaters December 18",by:"Marvel Entertainment",cat:"Entertainment",url:'https://www.youtube.com/watch?v=irVNGjRFZGk'},
 {title:"“Golden” Official Lyric Video | KPop Demon Hunters | Sony Animation",by:"Sony Pictures Animation",cat:"Music",url:'https://www.youtube.com/watch?v=yebNIHKAC4A'},
 {title:"Cartesian Skepticism - Neo, Meet Rene: Crash Course Philosophy #5",by:"CrashCourse",cat:"Ideas",url:'https://www.youtube.com/watch?v=MLKrmw906TM',play:true,seen:34},
 {title:"How Did Hokusai Create The Great Wave? | Christie's",by:"Christie's",cat:"Art",url:'https://www.youtube.com/watch?v=kEubj3c2How'},
 {title:"Resident Evil Requiem - Launch Trailer | PS5 Games",by:"PlayStation",cat:"Gaming",url:'https://www.youtube.com/watch?v=tDL4kqvMk6c'},
 {title:"The Amazing Wildlife of Africa in Stunning 4K | BBC Earth",by:"BBC Earth",cat:"Nature",url:'https://www.youtube.com/watch?v=-aklu9_skFc'},
 {title:"Women’s Spring-Summer 2027 Show I LOUIS VUITTON",by:"Louis Vuitton",cat:"Fashion",url:'https://www.youtube.com/watch?v=eWOl2RhllrE'},
 {title:"Making bespoke boots from scratch ( pattern making, boot upper, handwelting ), handmade boots",by:"Kustom Kraft Bootmaker",cat:"Craft",url:'https://www.youtube.com/watch?v=cJUIP9Pf7uA'},
 {title:"Javier Bardem Rocks Out While Eating Spicy Wings | Hot Ones",by:"First We Feast",cat:"Entertainment",url:'https://www.youtube.com/watch?v=tzFSaK-4oOQ'},
 {title:"Billie Eilish - BIRDS OF A FEATHER (Official Music Video)",by:"BillieEilishVEVO",cat:"Music",url:'https://www.youtube.com/watch?v=V9PVRfjEBTI'},
 {title:"Is Reality Real? The Simulation Argument",by:"Kurzgesagt – In a Nutshell",cat:"Ideas",url:'https://www.youtube.com/watch?v=tlTKTTt47WE'},
 {title:"The unexpected math behind Van Gogh's \"Starry Night\" - Natalya St. Clair",by:"TED-Ed",cat:"Art",url:'https://www.youtube.com/watch?v=PMerSm2ToFY'},
 {title:"Marvel’s Wolverine - Launch Trailer | PS5 Games",by:"PlayStation",cat:"Gaming",url:'https://www.youtube.com/watch?v=G62QQ42Ewwg'},
 {title:"Masterminds: Secrets of the Octopus (Full Episode) | National Geographic",by:"National Geographic",cat:"Nature",url:'https://www.youtube.com/watch?v=ah8U0-fV6k8',play:true,seen:18},
 {title:"CHANEL Spring Summer 2027 Show — CHANEL Shows",by:"CHANEL",cat:"Fashion",url:'https://www.youtube.com/watch?v=weNFjc2l1Hw'},
 {title:"Making a kyusu teapot - Japanese side handle teapot - on the potter's wheel",by:"ArbeeCeramics",cat:"Craft",url:'https://www.youtube.com/watch?v=NtOGjMHM0Ss',play:true,seen:43},
 {title:"I Spent 50 Hours Buried Alive",by:"MrBeast",cat:"Entertainment",url:'https://www.youtube.com/watch?v=9bqk6ZUsKyA'},
 {title:"Creepy Nuts「Bling-Bang-Bang-Born」 × TV Anime「マッシュル-MASHLE-」 Collaboration Music Video #BBBBダンス",by:"Creepy Nuts",cat:"Music",url:'https://www.youtube.com/watch?v=mLW35YMzELE'},
 {title:"Plato’s Allegory of the Cave - Alex Gendler",by:"TED-Ed",cat:"Ideas",url:'https://www.youtube.com/watch?v=1RWOpQXTltA'},
 {title:"The Story Behind: The Great Wave Off Kanagawa | That Art History Girl",by:"That Art History Girl",cat:"Art",url:'https://www.youtube.com/watch?v=kzqNgBjDdBA'},
 {title:"Silent Hill: Townfall - Launch Trailer | PS5 Games",by:"PlayStation",cat:"Gaming",url:'https://www.youtube.com/watch?v=RALnTmNg_ss'},
 {title:"Nature's Most Ingenious Hunting Tactics in 4K | BBC Earth",by:"BBC Earth",cat:"Nature",url:'https://www.youtube.com/watch?v=vZnMcN1fz_4'},
 {title:"Issey Miyake Menswear | Spring/Summer 2027 | Paris Fashion Week",by:"Fashion Feed",cat:"Fashion",url:'https://www.youtube.com/watch?v=XSnDlx5TtZ0'},
 {title:"Hand-Dyed Derby Shoes, Start to Finish",by:"Terry Kim Shoemaker",cat:"Craft",url:'https://www.youtube.com/watch?v=HHEoeL9jRGE',play:true,seen:12},
 {title:"Egg Drop From Space",by:"Mark Rober",cat:"Entertainment",url:'https://www.youtube.com/watch?v=BYVZh5kqaFg'},
 {title:"Lady Gaga, Bruno Mars - Die With A Smile (Official Music Video)",by:"LadyGagaVEVO",cat:"Music",url:'https://www.youtube.com/watch?v=kPa7bsKwL-c'},
 {title:"Optimistic Nihilism",by:"Kurzgesagt – In a Nutshell",cat:"Ideas",url:'https://www.youtube.com/watch?v=MBRqu0YOH14'},
 {title:"Why Is the ‘Mona Lisa’ So Famous?",by:"Great Big Story",cat:"Art",url:'https://www.youtube.com/watch?v=A_DRNbpsU3Q'},
 {title:"Astro Bot - Launch Trailer | PS5 Games",by:"PlayStation",cat:"Gaming",url:'https://www.youtube.com/watch?v=unYFdcEjV9k'},
 {title:"Do Octopuses Dream? | Deep Questions with James Cameron & Dr. Alex Schnell | National Geographic",by:"National Geographic",cat:"Nature",url:'https://www.youtube.com/watch?v=M4bF4mpvIIE',play:true,seen:88},
 {title:"Hermès women's spring-summer 2027 show",by:"Hermès",cat:"Fashion",url:'https://www.youtube.com/watch?v=nPImFW81PUs'},
 {title:"Japanese TOKONAME Kyusu Teapot Handmade Filter Production - SHIHA TEAPOT SHOP",by:"Shiha Teapot Shop Japan",cat:"Craft",url:'https://www.youtube.com/watch?v=muVW75CaCYw',play:true,seen:100},
 {title:"Last To Leave Circle Wins $500,000",by:"MrBeast",cat:"Entertainment",url:'https://www.youtube.com/watch?v=zxYjTTXc-J8'},
 {title:"Justice: What's The Right Thing To Do? Episode 01 \"THE MORAL SIDE OF MURDER\"",by:"Harvard University",cat:"Ideas",url:'https://www.youtube.com/watch?v=kBdfcR-8hEY'},
 {title:"Rayman Legends Retold - Launch Trailer | PS5 Games",by:"PlayStation",cat:"Gaming",url:'https://www.youtube.com/watch?v=_SgI95vXWag'},
 {title:"Breathtaking Ocean Wildlife In 4K | BBC Earth",by:"BBC Earth",cat:"Nature",url:'https://www.youtube.com/watch?v=2tyLK9OB7Jc'},
 {title:"Schiaparelli | Spring/Summer 2027 | Paris Fashion Week",by:"Fashion Feed",cat:"Fashion",url:'https://www.youtube.com/watch?v=7HTLc1RmRBM'},
 {title:"Shoe making tutorial | HANDMADE | hand-welted boots",by:"Sobreiro Boots",cat:"Craft",url:'https://www.youtube.com/watch?v=ENjTdSGIdlw'},
 {title:"Post Malone Has His Brain Hacked By Spicy Wings | Hot Ones",by:"First We Feast",cat:"Entertainment",url:'https://www.youtube.com/watch?v=A2aSmJ-SXCo'},
 {title:"Animal Fights You Have to See to Believe | 4K UHD | BBC Earth",by:"BBC Earth",cat:"Nature",url:'https://www.youtube.com/watch?v=c9XpGXEA-bI'},
 {title:"JIL SANDER SPRING/SUMMER 2027 BY SIMONE BELLOTTI",by:"JIL SANDER",cat:"Fashion",url:'https://www.youtube.com/watch?v=MhMSkxnG0Ik'},
 {title:"Japanese Cast Iron Kettle Artisans Introduce Antique Tetsubin and Tea Ceremony Kettles",by:"Nambu Ironware Studio Oitomi Global",cat:"Craft",url:'https://www.youtube.com/watch?v=pemd66T-Cdo',play:true,seen:29},
 {title:"Backyard Squirrel Maze 1.0- Ninja Warrior Course",by:"Mark Rober",cat:"Entertainment",url:'https://www.youtube.com/watch?v=hFZFjoX2cGg'},
 {title:"Valentino | Spring/Summer 2027 | Paris Fashion Week",by:"Fashion Feed",cat:"Fashion",url:'https://www.youtube.com/watch?v=tBrJurHjewk'},
 {title:"Handmade Chelsea Boots: From Pattern to Finished Shoe",by:"AL-QASIM CRAFT",cat:"Craft",url:'https://www.youtube.com/watch?v=95rgcDpmzmA'},
 {title:"How do you know you exist? - James Zucker",by:"TED-Ed",cat:"Ideas",url:'https://www.youtube.com/watch?v=LmxlcJFTaYU',play:true,seen:92},
 {title:"Who am I? A philosophical inquiry - Amy Adkins",by:"TED-Ed",cat:"Ideas",url:'https://www.youtube.com/watch?v=UHwVyplU3Pg',play:true,seen:57},
 {title:"Japan, Kabuki, and Bunraku: Crash Course Theater #23",by:"CrashCourse",cat:"Art",url:'https://www.youtube.com/watch?v=oc3dWwbctw4',play:true,seen:40},
 {title:"Ningyo Johruri Bunraku Puppet Theatre",by:"UNESCO",cat:"Art",url:'https://www.youtube.com/watch?v=kEUQNvn8EJQ',play:true,seen:100},
 {title:"Sugimoto Bunraku",by:"Japan Foundation国際交流基金",cat:"Art",url:'https://www.youtube.com/watch?v=0UoG6Y8N-k4',play:true,seen:29},
 {title:"Bunraku puppet theatre",by:"文化庁 bunkachannel",cat:"Art",url:'https://www.youtube.com/watch?v=0hoK3RFvxwM',play:true,seen:76},
 {title:"The Wonders of the Puppet Theatre! ・ Spring Bunraku Performances",by:"Kabuki In-Depth",cat:"Art",url:'https://www.youtube.com/watch?v=a1hh6GcKY7I',play:true,seen:15},
 {title:"Japanese Traditional Metal Casting",by:"sugimorieitoku",cat:"Craft",url:'https://www.youtube.com/watch?v=QiSZEJG30Z8',play:true,seen:100},
 {title:"How An 800 YEAR OLD Blacksmithing Workshop Makes A Knife",by:"Knifewear",cat:"Craft",url:'https://www.youtube.com/watch?v=tRhh-hINOVs',play:true,seen:52},
 {title:"Yuwake; the Japanese method of casting molten metal into hot water.",by:"Ford Hallam's Japanese Metalwork Channel",cat:"Craft",url:'https://www.youtube.com/watch?v=NDzBswHxr7s',play:true,seen:88},
 {title:"How Brass Castings Are Made in an Old Japanese Foundry",by:"Inside Japanese Factories",cat:"Craft",url:'https://www.youtube.com/watch?v=aiiuy8khFoQ',play:true,seen:21},
 {title:"Why is this painting so captivating? - James Earle and Christina Bozsik",by:"TED-Ed",cat:"Art",url:'https://www.youtube.com/watch?v=loMy3sbW64g'},
 {title:"Who decides what art means? - Hayley Levitt",by:"TED-Ed",cat:"Art",url:'https://www.youtube.com/watch?v=HoXyw909Qu0'},
 {title:"Mary's Room: A philosophical thought experiment - Eleanor Nelsen",by:"TED-Ed",cat:"Ideas",url:'https://www.youtube.com/watch?v=mGYmiQkah4o'},
 {title:"The Fermi Paradox — Where Are All The Aliens? (1/2)",by:"Kurzgesagt – In a Nutshell",cat:"Ideas",url:'https://www.youtube.com/watch?v=sNhhvQGsMEc'},
 {title:"TIMELAPSE OF THE FUTURE: A Journey to the End of Time (4K)",by:"melodysheep",cat:"Ideas",url:'https://www.youtube.com/watch?v=uD4izuDMUQA'},
 {title:"Chanel | Fall Winter 2026/2027 | Paris Fashion Week",by:"FF Channel",cat:"Fashion",url:'https://www.youtube.com/watch?v=bXVQs910s1c'},
 {title:"Dior | Fall Winter 2026/2027 | Paris Fashion Week",by:"FF Channel",cat:"Fashion",url:'https://www.youtube.com/watch?v=uKjcTumRcPQ'},
 {title:"Louis Vuitton | Fall Winter 2026/2027 | Paris Fashion Week",by:"FF Channel",cat:"Fashion",url:'https://www.youtube.com/watch?v=-7jH8byadn0'},
 {title:"Capcom & National Bunraku Theatre - Kunitsu-Gami: Path of the Goddess Special Bunraku Performance",by:"Capcom USA",cat:"Gaming",url:'https://www.youtube.com/watch?v=124HrR-M0iQ'},
 {title:"ELDEN RING - Official Gameplay Reveal",by:"BANDAI NAMCO Europe",cat:"Gaming",url:'https://www.youtube.com/watch?v=E3Huy2cdih0'},
 {title:"The Legend of Zelda: Breath of the Wild - Nintendo Switch Presentation 2017 Trailer",by:"Nintendo of America",cat:"Gaming",url:'https://www.youtube.com/watch?v=zw47_q9wbBE'},
 {title:"The Legend of Zelda: Tears of the Kingdom – Official Trailer #3",by:"Nintendo of America",cat:"Gaming",url:'https://www.youtube.com/watch?v=uHGShqcAHlQ'},
 {title:"Cyberpunk 2077 — Official E3 2018 Trailer",by:"Cyberpunk 2077",cat:"Gaming",url:'https://www.youtube.com/watch?v=8X2kIfS6fb8'},
 {title:"Rick Astley - Never Gonna Give You Up (Official Video) (4K Remaster)",by:"Rick Astley",cat:"Music",url:'https://www.youtube.com/watch?v=dQw4w9WgXcQ'},
 {title:"PSY - GANGNAM STYLE(강남스타일) M/V",by:"officialpsy",cat:"Music",url:'https://www.youtube.com/watch?v=9bZkp7q19f0'},
 {title:"米津玄師 Kenshi Yonezu - Lemon",by:"Kenshi Yonezu 米津玄師",cat:"Music",url:'https://www.youtube.com/watch?v=SX_ViT4Ra7k'},
 {title:"米津玄師 Kenshi Yonezu - KICKBACK",by:"Kenshi Yonezu 米津玄師",cat:"Music",url:'https://www.youtube.com/watch?v=M2cckDmNLMI'},
 {title:"YOASOBI「夜に駆ける」 Official Music Video",by:"YOASOBI",cat:"Music",url:'https://www.youtube.com/watch?v=x8VYWazR5mE'},
 {title:"a-ha - Take On Me (Official Video) [4K]",by:"a-ha",cat:"Music",url:'https://www.youtube.com/watch?v=djV11Xbc914'},
 {title:"The Weeknd - Blinding Lights (Official Video)",by:"TheWeekndVEVO",cat:"Music",url:'https://www.youtube.com/watch?v=4NRXx6U8ABQ'},
 {title:"BTS (방탄소년단) 'Dynamite' Official MV",by:"HYBE LABELS",cat:"Music",url:'https://www.youtube.com/watch?v=gdZLi9oWNZg'},
 {title:"Queen – Bohemian Rhapsody (Official Video Remastered)",by:"Queen Official",cat:"Music",url:'https://www.youtube.com/watch?v=fJ9rUzIMcZQ'},
 {title:"Marvel Studios' Avengers: Endgame - Official Trailer",by:"Marvel Entertainment",cat:"Entertainment",url:'https://www.youtube.com/watch?v=TcMBFSGVi1c'},
 {title:"Glitterbomb 3.0 vs. Porch Pirates",by:"Mark Rober",cat:"Entertainment",url:'https://www.youtube.com/watch?v=h4T_LlK1VE4'},
 {title:"Big Buck Bunny 60fps 4K - Official Blender Foundation Short Film",by:"Blender",cat:"Entertainment",url:'https://www.youtube.com/watch?v=aqz-KE-bpKQ'},
 {title:"Spring - Blender Open Movie",by:"Blender Studio",cat:"Entertainment",url:'https://www.youtube.com/watch?v=WhWc3b3KhnY'},
 {title:"Me at the zoo",by:"jawed",cat:"Nature",url:'https://www.youtube.com/watch?v=jNQXAC9IVRw'}
];
const DOCS={
summary:{name:'Case summary.txt',text:`COGITO ERGO SUM
EST. 19██

CASE D01
STATUS: OPEN

SUBJECT:         ██████ ████
AGE:             23
OCCUPATION:      Actress
CLASSIFICATION:  D-EVENT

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
/* EMAILS. Newest first. Rule: every email is sent to C-2, and the visitor is a co-worker who gets a copy (Cc).
   No names, only codes. from:'E-7' becomes E7@CES.com by itself. To and Cc are added by themselves.
   Sender codes: E-7 Evidence Division, R-3 Records Division, T-1 Transmission Network, W-4 Workstation Services. */
const MAIL_TO='C-2',MAIL_DOMAIN='CES.com';
const MAIL=[
 {id:'m6',from:'E-7',subject:'D01: maker enquiries',date:'29 Dec',body:`C-2,

The exhibits in Case D01 carry maker's marks. Four makers are identified.

Their websites have been added to the permitted list. Review each listing against the exhibit register and report any difference.

Purchasing remains disabled.

E-7
Evidence Division
CASE D01`,links:[['www.luigibanucci.it','Luigi Banucci'],['www.tetsuen.jp','鉄円 TETSUEN'],['www.falmet.com','FALMET'],['www.ablage.de','ABLAGE']]},
 {id:'m5',from:'E-7',subject:'D01: Exhibit 02',date:'28 Dec',body:`C-2,

Exhibit 02 is two cups and one plate. The cups share one design. One is a natural material. One is metal.

The metal cup has been photographed, measured and numbered. No conclusion is recorded.

Second party attributed to X-98.

ANALYSIS REQUIRED

E-7
Evidence Division
CASE D01 / EXHIBIT 02`},
 {id:'m4',from:'T-1',subject:'Bureau status',date:'27 Dec',body:`C-2,

TOKYO: ONLINE
TORONTO: OFFLINE
PARIS: OFFLINE
LONDON: OFFLINE
MILAN: OFFLINE

Transmission 001 is available on the Radio.

T-1
Transmission Network`},
 {id:'m3',from:'R-3',subject:'D01: scene photographs',date:'26 Dec',body:`C-2,

Scene photographs for Case D01 are being transferred. Files appear in the case folder as they clear review.

Do not copy. Do not print.

R-3
Records Division
CASE D01`},
 {id:'m2',from:'R-3',subject:'D01: assignment',date:'25 Dec',body:`C-2,

You are assigned to Case D01.

A missing person report was received by police and referred to CES. The subject is an actress, aged 23. Her name is withheld from this message.

The case folder is on your desktop. Staff in copy have the same folder.

R-3
Records Division
CASE D01`},
 {id:'m1',from:'W-4',subject:'Conditions of use',date:'25 Dec',body:`C-2,

All workstations are property of CES. They connect to permitted websites only. Outgoing mail, purchasing and external drives are disabled.

Chess is permitted during breaks.

W-4
Workstation Services`}
];
/* RADIO. City, time zone, then 1 = it is transmitting, 0 = no signal. */
const BUREAUS=[['Meza','Asia/Tokyo',0],['Toronto','America/Toronto',0],['Paris','Europe/Paris',0],['London','Europe/London',0],['Milan','Europe/Rome',0],['Tokyo','Asia/Tokyo',1]];
const pic=(file,src='')=>src?`<img src="${src}" alt="${file}">`:`<div class="noimg"><i></i>${file}</div>`;
const teHead=on=>`
<div class="te"><header><h1 lang="ja">鉄円</h1><p>TETSUEN</p></header>
<nav>${[['','器','Tableware'],['company','会社案内','Company'],['contact','お問い合わせ','Contact']].map(([k,j,e])=>`<a href="#" data-go="www.tetsuen.jp${k&&'/'+k}"${k===on?' aria-current="page"':''}><span lang="ja">${j}</span> ${e}</a>`).join('')}</nav>`;
const haPage=(on,body)=>`
<div class="ha">${on?'<h1 class="sm"><a href="#" data-go="www.falmet.com">FALMET</a></h1>':''}<div class="md">${body}</div>
<footer><a href="#" data-go="www.falmet.com/contact">Contact</a><i></i><a href="#" data-go="www.falmet.com/legal">Legal notice</a>
<details><summary aria-label="Menu"><u></u><u></u><u></u></summary><nav>${[['footwear','Footwear'],['contact','Contact'],['legal','Legal notice']].map(([k,l])=>`<a href="#" data-go="www.falmet.com/${k}"${k===on?' aria-current="page"':''}>${l}</a>`).join('')}</nav></details></footer></div>`;
/* ABLAGE photos. Portrait 3:4 works best. Put the file in assets/ and its path here, for example ['Front','assets/ablage-front.jpg']. */
const AB_VIEWS=[['Front','assets/ablage-front.jpg'],['Back','assets/ablage-back.jpg'],['Detail','assets/ablage-detail.jpg']];
const abPic=(v,p)=>p?`<img src="${p}" alt="${v}">`:`<div class="slot" role="img" aria-label="${v}, photograph to follow"></div>`;
const abPage=(on,body)=>`<div class="ab${on?'':' front'}"><header><details><summary>Menu</summary><nav>${[['','Home'],['/clothing','Clothing'],['/contact','Contact']].map(([k,l])=>`<a href="#" data-go="www.ablage.de${k}"${k.slice(1)===on?' aria-current="page"':''}>${l}</a>`).join('')}</nav></details><h1><a href="#" data-go="www.ablage.de">ABLAGE</a></h1><a href="#" data-go="www.ablage.de/contact">Contact</a></header><main>${body}</main><footer>ABLAGE</footer></div>`;
/* Luigi Banucci. LB_ITEMS = the product cards: [number, Italian, English, group, page, photo]. Cards with no photo show only the number. */
const LB_ITEMS=[['T01','Tavolo basso','Low table','tav','www.luigibanucci.it/t01','assets/luigi-cut.jpg'],['T02','Tavolo da pranzo','Dining table','tav'],['S01','Sedia','Chair','sed'],['P01','Poltrona','Armchair','sed'],['M01','Madia','Sideboard','con'],['L01','Letto','Bed','let']];
const LB_GROUPS=[['tut','Tutti','All'],['tav','Tavoli','Tables'],['sed','Sedute','Seating'],['con','Contenitori','Storage'],['let','Letti','Beds']];
const lbCards=l=>`<ul class="lbg">${l.map(([n,i,e,g,u,p])=>{const c=`<span class="lbp">${p?`<img src="${p}" alt="">`:`<i>${n}</i>`}</span><b>${p?n+' ':''}${i}</b><small>${e}</small>`;return `<li class="g-${g}">${u?`<a href="#" data-go="${u}">${c}</a>`:`<div>${c}</div>`}</li>`}).join('')}</ul>`;
const lbPage=(on,path,body)=>`<div class="lb"><div class="lbt"><span>Italia</span><a href="#" data-go="www.luigibanucci.it/contatti">Contatti</a></div><header><h1><a href="#" data-go="www.luigibanucci.it">Luigi Banucci</a></h1><nav>${[['prodotti','Prodotti'],['t01','Tavolo T01'],['contatti','Contatti']].map(([k,l])=>`<a href="#" data-go="www.luigibanucci.it/${k}"${k===on?' aria-current="page"':''}>${l}</a>`).join('')}</nav></header>${path?`<p class="lbb"><a href="#" data-go="www.luigibanucci.it">Luigi Banucci</a>${path.map(([l,u])=>` / ${u?`<a href="#" data-go="www.luigibanucci.it/${u}">${l}</a>`:`<b>${l}</b>`}`).join('')}</p>`:''}<main>${body}</main><section class="lbn"><div><b>Prodotti</b><p>Tavoli, sedute, contenitori e letti.</p><p>Tables, seating, storage and beds.</p><a href="#" data-go="www.luigibanucci.it/prodotti">Vedi tutti</a></div><div><b>Contatti</b><p>Per prezzi e ordini.</p><p>For prices and orders.</p><a href="#" data-go="www.luigibanucci.it/contatti">Scrivici</a></div></section><footer>Luigi Banucci</footer></div>`;
/* Each website: title + html. A key such as 'www.site.jp/page' is a second page of that site. Links use data-go, order buttons use data-buy. */
/* THE STAPLE MAKER: name. Everything on the site comes from this list.
   key, name, staples in a box (1 = sold alone), width mm, leg mm, steel. Photos: assets/name-KEY.webp and assets/name-KEY-box.webp */
const ST_URL='www.name.co.jp',ST_PRICE=880;
const ST_ITEMS=[
['paper','for paper',1000,8.4,5,'steel'],
['thick','for thick paper',1000,11.5,10,'steel'],
['records','for records',1000,8.4,5,'stainless steel'],
['wood','for wood',500,12,13,'steel'],
['one','one',1,8.4,5,'stainless steel']];
const stYen=n=>'¥'+n.toLocaleString('en');
const stPage=b=>`<div class="stp"><h1><a href="#" data-go="${ST_URL}"><img src="assets/name-logo.svg" alt="name."></a></h1>${b}</div>`;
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
/* name. group = its heading on the Permitted Sites page. */
Object.assign(SITES,{
[ST_URL]:{title:'name.',group:'Office supplies',html:stPage(`<ul class="stg">${ST_ITEMS.map(([k,n])=>`<li><a href="#" data-go="${ST_URL}/${k}"><img src="assets/name-${k}.webp" alt="">${n}</a></li>`).join('')}</ul>`)},
...Object.fromEntries(ST_ITEMS.map(([k,n,q,w,l,m])=>[ST_URL+'/'+k,{title:n+' - name.',html:stPage(`<div class="sti${q>1?'':' solo'}"><img src="assets/name-${k}.webp" alt="${q>1?'A strip of staples':'One staple'}">${q>1?`<img src="assets/name-${k}-box.webp" alt="A plain white box with the name. logo">`:''}</div><div class="std"><h2>${n}</h2><p>${q.toLocaleString('en')} ${q>1?'staples':'staple'}<br>${w} × ${l} mm<br>${m}</p><p>${stYen(ST_PRICE)}${q>1?`<br>100 boxes ${stYen(ST_PRICE*100)}`:''}</p><button data-buy>order</button></div>`)}]))
});
