/* THE STOCK MARKET. Everything you can edit is in this file. All companies are made up.
   Prices are worked out from the clock, so every visitor sees the same price at the same moment. */
const STOCKS={
name:'Stocks',          /* change this when you have a name */
url:'stocks.ces',
upIsRed:false,          /* false: green = up (most countries). true: red = up, green = down (Japan) */

/* code, name, what it does, price in yen around the start of 2026, growth per year in %, how jumpy (10 calm, 60 wild), shares in millions, one line about it */
companies:[
['CCTB','CCTube','Video',4120,22,42,310,'Runs the video site CCTube.'],
['CHAI','Chai','Social media',1860,35,58,420,'Runs the social app Chai.'],
['COOP','CO-OP','Software',9450,12,24,2400,'Makes the CO-OP operating system and Internet Voyager.'],
['TTSN','TETSUEN 鉄円','Tableware',2310,5,20,64,'Makes cups and plates from metal and clay.'],
['FLMT','FALMET','Footwear',3275,11,34,41,'Makes shoes.'],
['ABLG','ABLAGE','Clothing',5080,14,37,38,'Makes clothing.'],
['LBNC','Luigi Banucci','Furniture',6140,4,22,29,'Italian furniture house.'],
['NAME','name.','Office supplies',880,3,11,150,'Sells staples.'],
['MNSN','Minato-Sen Railway','Trains',2745,3,13,260,'Runs commuter trains and station shops.'],
['HRPK','Harrow & Pike','Banking',1512,6,21,1240,'Bank for people and companies.'],
['GRYW','Greywater Mutual','Insurance',3390,5,16,330,'Insures homes, cars and lives.'],
['DNKI','Denkai Power','Electricity',1204,2,14,610,'Supplies electricity.'],
['OZRA','Ozora Air','Airline',2180,7,39,190,'Flies from Tokyo to 41 cities.'],
['SBFN','Sablefin Foods','Food',1965,4,15,175,'Sells fish, frozen meals and canned food.'],
['KMYA','Komeya','Supermarkets',2590,5,14,210,'Runs supermarkets. Known for its evening discounts.'],
['TDWL','Tidewell','Phone and internet',4410,6,17,540,'Runs mobile and home internet.'],
['KSTN','Kestrin Chips','Computer chips',12800,26,49,390,'Makes chips for phones and cameras.'],
['LNTH','Lanternhouse Studios','Film and television',1735,8,44,120,'Makes films and television dramas.'],
['PLWR','Pellworth','Medicine',7260,9,28,230,'Makes cold medicine and sleeping aids.'],
['CRRW','Carrow Steel','Steel',1890,4,27,280,'Makes steel wire, sheet and pipe.'],
['MSGT','Mossgate Homes','Property',3105,5,23,145,'Builds and rents flats.'],
['YKMI','Yukimi','Cosmetics',4830,8,26,98,'Sells skin care and makeup.'],
['BLHP','Bellhop','Delivery',1420,16,46,205,'Delivers parcels and meals.'],
['SNDY','Sunday Motors','Cars',2960,5,25,720,'Makes small cars and vans.']],

/* EVERY LISTED COMPANY, by sector. One name per line, 225 in total. Companies from the list above keep their own numbers.
   All the others get a price, a size and a code by themselves, worked out from the name. */
sectors:{
'Banking and insurance':`
Harrow & Pike
Greywater Mutual
Ashimori Bank
Kitahama Trust
Shirogane-dai Bank
Port & Lowe
Third Meridian Bank
Nadashima Bank
Hollis Wray Securities
Kazamori Securities
Hinomori Life
Stillmere Insurance
Tategami Fire
Oakrest Life
Minagawa Mutual
Eastgrove Credit
Yubari Lease
Calder & Voss
`,
'Property and construction':`
Mossgate Homes
Aobadori Estate
Kurohashi Construction
Tenma Builders
Highmarsh Property
Ishigaki Kumi
Northbank Land
Sumire Housing
Tatsumori Engineering
Vantry Towers
Oomachi Development
Redleaf Logistics Parks
Kawabe Elevator
Stonehythe Group
`,
'Cars and machines':`
Sunday Motors
Haruna Motor
Kaido Trucks
Ostrel Bearings
Mikazuki Gear
Tsubame-ya Motorcycle
Brackwell Tools
Nishikita Heavy Industries
Ganryu Pumps
Fairlea Tyres
Hoshikawa Brakes
Onda Robotics
Selwick Cranes
Tomari Shipyard
Arakusa Tractors
Kinugasa Machine
Dunmore Valves
Yamabiko Engines
`,
'Electronics and chips':`
Kestrin Chips
Aster Denki
Hikarigaoka Optics
Mirano Display
Tobari Sensors
Nanahoshi Battery
Corvane Circuits
Shizuku Printers
Ogawa-Linton Cameras
Tenrai Audio
Wexham Components
Kagerou Lighting
Suzunari Watch
Ryokufu Capacitors
Pallister Instruments
Hoshizora Silicon
Uguisu Radio
`,
'Technology and media':`
CCTube
Chai
CO-OP
Lanternhouse Studios
Tidewell
Bluefinch Games
Kotonoha Publishing
Yagura Systems
Marlowe Data
Asagiri Television
Nijiiro Animation
Puckleton Games
Denshobato
Fennimore Cloud
Komorebi Software
Sorabito Advertising
Tack & Tiller
Mado Security Systems
Ravensmoor Payments
Hitotsu Mobile
Kumoya Hosting
Odeon Lane Pictures
`,
'Energy':`
Denkai Power
Kitakaze Electric
Shiosai Gas
Harborne Oil
Minami-Tetsu Gas
Longfell Energy
Asahigawa Hydro
Tanigawa Petroleum
Brightmoor Solar
Oyashima Electric
Cinder Hill Coal
`,
'Travel and transport':`
Minato-Sen Railway
Ozora Air
Bellhop
Hakuba-Nagi Railway
Seto Ferry
Kamome Lines
Yanagi Bus
Greenhythe Shipping
Takasago-Mori Railway
Tsukimi Hotels
Wayfarer & Sons
Kitsune Taxi
Umineko Airways
Akatsuki Warehousing
Penrose Freight
Hatago Inns
Shinonome Express
`,
'Food and drink':`
Sablefin Foods
Marugoto Noodles
Komugi Mills
Tillbury Tea
Kurama Brewery
Yukidoke Dairy
Hanamaru-dori Confectionery
Oldacre Biscuits
Shiraume Sake
Kanefuji Soy
Umemizu Beverages
Bramblewick Jam
Okashina Snacks
Tokachi-Nishi Sugar
Iwashio Salt
Mizutama Water
Pemberley Coffee
Nagisa Seafood
Tanpopo Frozen Foods
`,
'Shops':`
Komeya
Hinata Department Store
Kadoya Mart
Everside Stores
Tonbo Drugstore
Lindquay
Marumado
Nekonote Home Centre
Sakurazuka Books
Goodwin Pell
Ichibancho Stores
Sunahama Discount
Foxglove & Dunn
Torimachi Electronics Stores
Yorimichi
`,
'Fashion and beauty':`
ABLAGE
FALMET
Yukimi
Shirotae Apparel
Kiriko Cosmetics
Wrenfield
Itomaki Textiles
Hazelmere Knitwear
Tsuyukusa Kimono
Orrin Vale
Kasumi-iro
Botan Hosiery
Amberley Jewellers
Nuno to Ito
Sable & Thorne
`,
'Health':`
Pellworth
Hiiragi Pharma
Dokudami Labs
Larkspur Medical
Shinryoku Hospital Group
Kusunoki Medicine
Ashcombe Biotech
Mimizuku Hearing
Yawaragi Care
Tamotsu Instruments
Fernhill Optical
Genmai Nutrition
Saltmarsh Dental
Inochi no Ki
`,
'Steel, paper and chemicals':`
Carrow Steel
Kuroshio Chemicals
Akagane Copper
Hosho Paper
Toranami Glass
Blackmere Cement
Nishiki Dyeworks
Tetsukabuto Steel
Wolverley Plastics
Suiren Chemical
Kamisuki Paper Mills
Ironside Wire
Mizukagami Glass
Ginrei Aluminium
Thackeray Resin
Urushibara Paint
Aokusa Fertiliser
Crossfell Mining
`,
'Home and leisure':`
TETSUEN 鉄円
Luigi Banucci
name.
Tatamiya
Hidamari Furniture
Otedama Toys
Loxley Pianos
Kazaguruma Toys
Bentham Kitchens
Enpitsu Stationery
Sasabune Sporting Goods
Yuzuyu Bath
Midori-no-Oka Garden
Whitlock Paper Goods
Karakuri Amusement
`,
'Services':`
Hitode Staffing
Mamori Security
Oak & Ledger
Kirei Cleaning
Tenugui Laundry
Sundial Education
Asunaro Schools
Meridew Funeral
Tsunagu Consulting
Brindle Catering
Ohirune Karaoke
Kazoku Weddings
`},

/* THE INDEXES. code, name, points at the start of 2026, what is in it.
   'all' = every company, or a list of sectors. Bigger companies count more. */
indexes:[
['T225','Tokyo 225',38400,'all'],
['TTEC','Tokyo Technology',4120,['Technology and media','Electronics and chips']],
['TCON','Tokyo Consumer',2860,['Food and drink','Shops','Fashion and beauty','Home and leisure']],
['TFIN','Tokyo Financial',1740,['Banking and insurance','Property and construction']]],

/* OVERSEAS MARKETS. code, name, points at the start of 2026, growth per year in %, how jumpy, one line about it */
world:[
['N500','New York 500',6840,9,15,'The 500 biggest companies in New York.'],
['L100','London 100',9930,5,12,'The 100 biggest companies in London.'],
['F40','Frankfurt 40',24500,7,16,'The 40 biggest companies in Frankfurt.'],
['H50','Hong Kong 50',25600,6,22,'The 50 biggest companies in Hong Kong.']],

/* STORY EVENTS for a new collection. A stock jumps or falls at a set moment (Japan time) and stays there.
   Example: {at:'2027-03-01 09:00', code:'LNTH', move:-18}  means it drops 18% over the next half hour. */
events:[
]
};
