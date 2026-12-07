const DB = [
 {id:'1050ti',n:'GTX 1050 Ti',a:'Pascal',p:35,i:0.45,w:75,h:1.4,tr:null},
 {id:'1060',n:'GTX 1060 6GB',a:'Pascal',p:65,i:0.9,w:120,h:1.7,tr:null},
 {id:'1070',n:'GTX 1070',a:'Pascal',p:110,i:1.55,w:150,h:1.9,tr:'1050ti'},
 {id:'1080ti',n:'GTX 1080 Ti',a:'Pascal',p:190,i:2.7,w:250,h:2.4,tr:'1060'},
 {id:'6600',n:'RX 6600',a:'RDNA2',p:160,i:2.3,w:132,h:1.5,tr:'1050ti'},
 {id:'6650xt',n:'RX 6650 XT',a:'RDNA2',p:220,i:3.1,w:175,h:1.8,tr:'1060'},
 {id:'6700xt',n:'RX 6700 XT',a:'RDNA2',p:310,i:4.4,w:230,h:2.0,tr:'1070'},
 {id:'6800',n:'RX 6800',a:'RDNA2',p:460,i:6.5,w:250,h:2.1,tr:'3050'},
 {id:'6950xt',n:'RX 6950 XT',a:'RDNA2',p:680,i:9.8,w:335,h:2.6,tr:'6650xt'},
 {id:'3050',n:'RTX 3050 8GB',a:'Ampere',p:240,i:3.4,w:130,h:1.6,tr:'1060'},
 {id:'3060',n:'RTX 3060 12GB',a:'Ampere',p:350,i:5.0,w:170,h:1.8,tr:'1070'},
 {id:'3070ti',n:'RTX 3070 Ti',a:'Ampere',p:540,i:7.8,w:290,h:2.5,tr:'3050'},
 {id:'3080',n:'RTX 3080 10GB',a:'Ampere',p:790,i:11.5,w:320,h:2.7,tr:'6700xt'},
 {id:'3090',n:'RTX 3090 24GB',a:'Ampere',p:1250,i:18.5,w:350,h:3.0,tr:'3070ti'}
];
const BURN={Pascal:0.12,Ampere:0.10,RDNA2:0.07};
let st={m:35,mode:'mining',sel:null,fan:false,uid:1,coins:[{n:'ETC',r:1},{n:'RVN',r:1},{n:'KAS',r:1}],ci:0,cards:[],used:[]};
const $=id=>document.getElementById(id);
const mk=(t,c,x)=>{let e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;};
const save=()=>localStorage.setItem('gpu3',JSON.stringify(st));
const load=()=>{try{let s=JSON.parse(localStorage.getItem('gpu3'));if(s)Object.assign(st,s);}catch(e){}};
const resetSave=()=>{localStorage.removeItem('gpu3');location.reload();};
const log=t=>$('log-box').prepend(mk('div','','['+new Date().toTimeString().slice(0,5)+'] '+t));

function mkCard(id,u){
 let g=DB.find(x=>x.id===id),c={uid:st.uid++,id:g.id,n:g.n,a:g.a,p:g.p,i:g.i,w:g.w,h:g.h+(u?1.5:0),u:u,t:38,hp:u?Math.floor(65+Math.random()*25):100,cool:0,paste:false,pads:false,whine:false,dead:false};
 if(u){if(Math.random()<(g.a==='Ampere'?0.45:g.a==='RDNA2'?0.15:0.2))c.pads=true;if(Math.random()<0.25)c.paste=true;if(Math.random()<0.15)c.whine=true;}
 return c;
}
function generateUsedMarket(paid){
 if(paid){if(st.m<2)return;st.m-=2;}st.used=[];
 for(let i=0;i<4;i++){let g=DB[Math.floor(Math.random()*DB.length)];st.used.push({id:g.id,n:g.n,a:g.a,p:Math.max(12,Math.floor(g.p*(0.58+Math.random()*0.15))),hint:g.a==='Ampere'?'После майнинга, возможны подтёки':'Проверена в тесте'});}
 save();renderAll();
}
function stats(c){
 if(c.dead)return{i:0,w:0,dt:-3};
 let i=c.i*(c.hp/100),w=c.w,h=c.h;
 if(st.mode==='mining'){i*=1.45*st.coins[st.ci].r;w*=1.35;h*=1.35;if(c.pads)i*=0.8;}
 else if(st.mode==='ai'){i*=(c.a==='Pascal'?0.55:c.a==='RDNA2'?0.75:1.15);w*=0.85;h*=0.75;}
 else{i*=0.1;w*=0.25;h*=0.2;}
 if(c.paste)h*=1.3;if(c.pads)h+=1.2;
 return{i:i,w:(w/1000)*1.6,dt:h-(1.3+(c.cool===1?1.1:c.cool===2?2.6:0)+(st.fan?0.9:0))};
}
function buyNew(id){let g=DB.find(x=>x.id===id);if(st.m<g.p)return;st.m-=g.p;let c=mkCard(id,false);st.cards.push(c);st.sel=c.uid;log('🛒 Куплена '+c.n);save();renderAll();}
function buyUsed(i){let u=st.used[i];if(!u||st.m<u.p)return;st.m-=u.p;let c=mkCard(u.id,true);st.cards.push(c);st.sel=c.uid;st.used.splice(i,1);log('♻️ Куплена Б/У '+c.n+' (HP '+c.hp+'%)');save();renderAll();}
const sellP=c=>c.dead?Math.max(3,Math.floor(c.p*0.12)):Math.max(5,Math.floor(c.p*0.55*(c.hp/100)*(c.paste||c.pads?0.75:1)));
function sell(uid){let i=st.cards.findIndex(x=>x.uid===uid);if(i<0)return;let c=st.cards[i],p=sellP(c);st.m+=p;st.cards.splice(i,1);if(st.sel===uid)st.sel=st.cards[0]?st.cards[0].uid:null;log('💰 Продана '+c.n+' за $'+p);save();renderAll();}
function trade(uid){let i=st.cards.findIndex(x=>x.uid===uid);if(i<0)return;let c=st.cards[i],g=DB.find(x=>x.id===c.id);if(!g.tr||c.dead||c.hp<50)return;st.cards.splice(i,1);let a=mkCard(g.tr,false),b=mkCard(g.tr,false);st.cards.push(a,b);st.sel=a.uid;log('🔄 Трейд: '+c.n+' -> 2x '+a.n);save();renderAll();}
const pCost=c=>!c?33:c.a==='Pascal'?33:c.a==='RDNA2'?45:57;
function srv(t){
 let c=st.cards.find(x=>x.uid===st.sel);
 if(t==='fan'&&!st.fan&&st.m>=6){st.m-=6;st.fan=true;log('🌀 Вентилятор куплен');}
 else if(t==='cool'&&c&&c.cool<1&&st.m>=23){st.m-=23;c.cool=1;log('💨 Вертушки на '+c.n);}
 else if(t==='paste'&&c&&st.m>=pCost(c)){st.m-=pCost(c);c.paste=false;c.pads=false;c.t=Math.max(36,c.t-15);log('🧴 Термоинтерфейс заменён');}
 else if(t==='water'&&c&&c.cool<2&&st.m>=100){st.m-=100;c.cool=2;c.t=35;log('💧 СЖО установлена');}
 save();renderAll();
}
function doProTask(){let c=st.cards.find(x=>x.uid===st.sel);if(!c||c.dead||st.mode!=='pro')return;st.m+=c.i*1.4*(c.hp/100)*(c.whine?0.75:1);c.t=Math.min(105,c.t+2.2);stress(c);renderTop();}
function setMode(m){st.mode=m;document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('active'));$('mode-'+m).classList.add('active');save();renderAll();}
function switchTab(t,b){document.querySelectorAll('.tab-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));$('tab-'+t).classList.add('active');renderAll();}
function stress(c){
 if(c.dead)return;
 if(c.t>81){c.hp=Math.max(10,c.hp-(c.t-80)*0.12);if(!c.paste&&Math.random()<0.04){c.paste=true;log('🔥 Зажарена паста на '+c.n);}if(c.paste&&Math.random()<(BURN[c.a]/15)){c.dead=true;log('💀 '+c.n+' СГОРЕЛА!');}}
 if(c.t>=102){c.dead=true;log('💥 Отвал чипа на '+c.n);}
}
setInterval(()=>{let inc=0,pwr=st.fan?0.15:0;st.cards.forEach(c=>{let s=stats(c);inc+=s.i;pwr+=s.w;c.t=Math.max(34,Math.min(105,c.t+s.dt));stress(c);});st.m=Math.max(0,st.m+inc-pwr);renderTop(inc,pwr);},1000);
setInterval(()=>{save();st.coins.forEach(c=>c.r=Number((0.75+Math.random()*0.65).toFixed(2)));let b=0;st.coins.forEach((c,i)=>{if(c.r>st.coins[b].r)b=i;});st.ci=b;renderTicker();},10000);

function renderTicker(){let b=$('crypto-ticker');b.innerHTML='';st.coins.forEach((c,i)=>{let s=mk('span','',(i===st.ci?'⚡':'')+c.n+': x'+c.r);s.style.color=c.r>=1.1?'#3fb950':c.r<0.9?'#f85149':'#c9d1d9';b.appendChild(s);});}
function renderTop(inc=0,pwr=0){
 $('ui-money').textContent='$'+st.m.toFixed(2);$('ui-net').textContent='+$'+inc.toFixed(2);$('ui-power').textContent='-$'+pwr.toFixed(2);$('rig-count').textContent=st.cards.length;
 let c=st.cards.find(x=>x.uid===st.sel),box=$('gpu-box'),cont=$('active-gpu-content'),pb=$('pro-btn');cont.innerHTML='';
 if(!c){box.classList.remove('hot');cont.appendChild(mk('p','','Купи видеокарту во вкладке «Новые» или «Б/У»'));pb.disabled=true;return;}
 box.classList.toggle('hot',c.t>81||c.dead);
 let hd=mk('div','gpu-header');hd.append(mk('strong','',c.n),mk('span','badge arch-'+c.a,c.a));
 let inf=mk('div');inf.style.cssText='display:flex;justify-content:space-between;font-size:0.85em;';
 let tc=c.t>81?'#f85149':c.t>68?'#d29922':'#3fb950',ts=mk('span','','Темп: '+c.t.toFixed(1)+'°C'+(c.t>81?' ⚠️':''));ts.style.color=tc;
 inf.append(mk('span','','HP: '+Math.floor(c.hp)+'%'),ts);
 let bg=mk('div','temp-bar-bg'),fl=mk('div','temp-bar-fill');fl.style.width=Math.min(100,Math.max(0,((c.t-30)/75)*100))+'%';fl.style.background=tc;bg.appendChild(fl);
 let tg=mk('div','debuffs');
 if(c.u)tg.appendChild(mk('span','debuff-tag','Б/У'));if(c.dead)tg.appendChild(mk('span','debuff-tag','💀 ТРУП'));
 if(c.paste)tg.appendChild(mk('span','debuff-tag','🔥 Паста ('+Math.round(BURN[c.a]*100)+'%)'));if(c.pads)tg.appendChild(mk('span','debuff-tag','💧 Прокладки'));
 if(c.whine)tg.appendChild(mk('span','debuff-tag','🔊 Дроссели'));if(c.cool===1)tg.appendChild(mk('span','debuff-tag','💨 Вертушки'));if(c.cool===2)tg.appendChild(mk('span','debuff-tag','💧 СЖО'));
 cont.append(hd,inf,bg,tg);
 if(st.mode==='pro'&&!c.dead){pb.disabled=false;pb.textContent='🎬 Выполнить заказ (+$'+(c.i*1.4*(c.hp/100)*(c.whine?0.75:1)).toFixed(2)+')';}
 else{pb.disabled=true;pb.textContent=c.dead?'💀 Карта сгорела':'Переключись в «Проф. задачи»';}
}
function row(t,a,d,btns){let r=mk('div','card-item'),i=mk('div','card-info'),h=mk('h4','',t+' ');if(a)h.appendChild(mk('span','badge arch-'+a,a));i.append(h,mk('p','',d));let col=mk('div');col.style.cssText='display:flex;flex-direction:column;gap:4px;';btns.forEach(b=>col.appendChild(b));r.append(i,col);return{r,i};}
function btn(t,c,dis,fn){let b=mk('button','btn '+c,t);b.disabled=dis;b.onclick=fn;return b;}
function renderAll(){
 renderTicker();renderTop();
 let rig=$('tab-rig');rig.innerHTML='';if(!st.cards.length)rig.appendChild(mk('p','','Ферма пуста'));
 st.cards.forEach(c=>{let g=DB.find(x=>x.id===c.id),tr=g.tr?DB.find(x=>x.id===g.tr):null,bs=[btn('Продать $'+sellP(c),'btn-red',false,()=>sell(c.uid))];if(tr&&!c.dead&&c.hp>=50)bs.push(btn('Трейд: 2x '+tr.n,'btn-purple',false,()=>trade(c.uid)));let x=row((c.uid===st.sel?'👉 ':'')+c.n,c.a,'HP: '+Math.floor(c.hp)+'% | '+c.t.toFixed(0)+'°C'+(c.dead?' | 💀':''),bs);if(c.uid===st.sel)x.r.style.borderColor='#58a6ff';x.i.onclick=()=>{st.sel=c.uid;renderAll();};rig.appendChild(x.r);});
 let sh=$('tab-shop');sh.innerHTML='';DB.forEach(g=>sh.appendChild(row(g.n,g.a,'База: $'+g.i+'/с | '+g.w+'W',[btn('$'+g.p,'',st.m<g.p,()=>buyNew(g.id))]).r));
 let us=$('used-list');us.innerHTML='';st.used.forEach((u,i)=>us.appendChild(row('♻️ '+u.n,u.a,u.hint,[btn('$'+u.p,'btn-blue',st.m<u.p,()=>buyUsed(i))]).r));
 let sv=$('tab-service');sv.innerHTML='';let s=st.cards.find(x=>x.uid===st.sel),pc=pCost(s);
 sv.append(row('🌀 Вентилятор',null,'Охлаждает всё (-$0.15/с свет)',[btn(st.fan?'Стоит':'$6','btn-blue',st.fan||st.m<6,()=>srv('fan'))]).r,
 row('💨 Вертушки',null,'Обдув выбранной карты',[btn(s&&s.cool>=1?'Стоят':'$23','btn-blue',!s||s.cool>=1||st.m<23,()=>srv('cool'))]).r,
 row('🧴 Термоинтерфейс',null,'Лечит пасту и прокладки ($33–57)',[btn('$'+pc,'btn-blue',!s||st.m<pc,()=>srv('paste'))]).r,
 row('💧 Водянка СЖО',null,'Топ охлаждение выбранной карты',[btn(s&&s.cool>=2?'Стоит':'$100','btn-blue',!s||s.cool>=2||st.m<100,()=>srv('water'))]).r);
}
load();if(!st.used.length)generateUsedMarket(false);setMode(st.mode);renderAll();log('🚀 Система загружена!');
