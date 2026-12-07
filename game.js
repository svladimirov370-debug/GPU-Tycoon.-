const DB = [
 {id:'1050ti',n:'GTX 1050 Ti 4GB',a:'Pascal',v:4,p:35,i:0.15,w:75,h:1.4,ref:true,tier:1},
 {id:'1060',n:'GTX 1060 6GB',a:'Pascal',v:6,p:65,i:0.30,w:120,h:1.7,ref:true,tier:1},
 {id:'1070',n:'GTX 1070 8GB',a:'Pascal',v:8,p:110,i:0.50,w:150,h:1.9,ref:true,tier:2},
 {id:'1080ti',n:'GTX 1080 Ti 11GB',a:'Pascal',v:11,p:190,i:0.85,w:250,h:2.4,ref:true,tier:2},
 {id:'6600',n:'RX 6600 8GB',a:'RDNA2',v:8,p:160,i:0.70,w:132,h:1.5,ref:false,tier:2},
 {id:'6650xt',n:'RX 6650 XT 8GB',a:'RDNA2',v:8,p:220,i:0.95,w:175,h:1.8,ref:false,tier:2},
 {id:'6700xt',n:'RX 6700 XT 12GB',a:'RDNA2',v:12,p:310,i:1.30,w:230,h:2.0,ref:false,tier:3},
 {id:'6800',n:'RX 6800 16GB',a:'RDNA2',v:16,p:460,i:1.90,w:250,h:2.1,ref:false,tier:3},
 {id:'6950xt',n:'RX 6950 XT 16GB',a:'RDNA2',v:16,p:680,i:2.80,w:335,h:2.6,ref:false,tier:4},
 {id:'3050',n:'RTX 3050 8GB',a:'Ampere',v:8,p:240,i:1.05,w:130,h:1.6,ref:false,tier:2},
 {id:'3060',n:'RTX 3060 12GB',a:'Ampere',v:12,p:350,i:1.50,w:170,h:1.8,ref:false,tier:3},
 {id:'3070ti',n:'RTX 3070 Ti 8GB',a:'Ampere',v:8,p:540,i:2.30,w:290,h:2.5,ref:false,tier:3},
 {id:'3080',n:'RTX 3080 10GB',a:'Ampere',v:10,p:790,i:3.30,w:320,h:2.7,ref:false,tier:4},
 {id:'3090',n:'RTX 3090 24GB',a:'Ampere',v:24,p:1250,i:5.20,w:350,h:3.0,ref:false,tier:4}
];

const CPU_DB = [
 {id:'celeron',n:'Celeron G4900 (2 ядра)',p:0,i:0.03,w:54,maxTier:1,proBonus:1.0,desc:'Душит карты от 1070/6600 и выше (-30%)'},
 {id:'r5',n:'Ryzen 5 3600 (6 ядер)',p:55,i:0.14,w:65,maxTier:2,proBonus:1.15,desc:'Снимает ботлнек до 3050/6650XT, +15% рендер'},
 {id:'i5',n:'Core i5-12400F (6P ядер)',p:120,i:0.28,w:65,maxTier:3,proBonus:1.30,desc:'Раскрывает 3060/6800, +30% рендер'},
 {id:'r9',n:'Ryzen 9 5950X (16 ядер)',p:270,i:0.70,w:105,maxTier:4,proBonus:1.50,desc:'Топ для XMR-майнинга и любых GPU, +50% рендер'},
 {id:'epyc',n:'AMD EPYC 7763 (64 ядра)',p:690,i:1.85,w:280,maxTier:4,proBonus:1.85,desc:'Серверный зверь: XMR-монстр и +85% к рендеру'}
];

const PSU_DB = [
 {id:'kcas',n:'Aerocool KCAS 400W',p:0,w:400,s:1,eff:0.75,risk:true,desc:'КПД 75% (+25% жор света), риск бабахнуть!'},
 {id:'chief',n:'Chieftec Proton 600W Bronze',p:45,w:600,s:2,eff:0.85,risk:false,desc:'КПД 85%, 2 слота GPU, честная бронза'},
 {id:'deep',n:'Deepcool PQ750M Gold',p:95,w:750,s:4,eff:0.90,risk:false,desc:'КПД 90%, 4 слота GPU, золотой стандарт'},
 {id:'sea',n:'Seasonic Prime 1000W Plat',p:195,w:1000,s:6,eff:0.94,risk:false,desc:'КПД 94%, 6 слотов GPU, экономит розетку'},
 {id:'sf',n:'Super Flower 1600W Titan',p:390,w:1600,s:8,eff:0.96,risk:false,desc:'КПД 96%, 8 слотов GPU, под мега-кластеры'}
];

const BURN = {Pascal:0.12,Ampere:0.10,RDNA2:0.07};
let st = {
 m:35, mode:'mining', sel:null, fan:false, exhaust:false, cpu:'celeron', psu:'kcas', uid:1,
 priceMult:1.0, deficit:false, evName:'Стабильный рынок', evTimer:180,
 coins:[{n:'ETC',r:1},{n:'RVN',r:1},{n:'KAS',r:1}], ci:0, cards:[], used:[]
};

const $=id=>document.getElementById(id);
const mk=(t,c,x)=>{let e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;};
const save=()=>localStorage.setItem('gpu_v5',JSON.stringify(st));
const load=()=>{try{let s=JSON.parse(localStorage.getItem('gpu_v5'));if(s)Object.assign(st,s);}catch(e){}};
const resetSave=()=>{localStorage.removeItem('gpu_v5');location.reload();};
const log=t=>$('log-box').prepend(mk('div','','['+new Date().toTimeString().slice(0,5)+'] '+t));

const curCpu=()=>CPU_DB.find(x=>x.id===st.cpu)||CPU_DB[0];
const curPsu=()=>PSU_DB.find(x=>x.id===st.psu)||PSU_DB[0];
const maxS=()=>curPsu().s;
const maxW=()=>curPsu().w;
const usedS=()=>st.cards.reduce((a,c)=>a+c.cnt,0);
const usedW=()=>curCpu().w + st.cards.reduce((a,c)=>a+(c.dead?0:Math.round(c.w*c.cnt*1.25)),0);
const canFit=(w,cnt=1)=>(usedS()+cnt<=maxS())&&(usedW()+Math.round(w*cnt*1.25)<=maxW());
const curPrice=base=>Math.max(5,Math.round(base*st.priceMult*(st.deficit?1.35:1)));

function vramMult(v,mode){
 if(mode==='mining')return 1.0;
 if(v<=8)return mode==='ai'?0.65:0.75;
 if(v<=12)return mode==='ai'?0.90:0.95;
 return 1.0;
}

function mkCard(id,u){
 let g=DB.find(x=>x.id===id), isRef=!u&&g.ref;
 let c={uid:st.uid++,id:g.id,n:g.n,a:g.a,v:g.v,p:g.p,i:g.i,w:g.w,tier:g.tier,cnt:1,h:g.h+(u?0.45:(isRef?0.15:0)),u:u,ref:isRef,t:38,hp:u?Math.floor(65+Math.random()*25):(isRef?Math.floor(86+Math.random()*10):100),cool:0,paste:false,pads:false,whine:false,dead:false};
 if(u){if(Math.random()<(g.a==='Ampere'?0.45:g.a==='RDNA2'?0.15:0.20))c.pads=true;if(Math.random()<0.25)c.paste=true;if(Math.random()<0.15)c.whine=true;}
 else if(isRef&&Math.random()<0.08)c.whine=true;
 return c;
}
function generateUsedMarket(paid){
 if(paid){if(st.m<2)return;st.m-=2;}st.used=[];
 for(let i=0;i<4;i++){
  let g=DB[Math.floor(Math.random()*DB.length)],base=Math.max(12,Math.floor(g.p*(0.58+Math.random()*0.15)));
  st.used.push({id:g.id,n:g.n,a:g.a,v:g.v,w:g.w,p:curPrice(base),hint:g.a==='Ampere'?'После майнинга, возможны подтёки':'Проверена в тесте'});
 }
 save();renderAll();
}
function stats(c){
 if(c.dead)return{i:0,w:0,tTarget:34};
 let cpu=curCpu(), psu=curPsu();
 let bn = c.tier > cpu.maxTier ? 0.70 : 1.0;
 let cb = c.cnt>1 ? (1+(c.cnt-1)*0.15) : 1;
 let i = c.i * c.cnt * cb * bn * (c.hp/100) * vramMult(c.v, st.mode);
 let w = c.w * c.cnt, h = c.h * (1+(c.cnt-1)*0.18);
 if(st.mode==='mining'){i*=1.45*st.coins[st.ci].r;w*=1.35;h*=1.45;if(c.pads)i*=0.8;}
 else if(st.mode==='ai'){i*=(c.a==='Pascal'?0.55:c.a==='RDNA2'?0.75:1.15);w*=0.85;h*=0.95;}
 else{i*=0.08;w*=0.25;h*=0.15;}
 if(c.paste)h*=1.35;if(c.pads)h*=1.20;
 let cool = 1 + (c.cool===1?0.35:(c.cool===2?0.55:(c.cool===3?0.85:0))) + (st.fan?0.20:0) + (st.exhaust?0.30:0);
 let realWatts = w / psu.eff;
 return{i:i,w:(realWatts/1000)*0.65,tTarget:34+(h/cool)*19};
}
function buyNew(id){let g=DB.find(x=>x.id===id),pr=curPrice(g.p);if(st.m<pr)return;if(!canFit(g.w,1)){log('⚠️ Не хватает слотов или ватт БП!');return;}st.m-=pr;let c=mkCard(id,false);st.cards.push(c);st.sel=c.uid;log('🛒 Куплена '+(c.ref?'[Рефаб] ':'')+c.n);save();renderAll();}
function buyUsed(i){let u=st.used[i];if(!u||st.m<u.p)return;if(!canFit(u.w,1)){log('⚠️ Не хватает слотов или ватт БП!');return;}st.m-=u.p;let c=mkCard(u.id,true);st.cards.push(c);st.sel=c.uid;st.used.splice(i,1);log('♻️ Куплена Б/У '+c.n+' (HP '+c.hp+'%)');save();renderAll();}
function buyCpu(id){let x=CPU_DB.find(z=>z.id===id),pr=curPrice(x.p);if(st.m<pr||st.cpu===id)return;if(usedW()-curCpu().w+x.w>maxW()){log('⚠️ БП не потянет этот процессор!');return;}st.m-=pr;st.cpu=id;log('🧠 Установлен CPU: '+x.n);save();renderAll();}
function buyPsu(id){let x=PSU_DB.find(z=>z.id===id),pr=curPrice(x.p);if(st.m<pr||st.psu===id)return;if(usedS()>x.s||usedW()>x.w){log('⚠️ Этот БП слабее текущей сборки!');return;}st.m-=pr;st.psu=id;log('🔌 Установлен БП: '+x.n);save();renderAll();}

function mergeCluster(uid){
 let idx=st.cards.findIndex(x=>x.uid===uid);if(idx<0)return;
 let m=st.cards[idx];if(m.dead)return;
 let dIdx=st.cards.findIndex((x,i)=>i!==idx&&x.id===m.id&&!x.dead);if(dIdx<0)return;
 let d=st.cards[dIdx];
 m.hp=Math.round((m.hp*m.cnt+d.hp*d.cnt)/(m.cnt+d.cnt));m.t=Math.max(m.t,d.t);m.cnt+=d.cnt;
 if(d.paste)m.paste=true;if(d.pads)m.pads=true;
 st.cards.splice(dIdx,1);log('🔗 Кластер: '+m.cnt+'x '+m.n);save();renderAll();
}
const sellP=c=>c.dead?Math.max(3,Math.floor(c.p*c.cnt*0.12)):Math.max(5,Math.floor(c.p*c.cnt*0.55*(c.hp/100)*(c.paste||c.pads?0.75:1)));
function sell(uid){let i=st.cards.findIndex(x=>x.uid===uid);if(i<0)return;let c=st.cards[i],p=sellP(c);st.m+=p;st.cards.splice(i,1);if(st.sel===uid)st.sel=st.cards[0]?st.cards[0].uid:null;log('💰 Продано '+c.cnt+'x '+c.n+' за $'+p);save();renderAll();}
const pCost=c=>!c?33:(c.a==='Pascal'?33:c.a==='RDNA2'?45:57)*(c?c.cnt:1);
function srv(t){
 let c=st.cards.find(x=>x.uid===st.sel);
 if(t==='fan'&&!st.fan&&st.m>=6){st.m-=6;st.fan=true;log('🌀 Вентилятор куплен');}
 else if(t==='exhaust'&&!st.exhaust&&st.m>=85){st.m-=85;st.exhaust=true;log('🌪️ Вытяжка установлена');}
 else if(t==='cool'&&c&&c.cool<1&&st.m>=23*c.cnt){st.m-=23*c.cnt;c.cool=1;log('💨 Новые вертушки');}
 else if(t==='pads'&&c&&c.cool<2&&st.m>=42*c.cnt){st.m-=42*c.cnt;c.cool=2;c.pads=false;log('🧊 Медь + Gelid');}
 else if(t==='paste'&&c&&st.m>=pCost(c)){st.m-=pCost(c);c.paste=false;c.pads=false;c.t=Math.max(42,c.t-12);log('🧴 Термоинтерфейс заменён');}
 else if(t==='water'&&c&&c.cool<3&&st.m>=100*c.cnt){st.m-=100*c.cnt;c.cool=3;log('💧 СЖО установлена');}
 save();renderAll();
}
function doProTask(){
 let c=st.cards.find(x=>x.uid===st.sel);if(!c||c.dead||st.mode!=='pro')return;
 let cb=c.cnt>1?(1+(c.cnt-1)*0.15):1, cpu=curCpu(), bn=c.tier>cpu.maxTier?0.70:1.0;
 st.m+=(c.i*c.cnt*cb*bn*3.6*(c.hp/100)*vramMult(c.v,'pro')*(c.whine?0.75:1)*cpu.proBonus)+(cpu.i*2.5);
 c.t=Math.min(105,c.t+1.5);stress(c);renderTop();
}
function setMode(m){st.mode=m;document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));$('mode-'+m).classList.add('active');save();renderAll();}
function switchTab(t,b){document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));$('tab-'+t).classList.add('active');renderAll();}

function triggerEvent(){
 let r=Math.random()*100;st.deficit=false;
 if(r<55){st.priceMult=Number((st.priceMult*1.15).toFixed(2));st.evName='📈 Подорожание цен на +15% (x'+st.priceMult+')';}
 else if(r<80){st.coins.forEach(c=>c.r=Number((0.30+Math.random()*0.25).toFixed(2)));st.evName='📉 Обвал крипты! Курсы упали в 2.5 раза';}
 else if(r<95){st.deficit=true;st.evName='🚨 Дефицит видеокарт! Цены +35%';}
 else{st.priceMult=Math.max(0.6,Number((st.priceMult*0.75).toFixed(2)));st.evName='🎉 Падение цен на железо (-25%)!';}
 log('📢 СОБЫТИЕ: '+st.evName);renderAll();
}
function stress(c){
 if(c.dead)return;
 if(c.t>81){c.hp=Math.max(10,c.hp-(c.t-80)*0.10);if(!c.paste&&Math.random()<0.03){c.paste=true;log('🔥 Зажарена паста на '+c.n);}if(c.paste&&Math.random()<(BURN[c.a]/18)){c.dead=true;log('💀 '+c.n+' СГОРЕЛА!');}}
 if(c.t>=102){c.dead=true;log('💥 Отвал чипа на '+c.n+' при 102°C!');}
}

setInterval(()=>{
 if(st.bill===undefined){st.bill=0;st.billT=120;}
 let cpu=curCpu(), psu=curPsu();
 let hasWork = st.cards.some(c=>!c.dead);
 let cpuInc = hasWork ? (st.mode==='mining'?cpu.i*1.3:(st.mode==='ai'?cpu.i*0.8:cpu.i*0.2)) : 0;
 let inc=cpuInc, pwr=(hasWork ? ((cpu.w/psu.eff)/1000)*0.65 : 0) + (st.fan?0.05:0) + (st.exhaust?0.35:0);
 st.cards.forEach(c=>{let s=stats(c);inc+=s.i;pwr+=s.w;c.t+=(s.tTarget-c.t)*0.14;stress(c);});
 if(psu.risk && usedW()>360 && st.cards.length>0 && Math.random()<0.005){
  let alive=st.cards.filter(x=>!x.dead);
  if(alive.length){let vic=alive[Math.floor(Math.random()*alive.length)];vic.dead=true;log('💥 KCAS 400W НЕ ВЫДЕРЖАЛ! Сгорела '+vic.n+'!');}
 }
 st.m += inc;
 st.bill += pwr;
 st.billT--;
 if(st.billT<=0){
  let paid=Math.min(st.m, st.bill);
  st.m = Math.max(0, st.m - st.bill);
  log('🧾 Пришёл счёт за свет: -$' + st.bill.toFixed(2) + (paid < st.bill ? ' (не хватило денег!)' : ''));
  st.bill = 0; st.billT = 120;
 }
 st.evTimer--;
 if(st.evTimer<=0){st.evTimer=180;triggerEvent();}
 renderTop(inc, pwr);
},1000);
setInterval(()=>{save();if(!st.evName.includes('Обвал'))st.coins.forEach(c=>c.r=Number((0.75+Math.random()*0.65).toFixed(2)));let b=0;st.coins.forEach((c,i)=>{if(c.r>st.coins[b].r)b=i;});st.ci=b;renderTicker();},10000);

function renderTicker(){
 let b=$('crypto-ticker');b.innerHTML='';
 st.coins.forEach((c,i)=>{let s=mk('span','',(i===st.ci?'⚡':'')+c.n+': x'+c.r);s.style.color=c.r>=1.1?'#3fb950':c.r<0.9?'#f85149':'#c9d1d9';b.appendChild(s);});
 if($('rig-limits'))$('rig-limits').textContent='🖥️ Слоты: '+usedS()+'/'+maxS()+' | 🔌 БП: '+usedW()+'/'+maxW()+'W | 🧠 '+curCpu().n.split(' ')[0];
}
function renderTop(inc=0,pwr=0){
 $('ui-money').textContent='$'+st.m.toFixed(2);
 $('ui-net').textContent='+$'+inc.toFixed(2);
 $('ui-power').textContent='Счёт: $'+(st.bill||0).toFixed(2)+' ('+(st.billT||120)+'с)';
 $('rig-count').textContent=usedS();
 if($('event-bar'))$('event-bar').textContent=st.evName+' ('+st.evTimer+'с)';
 let c=st.cards.find(x=>x.uid===st.sel),box=$('gpu-box'),cont=$('active-gpu-content'),pb=$('pro-btn');cont.innerHTML='';
 if(!c){box.classList.remove('hot');cont.appendChild(mk('p','','Купи видеокарту в «Картах» или на «Б/У»'));pb.disabled=true;return;}
 box.classList.toggle('hot',c.t>81||c.dead);
 let hd=mk('div','gpu-header');hd.append(mk('strong','',(c.cnt>1?c.cnt+'x ':'')+c.n),mk('span','badge arch-'+c.a,c.a+' '+c.v+'GB'));
 let inf=mk('div');inf.style.cssText='display:flex;justify-content:space-between;font-size:0.85em;';
 let tc=c.t>81?'#f85149':c.t>68?'#d29922':'#3fb950',ts=mk('span','','Темп: '+c.t.toFixed(1)+'°C'+(c.t>81?' ⚠️':''));ts.style.color=tc;
 inf.append(mk('span','','HP: '+Math.floor(c.hp)+'%'),ts);
 let bg=mk('div','temp-bar-bg'),fl=mk('div','temp-bar-fill');fl.style.width=Math.min(100,Math.max(0,((c.t-30)/75)*100))+'%';fl.style.background=tc;bg.appendChild(fl);
 let tg=mk('div','debuffs'),cpu=curCpu();
 if(c.tier>cpu.maxTier)tg.appendChild(mk('span','debuff-tag','⚠️ Ботлнек CPU (-30%)'));
 if(c.v<=8&&st.mode!=='mining')tg.appendChild(mk('span','debuff-tag','⚠️ Упор в '+c.v+'GB VRAM'));
 if(c.cnt>1)tg.appendChild(mk('span','debuff-tag','🔗 Кластер x'+c.cnt));
 if(c.ref)tg.appendChild(mk('span','debuff-tag','🔧 Рефаб'));
 if(c.u)tg.appendChild(mk('span','debuff-tag','Б/У'));
 if(c.dead)tg.appendChild(mk('span','debuff-tag','💀 ТРУП'));
 if(c.paste)tg.appendChild(mk('span','debuff-tag','🔥 Паста'));
 if(c.pads)tg.appendChild(mk('span','debuff-tag','💧 Прокладки'));
 if(c.whine)tg.appendChild(mk('span','debuff-tag','🔊 Дроссели'));
 if(c.cool===1)tg.appendChild(mk('span','debuff-tag','💨 Вертушки'));
 if(c.cool===2)tg.appendChild(mk('span','debuff-tag','🧊 Бэкплейт'));
 if(c.cool===3)tg.appendChild(mk('span','debuff-tag','💧 СЖО'));
 cont.append(hd,inf,bg,tg);
 if(st.mode==='pro'&&!c.dead){
  let cb=c.cnt>1?(1+(c.cnt-1)*0.15):1,bn=c.tier>cpu.maxTier?0.70:1.0;
  let rew=(c.i*c.cnt*cb*bn*3.6*(c.hp/100)*vramMult(c.v,'pro')*(c.whine?0.75:1)*cpu.proBonus)+(cpu.i*2.5);
  pb.disabled=false;pb.textContent='🎬 Выполнить заказ (+$'+rew.toFixed(2)+')';
 }else{pb.disabled=true;pb.textContent=c.dead?'💀 Кластер сгорел':'Переключись в «Проф. задачи»';}
}
function row(t,a,d,btns){let r=mk('div','card-item'),i=mk('div','card-info'),h=mk('h4','',t+' ');if(a)h.appendChild(mk('span','badge arch-'+a,a));i.append(h,mk('p','',d));let col=mk('div');col.style.cssText='display:flex;flex-direction:column;gap:4px;';btns.forEach(b=>col.appendChild(b));r.append(i,col);return{r,i};}
function btn(t,c,dis,fn){let b=mk('button','btn '+c,t);b.disabled=dis;b.onclick=fn;return b;}
function renderAll(){
 renderTicker();renderTop();
 let rig=$('tab-rig');rig.innerHTML='';if(!st.cards.length)rig.appendChild(mk('p','','Риг пуст'));
 st.cards.forEach(c=>{
  let same=st.cards.some(x=>x.uid!==c.uid&&x.id===c.id&&!x.dead);
  let bs=[btn('Продать $'+sellP(c),'btn-red',false,()=>sell(c.uid))];
  if(same&&!c.dead)bs.push(btn('🔗 В кластер','btn-purple',false,()=>mergeCluster(c.uid)));
  let x=row((c.uid===st.sel?'👉 ':'')+(c.cnt>1?c.cnt+'x ':'')+c.n,c.a,'HP: '+Math.floor(c.hp)+'% | '+c.t.toFixed(0)+'°C'+(c.dead?' | 💀':''),bs);
  if(c.uid===st.sel)x.r.style.borderColor='#58a6ff';x.i.onclick=()=>{st.sel=c.uid;renderAll();};rig.appendChild(x.r);
 });
 let sh=$('tab-shop');sh.innerHTML='';
 DB.forEach(g=>{let pr=curPrice(g.p);sh.appendChild(row(g.n+(g.ref?' [Рефаб]':''),g.a,'$'+g.i+'/с | '+g.v+'GB | Пик '+Math.round(g.w*1.25)+'W',[btn('$'+pr,'',st.m<pr||!canFit(g.w,1),()=>buyNew(g.id))]).r);});
 let us=$('used-list');us.innerHTML='';
 st.used.forEach((u,i)=>us.appendChild(row('♻️ '+u.n,u.a,u.hint+' | Пик '+Math.round(u.w*1.25)+'W',[btn('$'+u.p,'btn-blue',st.m<u.p||!canFit(u.w,1),()=>buyUsed(i))]).r));
 let pcBox=$('tab-pc');pcBox.innerHTML='';
 pcBox.appendChild(mk('h4','','🧠 Процессоры (CPU)'));
 CPU_DB.forEach(x=>{let pr=curPrice(x.p),isCur=st.cpu===x.id;pcBox.appendChild(row(x.n,null,x.desc,[btn(isCur?'Стоит':'$'+pr,'btn-purple',isCur||st.m<pr,()=>buyCpu(x.id))]).r);});
 pcBox.appendChild(mk('h4','','🔌 Блоки питания (БП)'));
 PSU_DB.forEach(x=>{let pr=curPrice(x.p),isCur=st.psu===x.id;pcBox.appendChild(row(x.n,null,x.desc,[btn(isCur?'Стоит':'$'+pr,'btn-blue',isCur||st.m<pr,()=>buyPsu(x.id))]).r);});
 let sv=$('tab-service');sv.innerHTML='';let s=st.cards.find(x=>x.uid===st.sel),pc=pCost(s),cnt=s?s.cnt:1;
 sv.appendChild(row('🌀 Напольный вентилятор',null,'Обдув комнаты (-$0.05/с свет)',[btn(st.fan?'Стоит':'$6','btn-blue',st.fan||st.m<6,()=>srv('fan'))]).r);
 sv.appendChild(row('🌪️ Промышленная вытяжка',null,'Мощный отвод тепла (-$0.35/с свет)',[btn(st.exhaust?'Стоит':'$85','btn-blue',st.exhaust||st.m<85,()=>srv('exhaust'))]).r);
 sv.appendChild(row('💨 Новые вертушки (x'+cnt+')',null,'Базовый апгрейд кулеров',[btn(s&&s.cool>=1?'Стоят':'$'+(23*cnt),'btn-blue',!s||s.cool>=1||st.m<23*cnt,()=>srv('cool'))]).r);
 sv.appendChild(row('🧊 Медный бэкплейт + Gelid (x'+cnt+')',null,'Снижает нагрев и лечит подтёки',[btn(s&&s.cool>=2?'Стоит':'$'+(42*cnt),'btn-blue',!s||s.cool>=2||st.m<42*cnt,()=>srv('pads'))]).r);
 sv.appendChild(row('🧴 Заменить термоинтерфейс (x'+cnt+')',null,'Убирает зажаренную пасту',[btn('$'+pc,'btn-blue',!s||st.m<pc,()=>srv('paste'))]).r);
 sv.appendChild(row('💧 Кастомная СЖО (x'+cnt+')',null,'Топ охлаждение кластера',[btn(s&&s.cool>=3?'Стоит':'$'+(100*cnt),'btn-blue',!s||s.cool>=3||st.m<100*cnt,()=>srv('water'))]).r);
}
load();if(!st.used.length)generateUsedMarket(false);setMode(st.mode);renderAll();log('🚀 Версия 5.2: Счёт за свет раз в 2 минуты!');
