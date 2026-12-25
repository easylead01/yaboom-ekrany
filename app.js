'use strict';
/* Регистрация ЯBoom, 2 варианта. Тексты полей, целей и подсказок: экраны клиента в Figma и код приложения. */
const range = (a, b, s = 1) => Array.from({ length: Math.round((b - a) / s) + 1 }, (_, i) => +(a + i * s).toFixed(1));
const MON = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const SL = [
  ['s0', 'Тело, которое ты заслуживаешь', 'Программа собирается под тебя за 60 секунд.'],
  ['s1', 'Программа под <span class="o">тебя</span> — не из шаблона', '6 коротких вопросов и AI собирает план под твою цель, тело и расписание.'],
  ['s2', 'Дома, в зале или <span class="o">в дороге</span>', '180+ тренировок 12—60 минут с видео и заменой упражнений. Включаешь когда удобно — программа подстроится'],
  ['s3', 'Видишь <span class="o">результат</span>, а не просто график', 'Еженедельные инсайты, замеры и фазы цикла — программа учится на твоих данных и адаптируется']
];
const GOAL = [
  { t: 'Похудеть', d: 'Комфортное похудение с сохранением мышечной массы', i: 'fire', q: 'Каким способом будем сбрасывать вес?', o: [['10%', 'Щадящий дефицит 10%. Плавное похудение, без лишнего стресса и срывов', .9], ['15%', 'Стандартный дефицит 15%. Хороший темп снижения веса без жёстких ограничений', .85], ['20%', 'Ускоренный дефицит 20%. Только для тех, кто хочет быстро похудеть, но умеет контролировать себя', .8]], k: 1 },
  { t: 'Набор мышечной массы', d: 'Профицит калорий + силовые + сон', i: 'dumbbell', q: 'Каким способом будем набирать массу?', o: [['+5%', 'Чистый набор. Минимум жира, максимум мышц', 1.05], ['+10%', 'Умеренный. Растут мышцы, но и немного жира неизбежно', 1.1], ['+15%', 'Массонабор. Быстрый набор веса — и мышцы, и жир', 1.15]], k: 1 },
  { t: 'Поддержка', d: 'Не худеем и не набираем (отпуск, отдых от тренировок)', i: 'measures', o: null },
  { t: 'Рекомпозиция', d: 'Слить жир + набрать мышечную массу одновременно', i: 'star_shine', q: 'Какой схемой будем рекомпозировать?', o: [['2 через 2', '2 дня комфортного дефицита (−10%), 2 дня лёгкого профицита (+2%)', .96], ['3 через 2', '3 дня дефицита (−20%), 2 дня поддержания (0%)', .88]], k: 0 }
];
const ACT = [['Низкая', 'Сидячая работа, почти нет ходьбы, тренировок нет.', 1.2], ['Средняя', '1–2 тренировки в неделю, лёгкая бытовая активность.', 1.375], ['Высокая', '3–4 тренировки в неделю.', 1.55], ['Очень высокая', '5–6 тренировок в неделю, активная работа.', 1.725]];
const LVL = [['Начинающий', 'До 6 месяцев стажа или долгий перерыв. Упор на технику и адаптацию'], ['Продолжающий', 'От 6 месяцев до 2 лет регулярных тренировок. Уверенная база и техника'], ['Продвинутый', 'Более 2 лет непрерывного стажа. Готов к тяжелым весам и высокой интенсивности']];
const ZONE = [['Дом', 'Минимум инвентаря', 'zone_home'], ['Зал', 'Свободный доступ к снарядам', 'zome_gym']];
const FOC = ['Все тело', 'Низ тела', 'Верх тела', 'Ягодицы', 'Ягодицы без ног', 'Верх ягодиц', 'Спина', 'Плечи', 'Спина и плечи', 'Пресс и талия', 'Руки'];
const WHEEL = { d: range(1, 31), m: range(0, 11), y: range(1950, 2012) };
const RUL = { h: [130, 210, 1, 'см'], w: [35, 160, .5, 'кг'], steps: [2000, 20000, 500, 'шагов'], fatM: [3, 50, .5, '%'] };

const sv = (p) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = { chev2: sv('<path d="M6 6l6 6-6 6" opacity=".5"/><path d="M12 6l6 6-6 6"/>'), back: sv('<path d="M15 5l-7 7 7 7"/>'), check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), plus: sv('<path d="M12 5v14M5 12h14"/>'), minus: sv('<path d="M5 12h14"/>'), del: sv('<path d="M9 6h11v12H9l-5.5-6z"/><path d="M12 9.5l5 5M17 9.5l-5 5"/>') };
const mk = (n) => `<i class="mk" style="--i:url(img/i-${n}.svg)"></i>`;
const nf = (n) => String(n).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const esc = (s) => s.replace(/[<>&"]/g, '');
const btn = (t, a, on = true, ic = true) => `<button type="button" class="btn${on ? '' : ' off'}" data-a="${a}">${t}${ic ? I.chev2 : ''}</button>`;
const SB = '<div class="sbar"><b>9:41</b><span><svg width="17" height="12" viewBox="0 0 18 12"><rect y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" width="3" height="12" rx=".8"/></svg><svg width="26" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.2"/></svg></span></div><i class="home"></i>';

const FLOW = { 1: ['intro', 'tel', 'code', 'name', 'q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'hi', 'main'], 2: ['start', 'scode', 'card', 'hi', 'main'] };
const FULL = { tel: '291234567', code: '4827', name: 'Аня', photo: 1, goal: 0, pace: 1, sex: 1, date: 1, d: 30, m: 0, y: 1998, h: 167, hs: 1, w: 58, ws: 1, neck: 31, waist: 68, hips: 94, fatS: 1, steps: 8000, stS: 1, act: 1, lvl: 0, zone: 1, foc: [3, 9] };

class Phone {
  constructor(el, v, at, set = {}, live = false) {
    this.el = el; this.v = v; this.live = live; this.at = at;
    this.s = Object.assign({ sl: 0, tel: '', code: '', name: '', photo: 0, goal: null, pace: 1, sex: null, date: 0, d: 30, m: 0, y: 1998, h: 167, hs: 0, w: 58, ws: 0, fm: 0, neck: 31, waist: 68, hips: 94, fatM: 20, fatS: 0, steps: 8000, stS: 0, act: null, lvl: null, zone: null, foc: [], open: 'name' }, set);
    if (live) el.classList.add('live');
    this.render();
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b || !el.contains(b)) return; const [a, ...p] = b.dataset.a.split(':'); this[a](...p.map(x => /^-?\d+(\.\d+)?$/.test(x) ? +x : x)); });
    el.addEventListener('input', (e) => { if (e.target.dataset.k) { this.s[e.target.dataset.k] = e.target.value; this.soft(); } });
    el.addEventListener('scroll', (e) => this.onScroll(e.target), true);
    el.addEventListener('pointerdown', (e) => this.drag(e));
    if (live) setInterval(() => this.tick(), 5000);
  }
  /* ---- расчеты: % жира по той же формуле, что в приложении (US Navy) ---- */
  fat() { const s = this.s, L = Math.log10; if (s.fm) return s.fatM; const f = s.sex === 0 ? 495 / (1.0324 - .19077 * L(s.waist - s.neck) + .15456 * L(s.h)) - 450 : 495 / (1.29579 - .35004 * L(s.waist + s.hips - s.neck) + .221 * L(s.h)) - 450; return Math.max(3, Math.min(50, Math.round(f * 10) / 10)); }
  lean() { return Math.round(this.s.w * (1 - this.fat() / 100) * 10) / 10; }
  norm() {
    const s = this.s, g = GOAL[s.goal ?? 2], b = 10 * s.w + 6.25 * s.h - 5 * (2026 - s.y - (s.m === 11 && s.d > 25 ? 1 : 0)) + (s.sex === 0 ? 5 : -161), k = Math.round(b * ACT[s.act ?? 1][2] * (g.o ? g.o[s.pace] ? g.o[s.pace][2] : 1 : 1) / 10) * 10;
    const p = Math.round(s.w * 1.8), f = Math.round(s.w * .95); return { k, p, f, c: Math.round((k - p * 4 - f * 9) / 4) };
  }
  ok(k) { const s = this.s; return { name: s.name.trim().length > 1, goal: s.goal != null, sex: s.sex != null, date: !!s.date, h: !!s.hs, w: !!s.ws, fat: !!s.fatS, steps: !!s.stS, act: s.act != null, lvl: s.lvl != null, zone: s.zone != null, foc: s.foc.length > 0 }[k]; }
  /* ---- действия ---- */
  go(d = 1) { const F = FLOW[this.v], n = Math.max(0, Math.min(F.length - 1, F.indexOf(this.at) + d)); const s = this.s; if (d > 0) { if (this.at === 'q2') s.date = 1; if (this.at === 'q3') s.hs = s.ws = 1; if (this.at === 'q4') s.fatS = 1; if (this.at === 'q5') s.stS = 1; } this.at = F[n]; this.render(true); }
  slide(d) { const n = this.s.sl + d; if (n < 0 || n > 3) return; this.s.sl = n; this.t0 = Date.now(); this.render(); }
  tick() { if (this.el.offsetParent === null) return; if (this.at === 'intro' && this.s.sl < 3 && Date.now() - (this.t0 || 0) > 4600) this.slide(1); if (this.at === 'start') { this.s.sl = (this.s.sl + 1) % 4; this.deck(); } }
  deck() { const n = this.s.sl; this.el.querySelectorAll('.dk figure').forEach((f, i) => f.classList.toggle('on', i === n)); this.el.querySelectorAll('.dk-d i').forEach((f, i) => f.classList.toggle('on', i === n)); this.el.querySelector('.dk-c').innerHTML = SL[n][1]; }
  num(n) { const s = this.s, k = this.at === 'tel' || this.at === 'start' ? 'tel' : 'code', max = k === 'tel' ? 9 : 4; if (n === 'x') s[k] = s[k].slice(0, -1); else if (s[k].length < max) s[k] += n; this.render(); if (k === 'code' && s.code.length === 4 && this.live) setTimeout(() => { if (this.at === 'code' || this.at === 'scode') this.go(); }, 450); }
  set(k, v) { this.s[k] = v; if (k === 'goal') this.s.pace = GOAL[v].k ?? 0; if (k === 'sex' && !this.s.fatS) Object.assign(this.s, v ? { neck: 31, waist: 68 } : { neck: 38, waist: 84 }, this.s.hs || this.s.ws ? {} : v ? { h: 167, w: 58 } : { h: 178, w: 78 }); if (this.v === 2 && this.at === 'card' && k !== 'fm' && k !== 'goal' && k !== 'pace') this.next(k); else this.render(); }
  tog(i) { const f = this.s.foc, n = f.indexOf(i); n < 0 ? f.push(i) : f.splice(n, 1); this.render(); }
  step(k, d) { this.s[k] = +(this.s[k] + d).toFixed(1); this.render(); }
  shot() { this.s.photo = this.s.photo ? 0 : 1; this.render(); }
  open(k) { this.s.open = this.s.open === k ? null : k; this.render(); this.show(); }
  next(k) { const s = this.s, O = ['name', 'goal', 'sex', 'date', 'h', 'w', 'fat', 'steps', 'act', 'lvl', 'zone', 'foc']; ({ date: () => s.date = 1, h: () => s.hs = 1, w: () => s.ws = 1, fat: () => s.fatS = 1, steps: () => s.stS = 1 }[k] || (() => 0))(); s.open = O.slice(O.indexOf(k) + 1).find(x => !this.ok(x)) || O.find(x => !this.ok(x)) || null; this.render(); this.show(); }
  show() { const l = this.el.querySelector('.ls'), o = this.el.querySelector('.it.op2'); if (l && o) l.scrollTop = this.s.open === 'name' ? 0 : o.offsetTop - l.offsetTop - 12; else if (l) l.scrollTop = 0; }
  again() { this.at = FLOW[this.v][0]; this.s = Object.assign(this.s, { sl: 0, tel: '', code: '', name: '', photo: 0, goal: null, sex: null, date: 0, hs: 0, ws: 0, fatS: 0, stS: 0, act: null, lvl: null, zone: null, foc: [], open: 'name' }); this.render(true); }
  /* ---- прокрутка барабанов и линеек ---- */
  onScroll(t) {
    if (t.dataset?.w) { const k = t.dataset.w, i = Math.max(0, Math.min(WHEEL[k].length - 1, Math.round(t.scrollTop / 44))); if (WHEEL[k][i] === this.s[k]) return; this.s[k] = WHEEL[k][i]; t.querySelector('.on')?.classList.remove('on'); t.querySelectorAll('li')[i].classList.add('on'); this.soft(); }
    if (t.dataset?.r) { const k = t.dataset.r, [a, b, st] = RUL[k], v = +Math.max(a, Math.min(b, a + Math.round(t.scrollLeft / 10) * st)).toFixed(1); if (v === this.s[k]) return; this.s[k] = v; t.closest('.rul').querySelector('b').textContent = nf(v); this.soft(); }
  }
  drag(e) { const r = e.target.closest('.ru'); if (!r || e.pointerType !== 'mouse') return; const x = e.clientX, l = r.scrollLeft, m = (q) => { r.scrollLeft = l - (q.clientX - x); }, u = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', u); }; addEventListener('pointermove', m); addEventListener('pointerup', u); }
  pick(k, i) { this.el.querySelector(`[data-w=${k}]`).scrollTo({ top: i * 44, behavior: 'smooth' }); }
  fix() { this.el.querySelectorAll('[data-w]').forEach(t => { t.scrollTop = WHEEL[t.dataset.w].indexOf(this.s[t.dataset.w]) * 44; }); this.el.querySelectorAll('[data-r]').forEach(t => { const [a, , st] = RUL[t.dataset.r]; t.scrollLeft = (this.s[t.dataset.r] - a) / st * 10; }); }
  soft() { /* обновить цифры, не трогая прокрутку и поле ввода */
    const q = (c) => this.el.querySelector(c), r = q('.res'); if (r) r.innerHTML = this.res();
    const c = q('.cd'); if (c && this.s.open !== 'name') c.innerHTML = this.cardIn(); else if (c) c.querySelector('.cd-h b').textContent = this.s.name || 'Твоя карточка';
    const n = q('[data-nm]'); if (n) n.classList.toggle('off', !this.ok('name'));
  }
  /* ---- детали ---- */
  wheel(k, f = (x) => x) { return `<div class="wh" data-w="${k}"><ul>${WHEEL[k].map((x, i) => `<li class="${x === this.s[k] ? 'on' : ''}" data-a="pick:${k}:${i}">${f(x)}</li>`).join('')}</ul></div>`; }
  date(sm) { return `<div class="whs${sm ? ' sm' : ''}">${this.wheel('d')}${this.wheel('m', (x) => MON[x])}${this.wheel('y')}</div>`; }
  ruler(k) { const [a, b, st, u] = RUL[k], n = Math.round((b - a) / st); return `<div class="rul"><div><b>${nf(this.s[k])}</b><small>${u}</small></div><div class="rw"><div class="ru" data-r="${k}"><div style="width:${n * 10}px">${range(0, n, 10).map(i => `<span style="left:${i * 10}px">${nf(+(a + i * st).toFixed(1))}</span>`).join('')}</div></div></div></div>`; }
  goals() { const s = this.s; return `<div class="opts">${GOAL.map((g, i) => { const on = s.goal === i; return `<div class="op${on ? ' on' : ''}"><button type="button" class="op-h" data-a="set:goal:${i}"><span>${mk(g.i)}</span><span><b>${g.t}</b><small>${g.d}</small></span></button>${on && g.o ? `<div class="pace"><b>${g.q}</b><div class="seg">${g.o.map((o, j) => `<button type="button" class="${s.pace === j ? 'on' : ''}" data-a="set:pace:${j}">${o[0]}</button>`).join('')}</div><p>${g.o[s.pace][1]}</p></div>` : ''}</div>`; }).join('')}</div>`; }
  sex() { return `<div class="sex">${[['Мужчина', 'male', 0], ['Девушка', 'female', 1]].map(([t, i, n]) => `<button type="button" class="${this.s.sex === n ? 'on' : ''}" data-a="set:sex:${n}">${mk(i)}${t}</button>`).join('')}</div>`; }
  zone() { return `<div class="sex two">${ZONE.map((z, i) => `<button type="button" class="${this.s.zone === i ? 'on' : ''}" data-a="set:zone:${i}">${mk(z[2])}${z[0]}<small>${z[1]}</small></button>`).join('')}</div>`; }
  list(k, A) { return `<div class="opts">${A.map((a, i) => `<button type="button" class="op${this.s[k] === i ? ' on' : ''}" data-a="set:${k}:${i}" style="padding:12px 14px"><b>${a[0]}</b><small>${a[1]}</small></button>`).join('')}</div>`; }
  foc() { return `<div class="chs">${FOC.map((f, i) => `<button type="button" class="${this.s.foc.includes(i) ? 'on' : ''}" data-a="tog:${i}">${f}</button>`).join('')}</div>`; }
  res() { return `<div><small>Процент жира</small><b>${nf(this.fat())}%</b></div><div><small>Сухая масса</small><b>${nf(this.lean())} кг</b></div>`; }
  fatB() { const s = this.s, M = [['Обхват шеи', 'neck'], ['Обхват талии', 'waist']].concat(s.sex === 0 ? [] : [['Обхват бедер', 'hips']]); return `<div class="seg">${['Авто', 'Ручной'].map((t, i) => `<button type="button" class="${s.fm === i ? 'on' : ''}" data-a="set:fm:${i}">${t}</button>`).join('')}</div>${s.fm ? `<div style="margin-top:12px">${this.ruler('fatM')}</div>` : `<div class="ms">${M.map(([t, k]) => `<div>${t}<span class="stp"><button type="button" data-a="step:${k}:-1" aria-label="Меньше">${I.minus}</button><b>${nf(s[k])} см</b><button type="button" data-a="step:${k}:1" aria-label="Больше">${I.plus}</button></span></div>`).join('')}</div>`}<div class="res">${this.res()}</div>`; }
  ring(p, inner) { const R = 44, L = 2 * Math.PI * R; return `<div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="${R}"/>${p > 0 ? `<circle class="a" cx="50" cy="50" r="${R}" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L * (1 - p)).toFixed(1)}"/>` : ''}</svg><span>${inner}</span></div>`; }
  mac(show = true) { const n = this.norm(); return `<div class="mac">${[['Белки', n.p, 'p'], ['Жиры', n.f, 'f'], ['Углеводы', n.c, 'c']].map(([t, v, c]) => `<div><i style="background:var(--${c})"></i>${t}<b>${show ? v + ' г' : '—'}</b></div>`).join('')}</div>`; }
  tel() { const t = this.s.tel, a = [t.slice(0, 2), t.slice(2, 5), t.slice(5, 7), t.slice(7, 9)].filter(Boolean); return '+375\u00a0' + a.join('\u00a0'); }
  pad() { return [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button type="button" data-a="num:${n}">${n}</button>`).join('') + `<i></i><button type="button" data-a="num:0">0</button><button type="button" class="e" data-a="num:x" aria-label="Стереть">${I.del}</button>`; }
  cells() { const c = this.s.code; return `<div class="code">${[0, 1, 2, 3].map(i => `<i class="${i === c.length ? 'on' : ''}">${c[i] || (i === c.length ? '<span class="car"></span>' : '')}</i>`).join('')}</div>`; }
  ava() { return `<button type="button" class="ava${this.s.photo ? ' has' : ''}" data-a="shot" aria-label="Загрузка фотографии">${mk('user_rounded')}<span>${mk(this.s.photo ? 'edit' : 'camera')}</span></button>`; }
  q(n, h, sub, body, ok = true) { return `<div class="qh"><button type="button" class="ib" data-a="go:-1" aria-label="Назад">${I.back}</button><div class="pr">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= n ? 'd' : ''}"></i>`).join('')}</div><small>${n} / 6</small></div><div class="qb"><h2>${h}</h2>${sub ? `<p class="sub">${sub}</p>` : ''}${body}</div><div class="foot">${btn('Далее', 'go', ok)}</div>`; }
  /* ---- экраны ---- */
  S = {
    intro: () => { const n = this.s.sl, d = SL[n]; return `<div class="st-bg${n ? ' t' : ''}" style="--bg:url(img/${d[0]}.jpg)"></div><div class="st-p">${SL.map((_, i) => `<i class="${i < n ? 'd' : i === n ? 'n' : ''}"></i>`).join('')}</div><img class="st-l" src="img/logo.png" alt=""><div class="st-z"><button type="button" data-a="slide:-1" aria-label="Назад"></button><button type="button" data-a="slide:1" aria-label="Дальше"></button></div><div class="st-b"><h2 class="${n ? '' : 'big'}"><span>${d[1]}</span></h2><p>${d[2]}</p>${btn('Начать', 'go')}<button type="button" class="lnk" data-a="go">Уже с нами? <b>Войти</b></button></div>`; },
    tel: () => `<div class="au"><button type="button" class="ib" data-a="go:-1" aria-label="Назад">${I.back}</button><h2 style="margin-top:20px">Добро пожаловать!</h2><p class="sub">Начните трансформацию тела! Персональные тренировки ждут вас.</p><span class="lab">Номер телефона</span><div class="fld on"><span>${this.tel()}<i class="car"></i></span></div><p class="sub" style="margin-top:10px">Мы отправим вам СМС с кодом для входа в приложение</p></div><div class="pad"><div class="pad-b"><p class="law">Продолжая, вы соглашаетесь с условиями использования и Политикой конфиденциальности</p>${btn('Получить код', 'go', this.s.tel.length === 9, false)}</div>${this.pad()}</div>`,
    code: () => `<div class="au"><button type="button" class="ib" data-a="go:-1" aria-label="Назад">${I.back}</button><h2 style="margin-top:20px">СМС-код</h2><p class="sub">Введите код подтверждения, отправленного на ${this.tel()}</p>${this.cells()}<p class="sub" style="margin-top:20px">Выслать код повторно через: <span class="o">0:59</span></p></div><div class="pad">${this.pad()}</div>`,
    name: () => `<div class="au"><button type="button" class="ib" data-a="go:-1" aria-label="Назад">${I.back}</button><h2 style="margin-top:20px">Завершите регистрацию</h2><p class="sub">Добавьте информацию о себе</p>${this.ava()}<span class="lab">Как вас зовут?</span><label class="fld"><input data-k="name" value="${esc(this.s.name)}" placeholder="Введите ваше имя" maxlength="18" autocomplete="off"></label></div><div class="foot" style="margin-top:auto"><button type="button" data-nm class="btn${this.ok('name') ? '' : ' off'}" data-a="go">Сохранить</button></div>`,
    q1: () => this.q(1, 'Какая твоя <span class="o">цель</span>?', 'Это определит интенсивность и фокус программы', this.goals(), this.ok('goal')),
    q2: () => this.q(2, 'О тебе', 'Нужно для расчёта нагрузки и калорий', `<h3>Пол</h3>${this.sex()}<h3>Дата рождения</h3>${this.date()}`, this.ok('sex')),
    q3: () => this.q(3, 'Рост и вес', 'Нужно для расчёта нагрузки и калорий', `<h3>Рост</h3>${this.ruler('h')}<h3>Вес</h3>${this.ruler('w')}`),
    q4: () => this.q(4, 'Процент жира', 'Сухая масса — это вес без жира. Сюда входят мышцы, кости, внутренние органы и вода.', `<div style="height:10px"></div>${this.fatB()}`),
    q5: () => this.q(5, 'Активность', 'Нужно для расчёта нагрузки и калорий', `<h3>Цель шагов в день</h3>${this.ruler('steps')}<h3>Тренировочная активность</h3><div class="opts" style="margin:0">${ACT.map((a, i) => `<button type="button" class="op${this.s.act === i ? ' on' : ''}" data-a="set:act:${i}" style="padding:10px 14px"><b>${a[0]}</b><small>${a[1]}</small></button>`).join('')}</div>`, this.ok('act')),
    q6: () => this.q(6, 'Где будешь <span class="o">тренироваться</span>?', '', `<div style="height:16px"></div>${this.zone()}<h3>Уровень подготовки</h3><div class="seg" style="margin:0">${LVL.map((a, i) => `<button type="button" style="font-size:9.5px" class="${this.s.lvl === i ? 'on' : ''}" data-a="set:lvl:${i}">${a[0]}</button>`).join('')}</div>${this.s.lvl != null ? `<p class="hint">${LVL[this.s.lvl][1]}</p>` : ''}<h3>На что сделать <span class="o">упор</span> в тренировке?</h3>${this.foc()}`, this.ok('zone') && this.ok('lvl') && this.ok('foc')),
    hi: () => { const n = this.norm(); return `<div class="bg"></div><div class="hi-t"><h2>Привет, <span class="o">${esc(this.s.name) || 'Аня'}</span> 👋</h2><p>Твоя норма КБЖУ</p></div><div class="pan" style="margin-top:auto">${this.ring(1, `<b>${nf(n.k)}</b>ккал`)}${this.mac()}</div><div class="foot" style="margin-top:20px">${btn('Начать', 'go')}</div>`; },
    main: () => { const n = this.norm(), W = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']; return `<div class="hm-s"><div class="hm-h">Главная<span>${mk('hamburger')}</span></div><small class="dt">Пятница, 25 декабря</small><h2>Привет, <span class="o">${esc(this.s.name) || 'Аня'}</span> 👋</h2><div class="cal"><b>Декабрь 2026</b><div>${W.map((d, i) => `<p>${d}<span class="${i === 4 ? 'on' : ''}">${21 + i}</span></p>`).join('')}</div></div><div class="kb"><div class="big"><span>КБЖУ</span>${this.ring(0, '')}<p><b>0</b> <em>/ ${nf(n.k)} ккал</em></p></div><div>${[['Белки', n.p, 'p'], ['Жиры', n.f, 'f'], ['Углеводы', n.c, 'c']].map(([t, v, c]) => `<div class="r"><i style="background:var(--${c})"></i>${t}<b>0 <em>/ ${v}</em></b></div>`).join('')}</div></div><div class="tr"><u>Тренировка дня</u><b>Пробная тренировка</b><span class="btn">Начать тренировку${I.chev2}</span></div></div><div class="tab">${[['Главная', 'home'], ['Тренировки', 'training'], ['Питание', 'nutrition'], ['Обучение', 'lessons'], ['Профиль', 'profile']].map(([t, i]) => `<span>${mk('nav_' + i)}${t}</span>`).join('')}</div>`; },
    start: () => { const n = this.s.sl; return `<div class="dk">${SL.map((d, i) => `<figure class="${i === n ? 'on' : ''}" style="--bg:url(img/${d[0]}.jpg)"></figure>`).join('')}<img class="lg" src="img/logo.png" alt=""><div class="dk-d">${SL.map((_, i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</div><div class="dk-c">${SL[n][1]}</div></div>${this.sheet()}`; },
    scode: () => this.S.start(),
    card: () => {
      const s = this.s, V = { name: s.name, goal: s.goal != null ? GOAL[s.goal].t : '', sex: s.sex != null ? ['Мужчина', 'Девушка'][s.sex] : '', date: `${s.d} ${MON[s.m]} ${s.y}`, h: `${s.h} см`, w: `${nf(s.w)} кг`, fat: `${nf(this.fat())}%`, steps: `${nf(s.steps)} шагов`, act: s.act != null ? ACT[s.act][0] : '', lvl: s.lvl != null ? LVL[s.lvl][0] : '', zone: s.zone != null ? ZONE[s.zone][0] : '', foc: s.foc.length > 1 ? `${FOC[s.foc[0]]} +${s.foc.length - 1}` : s.foc.length ? FOC[s.foc[0]] : '' };
      const nx = (k, on = true) => `<button type="button" class="btn${on ? '' : ' off'}" ${k === 'name' ? 'data-nm' : ''} data-a="next:${k}">${k === 'name' ? 'Сохранить' : 'Далее'}</button>`;
      const B = { name: () => `<label class="fld"><input data-k="name" value="${esc(s.name)}" placeholder="Введите ваше имя" maxlength="18" autocomplete="off"></label>${nx('name', this.ok('name'))}`, goal: () => this.goals() + nx('goal', this.ok('goal')), sex: () => this.sex(), date: () => this.date(1) + nx('date'), h: () => this.ruler('h') + nx('h'), w: () => this.ruler('w') + nx('w'), fat: () => this.fatB() + nx('fat'), steps: () => this.ruler('steps') + nx('steps'), act: () => this.list('act', ACT), lvl: () => this.list('lvl', LVL), zone: () => this.zone(), foc: () => this.foc() + nx('foc', this.ok('foc')) };
      const it = (k, t) => `<div class="it${this.ok(k) ? ' ok' : ''}${s.open === k ? ' op2' : ''}"><button type="button" data-a="open:${k}">${t}<em>${this.ok(k) && s.open !== k ? V[k] : ''}</em><i class="ck">${I.check}</i></button>${s.open === k ? `<div class="it-b">${B[k]()}</div>` : ''}</div>`;
      const all = Object.keys(B).every(k => this.ok(k));
      return `<div class="cd">${this.cardIn()}</div><div class="ls"><h4>О тебе</h4>${it('name', 'Как вас зовут?')}${it('goal', 'Цель')}${it('sex', 'Пол')}${it('date', 'Дата рождения')}${it('h', 'Рост')}${it('w', 'Вес')}${it('fat', 'Процент жира')}${it('steps', 'Цель шагов')}${it('act', 'Активность')}<h4>Тренировки</h4>${it('lvl', 'Уровень подготовки')}${it('zone', 'Где будешь тренироваться?')}${it('foc', 'Упор')}</div>${all ? `<div class="dn">${btn('Начать', 'go')}</div>` : ''}`;
    }
  };
  sheet() { const s = this.s, c = this.at === 'scode'; return `<div class="sh">${c ? `<h3>СМС-код</h3><p class="sub">Введите код подтверждения, отправленного на ${this.tel()}</p>${this.cells()}<p class="sub" style="margin-top:14px">Выслать код повторно через: <span class="o">0:59</span></p>` : `<h3>Добро пожаловать!</h3><p class="sub">Мы отправим вам СМС с кодом для входа в приложение</p><label class="fld on"><span>+375</span><input data-t="tel" inputmode="numeric" value="${this.tel().slice(5)}" placeholder="Номер телефона" autocomplete="off"></label>${btn('Получить код', 'go', s.tel.length === 9, false)}<p class="law">Продолжая, вы соглашаетесь с условиями использования и Политикой конфиденциальности</p>`}</div>`; }
  cardIn() { const s = this.s, K = ['name', 'goal', 'sex', 'date', 'h', 'w', 'fat', 'steps', 'act', 'lvl', 'zone', 'foc'], n = K.filter(k => this.ok(k)).length, sh = ['goal', 'sex', 'date', 'h', 'w', 'act'].every(k => this.ok(k)); return `<div class="cd-h">${this.ava()}<div><small>${s.name ? 'Твоя карточка' : 'Привет 👋'}</small><b>${esc(s.name) || 'Твоя карточка'}</b></div>${this.ring(n / K.length, sh ? `<b>${nf(this.norm().k)}</b>ккал` : `<b>${n}/${K.length}</b>`)}</div>${sh ? this.mac() : ''}`; }
  render(anim) {
    const l = this.el.querySelector('.ls,.qb'), st = l && !anim ? l.scrollTop : 0;
    this.el.innerHTML = `${SB}<div class="scr s-${this.at}${this.at === 'main' ? ' hm' : ''}${anim ? ' in' : ''}">${this.S[this.at]()}</div>`;
    const m = this.el.querySelector('.ls,.qb'); if (m) { m.style.scrollBehavior = 'auto'; m.scrollTop = st; m.style.scrollBehavior = ''; }
    this.fix();
    const t = this.el.querySelector('[data-t]'); if (t) t.addEventListener('input', () => { const v = t.value.replace(/\D/g, '').slice(0, 9); this.s.tel = v; t.value = this.tel().slice(5); this.el.querySelector('.sh .btn').classList.toggle('off', v.length < 9); });
    if (this.at === 'scode' && this.live) { const c = this.el.querySelector('.code'); c.insertAdjacentHTML('beforeend', '<input inputmode="numeric" maxlength="4" aria-label="СМС-код" style="position:absolute;opacity:0;inset:60px 0 auto;height:90px">'); const f = c.lastChild; f.value = this.s.code; f.addEventListener('input', () => { const v = f.value.replace(/\D/g, ''); this.s.code = v; c.querySelectorAll('i').forEach((x, i) => { x.textContent = v[i] || ''; x.classList.toggle('on', i === v.length); }); if (v.length === 4) setTimeout(() => this.at === 'scode' && this.go(), 450); }); if (anim) f.focus({ preventScroll: true }); }
  }
}

/* ---------- витрина ---------- */
const only = (...k) => Object.fromEntries(k.map(x => [x, FULL[x]])), B0 = only('tel', 'code', 'name', 'photo');
const V = [
  { t: 'По шагам', p: 'Все 7 полей и остальные вопросы собраны в 6 коротких шагов. Окна поверх экрана больше не открываются, все выбирается сразу.', f: [
    ['Знакомство', 'intro'], ['Знакомство, слайд 2', 'intro', { sl: 1 }], ['Телефон', 'tel', { tel: '291234567' }], ['Код', 'code', { tel: '291234567', code: '48' }], ['Имя и фото', 'name', B0],
    ['Шаг 1. Цель', 'q1', FULL], ['Шаг 2. Пол и возраст', 'q2', FULL], ['Шаг 3. Рост и вес', 'q3', FULL], ['Шаг 4. Процент жира', 'q4', FULL], ['Шаг 5. Активность', 'q5', FULL], ['Шаг 6. Тренировки', 'q6', FULL], ['Приветствие', 'hi', FULL], ['Главная', 'main', FULL]] },
  { t: 'Карточка', p: 'Один прокручиваемый экран. Человек отвечает, вопросы открываются сами, а сверху собирается его карточка с нормой КБЖУ.', f: [
    ['Знакомство и телефон', 'start', { tel: '291234567' }], ['Код', 'scode', { tel: '291234567', code: '48', sl: 1 }], ['Карточка, начало', 'card', { ...B0, name: '', photo: 0 }], ['Цель', 'card', { ...B0, ...only('goal', 'pace'), open: 'goal' }], ['Рост', 'card', { ...B0, ...only('goal', 'pace', 'sex', 'date'), open: 'h' }], ['Процент жира', 'card', { ...B0, ...only('goal', 'pace', 'sex', 'date', 'hs', 'ws', 'act'), open: 'fat' }], ['Все заполнено', 'card', { ...FULL, open: null }], ['Приветствие', 'hi', FULL], ['Главная', 'main', FULL]] }
];
const app = document.getElementById('app'), sw = document.getElementById('sw'), P = [];
V.forEach((v, i) => {
  sw.insertAdjacentHTML('beforeend', `<button type="button" role="tab" data-v="${i}"><b>${i + 1}</b>${v.t}</button>`);
  const sec = document.createElement('section'); sec.className = 'var'; sec.innerHTML = `<div class="var-h"><h2>${v.t}</h2><p>${v.p}</p></div><div class="strip"></div>`; app.append(sec);
  [['Живой экран', FLOW[i + 1][0], {}, true], ...v.f].forEach(([t, at, set, live]) => { const f = document.createElement('figure'); f.innerHTML = `<figcaption class="${live ? 'lv' : ''}">${t}${live ? '<button type="button">Пройти заново</button>' : ''}</figcaption><div class="ph"></div>`; sec.lastChild.append(f); const p = new Phone(f.lastChild, i + 1, at, structuredClone(set || {}), !!live); P.push(p); if (live) f.querySelector('button').onclick = () => p.again(); });
});
const pick = (n) => { document.querySelectorAll('.var').forEach((s, i) => { s.hidden = i !== n; }); sw.querySelectorAll('button').forEach((b, i) => { b.classList.toggle('on', i === n); b.setAttribute('aria-selected', i === n); }); P.forEach(p => { p.fix(); if (!p.live && p.at === 'card') p.show(); }); history.replaceState(null, '', '#' + (n + 1)); };
sw.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.v); });
pick(location.hash === '#2' ? 1 : 0);
