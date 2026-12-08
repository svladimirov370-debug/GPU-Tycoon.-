const DB=[
 {id:'1050ti',n:'GTX 1050 Ti 4GB',a:'Pascal',v:4,p:35,i:0.15,w:75,h:1.4,ref:1,t:1,hid:0},
 {id:'1060',n:'GTX 1060 6GB',a:'Pascal',v:6,p:65,i:0.30,w:120,h:1.7,ref:1,t:1,hid:0},
 {id:'1070',n:'GTX 1070 8GB',a:'Pascal',v:8,p:110,i:0.50,w:150,h:1.9,ref:1,t:2,hid:0},
 {id:'1080ti',n:'GTX 1080 Ti 11GB',a:'Pascal',v:11,p:190,i:0.85,w:250,h:2.4,ref:1,t:2,hid:0},
 {id:'6500xt',n:'RX 6500 XT 4GB',a:'RDNA2',v:4,p:120,i:0.52,w:107,h:1.4,ref:0,t:2,hid:1},
 {id:'6600',n:'RX 6600 8GB',a:'RDNA2',v:8,p:160,i:0.70,w:132,h:1.5,ref:0,t:2,hid:0},
 {id:'6650xt',n:'RX 6650 XT 8GB',a:'RDNA2',v:8,p:220,i:0.95,w:175,h:1.8,ref:0,t:2,hid:0},
 {id:'6700xt',n:'RX 6700 XT 12GB',a:'RDNA2',v:12,p:310,i:1.30,w:230,h:2.0,ref:0,t:3,hid:0},
 {id:'6800',n:'RX 6800 16GB',a:'RDNA2',v:16,p:460,i:1.90,w:250,h:2.1,ref:0,t:3,hid:0},
 {id:'6950xt',n:'RX 6950 XT 16GB',a:'RDNA2',v:16,p:680,i:2.80,w:335,h:2.6,ref:0,t:4,hid:0},
 {id:'7900xtx',n:'RX 7900 XTX 24GB',a:'RDNA3',v:24,p:1150,i:4.80,w:355,h:2.5,ref:0,t:4,hid:1},
 {id:'3050',n:'RTX 3050 8GB',a:'Ampere',v:8,p:240,i:1.05,w:130,h:1.6,ref:0,t:2,hid:0},
 {id:'3060',n:'RTX 3060 12GB',a:'Ampere',v:12,p:350,i:1.50,w:170,h:1.8,ref:0,t:3,hid:0},
 {id:'3070ti',n:'RTX 3070 Ti 8GB',a:'Ampere',v:8,p:540,i:2.30,w:290,h:2.5,ref:0,t:3,hid:0},
 {id:'3080',n:'RTX 3080 10GB',a:'Ampere',v:10,p:790,i:3.30,w:320,h:2.7,ref:0,t:4,hid:0},
 {id:'3090',n:'RTX 3090 24GB',a:'Ampere',v:24,p:1250,i:5.20,w:350,h:3.0,ref:0,t:4,hid:0},
 {id:'4090',n:'RTX 4090 24GB',a:'Ada',v:24,p:2200,i:6.24,w:450,h:2.55,ref:0,t:4,hid:1},
 {id:'5090',n:'RTX 5090 FE 32GB',a:'Blackwell',v:32,p:3400,i:8.10,w:575,h:2.8,ref:0,t:4,hid:1},
 {id:'pro6000',n:'RTX PRO 6000 Blackwell',a:'Blackwell',v:96,p:8500,i:5.20,w:600,h:2.9,ref:0,t:4,hid:1}
];

const CPU=[
 {id:'cel',n:'Celeron G4900 (2 ядра)',p:0,i:0.03,w:54,mt:1,pb:1.0,d:'Ботлнек от 1070/6600 (-30%)'},
 {id:'r5',n:'Ryzen 5 3600 (6 ядер)',p:55,i:0.14,w:65,mt:2,pb:1.15,d:'До 3050/6650XT, +15% рендер'},
 {id:'i5',n:'Core i5-12400F (6P)',p:120,i:0.28,w:65,mt:3,pb:1.30,d:'До 3060/6800, +30% рендер'},
 {id:'r9',n:'Ryzen 9 5950X (16 ядер)',p:270,i:0.70,w:105,mt:4,pb:1.50,d:'Любые GPU, XMR-топ, +50% рендер'},
 {id:'epyc',n:'AMD EPYC 7763 (64 ядра)',p:690,i:1.85,w:280,mt:4,pb:1.85,d:'Серверный зверь, +85% рендер'}
];

const PSU=[
 {id:'kcas',n:'Aerocool KCAS 400W',p:0,w:400,s:1,e:0.75,r:1,d:'КПД 75%, 1 слот, риск сгореть!'},
 {id:'chief',n:'Chieftec 600W Bronze',p:45,w:600,s:2,e:0.85,r:0,d:'КПД 85%, 2 слота GPU'},
 {id:'deep',n:'Deepcool 750W Gold',p:95,w:750,s:4,e:0.90,r:0,d:'КПД 90%, 4 слота GPU'},
 {id:'sea',n:'Seasonic 1000W Plat',p:195,w:1000,s:6,e:0.94,r:0,d:'КПД 94%, 6 слотов GPU'},
 {id:'sf',n:'SuperFlower 1600W Titan',p:390,w:1600,s:8,e:0.96,r:0,d:'КПД 96%, 8 слотов GPU'}
];

const QUESTS=[
 {id:'q1',t:'Надёжное питание',d:'Поставь второй БП или замени KCAS 400W',rew:35,chk:s=>s.psus.length>1||s.psus[0]!=='kcas'},
 {id:'q2',t:'Свой кластер',d:'Объедини 2 одинаковые карты в кластер',rew:80,chk:s=>s.cards.some(c=>c.cnt>=2)},
 {id:'q3',t:'Нейросеть на 12+ ГБ',d:'Запусти в ИИ карту с 12 ГБ VRAM или больше',rew:150,chk:s=>s.mode==='ai'&&s.cards.some(c=>!c.dead&&c.v>=12)},
 {id:'q4',t:'Мощный камень',d:'Поставь процессор Core i5-12400F или мощнее',rew:240,chk:s=>['i5','r9','epyc'].includes(s.cpu)},
 {id:'q5',t:'Империя майнинга',d:'Собери 4+ рабочих видеокарты в риге одновременно',rew:550,chk:s=>s.cards.reduce((a,c)=>a+(c.dead?0:c.cnt),0)>=4}
];

const BURN={Pascal:0.12,Ampere:0.10,RDNA2:0.07,RDNA3:0.06,Ada:0.05,Blackwell:0.03};
let st={
 m:35,mode:'mining',tune:'stock',sel:null,cpu:'cel',psus:['kcas'],uid:1,
 fan:0,ex:0,casePro:0,split:0,immersion:0,
 pm:1,def:0,ev:'Стабильный рынок',evT:180,stockT:45,stock:{},
 bill:0,billT:120,promo:0,adm:0,qDone:[],
 coins:[{n:'ETC',r:1},{n:'RVN',r:1},{n:'KAS',r:1}],ci:0,cards:[],used:[]
};

const $=id=>document.getElementById(id),mk=(t,c,x)=>{let e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;};
const save=()=>localStorage.setItem('gpu70',JSON.stringify(st)),load=()=>{try{let s=JSON.parse(localStorage.getItem('gpu70'));if(s)Object.assign(st,s);}catch(e){}};
const resetSave=()=>{localStorage.removeItem('gpu70');location.reload();},log=t=>$('log-box').prepend(mk('div','','['+new Date().toTimeString().slice(0,5)+'] '+t));

const gCpu=()=>CPU.find(x=>x.id===st.cpu)||CPU[0];
const psuObjs=()=>st.psus.map(id=>PSU.find(x=>x.id===id)||PSU[0]);
const maxS=()=>psuObjs().reduce((a,p)=>a+p.s,0);
const maxW=()=>psuObjs().reduce((a,p)=>a+p.w,0);
const avgEff=()=>psuObjs().reduce((a,p)=>a+p.e,0)/psuObjs().length;
const uS=()=>st.cards.reduce((a,c)=>a+c.cnt,0),uW=()=>gCpu().w+st.cards.reduce((a,c)=>a+(c.dead?0:Math.round(c.w*c.cnt*1.25)),0);
const fit=(w,n=1)=>(uS()+n<=maxS())&&(uW()+Math.round(w*n*1.25)<=maxW()),pr=b=>Math.max(5,Math.round(b*st.pm*(st.def?1.35:1)));
const vram=(v,m)=>m==='mining'?1:v<=8?(m==='ai'?0.65:0.75):v<=12?(m==='ai'?0.9:0.95):1;
function restockShop(paid){
 if(paid){if(st.m<5)return;st.m-=5;log('🚚 Запрошена срочная поставка карт (-$5)');}
 st.stock={};
 DB.filter(x=>!x.hid).forEach(g=>{
  let chance=st.def?0.35:(g.t<=2?0.85:(g.t===3?0.65:0.45));
  if(Math.random()<chance){
   let maxQ=st.def?1:(g.t<=2?3:(g.t===3?2:1));
   st.stock[g.id]=1+Math.floor(Math.random()*maxQ);
  }else st.stock[g.id]=0;
 });
 st.stockT=45;save();renderAll();
}

function mkC(id,u){
 let g=DB.find(x=>x.id===id),rf=!u&&g.ref;
 let c={uid:st.uid++,id:g.id,n:g.n,a:g.a,v:g.v,p:g.p,i:g.i,w:g.w,t:g.t,cnt:1,h:g.h+(u?0.45:(rf?0.15:0)),u:u,ref:rf,tmp:38,hp:u?Math.floor(65+Math.random()*25):(rf?Math.floor(86+Math.random()*10):100),cool:0,paste:0,pads:0,whine:0,dead:0};
 if(u){if(Math.random()<(g.a==='Ampere'?0.45:g.a==='RDNA2'?0.15:0.2))c.pads=1;if(Math.random()<0.25)c.paste=1;if(Math.random()<0.15)c.whine=1;}
 else if(rf&&Math.random()<0.08)c.whine=1;
 return c;
}
function generateUsedMarket(paid){
 if(paid){if(st.m<2)return;st.m-=2;}st.used=[];
 let pub=DB.filter(x=>!x.hid);
 for(let i=0;i<4;i++){let g=pub[Math.floor(Math.random()*pub.length)];st.used.push({id:g.id,n:g.n,a:g.a,v:g.v,w:g.w,p:pr(Math.max(12,Math.floor(g.p*(0.58+Math.random()*0.15)))),hint:g.a==='Ampere'?'После майнинга, возможны подтёки':'Проверена в тесте'});}
 save();renderAll();
}

const tuneMult=()=>st.tune==='uv'?{i:0.95,w:0.78,h:0.78}:(st.tune==='oc'?{i:1.25,w:1.28,h:1.30}:{i:1,w:1,h:1});

function stats(c){
 if(c.dead)return{i:0,w:0,tt:34};
 let cpu=gCpu(),tm=tuneMult(),bn=c.t>cpu.mt?0.7:1,cb=c.cnt>1?1+(c.cnt-1)*0.15:1;
 let i=c.i*c.cnt*cb*bn*tm.i*(c.hp/100)*vram(c.v,st.mode),w=c.w*c.cnt*tm.w,h=c.h*(1+(c.cnt-1)*0.18)*tm.h;
 if(st.mode==='mining'){i*=1.45*st.coins[st.ci].r;w*=1.35;h*=1.45;if(c.pads)i*=0.8;}
 else if(st.mode==='ai'){
  let am=c.a==='Blackwell'?3.5:(c.a==='Ada'?1.35:(c.a==='RDNA3'?1.20:(c.a==='Ampere'?1.15:(c.a==='RDNA2'?0.75:0.55))));
  i*=am;w*=0.85;h*=0.95;
 }else{i*=0.08;w*=0.25;h*=0.15;}
 if(c.paste)h*=1.35;if(c.pads)h*=1.2;
 let cl=1+(c.cool===1?0.35:c.cool===2?0.55:c.cool===3?0.85:c.cool===4?1.25:0)+(st.fan?0.18:0)+(st.ex?0.28:0)+(st.casePro?0.35:0)+(st.immersion?0.90:0);
 let amb=st.split?22:34;
 return{i:i,w:((w/avgEff())/1000)*0.65,tt:amb+(h/cl)*19};
}

function calcProTotal(){
 let cpu=gCpu(),tm=tuneMult(),tot=0,cnt=0;
 st.cards.forEach(c=>{
  if(c.dead)return;cnt++;
  let cb=c.cnt>1?1+(c.cnt-1)*0.15:1,bn=c.t>cpu.mt?0.7:1;
  let bm=c.a==='Blackwell'?3.5:(c.a==='Ada'?1.25:(c.a==='RDNA3'?1.15:1.0));
  tot+=c.i*c.cnt*cb*bn*bm*tm.i*3.6*(c.hp/100)*vram(c.v,'pro')*(c.whine?0.75:1)*cpu.pb;
 });
 return cnt?tot+(cpu.i*2.5):0;
}
function doProTask(){
 let rew=calcProTotal();if(!rew||st.mode!=='pro')return;
 st.m+=rew;let hAdd=st.tune==='oc'?1.8:(st.tune==='uv'?0.9:1.3);
 st.cards.forEach(c=>{if(!c.dead){c.tmp=Math.min(105,c.tmp+hAdd);stress(c);}});
 renderTop();
}

function buyNew(id){
 let g=DB.find(x=>x.id===id),p=pr(g.p),q=st.stock[id]||0;
 if(q<=0||st.m<p||!fit(g.w))return;
 st.m-=p;st.stock[id]--;let c=mkC(id,0);st.cards.push(c);st.sel=c.uid;log('🛒 Куплена '+c.n);save();renderAll();
}
function buyUsed(i){let u=st.used[i];if(!u||st.m<u.p||!fit(u.w))return;st.m-=u.p;let c=mkC(u.id,1);st.cards.push(c);st.sel=c.uid;st.used.splice(i,1);log('♻️ Куплена Б/У '+c.n);save();renderAll();}
function buyCpu(id){let x=CPU.find(z=>z.id===id),p=pr(x.p);if(st.m<p||st.cpu===id||uW()-gCpu().w+x.w>maxW())return;st.m-=p;st.cpu=id;log('🧠 CPU: '+x.n);save();renderAll();}
function addPsu(id){
 let x=PSU.find(z=>z.id===id),sync=st.psus.length>=1?8:0,p=pr(x.p)+sync;
 if(st.m<p||st.psus.length>=4)return;
 st.m-=p;st.psus.push(id);log('🔌 Добавлен БП: '+x.n+(sync?' (+синхронизатор $8)':''));save();renderAll();
}
function replaceKcas(id){
 let idx=st.psus.indexOf('kcas');if(idx<0)return;
 let x=PSU.find(z=>z.id===id),p=pr(x.p);if(st.m<p)return;
 st.m-=p;st.psus[idx]=id;log('🔌 KCAS заменён на '+x.n);save();renderAll();
}

function enterPromo(){
 if(st.promo){alert('Промокод уже активирован!');return;}
 let code=(prompt('Введи промокод:')||'').trim().toUpperCase();
 if(code==='RDNA6500'||code==='VIBE6500'){
  if(!fit(107,1)){alert('Освободи 1 слот и 135W на БП для RX 6500 XT!');return;}
  st.promo=1;let c=mkC('6500xt',0);st.cards.push(c);st.sel=c.uid;
  log('🎁 Промокод принят! Получена RX 6500 XT 4GB!');save();renderAll();
 }else if(code)alert('Неверный промокод');
}
function openAdmin(){
 if(!st.adm){
  let pw=prompt('Пароль админ-панели:');
  if(pw!=='admin2026'&&pw!=='7777'){alert('Доступ запрещён');return;}
  st.adm=1;save();
 }
 document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));
 document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
 $('tab-admin').classList.add('active');renderAll();
}
function admGiveCard(id){
 let g=DB.find(x=>x.id===id);
 if(!fit(g.w,1)){log('⚠️ Не хватает слотов или БП (нажми «Макс. основа» в админке)');return;}
 let c=mkC(id,0);st.cards.push(c);st.sel=c.uid;log('👑 Админ выдал: '+c.n);save();renderAll();
}
function claimQuest(id){
 let q=QUESTS.find(x=>x.id===id);if(!q||st.qDone.includes(id)||!q.chk(st))return;
 st.qDone.push(id);st.m+=q.rew;log('📜 Квест «'+q.t+'» выполнен! +$'+q.rew);save();renderAll();
}
function merge(uid){let idx=st.cards.findIndex(x=>x.uid===uid);if(idx<0)return;let m=st.cards[idx],dI=st.cards.findIndex((x,i)=>i!==idx&&x.id===m.id&&!x.dead);if(m.dead||dI<0)return;let d=st.cards[dI];m.hp=Math.round((m.hp*m.cnt+d.hp*d.cnt)/(m.cnt+d.cnt));m.tmp=Math.max(m.tmp,d.tmp);m.cnt+=d.cnt;if(d.paste)m.paste=1;if(d.pads)m.pads=1;st.cards.splice(dI,1);log('🔗 Кластер: '+m.cnt+'x '+m.n);save();renderAll();}
const sellP=c=>c.dead?Math.max(3,Math.floor(c.p*c.cnt*0.12)):Math.max(5,Math.floor(c.p*c.cnt*0.55*(c.hp/100)*(c.paste||c.pads?0.75:1)));
function sell(uid){let i=st.cards.findIndex(x=>x.uid===uid);if(i<0)return;let c=st.cards[i],p=sellP(c);st.m+=p;st.cards.splice(i,1);if(st.sel===uid)st.sel=st.cards[0]?st.cards[0].uid:null;log('💰 Продано за $'+p);save();renderAll();}
const pCost=c=>!c?33:(c.a==='Pascal'?33:c.a==='RDNA2'||c.a==='RDNA3'?45:57)*(c?c.cnt:1);
function srv(t){
 let c=st.cards.find(x=>x.uid===st.sel);
 if(t==='fan'&&!st.fan&&st.m>=6){st.m-=6;st.fan=1;}
 else if(t==='ex'&&!st.ex&&st.m>=85){st.m-=85;st.ex=1;}
 else if(t==='case'&&!st.casePro&&st.m>=65){st.m-=65;st.casePro=1;log('🗄️ Продувной корпус установлен');}
 else if(t==='split'&&!st.split&&st.m>=180){st.m-=180;st.split=1;log('❄️ Сплит-система снизила темп. комнаты до 22°C');}
 else if(t==='imm'&&!st.immersion&&st.m>=600){st.m-=600;st.immersion=1;st.cards.forEach(x=>{x.paste=0;x.pads=0;});log('🛢️ Иммерсионная ванна запущена!');}
 else if(t==='cool'&&c&&c.cool<1&&st.m>=23*c.cnt){st.m-=23*c.cnt;c.cool=1;}
 else if(t==='pads'&&c&&c.cool<2&&st.m>=42*c.cnt){st.m-=42*c.cnt;c.cool=2;c.pads=0;}
 else if(t==='paste'&&c&&st.m>=pCost(c)){st.m-=pCost(c);c.paste=0;c.pads=0;c.tmp=Math.max(38,c.tmp-12);}
 else if(t==='water'&&c&&c.cool<3&&st.m>=100*c.cnt){st.m-=100*c.cnt;c.cool=3;}
 else if(t==='chiller'&&c&&c.cool===3&&st.m>=280*c.cnt){st.m-=280*c.cnt;c.cool=4;log('🧊 Промышленный чиллер подключен к СЖО!');}
 save();renderAll();
}
function setMode(m){st.mode=m;document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));$('mode-'+m).classList.add('active');save();renderAll();}
function setTune(t){st.tune=t;document.querySelectorAll('[id^="tune-"]').forEach(b=>b.classList.remove('active'));$('tune-'+t).classList.add('active');save();renderAll();}
function switchTab(t,b){document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));if(b)b.classList.add('active');document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));$('tab-'+t).classList.add('active');renderAll();}
function stress(c){if(c.dead||st.immersion)return;if(c.tmp>81){c.hp=Math.max(10,c.hp-(c.tmp-80)*0.1);if(!c.paste&&Math.random()<(st.tune==='oc'?0.05:0.03)){c.paste=1;log('🔥 Зажарена паста на '+c.n);}if(c.paste&&Math.random()<(BURN[c.a]/18)){c.dead=1;log('💀 '+c.n+' СГОРЕЛА!');}}if(c.tmp>=102){c.dead=1;log('💥 Отвал чипа на '+c.n);}}
function trigEv(force){
 let r=force!==undefined?force:Math.random()*100;st.def=0;
 if(r<55){st.pm=+(st.pm*1.15).toFixed(2);st.ev='📈 Цены +15% (x'+st.pm+')';}
 else if(r<80){st.coins.forEach(c=>c.r=+(0.3+Math.random()*0.25).toFixed(2));st.ev='📉 Обвал крипты!';}
 else if(r<95){st.def=1;st.ev='🚨 Дефицит карт (+35%)';restockShop(false);}
 else{st.pm=Math.max(0.6,+(st.pm*0.75).toFixed(2));st.ev='🎉 Скидки на железо -25%';restockShop(false);}
 log('📢 '+st.ev);renderAll();
}

setInterval(()=>{
 let cpu=gCpu(),hw=st.cards.some(c=>!c.dead);
 let inc=hw?(st.mode==='mining'?cpu.i*1.3:st.mode==='ai'?cpu.i*0.8:cpu.i*0.2):0;
 let pwr=(hw?((cpu.w/avgEff())/1000)*0.65:0)+(st.fan?0.05:0)+(st.ex?0.35:0)+(st.casePro?0.15:0)+(st.split?0.30:0)+(st.immersion?0.45:0);
 st.cards.forEach(c=>{let s=stats(c);inc+=s.i;pwr+=s.w;c.tmp+=(s.tt-c.tmp)*0.14;stress(c);});
 if(st.psus.includes('kcas')&&uW()>360&&st.cards.length&&Math.random()<0.005){let a=st.cards.filter(x=>!x.dead);if(a.length){let v=a[Math.floor(Math.random()*a.length)];v.dead=1;log('💥 KCAS 400W сжёг '+v.n+'!');}}
 st.m+=inc;st.bill+=pwr;st.billT--;st.stockT--;
 if(st.stockT<=0)restockShop(false);
 if(st.billT<=0){st.m=Math.max(0,st.m-st.bill);log('🧾 Счёт за свет: -$'+st.bill.toFixed(2));st.bill=0;st.billT=120;}
 st.evT--;if(st.evT<=0){st.evT=180;trigEv();}
 renderTop(inc);
},1000);
setInterval(()=>{save();if(!st.ev.includes('Обвал'))st.coins.forEach(c=>c.r=+(0.75+Math.random()*0.65).toFixed(2));let b=0;st.coins.forEach((c,i)=>{if(c.r>st.coins[b].r)b=i;});st.ci=b;renderTicker();},10000);

function renderTicker(){
 let b=$('crypto-ticker');b.innerHTML='';st.coins.forEach((c,i)=>{let s=mk('span','',(i===st.ci?'⚡':'')+c.n+': x'+c.r);s.style.color=c.r>=1.1?'#3fb950':c.r<0.9?'#f85149':'#c9d1d9';b.appendChild(s);});
 if($('rig-limits'))$('rig-limits').textContent='🖥️ Слоты: '+uS()+'/'+maxS()+' | 🔌 БП('+st.psus.length+'/4): '+uW()+'/'+maxW()+'W | 🧠 '+gCpu().n.split(' ')[0];
}
function renderTop(inc=0){
 $('ui-money').textContent='$'+st.m.toFixed(2);$('ui-net').textContent='+$'+inc.toFixed(2);$('ui-power').textContent='Счёт: $'+st.bill.toFixed(2)+' ('+st.billT+'с)';$('rig-count').textContent=uS();
 if($('event-bar'))$('event-bar').textContent=st.ev+' ('+st.evT+'с) | Завоз: '+st.stockT+'с';
 let c=st.cards.find(x=>x.uid===st.sel),box=$('gpu-box'),cont=$('active-gpu-content'),pb=$('pro-btn');cont.innerHTML='';
 if(!c){box.classList.remove('hot');cont.appendChild(mk('p','','Купи карту в «Картах» или на «Б/У»'));pb.disabled=1;return;}
 box.classList.toggle('hot',c.tmp>81||c.dead);
 let hd=mk('div','gpu-header');hd.append(mk('strong','',(c.cnt>1?c.cnt+'x ':'')+c.n),mk('span','badge arch-'+c.a,c.a+' '+c.v+'GB'));
 let inf=mk('div');inf.style.cssText='display:flex;justify-content:space-between;font-size:0.85em;';
 let tc=c.tmp>81?'#f85149':c.tmp>68?'#d29922':'#3fb950',ts=mk('span','','Темп: '+c.tmp.toFixed(1)+'°C'+(c.tmp>81?' ⚠️':''));ts.style.color=tc;
 inf.append(mk('span','','HP: '+Math.floor(c.hp)+'%'),ts);
 let bg=mk('div','temp-bar-bg'),fl=mk('div','temp-bar-fill');fl.style.width=Math.min(100,Math.max(0,((c.tmp-20)/85)*100))+'%';fl.style.background=tc;bg.appendChild(fl);
 let tg=mk('div','debuffs'),cpu=gCpu();
 if(c.t>cpu.mt)tg.appendChild(mk('span','debuff-tag','⚠️ Ботлнек CPU'));
 if(c.v<=8&&st.mode!=='mining')tg.appendChild(mk('span','debuff-tag','⚠️ Упор в '+c.v+'GB'));
 if(c.cnt>1)tg.appendChild(mk('span','debuff-tag','🔗 Кластер x'+c.cnt));
 if(c.ref)tg.appendChild(mk('span','debuff-tag','🔧 Рефаб'));if(c.u)tg.appendChild(mk('span','debuff-tag','Б/У'));if(c.dead)tg.appendChild(mk('span','debuff-tag','💀 ТРУП'));
 if(c.paste)tg.appendChild(mk('span','debuff-tag','🔥 Паста'));if(c.pads)tg.appendChild(mk('span','debuff-tag','💧 Прокладки'));if(c.whine)tg.appendChild(mk('span','debuff-tag','🔊 Дроссели'));
 if(c.cool===1)tg.appendChild(mk('span','debuff-tag','💨 Вертушки'));if(c.cool===2)tg.appendChild(mk('span','debuff-tag','🧊 Бэкплейт'));if(c.cool===3)tg.appendChild(mk('span','debuff-tag','💧 СЖО'));if(c.cool===4)tg.appendChild(mk('span','debuff-tag','❄️ Чиллер'));
 if(st.immersion)tg.appendChild(mk('span','debuff-tag','🛢️ Иммерсионка'));
 cont.append(hd,inf,bg,tg);
 let rew=calcProTotal();
 if(st.mode==='pro'&&rew>0){pb.disabled=0;pb.textContent='🎬 Заказ всем ригом (+$'+rew.toFixed(2)+')';}
 else{pb.disabled=1;pb.textContent=rew<=0?'💀 Нет рабочих карт':'Включи «Проф. задачи»';}
}
function row(t,a,d,btns){let r=mk('div','card-item'),i=mk('div','card-info'),h=mk('h4','',t+' ');if(a)h.appendChild(mk('span','badge arch-'+a,a));i.append(h,mk('p','',d));let col=mk('div');col.style.cssText='display:flex;flex-direction:column;gap:4px;';btns.forEach(b=>col.appendChild(b));r.append(i,col);return{r,i};}
function btn(t,c,dis,fn){let b=mk('button','btn '+c,t);b.disabled=dis;b.onclick=fn;return b;}
function renderAll(){
 renderTicker();renderTop();
 let rig=$('tab-rig');rig.innerHTML='';if(!st.cards.length)rig.appendChild(mk('p','','Риг пуст'));
 st.cards.forEach(c=>{let same=st.cards.some(x=>x.uid!==c.uid&&x.id===c.id&&!x.dead),bs=[btn('Продать $'+sellP(c),'btn-red',0,()=>sell(c.uid))];if(same&&!c.dead)bs.push(btn('🔗 В кластер','btn-purple',0,()=>merge(c.uid)));let x=row((c.uid===st.sel?'👉 ':'')+(c.cnt>1?c.cnt+'x ':'')+c.n,c.a,'HP: '+Math.floor(c.hp)+'% | '+c.tmp.toFixed(0)+'°C'+(c.dead?' | 💀':''),bs);if(c.uid===st.sel)x.r.style.borderColor='#58a6ff';x.i.onclick=()=>{st.sel=c.uid;renderAll();};rig.appendChild(x.r);});
 let sh=$('tab-shop');sh.innerHTML='';
 sh.appendChild(row('🚚 Склад магазина','RDNA2','Новый завоз через '+st.stockT+'с',[btn('Запросить ($5)','btn-blue',st.m<5,()=>restockShop(1))]).r);
 DB.filter(g=>!g.hid).forEach(g=>{let p=pr(g.p),q=st.stock[g.id]||0;sh.appendChild(row(g.n+(g.ref?' [Рефаб]':'')+' ['+q+' шт.]',g.a,'$'+g.i+'/с | '+g.v+'GB | '+Math.round(g.w*1.25)+'W',[btn(q>0?'$'+p:'Нет в наличии','',q<=0||st.m<p||!fit(g.w),()=>buyNew(g.id))]).r);});
 let us=$('used-list');us.innerHTML='';st.used.forEach((u,i)=>us.appendChild(row('♻️ '+u.n,u.a,u.hint+' | '+Math.round(u.w*1.25)+'W',[btn('$'+u.p,'btn-blue',st.m<u.p||!fit(u.w),()=>buyUsed(i))]).r));
 let pc=$('tab-pc');if(pc){pc.innerHTML='';pc.appendChild(mk('h4','','🧠 Процессоры (CPU)'));CPU.forEach(x=>{let p=pr(x.p),ic=st.cpu===x.id;pc.appendChild(row(x.n,null,x.d,[btn(ic?'Стоит':'$'+p,'btn-purple',ic||st.m<p,()=>buyCpu(x.id))]).r);});
  pc.appendChild(mk('h4','','🔌 Блоки питания ('+st.psus.length+'/4 шт., КПД '+Math.round(avgEff()*100)+'%)'));
  let sync=st.psus.length>=1?8:0;
  PSU.filter(x=>x.id!=='kcas').forEach(x=>{let p=pr(x.p)+sync,bs=[btn(st.psus.length>=4?'Макс 4 БП':'+$'+p,'btn-blue',st.psus.length>=4||st.m<p,()=>addPsu(x.id))];if(st.psus.includes('kcas'))bs.push(btn('Заменить KCAS $'+pr(x.p),'btn-purple',st.m<pr(x.p),()=>replaceKcas(x.id)));pc.appendChild(row(x.n,null,x.d+(sync?' (+$8 синхронизатор)':''),bs).r);});
 }
 let sv=$('tab-service');sv.innerHTML='';let s=st.cards.find(x=>x.uid===st.sel),pC=pCost(s),cnt=s?s.cnt:1;
  sv.append(row('🌀 Вентилятор',null,'Обдув комнаты (-$0.05/с)',[btn(st.fan?'Стоит':'$6','btn-blue',st.fan||st.m<6,()=>srv('fan'))]).r,
 row('🗄️ Продувной корпус с дельтами',null,'Кейс на весь риг (-$0.15/с)',[btn(st.casePro?'Стоит':'$65','btn-blue',st.casePro||st.m<65,()=>srv('case'))]).r,
 row('🌪️ Промышленная вытяжка',null,'Отвод горячего воздуха (-$0.35/с)',[btn(st.ex?'Стоит':'$85','btn-blue',st.ex||st.m<85,()=>srv('ex'))]).r,
 row('❄️ Сплит-система 22°C',null,'Охлаждает всё помещение (-$0.30/с)',[btn(st.split?'Стоит':'$180','btn-blue',st.split||st.m<180,()=>srv('split'))]).r,
 row('🛢️ Иммерсионная ванна',null,'Погружение рига в жидкость (-$0.45/с)',[btn(st.immersion?'Стоит':'$600','btn-purple',st.immersion||st.m<600,()=>srv('imm'))]).r,
 row('💨 Вертушки (x'+cnt+')',null,'Апгрейд кулеров кластера',[btn(s&&s.cool>=1?'Стоят':'$'+(23*cnt),'btn-blue',!s||s.cool>=1||st.m<23*cnt,()=>srv('cool'))]).r,
 row('🧊 Бэкплейт + Gelid (x'+cnt+')',null,'Снижает нагрев и лечит подтёки',[btn(s&&s.cool>=2?'Стоит':'$'+(42*cnt),'btn-blue',!s||s.cool>=2||st.m<42*cnt,()=>srv('pads'))]).r,
 row('🧴 Термоинтерфейс (x'+cnt+')',null,'Лечит зажаренную пасту',[btn('$'+pC,'btn-blue',!s||st.m<pC,()=>srv('paste'))]).r,
 row('💧 Кастом СЖО (x'+cnt+')',null,'Водяное охлаждение кластера',[btn(s&&s.cool>=3?'Стоит':'$'+(100*cnt),'btn-blue',!s||s.cool>=3||st.m<100*cnt,()=>srv('water'))]).r,
 row('❄️ Промышленный чиллер (x'+cnt+')',null,'Фреоновый охладитель поверх СЖО',[btn(s&&s.cool>=4?'Стоит':'$'+(280*cnt),'btn-purple',!s||s.cool!==3||st.m<280*cnt,()=>srv('chiller'))]).r);
 let qb=$('tab-quests');if(qb){qb.innerHTML='';QUESTS.forEach(q=>{let done=st.qDone.includes(q.id),ok=q.chk(st);qb.appendChild(row(q.t,null,q.d,[btn(done?'Получено':'+$'+q.rew,done?'':'btn-blue',done||!ok,()=>claimQuest(q.id))]).r);});}
 let ab=$('tab-admin');if(ab&&st.adm){ab.innerHTML='';ab.appendChild(mk('h4','','👑 Админ-панель 7.0'));
  ab.appendChild(row('💰 Баланс +$5000',null,'Выдать деньги на тесты',[btn('+$5000','btn-purple',0,()=>{st.m+=5000;save();renderAll();})]).r);
  ab.appendChild(row('⚙️ Макс. основа рига',null,'EPYC + 2x SuperFlower 1600W + Иммерсионка',[btn('Установить','btn-blue',0,()=>{st.cpu='epyc';st.psus=['sf','sf'];st.immersion=1;save();renderAll();})]).r);
  ab.appendChild(row('🚚 Заполнить склад / 🔥 Нагрев',null,'Тест поставок и перегрева 85°C',[btn('Завоз','btn-blue',0,()=>restockShop(0)),btn('85°C','btn-red',0,()=>{st.cards.forEach(c=>c.tmp=85);renderTop();})]).r);
  ab.appendChild(row('📢 Тест событий',null,'Запустить Обвал или Дефицит',[btn('Обвал','btn-red',0,()=>trigEv(60)),btn('Дефицит','btn-purple',0,()=>trigEv(85))]).r);
  ab.appendChild(row('RX 7900 XTX 24GB','RDNA3','Топ RDNA 3 с 24 ГБ VRAM',[btn('Выдать','btn-blue',0,()=>admGiveCard('7900xtx'))]).r);
  ab.appendChild(row('RTX 4090 24GB','Ada','+20% быстрее 3090, на 15% холоднее',[btn('Выдать','btn-blue',0,()=>admGiveCard('4090'))]).r);
  ab.appendChild(row('RTX 5090 FE 32GB','Blackwell','Флагман GDDR7, зверь во всём',[btn('Выдать','btn-purple',0,()=>admGiveCard('5090'))]).r);
  ab.appendChild(row('RTX PRO 6000 Blackwell','Blackwell','96GB VRAM, x3.5 в ИИ и рендере',[btn('Выдать','btn-purple',0,()=>admGiveCard('pro6000'))]).r);
 }
}
load();if(!Object.keys(st.stock).length)restockShop(false);if(!st.used.length)generateUsedMarket(false);setMode(st.mode);setTune(st.tune);renderAll();log('🚀 Версия 7.0 готова!');
