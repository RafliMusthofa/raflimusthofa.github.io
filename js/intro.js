// ====== ANIMASI MASUK ====== catur 3D (js/catur3d.js) -> nama -> papan catur menutup layar -> beranda.
// Tidak diputar kalau alamatnya memakai #bagian atau HP disetel "kurangi animasi". Ketuk layar untuk melewati.
(() => {
  const root = document.documentElement, box = document.getElementById('intro');
  if (!root.classList.contains('intro')) { box?.remove(); return; }
  clearTimeout(window.__introJaga);
  const $ = q => box.querySelector(q), W = innerWidth, H = innerHeight, tall = H > W, wait = ms => new Promise(r => setTimeout(r, ms)), c01 = v => Math.min(1, Math.max(0, v));
  const bar = $('.in-bar b'), name = $('.in-name'), sub = $('.in-sub'), cv3 = $('.in-3d');
  let ended = false, skip, adegan = null; const skipped = new Promise(r => skip = r);
  scrollTo(0, 0);

  // huruf kecil di sini = huruf berukuran kecil di layar, sama seperti gaya tulisan PoRTFoLIO
  name.innerHTML = ['RaFLI', 'MUsTHoFA'].map(w => `<div>${[...w].map(c => `<span><i class="${c === c.toUpperCase() ? '' : 'k'}">${c.toUpperCase()}</i></span>`).join('')}</div>`).join('');
  const fit = () => { const max = Math.min(W * .86, 860); name.style.fontSize = '100px'; const w = Math.max(...[...name.children].map(d => d.offsetWidth)); name.style.fontSize = Math.min(100 * max / w, H * .17) + 'px'; };
  const tampil = () => {
    fit(); name.style.visibility = sub.style.visibility = 'visible';
    name.querySelectorAll('i').forEach((l, i) => l.animate([{ transform: 'translateY(115%) scaleY(.3)' }, { transform: 'none' }], { duration: 800, delay: i * 50, easing: 'cubic-bezier(.2,1.1,.3,1)', fill: 'both' }));
    sub.animate([{ opacity: 0, letterSpacing: '.5em' }, { opacity: 1, letterSpacing: '.22em' }], { duration: 900, delay: 700, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
  };
  const pergi = () => {
    name.querySelectorAll('i').forEach((l, i) => l.animate([{ transform: 'none' }, { transform: 'translateY(-118%)' }], { duration: 420, delay: i * 18, easing: 'cubic-bezier(.6,0,.8,.3)', fill: 'both' }));
    [sub, $('.in-top'), $('.in-bot'), $('.in-bar')].forEach(e => e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'both' }));
  };

  // hasil: true kalau adegan selesai tepat dengan papan memenuhi layar
  async function scene() {
    const huruf = document.fonts.load('800 60px Archivo').catch(() => {});
    for (let i = 0; i < 80 && !window.Catur3D && !window.__introGagal && !ended; i++) await wait(50); // tunggu paling lama 4 detik di jaringan lambat
    await Promise.race([huruf, wait(800)]); if (ended) return false;
    const K = window.Catur3D; try { adegan = K && K.buat(cv3, W, H); } catch { adegan = null; }
    if (!adegan) { tampil(); bar.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 2200, fill: 'both' }); await wait(2300); pergi(); await wait(450); return false; } // HP tanpa WebGL
    await Promise.race([adegan.siap(), wait(2500)]); if (ended) return false;
    return new Promise(done => {
      let t = 0, last = 0, n = 0, berat = 0, a = false, b = false;
      requestAnimationFrame(function putar(now) {
        if (ended) return done(false);
        const d = last ? now - last : 0; last = now; t += Math.min(d, 60) / 1000; // kalau tersendat, adegan melambat dan tidak melompat
        if (n++ > 6 && n < 60 && d > 30 && ++berat === 14) adegan.ringan(); // HP berat: turunkan ketajaman supaya tetap lancar
        const u = Math.min(t, K.TUTUP); adegan.render(u); bar.style.transform = `scaleX(${u / K.TUTUP})`;
        if (!a && t >= K.NAMA) { a = true; tampil(); } if (!b && t >= K.TUTUP - 1.45) { b = true; pergi(); }
        t >= K.TUTUP ? done(true) : requestAnimationFrame(putar);
      });
    });
  }

  // kotak catur 2D: menyambung papan 3D (pas) atau menutup layar sendiri, lalu mengecil dan membuka beranda
  function checker(pas) {
    const cv = $('.in-cv'), g = cv.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d; g.scale(d, d); cv.style.visibility = 'visible';
    const n = tall ? 6 : 12, s = W / n, m = Math.ceil(H / s), far = n + m - 2, SP = 420, ONE = 340, IN = pas ? 240 : SP + ONE, HOLD = 60, terang = (pas && adegan.terang) || ((x, y) => (x + y) % 2);
    const ease = p => 1 - Math.pow(1 - p, 3); let a = 0, open = false;
    return new Promise(done => requestAnimationFrame(function draw(t) {
      a = a || t; const q = t - a;
      if (q >= IN && !open) { open = true; box.classList.add('open'); root.classList.remove('intro'); dispatchEvent(new Event('introdone')); }
      g.clearRect(0, 0, W, H); g.globalAlpha = pas ? c01(q / IN) : 1;
      for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
        const l = (x + m - 1 - y) / far * SP, k = q < IN + HOLD ? (pas ? 1 : ease(c01((q - l) / ONE))) : 1 - Math.pow(c01((q - IN - HOLD - l) / ONE), 2); if (k <= 0) continue;
        const z = s * k + (k === 1 ? 1 : 0); g.fillStyle = terang(x, y) ? '#f5f5f3' : '#0e0e0e'; g.fillRect(x * s + (s - s * k) / 2, y * s + (s - s * k) / 2, z, z);
      }
      q < IN + HOLD + SP + ONE ? requestAnimationFrame(draw) : done();
    }));
  }

  box.addEventListener('pointerdown', () => skip(false), { once: true });
  addEventListener('keydown', () => skip(false), { once: true });
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    const pas = await Promise.race([scene().catch(() => false), skipped, wait(22000).then(() => false)]); ended = true;
    await checker(pas); box.remove(); history.scrollRestoration = 'auto'; try { adegan?.buang(); } catch {}
  }));
})();
