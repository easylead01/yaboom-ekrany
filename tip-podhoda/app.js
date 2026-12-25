'use strict';
/* Процесс тренировки: один прокручиваемый экран, 2 варианта.
   Тексты: экраны клиента в Figma и код приложения ЯBoom. Из Онлифитс взята механика: лента упражнений, подход в одну строку, таймер отдыха. */

const T = {
  title: 'Тренировка', warm: 'Подводящие подходы', work: 'Рабочие подходы', warmN: 'Подводящий подход', workN: 'Рабочий подход',
  kg: 'кг', reps: 'раз', weight: 'Вес', repsL: 'Повторения', prev: 'Прошлая тренировка', next: 'К следующему подходу',
  tech: 'Техника', hist: 'История', repl: 'Заменить упражнение', comm: 'Комментарий',
  rir: 'Повторений в запасе (RIR)', what: 'Что такое RIR?', save: 'Сохранить', err: 'Отметь, сколько повторений осталось до отказа',
  rirOpts: ['0', '1', '2', '3', '4+'],
  rirHint: { n: 'Около отказа — идеальная зона роста', f: 'Мощно! Но в отказ лучше только в последнем подходе', d: 'Можно было добавить — следующий подход ближе к отказу' },
  whatP: 'RIR (Reps in Reserve) — сколько ещё повторений ты могла бы сделать в конце подхода. По нему мы понимаем, насколько близко к отказу ты работаешь.',
  whatO: [['0', 'Больше не могу ни одного — отказ'], ['1', 'Могу ещё 1 — около отказа'], ['2', 'Могу ещё 2 — около отказа'], ['3', 'Могу ещё 3 — далеко от отказа'], ['4+', 'Могу ещё 4 и больше — далеко']],
  whatTip: 'Цель — 1–2 повторения до отказа. В отказ работай только в последнем подходе.', ok: 'Понятно',
  dino: 'Динозавр повержен', dinoP: (w) => `Ты подняла ${w} кг и официально стала угрозой Юрского периода`,
  caption: 'Лягте на скамью и возьмите гантели в руки.', muscles: 'Работа мышц в подходах',
  mus: [['Ягодицы', 60], ['Задняя поверхность бедра', 18], ['Кор', 10], ['Поясница', 7]],
  replBtn: 'Заменить', replTag: 'Исходное',
  replL: [['Ягодичный мост', 'p-bridge'], ['Ягодичный мост в тренажёре', 'p-gym'], ['Мост на одной ноге с гантелью', 'p-bench'], ['Отведение бедра в кроссовере', 'p-squat']],
  commT: 'Добавить текстовый комментарий к упражнению', commH: 'Введите комментарий', commP: 'Добавленный вами комментарий будет отображаться при повторном прохождении данного упражнения', add: 'Добавить',
  per: ['Неделя', 'Месяц', 'Все время'], ton: 'Тоннаж за тренировку',
  stats: [['Подходов всего', '48'], ['Повторений', '462'], ['Средний вес', '15,3 кг'], ['Лучший подход', '17,5×8']],
  days: ['07.06', '08.06', '09.06', '10.06', '11.06', '12.06', '13.06'], close: 'Близость к отказу',
  zones: ['Отказ · RIR 0', 'Около отказа · RIR 1–2', 'Далеко · RIR 3–4+'], zc: ['5 подходов · 10%', '37 подходов · 77%', '6 подходов · 13%'],
  zt: 'Отличная неделя!', zp: '77% подходов — около отказа, а в отказ только последние. Это лучшая зона для роста ягодиц.',
  cyc: 'Цикл нагрузки', cycV: 'Стандартная неделя', sum: [['275 кг', 'общий вес'], ['17 кг', '1ПМ (расчёт)']],
  end: 'Завершить', cancel: 'Отменить тренировку', sumT: 'Итоги тренировки', share: 'Поделиться', done: 'Готово', exs: 'Упражнения',
  fin: { ok: ['Сегодня ты молодец, всё сделала!', 'Отличная тренировка: почти все подходы около отказа', '9/10', 'Идеальная нагрузка', 'В отказ — только последние подходы, остальные за 1–2 повторения до него. Так ягодицы растут быстрее всего.'],
    far: ['Треть работы не выполнена', 'Тренировка засчитана, но можно было сильнее', '6/10', 'Много подходов далеко от отказа', 'Так ты будешь долго растить ягодицы. Сфокусируйся на работе около отказа.'],
    fail: ['Мощно, но это перебор', 'Почти все подходы — до полного отказа', '5/10', 'Нервная система скоро откажет', 'Рост будет, но так ты быстро перегоришь. Работай в отказ только в последнем подходе, в остальных хватит 1–2 повторений до отказа.'] },
  load: 'Оценка нагрузки',
  tp: 'Тип подхода', tpAll: 'Применить ко всем подходам', pz: 'Пауза между частями', pause: 'Пауза', restL: 'Отдых',
  tps: { n: ['Обычный', 'Один вес, полноценный отдых', 'Все повторения с одним весом, потом обычный отдых до следующего подхода.'],
    d: ['Дроп-сет', 'Вес ниже, без отдыха', 'Снижай вес на 20–30% и сразу продолжай, обычно 2–3 раза. Отметь так каждую часть: таймер отдыха между ними не включится.'],
    p: ['Отдых-пауза', 'Тот же вес, паузы 10–20 сек', 'Отметь так каждую часть: вес не меняется, только повторения. Между частями включится короткий таймер.'] }
};
const LET = { d: 'Д', p: 'П' };
const rep = (n, w, r) => Array.from({ length: n }, () => ({ w, r, done: false, rir: null }));
const program = () => [
  { n: 'Ягодичный мост', m: 'Ягодицы', p: 'p-bridge', warm: rep(3, 15, 10), work: rep(3, 15, 10) },
  { n: 'Румынская тяга', m: 'Ягодицы, задняя поверхность бедра', p: 'p-deadlift', warm: [], work: rep(4, 40, 10) },
  { n: 'Выпады назад', m: 'Ягодицы', p: 'p-lunge', warm: [], work: rep(4, 12, 12) },
  { n: 'Отведение бедра', m: 'Ягодицы', p: 'p-squat', warm: [], work: rep(4, 25, 15) }
].map(e => Object.assign(e, { prev: { w: e.work[0].w, r: e.work[0].r }, open: false, rest: 90, note: '' }));

/* ---------- иконки ---------- */
const sv = (p) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = {
  back: sv('<path d="M15 5l-7 7 7 7"/>'), x: sv('<path d="M6 6l12 12M18 6L6 18"/>'), check: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>'), plus: sv('<path d="M12 5v14M5 12h14"/>'), minus: sv('<path d="M5 12h14"/>'),
  list: sv('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" stroke-width="2.6"/>'),
  dots: sv('<path d="M5.5 12h.01M12 12h.01M18.5 12h.01" stroke-width="2.8"/>'), chev: sv('<path d="M6 9.5l6 6 6-6"/>'), right: sv('<path d="M9 6l6 6-6 6"/>'),
  chev2: sv('<path d="M6 6l6 6-6 6" opacity=".5"/><path d="M12 6l6 6-6 6"/>'),
  clock: sv('<circle cx="12" cy="13" r="8"/><path d="M12 9v4.2l2.6 1.6M9.5 2.5h5"/>'), play: sv('<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>'),
  pause: sv('<rect x="7" y="5" width="3.4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.6" y="5" width="3.4" height="14" rx="1.2" fill="currentColor" stroke="none"/>'),
  tech: sv('<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l5.5-3.5z" fill="currentColor"/>'), hist: sv('<path d="M4 4v16h16"/><path d="M8 15l3.5-4 3 2.5L19 8"/>'),
  swap: sv('<path d="M7 4L3.5 7.5 7 11"/><path d="M4 7.5h15"/><path d="M17 13l3.5 3.5L17 20"/><path d="M20 16.5H5"/>'), note: sv('<path d="M5 5h14v11H11l-4 3.5V16H5z"/>'),
  flame: sv('<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.4 3.9-8.3.5 1.9 1.6 3 2.7 3.6.2-2.4 1.2-4.7 3.2-6.6.2 3.3 3.2 5.6 3.2 10.1 0 4-2.7 7.4-6.5 7.4z"/>'),
  rw: sv('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4.5v3.8h3.8"/>'), ff: sv('<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M20 4.5v3.8h-3.8"/>'),
  grip: sv('<path d="M5 9h14M5 15h14"/>'), del: sv('<path d="M9 6h11v12H9l-5.5-6z"/><path d="M12 9.5l5 5M17 9.5l-5 5"/>'),
  sig: '<svg class="sb-i" viewBox="0 0 18 12" aria-hidden="true"><rect y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" width="3" height="12" rx=".8"/></svg>',
  bat: '<svg class="sb-b" viewBox="0 0 27 13" aria-hidden="true"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.2"/><path d="M25 4.5v4c.8-.3 1.5-1 1.5-2s-.7-1.7-1.5-2z" opacity=".5"/></svg>'
};
const nf = (n) => String(Math.round(n * 100) / 100).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const mmss = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.max(0, s) % 60).padStart(2, '0');
const mss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const zone = (r) => r === '0' ? 'f' : r === '1' || r === '2' ? 'n' : 'd';
const img = (p) => `style="background-image:url(img/${p}.jpg)"`;
const pl = (n) => n % 10 === 1 && n % 100 !== 11 ? 'подход' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 > 20) ? 'подхода' : 'подходов';

/* ---------- телефон ---------- */
class Phone {
  constructor(el, v, o = {}) {
    this.el = el; this.v = v; this.o = o; this.reset();
    if (o.set) o.set(this.s, this);
    this.render();
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b && el.contains(b)) { const [a, ...p] = b.dataset.a.split(':'); if (this[a]) this[a](...p.map(x => /^-?\d+$/.test(x) && a !== 'key' && a !== 'rir' ? +x : x)); } else if (this.s.menu != null) { this.s.menu = null; this.render(); } });
    el.addEventListener('scroll', (e) => this.onScroll(e.target), true);
    if (o.live) setInterval(() => this.tick(), 1000);
  }
  reset() { this.s = { pz: 15, tpS: 'n', tpA: false, ex: program(), t: 0, ae: 0, edit: null, ask: null, rest: null, sheet: null, menu: null, toast: null, speed: '1', play: false, vp: 0, per: 0, sel: 0, sc: 0 }; }
  /* данные */
  all() { return this.s.ex.flatMap(e => [...e.warm, ...e.work]); }
  ton() { return this.all().filter(x => x.done).reduce((a, x) => a + x.w * x.r, 0); }
  cur() {
    const has = (e) => e.work.some(x => !x.done), ex = this.s.ex;
    let e = ex[this.s.ae] && has(ex[this.s.ae]) ? this.s.ae : ex.findIndex(has);
    if (e < 0) return null;
    const wi = ex[e].open ? ex[e].warm.findIndex(x => !x.done) : -1;
    return wi >= 0 ? { e, k: 'warm', i: wi } : { e, k: 'work', i: ex[e].work.findIndex(x => !x.done) };
  }
  is(p, e, k, i) { return p && p.e === e && p.k === k && p.i === i; }
  /* действия */
  ck(e, k, i) {
    const x = this.s.ex[e][k][i]; this.s.ae = e; this.s.edit = null; this.s.menu = null;
    if (x.done) { x.done = false; x.rir = null; if (this.is(this.s.rest, e, k, i)) this.s.rest = null; return this.render(); }
    if (k === 'work' && x.rir == null) { this.s.ask = { e, k, i }; this.s.rest = null; return this.render('ask'); }
    this.finish(e, k, i);
  }
  finish(e, k, i) {
    const E = this.s.ex[e], x = E[k][i]; x.done = true; this.s.ask = null; this.s.edit = null;
    const left = E.work.some(q => !q.done), more = !!this.cur();
    /* между частями дроп-сета таймера нет, между частями отдых-паузы он короткий */
    const nx = E[k][i + 1], part = k === 'work' && x.tp && x.tp !== 'n' && nx && !nx.done && nx.tp === x.tp ? x.tp : null, sec = part === 'p' ? this.s.pz : E.rest;
    this.s.rest = more && part !== 'd' ? { e, k, i, left: sec, total: sec, p: part === 'p', z: k === 'work' && !part ? zone(x.rir) : null } : null;
    if (k === 'work' && !left) { this.s.toast = x.w; clearTimeout(this.tt); if (this.o.live) this.tt = setTimeout(() => { this.s.toast = null; this.render(); }, 4500); }
    this.render('cur');
  }
  rir(r) {
    const q = this.s.ask || this.s.edit; if (!q) return; const x = this.s.ex[q.e][q.k][q.i]; x.rir = r; this.s.err = false;
    if (this.s.ask) return this.finish(q.e, q.k, q.i);
    this.render();
  }
  ed(e, k, i, f) { this.s.ae = e; this.s.menu = null; this.s.ask = null; this.s.err = false; this.s.edit = { e, k, i, f, fresh: true, buf: null }; this.render('edit'); }
  put(f, val) {
    const q = this.s.edit, set = this.s.ex[q.e][q.k], old = set[q.i][f]; set[q.i][f] = val;
    for (let j = q.i + 1; j < set.length; j++) if (!set[j].done && set[j][f] === old) set[j][f] = val;
  }
  key(c) {
    const q = this.s.edit; let b = q.buf == null ? '' : q.buf;
    if (q.fresh) { b = c === '<' ? String(this.s.ex[q.e][q.k][q.i][q.f]).replace('.', ',') : ''; q.fresh = false; }
    if (c === '<') b = b.slice(0, -1); else if (c === ',') { if (q.f === 'w' && b && !b.includes(',')) b += ','; } else if (b.length < 5) b += c;
    q.buf = b; this.put(q.f, parseFloat(b.replace(',', '.')) || 0); this.render();
  }
  nextf() { const q = this.s.edit; if (q.f === 'w') return this.ed(q.e, q.k, q.i, 'r'); this.saveSet(); }
  saveSet() { const q = this.s.edit, x = this.s.ex[q.e][q.k][q.i]; if (x.done) { this.s.edit = null; return this.render(); } if (q.k === 'work' && x.rir == null) { this.s.err = true; return this.render(); } this.finish(q.e, q.k, q.i); }
  step(f, d) { const q = this.s.edit, x = this.s.ex[q.e][q.k][q.i]; this.put(f, Math.max(0, x[f] + (f === 'w' ? d * 2.5 : d))); q.buf = null; q.fresh = true; this.render(); }
  closeEdit() { this.s.edit = null; this.s.ask = null; this.render(); }
  /* тип подхода */
  setTp(e, list, t) {
    const E = this.s.ex[e], W = E.work; list.forEach(i => { if (!W[i].done) { if (W[i].tp === 'd' && t !== 'd' && W[i].low) { W[i].w = W[i].low; } W[i].low = null; W[i].tp = t; } });
    if (t === 'd') W.forEach((x, i) => { const b = W[i - 1]; if (!x.done && x.tp === 'd' && b && b.tp === 'd' && x.w >= b.w) { x.low = x.w; x.w = Math.max(2.5, Math.round(b.w * .8 / 2.5) * 2.5); } });
  }
  tp(e, i, t) { this.s.ae = e; this.setTp(e, [i], t); this.render(); }
  openTp(e, i) { this.s.edit = null; this.s.ask = null; this.s.menu = null; this.s.back = null; this.s.tpS = this.s.ex[e].work[i].tp || 'n'; this.s.tpA = false; this.s.sheet = { t: 'tp', e, i }; this.render(); }
  tpPick(t) { this.s.tpS = t; this.render(); }
  tpAll() { this.s.tpA = !this.s.tpA; this.render(); }
  pzBy(d) { this.s.pz = Math.max(10, Math.min(20, this.s.pz + d)); this.render(); }
  tpSave() { const q = this.s.sheet; this.setTp(q.e, this.s.tpA ? this.s.ex[q.e].work.map((_, i) => i) : [q.i], this.s.tpS); this.shut(); }
  warm(e) { this.s.ex[e].open = !this.s.ex[e].open; this.s.ae = e; this.render(); }
  addSet(e, k) { const a = this.s.ex[e][k], l = a[a.length - 1]; a.push({ w: l.w, r: l.r, done: false, rir: null, tp: 'n' }); this.render(); }
  restBy(d) { const r = this.s.rest; r.left = Math.max(1, r.left + d); r.total = Math.max(r.total, r.left); this.render(); }
  restX() { this.s.rest = null; this.render(); }
  restSet(e) { const a = [60, 90, 120, 180], E = this.s.ex[e]; E.rest = a[(a.indexOf(E.rest) + 1) % a.length]; this.render(); }
  openMenu(e) { this.s.menu = this.s.menu === e ? null : e; this.render(); }
  open(t, e) { this.s.back = t === 'what' ? this.s.sheet : null; this.s.sheet = { t, e: e == null ? (this.s.sheet ? this.s.sheet.e : 0) : e }; this.s.menu = null; if (t === 'repl') this.s.sel = 0; this.render(); }
  shut() { this.s.sheet = this.s.back || null; this.s.back = null; this.s.play = false; this.render(); }
  setSpeed(x) { this.s.speed = x; this.render(); }
  toggle() { this.s.play = !this.s.play; this.render(); }
  setPer(i) { this.s.per = i; this.render(); }
  pick(i) { this.s.sel = i; this.render(); }
  doRepl() { const E = this.s.ex[this.s.sheet.e], r = T.replL[this.s.sel]; E.n = r[0]; E.p = r[1]; this.shut(); }
  doNote() { this.s.ex[this.s.sheet.e].note = this.el.querySelector('textarea').value.trim(); this.shut(); }
  jump(e) { this.s.sheet = null; this.render(); this.to(e, true); }
  go() { const c = this.cur(); if (c) { this.reveal(`[data-row="${c.e}-${c.k}-${c.i}"]`, true); } }
  end() { this.s.sheet = { t: 'sum' }; this.s.rest = null; this.s.ask = null; this.s.edit = null; this.render(); }
  again() { this.reset(); this.render(); }
  hideToast() { this.s.toast = null; this.render(); }
  tick() {
    const s = this.s; if (!this.el.offsetParent || (s.sheet && s.sheet.t === 'sum')) return; s.t++;
    this.el.querySelectorAll('[data-t]').forEach(n => { n.textContent = mmss(s.t); });
    if (s.play) { s.vp = (s.vp + parseFloat(s.speed) * 10) % 100; const b = this.el.querySelector('[data-vp]'); if (b) b.style.width = s.vp + '%'; }
    if (s.rest) { s.rest.left--; if (s.rest.left <= 0) { s.rest = null; return this.render(); }
      this.el.querySelectorAll('[data-r]').forEach(n => { n.textContent = mmss(s.rest.left); }); this.el.querySelectorAll('[data-rw]').forEach(n => { n.style.width = 100 * s.rest.left / s.rest.total + '%'; }); }
  }
  /* прокрутка */
  onScroll(sc) {
    if (!sc.classList || !sc.classList.contains('scr')) return; this.s.sc = sc.scrollTop; this.el.classList.toggle('mini', sc.scrollTop > 28);
    if (this.v === 2) { let c = 0; const top = sc.getBoundingClientRect().top + 230; sc.querySelectorAll('.exs').forEach((n, i) => { if (n.getBoundingClientRect().top < top) c = i; }); if (sc.scrollTop + sc.clientHeight > sc.scrollHeight - 30) c = this.s.ex.length - 1; this.el.querySelectorAll('.th').forEach((n, i) => n.classList.toggle('on', i === c)); }
  }
  to(e, sm) { const sc = this.el.querySelector('.scr'), n = sc.querySelectorAll('.exs')[e]; sc.scrollTo({ top: n.offsetTop - (this.v === 2 ? 204 : 130), behavior: sm ? 'smooth' : 'auto' }); }
  reveal(sel, sm) {
    const sc = this.el.querySelector('.scr'), n = sc && sc.querySelector(sel); if (!n) return;
    const a = sc.getBoundingClientRect(), b = n.getBoundingClientRect(), bot = this.el.querySelector('.dock'), top = this.v === 2 ? 190 : 126, low = bot ? bot.offsetHeight : 40, k = a.height / sc.offsetHeight || 1;
    const y = (b.top - a.top) / k, h = b.height / k;
    if (y < top + 8 || y + h > sc.offsetHeight - low - 16) sc.scrollTo({ top: sc.scrollTop + y - top - Math.max(20, (sc.offsetHeight - low - top) / 2 - h), behavior: sm ? 'smooth' : 'auto' });
  }
  /* сборка */
  render(foc) {
    const s = this.s, old = this.el.querySelector('.scr'), keep = old ? old.scrollTop : s.sc, key = s.sheet ? s.sheet.t : s.edit ? 'edit' : s.ask ? 'ask' : '';
    const v = this.v, sum = s.sheet && s.sheet.t === 'sum';
    this.el.className = `ph v${v}${this.o.tall ? ' tall' : ''}${keep > 28 && !sum ? ' mini' : ''}${key && key !== this.k ? ' fresh' : ''}`; this.k = key;
    const bar = `<div class="sbar"><b>9:41</b><span>${I.sig}${I.bat}</span></div>`;
    if (sum) { this.el.innerHTML = bar + this.summary() + '<i class="home"></i>'; return; }
    const list = s.ex.map((e, i) => v === 1 ? this.card(e, i) : this.sect(e, i)).join('');
    const foot = `<div class="fin"><button type="button" class="btn o" data-a="end">${T.end}</button><button type="button" class="btn t" data-a="again">${T.cancel}</button></div>`;
    this.el.innerHTML = `${bar}${v === 1 ? this.head1() : this.head2()}<div class="scr">${list}${foot}</div>${this.dock()}${this.toast()}${this.sheet()}<i class="home"></i>`;
    const sc = this.el.querySelector('.scr'); if (!this.o.tall) sc.scrollTop = keep;
    if (foc === 'edit' && s.edit) this.reveal(`[data-row="${s.edit.e}-${s.edit.k}-${s.edit.i}"]`);
    if (foc === 'ask' && s.ask) this.reveal(`[data-row="${s.ask.e}-${s.ask.k}-${s.ask.i}"]`);
    if (foc === 'cur') { const c = this.cur(); if (c) this.reveal(`[data-row="${c.e}-${c.k}-${c.i}"]`, true); }
    if (v === 2) { if (this.o.tall) this.el.querySelector('.th').classList.add('on'); else this.onScroll(sc); }
  }
  segs() { return `<div class="segs">${this.s.ex.map(e => `<i><b style="width:${100 * e.work.filter(x => x.done).length / e.work.length}%"></b></i>`).join('')}</div>`; }
  head1() {
    const a = this.all(), d = a.filter(x => x.done).length;
    return `<header class="hd"><div class="hd-r"><button type="button" class="ib" aria-label="Назад">${I.back}</button><div class="hd-t"><b>${T.title}</b><small><span data-t>${mmss(this.s.t)}</span> · ${nf(this.ton())} кг · ${d} из ${a.length}</small></div><button type="button" class="ib w" data-a="open:list">${I.list}<span>${T.exs}</span></button></div>
      <div class="hd-s"><div><small>Время</small><b data-t>${mmss(this.s.t)}</b></div><div><small>Тоннаж</small><b>${nf(this.ton())} кг</b></div><div><small>Подходы</small><b>${d} из ${a.length}</b></div></div>${this.segs()}</header>`;
  }
  head2() {
    return `<header class="hd"><div class="hd-r"><button type="button" class="ib" aria-label="Назад">${I.back}</button><div class="hd-t"><b>${T.title}</b></div><span class="tm">${I.clock}<b data-t>${mmss(this.s.t)}</b></span></div>
      <div class="ths">${this.s.ex.map((e, i) => { const ok = e.work.every(x => x.done); return `<button type="button" class="th${ok ? ' ok' : ''}" data-a="jump:${i}" aria-label="${e.n}"><span class="th-p" ${img(e.p)}>${ok ? `<i>${I.check}</i>` : ''}</span><span class="th-s">${e.work.map(x => `<i class="${x.done ? 'd' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div></header>`;
  }
  val(x, f, e, k, i) { const q = this.s.edit; return this.is(q, e, k, i) && q.f === f && q.buf != null ? (q.buf || '') : nf(x[f]); }
  row(x, e, k, i) {
    const c = this.is(this.cur(), e, k, i), q = this.s.edit, ask = this.is(this.s.ask, e, k, i), id = `${e}:${k}:${i}`, on = (f) => this.v === 1 && this.is(q, e, k, i) && q.f === f ? ' on' : '';
    const cls = `row${x.done ? ' done' : c || ask ? ' cur' : ''}${this.is(q, e, k, i) || ask ? ' act' : ''}`;
    const chk = `<button type="button" class="ck" data-a="ck:${id}" aria-label="Готово">${I.check}</button>`;
    const no = k !== 'work' ? `<i class="no">${i + 1}</i>` : `<button type="button" class="no tpb${LET[x.tp] ? ' t' : ''}" ${x.done ? 'disabled' : `data-a="openTp:${e}:${i}"`} aria-label="${T.tp}: ${T.tps[x.tp || 'n'][0]}">${LET[x.tp] || i + 1}${x.done ? '' : I.chev}</button>`;
    const tps = k === 'work' && c && !ask && !x.done ? `<div class="tps">${Object.keys(T.tps).map(t => `<button type="button" class="${(x.tp || 'n') === t ? 'on' : ''}" data-a="tp:${e}:${i}:${t}">${T.tps[t][0]}</button>`).join('')}<button type="button" class="q" data-a="openTp:${e}:${i}" aria-label="${T.tp}">?</button></div>` : '';
    if (this.v === 1) return `<div class="${cls}" data-row="${e}-${k}-${i}">${no}<button type="button" class="f${on('w')}" data-a="ed:${id}:w"><b>${this.val(x, 'w', e, k, i)}</b><small>${T.kg}</small></button><button type="button" class="f${on('r')}" data-a="ed:${id}:r"><b>${this.val(x, 'r', e, k, i)}</b><small>${T.reps}</small>${x.rir != null ? `<em class="r-${zone(x.rir)}">RIR ${x.rir}</em>` : ''}</button>${chk}${tps}</div>`;
    const ri = ask ? `<div class="inl"><small>${T.rir}</small>${this.chips(null)}</div>` : '';
    const rs = this.is(this.s.rest, e, k, i) ? `<div class="rin"><i data-rw style="width:${100 * this.s.rest.left / this.s.rest.total}%"></i><span>${this.s.rest.p ? T.pause : T.restL}</span><b data-r>${mmss(this.s.rest.left)}</b><button type="button" data-a="restBy:${this.s.rest.p ? -5 : -15}">−${this.s.rest.p ? 5 : 15}</button><button type="button" data-a="restBy:${this.s.rest.p ? 5 : 15}">+${this.s.rest.p ? 5 : 15}</button><button type="button" class="rx" data-a="restX" aria-label="Закрыть">${I.x}</button></div>` : '';
    return `<div class="${cls}" data-row="${e}-${k}-${i}"><div class="rw">${no}<button type="button" class="f" data-a="ed:${id}:w"><b>${nf(x.w)}</b></button><button type="button" class="f" data-a="ed:${id}:r"><b>${nf(x.r)}</b>${x.rir != null ? `<em class="r-${zone(x.rir)}">RIR ${x.rir}</em>` : ''}</button>${chk}</div>${tps}${ri}</div>${rs}`;
  }
  chips(sel) { return `<div class="chs">${T.rirOpts.map(o => `<button type="button" class="${sel === o ? 'on' : ''}" data-a="rir:${o}">${o}</button>`).join('')}</div>`; }
  warmBlock(e, i) {
    if (!e.warm.length) return ''; const d = e.warm.filter(x => x.done).length;
    return `<div class="wm${e.open ? ' op' : ''}"><button type="button" class="wm-h" data-a="warm:${i}"><span>${T.warm}</span><em class="${d === e.warm.length ? 'ok' : ''}">${d} из ${e.warm.length}</em>${I.chev}</button>${e.open ? `<div class="rows">${e.warm.map((x, j) => this.row(x, i, 'warm', j)).join('')}</div>` : ''}</div>`;
  }
  foot(e, i) { return `<div class="cf"><button type="button" data-a="addSet:${i}:work">${I.plus}<span>Подход</span></button><button type="button" data-a="restSet:${i}">${I.clock}<span>Отдых ${mss(e.rest)}</span></button></div>`; }
  prev(e) { return `<p class="pv">${T.prev}: <b>${nf(e.prev.w)} кг × ${e.prev.r}</b></p>`; }
  card(e, i) {
    const m = this.s.menu === i ? `<div class="menu"><button type="button" data-a="open:tech:${i}">${I.tech}${T.tech}</button><button type="button" data-a="open:hist:${i}">${I.hist}${T.hist}</button><button type="button" data-a="open:repl:${i}">${I.swap}${T.repl}</button><button type="button" data-a="open:note:${i}">${I.note}${T.comm}</button></div>` : '';
    return `<section class="exs card"><div class="ch"><button type="button" class="pic" data-a="open:tech:${i}" aria-label="${T.tech}" ${img(e.p)}><i>${I.play}</i></button><div class="ch-t"><h3>${e.n}</h3><p>${e.m}</p></div><button type="button" class="ib s" data-a="openMenu:${i}" aria-label="Меню">${I.dots}</button>${m}</div>
      <div class="cb">${e.note ? `<p class="nt">${I.note}<span></span></p>`.replace('<span></span>', `<span>${e.note.replace(/[<>&]/g, '')}</span>`) : ''}${this.warmBlock(e, i)}${this.prev(e)}<div class="rows">${e.work.map((x, j) => this.row(x, i, 'work', j)).join('')}</div></div>${this.foot(e, i)}</section>`;
  }
  sect(e, i) {
    return `<section class="exs sc2"><div class="s2h"><div><h3>${e.n}</h3><p>${e.m}</p>${this.prev(e)}</div><button type="button" class="pic" data-a="open:tech:${i}" aria-label="${T.tech}" ${img(e.p)}></button></div>
      <div class="tb2"><button type="button" data-a="open:tech:${i}">${T.tech}</button><button type="button" data-a="open:hist:${i}">${T.hist}</button><button type="button" data-a="open:repl:${i}">${T.replBtn}</button></div>
      <div class="tbl">${this.warmBlock(e, i)}<div class="cap"><span>№</span><span>${T.weight}, кг</span><span>${T.repsL}</span></div><div class="rows">${e.work.map((x, j) => this.row(x, i, 'work', j)).join('')}</div>${this.foot(e, i)}</div></section>`;
  }
  dock() {
    const s = this.s, q = s.edit; if (this.o.tall) return '';
    if (this.v === 1) {
      if (q) {
        const x = s.ex[q.e][q.k][q.i], E = s.ex[q.e];
        const top = q.k === 'work' && q.f === 'r' ? `<div class="kb-t${s.err ? ' er' : ''}"><button type="button" class="wh" data-a="open:what">${s.err ? T.err : T.rir}</button>${this.chips(x.rir)}</div>` : `<div class="kb-t p">${this.prev(E)}${q.f === 'w' ? `<button type="button" data-a="step:w:-1">−2,5</button><button type="button" data-a="step:w:1">+2,5</button>` : ''}</div>`;
        return `<div class="dock kb">${top}<div class="keys">${['1', '2', '3', '<', '4', '5', '6', 'v', '7', '8', '9', 'ok', q.f === 'w' ? ',' : '', '0', ''].map(c => c === '' ? '<i></i>' : c === '<' ? `<button type="button" class="g" data-a="key:<" aria-label="Стереть">${I.del}</button>` : c === 'v' ? `<button type="button" class="g" data-a="closeEdit" aria-label="Скрыть">${I.chev}</button>` : c === 'ok' ? `<button type="button" class="ok" data-a="nextf" aria-label="Дальше">${q.f === 'w' ? I.right : I.check}</button>` : `<button type="button" data-a="key:${c}">${c}</button>`).join('')}</div></div>`;
      }
      if (s.ask) return `<div class="dock askd"><div class="ask-h"><b>${T.rir}</b><button type="button" class="lk" data-a="open:what">${T.what}</button></div>${this.chips(null)}</div>`;
      if (s.rest) return `<div class="dock rest"><i class="rl"><b data-rw style="width:${100 * s.rest.left / s.rest.total}%"></b></i><div class="rr"><div><small>${s.rest.p ? T.pause : T.restL}</small><b class="rt" data-r>${mmss(s.rest.left)}</b></div><button type="button" data-a="restBy:${s.rest.p ? -5 : -15}">−${s.rest.p ? 5 : 15} сек</button><button type="button" data-a="restBy:${s.rest.p ? 5 : 15}">+${s.rest.p ? 5 : 15} сек</button><button type="button" class="ib" data-a="restX" aria-label="Закрыть">${I.x}</button></div>${s.rest.z ? `<p>${T.rirHint[s.rest.z]}</p>` : ''}</div>`;
      return '';
    }
    if (q) {
      const x = s.ex[q.e][q.k][q.i], st = (f, l, u) => `<div class="stp"><small>${l}</small><div><button type="button" data-a="step:${f}:-1" aria-label="Меньше">${I.minus}</button><b>${nf(x[f])}<small>${u}</small></b><button type="button" data-a="step:${f}:1" aria-label="Больше">${I.plus}</button></div></div>`;
      return `<div class="dock pan"><i class="grab"></i><div class="sh-h"><h3>${q.k === 'work' ? T.workN : T.warmN} ${q.i + 1}</h3><button type="button" class="ib" data-a="closeEdit" aria-label="Закрыть">${I.x}</button></div>${st('w', T.weight, T.kg)}${st('r', T.repsL, T.reps)}${q.k === 'work' ? `<div class="ask-h${s.err ? ' er' : ''}"><b>${s.err ? T.err : T.rir}</b>${s.err ? '' : `<button type="button" class="lk" data-a="open:what">${T.what}</button>`}</div>${this.chips(x.rir)}` : ''}<button type="button" class="btn o" data-a="saveSet">${T.save}</button></div>`;
    }
    const a = this.all(), d = a.filter(x => x.done).length;
    return `<div class="dock bar"><div class="bar-in"><div><b>${nf(this.ton())} кг</b><small>${d} из ${a.length} подходов</small></div>${this.cur() ? `<button type="button" data-a="go">${T.next}</button>` : `<button type="button" data-a="end">${T.end}</button>`}</div></div>`;
  }
  toast() { return this.s.toast == null ? '' : `<button type="button" class="toast" data-a="hideToast"><span></span><div><b>${T.dino}</b><small>${T.dinoP(nf(this.s.toast))}</small></div></button>`; }
  /* шторки */
  sheet() {
    const s = this.s, q = s.sheet; if (!q || this.o.tall) return ''; const E = s.ex[q.e || 0];
    const wrap = (t, b, cls = '') => `<div class="dim" data-a="shut"></div><div class="sh ${cls}"><i class="grab"></i><div class="sh-h"><h3>${t}</h3><button type="button" class="ib" data-a="shut" aria-label="Закрыть">${I.x}</button></div>${b}</div>`;
    if (q.t === 'what') return wrap(T.what, `<p class="p">${T.whatP}</p><div class="wo">${T.whatO.map(o => `<div><b>${o[0]}</b><span>${o[1]}</span></div>`).join('')}</div><p class="tip">${T.whatTip}</p><button type="button" class="btn o" data-a="shut">${T.ok}</button>`);
    if (q.t === 'tp') return wrap(T.tp, `<p class="sub">${E.n}, ${T.workN.toLowerCase()} ${q.i + 1}</p><button type="button" class="tpa" data-a="tpAll" role="switch" aria-checked="${s.tpA}">${T.tpAll}<i class="${s.tpA ? 'on' : ''}"></i></button>${Object.keys(T.tps).map(t => { const o = T.tps[t], on = s.tpS === t; return `<div class="tpo${on ? ' on' : ''}"><button type="button" data-a="tpPick:${t}"><i class="no">${LET[t] || q.i + 1}</i><span><b>${o[0]}</b><small>${o[1]}</small></span><em></em></button>${on ? `<p>${o[2]}</p>${t === 'p' ? `<div class="tpz"><span>${T.pz}</span><button type="button" data-a="pzBy:-5" aria-label="Меньше">${I.minus}</button><b>${s.pz} сек</b><button type="button" data-a="pzBy:5" aria-label="Больше">${I.plus}</button></div>` : ''}` : ''}</div>`; }).join('')}<button type="button" class="btn o" data-a="tpSave">${T.save}</button>`);
    if (q.t === 'repl') return wrap(T.repl, `<div class="rl2">${T.replL.map((r, i) => `<button type="button" class="ri${s.sel === i ? ' on' : ''}" data-a="pick:${i}"><span ${img(r[1])}></span><div><b>${r[0]}</b><small>${i ? 'Ягодицы' : T.replTag}</small></div><i></i></button>`).join('')}</div><button type="button" class="btn o${s.sel ? '' : ' off'}" ${s.sel ? 'data-a="doRepl"' : 'disabled'}>${T.replBtn}</button>`);
    if (q.t === 'note') return wrap(T.comm, `<p class="p">${T.commP}</p><textarea placeholder="${T.commH}" maxlength="400">${E.note}</textarea><button type="button" class="btn o" data-a="doNote">${T.add}</button>`);
    if (q.t === 'list') return wrap(T.exs, `<div class="rl2">${s.ex.map((e, i) => { const d = e.work.filter(x => x.done).length; return `<button type="button" class="ri" data-a="jump:${i}"><span ${img(e.p)}></span><div><b>${e.n}</b><small>${d} из ${e.work.length} подходов</small></div>${d === e.work.length ? `<em>${I.check}</em>` : I.right}</button>`; }).join('')}</div>`);
    const tabs = `<div class="tb2 two"><button type="button" class="${q.t === 'tech' ? 'on' : ''}" data-a="open:tech:${q.e}">${T.tech}</button><button type="button" class="${q.t === 'hist' ? 'on' : ''}" data-a="open:hist:${q.e}">${T.hist}</button></div>`;
    const spd = `<div class="spd">${['0.5', '1', '1.5', '2'].map(x => `<button type="button" class="${s.speed === x ? 'on' : ''}" data-a="setSpeed:${x}">${x.replace('.', ',')}×</button>`).join('')}</div>`;
    const ctl = `<div class="vc"><i>${I.rw}</i><button type="button" data-a="toggle" aria-label="Играть">${s.play ? I.pause : I.play}</button><i>${I.ff}</i></div>`;
    const pr = `<div class="vp"><i data-vp style="width:${s.vp || 0}%"></i></div>`;
    if (q.t === 'tech' && this.v === 1) return wrap(E.n, `${tabs}<div class="shs"><div class="vid" ${img('tech')}>${ctl}${pr}</div><div class="sp-r"><span>Скорость</span>${spd}</div><p class="p">${T.caption}</p>${this.muscles()}</div>`, 'full');
    if (q.t === 'tech') return `<div class="fv" ${img('tech')}><div class="fv-h"><button type="button" class="ib" data-a="shut" aria-label="Закрыть">${I.x}</button></div><div class="fv-b"><h3>${E.n}</h3><p>${T.caption}</p>${pr}${ctl}${spd}</div></div>`;
    return wrap(E.n, `${this.v === 1 ? tabs : `<p class="sub">${T.hist}</p>`}<div class="shs">${this.history()}</div>`, 'full');
  }
  muscles() {
    return `<div class="mus"><h4>${T.muscles}</h4><div class="mus-b"><ul>${T.mus.map((m, i) => `<li><span>${m[0]}<b>${m[1]}%</b></span><i><b style="width:${m[1]}%" class="${i ? '' : 'o'}"></b></i></li>`).join('')}</ul><div class="body"><img src="img/m-back_body.png" alt=""><i class="g1"></i><i class="g2"></i><i class="g3"></i><img src="img/m-back_lines.png" alt=""></div></div></div>`;
  }
  history() {
    const s = this.s, h = [38, 92, 64, 70, 48, 76, 100], per = `<div class="per">${T.per.map((p, i) => `<button type="button" class="${s.per === i ? 'on' : ''}" data-a="setPer:${i}">${p}</button>`).join('')}</div>`;
    const x = (i) => 14 + i * (292 / 6), y = (v) => 108 - v * .92;
    const chart = this.v === 1 ? `<svg class="ch1" viewBox="0 0 320 120"><path class="gl" d="M0 16H320M0 62H320M0 108H320"/><polyline points="${h.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ')}"/>${h.map((v, i) => `<circle class="${i === 6 ? 'l' : ''}" cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="${i === 6 ? 6 : 3.5}"/>`).join('')}</svg>` : `<div class="ch2">${h.map((v, i) => `<i class="${i === 6 ? 'l' : ''}" style="height:${v}%"></i>`).join('')}</div>`;
    const st = `<div class="${this.v === 1 ? 'st4' : 'stl'}">${T.stats.map(a => `<div><small>${a[0]}</small><b>${a[1]}</b></div>`).join('')}</div>`;
    const rows = (t) => `<div class="hr"><b>${t}</b>${[1, 2, 3].map(n => `<div><i>${n}</i><span>15 кг</span><span>10 раз</span></div>`).join('')}</div>`;
    return `${per}<div class="pl"><h4>${T.ton}</h4><p class="kpi"><b>400 кг</b><em>+33% к прошлой</em></p>${chart}<div class="xl">${T.days.map(d => `<span>${d}</span>`).join('')}</div></div>${st}
      <div class="pl"><h4>${T.close}</h4><div class="zb"><i class="zf" style="flex:10"></i><i class="zn" style="flex:77"></i><i class="zd" style="flex:13"></i></div><ul class="zl">${T.zones.map((z, i) => `<li><i class="${['zf', 'zn', 'zd'][i]}"></i>${z}<b>${T.zc[i]}</b></li>`).join('')}</ul><p class="p"><b>${T.zt}</b> ${T.zp}</p></div>
      <div class="pl cy"><small>${T.cyc}</small><b>${T.cycV}</b></div><div class="dt"><b>30 мая</b></div>${rows(T.warm)}${rows(T.work)}<div class="st4 two">${T.sum.map(a => `<div><small>${a[1]}</small><b>${a[0]}</b></div>`).join('')}</div>`;
  }
  summary() {
    const ex = this.s.ex.filter(e => e.work.some(x => x.done)), w = ex.flatMap(e => e.work.filter(x => x.done)), z = { f: 0, n: 0, d: 0 }; w.forEach(x => { if (x.rir != null) z[zone(x.rir)]++; });
    const n = w.length || 1, k = z.f / n > .5 ? 'fail' : z.d / n >= .3 ? 'far' : 'ok', F = T.fin[k], all = this.all().filter(x => x.done);
    const st = [['Упражнений', ex.length], ['Подходов', all.length], ['Повторений', all.reduce((a, x) => a + x.r, 0)], ['Тоннаж', nf(this.ton()) + ' кг']];
    return `<div class="scr sumr"><h2>${T.sumT}</h2><div class="pl hero"><b>${F[0]}</b><p>${F[1]}</p></div><div class="st4">${st.map(a => `<div><small>${a[0]}</small><b>${a[1]}</b></div>`).join('')}</div>
      <div class="pl"><h4>${T.close}</h4><div class="zb"><i class="zf" style="flex:${z.f}"></i><i class="zn" style="flex:${z.n}"></i><i class="zd" style="flex:${z.d}"></i></div><ul class="zl">${T.zones.map((q, i) => { const c = z[['f', 'n', 'd'][i]]; return `<li><i class="${['zf', 'zn', 'zd'][i]}"></i>${q}<b>${c} ${pl(c)}</b></li>`; }).join('')}</ul></div>
      <div class="pl ld"><em>${F[2]}</em><small>${T.load}</small><b>${F[3]}</b><p>${F[4]}</p></div>
      <h4 class="eh">${T.exs}</h4><div class="exl">${ex.map(e => { const d = e.work.filter(x => x.done); return `<div><span ${img(e.p)}></span><div><b>${e.n}</b><small>${d.length} ${pl(d.length)} · ${d.reduce((a, x) => a + x.r, 0)} раз · ${nf(Math.max(...d.map(x => x.w)))} кг</small></div></div>`; }).join('')}</div>
      <button type="button" class="btn o">${T.share}</button><button type="button" class="btn b" data-a="again">${T.done}</button></div>`;
  }
}

/* ---------- витрина ---------- */
const did = (s, e, n, r = ['2', '1', '1', '0']) => s.ex[e].work.slice(0, n).forEach((x, i) => { x.done = true; x.rir = r[i]; });
const SHOW = [
  { v: 1, name: 'Карточки', desc: 'Каждое упражнение — своя карточка. Ввод с клавиатуры, отдых — в панели внизу, действия с упражнением — под кнопкой с точками.', items: [
    ['Весь экран целиком', { tall: true, set: s => { s.t = 312; did(s, 0, 1); } }],
    ['Подводящие подходы раскрыты', { set: s => { s.t = 74; s.ex[0].open = true; s.ex[0].warm[0].done = true; } }],
    ['Тип подхода', { set: s => { s.t = 262; s.sheet = { t: 'tp', e: 0, i: 0 }; s.tpS = 'd'; s.tpA = true; } }],
    ['Дроп-сет, без таймера', { set: (s, p) => { s.t = 318; p.setTp(0, [0, 1, 2], 'd'); did(s, 0, 1); } }],
    ['Отдых-пауза, 15 секунд', { set: (s, p) => { s.t = 318; p.setTp(0, [0, 1, 2], 'p'); did(s, 0, 1); s.rest = { e: 0, k: 'work', i: 0, left: 12, total: 15, p: true, z: null }; } }],
    ['Ввод веса', { set: s => { s.t = 262; s.edit = { e: 0, k: 'work', i: 0, f: 'w', fresh: true, buf: null }; } }],
    ['Повторения и RIR', { set: s => { s.t = 268; s.ex[0].work[0].rir = '2'; s.edit = { e: 0, k: 'work', i: 0, f: 'r', fresh: true, buf: null }; } }],
    ['Отдых после подхода', { set: s => { s.t = 318; did(s, 0, 1); s.rest = { e: 0, k: 'work', i: 0, left: 72, total: 90, z: 'n' }; } }],
    ['Упражнение закончено', { set: s => { s.t = 742; did(s, 0, 3); s.toast = 15; s.sc = 46; s.ae = 1; } }],
    ['Меню упражнения', { set: s => { s.t = 318; did(s, 0, 1); s.menu = 0; } }],
    ['Список упражнений', { set: s => { s.t = 1120; did(s, 0, 3); did(s, 1, 2); s.sheet = { t: 'list' }; } }],
    ['Техника, скорость видео', { set: s => { s.sheet = { t: 'tech', e: 0 }; s.vp = 34; s.speed = '0.5'; } }],
    ['История', { set: s => { s.sheet = { t: 'hist', e: 0 }; } }]
  ] },
  { v: 2, name: 'Лента', desc: 'Сверху всегда видны все упражнения и сколько в них сделано. Подходы — таблицей, RIR и отдых открываются прямо под подходом.', items: [
    ['Весь экран целиком', { tall: true, set: s => { s.t = 312; did(s, 0, 1); } }],
    ['Подводящие подходы раскрыты', { set: s => { s.t = 74; s.ex[0].open = true; s.ex[0].warm[0].done = true; } }],
    ['Тип подхода', { set: s => { s.t = 262; s.sheet = { t: 'tp', e: 0, i: 0 }; s.tpS = 'd'; s.tpA = true; } }],
    ['Дроп-сет, без таймера', { set: (s, p) => { s.t = 318; p.setTp(0, [0, 1, 2], 'd'); did(s, 0, 1); } }],
    ['Отдых-пауза, 15 секунд', { set: (s, p) => { s.t = 318; p.setTp(0, [0, 1, 2], 'p'); did(s, 0, 1); s.rest = { e: 0, k: 'work', i: 0, left: 12, total: 15, p: true, z: null }; } }],
    ['RIR под подходом', { set: s => { s.t = 262; s.ask = { e: 0, k: 'work', i: 0 }; } }],
    ['Отдых под подходом', { set: s => { s.t = 318; did(s, 0, 1); s.rest = { e: 0, k: 'work', i: 0, left: 72, total: 90, z: 'n' }; } }],
    ['Вес и повторения', { set: s => { s.t = 330; did(s, 0, 1); s.edit = { e: 0, k: 'work', i: 1, f: 'w' }; s.ex[0].work[1].rir = '2'; } }],
    ['Следующие упражнения', { set: s => { s.t = 1120; did(s, 0, 3); did(s, 1, 2); s.ae = 1; }, to: 1 }],
    ['Техника, скорость видео', { set: s => { s.sheet = { t: 'tech', e: 0 }; s.vp = 34; s.speed = '0.5'; } }],
    ['История', { set: s => { s.sheet = { t: 'hist', e: 0 }; } }]
  ] },
  { v: 1, shared: true, name: 'Общие экраны', desc: 'Одинаковые для обоих вариантов.', items: [
    ['Заменить упражнение', { set: s => { s.sheet = { t: 'repl', e: 0 }; s.sel = 2; } }],
    ['Что такое RIR', { set: s => { s.sheet = { t: 'what', e: 0 }; } }],
    ['Комментарий', { set: s => { s.sheet = { t: 'note', e: 0 }; } }],
    ['Итоги тренировки', { set: s => { s.ex.forEach((e, i) => did(s, i, 4)); s.ex[0].warm.forEach(x => { x.done = true; }); s.sheet = { t: 'sum' }; } }]
  ] }
];
const app = document.getElementById('app');
/* варианты переключаются: виден один, второй собирается при первом открытии (прокрутку внутри телефона можно задать только видимому) */
const NODES = SHOW.map((g) => {
  const sec = document.createElement('section'); sec.className = 'var'; sec.id = g.shared ? 'obshee' : 'v' + g.v; sec.hidden = !g.shared;
  sec.innerHTML = `<div class="var-h"><h2>${g.shared ? g.name : `Вариант ${g.v}. ${g.name}`}</h2><p>${g.desc}</p></div><div class="strip"></div>`; app.append(sec);
  return { g, sec, phones: null };
});
function build(n) {
  const strip = n.sec.querySelector('.strip'); n.phones = [];
  (n.g.shared ? [] : [['Живой экран', { live: true }]]).concat(n.g.items).forEach(([cap, o]) => {
    const f = document.createElement('figure'); f.innerHTML = `<figcaption${o.live ? ' class="lv"' : ''}>${cap}</figcaption><div></div>`; strip.append(f);
    const p = new Phone(f.lastElementChild, n.g.v, o); if (o.to != null) p.to(o.to); n.phones.push(p);
  });
}
const sw = document.getElementById('sw');
sw.innerHTML = SHOW.filter(g => !g.shared).map(g => `<button type="button" role="tab" data-v="${g.v}"><b>${g.v}</b><span>${g.name}</span></button>`).join('');
function showVar(v) {
  const pos = NODES.map(n => n.phones ? n.phones.map(p => p.s.sc) : null);
  NODES.forEach((n, i) => {
    if (n.g.shared) return; const on = n.g.v === v; n.sec.hidden = !on; if (!on) return;
    if (!n.phones) return build(n);
    n.phones.forEach((p, j) => { const sc = p.el.querySelector('.scr'); if (sc && !p.o.tall) sc.scrollTop = pos[i][j]; });
  });
  sw.querySelectorAll('button').forEach(b => { const on = +b.dataset.v === v; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
}
sw.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return; showVar(+b.dataset.v); history.replaceState(null, '', '#' + b.dataset.v);
  const y = app.getBoundingClientRect().top - sw.offsetHeight - 24; if (y < 0) window.scrollBy(0, y);
});
build(NODES[2]);
showVar(location.hash === '#1' ? 1 : 2);
