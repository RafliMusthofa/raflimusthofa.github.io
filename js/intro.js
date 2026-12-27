// ====== ANIMASI MASUK ====== tesseract 4D + nama -> huruf 3D melayang -> tersusun jadi PORTFOLIO -> beranda (js/intro3d.js).
// Tidak diputar kalau alamatnya memakai #bagian atau HP disetel "kurangi animasi". Ketuk layar untuk melewati.
(() => {
  const root = document.documentElement, box = document.getElementById('intro');
  if (!root.classList.contains('intro')) { box?.remove(); return; }
  clearTimeout(window.__introJaga);
  const $ = q => box.querySelector(q), W = innerWidth, H = innerHeight, wait = ms => new Promise(r => setTimeout(r, ms));
  const bar = $('.in-bar b'), name = $('.in-name'), sub = $('.in-sub'), cv3 = $('.in-3d');
  let ended = false, skip, adegan = null; const skipped = new Promise(r => skip = r);
  scrollTo(0, 0);

  // huruf kecil di sini = huruf berukuran kecil di layar, sama seperti gaya tulisan PoRTFoLIO
  name.innerHTML = ['RaFLI', 'MUsTHoFA'].map(w => `<div>${[...w].map(c => `<span><i class="${c === c.toUpperCase() ? '' : 'k'}">${c.toUpperCase()}</i></span>`).join('')}</div>`).join('');
  const tampil = () => {
    name.style.fontSize = '100px'; name.style.fontSize = Math.min(100 * Math.min(W * .66, 560) / name.offsetWidth, H * .085) + 'px';
    name.style.visibility = sub.style.visibility = 'visible';
    name.querySelectorAll('i').forEach((l, i) => l.animate([{ transform: 'translateY(115%) scaleY(.3)' }, { transform: 'none' }], { duration: 800, delay: i * 40, easing: 'cubic-bezier(.2,1.1,.3,1)', fill: 'both' }));
    sub.animate([{ opacity: 0, letterSpacing: '.5em' }, { opacity: 1, letterSpacing: '.22em' }], { duration: 800, delay: 500, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
  };
  const hilang = (...e) => e.forEach(x => x.animate([{ opacity: 0 }], { duration: 300, fill: 'forwards' }));
  const pergi = () => { name.querySelectorAll('i').forEach((l, i) => l.animate([{ transform: 'none' }, { transform: 'translateY(-118%)' }], { duration: 380, delay: i * 14, easing: 'cubic-bezier(.6,0,.8,.3)', fill: 'both' })); hilang(sub); };

  // posisi huruf PORTFOLIO di halaman, supaya huruf 3D mendarat tepat di atasnya
  function huruf() {
    const mob = matchMedia('(max-width:820px)').matches, m = document.querySelector('#word svg.' + (mob ? 'mob' : 'desk')).getScreenCTM();
    return { d: LETTERS[mob ? 'mob' : 'desk'], bar: mob ? 'M590 20H946V110H590Z' : 'M440 30H1130V114.5H440Z', m: [m.a, m.d, m.e, m.f] };
  }
  // hasil: true kalau adegan selesai dengan huruf tepat di tempatnya
  async function scene() {
    const font = document.fonts.load('800 60px Archivo').catch(() => {});
    for (let i = 0; i < 80 && !window.Intro3D && !window.__introGagal && !ended; i++) await wait(50); // tunggu paling lama 4 detik di jaringan lambat
    await Promise.race([font, wait(800)]); if (ended) return false;
    const K = window.Intro3D; try { adegan = K && K.buat(cv3, W, H, window.__huruf = huruf()); if (adegan) await Promise.race([adegan.siap(), wait(2500)]); } catch { adegan = null; }
    if (ended) return false;
    if (!adegan) { cv3.style.visibility = 'hidden'; tampil(); bar.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 2200, fill: 'both' }); await wait(2300); pergi(); await wait(450); return false; } // HP tanpa WebGL
    return new Promise(done => {
      let t = 0, last = 0, n = 0, berat = 0, a = false, b = false, c = false;
      requestAnimationFrame(function putar(now) {
        if (ended) return done(false);
        const d = last ? now - last : 0; last = now; t = Math.min(K.TUTUP, t + Math.min(d, 50) / 1000); // kalau tersendat, adegan melambat dan tidak melompat
        if (n++ > 6 && n < 70 && d > 26 && ++berat === 14) adegan.ringan(); // HP berat: turunkan ketajaman supaya tetap lancar
        adegan.render(t); bar.style.transform = `scaleX(${t / K.TUTUP})`;
        if (!a && t >= K.NAMA) { a = true; tampil(); } if (!b && t >= K.PERGI) { b = true; pergi(); }
        if (!c && t >= K.TUTUP - .5) { c = true; hilang($('.in-top'), $('.in-bot'), $('.in-bar')); }
        t >= K.TUTUP ? done(true) : requestAnimationFrame(putar);
      });
    });
  }

  box.addEventListener('pointerdown', () => skip(false), { once: true });
  addEventListener('keydown', () => skip(false), { once: true });
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    const pas = await Promise.race([scene().catch(() => false), skipped, wait(24000).then(() => false)]); ended = true;
    if (pas && innerWidth === W) root.classList.add('pas'); // huruf halaman sudah berdiri, tidak perlu naik lagi
    root.classList.remove('intro'); box.classList.add('open'); dispatchEvent(new Event('introdone'));
    await box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: pas ? 320 : 420, easing: 'ease-out', fill: 'forwards' }).finished.catch(() => {});
    box.remove(); history.scrollRestoration = 'auto'; try { adegan?.buang(); } catch {}
  }));
})();
