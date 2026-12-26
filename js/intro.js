// ====== ANIMASI MASUK ====== hitungan + tumpukan proyek -> nama -> kotak catur -> beranda.
// Tidak diputar kalau alamatnya memakai #bagian atau HP disetel "kurangi animasi". Ketuk layar untuk melewati.
(() => {
  const root = document.documentElement, box = document.getElementById('intro');
  if (!root.classList.contains('intro')) { box?.remove(); return; }
  const $ = q => box.querySelector(q), W = innerWidth, H = innerHeight, tall = H > W, wait = ms => new Promise(r => setTimeout(r, ms));
  const pics = [...box.querySelectorAll('.in-pic')], num = $('.in-num'), bar = $('.in-bar b'), name = $('.in-name');
  let ended = false, skip; const skipped = new Promise(r => skip = r);
  scrollTo(0, 0);

  // huruf kecil di sini = huruf berukuran kecil di layar, sama seperti gaya tulisan PoRTFoLIO
  name.innerHTML = ['RaFLI', 'MUsTHoFA'].map(w => `<div>${[...w].map(c => `<span><i class="${c === c.toUpperCase() ? '' : 'k'}">${c.toUpperCase()}</i></span>`).join('')}</div>`).join('');
  const fit = () => { const max = Math.min(W * .86, 900); name.style.fontSize = '100px'; const w = Math.max(...[...name.children].map(d => d.offsetWidth)); name.style.fontSize = Math.min(100 * max / w, H * .2) + 'px'; };

  const rot = [-7, 5, -3, 8, -5, 3];
  // tempat akhir foto: tiga di atas nama, tiga di bawahnya
  const spot = tall ? [[-.34, -.31], [.36, -.27], [.02, -.4], [-.36, .27], [.34, .31], [-.02, .4]] : [[-.36, -.3], [.36, -.32], [0, -.4], [-.34, .32], [.36, .3], [.02, .41]];
  const at = (x, y, r, s) => `translate(-50%,-50%) translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;

  let t0 = 0; const DUR = 1500;
  const count = t => { if (ended) return; const p = Math.min(1, Math.max(0, (t - t0) / DUR)), e = p * p * (3 - 2 * p); num.textContent = Math.round(e * 100); bar.style.transform = `scaleX(${e})`; if (p < 1) requestAnimationFrame(count); };

  async function scene() {
    await Promise.race([Promise.all([document.fonts.load('800 60px Archivo'), ...pics.map(p => p.querySelector('img').decode().catch(() => {}))]), wait(1200)]);
    if (ended) return; fit();
    await new Promise(r => requestAnimationFrame(t => { t0 = t; count(t); r(); }));
    pics.forEach((p, i) => p.animate([{ opacity: 0, transform: at(0, -H * .07, rot[i] * 3, 1.7) }, { opacity: 1, offset: .35 }, { opacity: 1, transform: at(0, 0, rot[i], 1) }], { duration: 380, delay: 60 + i * 200, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'both' }));
    await wait(DUR); if (ended) return;
    pics.forEach((p, i) => p.animate([{ opacity: 1, transform: at(0, 0, rot[i], 1) }, { opacity: 1, transform: at(spot[i][0] * W, spot[i][1] * H, rot[i] * 1.6, tall ? .62 : .72) }], { duration: 750, delay: (5 - i) * 25, easing: 'cubic-bezier(.3,1.25,.4,1)', fill: 'both' }));
    // angka dan tulisan tepi keluar supaya tidak bertabrakan dengan foto
    [['.in-num', 60], ['.in-top', -40], ['.in-bot>:last-child', 40]].forEach(([q, y]) => $(q).animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${y}px)` }], { duration: 260, easing: 'ease-in', fill: 'both' }));
    name.style.visibility = 'visible';
    name.querySelectorAll('i').forEach((l, i) => l.animate([{ transform: 'translateY(115%) scaleY(.3)' }, { transform: 'none' }], { duration: 620, delay: 90 + i * 42, easing: 'cubic-bezier(.2,1.2,.3,1)', fill: 'both' }));
    await wait(1500);
  }

  // kotak catur menutup layar, adegan diganti beranda, lalu kotaknya mengecil lagi
  function checker() {
    const cv = $('canvas'), g = cv.getContext('2d'), d = Math.min(devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d; g.scale(d, d); cv.style.visibility = 'visible';
    const n = tall ? 6 : 12, s = W / n, m = Math.ceil(H / s), far = n + m - 2, SP = 330, ONE = 280, HOLD = 90, IN = SP + ONE;
    const ease = p => 1 - Math.pow(1 - p, 3), c01 = v => Math.min(1, Math.max(0, v)); let a = 0, open = false;
    return new Promise(done => requestAnimationFrame(function draw(t) {
      a = a || t; const q = t - a;
      if (q >= IN && !open) { open = true; box.classList.add('open'); root.classList.remove('intro'); dispatchEvent(new Event('introdone')); }
      g.clearRect(0, 0, W, H);
      for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) {
        const l = (x + m - 1 - y) / far * SP, k = q < IN + HOLD ? ease(c01((q - l) / ONE)) : 1 - Math.pow(c01((q - IN - HOLD - l) / ONE), 2); if (k <= 0) continue;
        const z = s * k + (k === 1 ? 1 : 0); g.fillStyle = (x + y) % 2 ? '#f5f5f3' : '#191919'; g.fillRect(x * s + (s - s * k) / 2, y * s + (s - s * k) / 2, z, z);
      }
      q < IN * 2 + HOLD ? requestAnimationFrame(draw) : done();
    }));
  }

  box.addEventListener('pointerdown', () => skip(), { once: true });
  addEventListener('keydown', () => skip(), { once: true });
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    await Promise.race([scene().catch(() => {}), skipped]); ended = true;
    await checker(); box.remove(); history.scrollRestoration = 'auto';
  }));
})();
