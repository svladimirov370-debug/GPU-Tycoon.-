const GPU_DB = [
    { id: '1050ti', name: 'GTX 1050 Ti', arch: 'Pascal', price: 35, baseIncome: 0.45, power: 75, baseHeat: 1.4, tradeInTo: null },
    { id: '1060', name: 'GTX 1060 6GB', arch: 'Pascal', price: 65, baseIncome: 0.90, power: 120, baseHeat: 1.7, tradeInTo: null },
    { id: '1070', name: 'GTX 1070', arch: 'Pascal', price: 110, baseIncome: 1.55, power: 150, baseHeat: 1.9, tradeInTo: '1050ti' },
    { id: '1080ti', name: 'GTX 1080 Ti', arch: 'Pascal', price: 190, baseIncome: 2.70, power: 250, baseHeat: 2.4, tradeInTo: '1060' },
    { id: '6600', name: 'RX 6600', arch: 'RDNA2', price: 160, baseIncome: 2.30, power: 132, baseHeat: 1.5, tradeInTo: '1050ti' },
    { id: '6650xt', name: 'RX 6650 XT', arch: 'RDNA2', price: 220, baseIncome: 3.10, power: 175, baseHeat: 1.8, tradeInTo: '1060' },
    { id: '6700xt', name: 'RX 6700 XT', arch: 'RDNA2', price: 310, baseIncome: 4.40, power: 230, baseHeat: 2.0, tradeInTo: '1070' },
    { id: '6800', name: 'RX 6800', arch: 'RDNA2', price: 460, baseIncome: 6.50, power: 250, baseHeat: 2.1, tradeInTo: '3050' },
    { id: '6950xt', name: 'RX 6950 XT', arch: 'RDNA2', price: 680, baseIncome: 9.80, power: 335, baseHeat: 2.6, tradeInTo: '6650xt' },
    { id: '3050', name: 'RTX 3050 8GB', arch: 'Ampere', price: 240, baseIncome: 3.40, power: 130, baseHeat: 1.6, tradeInTo: '1060' },
    { id: '3060', name: 'RTX 3060 12GB', arch: 'Ampere', price: 350, baseIncome: 5.00, power: 170, baseHeat: 1.8, tradeInTo: '1070' },
    { id: '3070ti', name: 'RTX 3070 Ti', arch: 'Ampere', price: 540, baseIncome: 7.80, power: 290, baseHeat: 2.5, tradeInTo: '3050' },
    { id: '3080', name: 'RTX 3080 10GB', arch: 'Ampere', price: 790, baseIncome: 11.50, power: 320, baseHeat: 2.7, tradeInTo: '6700xt' },
    { id: '3090', name: 'RTX 3090 24GB', arch: 'Ampere', price: 1250, baseIncome: 18.50, power: 350, baseHeat: 3.0, tradeInTo: '3070ti' }
];

const BURN_CHANCE = { Pascal: 0.12, Ampere: 0.10, RDNA2: 0.07 };

let state = {
    money: 35.0, mode: 'mining', selectedUid: null, roomFan: false, uidCounter: 1,
    cryptos: [{ name: 'ETC', rate: 1.0 }, { name: 'RVN', rate: 1.0 }, { name: 'KAS', rate: 1.0 }],
    activeCrypto: 0, cards: [], usedMarket: []
};

function saveGame() { localStorage.setItem('gpu_tycoon_v2', JSON.stringify(state)); }
function loadGame() {
    const saved = localStorage.getItem('gpu_tycoon_v2');
    if (saved) { try { state = Object.assign(state, JSON.parse(saved)); } catch (e) {} }
}
function resetSave() { localStorage.removeItem('gpu_tycoon_v2'); location.reload(); }

function log(msg) {
    const box = document.getElementById('log-box');
    const time = new Date().toLocaleTimeString().slice(0, 5);
    box.innerHTML = '<div>[' + time + '] ' + msg + '</div>' + box.innerHTML;
}

function createCardInstance(dbId, isUsed) {
    const tpl = GPU_DB.find(g => g.id === dbId);
    const card = {
        uid: state.uidCounter++, dbId: tpl.id, name: tpl.name, arch: tpl.arch,
        basePrice: tpl.price, baseIncome: tpl.baseIncome, power: tpl.power,
        baseHeat: tpl.baseHeat + (isUsed ? 1.5 : 0), isUsed: isUsed,
        temp: 38, health: isUsed ? Math.floor(65 + Math.random() * 25) : 100, coolingLvl: 0,
        debuffs: { friedPaste: false, leakingPads: false, coilWhine: false, dead: false }
    };
    if (isUsed) {
        let leakChance = tpl.arch === 'Ampere' ? 0.45 : (tpl.arch === 'RDNA2' ? 0.15 : 0.20);
        if (Math.random() < leakChance) card.debuffs.leakingPads = true;
        if (Math.random() < 0.25) card.debuffs.friedPaste = true;
        if (Math.random() < 0.15) card.debuffs.coilWhine = true;
    }
    return card;
}

function generateUsedMarket(paid) {
    if (paid) { if (state.money < 2) return; state.money -= 2; }
    state.usedMarket = [];
    for (let i = 0; i < 4; i++) {
        const tpl = GPU_DB[Math.floor(Math.random() * GPU_DB.length)];
        const discount = 0.58 + Math.random() * 0.15;
        state.usedMarket.push({
            dbId: tpl.id, name: tpl.name, arch: tpl.arch,
            price: Math.max(12, Math.floor(tpl.price * discount)),
            hint: tpl.arch === 'Ampere' ? 'После майнинга, возможны подтёки' : 'Проверена в стресс-тесте'
        });
    }
    saveGame(); renderAll();
}

function calcCardStats(card) {
    if (card.debuffs.dead) return { income: 0, powerCost: 0, heatDelta: -3 };
    let income = card.baseIncome * (card.health / 100);
    let powerWatts = card.power;
    let heatGen = card.baseHeat;

    if (state.mode === 'mining') {
        income *= 1.45 * state.cryptos[state.activeCrypto].rate;
        powerWatts *= 1.35; heatGen *= 1.35;
        if (card.debuffs.leakingPads) income *= 0.8;
    } else if (state.mode === 'ai') {
        if (card.arch === 'Pascal') income *= 0.55;
        else if (card.arch === 'RDNA2') income *= 0.75;
        else income *= 1.15;
        powerWatts *= 0.85; heatGen *= 0.75;
    } else {
        income *= 0.1; powerWatts *= 0.25; heatGen *= 0.2;
    }

    if (card.debuffs.friedPaste) heatGen *= 1.30;
    if (card.debuffs.leakingPads) heatGen += 1.2;

    let coolingPower = 1.3 + (card.coolingLvl === 1 ? 1.1 : (card.coolingLvl === 2 ? 2.6 : 0)) + (state.roomFan ? 0.9 : 0);
    return { income: income, powerCost: (powerWatts / 1000) * 1.6, heatDelta: heatGen - coolingPower };
}

function buyNewCard(dbId) {
    const tpl = GPU_DB.find(g => g.id === dbId);
    if (state.money < tpl.price) return;
    state.money -= tpl.price;
    const card = createCardInstance(dbId, false);
    state.cards.push(card); state.selectedUid = card.uid;
    log('🛒 Куплена новая <b>' + card.name + '</b> за $' + tpl.price);
    saveGame(); renderAll();
}

function buyUsedCard(idx) {
    const item = state.usedMarket[idx];
    if (!item || state.money < item.price) return;
    state.money -= item.price;
    const card = createCardInstance(item.dbId, true);
    state.cards.push(card); state.selectedUid = card.uid;
    state.usedMarket.splice(idx, 1);
    let issues = [];
    if (card.debuffs.leakingPads) issues.push('протёкшие прокладки');
    if (card.debuffs.friedPaste) issues.push('зажаренная паста');
    if (card.debuffs.coilWhine) issues.push('писк дросселей');
    log('♻️ Куплена Б/У <b>' + card.name + '</b> (HP: ' + card.health + '%). ' + (issues.length ? 'Дефекты: ' + issues.join(', ') : 'Состояние норм!'));
    saveGame(); renderAll();
}

function getSellPrice(card) {
    if (card.debuffs.dead) return Math.max(3, Math.floor(card.basePrice * 0.12));
    let mult = 0.55 * (card.health / 100);
    if (card.debuffs.friedPaste || card.debuffs.leakingPads) mult *= 0.75;
    return Math.max(5, Math.floor(card.basePrice * mult));
}

function sellCard(uid) {
    const idx = state.cards.findIndex(c => c.uid === uid);
    if (idx === -1) return;
    const card = state.cards[idx];
    const sellPrice = getSellPrice(card);
    state.money += sellPrice; state.cards.splice(idx, 1);
    if (state.selectedUid === uid) state.selectedUid = state.cards.length ? state.cards[0].uid : null;
    log('💰 Продана <b>' + card.name + '</b> за $' + sellPrice);
    saveGame(); renderAll();
}

function tradeInCard(uid) {
    const idx = state.cards.findIndex(c => c.uid === uid);
    if (idx === -1) return;
    const card = state.cards[idx];
    const tpl = GPU_DB.find(g => g.id === card.dbId);
    if (!tpl.tradeInTo || card.debuffs.dead || card.health < 50) return;
    state.cards.splice(idx, 1);
    const c1 = createCardInstance(tpl.tradeInTo, false);
    const c2 = createCardInstance(tpl.tradeInTo, false);
    state.cards.push(c1, c2); state.selectedUid = c1.uid;
    log('🔄 Трейд-ин: <b>' + card.name + '</b> обменяна на 2x <b>' + c1.name + '</b>!');
    saveGame(); renderAll();
}

function getPasteCost(card) {
    if (!card) return 33;
    return card.arch === 'Pascal' ? 33 : (card.arch === 'RDNA2' ? 45 : 57);
}

function serviceAction(type) {
    const card = state.cards.find(c => c.uid === state.selectedUid);
    if (type === 'fan' && !state.roomFan && state.money >= 6) {
        state.money -= 6; state.roomFan = true;
        log('🌀 Установлен напольный вентилятор ($6).');
    } else if (type === 'coolers' && card && card.coolingLvl < 1 && state.money >= 23) {
        state.money -= 23; card.coolingLvl = 1;
        log('💨 На <b>' + card.name + '</b> поставлены новые вертушки ($23).');
    } else if (type === 'paste' && card) {
        const cost = getPasteCost(card);
        if (state.money < cost) return;
        state.money -= cost;
        card.debuffs.friedPaste = false; card.debuffs.leakingPads = false;
        card.temp = Math.max(36, card.temp - 15);
        log('🧴 Заменён термоинтерфейс на <b>' + card.name + '</b> (-$' + cost + ').');
    } else if (type === 'water' && card && card.coolingLvl < 2 && state.money >= 100) {
        state.money -= 100; card.coolingLvl = 2; card.temp = 35;
        log('💧 На <b>' + card.name + '</b> установлена водянка СЖО ($100)!');
    }
    saveGame(); renderAll();
}

function doProTask() {
    const card = state.cards.find(c => c.uid === state.selectedUid);
    if (!card || card.debuffs.dead || state.mode !== 'pro') return;
    let reward = card.baseIncome * 1.4 * (card.health / 100) * (card.debuffs.coilWhine ? 0.75 : 1);
    state.money += reward;
    card.temp = Math.min(105, card.temp + 2.2);
    checkCardStress(card); renderUIOnly();
}

function setMode(m) {
    state.mode = m;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('mode-' + m).classList.add('active');
    saveGame(); renderAll();
}

function switchTab(tab, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('tab-' + tab).classList.add('active');
    renderAll();
}

function selectCard(uid) { state.selectedUid = uid; renderAll(); }

function checkCardStress(card) {
    if (card.debuffs.dead) return;
    if (card.temp > 81) {
        card.health = Math.max(10, card.health - (card.temp - 80) * 0.12);
        if (!card.debuffs.friedPaste && Math.random() < 0.04) {
            card.debuffs.friedPaste = true;
            log('🔥 На <b>' + card.name + '</b> зажарился термоинтерфейс (+30% нагрев)!');
        }
        if (card.debuffs.friedPaste && Math.random() < (BURN_CHANCE[card.arch] / 15)) {
            card.debuffs.dead = true;
            log('💀 <b>' + card.name + '</b> СГОРЕЛА от перегрева!');
        }
    }
    if (card.temp >= 102) {
        card.debuffs.dead = true;
        log('💥 <b>' + card.name + '</b> поймала отвал чипа при 102°C!');
    }
}

setInterval(() => {
    let totalIncome = 0, totalPower = state.roomFan ? 0.15 : 0;
    state.cards.forEach(card => {
        const st = calcCardStats(card);
        totalIncome += st.income; totalPower += st.powerCost;
        card.temp = Math.max(34, Math.min(105, card.temp + st.heatDelta));
        checkCardStress(card);
    });
    state.money = Math.max(0, state.money + totalIncome - totalPower);
    renderUIOnly(totalIncome, totalPower);
}, 1000);

setInterval(() => {
    saveGame();
    state.cryptos.forEach(c => { c.rate = Number((0.75 + Math.random() * 0.65).toFixed(2)); });
    let bestIdx = 0;
    state.cryptos.forEach((c, i) => { if (c.rate > state.cryptos[bestIdx].rate) bestIdx = i; });
    state.activeCrypto = bestIdx;
    renderTicker();
}, 10000);

function renderTicker() {
    let html = '';
    state.cryptos.forEach((c, i) => {
        const color = c.rate >= 1.1 ? '#3fb950' : (c.rate < 0.9 ? '#f85149' : '#c9d1d9');
        const bolt = i === state.activeCrypto ? '⚡' : '';
        html += '<span>' + bolt + c.name + ': <b style="color:' + color + '">x' + c.rate + '</b></span>';
    });
    document.getElementById('crypto-ticker').innerHTML = html;
}

function renderUIOnly(inc = 0, pwr = 0) {
    document.getElementById('ui-money').innerText = '$' + state.money.toFixed(2);
    document.getElementById('ui-net').innerText = '+$' + inc.toFixed(2);
    document.getElementById('ui-power').innerText = '-$' + pwr.toFixed(2);
    document.getElementById('rig-count').innerText = state.cards.length;

    const card = state.cards.find(c => c.uid === state.selectedUid);
    const box = document.getElementById('gpu-box');
    const proBtn = document.getElementById('pro-btn');

    if (!card) {
        box.classList.remove('hot');
        document.getElementById('active-gpu-content').innerHTML = '<p style="color:#8b949e">Купи видеокарту во вкладке «Новые» или «Б/У»</p>';
        proBtn.disabled = true; return;
    }

    box.classList.toggle('hot', card.temp > 81 || card.debuffs.dead);
    const tempPct = Math.min(100, Math.max(0, ((card.temp - 30) / 75) * 100));
    const tempColor = card.temp > 81 ? '#f85149' : (card.temp > 68 ? '#d29922' : '#3fb950');

    let tags = [];
    if (card.isUsed) tags.push('Б/У');
    if (card.debuffs.dead) tags.push('💀 СГОРЕЛА');
    if (card.debuffs.friedPaste) tags.push('🔥 Зажарена паста (риск ' + (BURN_CHANCE[card.arch]*100) + '%)');
    if (card.debuffs.leakingPads) tags.push('💧 Протекли прокладки');
    if (card.debuffs.coilWhine) tags.push('🔊 Треск дросселей');
    if (card.coolingLvl === 1) tags.push('💨 Вертушки');
    if (card.coolingLvl === 2) tags.push('💧 Водянка');

    let tagsHtml = tags.map(t => '<span class="debuff-tag">' + t + '</span>').join('');
    let warn = card.temp > 81 ? ' ⚠️ ДЕГРАДАЦИЯ' : '';

    document.getElementById('active-gpu-content').innerHTML =
        '<div class="gpu-header"><strong>' + card.name + '</strong><span class="badge arch-' + card.arch + '">' + card.arch + '</span></div>' +
        '<div style="display:flex; justify-content:space-between; font-size:0.85em;">' +
        '<span>HP: <b>' + Math.floor(card.health) + '%</b></span>' +
        '<span style="color:' + tempColor + '">Температура: <b>' + card.temp.toFixed(1) + '°C</b>' + warn + '</span></div>' +
        '<div class="temp-bar-bg"><div class="temp-bar-fill" style="width:' + tempPct + '%; background:' + tempColor + '"></div></div>' +
        '<div class="debuffs">' + tagsHtml + '</div>';

    if (state.mode === 'pro' && !card.debuffs.dead) {
        let reward = card.baseIncome * 1.4 * (card.health / 100) * (card.debuffs.coilWhine ? 0.75 : 1);
        proBtn.disabled = false;
        proBtn.innerText = '🎬 Выполнить проф. заказ (+$' + reward.toFixed(2) + ')';
    } else {
        proBtn.disabled = true;
        proBtn.innerText = card.debuffs.dead ? '💀 Карта неисправна' : 'Переключись в «Проф. задачи» для заказов';
    }
}

function renderAll() {
    renderTicker(); renderUIOnly();
    const rigEl = document.getElementById('tab-rig');
    if (state.cards.length === 0) {
        rigEl.innerHTML = '<p style="text-align:center; color:#8b949e">Ферма пуста</p>';
    } else {
        rigEl.innerHTML = state.cards.map(c => {
            const tpl = GPU_DB.find(g => g.id === c.dbId);
            const tradeTarget = tpl.tradeInTo ? GPU_DB.find(g => g.id === tpl.tradeInTo) : null;
            const borderStyle = c.uid === state.selectedUid ? 'border-color:#58a6ff' : '';
            const arrow = c.uid === state.selectedUid ? '👉 ' : '';
            const deadTxt = c.debuffs.dead ? ' | 💀 ТРУП' : '';
            const tradeBtn = (tradeTarget && !c.debuffs.dead && c.health >= 50)
                ? '<button class="btn btn-purple" onclick="tradeInCard(' + c.uid + ')">Трейд-ин: 2x ' + tradeTarget.name + '</button>' : '';

            return '<div class="card-item" style="' + borderStyle + '">' +
                '<div class="card-info" onclick="selectCard(' + c.uid + ')" style="cursor:pointer; flex:1;">' +
                '<h4>' + arrow + c.name + ' (' + c.arch + ')</h4>' +
                '<p>HP: ' + Math.floor(c.health) + '% | ' + c.temp.toFixed(0) + '°C' + deadTxt + '</p></div>' +
                '<div style="display:flex; flex-direction:column; gap:4px;">' +
                '<button class="btn btn-red" onclick="sellCard(' + c.uid + ')">Продать $' + getSellPrice(c) + '</button>' +
                tradeBtn + '</div></div>';
        }).join('');
    }

    document.getElementById('tab-shop').innerHTML = GPU_DB.map(g => {
        const dis = state.money < g.price ? 'disabled' : '';
        return '<div class="card-item"><div class="card-info"><h4>' + g.name +
            ' <span class="badge arch-' + g.arch + '">' + g.arch + '</span></h4>' +
            '<p>База: $' + g.baseIncome + '/с | TDP: ' + g.power + 'W</p></div>' +
            '<button class="btn" onclick="buyNewCard(\'' + g.id + '\')" ' + dis + '>$' + g.price + '</button></div>';
    }).join('');

    document.getElementById('used-list').innerHTML = state.usedMarket.map((u, idx) => {
        const dis = state.money < u.price ? 'disabled' : '';
        return '<div class="card-item"><div class="card-info"><h4>♻️ ' + u.name +
            ' <span class="badge arch-' + u.arch + '">' + u.arch + '</span></h4>' +
            '<p>' + u.hint + '</p></div>' +
            '<button class="btn btn-blue" onclick="buyUsedCard(' + idx + ')" ' + dis + '>$' + u.price + '</button></div>';
    }).join('');

        renderService();
}

function addSrvItem(parent, title, desc, btnText, disabled, fn) {
    const row = document.createElement('div');
    row.className = 'card-item';
    const info = document.createElement('div');
    info.className = 'card-info';
    const h4 = document.createElement('h4');
    h4.textContent = title;
    const p = document.createElement('p');
    p.textContent = desc;
    info.append(h4, p);

    const btn = document.createElement('button');
    btn.className = 'btn btn-blue';
    btn.textContent = btnText;
    btn.disabled = disabled;
    btn.onclick = fn;

    row.append(info, btn);
    parent.appendChild(row);
}

function renderService() {
    const srv = document.getElementById('tab-service');
    srv.innerHTML = '';
    const sel = state.cards.find(c => c.uid === state.selectedUid);
    const pCost = getPasteCost(sel);

    addSrvItem(srv, '🌀 Напольный вентилятор', 'Охлаждает все карты, жрёт $0.15/с',
        state.roomFan ? 'Стоит' : '$6', state.roomFan || state.money < 6, () => serviceAction('fan'));

    addSrvItem(srv, '💨 Новые вертушки' + (sel ? ' (' + sel.name + ')' : ''), 'Улучшает обдув выбранной карты',
        sel && sel.coolingLvl >= 1 ? 'Стоят' : '$23', !sel || sel.coolingLvl >= 1 || state.money < 23, () => serviceAction('coolers'));

    addSrvItem(srv, '🧴 Заменить термоинтерфейс', 'Лечит пасту и прокладки ($33–57)',
        '$' + pCost, !sel || state.money < pCost, () => serviceAction('paste'));

    addSrvItem(srv, '💧 Кастомная водянка (СЖО)', 'Топ охлаждение выбранной карты',
        sel && sel.coolingLvl >= 2 ? 'Стоит' : '$100', !sel || sel.coolingLvl >= 2 || state.money < 100, () => serviceAction('water'));
}

loadGame();
if (state.usedMarket.length === 0) generateUsedMarket(false);
setMode(state.mode);
renderAll();
log('🚀 Система загружена! Удачного майнинга и перекупа.');
