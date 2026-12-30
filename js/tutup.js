/* Penutup: huruf-huruf kode terbang menyusun kalimat mengikuti tombol geser. Ganti isinya di KODE dan KALIMAT.
   Huruf yang tidak terpakai menjadi satu garis titik di bawah kalimat ("satu baris"). Uji: tools/foto/tutup.cjs */
(() => {
const S = document.querySelector('.tutup'); if (!S) return;
const KODE = ["// penutup.js", "const kamu = await mampir(situs)", "const ide  = kamu.cerita()", "", "if (ide) {", "  bikin(ide, { bareng: true })", "}", "", "return terimaKasih"];
const KALIMAT = ['Semua berawal dari satu baris kode.', 'Baris berikutnya, cerita kamu.'], TULIS = ['Geser untuk menjalankan', 'Geser lagi', 'Sampai jumpa di bawah ↓'];
const cv = S.querySelector('canvas'), cx = cv.getContext('2d'), rel = S.querySelector('.tt-rel'), knop = S.querySelector('.tt-knop'), ket = S.querySelector('.tt-ket');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = t => t * t * (3 - 2 * t);
const MONO = 'ui-monospace,"Cascadia Code","JetBrains Mono",Menlo,Consolas,"Droid Sans Mono",monospace', GADING = '#f3ecdf', REDUP = '#a49d91';
const pola = /(\/\/.*)|\b(const|await|if|return|true)\b|([\w$]+(?=\())|([^\w\s])/g;
let H = [], W = 0, T = 0, D = 1, jalur = 1, tuju = 0, p = 0, v = 0, tampak = false, jalan = false, lalu = 0, seret = null, sentuh = false, tahap = -1, contek = 0;

// setiap huruf digambar sekali ke kanvas kecil, setelah itu hanya digeser: ringan untuk layar 120 Hz
const simpan = new Map();
function cap(ch, font, uk, warna) {
  const k = ch + font + uk + warna; if (simpan.has(k)) return simpan.get(k);
  const c = document.createElement('canvas'), x = c.getContext('2d'), s = Math.ceil(uk * 1.7 * D); c.width = c.height = s; x.scale(D, D); x.font = font.replace('#', uk); if ('fontStretch' in x) x.fontStretch = font.includes('Archivo') ? 'semi-expanded' : 'normal';
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = warna; x.fillText(ch, s / D / 2, s / D * .68); const r = { c, s: s / D }; simpan.set(k, r); return r;
}
const AR = '650 #px Archivo', MN = `500 #px ${MONO}`;

function susun() {
  const r = cv.getBoundingClientRect(); if (!r.width) return; W = r.width; T = r.height; D = Math.min(devicePixelRatio || 1, 2.5); cv.width = Math.round(W * D); cv.height = Math.round(T * D); simpan.clear(); H = [];
  const kecil = W < 820, uk = Math.round(Math.min(W * .86 / (32 * .602), T / 15, 27)), lh = uk * 1.62; cx.font = MN.replace('#', uk); if ('fontStretch' in cx) cx.fontStretch = 'normal'; const lb = cx.measureText('m').width, x0 = (W - lb * 32) / 2, y0 = T / 2 - KODE.length * lh / 2 + uk;
  KODE.forEach((l, j) => { const wr = Array(l.length).fill('#d6d0c4'); for (const m of l.matchAll(pola)) wr.fill(m[1] ? '#7f8b74' : m[2] ? '#7fa9d6' : m[3] ? '#e3cf9a' : '#9a948a', m.index, m.index + m[0].length);
    [...l].forEach((ch, i) => ch !== ' ' && H.push({ g: [{ ch, x: x0 + (i + .5) * lb, y: y0 + j * lh, s: cap(ch, MN, uk, wr[i]) }] })); });
  const n = H.length;
  KALIMAT.forEach((kal, q) => {
    let u = Math.round(Math.min(W * (kecil ? .118 : .078), 112)), brs; const uks = t => cx.measureText(t).width, maks = W * (kecil ? .9 : .84);
    for (;; u -= 2) { cx.font = AR.replace('#', u); if ('fontStretch' in cx) cx.fontStretch = 'semi-expanded'; brs = []; for (const k of kal.split(' ')) { const t = brs.length ? brs.at(-1) + ' ' + k : k; if (brs.length && uks(t) <= maks) brs[brs.length - 1] = t; else brs.push(k); } if (u < 24 || (brs.every(b => uks(b) <= maks) && brs.length * u * 1.1 < T * .74)) break; }
    const lk = u * 1.1, ya = T / 2 - brs.length * lk / 2 + u * .72, sisa = new Set(H.map((_, i) => i)), butuh = [];
    // baris terakhir kalimat paling terang, seperti judul lain di situs ini
    brs.forEach((b, j) => { const xl = (W - uks(b)) / 2; [...b].forEach((ch, i) => { if (ch === ' ') return; const a = uks(b.slice(0, i)), z = uks(b.slice(0, i + 1)); butuh.push({ ch, x: xl + (a + z) / 2, y: ya + j * lk, s: cap(ch, AR, u, j < brs.length / 2 && brs.length > 1 ? REDUP : GADING) }); }); });
    // pakai huruf yang sama dulu, yang terdekat; sisanya huruf apa saja
    const ambil = (b, sama) => { let id = -1, d = 1e9; for (const i of sisa) { const h = H[i]; if (sama && !h.g.some(g => g && g.ch.toLowerCase() === b.ch.toLowerCase())) continue; const e = Math.hypot(h.g[q].x - b.x, h.g[q].y - b.y); if (e < d) { d = e; id = i; } } if (id >= 0) { sisa.delete(id); H[id].g[q + 1] = b; } return id >= 0; };
    butuh.filter(b => !ambil(b, true)).forEach(b => ambil(b, false));
    const yb = ya + (brs.length - 1) * lk + u * .62, pj = Math.min(W * .62, 560), s = [...sisa].sort((a, b) => H[a].g[q].x - H[b].g[q].x); s.forEach((i, k) => H[i].g[q + 1] = { ch: '', x: W / 2 - pj / 2 + pj * (k + .5) / s.length, y: yb, s: null });
  });
  // tiap huruf punya jeda dan lengkung sendiri, tetap sama di setiap pemuatan
  H.forEach((h, i) => { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12543.1234; h.a = a - Math.floor(a); h.b = b - Math.floor(b); }); if (n < 60) return;
  jalur = rel.clientWidth - knop.offsetWidth - 10; gambar(); intip();
}
// gambar kode yang sama di kotak "BARIS TERAKHIR", pas di posisi yang sama saat kotaknya memenuhi layar
const kecilan = document.querySelector('.cell.ph canvas');
function intip() {
  if (!kecilan) return; const w = kecilan.offsetWidth, t = kecilan.offsetHeight, d = Math.min(D, 2); if (!w) return; kecilan.width = Math.round(w * d); kecilan.height = Math.round(t * d); const x = kecilan.getContext('2d'); x.scale(d, d); const dy = (t - S.parentElement.offsetHeight) / 2 + cv.offsetTop;
  H.forEach(({ g: [a] }) => x.drawImage(a.s.c, a.x - a.s.s / 2, a.y + dy - a.s.s * .68, a.s.s, a.s.s));
}
function gambar() {
  cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, T); const t = clamp(p, 0, 2), k = Math.min(1, Math.floor(t)), f = t - k, amp = Math.min(W, T) * .3;
  for (const h of H) {
    const A = h.g[k], B = h.g[k + 1], q = clamp((f - h.a * .42) / .58), e = sm(q), b = Math.sin(Math.PI * q), x = A.x + (B.x - A.x) * e + (h.b - .5) * 2 * amp * b, y = A.y + (B.y - A.y) * e - (h.a - .35) * amp * b, rot = (h.b - .5) * 3.2 * b, m = clamp((q - .25) / .5);
    if (rot || b) { const c = Math.cos(rot) * D, s = Math.sin(rot) * D; cx.setTransform(c, s, -s, c, x * D, y * D); } else cx.setTransform(D, 0, 0, D, x * D, y * D);
    const tulis = (g, al, lain, u) => { if (al < .01) return; cx.globalAlpha = al; if (!g.s) { cx.fillStyle = '#b8b0a2'; cx.fillRect(-1.6, -1.6, 3.2, 3.2); return; } const z = g.s.s * (lain?.s ? 1 + (lain.s.s / g.s.s - 1) * u : 1 - u * .7); cx.drawImage(g.s.c, -z / 2, -z * .68, z, z); };
    tulis(A, 1 - m, B, e); tulis(B, m, A, 1 - e);
  }
  cx.globalAlpha = 1; knop.style.transform = `translate3d(${t / 2 * jalur}px,0,0)`; rel.style.setProperty('--p', t / 2);
  const n = Math.round(t); if (n !== tahap && Math.abs(t - n) < .3) { tahap = n; ket.textContent = TULIS[n]; knop.setAttribute('aria-valuenow', n); knop.setAttribute('aria-valuetext', n ? KALIMAT[n - 1] : 'Kode'); S.classList.toggle('usai', n === 2); S.classList.toggle('separuh', n === 1); }
}
function frame(w) {
  if (!tampak) { jalan = false; return; } const dt = Math.min(.05, (w - (lalu || w)) / 1000); lalu = w;
  // sebelum disentuh, tombolnya mengintip sedikit ke kanan sebagai petunjuk
  let to = tuju; if (!sentuh && !calm) { contek += dt; const c = contek % 3.4; to = c > 1.2 && c < 1.75 ? .3 : 0; }
  const o = seret ? 34 : sentuh ? 5.2 : 8, x = p - to, j = (v + o * x) * dt, e = Math.exp(-o * dt); v = (v - o * j) * e; p = to + (x + j) * e; if (calm && !seret) p = to;
  if (Math.abs(to - p) < .0004 && Math.abs(v) < .002) { p = to; v = 0; } gambar();
  if (p === to && !seret && (sentuh || calm)) { jalan = false; return; } requestAnimationFrame(frame);
}
const mulai = () => { if (tampak && !jalan) { jalan = true; lalu = 0; requestAnimationFrame(frame); } };
// geser dari tombol, relnya, atau langsung di atas tulisannya
S.querySelectorAll('canvas,.tt-rel').forEach(el => {
  el.onpointerdown = e => { if (seret || e.button) return; sentuh = true; seret = { id: e.pointerId, x: e.clientX, p, px: e.clientX, t: e.timeStamp, v: 0, g: 0, k: el === cv ? Math.min(W * .75, 620) : jalur }; tuju = p; el.setPointerCapture(e.pointerId); S.classList.add('pegang'); mulai(); };
  el.onpointermove = e => { if (!seret || e.pointerId !== seret.id) return; const d = e.timeStamp - seret.t; seret.g = Math.max(seret.g, Math.abs(e.clientX - seret.x)); if (d > 4) { seret.v = seret.v * .4 + (e.clientX - seret.px) / d * .6; seret.px = e.clientX; seret.t = e.timeStamp; } tuju = clamp(seret.p + (e.clientX - seret.x) / seret.k * 2, 0, 2); mulai(); };
  el.onpointerup = el.onpointercancel = e => { if (!seret || e.pointerId !== seret.id) return; const s = seret; seret = null; S.classList.remove('pegang'); const a = Math.round(s.p);
    if (e.type === 'pointercancel') tuju = Math.round(tuju); else if (s.g < 6) tuju = a === 2 ? 0 : a + 1; else { let n = Math.round(tuju); if (n === a && (Math.abs(s.v) > .25 || Math.abs(tuju - a) > .22)) n += Math.sign(tuju - a); tuju = clamp(n, 0, 2); } mulai(); };
});
knop.onkeydown = e => { const g = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, Home: -2, End: 2 }[e.key]; if (!g) return; e.preventDefault(); sentuh = true; tuju = clamp(Math.round(tuju) + g, 0, 2); mulai(); };
S.addEventListener('buka', e => { tampak = e.detail; mulai(); });
let ukT = 0; const ro = new ResizeObserver(() => { clearTimeout(ukT); ukT = setTimeout(susun, 80); }); ro.observe(cv); if (kecilan) ro.observe(kecilan);
document.fonts.load('650 40px Archivo').then(susun, susun);
window.__tutup = () => ({ p, tuju, huruf: H.length });
})();
