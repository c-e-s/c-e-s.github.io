/* MAP AND WEATHER. Both apps use the same country tabs, in this order.
   Each country is its own map: visitors can zoom in and out, but never past the country they are in. */
const MAPS={
name:'Map', url:'map.ces',
weather:'Weather', weatherUrl:'weather.ces',

/* Cities: name | latitude | longitude | time zone (blank = the country's own) | small note under the name.
   Korpai is not a real place, so its latitudes and longitudes only place the cities on its own map. */
countries:[
{key:'korpai',name:'Korpai',own:true,zone:'Asia/Tokyo',
 /* KORPAI WEATHER. temps = the usual temperature for January to December.
    events = weather you choose for a day. sky can be clearsky, fair, partlycloudy, cloudy, fog, lightrain, rain,
    heavyrain, rainandthunder, sleet, snow or heavysnow. Leave out city for the whole country. Leave out temp to keep the usual one.
    Example: {date:'2027-03-01',city:'Meza',sky:'fog',temp:4}, */
 temps:[4,5,8,13,17,21,25,26,22,17,11,6],
 events:[],
 credit:'Korpai national forecast.',
 cities:`
Korshin | 0.1 | 0.0 | | Capital
Meza | 4.56 | -0.08
Oriku | 3.22 | -1.62
Nodova | 2.2 | 0.6
Temanu | -0.42 | -3.78
Kossa | -1.5 | 2.0
Pedashi | -5.16 | 0.6
`},
{key:'canada',name:'Canada',zone:'America/Toronto',cities:`
Toronto | 43.6532 | -79.3832
Montréal | 45.5019 | -73.5674
Vancouver | 49.2827 | -123.1207 | America/Vancouver
Calgary | 51.0447 | -114.0719 | America/Edmonton
Ottawa | 45.4215 | -75.6972 | | Capital
Edmonton | 53.5461 | -113.4938 | America/Edmonton
Winnipeg | 49.8951 | -97.1384 | America/Winnipeg
Québec | 46.8139 | -71.2080
Halifax | 44.6488 | -63.5752 | America/Halifax
St. John's | 47.5615 | -52.7126 | America/St_Johns
Yellowknife | 62.4540 | -114.3718 | America/Edmonton
`},
{key:'france',name:'France',zone:'Europe/Paris',cities:`
Paris | 48.8566 | 2.3522 | | Capital
Marseille | 43.2965 | 5.3698
Lyon | 45.7640 | 4.8357
Toulouse | 43.6047 | 1.4442
Nice | 43.7102 | 7.2620
Nantes | 47.2184 | -1.5536
Strasbourg | 48.5734 | 7.7521
Bordeaux | 44.8378 | -0.5792
Lille | 50.6292 | 3.0573
Ajaccio | 41.9192 | 8.7386
`},
{key:'england',name:'England',zone:'Europe/London',cities:`
London | 51.5074 | -0.1278 | | Capital
Birmingham | 52.4862 | -1.8904
Manchester | 53.4808 | -2.2426
Liverpool | 53.4084 | -2.9916
Leeds | 53.8008 | -1.5491
Newcastle | 54.9783 | -1.6178
Bristol | 51.4545 | -2.5879
Brighton | 50.8225 | -0.1372
Plymouth | 50.3755 | -4.1427
Norwich | 52.6309 | 1.2974
`},
{key:'italy',name:'Italy',zone:'Europe/Rome',cities:`
Milano | 45.4642 | 9.1900
Roma | 41.9028 | 12.4964 | | Capital
Napoli | 40.8518 | 14.2681
Torino | 45.0703 | 7.6869
Venezia | 45.4408 | 12.3155
Firenze | 43.7696 | 11.2558
Bologna | 44.4949 | 11.3426
Bari | 41.1171 | 16.8719
Palermo | 38.1157 | 13.3615
Cagliari | 39.2238 | 9.1217
`},
{key:'japan',name:'Japan',zone:'Asia/Tokyo',cities:`
Tokyo | 35.6812 | 139.7671 | | Capital
Osaka | 34.6937 | 135.5023
Kyoto | 35.0116 | 135.7681
Nagoya | 35.1815 | 136.9066
Sapporo | 43.0618 | 141.3545
Sendai | 38.2682 | 140.8694
Kanazawa | 36.5613 | 136.6562
Hiroshima | 34.3853 | 132.4553
Fukuoka | 33.5902 | 130.4017
Naha | 26.2124 | 127.6809
`}
],

/* PINS. They sit on the city, never on an exact address.
   link = a CES OS address to open, or 'radio' for the Radio app. Leave out link and label for no button. */
pins:[
{country:'korpai',city:'Meza',lat:4.56,lon:-.08,name:'CES Headquarters',text:'Meza, Korpai. Exact address withheld.',link:'radio',label:'Open Radio'},
{country:'canada',city:'Toronto',lat:43.6532,lon:-79.3832,name:'CES Toronto Bureau',text:'CES Transmission Network. Exact address withheld.',link:'radio',label:'Open Radio'},
{country:'france',city:'Paris',lat:48.8566,lon:2.3522,name:'CES Paris Bureau',text:'CES Transmission Network. Exact address withheld.',link:'radio',label:'Open Radio'},
{country:'england',city:'London',lat:51.5074,lon:-0.1278,name:'CES London Bureau',text:'CES Transmission Network. Exact address withheld.',link:'radio',label:'Open Radio'},
{country:'italy',city:'Milano',lat:45.4642,lon:9.19,name:'CES Milan Bureau',text:'CES Transmission Network. Exact address withheld.',link:'radio',label:'Open Radio'},
{country:'japan',city:'Tokyo',lat:35.6812,lon:139.7671,name:'CES Tokyo Bureau',text:'CES Transmission Network. Exact address withheld.',link:'radio',label:'Open Radio'}
]
};
