'use strict';
/* =====================================================================
   Sample business data. Streets, places and routes are real (OpenStreetMap);
   drivers, plates, fares and the pay number are illustrative.
   ===================================================================== */
const TARIFF={small:{label:'Small Oii',seats:3,base:1500,km:800,min:40,floor:2500,pace:1},
              normal:{label:'Normal Oii',seats:4,base:2000,km:1100,min:50,floor:3500,pace:1},
              large:{label:'Large Oii',seats:6,base:3000,km:1500,min:70,floor:5000,pace:1},
              lux:{label:'Lux Oii',seats:4,base:5000,km:2400,min:120,floor:9000,pace:1},
              delivery:{label:'Delivery Oii',seats:0,base:1500,km:700,min:20,floor:2500,pace:1}};
const POOL=[['Juma M.','normal','Toyota IST, white'],['Neema K.','small','Toyota Passo, silver'],['Baraka S.','large','Toyota Noah, grey'],['Asha R.','normal','Toyota Raum, blue'],
  ['Salim H.','delivery','Suzuki Carry, white'],['Grace N.','lux','Toyota Crown, black'],['Hamisi O.','small','Suzuki Alto, red'],['Rehema J.','normal','Nissan Note, white'],
  ['Daudi P.','large','Toyota Alphard, pearl'],['Zawadi T.','delivery','Boxer 150 with cargo box'],['Khamis A.','normal','Toyota Spacio, silver'],['Upendo L.','small','Toyota Vitz, green'],
  ['Musa B.','lux','Mercedes-Benz E-Class, black'],['Halima D.','large','Toyota Sienta, white'],['Elia C.','delivery','Suzuki Carry, blue'],['Mwanaidi F.','normal','Toyota IST, red']]
  .map((p,i)=>({name:p[0],tier:p[1],veh:p[2],plate:'T '+(100+((i*137+311)%900))+' D'+'ABCDKLNR'[(i*3)%8]+'QRSTUVWZ'[(i*5)%8],rating:(4.6+((i*7)%4)/10).toFixed(1),trips:180+((i*613)%2400)}));
const PROV={mpesa:{n:'M-Pesa',code:'*150*00#'},mixx:{n:'Mixx by Yas',code:'*150*01#'},airtel:{n:'Airtel Money',code:'*150*60#'},halo:{n:'HaloPesa',code:'*150*88#'}};
const PAY_NUMBER='55 12 34';            // sample merchant number
const FAV={home:{name:'Sinza',lat:-6.7858,lon:39.2222},work:{name:'Posta',lat:-6.8165,lon:39.2894},
           market:{name:'Kariakoo Market',lat:-6.8187,lon:39.2746},airport:{name:'Julius Nyerere International Airport',lat:-6.8690,lon:39.2020}};
const START={lat:-6.8030,lon:39.2530};  // Magomeni

/* ---------- Words ---------- */
const T={en:{proto:'Prototype',pickup:'Pickup',moveMap:'Move the map to change your pickup point',whereTo:'Where to?',saved:'Saved places',sample:'sample',fHome:'Home',fWork:'Work',back:'Back',
  setOnMap:'Move the map to your destination',destLbl:'Destination',confirmDest:'Confirm destination',change:'Change',car:'Car',payment:'Payment',fareNote:'Sample fares. Real fares would follow LATRA rates.',
  finding:'Finding a driver near you',cancel:'Cancel',coming:'Your driver is on the way',min:'min',tell:'Give the driver this code when you board',callDriver:'Call driver',shareTrip:'Share trip',cancelRide:'Cancel ride',
  onWay:'On the way to',sos:'Emergency',arrived:'You have arrived',total:'Trip total',payOther:'Pay another way',thanks:'Thank you for riding with Oii',how:'Rate your driver',finish:'Done',
  chooseOnMap:'Choose on the map instead',payTitle:'How will you pay?',momo:'Mobile money',optNum:'Enter my number',optNumSub:'We send a payment request to your phone. You approve it with your PIN.',
  optUssd:'Pay by USSD',optUssdSub:'Choose your mobile money service and dial its code yourself.',orLbl:'Or',cash:'Cash',cashSub:'Pay the driver when you arrive.',phoneLbl:'Mobile money number',saveNum:'Use this number',pickNet:'Choose your mobile money service',
  searchPh:'Search a place, street or building',noRes:'No places match that search.',typeMore:'Type a place, street or building in Dar es Salaam.',
  request:r=>`Request ${r}`,away:m=>`${m} min away`,arr:m=>`${m} min trip`,sum:(k,m)=>`${k} km · about ${m} min`,kmLeft:k=>`· ${k} km left`,
  payAdd:'Mobile money · add details',payNum:n=>`Mobile money · ${n}`,payUssd:p=>`${p} · USSD`,payCash:'Cash',
  findSub:n=>`${n} drivers are within 2 km of your pickup.`,
  phoneBad:'Enter a valid Tanzanian mobile number, for example 712 345 678.',
  reqSent:n=>`A payment request was sent to ${n}. Enter your mobile money PIN on your phone to approve it.`,approved:'I have approved it',
  ussdLead:p=>`Dial this code on the phone that holds your ${p} account:`,dial:'Open the dialler',
  ussd1:'Choose the option to pay a business (Lipa).',ussd2:`Enter the Oii pay number ${PAY_NUMBER} (sample).`,ussd3:a=>`Enter ${a} and confirm with your PIN.`,paidBtn:'I have paid',
  cashPay:a=>`Hand ${a} to your driver in cash.`,cashBtn:'I have paid the driver',demoPay:'Prototype: no payment was requested and no money moved.',
  noRoute:'There is no drivable route to that point on this map. Choose a place nearer a road.',mapErr:'The map could not be loaded. Reload the page to try again.',
  dCallD:'The finished app phones your driver from here. This prototype cannot place calls.',dShare:'The finished app sends your live trip, the driver and the number plate to someone you choose. Nothing was sent from this prototype.',dSos:'The finished app alerts the safety team and your emergency contact with your live location. Nothing was sent from this prototype.'},
 sw:{proto:'Jaribio',pickup:'Utakapochukuliwa',moveMap:'Sogeza ramani kubadilisha mahali pa kuchukuliwa',whereTo:'Unaenda wapi?',saved:'Mahali ulipohifadhi',sample:'mfano',fHome:'Nyumbani',fWork:'Kazini',back:'Rudi',
  setOnMap:'Sogeza ramani hadi unakoenda',destLbl:'Unakoenda',confirmDest:'Thibitisha unakoenda',change:'Badilisha',car:'Gari',payment:'Malipo',fareNote:'Nauli za mfano. Nauli halisi zitafuata viwango vya LATRA.',
  finding:'Tunatafuta dereva aliye karibu nawe',cancel:'Ghairi',coming:'Dereva wako yuko njiani',min:'dak',tell:'Mpe dereva namba hii unapopanda',callDriver:'Mpigie dereva',shareTrip:'Tuma safari',cancelRide:'Ghairi safari',
  onWay:'Unaelekea',sos:'Dharura',arrived:'Umefika',total:'Jumla ya safari',payOther:'Lipa kwa njia nyingine',thanks:'Asante kwa kusafiri na Oii',how:'Mpe dereva wako alama',finish:'Maliza',
  chooseOnMap:'Chagua kwenye ramani',payTitle:'Utalipaje?',momo:'Pesa ya simu',optNum:'Weka namba yangu',optNumSub:'Tunatuma ombi la malipo kwenye simu yako. Unalithibitisha kwa PIN yako.',
  optUssd:'Lipa kwa USSD',optUssdSub:'Chagua huduma yako ya pesa ya simu kisha piga namba yake mwenyewe.',orLbl:'Au',cash:'Pesa taslimu',cashSub:'Mlipe dereva ukifika.',phoneLbl:'Namba ya pesa ya simu',saveNum:'Tumia namba hii',pickNet:'Chagua huduma yako ya pesa ya simu',
  searchPh:'Tafuta mahali, mtaa au jengo',noRes:'Hakuna mahali panapolingana na utafutaji huo.',typeMore:'Andika mahali, mtaa au jengo ndani ya Dar es Salaam.',
  request:r=>`Ita ${r}`,away:m=>`dakika ${m} kufika`,arr:m=>`safari ya dakika ${m}`,sum:(k,m)=>`km ${k} · takriban dakika ${m}`,kmLeft:k=>`· zimebaki km ${k}`,
  payAdd:'Pesa ya simu · weka taarifa',payNum:n=>`Pesa ya simu · ${n}`,payUssd:p=>`${p} · USSD`,payCash:'Pesa taslimu',
  findSub:n=>`Madereva ${n} wako ndani ya km 2 kutoka ulipo.`,
  phoneBad:'Weka namba sahihi ya simu ya Tanzania, kwa mfano 712 345 678.',
  reqSent:n=>`Ombi la malipo limetumwa kwa ${n}. Weka PIN yako ya pesa ya simu kwenye simu yako kulithibitisha.`,approved:'Nimethibitisha',
  ussdLead:p=>`Piga namba hii kwenye simu yenye akaunti yako ya ${p}:`,dial:'Fungua kipiga simu',
  ussd1:'Chagua sehemu ya kulipa biashara (Lipa).',ussd2:`Weka namba ya malipo ya Oii ${PAY_NUMBER} (mfano).`,ussd3:a=>`Weka ${a} kisha thibitisha kwa PIN yako.`,paidBtn:'Nimelipa',
  cashPay:a=>`Mpe dereva wako ${a} taslimu.`,cashBtn:'Nimemlipa dereva',demoPay:'Jaribio: hakuna ombi la malipo lililotumwa na hakuna pesa iliyohamishwa.',
  noRoute:'Hakuna njia ya gari hadi hapo kwenye ramani hii. Chagua mahali karibu na barabara.',mapErr:'Ramani haikuweza kupakiwa. Pakia ukurasa upya ujaribu tena.',
  dCallD:'App kamili itampigia dereva wako simu kutoka hapa. Jaribio hili haliwezi kupiga simu.',dShare:'App kamili itamtumia mtu utakayemchagua safari yako, dereva na namba ya chombo. Hakuna kilichotumwa kwenye jaribio hili.',dSos:'App kamili itaijulisha timu ya usalama na mtu wako wa dharura mahali ulipo. Hakuna kilichotumwa kwenye jaribio hili.'}};
Object.assign(T.en,{profile:'Profile',yourName:'Your name',yourRating:'Your rating',trips:'Trips',newR:'New',history:'Trip history',noTrips:'No trips yet. Completed trips appear here.',driveLbl:'Drive with Oii',driveBtn:'Register as a driver',driveOpen:'Open my driver profile',
  gave:(a,b)=>`You gave ★ ${a} · you received ★ ${b}`,seats:n=>`${n} seats`,parcel:'Parcels and documents',none:'No drivers nearby',chooseDrv:'Choose a driver',within:n=>`${n} within 2 km of your pickup`,swipeHint:'Swipe to compare drivers. The map highlights the one in view.',
  reqName:n=>`Request ${n}`,noDrv:r=>`No ${r} drivers are within 2 km right now. Go back and choose another category.`,tripsN:n=>`${n} trips`,kmAway:(k,m)=>`${k} km away · ${m} min`,sending:n=>`Sending your request to ${n}.`,
  chat:'Chat',callS:'Call',videoS:'Video',shareS:'Share',send:'Send',voice:'Voice',msgPh:'Message your driver',recording:'Recording voice note…',voiceNote:s=>`Voice note · ${s}`,chatNote:'Prototype: replies are simulated. Nothing is recorded or sent.',
  ringing:'Ringing…',connected:'Connected',audioCall:'Audio call',videoCall:'Video call',mute:'Mute',speaker:'Speaker',endCall:'End call',vidNote:'Live video appears here in the finished app',callNote:'Prototype: no real call is placed.',
  hello:'Hello, I have accepted your trip.',replies:['I am on my way.','Okay, I will find you there.','I am two minutes away.','Understood, thank you.'],theyRated:(n,s)=>`${n} rated you ★ ${s}.`,
  stepOf:a=>`Step ${a} of 4`,dv1:'Your driving licence',fullName:'Full name, as on the licence',licNo:'Driving licence number',verifyLic:'Verify licence',checking:'Checking…',dv2:'National ID (NIDA)',dv2sub:'A second check that the licence belongs to you.',nidaNo:'NIDA number (20 digits)',verifyNida:'Verify with NIDA',
  dv3:'Your vehicle',category:'Category',makeModel:'Make, model and colour',plateNo:'Number plate',next:'Continue',dv4:'Five photos of your vehicle',submitApp:'Submit application',dvNote:'Prototype: nothing is checked, uploaded or stored. Use made-up numbers, not your real ones.',
  errName:'Enter your full name.',errLic:'Enter the number printed on your licence.',errNida:'A NIDA number has 20 digits.',errVeh:'Choose a category, then enter the vehicle and its number plate.',errShots:n=>`Add all five photos. ${n} still missing.`,
  shots:['Front, straight on','Left side','Right side','Rear','Front, at 45°'],addPhoto:'Add photo',retake:'Retake',licOk:'Licence verified (simulated)',nidaOk:'NIDA verified (simulated)',photosOk:'Vehicle photos: 5 of 5',review:'Application under review',reviewSub:'In the finished app, the Oii team approves your account before you can go online.',drvRating:'Driver rating'});
Object.assign(T.sw,{profile:'Wasifu',yourName:'Jina lako',yourRating:'Alama zako',trips:'Safari',newR:'Mpya',history:'Historia ya safari',noTrips:'Bado hakuna safari. Safari ulizomaliza zitaonekana hapa.',driveLbl:'Endesha na Oii',driveBtn:'Jisajili kama dereva',driveOpen:'Fungua wasifu wangu wa udereva',
  gave:(a,b)=>`Ulitoa ★ ${a} · ulipewa ★ ${b}`,seats:n=>`viti ${n}`,parcel:'Vifurushi na nyaraka',none:'Hakuna dereva karibu',chooseDrv:'Chagua dereva',within:n=>`${n} ndani ya km 2 kutoka ulipo`,swipeHint:'Telezesha kulinganisha madereva. Ramani inaonyesha unayemtazama.',
  reqName:n=>`Mwite ${n}`,noDrv:r=>`Hakuna dereva wa ${r} ndani ya km 2 kwa sasa. Rudi uchague aina nyingine.`,tripsN:n=>`safari ${n}`,kmAway:(k,m)=>`km ${k} · dakika ${m}`,sending:n=>`Tunatuma ombi lako kwa ${n}.`,
  chat:'Ujumbe',callS:'Piga',videoS:'Video',shareS:'Tuma',send:'Tuma',voice:'Sauti',msgPh:'Mwandikie dereva wako',recording:'Inarekodi ujumbe wa sauti…',voiceNote:s=>`Ujumbe wa sauti · ${s}`,chatNote:'Jaribio: majibu ni ya kuigiza. Hakuna kinachorekodiwa wala kutumwa.',
  ringing:'Inaita…',connected:'Imeunganishwa',audioCall:'Simu ya sauti',videoCall:'Simu ya video',mute:'Zima sauti',speaker:'Spika',endCall:'Kata simu',vidNote:'Video ya moja kwa moja itaonekana hapa kwenye app kamili',callNote:'Jaribio: hakuna simu halisi inayopigwa.',
  hello:'Habari, nimekubali safari yako.',replies:['Niko njiani.','Sawa, nitakukuta hapo.','Nimebakiza dakika mbili.','Nimeelewa, asante.'],theyRated:(n,s)=>`${n} amekupa ★ ${s}.`,
  stepOf:a=>`Hatua ${a} kati ya 4`,dv1:'Leseni yako ya udereva',fullName:'Jina kamili, kama lilivyo kwenye leseni',licNo:'Namba ya leseni ya udereva',verifyLic:'Hakiki leseni',checking:'Inahakiki…',dv2:'Kitambulisho cha Taifa (NIDA)',dv2sub:'Uhakiki wa pili kwamba leseni ni yako.',nidaNo:'Namba ya NIDA (tarakimu 20)',verifyNida:'Hakiki na NIDA',
  dv3:'Chombo chako',category:'Aina',makeModel:'Aina, modeli na rangi',plateNo:'Namba ya usajili',next:'Endelea',dv4:'Picha tano za chombo chako',submitApp:'Tuma maombi',dvNote:'Jaribio: hakuna kinachohakikiwa, kupakiwa wala kuhifadhiwa. Tumia namba za kubuni, si zako halisi.',
  errName:'Weka jina lako kamili.',errLic:'Weka namba iliyochapishwa kwenye leseni yako.',errNida:'Namba ya NIDA ina tarakimu 20.',errVeh:'Chagua aina, kisha weka chombo na namba yake ya usajili.',errShots:n=>`Weka picha zote tano. Bado ${n}.`,
  shots:['Mbele, moja kwa moja','Upande wa kushoto','Upande wa kulia','Nyuma','Mbele, pembe ya 45°'],addPhoto:'Weka picha',retake:'Piga tena',licOk:'Leseni imehakikiwa (kuigiza)',nidaOk:'NIDA imehakikiwa (kuigiza)',photosOk:'Picha za chombo: 5 kati ya 5',review:'Maombi yanapitiwa',reviewSub:'Kwenye app kamili, timu ya Oii itaidhinisha akaunti yako kabla hujaanza kazi.',drvRating:'Alama za udereva'});
Object.assign(T.en,{installHint:"Install Oii on your phone: open your browser's Share or menu button, then choose Add to Home Screen.",outside:'You are outside the test area, which covers central Dar es Salaam. Move the map to set your pickup.',noGps:'Your location is not available. Allow location for Oii in your phone settings, or move the map to set your pickup.'});
Object.assign(T.sw,{installHint:'Weka Oii kwenye simu yako: fungua kitufe cha Share au menyu ya kivinjari, kisha chagua Add to Home Screen.',outside:'Uko nje ya eneo la majaribio, ambalo ni katikati ya Dar es Salaam. Sogeza ramani kuweka mahali pa kuchukuliwa.',noGps:'Mahali ulipo hapapatikani. Ruhusu Oii kutumia mahali kwenye mipangilio ya simu yako, au sogeza ramani kuweka mahali pa kuchukuliwa.'});
Object.assign(T.en,{obTitle:'Welcome to Oii',obSub:'Create your account to get started.',obName:'Full name',obPhone:'Mobile number',obGo:'Create account',obNote:'Prototype: your details stay on this device and no code is sent.',errObName:'Enter your name.',
  roleTitle:'How will you use Oii?',roleRide:'I need rides',roleRideSub:'Book rides and deliveries around the city.',roleDrive:'I want to drive',roleDriveSub:'Register your vehicle and take trips.',roleNote:'You can change this later from your profile.',resetApp:'Reset the app and start again'});
Object.assign(T.sw,{obTitle:'Karibu Oii',obSub:'Fungua akaunti yako ili uanze.',obName:'Jina kamili',obPhone:'Namba ya simu',obGo:'Fungua akaunti',obNote:'Jaribio: taarifa zako zinabaki kwenye kifaa hiki na hakuna namba ya uthibitisho inayotumwa.',errObName:'Weka jina lako.',
  roleTitle:'Utatumiaje Oii?',roleRide:'Nahitaji usafiri',roleRideSub:'Agiza safari na usafirishaji wa mizigo mjini.',roleDrive:'Nataka kuendesha',roleDriveSub:'Sajili chombo chako upokee safari.',roleNote:'Unaweza kubadilisha baadaye kwenye wasifu wako.',resetApp:'Anza upya app'});
const KIND={area:['Area','Eneo'],road:['Road','Barabara'],hospital:['Hospital','Hospitali'],clinic:['Clinic','Zahanati'],marketplace:['Market','Soko'],university:['University','Chuo kikuu'],college:['College','Chuo'],school:['School','Shule'],bank:['Bank','Benki'],restaurant:['Restaurant','Mgahawa'],cafe:['Café','Mkahawa'],bar:['Bar','Baa'],fuel:['Fuel station','Kituo cha mafuta'],place_of_worship:['Place of worship','Nyumba ya ibada'],bus_station:['Bus station','Kituo cha mabasi'],ferry_terminal:['Ferry','Kivuko'],police:['Police','Polisi'],pharmacy:['Pharmacy','Duka la dawa'],cinema:['Cinema','Sinema'],embassy:['Embassy','Ubalozi'],townhall:['Government office','Ofisi ya serikali'],library:['Library','Maktaba'],hotel:['Hotel','Hoteli'],guest_house:['Guest house','Nyumba ya wageni'],museum:['Museum','Makumbusho'],attraction:['Attraction','Kivutio'],mall:['Shopping mall','Jengo la maduka'],supermarket:['Supermarket','Supamaketi'],aerodrome:['Airport','Uwanja wa ndege'],terminal:['Airport terminal','Jengo la abiria'],stadium:['Stadium','Uwanja wa michezo'],park:['Park','Bustani'],station:['Station','Kituo']};

/* ---------- State ---------- */
let S={screen:'home',lang:'en',pick:null,dest:null,ride:'normal',pay:{method:'momo',via:null,phone:'',prov:null},stars:0,view:null,name:'',trips:[],drvReg:null,reg:null,role:null};
const R={ready:false,route:null,appr:null,cars:[],phase:0,dur:0,pin:'4729',payAfter:null};
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const t=k=>T[S.lang][k];
const tsh=n=>'TSh '+Math.round(n).toLocaleString('en-US');
const fmtPhone=p=>'0'+p.slice(0,3)+' '+p.slice(3,6)+' '+p.slice(6);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};

/* =====================================================================
   Map data
   ===================================================================== */
const KX=Math.cos(6.82*Math.PI/180),MPU=1.1132;      // metres per map unit (1e-5 degree)
let meta,nN,nW,wS,wN,nX,nY,wNm,wC,wO,MAXX,MAXY;
let cells,GX,GY;const CELL=1000;
let adjS,adjT,adjC,mainMask,nodeName,ngS,ngN,NGX,NGY;const NC=250;
let searchIx=[];
const SPEED=[50,40,35,30,22,10,5].map(v=>v/3.6);
const U=(lat,lon)=>({x:(lon-meta.box[1])*meta.q,y:(lat-meta.box[0])*meta.q});
const distM=(x1,y1,x2,y2)=>Math.hypot((x2-x1)*KX,y2-y1)*MPU;

async function loadMap(){
  const[buf,m]=await Promise.all([fetch('map.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{if(b.byteLength<16||new Uint32Array(b.slice(0,4))[0]!==0x4949304F)throw 0;return b}).catch(()=>fetch('map.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer)),fetch('meta.json').then(r=>{if(!r.ok)throw 0;return r.json()})]);
  meta=m;[MAXX,MAXY]=m.max;
  const h=new Uint32Array(buf,0,4);nN=h[1];nW=h[2];const nR=h[3];let o=16;
  wS=new Uint32Array(buf,o,nW+1);o+=4*(nW+1);wN=new Uint32Array(buf,o,nR);o+=4*nR;
  nX=new Uint16Array(buf,o,nN);o+=2*nN;nY=new Uint16Array(buf,o,nN);o+=2*nN;wNm=new Uint16Array(buf,o,nW);o+=2*nW;
  wC=new Uint8Array(buf,o,nW);o+=nW;wO=new Int8Array(buf,o,nW);
  // grid of ways for drawing
  GX=Math.floor(MAXX/CELL)+1;GY=Math.floor(MAXY/CELL)+1;cells=Array.from({length:GX*GY},()=>[[],[],[],[],[],[],[]]);
  for(let w=0;w<nW;w++){let a=1e9,b=1e9,c=-1,d=-1;for(let i=wS[w];i<wS[w+1];i++){const n=wN[i];if(nX[n]<a)a=nX[n];if(nX[n]>c)c=nX[n];if(nY[n]<b)b=nY[n];if(nY[n]>d)d=nY[n]}
    for(let gx=Math.floor(a/CELL);gx<=Math.floor(c/CELL);gx++)for(let gy=Math.floor(b/CELL);gy<=Math.floor(d/CELL);gy++)cells[gy*GX+gx][wC[w]].push(w)}
  // routing graph (classes 0-5 are drivable), main connected part only
  const deg=new Uint32Array(nN+1),par=new Uint32Array(nN);for(let i=0;i<nN;i++)par[i]=i;
  const find=i=>{while(par[i]!==i){par[i]=par[par[i]];i=par[i]}return i};
  nodeName=new Uint16Array(nN);
  for(let w=0;w<nW;w++){if(wC[w]>5)continue;for(let i=wS[w];i<wS[w+1];i++){const n=wN[i];if(wNm[w]&&!nodeName[n])nodeName[n]=wNm[w];
    if(i>wS[w]){const p=wN[i-1];if(wO[w]>=0)deg[p]++;if(wO[w]<=0)deg[n]++;const ra=find(p),rb=find(n);if(ra!==rb)par[ra]=rb}}}
  adjS=new Uint32Array(nN+1);for(let i=0;i<nN;i++)adjS[i+1]=adjS[i]+deg[i];
  adjT=new Uint32Array(adjS[nN]);adjC=new Uint8Array(adjS[nN]);const fill=adjS.slice(0,nN);
  for(let w=0;w<nW;w++){if(wC[w]>5)continue;for(let i=wS[w]+1;i<wS[w+1];i++){const p=wN[i-1],n=wN[i];
    if(wO[w]>=0){adjT[fill[p]]=n;adjC[fill[p]++]=wC[w]}if(wO[w]<=0){adjT[fill[n]]=p;adjC[fill[n]++]=wC[w]}}}
  const size=new Uint32Array(nN);let root=0;for(let i=0;i<nN;i++){const r=find(i);if(++size[r]>size[root])root=r}
  mainMask=new Uint8Array(nN);for(let i=0;i<nN;i++)if(adjS[i+1]>adjS[i]&&find(i)===root)mainMask[i]=1;
  // grid of drivable nodes for snapping
  NGX=Math.floor(MAXX/NC)+1;NGY=Math.floor(MAXY/NC)+1;ngS=new Uint32Array(NGX*NGY+1);
  for(let i=0;i<nN;i++)if(mainMask[i])ngS[Math.floor(nY[i]/NC)*NGX+Math.floor(nX[i]/NC)+1]++;
  for(let i=0;i<NGX*NGY;i++)ngS[i+1]+=ngS[i];ngN=new Uint32Array(ngS[NGX*NGY]);const f2=ngS.slice(0,NGX*NGY);
  for(let i=0;i<nN;i++)if(mainMask[i])ngN[f2[Math.floor(nY[i]/NC)*NGX+Math.floor(nX[i]/NC)]++]=i;
  // search index: areas, points of interest, named roads
  for(const p of m.places)searchIx.push({n:p[0],l:p[0].toLowerCase(),x:p[1],y:p[2],k:'area',r:0});
  for(const p of m.poi)searchIx.push({n:p[0],l:p[0].toLowerCase(),x:p[1],y:p[2],k:p[3],r:1});
  const seen=new Set();for(let w=0;w<meta.clsStart[5];w++){const id=wNm[w];if(!id||seen.has(id))continue;seen.add(id);const n=wN[(wS[w]+wS[w+1])>>1];searchIx.push({n:m.names[id],l:m.names[id].toLowerCase(),x:nX[n],y:nY[n],k:'road',r:2})}
  gDist=new Float32Array(nN);gPrev=new Int32Array(nN);stamp=new Uint32Array(nW);
}

function nearestNode(x,y,named){let best=-1,bd=1e18;const cx=Math.floor(x/NC),cy=Math.floor(y/NC);
  for(let r=0;r<40;r++){if(best>=0&&(r-1)*NC>Math.sqrt(bd))break;
    for(let gy=cy-r;gy<=cy+r;gy++){if(gy<0||gy>=NGY)continue;for(let gx=cx-r;gx<=cx+r;gx++){if(gx<0||gx>=NGX)continue;if(Math.max(Math.abs(gx-cx),Math.abs(gy-cy))!==r)continue;
      const c=gy*NGX+gx;for(let i=ngS[c];i<ngS[c+1];i++){const n=ngN[i];if(named&&!nodeName[n])continue;const dx=(nX[n]-x)*KX,dy=nY[n]-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=n}}}}}
  return best}
function nearestPlace(x,y,maxU){let b=null,bd=(maxU||3000)**2;for(const p of meta.places){const dx=(p[1]-x)*KX,dy=p[2]-y,d=dx*dx+dy*dy;if(d<bd){bd=d;b=p}}return b?b[0]:''}
function address(x,y){const n=nearestNode(x,y,true);let road='';if(n>=0&&distM(x,y,nX[n],nY[n])<160)road=meta.names[nodeName[n]];const area=nearestPlace(x,y);
  return road&&area&&road!==area?road+', '+area:road||area||'Dar es Salaam'}

/* ---------- Shortest route by travel time (A*) ---------- */
let gDist,gPrev;
function findRoute(a,b){
  if(a<0||b<0)return null;gDist.fill(Infinity);gDist[a]=0;gPrev[a]=-1;const bx=nX[b],by=nY[b];
  const hn=[a],hf=[0];
  const push=(n,f)=>{let i=hn.length;hn.push(n);hf.push(f);while(i>0){const p=(i-1)>>1;if(hf[p]<=f)break;hn[i]=hn[p];hf[i]=hf[p];i=p}hn[i]=n;hf[i]=f};
  const pop=()=>{const top=hn[0],n=hn.pop(),f=hf.pop(),L=hn.length;if(L){let i=0;for(;;){let c=2*i+1;if(c>=L)break;if(c+1<L&&hf[c+1]<hf[c])c++;if(hf[c]>=f)break;hn[i]=hn[c];hf[i]=hf[c];i=c}hn[i]=n;hf[i]=f}return top};
  let ok=false;
  while(hn.length){const f0=hf[0],u=pop();if(u===b){ok=true;break}const gu=gDist[u];if(f0>gu+distM(nX[u],nY[u],bx,by)/SPEED[0]+.5)continue;
    for(let e=adjS[u];e<adjS[u+1];e++){const v=adjT[e],g=gu+distM(nX[u],nY[u],nX[v],nY[v])/SPEED[adjC[e]];if(g<gDist[v]){gDist[v]=g;gPrev[v]=u;push(v,g+distM(nX[v],nY[v],bx,by)/SPEED[0])}}}
  if(!ok)return null;const ns=[];for(let n=b;n!==-1;n=gPrev[n])ns.push(n);ns.reverse();
  const pts=new Float32Array(ns.length*2),cum=new Float32Array(ns.length);
  for(let i=0;i<ns.length;i++){pts[2*i]=nX[ns[i]];pts[2*i+1]=nY[ns[i]];if(i)cum[i]=cum[i-1]+distM(pts[2*i-2],pts[2*i-1],pts[2*i],pts[2*i+1])}
  return{pts,cum,m:cum[ns.length-1],s:gDist[b]*2};   // doubled for junctions and Dar es Salaam traffic
}
function along(r,f){const d=Math.min(1,Math.max(0,f))*r.m;let lo=0,hi=r.cum.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(r.cum[mid]<=d)lo=mid;else hi=mid}
  const seg=r.cum[hi]-r.cum[lo]||1,k=(d-r.cum[lo])/seg,x1=r.pts[2*lo],y1=r.pts[2*lo+1],x2=r.pts[2*hi],y2=r.pts[2*hi+1];
  return{x:x1+(x2-x1)*k,y:y1+(y2-y1)*k,a:Math.atan2(-(y2-y1),(x2-x1)*KX),i:hi}}

/* =====================================================================
   Map drawing
   ===================================================================== */
const cv=$('#map'),cx=cv.getContext('2d'),base=document.createElement('canvas'),bx=base.getContext('2d');
let W=0,H=0,DPR=1,dirty=true,stamp,renderId=0;
const V={cx:0,cy:0,z:.2};
const sx=x=>(x-V.cx)*KX*V.z+W/2,sy=y=>(V.cy-y)*V.z+H/2;
const wx=px=>V.cx+(px-W/2)/(KX*V.z),wy=py=>V.cy-(py-H/2)/V.z;
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;DPR=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;for(const c of[cv,base]){c.width=Math.round(W*DPR);c.height=Math.round(H*DPR)}dirty=true}
function clampView(){V.z=Math.min(3,Math.max(Math.max(W/(MAXX*KX),H/MAXY)*.9,V.z));V.cx=Math.min(MAXX,Math.max(0,V.cx));V.cy=Math.min(MAXY,Math.max(0,V.cy));dirty=true}
function fit(xs,pad){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<xs.length;i+=2){a=Math.min(a,xs[i]);c=Math.max(c,xs[i]);b=Math.min(b,xs[i+1]);d=Math.max(d,xs[i+1])}
  pad=pad||72;V.cx=(a+c)/2;V.cy=(b+d)/2;V.z=Math.min(1.1,(W-2*pad)/Math.max(40,(c-a)*KX),(H-2*pad)/Math.max(40,d-b));clampView()}

function rings(g,list){g.beginPath();for(const poly of list)for(const r of poly){for(let i=0;i<r.length;i+=2){const X=sx(r[i]),Y=sy(r[i+1]);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath()}}
function strokes(g,list){g.beginPath();for(const r of list)for(let i=0;i<r.length;i+=2){const X=sx(r[i]),Y=sy(r[i+1]);i?g.lineTo(X,Y):g.moveTo(X,Y)}}
const FONT='Coelacanth, Georgia, serif';
function drawBase(){
  const g=bx,z=V.z;g.setTransform(DPR,0,0,DPR,0,0);g.lineJoin='round';g.lineCap='round';
  g.fillStyle='#E4ECF7';g.fillRect(0,0,W,H);
  rings(g,meta.land);g.fillStyle='#fff';g.fill('evenodd');g.strokeStyle='#9fb4d6';g.lineWidth=1;g.stroke();
  rings(g,meta.green);g.fillStyle='#f1f1f1';g.fill('evenodd');
  rings(g,meta.water);g.fillStyle='#E4ECF7';g.fill('evenodd');
  strokes(g,meta.river);g.strokeStyle='#cddbf0';g.lineWidth=Math.max(1,6*z);g.stroke();
  strokes(g,meta.taxiway);g.strokeStyle='#dedede';g.lineWidth=Math.max(1,18*z);g.stroke();
  strokes(g,meta.runway);g.strokeStyle='#cfcfcf';g.lineWidth=Math.max(2,40*z);g.lineCap='butt';g.stroke();g.lineCap='round';
  if(z>.06){strokes(g,meta.rail);g.strokeStyle='#777';g.lineWidth=1;g.setLineDash([6,4]);g.stroke();g.setLineDash([])}
  // streets, minor first
  const x0=Math.max(0,Math.floor(wx(-20)/CELL)),x1=Math.min(GX-1,Math.floor(wx(W+20)/CELL)),y0=Math.max(0,Math.floor(wy(H+20)/CELL)),y1=Math.min(GY-1,Math.floor(wy(-20)/CELL));
  const show=[true,true,true,z>.035,z>.11,z>.42,z>.42];
  const style=[['#000',Math.min(13,Math.max(2.4,13*z))],['#151515',Math.min(11,Math.max(1.7,11*z))],['#555',Math.min(9,Math.max(1.2,9*z))],['#8c8c8c',Math.min(8,Math.max(.9,8*z))],['#c2c2c2',Math.min(7,Math.max(.7,6.5*z))],['#dadada',Math.max(.7,3.5*z)],['#dadada',Math.max(.7,3.5*z)]];
  const labels=[];renderId++;
  for(let k=6;k>=0;k--){if(!show[k])continue;g.beginPath();
    for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const list=cells[gy*GX+gx][k];
      for(let q=0;q<list.length;q++){const w=list[q];if(stamp[w]===renderId)continue;stamp[w]=renderId;const a=wS[w],b=wS[w+1];let len=0,px=0,py=0;
        for(let i=a;i<b;i++){const n=wN[i],X=sx(nX[n]),Y=sy(nY[n]);if(i===a)g.moveTo(X,Y);else{g.lineTo(X,Y);len+=Math.abs(X-px)+Math.abs(Y-py)}px=X;py=Y}
        if(wNm[w]&&(k<4||z>.75)&&len>46&&k<6){const mid=(a+b)>>1,n1=wN[Math.max(a,mid-1)],n2=wN[Math.min(b-1,mid+1)];labels.push([k,wNm[w],(sx(nX[n1])+sx(nX[n2]))/2,(sy(nY[n1])+sy(nY[n2]))/2,Math.atan2(sy(nY[n2])-sy(nY[n1]),sx(nX[n2])-sx(nX[n1])),len])}}}
    if(k===4&&z>.55){g.strokeStyle='#b3b3b3';g.lineWidth=style[k][1]+1.6;g.stroke();g.strokeStyle='#fff';g.lineWidth=style[k][1];g.stroke()}
    else{g.strokeStyle=style[k][0];g.lineWidth=style[k][1];g.stroke()}}
  // names
  const placed=[];const free=(x,y,r)=>{if(x<r*.4||x>W-r*.4||y<10||y>H-10)return false;for(const p of placed){const d=Math.hypot(p[0]-x,p[1]-y);if(d<(p[2]+r)*.85)return false}return true};
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  if(z<1.6)for(const p of meta.places){if(p[3]>1&&z<.13)continue;if(p[3]>0&&z<.035)continue;const X=sx(p[1]),Y=sy(p[2]);if(X<-50||X>W+50||Y<0||Y>H)continue;
    const big=p[3]<=1;g.font=(big?'700 12px ':'italic 400 12.5px ')+FONT;const s=big?p[0].toUpperCase():p[0];if('letterSpacing'in g)g.letterSpacing=big?'1.5px':'0px';const tw=g.measureText(s).width;
    if(!free(X,Y,tw/2+6))continue;placed.push([X,Y,tw/2+6]);g.strokeStyle='#fff';g.lineWidth=4;g.strokeText(s,X,Y);g.fillStyle=big?'#222':'#444';g.fillText(s,X,Y)}
  if('letterSpacing'in g)g.letterSpacing='0px';
  labels.sort((a,b)=>a[0]-b[0]||b[5]-a[5]);const used=new Map();
  for(const[k,id,X,Y,ang,len]of labels){if(z<.16&&k>1)continue;if(z<.3&&k>2)continue;const name=meta.names[id];g.font=(k<2?'700 ':'400 ')+(k<3?'11.5px ':'10.5px ')+FONT;const tw=g.measureText(name).width;
    if(len<tw*.55)continue;const u=used.get(id);if(u&&u.some(p=>Math.hypot(p[0]-X,p[1]-Y)<260))continue;if(!free(X,Y,tw/2+4))continue;placed.push([X,Y,tw/2+4]);(u||used.set(id,[]).get(id)).push([X,Y]);
    let a=ang;if(a>Math.PI/2)a-=Math.PI;if(a<-Math.PI/2)a+=Math.PI;g.save();g.translate(X,Y);g.rotate(a);g.strokeStyle='#fff';g.lineWidth=3.5;g.strokeText(name,0,0);g.fillStyle='#111';g.fillText(name,0,0);g.restore()}
  if(z>.8){g.textAlign='left';g.font='400 10.5px '+FONT;let c=0;for(const p of meta.poi){const X=sx(p[1]),Y=sy(p[2]);if(X<0||X>W||Y<0||Y>H)continue;const tw=g.measureText(p[0]).width;if(tw>150||!free(X+tw/2+6,Y,tw/2+8))continue;placed.push([X+tw/2+6,Y,tw/2+8]);
      g.beginPath();g.arc(X,Y,2.4,0,7);g.fillStyle='#111';g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.strokeText(p[0],X+6,Y);g.fillText(p[0],X+6,Y);if(++c>36)break}}
}
function routeLine(r,from,to,color,w){cx.beginPath();const a=along(r,from),b=along(r,to);cx.moveTo(sx(a.x),sy(a.y));for(let i=a.i;i<b.i;i++)cx.lineTo(sx(r.pts[2*i]),sy(r.pts[2*i+1]));cx.lineTo(sx(b.x),sy(b.y));cx.strokeStyle=color;cx.lineWidth=w;cx.stroke()}
function carIcon(x,y,a,lead){cx.save();cx.translate(sx(x),sy(y));cx.rotate(a);const L=lead?20:14,B=lead?11:8;cx.beginPath();cx.roundRect(-L/2,-B/2,L,B,3);cx.fillStyle=lead?'#14305F':'#3a3a3a';cx.fill();cx.strokeStyle='#fff';cx.lineWidth=lead?2.5:1.6;cx.stroke();cx.fillStyle='#fff';cx.fillRect(L/2-5,-B/2+2,2,B-4);cx.restore()}
function marker(p,square){const X=sx(p.x),Y=sy(p.y);cx.fillStyle=square?'#14305F':'#0b0b0b';cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();if(square)cx.rect(X-8,Y-8,16,16);else cx.arc(X,Y,9,0,7);cx.fill();cx.stroke();cx.fillStyle='#fff';cx.beginPath();if(square)cx.rect(X-2.5,Y-2.5,5,5);else cx.arc(X,Y,3,0,7);cx.fill()}

/* ---------- Roaming drivers ---------- */
function spawnCars(){R.cars=[];R.sel=null;if(!S.pick)return;for(let tries=0;R.cars.length<POOL.length&&tries<500;tries++){
    const n=nearestNode(S.pick.x+(Math.random()-.5)*3000/KX,S.pick.y+(Math.random()-.5)*3000);if(n<0||adjS[n+1]===adjS[n])continue;R.cars.push({a:n,b:adjT[adjS[n]],t:Math.random(),x:nX[n],y:nY[n],ang:0,d:POOL[R.cars.length]})}}
function moveCars(dt){for(const c of R.cars){const len=distM(nX[c.a],nY[c.a],nX[c.b],nY[c.b])||1;c.t+=9*dt/len;
    while(c.t>=1){c.t-=1;const s=adjS[c.b],e=adjS[c.b+1];let nx=c.a;if(e>s){nx=adjT[s+Math.floor(Math.random()*(e-s))];if(nx===c.a&&e-s>1)nx=adjT[s+(Math.floor(Math.random()*(e-s))+1)%(e-s)]}if(e>s&&S.pick&&distM(nX[c.b],nY[c.b],S.pick.x,S.pick.y)>1600){let bd=1e9;for(let q=s;q<e;q++){const d=distM(nX[adjT[q]],nY[adjT[q]],S.pick.x,S.pick.y);if(d<bd){bd=d;nx=adjT[q]}}}c.a=c.b;c.b=nx;if(c.a===c.b)c.t=0}
    c.x=nX[c.a]+(nX[c.b]-nX[c.a])*c.t;c.y=nY[c.a]+(nY[c.b]-nY[c.a])*c.t;if(c.a!==c.b)c.ang=Math.atan2(-(nY[c.b]-nY[c.a]),(nX[c.b]-nX[c.a])*KX)}}
const nearCars=()=>R.cars.filter(c=>distM(c.x,c.y,S.pick.x,S.pick.y)<2000).length;

/* ---------- Frame ---------- */
let last=0;
function frame(now){requestAnimationFrame(frame);if(!R.ready||!W)return;const dt=Math.min(.1,(now-last)/1000);last=now;
  const f=R.dur?(now-R.phase)/R.dur:0;
  if(S.screen==='finding'&&f>=1)return assign();
  if(S.screen==='coming'){if(f>=1)return go('trip');$('#etaNum').textContent=Math.max(1,Math.ceil(R.appr.s*(1-f)/60))}
  if(S.screen==='trip'){if(f>=1)return go('arrive');$('#tripNum').textContent=Math.max(1,Math.ceil(R.route.s*TARIFF[S.ride].pace*(1-f)/60));$('#tripKm').textContent=t('kmLeft')((R.route.m*(1-f)/1000).toFixed(1));$('#tripBar').style.width=f*100+'%'}
  if(dirty){drawBase();dirty=false}
  cx.setTransform(1,0,0,1,0,0);cx.drawImage(base,0,0);cx.setTransform(DPR,0,0,DPR,0,0);cx.lineJoin='round';cx.lineCap='round';
  const roam=['home','pickdest','ride','drivers','finding'].includes(S.screen);
  if(S.screen==='drivers'){cx.beginPath();cx.arc(sx(S.pick.x),sy(S.pick.y),2000/MPU*V.z,0,7);cx.setLineDash([4,6]);cx.strokeStyle='#14305F';cx.lineWidth=1.2;cx.stroke();cx.setLineDash([])}
  if(roam){moveCars(dt);for(const c of R.cars)carIcon(c.x,c.y,c.ang,false)}
  if(R.route&&S.screen!=='home'&&S.screen!=='pickdest'){const done=S.screen==='trip'?f:S.screen==='arrive'||S.screen==='rate'?1:0;
    routeLine(R.route,0,1,'#fff',9);if(done>0)routeLine(R.route,0,done,'#a9c1ea',5);if(done<1)routeLine(R.route,done,1,'#3F7FD9',5);
    marker(S.pick,false);marker(S.dest,true)}
  if(R.sel&&(S.screen==='drivers'||S.screen==='finding'))carIcon(R.sel.x,R.sel.y,R.sel.ang,true);
  if(S.screen==='coming'&&R.appr){routeLine(R.appr,f,1,'#fff',7);cx.setLineDash([2,7]);routeLine(R.appr,f,1,'#3F7FD9',3);cx.setLineDash([]);const p=along(R.appr,f);carIcon(p.x,p.y,p.a,true)}
  if(S.screen==='trip'){const p=along(R.route,f);carIcon(p.x,p.y,p.a,true)}
}

/* ---------- Pan and zoom ---------- */
const ptr=new Map();let pinch=0,moved=false;
function zoomAt(k,px,py){const X=wx(px),Y=wy(py);V.z*=k;clampView();V.cx+=X-wx(px);V.cy+=Y-wy(py);clampView()}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.offsetX,e.offsetY]);moved=false;cv.style.cursor='grabbing';$('#pin').classList.add('up')});
cv.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(!p||!R.ready)return;const nxp=[e.offsetX,e.offsetY];
  if(ptr.size===1){V.cx-=(nxp[0]-p[0])/(KX*V.z);V.cy+=(nxp[1]-p[1])/V.z;clampView();moved=true}
  ptr.set(e.pointerId,nxp);
  if(ptr.size===2){const[a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt(d/pinch,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;moved=true}});
const up=e=>{ptr.delete(e.pointerId);pinch=0;cv.style.cursor='grab';if(!ptr.size){$('#pin').classList.remove('up');if(moved)settle()}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();if(!R.ready)return;zoomAt(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY);clearTimeout(settle.t);settle.t=setTimeout(settle,200)},{passive:false});
cv.addEventListener('dblclick',e=>{if(R.ready){zoomAt(1.8,e.offsetX,e.offsetY);settle()}});
// after the map stops moving, the centre pin sets the pickup (home) or the destination (choose on map)
function settle(){if(!R.ready)return;S.view=[V.cx,V.cy,V.z];
  if(S.screen==='home'){const n=nearestNode(V.cx,V.cy);S.pick={x:nX[n],y:nY[n],n,label:address(nX[n],nY[n])};if(nearCars()<8)spawnCars();paint()}
  if(S.screen==='pickdest'){const n=nearestNode(V.cx,V.cy);R.pd={x:nX[n],y:nY[n],n,name:address(nX[n],nY[n])};$('#pdTxt').textContent=R.pd.name}}

/* =====================================================================
   Screens
   ===================================================================== */
function fare(r){const k=TARIFF[r];if(!R.route)return 0;return Math.max(k.floor,Math.round((k.base+k.km*R.route.m/1000+k.min*R.route.s*k.pace/60)/100)*100)}
const carEta=c=>Math.max(1,Math.round(distM(c.x,c.y,S.pick.x,S.pick.y)*1.5/SPEED[3]*2/60));
function etaTo(r){let b=0;for(const c of R.cars)if(c.d.tier===r){const e=carEta(c);if(!b||e<b)b=e}return b}
function payLabel(){const p=S.pay;return p.method==='cash'?t('payCash'):p.via==='number'?t('payNum')(fmtPhone(p.phone)):p.via==='ussd'?t('payUssd')(PROV[p.prov].n):t('payAdd')}
const payReady=()=>S.pay.method==='cash'||!!S.pay.via;

function paint(){
  document.documentElement.lang=S.lang;$('#langBtn').textContent=$('#obLang').textContent=S.lang==='en'?'SW':'EN';
  $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$('#q').placeholder=t('searchPh');
  $$('[data-screen]').forEach(e=>e.hidden=e.dataset.screen!==S.screen);
  $('#pin').style.display=(S.screen==='home'||S.screen==='pickdest')&&R.ready?'':'none';
  if(S.pick){$('#pickTxt').textContent=S.pick.label;$('#sPick').textContent=S.pick.label}
  if(S.dest){$('#rTo').textContent=S.dest.name;$$('.destName').forEach(e=>e.textContent=S.dest.name)}
  if(R.route){$('#rSum').textContent=t('sum')((R.route.m/1000).toFixed(1),Math.max(1,Math.round(R.route.s*TARIFF[S.ride].pace/60)));
    $$('.fare').forEach(e=>e.textContent=tsh(fare(e.dataset.r)));$$('.meta').forEach(e=>{const k=TARIFF[e.dataset.r],eta=etaTo(e.dataset.r);e.textContent=(k.seats?t('seats')(k.seats):t('parcel'))+' · '+(eta?t('away')(eta):t('none'))});
    $$('.billAmt').forEach(e=>e.textContent=tsh(fare(S.ride)))}
  $$('[data-ride]').forEach(e=>e.setAttribute('aria-checked',e.dataset.ride===S.ride));
  $('#reqBtn').textContent=t('chooseDrv')+(R.route?' · '+tsh(fare(S.ride)):'');
  $('#payTxt').textContent=payLabel();
  const d=R.drv||(R.sel&&R.sel.d)||{name:'—',veh:'',plate:'—',rating:''};$$('.dName').forEach(e=>e.textContent=d.name);$$('.dInit').forEach(e=>e.textContent=d.name[0]);$$('.dVeh').forEach(e=>e.textContent=d.veh+(d.rating?' · ★ '+d.rating:''));$$('.dPlate').forEach(e=>e.textContent=d.plate);
  $('#pinCode').textContent=R.pin;if(S.screen==='finding'&&R.sel)$('#findSub').textContent=t('sending')(R.sel.d.name);
  $$('#stars button').forEach((b,i)=>b.classList.toggle('on',i<S.stars));
  $$('.opt[data-prov]').forEach(b=>b.classList.toggle('on',S.pay.via==='ussd'&&S.pay.prov===b.dataset.prov));
  if(S.screen==='arrive')paintPayNow();
  paintExtra();
  if(S.screen==='rate')$('#paidNote').textContent=t('demoPay');
}
function paintPayNow(){const box=$('#payNow'),amt=tsh(fare(S.ride)),p=S.pay;box.textContent='';
  if(p.method==='cash'){box.append(el('p','',t('cashPay')(amt)));$('#paidBtn').textContent=t('cashBtn')}
  else if(p.via==='number'){box.append(el('p','',t('reqSent')(fmtPhone(p.phone))),el('p','fine',t('demoPay')));$('#paidBtn').textContent=t('approved')}
  else{const pr=PROV[p.prov];box.append(el('p','',t('ussdLead')(pr.n)),el('div','ussd',pr.code));
    const a=el('a','',t('dial')+' · '+pr.code);a.href='tel:'+pr.code.replace('#','%23');box.append(a);
    const ol=el('ol');ol.append(el('li','',t('ussd1')),el('li','',t('ussd2')),el('li','',t('ussd3')(amt)));box.append(ol);$('#paidBtn').textContent=t('paidBtn')}}

function go(screen){
  const prev=S.screen;S.screen=screen;R.phase=performance.now();R.dur=0;
  if(screen!=='coming'&&screen!=='trip'){$('#chat').hidden=true;endCall()}
  if(screen==='home'){S.dest=null;R.route=null;R.appr=null;if(S.pick&&R.ready){V.cx=S.pick.x;V.cy=S.pick.y;if(prev!=='home')V.z=Math.max(V.z,.42);clampView();if(!R.cars.length||prev==='rate')spawnCars()}}
  if(screen==='pickdest'){R.pd=null;V.z=Math.max(V.z,.42);clampView()}
  if(screen==='ride'){R.appr=null;R.sel=null;R.drv=null;R.route=findRoute(S.pick.n,S.dest.n);if(!R.route||R.route.m<60){S.screen='home';S.dest=null;R.route=null;paint();return say(t('noRoute'))}if(!R.cars.length)spawnCars()}
  if(screen==='drivers')buildDrivers();
  if(screen==='rate'&&prev!=='rate')R.theirs=Math.random()<.75?5:4;
  if(screen==='coming'&&prev!=='coming')R.chat=[{key:'hello'}];
  if(screen==='finding')R.dur=2600;
  if(screen==='coming')R.dur=Math.min(15000,Math.max(7000,R.appr.s*1000/22));
  if(screen==='trip')R.dur=Math.min(24000,Math.max(10000,R.route.s*1000/40));
  paint();
  // the sheet changes height with each screen, so frame the map after layout
  requestAnimationFrame(()=>{size();if(!R.ready)return;if(screen==='ride'||screen==='trip'||screen==='arrive')fit(R.route.pts);
    if(screen==='coming'){const a=Array.from(R.appr.pts);a.push(S.pick.x,S.pick.y);fit(a,70)}
    if(screen==='drivers')fit([S.pick.x-1900/KX,S.pick.y-1900,S.pick.x+1900/KX,S.pick.y+1900],8);
    if(screen==='pickdest')settle()});
}
function assign(){ // the chosen driver takes the job and drives the real route to the pickup
  const c=R.sel;let r=c&&findRoute(c.b,S.pick.n);
  for(let i=0;(!r||r.m<40)&&i<30;i++){const n=nearestNode(S.pick.x+(Math.random()-.5)*2600,S.pick.y+(Math.random()-.5)*2600),q=findRoute(n,S.pick.n);r=q&&q.m>150?q:null}
  if(!r||!c)return go('ride');R.drv=c.d;const i=R.cars.indexOf(c);if(i>=0)R.cars.splice(i,1);R.appr=r;R.pin=String(1000+Math.floor(Math.random()*9000));go('coming')}
function setDest(x,y,name){const n=nearestNode(x,y);if(n<0)return;S.dest={x:nX[n],y:nY[n],n,name};$('#search').hidden=true;go('ride')}
function say(msg){$('#dlgMsg').textContent=msg;$('#dlg').hidden=false;$('#dlgOk').focus()}

/* ---------- Search ---------- */
function runSearch(){const q=$('#q').value.trim().toLowerCase(),box=$('#results');box.textContent='';
  if(q.length<2){box.append(el('p','sub',t('typeMore')));return}
  const hits=[];for(const it of searchIx){const i=it.l.indexOf(q);if(i<0)continue;const d=S.pick?distM(it.x,it.y,S.pick.x,S.pick.y):0;hits.push([(i===0?0:it.l[i-1]===' '?1:2)*10+it.r+d/40000,it,d])}
  hits.sort((a,b)=>a[0]-b[0]);if(!hits.length){box.append(el('p','sub',t('noRes')));return}
  for(const[,it,d]of hits.slice(0,14)){const b=el('button','row');const kind=(KIND[it.k]||[it.k.replace(/_/g,' ')])[S.lang==='en'?0:1]||KIND[it.k][0];const area=it.k==='area'?'Dar es Salaam':nearestPlace(it.x,it.y);
    b.append(el('b','',it.n),el('span','',(d/1000).toFixed(1)+' km'),el('small','',kind+(area?' · '+area:'')));b.onclick=()=>setDest(it.x,it.y,it.n);box.append(b)}}
$('#q').addEventListener('input',runSearch);

/* ---------- Payment sheet ---------- */
function payView(v){$$('[data-pv]').forEach(e=>e.hidden=e.dataset.pv!==v);if(v==='num'){$('#phoneErr').hidden=true;$('#phone').value=S.pay.phone?fmtPhone(S.pay.phone).slice(1):'';setTimeout(()=>$('#phone').focus(),50)}}
function openPay(after){R.payAfter=after||null;payView('root');$('#pay').hidden=false}
function closePay(done){$('#pay').hidden=true;paint();const a=R.payAfter;R.payAfter=null;if(done&&a)a()}
function saveNumber(){let d=$('#phone').value.replace(/\D/g,'');if(d.startsWith('255'))d=d.slice(3);if(d.startsWith('0'))d=d.slice(1);
  if(!/^[67]\d{8}$/.test(d)){$('#phoneErr').textContent=t('phoneBad');$('#phoneErr').hidden=false;return}
  S.pay={method:'momo',via:'number',phone:d,prov:S.pay.prov};closePay(true)}
$('#phone').addEventListener('keydown',e=>{if(e.key==='Enter')saveNumber()});

/* ---------- Choose a driver within 2 km ---------- */
const toPick=c=>distM(c.x,c.y,S.pick.x,S.pick.y);
function buildDrivers(){const box=$('#carousel');box.textContent='';
  R.list=R.cars.filter(c=>c.d.tier===S.ride&&toPick(c)<=2000).sort((a,b)=>toPick(a)-toPick(b));R.sel=R.list[0]||null;
  for(const c of R.list){const d=c.d,card=el('div','dcard'),top=el('div','dtop'),who=el('div');who.append(el('b','',d.name),el('small','','★ '+d.rating+' · '+t('tripsN')(d.trips)));
    top.append(el('div','face',d.name[0]),who,el('span','plate',d.plate));card.append(top,el('p','',d.veh),el('p','sub',t('kmAway')((toPick(c)/1000).toFixed(1),carEta(c))));box.append(card)}
  if(!R.list.length)box.append(el('p','sub',t('noDrv')(TARIFF[S.ride].label)));box.scrollLeft=0}
function carouselPick(){const box=$('#carousel'),cards=box.children;if(!R.list||!R.list.length||S.screen!=='drivers')return;let best=0,bd=1e9;const mid=box.scrollLeft+box.clientWidth/2;
  for(let i=0;i<cards.length;i++){const d=Math.abs(cards[i].offsetLeft-box.offsetLeft+cards[i].offsetWidth/2-mid);if(d<bd){bd=d;best=i}}
  if(R.sel!==R.list[best]){R.sel=R.list[best];paint()}}
function carouselStep(k){if(!R.list||!R.list.length)return;const box=$('#carousel'),c=box.children[Math.min(R.list.length-1,Math.max(0,R.list.indexOf(R.sel)+k))];if(c)box.scrollTo({left:c.offsetLeft-box.offsetLeft-(box.clientWidth-c.offsetWidth)/2,behavior:'smooth'})}
$('#carousel').addEventListener('scroll',()=>{clearTimeout(carouselPick.t);carouselPick.t=setTimeout(carouselPick,90)});
$('#carousel').addEventListener('keydown',e=>{if(e.key==='ArrowRight')carouselStep(1);if(e.key==='ArrowLeft')carouselStep(-1)});

/* ---------- Chat, voice notes and calls (all simulated) ---------- */
function chatPaint(){const box=$('#msgs');box.textContent='';for(const m of R.chat||[]){const b=el('div','msg '+(m.me?'me':'them')+(m.voice?' vn':''),m.voice?t('voiceNote')(m.voice):m.ri!=null?t('replies')[m.ri]:m.key?t(m.key):m.text);box.append(b)}box.scrollTop=box.scrollHeight}
function chatAdd(m){(R.chat=R.chat||[]).push(m);chatPaint();const n=R.chat.length;setTimeout(()=>{if(S.screen!=='coming'&&S.screen!=='trip')return;R.chat.push({ri:(n>>1)%4});chatPaint()},1300)}
$('#sendForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#msg').value.trim();if(!v)return;$('#msg').value='';chatAdd({me:1,text:v.slice(0,300)})});
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function recStart(){if(R.rec)return;R.rec=Date.now();$('#rec').hidden=false;$('#recT').textContent='0:00';R.recT=setInterval(()=>$('#recT').textContent=mmss(Math.floor((Date.now()-R.rec)/1000)),300)}
function recStop(){if(!R.rec)return;clearInterval(R.recT);const s=Math.max(1,Math.round((Date.now()-R.rec)/1000));R.rec=0;$('#rec').hidden=true;chatAdd({me:1,voice:mmss(s)})}
function startCall(kind){$('#call').hidden=false;$('#callKind').textContent=t(kind==='video'?'videoCall':'audioCall');$('#vid').hidden=kind!=='video';$('#callSt').textContent=t('ringing');$('#muteBtn').setAttribute('aria-pressed','false');$('#spkBtn').setAttribute('aria-pressed',kind==='video');
  clearInterval(R.callT);const began=Date.now();R.callT=setInterval(()=>{const s=Math.floor((Date.now()-began)/1000)-3;$('#callSt').textContent=s<0?t('ringing'):t('connected')+' · '+mmss(s)},500)}
function endCall(){clearInterval(R.callT);$('#call').hidden=true}

/* ---------- Rider profile ---------- */
function save(){try{localStorage.setItem('oii.v1',JSON.stringify({lang:S.lang,pay:S.pay,ride:S.ride,name:S.name,trips:S.trips,drvReg:S.drvReg,reg:S.reg,role:S.role}))}catch(e){}}
$('#pName').addEventListener('input',e=>{S.name=e.target.value.slice(0,40);paintExtra()});
function paintExtra(){
  $('#msg').placeholder=t('msgPh');$('#pName').placeholder=t('yourName');
  if(S.screen==='drivers'){$('#dTitle').textContent=TARIFF[S.ride].label+' · '+tsh(fare(S.ride));$('#dCount').textContent=t('within')(R.list?R.list.length:0);const b=$('#pickDrv');b.disabled=!R.sel;b.textContent=R.sel?t('reqName')(R.sel.d.name):t('none')}
  if(S.screen==='rate'&&R.drv)$('#theyRated').textContent=t('theyRated')(R.drv.name,R.theirs);
  $('#pInit').textContent=(S.name.trim()[0]||'?').toUpperCase();$('#pPhone').textContent=S.pay.phone?fmtPhone(S.pay.phone):'';
  const rated=S.trips.filter(x=>x.theirs);$('#pRating').textContent=rated.length?'★ '+(rated.reduce((a,x)=>a+x.theirs,0)/rated.length).toFixed(1):t('newR');$('#pTrips').textContent=S.trips.length;$('#pPayTxt').textContent=payLabel();
  $('#driveBtn').textContent=t(S.drvReg?'driveOpen':'driveBtn');
  const h=$('#hist');h.textContent='';if(!S.trips.length)h.append(el('p','sub',t('noTrips')));
  for(const x of S.trips.slice().reverse()){const r=el('div','row');r.append(el('b','',x.to),el('span','',tsh(x.fare)),el('small','',new Date(x.when).toLocaleDateString(S.lang==='sw'?'sw-TZ':'en-GB',{day:'numeric',month:'short'})+' · '+x.tier+' · '+x.drv),el('small','',t('gave')(x.mine||'–',x.theirs)));h.append(r)}
  if(!$('#chat').hidden)chatPaint();save()}

/* ---------- Driver registration (checks are simulated; ID numbers are never kept) ---------- */
const DV={step:1,tier:null,photos:[null,null,null,null,null],name:'',car:'',plate:''};
function dvShow(n){DV.step=n;$$('[data-dv]').forEach(e=>e.hidden=+e.dataset.dv!==n);$('#dvSteps').textContent=n<5?t('stepOf')(n):'';$('#dvNote').hidden=n===5;if(n===4)dvShots();if(n===5)dvProfile()}
function dvErr(n,msg){const e=$('#dvErr'+n);e.textContent=msg||'';e.hidden=!msg;return !msg}
function dvCheck(btn,next){btn.disabled=true;const old=btn.dataset.t;btn.textContent=t('checking');setTimeout(()=>{btn.disabled=false;btn.textContent=t(old);dvShow(next)},1400)}
function dvShots(){const box=$('#dvShots');box.textContent='';t('shots').forEach((lab,i)=>{const l=el('label','shot'+(DV.photos[i]?' has':'')),inp=el('input','vh');inp.type='file';inp.accept='image/*';inp.setAttribute('capture','environment');inp.id='dvShot'+i;
    inp.onchange=()=>{const f=inp.files[0];if(!f)return;if(DV.photos[i])URL.revokeObjectURL(DV.photos[i]);DV.photos[i]=URL.createObjectURL(f);dvErr(4);dvShots()};l.append(inp);
    if(DV.photos[i]){const im=el('img');im.src=DV.photos[i];im.alt=lab;l.append(im)}else l.append(el('span','num',String(i+1)));l.append(el('b','',lab),el('small','',t(DV.photos[i]?'retake':'addPhoto')));box.append(l)})}
function dvProfile(){const g=S.drvReg,box=$('#dvProf');box.textContent='';if(!g)return;const top=el('div','pcard'),w=el('div');w.append(el('b','',g.name),el('small','',TARIFF[g.tier].label+' · '+g.car+' · '+g.plate));top.append(el('div','face big',g.name[0].toUpperCase()),w);
  const st=el('div','stats');for(const[a,b]of[[t('newR'),t('drvRating')],['0',t('trips')]]){const d=el('div');d.append(el('b','',a),el('small','',b));st.append(d)}
  const ul=el('ul','checks');for(const k of['licOk','nidaOk','photosOk'])ul.append(el('li','','✓ '+t(k)));box.append(top,st,ul,el('h2','',t('review')),el('p','sub',t('reviewSub')));
  if(DV.photos.some(Boolean)){const strip=el('div','strip');DV.photos.forEach(u=>{if(u){const im=el('img');im.src=u;im.alt='';strip.append(im)}});box.append(strip)}}
function dvClick(b){
  if(b.dataset.tier){DV.tier=b.dataset.tier;$$('[data-tier]').forEach(x=>x.setAttribute('aria-pressed',x===b));return true}
  if(b.id==='dvVerifyLic'){const n=$('#dvName').value.trim(),l=$('#dvLic').value.replace(/[^0-9a-z]/gi,'');if(!dvErr(1,n.length<3?t('errName'):l.length<6?t('errLic'):''))return true;DV.name=n;$('#dvLic').value='';dvCheck(b,2);return true}
  if(b.id==='dvVerifyNida'){const d=$('#dvNida').value.replace(/\D/g,'');if(!dvErr(2,d.length!==20?t('errNida'):''))return true;$('#dvNida').value='';dvCheck(b,3);return true}
  if(b.id==='dvNext3'){DV.car=$('#dvCar').value.trim();DV.plate=$('#dvPlate').value.trim().toUpperCase();if(dvErr(3,!DV.tier||DV.car.length<3||DV.plate.length<5?t('errVeh'):''))dvShow(4);return true}
  if(b.id==='dvSubmit'){const miss=DV.photos.filter(x=>!x).length;if(dvErr(4,miss?t('errShots')(miss):'')){S.drvReg={name:DV.name,tier:DV.tier,car:DV.car,plate:DV.plate,status:'review'};save();dvShow(5)}return true}
  return false}

/* ---------- First launch: account, then role ---------- */
function obShow(n){$('#onb').hidden=false;$$('[data-ob]').forEach(e=>e.hidden=+e.dataset.ob!==n)}
function openDrive(){$('#profile').hidden=true;$('#drive').hidden=false;if(!$('#dvName').value)$('#dvName').value=S.name;dvShow(S.drvReg?5:DV.step)}
function obClick(b){
  if(b.id==='obLang'){S.lang=S.lang==='en'?'sw':'en';paint();return true}
  if(b.id==='obNext'){const n=$('#obName').value.trim();let d=$('#obPhone').value.replace(/\D/g,'');if(d.startsWith('255'))d=d.slice(3);if(d.startsWith('0'))d=d.slice(1);
    const msg=n.length<2?t('errObName'):!/^[67]\d{8}$/.test(d)?t('phoneBad'):'';$('#obErr').textContent=msg;$('#obErr').hidden=!msg;if(msg)return true;
    S.reg={name:n,phone:d};S.name=n;if(!S.pay.phone)S.pay.phone=d;obShow(2);paint();return true}
  if(b.dataset.role){S.role=b.dataset.role;$('#onb').hidden=true;paint();if(S.role==='driver')openDrive();else if(HOSTED&&R.ready&&S.screen==='home')locate(false);return true}
  if(b.id==='resetBtn'){try{localStorage.removeItem('oii.v1');localStorage.removeItem('oii.hint')}catch(e){}
    Object.assign(S,{reg:null,role:null,name:'',trips:[],drvReg:null,stars:0,pay:{method:'momo',via:null,phone:'',prov:null}});DV.step=1;DV.tier=null;DV.photos=[null,null,null,null,null];
    for(const id of['obName','obPhone','dvName','dvCar','dvPlate'])$('#'+id).value='';$$('[data-tier]').forEach(x=>x.setAttribute('aria-pressed','false'));$('#profile').hidden=true;$('#drive').hidden=true;if(R.ready)go('home');obShow(1);return true}
  return false}

/* ---------- Phone features: GPS pickup and the install hint (only when hosted, not inside the Claude preview) ---------- */
const HOSTED=self===top&&location.protocol==='https:';
function locate(asked){if(!navigator.geolocation){if(asked)say(t('noGps'));return}
  navigator.geolocation.getCurrentPosition(p=>{const u=U(p.coords.latitude,p.coords.longitude);if(u.x<0||u.x>MAXX||u.y<0||u.y>MAXY)return say(t('outside'));
    if(S.screen!=='home')return;const n=nearestNode(u.x,u.y);S.pick={x:nX[n],y:nY[n],n,label:address(nX[n],nY[n])};V.cx=S.pick.x;V.cy=S.pick.y;V.z=Math.max(V.z,.5);clampView();spawnCars();paint()},
    ()=>{if(asked)say(t('noGps'))},{enableHighAccuracy:true,timeout:10000,maximumAge:60000})}
function hintShow(){let off=false;try{off=localStorage.getItem('oii.hint')==='x'}catch(e){}
  $('#hint').hidden=off||!HOSTED||navigator.standalone===true||matchMedia('(display-mode: standalone)').matches||!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)}

/* ---------- Taps ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='dlgOk')return void($('#dlg').hidden=true);
  if(obClick(b))return;
  if(b.id==='hintX'){try{localStorage.setItem('oii.hint','x')}catch(e){}return void($('#hint').hidden=true)}
  if(b.id==='langBtn'){S.lang=S.lang==='en'?'sw':'en';if(S.screen==='drivers'){const k=R.sel;buildDrivers();R.sel=k}paint();if(!$('#search').hidden)runSearch();return}
  if(b.id==='profBtn'){$('#pName').value=S.name;$('#profile').hidden=false;return paint()}
  if(b.dataset.close)return void($('#'+b.dataset.close).hidden=true);
  if(b.id==='driveBtn'){$('#profile').hidden=true;$('#drive').hidden=false;return dvShow(S.drvReg?5:DV.step)}
  if(dvClick(b))return;
  if(b.id==='pPay')return openPay();
  if(b.id==='endCall')return endCall();
  if(b.id==='muteBtn'||b.id==='spkBtn')return b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  if(b.id==='micBtn')return recStart();
  if(b.id==='recStop')return recStop();
  if(!R.ready)return;
  if(b.id==='zin')return zoomAt(1.6,W/2,H/2),settle();
  if(b.id==='zout')return zoomAt(1/1.6,W/2,H/2),settle();
  if(b.id==='loc'){if(S.screen==='home'&&HOSTED)locate(true);if(R.route&&S.screen!=='home')fit(R.route.pts);else if(S.pick){V.cx=S.pick.x;V.cy=S.pick.y;V.z=Math.max(V.z,.42);clampView()}return}
  if(b.dataset.fav){const f=FAV[b.dataset.fav],u=U(f.lat,f.lon);return setDest(u.x,u.y,f.name)}
  if(b.id==='whereBtn'||b.id==='editDest'){$('#search').hidden=false;$('#q').value='';runSearch();setTimeout(()=>$('#q').focus(),50);return}
  if(b.id==='searchClose')return void($('#search').hidden=true);
  if(b.id==='onMapBtn'){$('#search').hidden=true;return go('pickdest')}
  if(b.id==='pdOk'){if(R.pd)setDest(R.pd.x,R.pd.y,R.pd.name);return}
  if(b.dataset.go)return go(b.dataset.go);
  if(b.dataset.ride){S.ride=b.dataset.ride;return paint()}
  if(b.id==='payRow')return openPay();
  if(b.id==='reqBtn')return payReady()?go('drivers'):openPay(()=>go('drivers'));
  if(b.id==='pickDrv')return void(R.sel&&go('finding'));
  if(b.id==='cPrev')return carouselStep(-1);
  if(b.id==='cNext')return carouselStep(1);
  if(b.dataset.open==='chat'){$('#chat').hidden=false;return chatPaint()}
  if(b.dataset.call)return startCall(b.dataset.call);
  if(b.id==='payClose')return closePay(false);
  if(b.id==='optNum')return payView('num');
  if(b.id==='optUssd')return payView('ussd');
  if(b.id==='optCash'){S.pay.method='cash';return closePay(true)}
  if(b.dataset.pvgo)return payView(b.dataset.pvgo);
  if(b.id==='saveNum')return saveNumber();
  if(b.dataset.prov){S.pay={method:'momo',via:'ussd',phone:S.pay.phone,prov:b.dataset.prov};return closePay(true)}
  if(b.id==='switchPay')return openPay();
  if(b.id==='paidBtn')return go('rate');
  if(b.dataset.dlg)return say(t('d'+b.dataset.dlg[0].toUpperCase()+b.dataset.dlg.slice(1)));
  if(b.parentElement.id==='stars'){S.stars=+b.getAttribute('aria-label');return paint()}
  if(b.id==='doneBtn'){if(R.drv&&S.dest)S.trips.push({to:S.dest.name,tier:TARIFF[S.ride].label,fare:fare(S.ride),drv:R.drv.name,mine:S.stars,theirs:R.theirs,when:Date.now()});S.stars=0;return go('home')}
});

/* ---------- Start, and survive a reload ---------- */
async function start(saved){
  if(!(saved&&saved.lang)){try{saved=Object.assign(JSON.parse(localStorage.getItem('oii.v1')||'{}'),saved||{})}catch(e){}}
  if(saved&&saved.lang){S.lang=saved.lang;if(saved.pay)S.pay=saved.pay;if(saved.ride in TARIFF)S.ride=saved.ride;if(saved.name)S.name=String(saved.name);if(Array.isArray(saved.trips))S.trips=saved.trips;if(saved.drvReg&&saved.drvReg.tier in TARIFF)S.drvReg=saved.drvReg;if(saved.reg&&saved.reg.phone){S.reg=saved.reg;S.role=saved.role||'rider'}}
  if(!S.reg)obShow(1);else if(!S.role)obShow(2);
  paint();size();new ResizeObserver(()=>{size()}).observe(cv);requestAnimationFrame(frame);
  try{await loadMap()}catch(err){$('#splashMsg').textContent=t('mapErr');return}
  if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('12px Coelacanth'),document.fonts.load('700 12px Coelacanth'),document.fonts.load('italic 12px Coelacanth')]).then(()=>dirty=true,()=>{});
  const u=saved&&saved.pick?saved.pick:U(START.lat,START.lon),n=nearestNode(u.x,u.y);
  S.pick={x:nX[n],y:nY[n],n,label:address(nX[n],nY[n])};
  R.ready=true;{const sp=$('#loading');sp.classList.add('out');setTimeout(()=>sp.hidden=true,450)}V.cx=S.pick.x;V.cy=S.pick.y;V.z=saved&&saved.view?saved.view[2]:.5;clampView();spawnCars();
  if(saved&&saved.dest&&['ride','finding','coming','trip','arrive','rate'].includes(saved.screen)){const d=nearestNode(saved.dest.x,saved.dest.y);S.dest={x:nX[d],y:nY[d],n:d,name:saved.dest.name};go('ride')}else go('home');
  hintShow();if(S.reg&&S.role==='driver')openDrive();else if(HOSTED&&S.reg&&S.role&&S.screen==='home')locate(false);
}
const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({screen:S.screen,lang:S.lang,ride:S.ride,pay:S.pay,name:S.name,trips:S.trips,drvReg:S.drvReg,reg:S.reg,role:S.role,view:S.view,pick:S.pick&&{x:S.pick.x,y:S.pick.y},dest:S.dest&&{x:S.dest.x,y:S.dest.y,name:S.dest.name}}));
if(hot&&hot.ready)hot.ready(start);else start(hot&&hot.data||{});
if('serviceWorker'in navigator&&HOSTED)navigator.serviceWorker.register('sw.js').catch(()=>{});
