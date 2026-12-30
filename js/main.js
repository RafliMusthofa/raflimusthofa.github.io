(() => {
const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const C = CONFIG, im = n => `img/${n}.webp`;
// layar website punya 3 ukuran (480, 1080, 1920) supaya tajam di layar HP tanpa boros kuota
const HALF = '(max-width:820px) 45vw, 34vw', BIG = '(max-width:820px) 92vw, 64vw', set = n => n[0] === 'w' ? `srcset="img/${n}-s.webp 480w, img/${n}-m.webp 1080w, img/${n}.webp 1920w"` : '';
const img = (n, c = '', a = '', z = HALF) => `<img ${c && `class="${c}"`} ${set(n)} sizes="${z}" src="${im(n)}" alt="${a}" loading="lazy" decoding="async">`;
const ext = 'target="_blank" rel="noopener"', gh = r => `https://github.com/${C.github}/${r}`;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = t => t * t * (3 - 2 * t), lerp = (a, b, t) => a + (b - a) * t;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = matchMedia('(max-width:820px)');
const chips = (a, o = '') => `<div class="chips ${o}">${a.map(x => `<span>${x}</span>`).join('')}</div>`;

/* ---------- isi halaman ---------- */
$('.nav-logo').textContent = C.initials;
const cv = $('.nav-cv'); cv.textContent = C.cv ? 'CV ↓' : 'GitHub ↗'; cv.href = C.cv || `https://github.com/${C.github}`;
$('.role.l span').textContent = C.roleLeft; $('.role.r span').textContent = C.roleRight; $('.by h1').textContent = C.name;
$$('[data-i]').forEach(e => e.insertAdjacentHTML('afterbegin', ICON[e.dataset.i]));
const order = [...GALLERY, 'w-howhy-2', 'w-sispena-2', 'w-jekpin-2', 'w-javaheritagepath-2', 'w-pesantren-2', 'w-griya-2', 'w-trooper-2', 'w-soramask-2', 'w-inventaris-2', 'w-simsurat-2', 'w-jekpin-3', 'w-eastjava-2', 'w-howhy-3', 'w-unitip-2', 'w-unitip-3'];
$('#collage').innerHTML = `<img class="main" ${set('w-javaheritagepath')} sizes="(max-width:820px) 100vw, 50vw" src="${im('w-javaheritagepath')}" alt="">` + order.filter(x => x !== 'w-javaheritagepath').slice(0, 32).map(n => `<img src="${im(n + '-s')}" alt="" decoding="async">`).join('');

function letters(paths, vb, cls, bar) {
  const all = [...paths]; if (bar) all[3] += bar;
  const ex = p => [...Array(5)].map((_, i) => `<path class="ex" d="${p}" transform="translate(${(i + 1) * 1.7} ${(i + 1) * 2.4})"/>`).join('');
  return `<svg class="${cls}" viewBox="${vb}" preserveAspectRatio="${cls === 'mob' ? 'none' : 'xMidYMid'}">${all.map((p, i) => `<g class="lt" style="--i:${i}">${ex(p)}<path class="fc" d="${p}"/></g>`).join('')}</svg>`;
}
$('#word').innerHTML = letters(LETTERS.desk, '20 20 1570 472', 'desk', 'M440 30H1130V114.5H440Z') + letters(LETTERS.mob, '10 10 950 1040', 'mob', 'M590 20H946V110H590Z');
$('#ty').innerHTML = letters(LETTERS.ty, '10 10 860 356', '');

$('#hzTrack').insertAdjacentHTML('beforeend', HIGHLIGHTS.map(h => {
  if (h.mosaic) return `<article class="hz-card mz"><div class="im">${[...Array(5)].map((_, c) => `<div>${[0, 1, 2].map(r => img(order[c * 3 + r])).join('')}</div>`).join('')}</div><small>${h.meta}</small><h3>${h.title}</h3></article>`;
  const w = { ...WEBS.find(x => x.img === h.img), ...h };
  return `<article class="hz-card"><div class="fr"><div class="bar"><i></i><i></i><i></i><span>${w.url}</span></div><div class="im">${img(w.img, '', w.title, BIG)}</div></div><small>${w.meta}</small><h3>${w.title}</h3><p>${w.desc}</p><div class="tg">${w.tags.map(t => `<span>${t}</span>`).join('')}</div><a class="go" href="${w.link}" target="_blank" rel="noopener">Buka website ↗</a></article>`;
}).join(''));

$$('.band').forEach(b => { const s = `<span>${b.dataset.band}</span>`.repeat(12); b.innerHTML = `<div class="checker"></div><div class="mq" aria-hidden="true"><div>${s}${s}</div></div>`; });

const item = ([a, b, c]) => `<div class="item"><b>${a}</b>${b}<br><em>${c}</em></div>`;
$('#aboutBody').innerHTML = `<div><h2 class="split">Meet the <mark>Developer</mark></h2>${C.bio.map(p => `<p class="bio rv">${p}</p>`).join('')}</div>
<div class="rule"><i class="clover"></i></div>
<div class="h rv"><h3>EDUCATION ${ICON.cap}</h3>${C.education.map(item).join('')}</div>
<div class="h rv"><h3>SKILLS ${ICON.chipS}</h3>${chips(C.skills)}<h4>TOOLS</h4>${chips(C.tools, 'o')}</div>
<div class="rule"></div>
<div class="t rv"><h3>FOCUS</h3>${C.focus.map(item).join('')}</div>
<div class="t rv"><h3>STACK</h3><div class="soft">${C.software.map(s => `<span>${s}</span>`).join('')}</div></div>
<div class="t rv"><div class="conn"><i class="clover"></i><h3>LET'S CONNECT!</h3><a class="dia" href="mailto:${C.email}">${C.email}</a><a class="dia" ${ext} href="https://instagram.com/${C.ig}">${C.ig}</a><a class="dia" ${ext} href="https://github.com/${C.github}">${C.github}</a></div></div>`;

const FD = [['Mobile Apps', 'Java · Flutter · PWA', 'phone3d', ['a-finora', 'a-draftpick', 'a-patungan']], ['Web Development', 'Live Websites', 'code3d', ['w-howhy', 'w-soramask', 'w-eastjava']], ['Facts & Cases', 'Angka & Studi Kasus', 'cup', ['w-howhy-2', 'w-eastjava-3', 'w-griya']], ['What I Do', 'Web · Wisata · Usaha', 'bag', ['w-simsurat', 'w-trooper', 'w-javaheritagepath']]];
$('#folders').innerHTML = FD.map((f, i) => `<a class="fd rv" style="--d:${i * .1}s" href="#s${i + 1}"><div class="bx" style="--n:${i}">${f[3].map(n => img(n, n[0] === 'w' ? 'pp w' : 'pp')).join('')}<div class="fr">0${i + 1}</div><span class="ob">${ICON[f[2]]}</span></div><h3>${f[0]}</h3><p>${f[1]}</p></a>`).join('');
$$('.folder').forEach(s => s.insertAdjacentHTML('afterbegin', `<div class="tabs">${[1, 2, 3, 4].map(n => `<a href="#s${n}" class="${n == s.dataset.n ? 'me' : ''}" aria-label="${FD[n - 1][0]}">0${n}</a>`).join('')}</div>`));

const screen = a => a.screen ? `<div class="fs" style="background:${a.bar}">${img(a.screen, 'full', 'Tampilan aplikasi ' + a.name)}</div>` : a.splash ? `<div class="splash"><img src="img/${a.splash[0]}" alt=""><b>${a.splash[1]}</b><small>${a.splash[2]}</small></div>` : `<div class="isl"><i>Pesan baru · Halo!</i><b>09.41</b>Dynamic Island</div>`;
const STK = ['laptop', 'rocket', 'chipS', 'trophy', 'cap'];
$('#apps').innerHTML = APPS.map((a, i) => `<article class="app"><div class="txt"><span class="chip rv">${a.chip}</span><h3 class="rv ik-${a.icon}">${appIcon(a.icon)}${a.name}</h3>
<div class="rv"><div class="lbl">About the project:</div>${a.about.map(p => `<p>${p}</p>`).join('')}<div class="lbl">${a.label}</div><p>${a.text}</p>${chips(a.tags)}</div>
${a.apk ? `<a class="apk rv" href="${a.apk}">${ICON.unduh}<span><small>DOWNLOAD APK · ANDROID</small><b>${a.apkInfo} ↓</b></span></a>` : ''}
<div class="acts rv"><a class="btn" ${ext} href="${a.site || (a.link ? SITE + a.link : gh(a.repo))}">${a.link || a.site ? 'Explore project' : 'Lihat di GitHub'}${ICON.arrow}</a></div></div>
<div class="stage"><span class="stick">${ICON[STK[i % 5]]}</span><div class="slot"><div class="phone own"><div class="bd">${screen(a)}</div></div></div>${a.shots ? `<a class="shots rv" ${ext} href="${SITE + a.link}" aria-label="Coba demo ${a.name}">${[1, 2, 3].map(k => `<span>${img(a.shots + '-' + k)}</span>`).join('')}<b>Coba demo</b>${ICON.cursor}</a>` : ''}</div></article>`).join('');
$('#apps').insertAdjacentHTML('afterbegin', `<svg class="path"><path/></svg><div class="glow"></div>`);
$('#apps').insertAdjacentHTML('beforeend', `<div class="trav ph"><div class="phone"><div class="bd">${APPS.map(a => `<div class="sc">${screen(a)}</div>`).join('')}</div></div></div>`);

$('#webs').innerHTML = WEBS.map(w => `<article class="web"><div class="win"><div class="bar"><i></i><i></i><i></i><span>${w.url}</span></div><div class="v">${img(w.img, '', 'Tampilan ' + w.a + ' ' + w.b, BIG)}</div>${'<u></u>'.repeat(8)}</div>
<div class="txt"><h3>${w.a} <mark>${w.b}</mark></h3><p>${w.desc}</p><div class="lbl">Built with</div>${chips(w.tags)}<div class="acts"><a class="btn" ${ext} href="${w.link}">Explore project${ICON.arrow}</a></div></div></article>`).join('') + `<svg class="path"><path/></svg><div class="trav st"></div>`;
$('#more>div').innerHTML = WEBS_MORE.map(m => `<a class="dia" ${ext} href="${m[2]}"><b>${m[0]}</b><small>${m[1]}</small></a>`).join('');

$('#grid9').innerHTML = FACTS.map((f, i) => `<div class="cell ${[0, 1, 3, 4].includes(i) ? 'd' : ''}">${f[0] === '*' ? `<div class="raja">${ICON.laptop}</div>` : `<b>${f[0]}</b><strong>${f[1]}</strong><span>${f[2]}</span>${f[3] ? `<small>${f[3]}</small>` : ''}`}</div>`).join('') + `<div class="cell ph"><picture><source media="(max-width:820px)" srcset="img/m-eastjava.webp"><img src="${im('w-eastjava')}" alt="Tampilan Explore EastJava"></picture><p><em>LARAVEL · NODE.JS · PHP</em>STUDI KASUS ↓</p></div>`;
$('#cases').innerHTML = CASES.map(c => `<article class="case"><div class="cv">${img(c.img, '', 'Tampilan ' + c.name, '92vw')}<h3 class="rv">${c.name}</h3><p class="q rv">${c.quote}</p><div class="lbl">About the project:</div><p class="rv">${c.text}</p></div><p class="ft">${c.foot}</p><div class="trio">${c.pics.map(p => img(p, 'rv')).join('')}</div></article>`).join('');
$('#services').innerHTML = SERVICES.map(s => `<article class="srv"><div class="top"><div><h3 class="rv">${s.title} <span>${ICON[s.icon]}</span></h3>${chips([s.chip])}<div class="rv"><div class="lbl">About:</div><p>${s.about}</p><div class="lbl">Highlights</div><ul>${s.list.map(l => `<li>• <b>${l[0]}</b> — ${l[1]}</li>`).join('')}</ul></div></div><div class="g">${s.grid.map((g, i) => `<div class="rv" style="--d:${i * .06}s">${img(g)}</div>`).join('')}</div></div><div class="tri">${s.pics.map(p => `<figure class="rv">${img(p[0], '', p[1])}<figcaption>${p[1]}</figcaption></figure>`).join('')}</div></article>`).join('');

$('.ig').href = `https://instagram.com/${C.ig}`; $('.connect').href = $('#chat').href = `mailto:${C.email}`;

/* ---------- chat ala WhatsApp ---------- */
const jam = () => new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
const bub = ([who, text, pic]) => `<div class="bb ${who}${pic ? ' pic' : ''}">${pic ? `<img src="img/${pic}.webp" alt="">` : ''}<span>${text}</span><time>${jam()}${who === 'me' ? WAI.tick : ''}</time></div>`;
const waHTML = (body, tulis) => `<div class="wh">${WAI.bk}<i><img src="img/foto.webp" alt=""></i><div><b>${C.name}</b><small>online</small></div>${WAI.tel}${WAI.dot}</div><div class="wb"><div class="wl"><em>Hari ini</em>${body}</div></div><div class="wf"><span>${WAI.smile}<u>${tulis}</u>${WAI.clip}</span><i>${WAI.mic}</i></div>`;
$('#chat').innerHTML = `<div class="wa">${waHTML([['r', 'Makasih sudah mampir! 🙌'], ['r', 'Punya ide website atau aplikasi?'], ['me', 'Ada, boleh ngobrol?'], ['r', 'Boleh, kirim email saja ya.'], ['r', 'Saya tunggu ya 😄']].map(bub).join(''), 'Tulis email')}</div>`;
(() => {
  const wa = $('#wa'), heroE = $('.hero'); wa.innerHTML = waHTML('', 'Ketik pesan');
  const list = $('.wl', wa), st = $('.wh small', wa), wait = ms => new Promise(r => setTimeout(r, ms));
  if (calm) { list.insertAdjacentHTML('beforeend', CHAT.map(bub).join('')); return; }
  // jeda saat chat tidak terlihat, supaya baterai hemat
  const rest = async ms => { await wait(ms); while (document.hidden || heroE.classList.contains('off') || document.documentElement.classList.contains('intro')) await wait(400); };
  // gambar chat disiapkan dulu, supaya tidak muncul belakangan di tengah gerakan
  CHAT.forEach(c => { if (c[2]) { const i = new Image(); i.src = `img/${c[2]}.webp`; c.siap = i.decode().catch(() => {}); } });
  // pesan lama bergeser naik dengan halus; gelembung titik (drop) melebar menjadi pesan, tanpa hilang dulu. Ukuran pecahan piksel, supaya tidak ada lompatan
  const uk = (e, k) => parseFloat(getComputedStyle(e)[k]), o = { duration: 440, easing: 'cubic-bezier(.3,.7,.2,1)' };
  const put = (html, drop) => {
    while (list.children.length > 12) list.firstElementChild.remove();
    const before = uk(list, 'height'), dw = drop && uk(drop, 'width'), dh = drop && uk(drop, 'height');
    drop?.remove(); list.insertAdjacentHTML('beforeend', html);
    const e = list.lastElementChild, dy = uk(list, 'height') - before;
    list.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0px)' }], o);
    if (!drop) { e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }); return e; }
    const r = '-.45em round 0 .75em .75em .75em';
    e.animate([{ clipPath: `inset(0px ${uk(e, 'width') - dw}px ${uk(e, 'height') - dh}px ${r}` + ')' }, { clipPath: `inset(0px 0px 0px ${r})` }], o);
    [...e.children].forEach(c => c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 90, fill: 'backwards', easing: 'ease-out' }));
    drop.className = 'dots sisa'; e.append(drop); drop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' }).finished.then(() => drop.remove(), () => {});
    return e;
  };
  (async () => {
    list.insertAdjacentHTML('beforeend', CHAT.slice(0, 2).map(bub).join('')); await rest(1500);
    for (let from = 2; ; from = 0) {
      for (const c of CHAT.slice(from)) {
        if (c[0] === 'me') { await rest(1100); put(bub(c)); await rest(500); continue; }
        st.textContent = 'mengetik...'; st.className = 'ty-on';
        const dots = put('<div class="bb r dots"><s></s><s></s><s></s></div>'); await rest(700 + c[1].length * 14); await c.siap;
        st.textContent = 'online'; st.className = ''; put(bub(c), dots); await rest(650 + c[1].length * 16);
      }
      await rest(6000); await list.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }).finished;
      list.innerHTML = '<em>Hari ini</em>'; list.getAnimations().forEach(a => a.cancel()); list.animate([{ opacity: 0 }, { opacity: 1 }], 400); await rest(500);
    }
  })();
})();
$('#fContact').insertAdjacentHTML('beforeend', `<a href="mailto:${C.email}">Email</a><a ${ext} href="https://instagram.com/${C.ig}">Instagram ↗</a><a ${ext} href="https://github.com/${C.github}">GitHub ↗</a>`);
$('#fCity').textContent = C.city; $('#fCopy').textContent = `© 2026 ${C.name}`;
const tick = () => $('#clock').textContent = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' }) + ' WIB'; tick(); setInterval(tick, 15000);

/* ---------- judul per huruf ---------- */
$$('.big,.split,.f-head h2').forEach(h => { let i = 0; h.classList.add('rvh');
  const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createElement('span'); f.innerHTML = c.data.split(/(\s+)/).map(w => w.trim() ? `<span class="nw">${[...w].map(x => `<span class="ch" style="--i:${i++}">${x}</span>`).join('')}</span>` : w && ' ').join(''); c.replaceWith(...f.childNodes); } else if (c.nodeType === 1 && !c.matches('.curl,br')) walk(c); });
  h.setAttribute('aria-label', h.innerText.replace(/\s+/g, ' ').trim()); walk(h); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px' });
$$('.rv,.rvh').forEach(e => io.observe(e));
const ao = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('act', e.isIntersecting)), { rootMargin: '-34% 0px -34% 0px' });
$$('.web').forEach(e => ao.observe(e));

/* ---------- gulir halus, menu, tautan ---------- */
const lenis = !calm && matchMedia('(pointer:fine)').matches && window.Lenis ? new Lenis({ lerp: .085 }) : null;
const menu = $('#menu'), fab = $('#fab');
$('nav', menu).innerHTML = [['Home', 'home'], ['About', 'about'], ['Mobile Apps', 's1'], ['Web Development', 's2'], ['Facts & Cases', 's3'], ['What I Do', 's4'], ['Gallery', 'gallery'], ['Contact', 'contact']].map(([a, b]) => `<a href="#${b}">${a}</a>`).join('');
$('p', menu).textContent = C.email;
const setMenu = o => { menu.classList.toggle('on', o); menu.inert = !o; fab.setAttribute('aria-expanded', o); fab.setAttribute('aria-label', o ? 'Tutup menu' : 'Buka menu'); o ? lenis?.stop() : lenis?.start(); document.documentElement.style.overflow = o ? 'hidden' : ''; };
fab.onclick = () => setMenu(!menu.classList.contains('on')); addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
// posisi asli (elemen sticky dihitung dari alur dokumennya)
function flowTop(el) { const st = $('#stack'); if (el.parentElement === st) { let y = st.getBoundingClientRect().top + scrollY; for (const c of st.children) { if (c === el) break; y += c.offsetHeight + parseFloat(getComputedStyle(c.nextElementSibling).marginTop); } return y; } return el.getBoundingClientRect().top + scrollY; }
const go = (id, now) => { const el = document.getElementById(id); if (!el) return; const y = id === 'home' ? 0 : flowTop(el) - (el.matches('.folder') ? 52 : 0); if (lenis) lenis.scrollTo(y, { immediate: now, duration: 1.4 }); else scrollTo({ top: y, behavior: now || calm ? 'instant' : 'smooth' }); };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); setMenu(false); const id = a.getAttribute('href').slice(1); go(id); /* alamat sengaja tidak diberi #bagian: dengan # animasi masuk dilewati saat dimuat ulang */ });

/* ---------- benda yang berpindah antar proyek ---------- */
// rel: jalur setinggi bagian ini dengan isi yang menempel di layar (position:sticky). Naik-turunnya diurus browser sendiri, jadi tidak bergetar dan ikut 120 Hz.
const rel = (e, belakang) => { const j = document.createElement('div'), l = document.createElement('div'); j.className = 'rel' + (belakang ? ' blk' : ''); l.className = 'lekat'; e.before(j); j.append(l); l.append(e); return j; };
function traveller(box, el, slotSel, onSwap, spin, ay = .5, kecil = .36, tepi = false, ikut = []) {
  const rels = [rel(el), ...ikut.map(e => rel(e, true))];
  let last = NaN;
  let pts = [], cur = -1, jalur = 0; const slots = $$(slotSel, box), path = $('.path path', box);
  const measure = () => { last = NaN; const b = box.getBoundingClientRect(), k = b.width / box.offsetWidth || 1; const sm = small.matches; jalur = box.offsetWidth - (tepi ? 96 : el.offsetWidth) * kecil / 2 - 2; pts = slots.map((s, i) => { const r = s.getBoundingClientRect(); return { h: s.offsetHeight, x: sm && tepi ? (i % 2 ? box.offsetWidth - jalur : jalur) : (r.left + r.width / 2 - b.left) / k, y: (r.top + r.height * ay - b.top) / k, r: parseFloat(getComputedStyle(s).rotate) || 0 }; });
    if (sm && pts.length) rels.forEach(j => { j.style.top = pts[0].y + 'px'; j.style.height = pts.at(-1).y - pts[0].y + 'px'; j.firstChild.style.top = H * .44 + 'px'; });
    path.setAttribute('d', pts.map((p, i) => { if (!i) return `M${p.x} ${p.y}`; const q = pts[i - 1], m = (p.y + q.y) / 2; return `C${q.x} ${m} ${p.x} ${m} ${p.x} ${p.y}`; }).join('')); };
  // HP: benda mengecil ke samping teks (kanan dan kiri bergantian), ikut turun bersama guliran, lalu membesar dan berputar masuk ke proyek berikutnya.
  // Gulirannya hanya menentukan tujuan; bendanya mengejar dengan peredam, jadi gerakannya mengalir walau jari tersentak.
  const lembut = v => { v = clamp(v); return v * v * v * (v * (v * 6 - 15) + 10); }, T = {}, S = {}, V = {}, SF = ['x', 'k', 't', 'r', 'm']; let hidup = false, wkt = 0;
  // pegas teredam kritis: kecepatannya ikut menyambung, tidak ada awal atau akhir yang mendadak; hasilnya sama di 60 maupun 120 Hz
  const diam = () => { Object.assign(S, T); for (const n of SF) V[n] = 0; };
  const kejar = now => { const d = Math.min(50, now - wkt || 8) / 1000, w = 13, e = Math.exp(-w * d); wkt = now; let sisa = 0;
    for (const n of SF) { const a = S[n] - T[n], j = (V[n] + w * a) * d; V[n] = (V[n] - w * j) * e; S[n] = T[n] + (a + j) * e; sisa = Math.max(sisa, (Math.abs(S[n] - T[n]) + Math.abs(V[n]) * .05) * (n === 'x' || n === 'r' ? .02 : 4)); }
    if (sisa < .003) diam();
    const i = clamp(Math.floor(S.t), 0, pts.length - 1), n = clamp(Math.round(S.t), 0, pts.length - 1); if (n !== cur) onSwap(cur = n);
    spin(el, S.x, 0, clamp(S.t - i), S.r + clamp(-V.x * .012, -11, 11), 1 - (1 - kecil) * S.k, S.m);
    if (sisa < .003) hidup = false; else requestAnimationFrame(kejar); };
  const turun = top => { const c = H * .44 - top; let i = 0; while (i < pts.length - 1 && c >= pts[i + 1].y) i++;
    const p = pts[i], q = pts[i + 1]; let k = 0, t = 0, o = p;
    if (q && c > p.y) { const a = (c - p.y) / (p.h * .6), b = (q.y - c) / (q.h * .72); k = lembut(Math.min(a, b)); if (b < a) o = q; t = smooth(clamp(1 - ((q.y - c) / q.h - .04) / .8)); }
    const sisi = i % 2 ? box.offsetWidth - jalur : jalur;
    Object.assign(T, { x: lerp(o.x, sisi, k), k, t: i + t, r: lerp(o.r, i % 2 ? -5 : 5, k), m: i || calm ? 1 : smooth(clamp((H - top - p.y + p.h / 2) / (H * .62))) });
    if (!('x' in S) || Math.abs(T.t - S.t) > 1.3) diam();
    if (!hidup) { hidup = true; wkt = 0; requestAnimationFrame(kejar); } };
  const frame = (top, h) => { if (!pts.length || top === last || top + h < -200 || top > H + 200) return; last = top; if (small.matches) return turun(top);
    const v = H * .52 - top; let i = 0; while (i < pts.length - 2 && v > pts[i + 1].y) i++;
    const p = pts[i], q = pts[i + 1], t = smooth(clamp(((v - p.y) / (q.y - p.y) - .22) / .56)), n = t < .5 ? i : i + 1;
    if (n !== cur) { cur = n; onSwap(n); }
    const m = (p.y + q.y) / 2, u = 1 - t, y = u * u * u * p.y + 3 * u * u * t * m + 3 * u * t * t * m + t * t * t * q.y, x = u * u * u * p.x + 3 * u * u * t * p.x + 3 * u * t * t * q.x + t * t * t * q.x;
    spin(el, x, y, t, lerp(p.r, q.r, t)); };
  return { measure, frame };
}
const appsBox = $('#apps'), ph = $('.trav.ph'), phb = $('.bd', ph), scs = $$('.sc', ph), glow = $('.glow');
const trA = traveller(appsBox, ph, '.slot', n => { scs.forEach((s, i) => s.classList.toggle('on', i === n)); glow.style.color = APPS[n].color; }, (el, x, y, t, r, s = 1, masuk = 1) => {
  el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${r}deg) scale(${s})`; if (small.matches) glow.style.opacity = (.26 * Math.abs(Math.cos(Math.PI * t))).toFixed(3); phb.style.transform = `rotateY(${(t < .5 ? t * 180 : (t - 1) * 180) - (1 - masuk) * 70}deg) scale(${(1 - .16 * Math.sin(Math.PI * t)) * (.86 + .14 * masuk)})`; glow.style.transform = `translate(${x}px,${y}px)`; }, .5, .36, false, [glow]);
// layar semua aplikasi disiapkan sebelum bagian ini terlihat, supaya tidak tersendat saat HP berputar
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); $$('img', ph).forEach(m => { m.loading = 'eager'; m.decode?.().catch(() => {}); }); } }, { rootMargin: '150% 0px' }).observe(appsBox);
const websBox = $('#webs'), stk = $('.trav.st'), WS = ['chipS', 'trophy', 'laptop', 'cap', 'rocket'];
stk.innerHTML = WS.map(s => ICON[s]).join('');
const trW = traveller(websBox, stk, '.win', n => [...stk.children].forEach((c, i) => c.style.display = i === n % 5 ? '' : 'none'), (el, x, y, t, r, s = 1) => el.style.transform = `translate(${x}px,${y}px) rotate(${Math.sin(Math.PI * t) * 24}deg) scale(${s * (1 + .25 * Math.sin(Math.PI * t))})`, .97, .74, true);

/* ---------- galeri melengkung ---------- */
const ring = $('#ring'), N = GALLERY.length; ring.innerHTML = GALLERY.map(n => `<figure>${img(n, '', '', '(max-width:820px) 80vw, 31vw')}</figure>`).join('');
let gK = -1; const GI = n => { const id = n.replace(/-\d$/, ''), w = WEBS.find(x => x.img === id); if (w) return [w.a + (/^(SIS|Si|Uni)$/.test(w.a) ? '' : ' ') + w.b, w.tags.join(' · '), w.link]; const q = { 'w-trooper': 'Trooper', 'w-jekpin': 'JekPin', 'w-inventaris': 'Inventaris', 'w-pesantren': 'PP Hid' }[id]; return WEBS_MORE.find(x => x[0].startsWith(q)); };
const figs = $$('figure', ring); let gOff = 0, gCur = 0, gScroll = 0, gW = 0, gR = 0, gLast = NaN; const TH = 17;
const ringMeasure = () => { gW = small.matches ? Math.min(innerWidth * .8, 440) : Math.min(innerWidth * .31, 560, innerHeight * .72); gR = gW / 2 / Math.tan(TH / 2 * Math.PI / 180); ring.style.setProperty('--w', gW + 'px'); gLast = NaN; };
// pegas teredam: kartu menempel di jari, ikut kecepatan usapan saat dilepas, lalu berhenti pas di tengah
let gVel = 0, gStill = 1e3, gPrevS = NaN;
function ringDraw(dt) {
  gStill = Math.abs(gScroll - gPrevS) > 1e-4 ? 0 : gStill + dt; gPrevS = gScroll;
  const raw = gScroll + gOff, target = drag || gStill < 110 ? raw : Math.round(raw), w = drag ? 48 : gStill < 110 ? 16 : 9, s = dt / 1000, x = gCur - target, j = (gVel + w * x) * s, e = Math.exp(-w * s);
  gVel = (gVel - w * j) * e; gCur = target + (x + j) * e; if (calm || (Math.abs(target - gCur) < .0008 && Math.abs(gVel) < .01)) { gCur = target; gVel = 0; }
  if (gCur === gLast) return; gLast = gCur; const c = Math.round(gCur);
  // hanya kartu yang terlihat yang digambar, dan hanya yang berubah yang ditulis: ringan untuk layar 120 Hz
  const k = ((c % N) + N) % N, lihat = small.matches ? 2.2 : 4.7;
  figs.forEach((f, i) => { const d = ((i - gCur) % N + N * 1.5) % N - N / 2, on = Math.abs(d) < lihat, z = 20 - Math.round(Math.abs(d));
    if (on !== f._on) f.style.visibility = (f._on = on) ? '' : 'hidden'; if (!on) return;
    f.style.transform = `translateZ(${-gR}px) rotateY(${d * TH}deg) translateZ(${gR}px)`; if (z !== f._z) f.style.zIndex = f._z = z; });
  if (k !== gK) { figs[gK]?.classList.remove('c'); figs[k].classList.add('c'); gK = k; const g = GI(GALLERY[k]); $('#galCount').textContent = `${String(k + 1).padStart(2, '0')} / ${N}`; $('#galBar').style.transform = `scaleX(${(k + 1) / N})`; $('#galT').textContent = g[0]; $('#galD').textContent = g[1]; $('#galL').href = g[2]; } }
$('#gPrev').onclick = () => gOff = Math.round(gScroll + gOff) - 1 - gScroll; $('#gNext').onclick = () => gOff = Math.round(gScroll + gOff) + 1 - gScroll;
let drag = null;
ring.onpointerdown = e => { if (drag || e.button) return; gOff = gCur - gScroll; drag = { id: e.pointerId, x: e.clientX, off: gOff, from: Math.round(gCur), px: e.clientX, pt: e.timeStamp, v: 0 }; ring.setPointerCapture(e.pointerId); };
ring.onpointermove = e => { if (!drag || e.pointerId !== drag.id) return; gOff = drag.off - (e.clientX - drag.x) / gW; const d = e.timeStamp - drag.pt; if (d > 4) { drag.v = lerp(drag.v, -(e.clientX - drag.px) / gW / d * 1000, .6); drag.px = e.clientX; drag.pt = e.timeStamp; } };
const drop = e => { if (!drag || e.pointerId !== drag.id) return; const v = e.type === 'pointerup' && e.timeStamp - drag.pt < 90 ? clamp(drag.v, -14, 14) : 0, raw = gScroll + gOff; let to = Math.round(raw + clamp(v * .2, -3, 3)); if (to === drag.from && Math.abs(v) > .6) to += Math.sign(v); if (v) gVel = v; gOff = to - gScroll; drag = null; };
ring.onpointerup = ring.onpointercancel = drop;
// gambar disiapkan sebelum galeri terlihat supaya tidak tersendat saat pertama muncul
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); $$('img', ring).forEach(m => { m.loading = 'eager'; m.decode?.().catch(() => {}); }); } }, { rootMargin: '150% 0px' }).observe(ring);

/* ---------- bidak tersusun mengikuti guliran (gambar: tools/catur-hd/susun.py) ---------- */
// Gerakannya memakai pegas dengan batas kecepatan, jadi guliran jari yang tersentak tetap menjadi gerakan yang mengalir.
// SUSJ = besar gerak antara dua gambar bersebelahan (dibuat oleh rakit.py): waktu dibagi menurut gerak, supaya kecepatannya rata dari awal sampai akhir.
const SUSJ = { h: [23,30,37,42,45,47,47,47,45,43,41,39,38,38,37,37,66,67,68,68,68,67,66,66,65,65,65,65,64,63,62,61,60,61,60,60,60,59,57,57,57,57,58,59,59,59,59,59,59,58,57,57,58,58,58,58,58,58,59,59,59,58,57,56,56,55,55,55,54,54,55,55,56,56,57,56,57,57,59,59,60,60,59,59,58,58,58,58,57,57,58,58,59,59,60,60,60,60,60,60,60,60,59,59,58,58,58,58,58,58,58,58,58,58,57,57,58,58,58,58,57,57,57,56,57,56,56,56,56,55,54,54,54,54,54,54,54,54,53,53,54,53,53,52,53,52,52,51,51,50,49,48,48,48,47,46,46,46,45,45,44,43,43,42,42,42,41,41,40,40,71,69,66,64,61,58,55,52,49,45,42,38,35], d: [24,32,40,46,52,55,57,58,57,55,53,51,50,49,48,49,49,50,50,50,50,50,50,51,51,50,49,48,48,47,46,46,45,44,44,43,43,43,42,42,42,41,41,41,40,40,40,39,39,39,38,38,37,37,37,36,36,36,35,35,64,64,62,62,60,59,58,57,56,56,56,55,56,56,55,55,55,55,55,56,55,56,55,54,54,53,53,53,52,51,52,53,53,53,53,54,55,54,55,55,55,55,56,56,56,57,56,56,55,54,54,54,55,55,55,55,56,56,56,55,55,55,54,54,53,52,52,51,51,51,52,53,53,53,52,52,52,51,51,50,50,50,49,49,48,48,47,47,46,46,46,46,46,47,46,47,46,46,46,46,45,45,45,45,44,44,44,43,43,43,43,43,43,43,42,43,42,42,42,42,42,42,41,40,40,40,40,39,39,38,37,37,66,64,62,59,57,54,51,48,46,43,40,37,34] };
const SUSW = Object.fromEntries(Object.entries(SUSJ).map(([k, g]) => { let n = 0; const w = [0, ...g.map(x => n += x)]; return [k, w.map(x => x / n)]; }));
const sus = $('.sus'), susC = $('#susun'), susX = susC.getContext('2d', { alpha: false }), susT = $$('.sus-t p'), susB = $('.sus-b b');
let susD = '', susW = SUSW.h, SN = susW.length, susF = [], susM = [], susBuka = 0, susP = -1, susV = 0, susKunci = '', susN = -1;
// posisi 0..1 -> nomor gambar (pecahan)
const susNo = p => { let a = 0, b = SN - 1; while (b - a > 1) { const m = (a + b) >> 1; susW[m] <= p ? a = m : b = m; } return a + clamp((p - susW[a]) / (susW[b] - susW[a])); };
function susLukis(m, alfa) { const w = susC.width, h = susC.height, s = Math.max(w / m.width, h / m.height), dw = m.width * s, dh = m.height * s; susX.globalAlpha = alfa; susX.drawImage(m, (w - dw) / 2, (h - dh) / 2, dw, dh); }
function susGambar() {
  if (susP < 0) return; const f = susNo(susP); let a = Math.floor(f), b = Math.ceil(f);
  while (a >= 0 && !susM[a]?.width) a--; while (b < SN && !susM[b]?.width) b++;
  if (a >= 0 || b < SN) {
    let c = 0; if (a < 0) a = b; else if (b < SN && b > a) { const t = (f - a) / (b - a); if (b - a < 3) c = Math.round(t * 20) / 20; else if (t > .5) a = b; }
    const kunci = a + '/' + b * !!c + '/' + c; if (kunci !== susKunci) { susKunci = kunci; susLukis(susM[a], 1); if (c) susLukis(susM[b], c); }
  }
  const n = susP < .3 ? 0 : susP < .72 ? 1 : 2; if (n !== susN) { susN = n; susT.forEach((e, k) => { e.classList.toggle('on', k === n); e.classList.toggle('lewat', k < n); }); }
  susB.style.transform = `scaleX(${susP.toFixed(4)})`;
}
// buka gambar yang akan dilewati lebih dulu (searah gerakan; saat cepat, berselang), tutup yang sudah jauh supaya memori HP tetap kecil
function susAtur() {
  if (!susD) return; const d = susD, p = Math.round(susNo(Math.max(0, susP))), ar = susV < 0 ? -1 : 1, L = Math.abs(susV) * SN > 75 ? 2 : 1;
  susM.forEach((m, i) => { const j = (i - p) * ar; if (m?.width && (j > 26 || j < -12) && i % 16) { m.close(); susM[i] = null; } });
  const buka = i => { if (susBuka > 3 || !susF[i] || susM[i]) return; susBuka++; susM[i] = {};
    createImageBitmap(susF[i]).then(m => { if (susD === d) susM[i] = m; else m.close(); }, () => { if (susD === d) susF[i] = susM[i] = null; }).finally(() => { susBuka--; susGambar(); susAtur(); }); };
  const p0 = p - p % L; for (let k = 0; k <= 20 && susBuka < 4; k += L) buka(p0 + k * ar); for (let k = 1; k <= 6 && susBuka < 4; k++) buka(p - k * ar);
}
function susMuat() {
  const d = innerWidth / innerHeight < .9 ? 'h' : 'd'; if (susD === d) return; susM.forEach(m => m?.close?.()); susD = d; susW = SUSW[d]; SN = susW.length; susF = []; susM = []; susKunci = '';
  // urutan loncat (0, 16, 32, ... lalu sisanya) supaya gerakan sudah bisa dilihat walau jaringan lambat
  const urut = calm ? [SN - 1] : [16, 8, 4, 2, 1].flatMap((s, q) => [...Array(SN).keys()].filter(i => i % s === 0 && (!q || i % (s * 2))));
  const ambil = async () => { while (urut.length && susD === d) { const i = urut.shift(); try { const r = await fetch(`img/papan/${d}${String(i).padStart(3, '0')}.webp`); if (!r.ok) continue; const b = await r.blob(); if (susD !== d) return; susF[i] = b;
    if (i % 16 === 0 || calm) { const m = await createImageBitmap(b); if (susD !== d || susM[i]?.width) m.close(); else { susM[i] = m; susGambar(); } } susAtur(); } catch {} } };
  for (let k = 0; k < 6; k++) ambil();
}
// dipanggil tiap frame: pegas teredam kritis (tidak memantul), paling cepat satu adegan penuh dalam 1,8 detik
function susJalan(p, dt, baru) {
  if (susP < 0 || baru) { susP = p; susV = 0; } else if (susP === p) return;
  else { const s = dt / 1000, w = 8.5, e = Math.exp(-w * s), j = susP - p, q = (susV + w * j) * s; let n = p + (j + q) * e, v = (susV - w * q) * e; const m = .55 * s;
    if (Math.abs(n - susP) > m) { v = .55 * Math.sign(n - susP); n = susP + m * Math.sign(n - susP); } susP = clamp(n); susV = v; if (Math.abs(p - susP) < .0002 && Math.abs(v) < .002) { susP = p; susV = 0; } }
  susGambar(); susAtur();
}
const susUkur = () => { const r = Math.min(devicePixelRatio || 1, small.matches ? 1.5 : 1.25); const w = Math.round(susC.clientWidth * r), h = Math.round(susC.clientHeight * r); if (susC.width !== w || susC.height !== h) { susC.width = w; susC.height = h; susKunci = ''; } if (susD) susMuat(); if (calm) susP = 1; susGambar(); };
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); susMuat(); } }, { rootMargin: '250% 0px' }).observe(sus);

/* ---------- mesin gulir ---------- */
const hero = $('.hero'), pin = $('.hero-pin'), col = $('#collage'), hs = $$('.hs'), hb = $('.hero-burst'), nav = $('#nav');
const hz = $('.hz'), track = $('#hzTrack'), hzN = HIGHLIGHTS.length, sheets = $$('.sheet'), ins = sheets.map(s => $('.sheet-in', s)), zoom = $('#zoom'), g9 = $('#grid9'), cell = $('.cell.ph'), cellP = $('p', cell), gal = $('.gal');
let hzC3 = [], hzMax = 0, H = innerHeight, zs = 1, zx = 0, zy = 0, zp = [0, 0, 1];
const masc = $('.mascot'), word = $('#word'), bgE = $('.hero-bg'), hzC = $('#hzCount'); let navI = -2;
function measure() {
  H = pin.offsetHeight; hzMax = Math.max(0, track.scrollWidth - innerWidth); hz.style.height = H + hzMax * (small.matches ? .9 : 1) + 'px';
  hzC3 = $$('.hz-card', track).map(c => ({ e: c.firstElementChild, x: c.offsetLeft - (c.offsetParent === track ? 0 : track.offsetLeft) + c.offsetWidth / 2 }));
  sheets.forEach(s => s.style.setProperty('--top', Math.min(0, H - s.offsetHeight) + 'px'));
  const gw = g9.offsetWidth, gh = g9.offsetHeight, P = g9.parentElement; zs = Math.max(P.offsetWidth / cell.offsetWidth, P.offsetHeight / cell.offsetHeight) * 1.004; cell.style.setProperty('--zs', zs.toFixed(4));
  const cx = cell.offsetLeft - g9.offsetLeft * (cell.offsetParent === g9 ? 0 : 1) + cell.offsetWidth / 2, cy = cell.offsetTop - g9.offsetTop * (cell.offsetParent === g9 ? 0 : 1) + cell.offsetHeight / 2;
  zx = P.offsetWidth / 2 - (g9.offsetLeft - (P.offsetLeft && g9.offsetParent !== P ? P.offsetLeft : 0)) - cx; zy = P.offsetHeight / 2 - (g9.offsetTop - (g9.offsetParent !== P ? P.offsetTop : 0)) - cy; { const pw = cellP.offsetWidth, sw = P.offsetWidth / zs, cut = (cell.offsetWidth - sw) / 2, cutY = (cell.offsetHeight - P.offsetHeight / zs) / 2; zx += cut * zs; zp = [sw * .06 - cellP.offsetLeft, -cutY, Math.min(1, sw * .62 / pw)]; }
  g9.style.transformOrigin = `${cx}px ${cy}px`;
  $$('.own').forEach(o => o.style.visibility = small.matches && calm ? '' : 'hidden'); ph.style.display = stk.style.display = small.matches && calm ? 'none' : '';
  { const s = $('.slot'); ph.style.width = s.offsetWidth + 'px'; ph.style.height = s.offsetHeight + 'px'; trA.measure(); trW.measure(); }
  ringMeasure(); susUkur(); cache();
}
const navA = $$('.nav nav a');
// tirai gelap saat lembar tertutup lembar berikutnya (jauh lebih ringan daripada filter)
const shades = ins.map((h, i) => { if (i === ins.length - 1) return null; const e = document.createElement('i'); e.className = 'shade'; h.append(e); return e; });
/* Semua posisi dihitung sekali di sini, jadi saat menggulir browser tidak perlu mengukur ulang halaman. */
let P = {}, dirty = true;
function cache() {
  const y = scrollY, box = e => { const r = e.getBoundingClientRect(); return { y: r.top + y, h: r.height }; };
  P = { hero: box(hero), hz: box(hz), gal: box(gal), sus: box(sus) };
  P.sheets = sheets.map(s => ({ y: flowTop(s), stick: Math.min(0, H - s.offsetHeight) }));
  const inside = (e, k) => { const r = e.getBoundingClientRect(); return { k, off: r.top - sheets[k].getBoundingClientRect().top, h: r.height }; };
  P.zoom = inside(zoom, 3); P.apps = inside(appsBox, 1); P.webs = inside(websBox, 2);
  P.nav = navA.map(a => flowTop(document.getElementById(a.hash.slice(1))));
  dirty = true;
}
const sheetTop = (i, y) => Math.max(P.sheets[i].y - y, P.sheets[i].stick), topOf = (b, y) => sheetTop(b.k, y) + b.off, pr = (top, h) => clamp(-top / Math.max(1, h - H));
let susL = false, lastT = 0, lastY = scrollY, sy = scrollY, seen = NaN, navOn = null, hzTxt = '', px = 0, py = 0, mx = 0, my = 0;
if (!calm && matchMedia('(pointer:fine)').matches) pin.addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / H - .5; }, { passive: true });
// HP: isi beranda ikut miring mengikuti gerakan tangan (posisi pegang biasa dianggap tegak)
if (!calm && matchMedia('(pointer:coarse)').matches) { let g0 = null, b0 = 0; addEventListener('deviceorientation', e => { if (e.gamma === null || scrollY > H * 2.5) return; if (g0 === null) { g0 = e.gamma; b0 = e.beta; } g0 += (e.gamma - g0) * .012; b0 += (e.beta - b0) * .012; mx = clamp((e.gamma - g0) / 45, -.5, .5); my = clamp((e.beta - b0) / 45, -.5, .5); }, { passive: true }); }
function frame(t) {
  requestAnimationFrame(frame);
  lenis?.raf(t); const dt = Math.min(50, t - lastT || 16), y = scrollY, vv = y - lastY; lastT = t; lastY = y;
  // di HP, animasi mengejar posisi jari dengan halus; di laptop Lenis sudah menghaluskan gulirannya
  sy = lenis || calm || Math.abs(y - sy) > H * 2 ? y : sy + (y - sy) * (1 - Math.exp(-dt / 75)); if (Math.abs(y - sy) < .3) sy = y;
  // galeri tetap bergerak saat digeser atau ditekan
  const gt = P.gal.y - sy; if (gt < H && gt + P.gal.h > 0) { gScroll = pr(gt, P.gal.h) * (N - 1); ringDraw(dt); }
  // adegan catur punya penghalus sendiri, jadi tetap meluncur sebentar setelah guliran berhenti
  const st = P.sus.y - sy; const sl = st < H && st + P.sus.h > 0; if (!calm && (susP < 0 || sl)) susJalan(clamp((pr(st, P.sus.h) - .03) / .9), dt, !susL); susL = sl;
  const inHero = y < P.hero.h, moved = Math.abs(mx - px) + Math.abs(my - py) > .001;
  if (inHero && (moved || dirty || seen !== sy)) { const e = 1 - Math.exp(-dt / 160); px += (mx - px) * e; py += (my - py) * e; const p = pr(P.hero.y - sy, P.hero.h);
    masc.style.translate = `calc(-50% + ${(px * 22).toFixed(2)}px) ${(py * 8).toFixed(2)}px`; masc.style.transform = `perspective(900px) rotateX(${(-py * 26).toFixed(2)}deg) rotateY(${(px * 40).toFixed(2)}deg)`;
    bgE.style.transform = `translate3d(${(px * -20).toFixed(2)}px,${(py * -12).toFixed(2)}px,0) scale(${(1 + p * .12).toFixed(4)})`;
    word.style.transform = `perspective(1300px) translate3d(${(-px * 14).toFixed(2)}px,${(-p * H * .02).toFixed(2)}px,0) rotateX(${(-py * 14).toFixed(2)}deg) rotateY(${(px * 13).toFixed(2)}deg)`; }
  if (seen === sy && !dirty) return; seen = sy; const first = dirty; dirty = false;
  if (inHero || first) { const p = pr(P.hero.y - sy, P.hero.h), q = smooth(clamp((p - .04) / .5)), k = (1 - q) * 50;
    col.style.clipPath = `inset(${k * .8}% ${k}% ${k * .8}% ${k}% round ${(1 - q) * 20}px)`; col.style.visibility = q > .002 ? '' : 'hidden'; pin.classList.toggle('lit', q > .72); hs.forEach(h => h.classList.toggle('on', q > .8)); hb.style.transform = `translate3d(0,${-p * H * .13}px,0)`; }
  const on = y > H * .12; if (on !== navOn) nav.classList.toggle('on', navOn = on);
  let now = -1; P.nav.forEach((v, i) => { if (v - H * .5 <= y) now = i; }); if (now !== navI) { navI = now; navA.forEach((a, i) => a.classList.toggle('act', i === now)); }
  const ht = P.hz.y - sy; if (first || (ht < H && ht + P.hz.h > 0)) { const p = pr(ht, P.hz.h), txt = `0${1 + Math.round(p * (hzN - 1))} / 0${hzN}`; track.style.transform = `translate3d(${-p * hzMax}px,0,0)`; if (!calm) hzC3.forEach(o => { const c = clamp((o.x - p * hzMax) / innerWidth - .5, -1, 1); o.e.style.transform = `perspective(1100px) translateZ(${(-Math.abs(c) * 150).toFixed(1)}px) rotateY(${(-c * 46).toFixed(2)}deg)`; }); if (txt !== hzTxt) hzC.textContent = hzTxt = txt; }
  shades.forEach((e, i) => { if (!e) return; const nx = sheetTop(i + 1, y), c = clamp((H - nx) / H); if (e._c === c) return; e._c = c; e.style.opacity = (c * .45).toFixed(3); ins[i].style.visibility = nx <= 0 ? 'hidden' : ''; });
  trA.frame(topOf(P.apps, sy), P.apps.h); trW.frame(topOf(P.webs, sy), P.webs.h);
  const zt = topOf(P.zoom, sy); if (first || (zt < H && zt + P.zoom.h > 0)) { const p = smooth(clamp((pr(zt, P.zoom.h) - .22) / .6)), s = Math.pow(zs, p), m = (s - 1) / (zs - 1); g9.style.willChange = p > 0 && p < 1 ? 'transform' : ''; g9.style.transform = p ? `translate(${zx * m}px,${zy * m}px) scale(${s})` : ''; cellP.style.transform = p ? `translate(${zp[0] * m}px,${zp[1] * m}px) scale(${lerp(1, zp[2], m)})` : ''; }
}
// hentikan animasi berulang di bagian yang tidak terlihat
const off = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '120px 0px' });
$$('.hero,.band,.about,.folder,.gal,.thanks').forEach(e => off.observe(e));
measure(); let rw = innerWidth, rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(measure, 120); }).observe(document.body);
addEventListener('resize', () => { if (innerWidth !== rw || !small.matches) { rw = innerWidth; measure(); } });
document.fonts?.ready.then(() => { measure(); if (location.hash) go(location.hash.slice(1), true); });
requestAnimationFrame(frame);
window.__go = go;
})();
