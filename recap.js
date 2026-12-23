/* Daily Grind: Year Recap (Wrapped-style slides).
   Loaded after the main app script and uses its globals:
   entries, settings, aggregate, mins2str, toast, refDate, shareIcon. */
(function(){
'use strict';
var W=1080,PAD=84,CW=W-PAD*2;
var FS="-apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',Helvetica,Arial,sans-serif";
var CREAM='#F6EBDD',MUTED='#CDB399',DIM='rgba(246,235,221,0.62)',CARD='rgba(246,235,221,0.075)',INK='#1a0f08';
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
var DAYL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var BASES=[['#2c1a0f','#110803'],['#26170d','#0e0704'],['#311d12','#130a05']];
var ACC=['#FF7A3D','#FFC23D','#4D8DFF','#22D3C5','#B07CFF','#FF4F8B','#3DDC97','#FF9F1C','#E879F9','#9BE15D','#FF5E5B','#FFD166'];
var TAGS='#coffeewrapped #dailygrind #coffeetok';
/* ---------- themes (window.DG_THEME: 'apple' | 'glass'; anything else keeps the original look) ---------- */
var F1='rgba(246,235,221,0.06)',F2='rgba(246,235,221,0.07)',F3='rgba(246,235,221,0.08)',TRK='rgba(246,235,221,0.10)',PILL='rgba(17,8,3,0.85)',PILLT=CREAM;
function LN(a){return 'rgba(246,235,221,'+a+')';}
var THEMES={
 apple:{CREAM:'#1c1c1e',MUTED:'#5e5e63',DIM:'rgba(60,60,67,0.62)',CARD:'#ffffff',INK:'#ffffff',
  F1:'rgba(60,60,67,0.06)',F2:'rgba(60,60,67,0.08)',F3:'rgba(60,60,67,0.10)',TRK:'rgba(138,90,54,0.14)',PILL:'rgba(28,28,30,0.9)',PILLT:'#ffffff',LN:'60,60,67',
  ACC:['#8a5a36'],
  bg:function(c,W,H,idx,ac,rr2,hexA){c.fillStyle='#f2f2f7';c.fillRect(0,0,W,H);
   var g=c.createRadialGradient(W*0.92,H*0.04,0,W*0.92,H*0.04,W*0.9);g.addColorStop(0,hexA(ac,0.16));g.addColorStop(1,hexA(ac,0));c.fillStyle=g;c.fillRect(0,0,W,H);}},
 glass:{CREAM:'#ffffff',MUTED:'rgba(255,255,255,0.76)',DIM:'rgba(255,255,255,0.6)',CARD:'rgba(255,255,255,0.075)',INK:'#17130f',
  F1:'rgba(255,255,255,0.06)',F2:'rgba(255,255,255,0.07)',F3:'rgba(255,255,255,0.08)',TRK:'rgba(255,255,255,0.10)',PILL:'rgba(23,19,15,0.85)',PILLT:'#ffffff',LN:'255,255,255',
  ACC:['#F2B36B','#E8A066','#F5C487','#E89A5B'],EMPH:'#ffffff',
  ROAST:[['#6b4226','#24140b','#d6965c'],['#7a4a2a','#2a1a10','#e0a86b'],['#5c3a2e','#20130e','#c98a6a'],['#8a5a36','#2c1b10','#f0b878'],['#4b3a30','#1c1511','#b08a6a'],['#7d3f2f','#28140f','#e08a68']],
  bg:function(c,W,H,idx,ac,rr2,hexA){var r=this.ROAST[idx%this.ROAST.length];
   var g=c.createLinearGradient(0,0,W*0.5,H);g.addColorStop(0,r[0]);g.addColorStop(1,r[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
   [[0.15,0.12,0.75,0.55],[0.95,0.55,0.7,0.35],[0.3,0.95,0.8,0.3]].forEach(function(b){var rg=c.createRadialGradient(W*b[0],H*b[1],0,W*b[0],H*b[1],W*b[2]);rg.addColorStop(0,hexA(r[2],b[3]));rg.addColorStop(1,hexA(r[2],0));c.fillStyle=rg;c.fillRect(0,0,W,H);});
   c.fillStyle='rgba(10,8,7,0.26)';c.fillRect(0,0,W,H);
   var m=36;c.save();rr2(c,m,m,W-m*2,H-m*2,64);c.fillStyle='rgba(40,35,31,0.64)';c.fill();c.lineWidth=2;c.strokeStyle='rgba(255,255,255,0.12)';c.stroke();c.restore();
   c.save();rr2(c,m,m,W-m*2,H-m*2,64);c.clip();var hl=c.createLinearGradient(0,m,0,m+140);hl.addColorStop(0,'rgba(255,255,255,0.10)');hl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=hl;c.fillRect(m,m,W-m*2,140);c.restore();}}
};
var TH=THEMES[window.DG_THEME]||null;
if(TH){CREAM=TH.CREAM;MUTED=TH.MUTED;DIM=TH.DIM;CARD=TH.CARD;INK=TH.INK;F1=TH.F1;F2=TH.F2;F3=TH.F3;TRK=TH.TRK;PILL=TH.PILL;PILLT=TH.PILLT;ACC=TH.ACC;
 LN=function(a){return 'rgba('+TH.LN+','+a+')';};}
function EM(ac){return TH&&TH.EMPH?TH.EMPH:ac;}

/* approximate growing-region coordinates: [lat, lon, region] */
var GEO={
 'Bolivia':[-16.3,-63.6,'South America'],'Brazil':[-14.2,-51.9,'South America'],'Colombia':[4.6,-74.1,'South America'],
 'Ecuador':[-1.8,-78.2,'South America'],'Peru':[-9.2,-75,'South America'],'Venezuela':[6.4,-66.6,'South America'],
 'Costa Rica':[9.9,-84.1,'Central America'],'El Salvador':[13.8,-88.9,'Central America'],'Guatemala':[15.8,-90.2,'Central America'],
 'Honduras':[15.2,-86.2,'Central America'],'Mexico':[16.8,-96.7,'Central America'],'Nicaragua':[12.9,-85.2,'Central America'],
 'Panama':[8.5,-80.8,'Central America'],'Cuba':[21.5,-77.8,'Caribbean'],'Dominican Republic':[18.7,-70.2,'Caribbean'],
 'Haiti':[19,-72.3,'Caribbean'],'Jamaica':[18.1,-77.3,'Caribbean'],'Puerto Rico':[18.2,-66.5,'Caribbean'],'Hawaii':[19.9,-155.6,'Pacific'],
 'Burundi':[-3.4,29.9,'Africa'],'Congo':[-4,21.8,'Africa'],'DR Congo':[-4,21.8,'Africa'],'Ethiopia':[9.1,40.5,'Africa'],
 'Kenya':[-0.4,37.9,'Africa'],'Malawi':[-13.3,34.3,'Africa'],'Rwanda':[-1.9,29.9,'Africa'],'Tanzania':[-6.4,34.9,'Africa'],
 'Uganda':[1.4,32.3,'Africa'],'Zambia':[-13.1,27.8,'Africa'],'Zimbabwe':[-19,29.2,'Africa'],'Yemen':[15.6,48.5,'Middle East'],
 'India':[12.3,76.4,'Asia'],'Indonesia':[-0.8,113.9,'Asia'],'Sumatra':[-0.6,101.3,'Asia'],'Java':[-7.6,110.7,'Asia'],
 'Myanmar':[21.9,95.9,'Asia'],'Thailand':[18.8,99,'Asia'],'Vietnam':[14,108.3,'Asia'],'Laos':[15.1,106.4,'Asia'],
 'China':[24.5,101.3,'Asia'],'Yunnan':[24.5,101.3,'Asia'],'Philippines':[12.9,121.8,'Asia'],'Taiwan':[23.7,121,'Asia'],
 'Timor-Leste':[-8.9,125.7,'Asia'],'Papua New Guinea':[-6.3,143.9,'Pacific'],'Australia':[-17,145.7,'Pacific']
};

/* ---------- helpers ---------- */
function p2x(n){return (n<10?'0':'')+n;}
function fI(n){return Math.round(n).toLocaleString('en-US');}
function f1(n){var r=Math.round(n*10)/10;return r.toLocaleString('en-US',{minimumFractionDigits:(r%1?1:0),maximumFractionDigits:1});}
function f1f(n){return (Math.round(n*10)/10).toFixed(1);}
function pq(a,b){return (a>0&&a/b<0.005)?'<1%':pc(a,b)+'%';}
function usd(n){return '$'+Math.round(n).toLocaleString('en-US');}
function usd2(n){return '$'+(Math.round(n*100)/100).toFixed(2);}
function pc(a,b){return b?Math.round(a/b*100):0;}
function pl(n,w,ws){return Math.round(n)===1?w:(ws||w+'s');}
function tm(m){return m==null?'\u2014':mins2str(Math.round(m));}
function hr(h){var ap=h<12?'AM':'PM',h12=h%12||12;return h12+' '+ap;}
function sh(m){return m==='Pour Over'?'Pour-Over':(m==='Iced/Cold Brew'?'Cold Brew':(m||'\u2014'));}
function md(d){return MON[d.getMonth()]+' '+d.getDate();}
function mdl(d){return MONL[d.getMonth()]+' '+d.getDate();}
function hexA(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')';}
function avg(a){return a.length?a.reduce(function(s,v){return s+v;},0)/a.length:null;}
function rk(o){return Object.keys(o).filter(Boolean).map(function(k){return{name:k,n:o[k]};}).sort(function(a,b){return b.n-a.n||a.name.localeCompare(b.name);});}
function amax(a,lim){var b=0,L=lim==null?a.length-1:lim;for(var i=1;i<=L;i++)if(a[i]>a[b])b=i;return b;}
function amin(a,lim){var b=0,L=lim==null?a.length-1:lim;for(var i=1;i<=L;i++)if(a[i]<a[b])b=i;return b;}
function eDate(e){var d=new Date(e.ts||((e.date||'')+'T'+(e.time&&/^\d/.test(e.time)?e.time:'12:00')));return isNaN(d.getTime())?null:d;}
function dnum(d){return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);}
function isWE(d){var w=d.getDay();return w===0||w===6;}
function dur(m){m=Math.round(Math.abs(m));var h=Math.floor(m/60),r=m%60;return h?(h+' hr'+(r?' '+r+' min':'')):r+' min';}

/* ---------- analysis ---------- */
function computeRecap(year){
 var now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 var start=new Date(year,0,1),end=year<now.getFullYear()?new Date(year,11,31):today;
 var R={year:year,start:start,end:end,partial:year===now.getFullYear()&&!(now.getMonth()===11&&now.getDate()===31)};
 var list=[];
 entries.forEach(function(e){var d=eDate(e);if(d&&d.getFullYear()===year)list.push({e:e,d:d,m:d.getHours()*60+d.getMinutes()});});
 R.N=list.length;if(!R.N)return R;
 var a=aggregate(list.map(function(x){return x.e;}));
 var days=dnum(end)-dnum(start)+1;
 R.days=days;R.oz=a.oz;R.gal=a.oz/128;R.caff=a.caff;R.perDay=R.N/days;R.caffPerDay=a.caff/days;R.endMonth=end.getMonth();
 var months=[],hours=[],wd=[0,0,0,0,0,0,0],byDay={},proc={},combo={},shops={},shopMeth={},loc={},mins=[];
 for(var i=0;i<12;i++)months.push(0);for(i=0;i<24;i++)hours.push(0);
 list.forEach(function(x){var d=x.d,e=x.e,k=dnum(d);
  months[d.getMonth()]++;hours[d.getHours()]++;wd[d.getDay()]++;mins.push(x.m);
  if(!byDay[k])byDay[k]={d:d,items:[],first:x.m};byDay[k].items.push(e);if(x.m<byDay[k].first)byDay[k].first=x.m;
  if(e.process)proc[e.process]=(proc[e.process]||0)+1;
  var cb=[e.process,e.origin,e.method].filter(Boolean).join(' ');if(cb)combo[cb]=(combo[cb]||0)+1;
  loc[e.location]=(loc[e.location]||0)+1;
  if(e.location==='Coffee Shop'){shopMeth[e.method]=(shopMeth[e.method]||0)+1;if(e.shop)shops[e.shop]=(shops[e.shop]||0)+1;}
 });
 R.months=months;R.hours=hours;R.wd=wd;
 R.topMonth=amax(months,R.endMonth);var lo=-1,lastFull=(R.partial&&R.endMonth>0)?R.endMonth-1:R.endMonth;for(var mi=0;mi<=lastFull;mi++){if(months[mi]>0&&(lo<0||months[mi]<months[lo]))lo=mi;}R.lowMonth=lo<0?0:lo;
 var tmDays=(R.topMonth===end.getMonth()&&year===end.getFullYear())?end.getDate():new Date(year,R.topMonth+1,0).getDate();
 R.topMonthPerDay=months[R.topMonth]/tmDays;
 var ei=0,li=0;list.forEach(function(x,j){if(x.m<list[ei].m)ei=j;if(x.m>list[li].m)li=j;});
 R.earliest={m:list[ei].m,d:list[ei].d};R.latest={m:list[li].m,d:list[li].d};R.avgTime=avg(mins);
 R.peak=amax(hours);R.busyDay=amax(wd);
 function share(f){return pc(mins.filter(f).length,R.N);}
 R.pctBefore9=share(function(m){return m<540;});R.pctBefore7=share(function(m){return m<420;});
 R.after2=share(function(m){return m>=840;});R.after6N=mins.filter(function(m){return m>=1080;}).length;
 var keys=Object.keys(byDay).map(Number).sort(function(x,y){return x-y;});
 R.coffeeDays=keys.length;R.avgFirst=avg(keys.map(function(k){return byDay[k].first;}));
 var best=0,bs=null,be=null,run=0,rs=null,prev=null;
 keys.forEach(function(k){if(prev!==null&&k===prev+1)run++;else{run=1;rs=byDay[k].d;}if(run>best){best=run;bs=rs;be=byDay[k].d;}prev=k;});
 R.best=best;R.bestStart=bs;R.bestEnd=be;
 var cur=0,endN=dnum(end);
 if(prev!==null&&(prev===endN||prev===endN-1)){cur=1;for(var q=keys.length-2;q>=0;q--){if(keys[q]===keys[q+1]-1)cur++;else break;}}
 R.cur=cur;
 var mk=keys[0];keys.forEach(function(k){if(byDay[k].items.length>byDay[mk].items.length)mk=k;});
 var mm={};byDay[mk].items.forEach(function(e){mm[e.method]=(mm[e.method]||0)+1;});
 R.maxDay={d:byDay[mk].d,n:byDay[mk].items.length,mix:rk(mm).map(function(o){return o.n+' '+sh(o.name).toLowerCase();}).join(', ')};
 var wkDays=0,weDays=0;for(var t=dnum(start);t<=endN;t++){var dw=new Date(t*864e5).getUTCDay();if(dw===0||dw===6)weDays++;else wkDays++;}
 function grp(isW){var g={n:0,shop:0,meth:{},first:[]};
  list.forEach(function(x){if(isWE(x.d)===isW){g.n++;if(x.e.location==='Coffee Shop')g.shop++;g.meth[x.e.method]=(g.meth[x.e.method]||0)+1;}});
  keys.forEach(function(k){if(isWE(byDay[k].d)===isW)g.first.push(byDay[k].first);});
  var dd=isW?weDays:wkDays;return{n:g.n,cpd:g.n/Math.max(1,dd),first:avg(g.first),shop:pc(g.shop,g.n),top:(rk(g.meth)[0]||{}).name||'\u2014'};}
 R.wk=grp(false);R.we=grp(true);
 R.methods=rk(a.byMethod);R.origins=rk(a.byOrigin);R.processes=rk(proc);
 R.countries=R.origins.filter(function(o){return o.name!=='Blend';});R.blendN=a.byOrigin.Blend||0;
 var regs={};R.countries.forEach(function(o){var g=GEO[o.name];if(g)regs[g[2]]=1;});R.regions=Object.keys(regs).length;
 R.sig=rk(combo)[0]||{name:'',n:0};
 R.loc=loc;R.homeN=loc.Home||0;R.awayN=R.N-R.homeN;R.shopVisits=loc['Coffee Shop']||0;
 R.shops=rk(shops);R.unnamed=R.shopVisits-R.shops.reduce(function(s,o){return s+o.n;},0);
 R.shopTop=(rk(shopMeth)[0]||{}).name||'';
 var paid=0;list.forEach(function(x){if(x.e.location==='Coffee Shop'&&(x.e.shop||'').toLowerCase()!=='starbucks')paid++;});
 R.shopSpend=a.shopSpend;R.homeSpend=a.homeSpend;R.saved=a.saved;R.shopPaidN=paid;
 R.homePerCup=R.homeN?a.homeSpend/R.homeN:0;R.shopPerCup=paid?a.shopSpend/paid:0;
 R.latte=(settings.shopPrice&&settings.shopPrice.Latte)||4.5;
 R.persona=persona(R);
 return R;
}

var ARCH={
 'Espresso':['The Espresso Devotee','Small cups, big commitment. Your day runs on shots.'],
 'Pour Over':['The Pour-Over Purist','Patience, a gooseneck kettle, and strong opinions about bloom time.'],
 'Iced/Cold Brew':['The Cold Brew Connoisseur','Ice in the cup, calm in the soul. Hot coffee is merely a suggestion.'],
 'Drip':['The Drip Loyalist','No fuss, no frills. Just a full pot and a full day.'],
 'Latte':['The Latte Artiste','Milk, microfoam, and a little luxury in every cup.'],
 'Cappuccino':['The Foam Fanatic','Equal parts espresso, milk, and cloud.'],
 'Cortado':['The Cortado Connoisseur','Perfectly balanced, as all things should be.'],
 'Americano':['The Americano Aficionado','Espresso, stretched out. Long sips, strong opinions.']
};
function persona(R){
 var m=R.methods,t1=m[0],t2=m[1],p1=t1?t1.n/R.N:0,q2=t2?t2.n/R.N:0,title,tag;
 if(t2&&q2>=0.28&&(p1-q2)<=0.08){title='The '+sh(t1.name)+' & '+sh(t2.name)+' Double Agent';
  tag='Two brews, one mission. You switch between '+sh(t1.name).toLowerCase()+' and '+sh(t2.name).toLowerCase()+' like it\'s nothing.';}
 else if(t1&&ARCH[t1.name]){title=ARCH[t1.name][0];tag=ARCH[t1.name][1];}
 else{title='The Coffee Generalist';tag='A little of everything, and a lot of coffee.';}
 var T=[];function add(n,s,st){if(s>=1)T.push({name:n,score:s,stat:st});}
 var homeP=pc(R.homeN,R.N),shopP=pc(R.shopVisits,R.N),blendP=pc(R.blendN,R.N);
 var proc={};R.processes.forEach(function(p){proc[p.name]=pc(p.n,R.N);});
 if(R.avgFirst!=null)add('Early Riser',480/Math.max(R.avgFirst,1),'First cup at '+tm(R.avgFirst)+' on average');
 add('Dawn Patrol',R.pctBefore7/20,R.pctBefore7+'% of cups before 7 AM');
 add('Afternoon Refueler',R.after2/25,R.after2+'% of cups after 2 PM');
 add('Night Owl',R.after6N/Math.max(4,R.N*0.04),fI(R.after6N)+' cups after 6 PM');
 add('Home Barista',homeP/70,homeP+'% brewed at home');
 add('Caf\u00e9 Hopper',Math.max(shopP/25,R.shops.length/5),shopP+'% of cups from coffee shops');
 add('Blend Loyalist',blendP/30,blendP+'% of cups were blends');
 add('Origin Explorer',R.countries.length/8,R.countries.length+' countries in one year');
 add('Washed Devotee',(proc.Washed||0)/60,(proc.Washed||0)+'% washed coffees');
 add('Fruit-Forward Fan',(proc.Natural||0)/25,(proc.Natural||0)+'% naturals, the fruity stuff');
 add('Streak Machine',R.best/21,R.best+' days in a row');
 add('Caffeine Titan',R.caffPerDay/400,fI(R.caffPerDay)+' mg of caffeine a day');
 add('Multi-Cup Human',R.perDay/2.5,f1(R.perDay)+' cups a day');
 if(R.wk.cpd)add('Weekend Warrior',(R.we.cpd/R.wk.cpd)/1.15,f1(R.we.cpd)+' cups a day on weekends');
 if(R.we.cpd)add('Weekday Grinder',(R.wk.cpd/R.we.cpd)/1.15,f1(R.wk.cpd)+' cups a day on weekdays');
 T.sort(function(a,b){return b.score-a.score;});T=T.slice(0,3);
 var fill=[{name:'Consistent Sipper',stat:pc(R.coffeeDays,R.days)+'% of days had coffee'},{name:'Brew Curious',stat:R.methods.length+' different brew methods'},{name:'Daily Ritualist',stat:fI(R.N)+' cups and counting'}];
 for(var i=0;T.length<3&&i<fill.length;i++){if(!T.some(function(t){return t.name===fill[i].name;}))T.push(fill[i]);}
 return{title:title,tag:tag,traits:T};
}

/* ---------- copy ---------- */
function earlyQ(m){if(m<300)return 'We\'re not going to ask.';if(m<360)return 'Up before the sun.';if(m<420)return 'Early, but respectable.';return 'A civilized start.';}
function lateQ(m){if(m>=1260)return 'Sleep is apparently optional.';if(m>=1080)return 'Evening coffee? Bold.';if(m>=900)return 'An afternoon pick-me-up pro.';return 'You know when to stop.';}
function peakQ(h){if(h<6)return 'Before most alarms even go off.';if(h<9)return 'Right on schedule. Coffee first, everything else second.';if(h<12)return 'Fashionably mid-morning.';if(h<17)return 'The afternoon slump never stood a chance.';return 'Night-shift energy.';}
function seasonQ(m){if(m>=5&&m<=7)return 'Summer hit different.';if(m===11||m<=1)return 'Cold days, warm cups.';if(m>=2&&m<=4)return 'Spring was brewing.';return 'Sweater weather, double shots.';}
function cmpGal(g){if(g>=60)return 'enough to fill '+Math.round(g/40)+' bathtubs';if(g>=30)return 'enough to fill a bathtub';if(g>=5)return 'about '+Math.round(g)+' milk jugs';return 'about '+fI(g*128/12)+' soda cans';}

/* ---------- drawing primitives ---------- */
function font(w,s){return w+' '+s+'px '+FS;}
var _mc=null;function mc(){if(!_mc)_mc=document.createElement('canvas').getContext('2d');return _mc;}
function tw(t,f){var c=mc();c.font=f;return c.measureText(String(t)).width;}
function wrapT(t,maxW,f){var ws=String(t).split(/\s+/),L=[],cur='';for(var i=0;i<ws.length;i++){var nx=cur?cur+' '+ws[i]:ws[i];if(cur&&tw(nx,f)>maxW){L.push(cur);cur=ws[i];}else cur=nx;}if(cur)L.push(cur);return L.length?L:[''];}
function fit(t,maxW,w,s,min){while(s>min&&tw(t,font(w,s))>maxW)s-=2;return s;}
function rr2(c,x,y,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ax(al,x,w){return al==='center'?x+w/2:(al==='right'?x+w:x);}
function spaced(c,t,x,y,sp,al){var ch=String(t).split(''),tot=0;ch.forEach(function(k){tot+=c.measureText(k).width+sp;});tot-=sp;var sx=al==='center'?x-tot/2:(al==='right'?x-tot:x),sa=c.textAlign;c.textAlign='left';ch.forEach(function(k){c.fillText(k,sx,y);sx+=c.measureText(k).width+sp;});c.textAlign=sa;}
function hasIcon(){var I=window.shareIcon;return I&&I.complete&&I.naturalWidth;}

/* ---------- layout blocks: {h, draw(c,x,y,w,accent)} ---------- */
function gap(h){return{h:h,draw:function(){}};}
function kick(t,al){var s=32;return{h:s*1.25,draw:function(c,x,y,w,ac){c.fillStyle=EM(ac);c.font=font(800,s);spaced(c,String(t).toUpperCase(),ax(al,x,w),y,4,al||'left');}};}
function txt(t,s,col,al,wt,lh){wt=wt||800;lh=lh||1.1;var f=font(wt,s),L=wrapT(t,CW,f);
 return{h:L.length*s*lh,draw:function(c,x,y,w,ac){c.fillStyle=col==='ac'?EM(ac):col;c.font=f;c.textAlign=al||'left';L.forEach(function(l,i){c.fillText(l,ax(al,x,w),y+i*s*lh);});c.textAlign='left';}};}
function big(t,s,al){var z=fit(t,CW,900,s,80);return{h:z*0.92,draw:function(c,x,y,w,ac){c.fillStyle=EM(ac);c.font=font(900,z);c.textAlign=al||'left';c.fillText(t,ax(al,x,w),y-z*0.07);c.textAlign='left';}};}
function iconB(z){return{h:z,draw:function(c,x,y,w,ac){var ix=x+w/2-z/2;c.save();rr2(c,ix,y,z,z,z*0.23);c.clip();if(hasIcon())c.drawImage(window.shareIcon,ix,y,z,z);else{c.fillStyle=ac;c.fillRect(ix,y,z,z);}c.restore();}};}
function tiles(items,cols){cols=cols||2;var g=22,tw2=(CW-g*(cols-1))/cols,inner=tw2-56,nf=font(500,28),rows=[];
 for(var i=0;i<items.length;i+=cols)rows.push(items.slice(i,i+cols));
 var rh=rows.map(function(r){var m=0;r.forEach(function(it){if(it.note)m=Math.max(m,wrapT(it.note,inner,nf).length);});return 52+40+76+(m?12+m*36:0)+24;});
 var h=rh.reduce(function(s,v){return s+v;},0)+g*(rows.length-1);
 return{h:h,draw:function(c,x,y,w,ac){var yy=y;rows.forEach(function(r,ri){r.forEach(function(it,ci){var tx=x+ci*(tw2+g),v=String(it.value);
   c.fillStyle=CARD;rr2(c,tx,yy,tw2,rh[ri],28);c.fill();c.fillStyle=ac;rr2(c,tx+28,yy+28,44,6,3);c.fill();
   c.fillStyle=MUTED;c.font=font(600,28);c.fillText(it.label,tx+28,yy+52);
   var vs=fit(v,inner,800,68,30);c.fillStyle=CREAM;c.font=font(800,vs);c.fillText(v,tx+28,yy+96+(68-vs)*0.45);
   if(it.note){c.fillStyle=DIM;c.font=nf;wrapT(it.note,inner,nf).forEach(function(l,li){c.fillText(l,tx+28,yy+180+li*36);});}
  });yy+=rh[ri]+g;});}};}
function ranks(items,o){o=o||{};var rh=o.rh||100,mx=items.length?items[0].v:1;
 return{h:items.length*rh,draw:function(c,x,y,w,ac){items.forEach(function(it,i){var yy=y+i*rh,nx=x+78,bw=w-78;
  c.textAlign='left';c.fillStyle=i===0?EM(ac):MUTED;c.font=font(900,46);c.fillText(String(i+1),x,yy+2);
  c.fillStyle=MUTED;c.font=font(600,34);var rw=c.measureText(it.r).width;c.textAlign='right';c.fillText(it.r,x+w,yy+10);c.textAlign='left';
  var ns=fit(it.name,bw-rw-24,700,44,26);c.fillStyle=CREAM;c.font=font(700,ns);c.fillText(it.name,nx,yy+6+(44-ns)*0.5);
  c.fillStyle=TRK;rr2(c,nx,yy+rh-30,bw,10,5);c.fill();
  c.fillStyle=i===0?ac:hexA(ac,0.55);rr2(c,nx,yy+rh-30,Math.max(10,bw*it.v/mx),10,5);c.fill();});}};}
function bars(vals,labs,hi,last){var H=460;return{h:H,draw:function(c,x,y,w,ac){var n=vals.length,g=14,bw=(w-g*(n-1))/n,top=y+60,base=y+H-52,mh=base-top,mx=Math.max.apply(null,vals)||1;
 vals.forEach(function(v,i){var bx=x+i*(bw+g),fut=last!=null&&i>last,bh=v?Math.max(8,mh*v/mx):0;
  if(fut){c.fillStyle=F1;rr2(c,bx,base-10,bw,10,5);c.fill();}
  else if(bh){c.fillStyle=i===hi?ac:hexA(ac,0.32);rr2(c,bx,base-bh,bw,bh,Math.min(12,bw/2));c.fill();}
  else{c.fillStyle=F3;rr2(c,bx,base-6,bw,6,3);c.fill();}
  c.textAlign='center';
  if(i===hi){c.fillStyle=CREAM;c.font=font(800,34);c.fillText(fI(v),bx+bw/2,base-bh-48);}
  c.fillStyle=i===hi?CREAM:MUTED;c.font=font(i===hi?800:600,26);c.fillText(labs[i],bx+bw/2,base+16);c.textAlign='left';});}};}
function hours24(hs,pk){var H=380;return{h:H,draw:function(c,x,y,w,ac){var g=6,bw=(w-g*23)/24,top=y+56,base=y+H-50,mh=base-top,mx=Math.max.apply(null,hs)||1;
 for(var i=0;i<24;i++){var bx=x+i*(bw+g),v=hs[i],bh=v?Math.max(6,mh*v/mx):4;c.fillStyle=i===pk?ac:(v?hexA(ac,0.32):F2);rr2(c,bx,base-bh,bw,bh,Math.min(8,bw/2));c.fill();}
 c.textAlign='center';var px=x+pk*(bw+g)+bw/2;c.fillStyle=CREAM;c.font=font(800,30);c.fillText(fI(hs[pk])+' cups',Math.min(Math.max(px,x+70),x+w-70),top-50);
 [[0,'12a'],[6,'6a'],[12,'12p'],[18,'6p'],[23,'11p']].forEach(function(t){c.fillStyle=MUTED;c.font=font(600,24);c.fillText(t[1],x+t[0]*(bw+g)+bw/2,base+14);});c.textAlign='left';}};}
function compare(rows,lt,rt){var rh=118,hh=72;return{h:hh+rows.length*rh-16,draw:function(c,x,y,w,ac){var lw=w*0.36,cw=w*0.32,c1=x+lw,c2=x+lw+cw;
 c.textAlign='center';c.font=font(800,34);c.fillStyle=ac;c.fillText(lt,c1+cw/2,y+6);c.fillStyle=CREAM;c.fillText(rt,c2+cw/2,y+6);
 rows.forEach(function(r,i){var yy=y+hh+i*rh,l=String(r.l),rv=String(r.r);c.fillStyle=CARD;rr2(c,x,yy,w,rh-16,24);c.fill();
  c.textAlign='left';c.fillStyle=MUTED;c.font=font(600,30);c.fillText(r.label,x+28,yy+36);
  c.textAlign='center';var ls=fit(l,cw-20,800,48,24),rs=fit(rv,cw-20,800,48,24);
  c.fillStyle=ac;c.font=font(800,ls);c.fillText(l,c1+cw/2,yy+28+(48-ls)*0.5);c.fillStyle=CREAM;c.font=font(800,rs);c.fillText(rv,c2+cw/2,yy+28+(48-rs)*0.5);});
 c.textAlign='left';}};}
function belt(pts){var H=380;return{h:H,draw:function(c,x,y,w,ac){c.fillStyle=CARD;rr2(c,x,y,w,H,28);c.fill();
 var L0=-165,L1=160,A0=30,A1=-30,ix=x+24,iw=w-48,iy=y+36,ih=H-96;
 function px(lon){return ix+(lon-L0)/(L1-L0)*iw;}function py(lat){return iy+(A0-lat)/(A0-A1)*ih;}
 c.fillStyle=F2;for(var gx=ix;gx<=ix+iw;gx+=26)for(var gy=iy;gy<=iy+ih;gy+=26){c.beginPath();c.arc(gx,gy,2,0,6.283);c.fill();}
 [[23.4,'Tropic of Cancer'],[0,'Equator'],[-23.4,'Tropic of Capricorn']].forEach(function(t){var ly=py(t[0]);c.strokeStyle=LN(t[0]===0?0.35:0.18);c.lineWidth=2;if(c.setLineDash)c.setLineDash(t[0]===0?[]:[10,10]);c.beginPath();c.moveTo(ix,ly);c.lineTo(ix+iw,ly);c.stroke();if(c.setLineDash)c.setLineDash([]);c.fillStyle=DIM;c.font=font(600,20);c.textAlign='left';c.fillText(t[1],ix+4,ly+6);});
 c.fillStyle=MUTED;c.font=font(800,22);[[-88,'AMERICAS'],[32,'AFRICA'],[112,'ASIA \u00b7 PACIFIC']].forEach(function(t){spaced(c,t[1],px(t[0]),y+H-42,3,'center');});
 var mx=1;pts.forEach(function(p){if(p.n>mx)mx=p.n;});
 pts.slice().sort(function(a,b){return a.n-b.n;}).forEach(function(p){var r=9+24*Math.sqrt(p.n/mx);c.fillStyle=hexA(ac,0.45);c.beginPath();c.arc(px(p.lon),py(p.lat),r,0,6.283);c.fill();c.strokeStyle=ac;c.lineWidth=3;c.stroke();});
 pts.slice(0,3).forEach(function(p){var r=9+24*Math.sqrt(p.n/mx),lx=px(p.lon),ly=py(p.lat);c.font=font(800,24);var lw=c.measureText(p.name).width+20,bx=lx+r+8;if(bx+lw>x+w-8)bx=lx-r-8-lw;c.fillStyle=PILL;rr2(c,bx,ly-17,lw,34,17);c.fill();c.fillStyle=PILLT;c.textAlign='left';c.fillText(p.name,bx+10,ly-13);});
 c.textAlign='left';}};}
function badges(tr){var bh=134,g=18;return{h:tr.length*bh+(tr.length-1)*g,draw:function(c,x,y,w,ac){tr.forEach(function(t,i){var yy=y+i*(bh+g);
 c.fillStyle=CARD;rr2(c,x,yy,w,bh,30);c.fill();c.strokeStyle=hexA(ac,0.5);c.lineWidth=3;rr2(c,x+1.5,yy+1.5,w-3,bh-3,29);c.stroke();
 c.fillStyle=EM(ac);c.beginPath();c.arc(x+64,yy+bh/2,30,0,6.283);c.fill();c.fillStyle=INK;c.font=font(900,32);c.textAlign='center';c.fillText(String(i+1),x+64,yy+bh/2-16);c.textAlign='left';
 c.fillStyle=CREAM;c.font=font(800,fit(t.name,w-150,800,44,28));c.fillText(t.name,x+118,yy+26);
 c.fillStyle=MUTED;c.font=font(500,fit(t.stat,w-150,500,30,22));c.fillText(t.stat,x+118,yy+80);});}};}
function duo(L,Rt){var rh=64,hh=64,n=Math.max(L.items.length,Rt.items.length);return{h:hh+n*rh,draw:function(c,x,y,w,ac){var cw=(w-40)/2;
 [L,Rt].forEach(function(col,ci){var cx=x+ci*(cw+40);c.fillStyle=EM(ac);c.font=font(800,28);spaced(c,col.title.toUpperCase(),cx,y,3,'left');
  col.items.forEach(function(it,i){var yy=y+hh+i*rh;c.fillStyle=i===0?EM(ac):MUTED;c.font=font(900,40);c.textAlign='left';c.fillText(String(i+1),cx,yy);
   var s=fit(it,cw-60,700,40,22);c.fillStyle=CREAM;c.font=font(700,s);c.fillText(it,cx+56,yy+(40-s)*0.5);});});}};}

function decor(c,i,H,ac){var sp=[[W*0.98,H*0.06],[W*0.02,H*0.95],[W*0.97,H*0.93],[W*0.03,H*0.07]],p=sp[i%4],q=sp[(i+2)%4],r=W*0.55;
 c.fillStyle=hexA(ac,0.15);c.beginPath();c.arc(p[0],p[1],r,0,6.283);c.fill();
 c.strokeStyle=hexA(ac,0.3);c.lineWidth=5;c.beginPath();c.arc(p[0],p[1],r*0.72,0,6.283);c.stroke();
 c.fillStyle=hexA(ac,0.09);c.beginPath();c.arc(q[0],q[1],r*0.36,0,6.283);c.fill();}
function footer(c,H,R){var y=H-92,lab='Daily Grind \u00b7 '+R.year+' Recap'+(R.partial?' \u00b7 through '+md(R.end):'');c.font=font(600,28);
 var lw=c.measureText(lab).width,iz=hasIcon()?44:0,tot=iz+(iz?16:0)+lw,sx=W/2-tot/2;
 if(iz){c.save();rr2(c,sx,y-iz/2,iz,iz,11);c.clip();c.drawImage(window.shareIcon,sx,y-iz/2,iz,iz);c.restore();}
 c.fillStyle=MUTED;c.textAlign='left';c.textBaseline='middle';c.fillText(lab,sx+iz+(iz?16:0),y);c.textBaseline='top';}
function drawSlide(cv,S,idx,total,R,H){
 cv.width=W;cv.height=H;var c=cv.getContext('2d'),ac=S.accent,b=BASES[idx%BASES.length];
 if(TH&&TH.bg)TH.bg(c,W,H,idx,ac,rr2,hexA);else{var g=c.createLinearGradient(0,0,W*0.4,H);g.addColorStop(0,b[0]);g.addColorStop(1,b[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 decor(c,idx,H,ac);}
 c.textBaseline='top';c.textAlign='left';
 c.fillStyle=EM(ac);c.font=font(800,26);spaced(c,R.year+' RECAP',PAD,70,5,'left');
 c.fillStyle=DIM;c.font=font(700,26);c.textAlign='right';c.fillText(p2x(idx+1)+' / '+p2x(total),W-PAD,70);c.textAlign='left';
 footer(c,H,R);
 var top=160,A=H-top-150,gp=40,T=gp*(S.blocks.length-1),y;S.blocks.forEach(function(bk){T+=bk.h;});
 c.save();
 if(T>A){var s=A/T;c.translate(W/2,top);c.scale(s,s);c.translate(-W/2,0);y=0;}else y=top+(A-T)*0.4;
 S.blocks.forEach(function(bk){bk.draw(c,PAD,y,CW,ac);y+=bk.h+gp;});
 c.restore();
 return{T:T,A:A,scale:T>A?A/T:1};
}

/* ---------- slides ---------- */
function buildSlides(R){
 var S=[],y=R.year,so=R.partial?' so far':'',topM=R.methods[0]||{name:'coffee',n:0},P=R.persona;
 function add(key,blocks,cap,tags){S.push({key:key,accent:ACC[S.length%ACC.length],blocks:blocks,caption:cap+'\n\n'+TAGS+(tags?' '+tags:'')});}

 add('cover',[iconB(230),gap(10),kick('Daily Grind','center'),txt('Your '+y+' in Coffee',150,CREAM,'center',900,1.02),
  txt((R.partial?'Through '+mdl(R.end)+'. ':'')+fI(R.N)+' cups later, here\'s what kept you going.',46,MUTED,'center',500,1.3)],
  'My '+y+' in coffee, recapped. '+fI(R.N)+' cups deep, and I have the receipts.','#coffeelover');

 var sip=R.N*10/60;
 add('big-numbers',[kick('The big numbers'),big(fI(R.N),300),txt(R.partial?'cups so far in '+y:'cups of coffee in '+y,70,CREAM,'left',800),
  tiles([{label:'Ounces',value:fI(R.oz)+' oz',note:f1(R.gal)+' gallons, '+cmpGal(R.gal)+'.'},
   {label:'Caffeine',value:fI(R.caff)+' mg',note:'About '+fI(R.caff/80)+' cans of energy drink.'},
   {label:'Coffee days',value:R.coffeeDays+' / '+R.days,note:pc(R.coffeeDays,R.days)+'% of days had coffee.'},
   {label:'Per day',value:f1(R.perDay)+' cups',note:'A cup every '+f1(24/R.perDay)+' hours.'}]),
  txt('That\'s roughly '+fI(sip)+' hours of sipping. About '+fI(sip/8)+' full workdays.',40,MUTED,'left',500,1.3)],
  fI(R.N)+' cups. '+fI(R.oz)+' oz. '+fI(R.caff)+' mg of caffeine. No regrets.','#coffeeaddict');

 var tmo=R.topMonth,lmo=R.lowMonth;
 add('month-by-month',[kick('Month by month'),txt(MONL[tmo]+' was your peak.',96,CREAM,'left',900,1.04),
  txt(fI(R.months[tmo])+' cups, about '+f1(R.topMonthPerDay)+' a day. '+seasonQ(tmo),42,MUTED,'left',500,1.3),
  bars(R.months,MON,tmo,R.endMonth),
  txt(MONL[lmo]+' was the quiet one: '+fI(R.months[lmo])+' '+pl(R.months[lmo],'cup')+'.',38,DIM,'left',500,1.3)],
  MONL[tmo]+' was my biggest coffee month of '+y+' with '+fI(R.months[tmo])+' cups. '+seasonQ(tmo),'#coffeetime');

 add('coffee-clock',[kick('Your coffee clock'),txt('Peak hour: '+hr(R.peak),96,CREAM,'left',900,1.04),txt(peakQ(R.peak),42,MUTED,'left',500,1.3),
  hours24(R.hours,R.peak),
  tiles([{label:'Earliest cup',value:tm(R.earliest.m),note:md(R.earliest.d)+'. '+earlyQ(R.earliest.m)},
   {label:'Latest cup',value:tm(R.latest.m),note:md(R.latest.d)+'. '+lateQ(R.latest.m)},
   {label:'Average time',value:tm(R.avgTime),note:R.pctBefore9+'% of cups before 9 AM.'},
   {label:'Busiest day',value:DAYL[R.busyDay],note:fI(R.wd[R.busyDay])+' cups on '+DAYL[R.busyDay]+'s.'}])],
  'Peak coffee hour: '+hr(R.peak)+'. Earliest cup of '+y+': '+tm(R.earliest.m)+'. '+earlyQ(R.earliest.m),'#morningcoffee');

 var ratio=R.wk.cpd?R.we.cpd/R.wk.cpd:1,wh=ratio>=1.1?'Weekends are for refills.':(ratio<=0.9?'Weekdays run on coffee.':'Same you, every single day.');
 var df=(R.we.first!=null&&R.wk.first!=null)?R.we.first-R.wk.first:0;
 var wb=Math.abs(df)>=15?(df>0?'You sleep in a little. Your first weekend cup lands '+dur(df)+' later.':'Weekend you is up earlier, by '+dur(df)+'. Interesting.'):'Your first cup barely moves, weekday or weekend.';
 add('weekday-vs-weekend',[kick('Weekday vs. weekend'),txt(wh,96,CREAM,'left',900,1.04),txt(wb,42,MUTED,'left',500,1.3),
  compare([{label:'Cups per day',l:f1f(R.wk.cpd),r:f1f(R.we.cpd)},{label:'First cup',l:tm(R.wk.first),r:tm(R.we.first)},
   {label:'From a shop',l:R.wk.shop+'%',r:R.we.shop+'%'},{label:'Go-to drink',l:sh(R.wk.top),r:sh(R.we.top)}],'Weekdays','Weekends')],
  wh+' Weekdays: '+f1(R.wk.cpd)+' cups a day. Weekends: '+f1(R.we.cpd)+'.','#weekendvibes');

 var sq=R.best>=14?'That\'s '+f1(R.best/7)+' weeks without missing a cup.':(R.best>=7?'A full week, every single day.':'Every streak starts somewhere.');
 var off=R.days-R.coffeeDays;
 add('streaks',[kick('Streaks & records'),big(fI(R.best),300),txt(pl(R.best,'day')+' in a row with coffee',70,CREAM,'left',800),
  txt('From '+mdl(R.bestStart)+' to '+mdl(R.bestEnd)+'. '+sq,42,MUTED,'left',500,1.3),
  tiles([{label:'Most in one day',value:R.maxDay.n+' '+pl(R.maxDay.n,'cup'),note:mdl(R.maxDay.d)+': '+R.maxDay.mix+'.'},
   {label:'Coffee days',value:R.coffeeDays+' / '+R.days,note:off?(off+' '+pl(off,'day')+' without. We noticed.'):'Not a single day off.'},
   {label:'Biggest month',value:MONL[R.topMonth],note:fI(R.months[R.topMonth])+' cups.'},
   {label:'Current streak',value:R.cur+' '+pl(R.cur,'day'),note:R.cur?'Keep it going.':'Time for a refill.'}])],
  R.best+' days in a row with coffee in '+y+'. The streak is the point.','#coffeeaddict');

 var mt=R.methods.slice(0,5);
 add('brew-style',[kick('Your brew style'),txt('You and '+sh(topM.name).toLowerCase()+'? It\'s serious.',88,CREAM,'left',900,1.05),
  ranks(mt.map(function(m){return{name:m.name,r:pc(m.n,R.N)+'%',v:m.n};})),
  tiles([{label:'Signature order',value:R.sig.name||'\u2014',note:R.sig.n?('Had it '+fI(R.sig.n)+' times this year.'):''}],1),
  tiles([{label:'Top process',value:(R.processes[0]?R.processes[0].name+' '+pq(R.processes[0].n,R.N):'\u2014'),note:R.processes.slice(1,4).map(function(p){return p.name+' '+pq(p.n,R.N);}).join(', ')},
   {label:'Brewed at home',value:pc(R.homeN,R.N)+'%',note:fI(R.homeN)+' at home, '+fI(R.awayN)+' out.'}])],
  'Top brew method of '+y+': '+topM.name+' at '+pc(topM.n,R.N)+'%. Signature order: '+(R.sig.name||'\u2014')+'.','#homebarista #brewing');

 var ct=R.countries,pts=ct.filter(function(o){return GEO[o.name];}).map(function(o){var g=GEO[o.name];return{name:o.name,n:o.n,lat:g[0],lon:g[1]};});
 var pb=[kick('Coffee passport')];
 if(ct.length){pb.push(big(String(ct.length),280),txt(pl(ct.length,'country','countries')+' in your cup',70,CREAM,'left',800),belt(pts),
   ranks(ct.slice(0,5).map(function(o){return{name:o.name,r:fI(o.n)+' '+pl(o.n,'cup'),v:o.n};}),{rh:88}),
   txt((R.blendN?'Plus '+fI(R.blendN)+' cups of blends. ':'')+(R.regions?R.regions+' '+pl(R.regions,'region')+', ':'')+'zero jet lag.',38,MUTED,'left',500,1.3));}
 else pb.push(txt('All blends, all year.',96,CREAM,'left',900,1.04),txt(fI(R.blendN)+' cups of blends. Try a single origin next year and start stamping this passport.',42,MUTED,'left',500,1.3));
 add('passport',pb,'Drank coffee from '+ct.length+' '+pl(ct.length,'country','countries')+' in '+y+' without leaving home.'+(ct[0]?' Top origin: '+ct[0].name+'.':''),'#specialtycoffee #singleorigin');

 var sb=[kick('Shop life')],topS=R.shops[0];
 if(!R.shopVisits)sb.push(txt('Home is where the coffee is.',96,CREAM,'left',900,1.04),txt('Not a single coffee shop visit logged in '+y+'. Your kitchen is the only caf\u00e9 you need.',42,MUTED,'left',500,1.3));
 else{
  if(topS)sb.push(txt(topS.name+' was your spot.',96,CREAM,'left',900,1.04),big(fI(topS.n),240),txt(pl(topS.n,'visit')+' this year',60,CREAM,'left',800));
  else sb.push(txt(fI(R.shopVisits)+' coffee shop visits.',96,CREAM,'left',900,1.04),
   txt((topS?'Most-logged spot by name: '+topS.name+', '+fI(topS.n)+' '+pl(topS.n,'visit')+'. ':'')+'Name your shops when you log, and next year\'s slide crowns a winner.',42,MUTED,'left',500,1.3));
  if(R.shops.length>1)sb.push(ranks(R.shops.slice(0,5).map(function(o){return{name:o.name,r:fI(o.n)+' '+pl(o.n,'visit'),v:o.n};}),{rh:88}));
  sb.push(tiles([{label:'Shop visits',value:fI(R.shopVisits),note:pc(R.shopVisits,R.N)+'% of all your coffee.'},
   {label:'Shops by name',value:fI(R.shops.length),note:R.unnamed?(fI(R.unnamed)+' '+pl(R.unnamed,'visit')+' went unnamed.'):'Every visit accounted for.'},
   {label:'Go-to shop order',value:sh(R.shopTop),note:'Your usual when someone else makes it.'},
   {label:'Hotel & other',value:fI((R.loc.Hotel||0)+(R.loc.Other||0)),note:'Cups on the road.'}]));}
 add('shop-life',sb,R.shopVisits?(fI(R.shopVisits)+' coffee shop visits in '+y+'.'+(topS?' Most-logged spot: '+topS.name+'.':'')):'Zero coffee shop visits in '+y+'. Home barista life.','#coffeeshop #cafe');

 var mb=[kick('Money moves')];
 if(R.homeN)mb.push(txt('Brewing at home saved you',62,CREAM,'left',800,1.08),big(usd(R.saved),250),
  txt('That\'s '+fI(R.saved/R.latte)+' shop lattes you didn\'t buy. Or '+fI(R.saved/20)+' bags of specialty beans.',42,MUTED,'left',500,1.3));
 else mb.push(txt('Every cup came from a shop.',96,CREAM,'left',900,1.04));
 mb.push(tiles([{label:'Spent at shops',value:usd(R.shopSpend),note:R.shopPaidN?(fI(R.shopPaidN)+' drinks at '+usd2(R.shopPerCup)+' each.'):'Nothing. Impressive.'},
  {label:'Home brewing',value:usd(R.homeSpend),note:R.homeN?(fI(R.homeN)+' cups at '+usd2(R.homePerCup)+' each.'):'No home cups this year.'}]));
 if(R.homePerCup&&R.shopPerCup)mb.push(txt('A shop cup cost you '+f1(R.shopPerCup/R.homePerCup)+'\u00d7 more than one you made yourself.',38,DIM,'left',500,1.3));
 add('money',mb,'Brewing at home saved me '+usd(R.saved)+' on coffee in '+y+'. That\'s '+fI(R.saved/R.latte)+' lattes.','#homebarista #savemoney');

 add('personality',[kick('Your coffee personality'),txt('You\'re',56,MUTED,'left',700),txt(P.title,104,'ac','left',900,1.04),
  txt(P.tag,42,CREAM,'left',500,1.3),gap(6),badges(P.traits)],
  'My '+y+' coffee personality: '+P.title+'. '+P.traits.map(function(t){return t.name;}).join(', ')+'. Accurate.','#coffeepersonality');

 add('summary',[kick('Your '+y+' in coffee'),txt(P.title,60,'ac','left',900,1.08),
  duo({title:'Top origins',items:R.origins.slice(0,5).map(function(o){return o.name;})},{title:'Top methods',items:R.methods.slice(0,5).map(function(m){return sh(m.name);})}),
  tiles([{label:'Cups',value:fI(R.N)},{label:'Peak hour',value:hr(R.peak)},{label:'Longest streak',value:R.best+' '+pl(R.best,'day')},{label:'Saved at home',value:usd(R.saved)}])],
  'That\'s a wrap on my '+y+' in coffee. '+fI(R.N)+' cups, '+ct.length+' '+pl(ct.length,'country','countries')+', one very busy kettle. See you next year.','#coffeelover');
 return S;
}

/* ---------- export ---------- */
var SIZES={'916':1920,'45':1350};
var _cv=null;
function renderFile(S,idx,total,R,sz){if(!_cv)_cv=document.createElement('canvas');drawSlide(_cv,S,idx,total,R,SIZES[sz]);
 var d=_cv.toDataURL('image/png'),b=atob(d.split(',')[1]),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
 return new File([u],'daily-grind-'+R.year+'-recap-'+p2x(idx+1)+'-'+S.key+'-'+(sz==='45'?'4x5':'9x16')+'.png',{type:'image/png'});}

/* ---------- viewer ---------- */
var RS={slides:[],R:null,i:0,sz:'916',files:{'916':[],'45':[]},urls:{'916':[],'45':[]},gen:0,done:0};
function $(id){return document.getElementById(id);}
function recapAvailable(year){var n=new Date();if(year>n.getFullYear())return false;if(year===n.getFullYear()&&n.getMonth()<11)return false;return true;}
function openRecap(year){
 if(year==null)year=(window.refDate||new Date()).getFullYear();
 if(!recapAvailable(year)){toast(year>new Date().getFullYear()?'That year hasn\'t happened yet':'Your '+year+' Recap unlocks December 1');return;}
 var R=computeRecap(year);if(!R.N){toast('No coffees logged in '+year);return;}
 ['916','45'].forEach(function(z){RS.urls[z].forEach(function(u){if(u)URL.revokeObjectURL(u);});});
 RS.R=R;RS.slides=buildSlides(R);RS.i=0;RS.files={'916':[],'45':[]};RS.urls={'916':[],'45':[]};RS.done=0;RS.gen++;
 $('recap').style.display='flex';document.body.style.overflow='hidden';
 show(0);status();generate(RS.gen);
}
function closeRecap(){RS.gen++;$('recap').style.display='none';document.body.style.overflow='';}
function show(i){var n=RS.slides.length;RS.i=Math.max(0,Math.min(n-1,i));
 $('rc-prog').innerHTML=RS.slides.map(function(s,k){return '<i'+(k<=RS.i?' class="on"':'')+'></i>';}).join('');
 var u=RS.urls[RS.sz][RS.i],img=$('rc-img');
 if(u){img.src=u;img.style.visibility='visible';$('rc-load').style.display='none';}else{img.style.visibility='hidden';$('rc-load').style.display='block';}
 document.querySelectorAll('#rc-size button').forEach(function(b){b.classList.toggle('sel',b.dataset.sz===RS.sz);});
 $('rc-all').textContent='Save all '+n+' \u00b7 '+(RS.sz==='45'?'4:5 feed':'9:16 stories');}
function status(){var tot=RS.slides.length*2;$('rc-status').textContent=RS.done<tot?('Preparing images '+RS.done+' of '+tot+'\u2026'):('All '+tot+' images ready');}
function generate(g){var jobs=[];['916','45'].forEach(function(z){RS.slides.forEach(function(s,i){jobs.push([z,i]);});});var k=0;
 (function next(){if(g!==RS.gen||k>=jobs.length)return;var j=jobs[k++];
  try{var f=renderFile(RS.slides[j[1]],j[1],RS.slides.length,RS.R,j[0]);RS.files[j[0]][j[1]]=f;RS.urls[j[0]][j[1]]=URL.createObjectURL(f);}catch(err){}
  RS.done++;status();if(j[0]===RS.sz&&j[1]===RS.i)show(RS.i);setTimeout(next,16);})();}
function shareFiles(files,title){
 if(navigator.canShare&&navigator.canShare({files:files})){navigator.share({files:files,title:title}).catch(function(){});return;}
 files.forEach(function(f,i){setTimeout(function(){var a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();},i*350);});
 toast(files.length>1?'Downloading '+files.length+' images':'Image saved');}
function copyText(t){function ok(){toast('Caption copied');}
 function fb(){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');}catch(e){}ta.remove();ok();}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb();}
function initRecapUI(){if(!$('recap'))return;var stage=$('rc-stage'),sx=null,sy=null;
 $('rc-close').addEventListener('click',closeRecap);
 $('rc-cap').addEventListener('click',function(){copyText(RS.slides[RS.i].caption);});
 $('rc-share').addEventListener('click',function(){var f=RS.files[RS.sz][RS.i];if(!f){toast('Still preparing this slide\u2026');return;}shareFiles([f],'My '+RS.R.year+' coffee recap');});
 $('rc-all').addEventListener('click',function(){var fs=RS.files[RS.sz],n=RS.slides.length,ok=fs.filter(Boolean).length===n;
  if(!ok){toast('Still preparing ('+fs.filter(Boolean).length+' of '+n+' ready)');return;}shareFiles(fs.slice(),'My '+RS.R.year+' coffee recap');});
 document.querySelectorAll('#rc-size button').forEach(function(b){b.addEventListener('click',function(){RS.sz=b.dataset.sz;show(RS.i);});});
 function tapAt(cx){var r=stage.getBoundingClientRect();show(RS.i+((cx-r.left)<r.width*0.33?-1:1));}
 stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY;},{passive:true});
 stage.addEventListener('touchend',function(e){if(sx==null)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy,x0=sx;sx=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))show(RS.i+(dx<0?1:-1));else if(Math.abs(dx)<12&&Math.abs(dy)<12)tapAt(x0);e.preventDefault();},{passive:false});
 stage.addEventListener('click',function(e){tapAt(e.clientX);});
 document.addEventListener('keydown',function(e){if($('recap').style.display==='none')return;if(e.key==='ArrowRight')show(RS.i+1);else if(e.key==='ArrowLeft')show(RS.i-1);else if(e.key==='Escape')closeRecap();});}

window.openRecap=openRecap;window.recapAvailable=recapAvailable;
window.computeRecap=computeRecap;window.buildRecapSlides=buildSlides;window.drawRecapSlide=drawSlide;
initRecapUI();
})();
