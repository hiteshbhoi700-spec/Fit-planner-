'use strict';
/* ---------- डेटा ---------- */
const KEY = 'fitplan_v1';
const $ = s => document.querySelector(s);
const TD = new Date().toLocaleDateString('en-CA');
const ds = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.toLocaleDateString('en-CA'); };
const DAYS = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];

// c=कैलोरी, p=प्रोटीन(ग्रा), pr=अनुमानित कीमत ₹ (प्रति इकाई), s=बदलाव का कदम
const F = {
  egg:   { n: 'अंडा', u: 'पीस', s: 1, c: 78, p: 6, pr: 7, g: 'pro' },
  soya:  { n: 'सोया चंक्स (सूखे)', u: '×10 ग्रा', s: 1, c: 34, p: 5.2, pr: 1.2, g: 'pro' },
  flour: { n: 'आटा (अंडा पराठा के लिए)', u: 'रोटी-बराबर', s: 1, c: 100, p: 3, pr: 2, g: 'carb' },
  roti:  { n: 'रोटी', u: 'पीस', s: 1, c: 100, p: 3, pr: 2, g: 'carb' },
  rice:  { n: 'चावल', u: 'कटोरी', s: 1, c: 130, p: 2.7, pr: 5, g: 'carb' },
  ghee:  { n: 'देसी घी', u: 'चम्मच', s: 0.5, c: 45, p: 0, pr: 4, g: 'fat' },
  banana:{ n: 'केला', u: 'पीस', s: 1, c: 90, p: 1, pr: 5, g: 'fruit' },
  guava: { n: 'अमरूद (मध्यम)', u: 'पीस', s: 1, c: 70, p: 2.5, pr: 8, g: 'fruit' },
  apple: { n: 'सेब (छोटा)', u: 'पीस', s: 1, c: 80, p: 0.4, pr: 20, g: 'fruit' },
  milk:  { n: 'दूध', u: '×50 मिली', s: 1, c: 30, p: 1.7, pr: 3, g: 'milk' },
  curd:  { n: 'दही', u: '×50 ग्रा', s: 1, c: 30, p: 1.7, pr: 3, g: 'milk' },
  chana: { n: 'भुना चना', u: '×10 ग्रा', s: 1, c: 37, p: 2, pr: 1, g: 'snk' },
  peanut:{ n: 'मूंगफली', u: '×10 ग्रा', s: 1, c: 57, p: 2.6, pr: 1.2, g: 'snk' },
  dal:   { n: 'दाल', u: 'कटोरी', s: 1, c: 120, p: 7, pr: 8, g: 'dp' },
  rajma: { n: 'राजमा', u: 'कटोरी', s: 1, c: 140, p: 8, pr: 12, g: 'dp' },
  chole: { n: 'चना/छोले', u: 'कटोरी', s: 1, c: 150, p: 8, pr: 9, g: 'dp' },
  veg:   { n: 'मौसमी सब्ज़ी', u: 'कटोरी', s: 1, c: 80, p: 2, pr: 10, g: 'veg' }
};
const MEALS = [
  { k: 'post', n: 'वर्कआउट के बाद', ic: '🥚', hh: false },
  { k: 'bf', n: 'नाश्ता', ic: '🍌', hh: false },
  { k: 'snk', n: 'शाम का नाश्ता', ic: '🥜', hh: false },
  { k: 'lunch', n: 'दोपहर का खाना', ic: '🍛', hh: true },
  { k: 'dinner', n: 'रात का खाना', ic: '🍚', hh: true }
];
const PLAN = () => ({
  post: [{ f: 'egg', q: 2 }, { f: 'flour', q: 2 }, { f: 'ghee', q: 1 }],
  bf: [{ f: 'banana', q: 2 }, { f: 'milk', q: 5 }],
  snk: [{ f: 'chana', q: 5 }, { f: 'peanut', q: 3 }],
  lunch: [{ f: 'dal', q: 1 }, { f: 'rice', q: 1 }, { f: 'veg', q: 1 }, { f: 'roti', q: 2 }],
  dinner: [{ f: 'roti', q: 2 }, { f: 'dal', q: 1 }, { f: 'veg', q: 1 }, { f: 'curd', q: 2 }]
});
const EX = [
  { k: 'warm', n: 'वार्म-अप', m: 10, t: 'हल्की जॉगिंग, हाथ-पैर और कंधे घुमाएँ', e: 'जगह पर धीरे-धीरे चलें' },
  { k: 'squat', n: 'स्क्वाट्स', m: 10, t: 'पैर कंधे जितने खुले, पीठ सीधी, घुटने पंजों के ऊपर', e: 'कुर्सी पर बैठकर उठें; थोड़े-थोड़े सेट, बीच में आराम' },
  { k: 'push', n: 'पुश-अप्स', m: 10, t: 'शरीर सीधी रेखा में, कमर न झुकाएँ', e: 'घुटनों के बल या दीवार पर पुश-अप' },
  { k: 'lunge', n: 'लंजेस', m: 5, t: 'एक कदम आगे, पिछला घुटना ज़मीन की ओर', e: 'दीवार/कुर्सी का सहारा लें, छोटा कदम रखें' },
  { k: 'plank', n: 'प्लैंक', m: 5, t: 'कोहनी के बल, पेट कसकर, कमर सीधी', e: 'घुटनों के बल, 15-20 सेकंड रुकें और आराम करें' },
  { k: 'cardio', n: 'हल्का कार्डियो', m: 10, t: 'तेज़ चाल, रस्सी या जगह पर दौड़', e: 'सिर्फ़ तेज़ चाल से चलें' },
  { k: 'stretch', n: 'स्ट्रेचिंग', m: 10, t: 'हर स्ट्रेच 20-30 सेकंड, झटका न दें', e: 'सिर्फ़ आरामदायक हद तक खींचें' }
];
const CK = [['wo', 'कसरत पूरी की'], ['post', 'वर्कआउट के बाद का खाना खाया'], ['bf', 'नाश्ता किया'],
  ['lunch', 'दोपहर का खाना खाया'], ['dinner', 'रात का खाना खाया'], ['snk', 'शाम का नाश्ता किया'],
  ['water', 'पर्याप्त पानी पिया (8 गिलास)'], ['sleep', 'पर्याप्त नींद ली (7+ घंटे)']];

const fresh = () => ({
  profile: { w: 50, h: 155, age: '', sex: '', min: 60, budget: 100, rest: [0] },
  plan: PLAN(), prices: {}, days: {}, weights: [{ d: TD, w: 50 }]
});
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { S = fresh(); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const D = (d = TD) => S.days[d] || (S.days[d] = { chk: {}, ex: {}, water: 0, sleep: '' });
let tab = 'today', metric = 'wt', range = 7, R = null, timerId = null, showTips = {};

/* ---------- गणना ---------- */
const price = f => (S.prices[f] ?? F[f].pr);
const r1 = n => Math.round(n * 10) / 10;
function mt(k) {
  let c = 0, p = 0, r = 0;
  S.plan[k].forEach(i => { const f = F[i.f]; c += f.c * i.q; p += f.p * i.q; r += price(i.f) * i.q; });
  return { c: Math.round(c), p: r1(p), r: r1(r) };
}
const mins = e => Math.max(1, Math.round(e.m * S.profile.min / 60));
const isRest = (d = TD) => S.profile.rest.includes(new Date(d + 'T00:00').getDay()) && !D(d).force;
function stats(d) {
  const x = S.days[d] || { chk: {}, ex: {}, water: 0, sleep: '' };
  let prot = 0, spend = 0, cal = 0;
  MEALS.forEach(m => { if (x.chk[m.k]) { const t = mt(m.k); prot += t.p; cal += t.c; if (!m.hh) spend += t.r; } });
  const done = EX.filter(e => x.ex[e.k]).length;
  return { prot: r1(prot), spend: r1(spend), cal, wo: Math.round(done / EX.length * 100), water: x.water || 0, sleep: parseFloat(x.sleep) || 0, n: CK.filter(c => x.chk[c[0]]).length };
}
function targets() {
  const p = S.profile; if (!p.age) return null;
  const k = p.sex === 'm' ? 5 : p.sex === 'f' ? -161 : -78;
  const tdee = (10 * p.w + 6.25 * p.h - 5 * p.age + k) * 1.5;
  const adult = p.age >= 18;
  return { cal: Math.round((tdee + (adult ? 250 : 0)) / 10) * 10, pro: [Math.round(p.w * 1.2), Math.round(p.w * 1.6)], adult };
}
const bar = (v, mx, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.min(100, mx ? v / mx * 100 : 0)}%"></i></div>`;

/* ---------- व्यू ---------- */
function vToday() {
  const d = D(), t = targets(), s = stats(TD), b = S.profile.budget;
  let h = '';
  if (!t) h += `<div class="card warn"><h3>⚠️ पहले अपनी उम्र डालें</h3><p>उम्र के बिना कैलोरी और प्रोटीन का लक्ष्य नहीं बनता।</p><button class="btn" data-a="tab" data-t="me">प्रोफ़ाइल खोलें</button></div>`;
  else h += `<div class="card"><h3>आपका अनुमानित रोज़ का लक्ष्य</h3><div class="kpis"><div><b>~${t.cal}</b><small>कैलोरी</small></div><div><b>${t.pro[0]}–${t.pro[1]} ग्रा</b><small>प्रोटीन</small></div></div><p class="note">यह सिर्फ़ मोटा अनुमान है।${t.adult ? '' : ' आपकी उम्र 18 से कम है — डॉक्टर/कोच से सलाह लें।'}</p></div>`;
  h += `<div class="card"><div class="lbl"><b>आज की चेकलिस्ट</b><span>${s.n}/8</span></div>${bar(s.n, 8)}`;
  CK.forEach(c => h += `<label class="ck ${d.chk[c[0]] ? 'on' : ''}"><input type="checkbox" data-c="ck" data-k="${c[0]}" ${d.chk[c[0]] ? 'checked' : ''}><span>${c[1]}</span></label>`);
  h += `</div><div class="card"><div class="lbl"><span>🏋️ कसरत</span><b>${s.wo}%</b></div>${bar(s.wo, 100)}
  <div class="lbl"><span>🥚 प्रोटीन (खाया)</span><b>${s.prot} ग्रा</b></div>${bar(s.prot, t ? t.pro[1] : 80)}
  <div class="lbl"><span>💰 अतिरिक्त खर्च</span><b>₹${s.spend} / ₹${b}</b></div>${bar(s.spend, b, s.spend > b ? 'r' : '')}
  <small>बचा हुआ आज का बजट: ₹${r1(b - s.spend)}</small></div>
  <div class="card"><h3>💧 पानी</h3><div class="step" style="justify-content:space-between"><button data-a="water" data-d="-1">−</button><b style="font-size:22px">${d.water} / 8 गिलास</b><button data-a="water" data-d="1">+</button></div>${bar(d.water, 8)}
  <label class="f">😴 कल रात की नींद (घंटे)</label><input type="number" step="0.5" min="0" max="16" data-c="sleep" value="${d.sleep}" placeholder="जैसे 7.5"></div>`;
  return h;
}
function vDiet() {
  const b = S.profile.budget;
  let tot = 0, h = `<div class="card warn"><b>ध्यान दें</b><p class="note">कैलोरी, प्रोटीन और दाम अनुमानित हैं — शहर/मौसम के हिसाब से बदलते हैं। यह नमूना डाइट अकेले पूरा पोषण नहीं देती; घर का सामान्य खाना भी ज़रूरी है। कीमत पर टैप करके अपने इलाके का दाम डालें।</p></div>`;
  MEALS.forEach(m => { if (!m.hh) tot += mt(m.k).r; });
  tot = r1(tot);
  h += `<div class="card ${tot > b ? 'bad' : ''}"><div class="lbl"><b>तय किया गया अतिरिक्त खाना</b><b>₹${tot} / ₹${b}</b></div>${bar(tot, b, tot > b ? 'r' : '')}<small>${tot > b ? '⚠️ बजट से ज़्यादा है — मात्रा घटाएँ या सस्ता विकल्प चुनें।' : 'बजट के अंदर ✔'} (दोपहर/रात का घर का खाना बजट में नहीं गिना गया)</small></div>`;
  MEALS.forEach(m => {
    const t = mt(m.k), on = D().chk[m.k];
    h += `<div class="card"><h3>${m.ic} ${m.n} ${m.hh ? '<small>(घर का खाना)</small>' : ''}</h3>`;
    S.plan[m.k].forEach((i, ix) => {
      const f = F[i.f], opts = Object.keys(F).filter(k => F[k].g === f.g);
      h += `<div class="row"><select data-c="rep" data-m="${m.k}" data-i="${ix}">${opts.map(o => `<option value="${o}" ${o === i.f ? 'selected' : ''}>${F[o].n}</option>`).join('')}</select>
      <div class="step"><button data-a="q" data-m="${m.k}" data-i="${ix}" data-d="-1">−</button><b>${i.q}</b><button data-a="q" data-m="${m.k}" data-i="${ix}" data-d="1">+</button></div>
      <small>${f.u}</small><small>${Math.round(f.c * i.q)} कैलोरी · ${r1(f.p * i.q)} ग्रा</small>
      <span class="px" data-a="price" data-f="${i.f}">₹${price(i.f)}/${f.u}</span></div>`;
    });
    h += `<div class="tot"><span>🔥 ~${t.c} कैलोरी</span><span>💪 ~${t.p} ग्रा प्रोटीन</span><span>${m.hh ? 'घर का' : '₹' + t.r}</span></div>
    <button class="btn ${on ? '' : 'o'}" data-a="eat" data-m="${m.k}">${on ? '✔ खा लिया' : 'खाया? टैप करें'}</button></div>`;
  });
  return h + `<button class="btn o" data-a="resetPlan">डाइट प्लान शुरुआती करें</button>`;
}
function vWork() {
  const d = D(), s = stats(TD);
  let h = '';
  if (isRest(TD) && !R) {
    h += `<div class="card warn"><h3>😌 आज आराम का दिन है</h3><p>आराम से मांसपेशियाँ ठीक होती हैं और मज़बूत बनती हैं। खूब पानी पिएँ, भरपूर नींद लें, चाहें तो हल्की सैर करें।</p><button class="btn o" data-a="force">फिर भी हल्की कसरत करनी है</button></div>`;
    return h;
  }
  h += `<div class="card"><div class="lbl"><b>आज की कसरत</b><b>${s.wo}%</b></div>${bar(s.wo, 100)}`;
  if (R) {
    const e = EX[R.i];
    h += `<div class="timer"><h3>${e.n}</h3><div id="tm">--:--</div><div class="bar"><i id="tb" style="width:0"></i></div><p class="note">${e.t}</p>
    <div class="btns"><button class="btn" data-a="pause">${R.paused ? '▶ चालू करें' : '⏸ रोकें'}</button><button class="btn o" data-a="fin">✔ पूरा</button></div>
    <div class="btns"><button class="btn o" data-a="skip">⏭ छोड़ें</button><button class="btn d" data-a="pain">🛑 दर्द है, बंद करें</button></div></div>`;
  } else h += `<button class="btn" data-a="start">▶ वर्कआउट शुरू करें (${EX.reduce((a, e) => a + mins(e), 0)} मिनट)</button>`;
  h += `</div><div class="card">`;
  EX.forEach((e, i) => {
    const dn = d.ex[e.k];
    h += `<div class="ex ${dn ? 'done' : ''} ${R && R.i === i ? 'cur' : ''}"><input type="checkbox" class="chk" data-c="ex" data-k="${e.k}" ${dn ? 'checked' : ''}>
    <div style="flex:1"><div class="nm">${e.n} — ${mins(e)} मिनट</div><small>${e.t}</small>
    ${showTips[e.k] ? `<p style="color:var(--g)">🌱 शुरुआती के लिए: ${e.e}</p>` : ''}<a href="#" data-a="tip" data-k="${e.k}" style="color:var(--g);font-size:13px">${showTips[e.k] ? 'छुपाएँ' : 'आसान तरीका देखें'}</a></div></div>`;
  });
  return h + `</div><div class="card warn"><small>⚠️ दर्द, चक्कर या सांस फूलने पर तुरंत रुकें। हल्की थकान ठीक है, तेज़ दर्द नहीं। दर्द बना रहे तो डॉक्टर से मिलें।</small></div>`;
}
function vProg() {
  const p = S.profile, ws = S.weights.slice().sort((a, b) => a.d < b.d ? -1 : 1), last = ws[ws.length - 1];
  const wk = ws.filter(x => x.d <= ds(7)).pop(), ch = wk ? r1(last.w - wk.w) : null;
  const bmi = r1(p.w / ((p.h / 100) ** 2));
  const M = { wt: 'वज़न', wo: 'कसरत %', pr: 'प्रोटीन', sp: 'खर्च ₹', wa: 'पानी', sl: 'नींद' };
  let h = `<div class="card"><div class="kpis"><div><b>${last.w} किग्रा</b><small>वर्तमान वज़न</small></div><div><b>${p.h} सेमी</b><small>ऊँचाई</small></div>
  <div><b>${ch === null ? '—' : (ch > 0 ? '+' : '') + ch}</b><small>साप्ताहिक बदलाव (किग्रा)</small></div><div><b>${bmi}</b><small>BMI (मोटा अनुमान)</small></div></div>
  <label class="f">आज का वज़न दर्ज करें (किग्रा)</label><input type="number" step="0.1" data-c="wlog" placeholder="जैसे 50.5"></div>
  <div class="card"><div class="chips">${Object.keys(M).map(k => `<button class="chip ${metric === k ? 'on' : ''}" data-a="metric" data-k="${k}">${M[k]}</button>`).join('')}</div>
  <div class="chips"><button class="chip ${range === 7 ? 'on' : ''}" data-a="range" data-r="7">साप्ताहिक</button><button class="chip ${range === 30 ? 'on' : ''}" data-a="range" data-r="30">मासिक</button></div><canvas id="cv"></canvas></div>`;
  let w7 = 0, sp7 = 0, pr7 = 0;
  for (let i = 0; i < 7; i++) { const s = stats(ds(i)); w7 += s.wo; sp7 += s.spend; pr7 += s.prot; }
  h += `<div class="card"><h3>पिछले 7 दिन</h3><div class="kpis"><div><b>${Math.round(w7 / 7)}%</b><small>औसत कसरत</small></div><div><b>${r1(pr7 / 7)} ग्रा</b><small>औसत प्रोटीन</small></div>
  <div><b>₹${r1(sp7)}</b><small>खर्च / ₹${p.budget * 7} साप्ताहिक बजट</small></div><div><b>₹${r1(p.budget * 30)}</b><small>मासिक अनुमानित बजट</small></div></div></div><div class="card"><h3>वर्कआउट इतिहास</h3>`;
  let any = false;
  for (let i = 0; i < 14; i++) { const d = ds(i), s = stats(d); if (S.days[d] && s.wo > 0) { any = true; h += `<div class="hist"><span>${d}</span><b>${s.wo}%</b></div>`; } }
  return h + (any ? '' : '<small>अभी कोई इतिहास नहीं।</small>') + '</div>';
}
function vMe() {
  const p = S.profile, t = targets();
  const num = (k, l, st = 1) => `<label class="f">${l}</label><input type="number" step="${st}" data-c="prof" data-k="${k}" value="${p[k]}">`;
  return `<div class="card"><h3>👤 मेरी प्रोफ़ाइल</h3>${num('w', 'वज़न (किग्रा)', 0.1)}${num('h', 'ऊँचाई (सेमी)')}${num('age', 'उम्र (वर्ष) — लक्ष्य बनाने के लिए ज़रूरी')}
  <label class="f">लिंग (कैलोरी अनुमान के लिए, वैकल्पिक)</label><select class="f" data-c="prof" data-k="sex"><option value="">बताना नहीं</option><option value="m" ${p.sex === 'm' ? 'selected' : ''}>पुरुष</option><option value="f" ${p.sex === 'f' ? 'selected' : ''}>महिला</option></select>
  ${num('min', 'रोज़ की कसरत (मिनट)')}${num('budget', 'रोज़ का अतिरिक्त खाना बजट (₹)')}
  <label class="f">आराम के दिन</label><div class="days">${DAYS.map((n, i) => `<label><input type="checkbox" data-c="rest" data-k="${i}" ${p.rest.includes(i) ? 'checked' : ''}>${n}</label>`).join('')}</div></div>
  ${t ? `<div class="card"><h3>अनुमानित लक्ष्य</h3><p>~${t.cal} कैलोरी, ${t.pro[0]}–${t.pro[1]} ग्रा प्रोटीन रोज़</p></div>` : ''}
  <div class="card warn"><small>यह ऐप सामान्य जानकारी के लिए है, डॉक्टर की सलाह का विकल्प नहीं। कोई भी सप्लीमेंट या स्टेरॉयड न लें। कोई बीमारी हो तो कसरत/डाइट बदलने से पहले डॉक्टर से पूछें। पोषण के आँकड़े अनुमानित हैं।</small></div>
  <button class="btn d" data-a="reset">सारा डेटा मिटाएँ</button>`;
}

/* ---------- चार्ट ---------- */
function drawChart() {
  const cv = $('#cv'); if (!cv) return;
  const t = targets(), n = range, dates = [], vals = [];
  for (let i = n - 1; i >= 0; i--) dates.push(ds(i));
  let goal = null, line = false;
  const ws = S.weights.slice().sort((a, b) => a.d < b.d ? -1 : 1);
  dates.forEach(d => {
    const s = stats(d);
    if (metric === 'wt') { line = true; const w = ws.filter(x => x.d <= d).pop(); vals.push(w ? w.w : null); }
    else vals.push({ wo: s.wo, pr: s.prot, sp: s.spend, wa: s.water, sl: s.sleep }[metric]);
  });
  goal = { wo: 100, pr: t ? t.pro[0] : null, sp: S.profile.budget, wa: 8, sl: 7 }[metric] || null;
  const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const x = cv.getContext('2d'); x.scale(dpr, dpr);
  const pad = 30, num = vals.filter(v => v != null);
  let mn = 0, mx = Math.max(...num, goal || 0, 1) * 1.15;
  if (line) { mn = Math.min(...num) - 1; mx = Math.max(...num) + 1; }
  const Y = v => H - 20 - (v - mn) / (mx - mn) * (H - 34), bw = (W - pad - 6) / n;
  x.font = '10px sans-serif'; x.lineWidth = 1;
  for (let g = 0; g <= 3; g++) { const v = mn + (mx - mn) * g / 3, y = Y(v); x.strokeStyle = '#243026'; x.beginPath(); x.moveTo(pad, y); x.lineTo(W, y); x.stroke(); x.fillStyle = '#9aab9e'; x.fillText(Math.round(v * 10) / 10, 0, y + 3); }
  if (goal) { x.strokeStyle = '#fff'; x.setLineDash([5, 4]); x.beginPath(); x.moveTo(pad, Y(goal)); x.lineTo(W, Y(goal)); x.stroke(); x.setLineDash([]); }
  x.fillStyle = x.strokeStyle = '#22c55e';
  if (line) { x.lineWidth = 2.5; x.beginPath(); let st = false; vals.forEach((v, i) => { if (v == null) return; const X = pad + bw * i + bw / 2; st ? x.lineTo(X, Y(v)) : x.moveTo(X, Y(v)); st = true; }); x.stroke(); }
  else vals.forEach((v, i) => { const h = Math.max(0, Y(0) - Y(v)); x.fillRect(pad + bw * i + bw * .15, Y(0) - h, bw * .7, h); });
  x.fillStyle = '#9aab9e';
  dates.forEach((d, i) => { if (i % Math.ceil(n / 7) === 0) x.fillText(d.slice(8) + '/' + d.slice(5, 7), pad + bw * i, H - 5); });
}

/* ---------- टाइमर ---------- */
function beep() {
  try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(); o.connect(a.destination); o.frequency.value = 880; o.start(); o.stop(a.currentTime + .4); } catch (e) { }
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}
function begin(i) { const sec = mins(EX[i]) * 60; R = { i, tot: sec, end: Date.now() + sec * 1000, paused: false, left: sec }; }
function tick() {
  if (!R || R.paused) return;
  R.left = Math.max(0, Math.ceil((R.end - Date.now()) / 1000));
  if (R.left <= 0) return fin();
  upd();
}
function upd() {
  if (!R) return;
  const tm = $('#tm'), tb = $('#tb'); if (!tm) return;
  tm.textContent = String(Math.floor(R.left / 60)).padStart(2, '0') + ':' + String(R.left % 60).padStart(2, '0');
  tb.style.width = (100 - R.left / R.tot * 100) + '%';
}
function fin() {
  if (!R) return;
  const d = D(); d.ex[EX[R.i].k] = true; beep();
  const nx = EX.findIndex((e, i) => i > R.i && !d.ex[e.k]);
  const any = EX.findIndex(e => !d.ex[e.k]);
  if (nx >= 0) begin(nx); else if (any >= 0) begin(any);
  else { R = null; clearInterval(timerId); d.chk.wo = true; alert('🎉 शाबाश! आज की कसरत पूरी हुई।'); }
  save(); render();
}
function startTimer() { clearInterval(timerId); timerId = setInterval(tick, 500); }

/* ---------- क्रियाएँ ---------- */
const A = {
  tab: x => { tab = x.t; },
  water: x => { const d = D(); d.water = Math.max(0, Math.min(20, d.water + +x.d)); d.chk.water = d.water >= 8; },
  q: x => { const i = S.plan[x.m][x.i], s = F[i.f].s; i.q = Math.max(0, r1(i.q + s * x.d)); },
  price: x => { const v = prompt('इस चीज़ का अपने इलाके का दाम (₹ प्रति ' + F[x.f].u + '):', price(x.f)); if (v !== null && v !== '' && !isNaN(v) && +v >= 0) S.prices[x.f] = +v; },
  eat: x => { const d = D(); d.chk[x.m] = !d.chk[x.m]; },
  resetPlan: () => { if (confirm('डाइट प्लान और दाम शुरुआती हालत में करें?')) { S.plan = PLAN(); S.prices = {}; } },
  start: () => { const i = EX.findIndex(e => !D().ex[e.k]); if (i < 0) { if (!confirm('आज की कसरत पूरी हो चुकी है। फिर से करें?')) return; D().ex = {}; D().chk.wo = false; begin(0); } else begin(i); startTimer(); },
  pause: () => { if (R.paused) { R.end = Date.now() + R.left * 1000; R.paused = false; } else R.paused = true; },
  fin: () => fin(),
  skip: () => { const nx = (R.i + 1) % EX.length; begin(nx); },
  pain: () => { R = null; clearInterval(timerId); alert('ठीक किया। दर्द में कसरत रोकना सही है। आराम करें; दर्द बना रहे तो डॉक्टर से मिलें।'); },
  force: () => { D().force = true; },
  tip: x => { showTips[x.k] = !showTips[x.k]; },
  metric: x => { metric = x.k; }, range: x => { range = +x.r; },
  reset: () => { if (confirm('सारा डेटा हमेशा के लिए मिट जाएगा। पक्का?')) { S = fresh(); R = null; } }
};
const C = {
  ck: x => { D().chk[x.k] = !D().chk[x.k]; },
  sleep: (x, el) => { const d = D(); d.sleep = el.value; d.chk.sleep = +el.value >= 7; },
  rep: (x, el) => { const i = S.plan[x.m][x.i]; i.f = el.value; i.q = F[el.value].s === 0.5 ? 1 : (i.q || 1); },
  ex: (x, el) => { const d = D(); d.ex[x.k] = el.checked; d.chk.wo = EX.every(e => d.ex[e.k]); },
  wlog: (x, el) => { const v = parseFloat(el.value); if (v > 0) { S.weights = S.weights.filter(w => w.d !== TD); S.weights.push({ d: TD, w: v }); S.profile.w = v; } },
  prof: (x, el) => {
    const v = el.type === 'number' ? parseFloat(el.value) : el.value;
    S.profile[x.k] = el.type === 'number' ? (v > 0 ? v : '') : v;
    if (x.k === 'w' && v > 0) { S.weights = S.weights.filter(w => w.d !== TD); S.weights.push({ d: TD, w: v }); }
    if (['w', 'h', 'min', 'budget'].includes(x.k) && !S.profile[x.k]) S.profile[x.k] = fresh().profile[x.k];
  },
  rest: (x, el) => { const r = S.profile.rest, k = +x.k; S.profile.rest = el.checked ? [...new Set([...r, k])] : r.filter(a => a !== k); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && A[b.dataset.a]) { e.preventDefault(); A[b.dataset.a](b.dataset, b); save(); render(); } });
document.addEventListener('change', e => { const b = e.target.closest('[data-c]'); if (b && C[b.dataset.c]) { C[b.dataset.c](b.dataset, b); save(); render(); } });

/* ---------- मुख्य रेंडर ---------- */
const TABS = [['today', '🏠', 'आज', vToday], ['diet', '🍽️', 'भोजन', vDiet], ['work', '🏋️', 'कसरत', vWork], ['prog', '📈', 'प्रगति', vProg], ['me', '👤', 'प्रोफ़ाइल', vMe]];
function render() {
  $('#dt').textContent = new Date().toLocaleDateString('hi-IN', { weekday: 'long', day: 'numeric', month: 'short' });
  $('#nav').innerHTML = TABS.map(t => `<button class="${tab === t[0] ? 'on' : ''}" data-a="tab" data-t="${t[0]}"><span>${t[1]}</span>${t[2]}</button>`).join('');
  $('#app').innerHTML = TABS.find(t => t[0] === tab)[3]();
  if (tab === 'prog') drawChart();
  upd();
}
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
