/* Panggung foto di About: nama di belakang foto, warna asli "mencair" mengikuti jari/kursor, dan ruang kerja di belakangnya berjalan dari pagi sampai malam mengikuti guliran.
   Foto: tools/foto. Ruang kerja (render Blender): tools/ruang. */
(() => {
const S = document.querySelector('.potret'); if (!S) return;
const $ = q => S.querySelector(q), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const W = ['pagi', 'siang', 'senja', 'malam'], clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = t => t * t * (3 - 2 * t);
const ruang = $('.pt-ruang'), sur = $('.pt-surya'), kerja = $('.pt-kerja span'), foto = $('.pt-foto'), mono = foto.querySelector('img'), cv = foto.querySelector('canvas'), cx = cv.getContext('2d'), inp = $('input'), ket = $('.pt-ket'), nama = $('.pt-nama'), fase = [...S.querySelectorAll('.pt-fase b')]; let faseI = -1;

/* ---------- cahaya ---------- */
const K = [[0, 3], [4.6, 3], [6.2, 0], [8, 0], [10.5, 1], [15, 1], [17.4, 2], [18.1, 2], [19.6, 3], [24, 3]], 
  // foto ikut kena cahaya: [terang, sepia, putar warna, jenuh]
  FOTO = [[1, .42, -8, 1.25], [1.1, 0, 0, 1], [.94, .7, -32, 1.4], [.5, .55, 175, 1.15]], camp = (x, y, w) => x + (y - x) * w;
// ruang kerja: gambar berdiri untuk HP, melebar untuk laptop
const tegak = matchMedia('(max-aspect-ratio:4/5)'), lap = W.map(() => { const e = new Image(); e.alt = ''; e.decoding = 'async'; e.style.opacity = 0; ruang.append(e); return e; }),
  // nama krom 3D yang memantulkan ruangannya, satu gambar per waktu (tools/huruf)
  krom = W.map(() => { const e = new Image(); e.alt = ''; e.decoding = 'async'; e.style.opacity = 0; nama.append(e); return e; });
const muat = k => [[lap[k], 'k', '30a'], [krom[k], 'n-rafli', '30d']].forEach(([e, n, v]) => { const u = `img/${n}-${tegak.matches ? 'h' : 'd'}-${W[k]}.webp?v=${v}`; if (e.getAttribute('src') !== u) { e.src = u; e.decode?.().catch(() => {}); } });
tegak.addEventListener('change', () => lap.forEach((e, k) => e.src && muat(k)));
// yang dikerjakan di tiap waktu, diketik satu per satu
const KERJA = ['git pull', 'npm run dev', 'npm test', 'deploy --prod']; let ketikan = 0;
const ketik = s => { clearInterval(ketikan); if (calm) { kerja.textContent = s; return; } let n = 0; kerja.textContent = ''; ketikan = setInterval(() => { kerja.textContent = s.slice(0, ++n); if (n >= s.length) clearInterval(ketikan); }, 55); };
const jam = h => { const m = Math.round(h * 60) % 1440; return `${String(m / 60 | 0).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`; };
let siap = false; const sebut = h => h < 4.5 ? 'Malam' : h < 10 ? 'Pagi' : h < 15 ? 'Siang' : h < 18.5 ? 'Sore' : 'Malam';
function cahaya(h) {
  let i = 0; while (i < K.length - 2 && h > K[i + 1][0]) i++;
  const a = K[i][1], b = K[i + 1][1], w = a === b ? 0 : sm(clamp((h - K[i][0]) / (K[i + 1][0] - K[i][0]))), atas = Math.max(a, b);
  W.forEach((_, k) => { const o = k === atas ? (a === b ? 1 : k === b ? w : 1 - w) : k === a || k === b ? 1 : 0; if (o && siap) muat(k); for (const e of [lap[k], krom[k]]) { e.style.opacity = o; e.style.visibility = o ? '' : 'hidden'; } });
  { const x = FOTO[a], y = FOTO[b], v = x.map((q, i) => camp(q, y[i], w)); if (a !== b) { const besar = Math.abs(x[2] - y[2]) > 90; if (besar) { v[2] = w < .5 ? x[2] : y[2]; v[1] = camp(w < .5 ? x[1] : 0, w < .5 ? 0 : y[1], w < .5 ? w * 2 : w * 2 - 1); } }
    mono.style.filter = `sepia(${v[1].toFixed(3)}) hue-rotate(${v[2].toFixed(1)}deg) saturate(${v[3].toFixed(3)}) brightness(${v[0].toFixed(3)})`;
  }
  { const t = clamp((h - 5.2) / 13.8), tinggi = Math.sin(Math.PI * t); sur.style.opacity = (clamp(Math.min(t, 1 - t) * 9) * (1 - .45 * tinggi)).toFixed(3); sur.style.setProperty('--sw', `255 ${Math.round(150 + 95 * tinggi)} ${Math.round(70 + 155 * tinggi)}`); sur.style.transform = `translate(${(4 + 92 * t).toFixed(2)}cqw,${(46 - 40 * tinggi).toFixed(2)}cqh)`; }
  inp.style.setProperty('--v', h / 24); inp.setAttribute('aria-valuetext', 'pukul ' + jam(h));
  ket.textContent = jam(h);
  const f = ['Pagi', 'Siang', 'Sore', 'Malam'].indexOf(sebut(h)); if (f !== faseI) { faseI = f; fase.forEach((e, i) => e.className = i === f ? 'on' : i < f ? 'lewat' : ''); ketik(KERJA[f]); }
}
/* Waktu mengikuti guliran: pagi di awal panggung, malam di akhir (titik-titiknya di G4). Slider tetap bisa digeser; begitu digulir lagi, waktunya kembali ikut guliran. */
const G4 = [[0, 6.6], [.13, 7.4], [.27, 11], [.43, 13.5], [.56, 17.2], [.7, 18], [.83, 20.4], [1, 23]], MULAI = G4[0][1]; let kini = MULAI, tuju = MULAI, gerak = false, wkt = 0, gy = scrollY;
const dariGulir = () => { const r = S.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - S.firstElementChild.offsetHeight)); let i = 0; while (i < G4.length - 2 && p > G4[i + 1][0]) i++; const [p0, h0] = G4[i], [p1, h1] = G4[i + 1]; return h0 + (h1 - h0) * (p - p0) / (p1 - p0); };
const pasang = h => { kini = h; inp.value = h; cahaya(h); };
function kejar(t) { const dt = Math.min(50, t - wkt || 16); wkt = t; const d = tuju - kini; if (Math.abs(d) < .008) { pasang(tuju); gerak = false; return; } pasang(kini + d * (1 - Math.exp(-dt / 130))); requestAnimationFrame(kejar); }
const gulir = () => { if (Math.abs(scrollY - gy) < 1) return; gy = scrollY; const h = dariGulir(); if (h === tuju && h === kini) return; tuju = h; if (!gerak) { gerak = true; wkt = 0; requestAnimationFrame(kejar); } };
pasang(tuju = dariGulir()); addEventListener('scroll', gulir, { passive: true });
inp.addEventListener('input', () => { tuju = kini = +inp.value; cahaya(kini); });

/* ---------- warna yang mencair ---------- */
const N = 168, M = N, F = new Float32Array(N * M), G = new Float32Array(N * M), noise = new Float32Array(256 * 256);
{ const r = [...Array(6)].map((_, i) => [1 + i % 3 + (i > 2), 1 + (i * 2) % 5, i * 1.7]); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { let v = 0; for (const [a, b, c] of r) v += Math.sin((x * a + y * b) / 256 * 6.2832 + c + 1.6 * Math.sin((y * a - x * b) / 256 * 6.2832 + c * 2)); noise[y * 256 + x] = v / 6; } }
const nz = (x, y) => noise[((y & 255) << 8) | (x & 255)];
const kan = () => { const c = document.createElement('canvas'); c.width = N; c.height = M; return c; };
const cA = kan(), cB = kan(), xA = cA.getContext('2d'), xB = cB.getContext('2d'), dA = xA.createImageData(N, M), dB = xB.createImageData(N, M);
for (let i = 0; i < N * M; i++) { dA.data[i * 4 + 3] = 0; dB.data[i * 4] = 255; dB.data[i * 4 + 1] = 246; dB.data[i * 4 + 2] = 226; }
const warna = new Image(); let ada = false, tampak = false, jalan = false, px = .5, py = .6, tx = .5, ty = .6, akhir = -1e9, lalu = 0, isi = 0;
function tetes(x, y, r, k) {
  const X = x * N, Y = y * M, R = r * N, a = Math.max(0, X - R | 0), b = Math.min(N - 1, X + R | 0), c = Math.max(0, Y - R | 0), d = Math.min(M - 1, Y + R | 0);
  for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const q = 1 - ((i - X) ** 2 + (j - Y) ** 2) / (R * R); if (q > 0) { const o = j * N + i; F[o] = Math.min(1, F[o] + q * q * k); } }
}
function gambar(t) {
  if (!tampak) { jalan = false; return; } requestAnimationFrame(gambar);
  const dt = Math.min(50, t - lalu || 16); lalu = t; const k = dt / 16.7;
  // tanpa sentuhan, warnanya berkelana sendiri supaya efeknya kelihatan
  if (t - akhir > 1800) { const s = t / 1000; tx = .5 + .2 * Math.sin(s * .83) + .07 * Math.sin(s * 1.9); ty = .46 + .25 * Math.sin(s * .57 + 1) + .05 * Math.cos(s * 2.1); }
  const e = 1 - Math.exp(-dt / (t - akhir > 1800 ? 420 : 70)), ox = px, oy = py; px += (tx - px) * e; py += (ty - py) * e;
  const n = Math.min(12, 1 + Math.hypot(px - ox, py - oy) * 40 | 0); for (let i = 1; i <= n; i++) tetes(ox + (px - ox) * i / n, oy + (py - oy) * i / n, .17, .17 * k / Math.sqrt(n));
  // aliran: tiap titik mengambil isi tetangganya yang digeser riak, lalu memudar
  const u = t * .012 | 0, pud = Math.pow(.972, k); isi = 0;
  for (let j = 1; j < M - 1; j++) for (let i = 1; i < N - 1; i++) {
    const o = j * N + i; let v = 0; if (F[o] + F[o - 1] + F[o + 1] + F[o - N] + F[o + N] > .004) { const a = nz(i * 2 + u, j * 2), b = nz(i * 2 + 90, j * 2 - u); const q = clamp(j + Math.round(b * 1.5), 1, M - 2) * N + clamp(i + Math.round(a * 1.5), 1, N - 2);
      v = (F[o] * .5 + (F[q] + F[q - 1] + F[q + 1] + F[q - N] + F[q + N]) * .1) * pud; if (v < .003) v = 0; } G[o] = v; }
  F.set(G); const A = dA.data, B = dB.data;
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const o = j * N + i, f = F[o]; let a = 0, b = 0; if (f > .02) { const g = Math.abs(F[o + 1] - F[o - 1]) + Math.abs(F[o + N] - F[o - N]), v = f + .11 * nz(i * 3 - u, j * 3 + u) + .03 * nz(i * 5, j * 5 + u), l = .035 + g * .42; a = clamp((v - .24) / (.05 + g * .3)); const d = (v - .27) / l; b = Math.exp(-d * d) * clamp(g * 14, .12, 1); if (a > 0) isi++; } A[o * 4 + 3] = a * 255; B[o * 4 + 3] = b * 235; }
  xA.putImageData(dA, 0, 0); xB.putImageData(dB, 0, 0); const w = cv.width, h = cv.height;
  cx.globalCompositeOperation = 'source-over'; cx.clearRect(0, 0, w, h); if (!isi) return; cx.drawImage(cA, 0, 0, w, h);
  cx.globalCompositeOperation = 'source-in'; cx.drawImage(warna, 0, 0, w, h); cx.globalCompositeOperation = 'source-over'; cx.drawImage(cB, 0, 0, w, h); cx.globalCompositeOperation = 'destination-in'; cx.drawImage(warna, 0, 0, w, h);
}
const mulai = () => { if (ada && tampak && !jalan && !calm) { jalan = true; lalu = 0; requestAnimationFrame(gambar); } };
const ukur = () => { const r = Math.min(devicePixelRatio || 1, 1.75), w = Math.min(1100, Math.round(foto.clientWidth * r)), h = Math.round(w * foto.clientHeight / foto.clientWidth); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };
const arah = (x, y) => { const r = foto.getBoundingClientRect(); tx = clamp((x - r.left) / r.width, -.2, 1.2); ty = clamp((y - r.top) / r.height, -.2, 1.2); akhir = performance.now(); };
S.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && e.target !== inp) arah(e.clientX, e.clientY); }, { passive: true });
for (const n of ['touchstart', 'touchmove']) S.addEventListener(n, e => { if (e.target !== inp) arah(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
new ResizeObserver(ukur).observe(foto);
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); siap = true; cahaya(+inp.value); [0, 1, 2, 3].forEach(muat); warna.onload = () => (warna.decode ? warna.decode().catch(() => {}) : Promise.resolve()).then(() => { ada = true; mulai(); }); warna.src = 'img/p-warna.webp?v=29c'; } }, { rootMargin: '150% 0px' }).observe(S);
new IntersectionObserver(es => { tampak = es[es.length - 1].isIntersecting; if (tampak) mulai(); }).observe(S);
})();
