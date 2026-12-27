// ====== ANIMASI MASUK (5 detik) ====== video catur HD (tools/catur-hd): ratu menjatuhkan raja. Tepat sebelum raja
// tumbang, huruf PORTFOLIO 3D sudah masuk di atas video dan menyusun diri (js/intro3d.js); video meredup lalu hilang, HP chat mendarat dan memunculkan "Halo!".
// Tidak diputar kalau alamatnya memakai #bagian atau HP disetel "kurangi animasi". Ketuk layar untuk melewati.
(() => {
  const root = document.documentElement, box = document.getElementById('intro'), cv = document.getElementById('in3d'), vid = document.getElementById('invid'), $ = q => document.querySelector(q);
  if (!root.classList.contains('intro')) { box?.remove(); cv?.remove(); vid?.remove(); return; }
  clearTimeout(window.__introJaga);
  const W = innerWidth, H = innerHeight, wait = ms => new Promise(r => setTimeout(r, ms)), hp = $('.mascot'), anim = [];
  let ended = false, skip, adegan = null; const skipped = new Promise(r => skip = r);
  scrollTo(0, 0);

  // posisi huruf PORTFOLIO di halaman, supaya huruf 3D mendarat tepat di atasnya
  function huruf() {
    const mob = matchMedia('(max-width:820px)').matches, m = $('#word svg.' + (mob ? 'mob' : 'desk')).getScreenCTM();
    return { d: LETTERS[mob ? 'mob' : 'desk'], bar: mob ? 'M590 20H946V110H590Z' : 'M440 30H1130V114.5H440Z', m: [m.a, m.d, m.e, m.f] };
  }
  // video diunduh utuh dulu supaya tidak tersendat; null = lewati bagian catur
  const muat = async () => { try { const r = await fetch(window.__catur); if (!r.ok) return null; vid.src = URL.createObjectURL(await r.blob()); vid.load();
    await new Promise((y, n) => { vid.oncanplaythrough = y; vid.onerror = n; }); return vid; } catch { return null; } };
  const MASUK = .85, SURUT = 2150, LAJU = 1.2; // detik video saat huruf mulai masuk, lama video meredup sampai hilang (ms), kecepatan adegan huruf
  const surut = () => vid.animate([{ opacity: 1, easing: 'ease-out' }, { opacity: .6, offset: .4 }, { opacity: .5, offset: .7, easing: 'ease-in-out' }, { opacity: 0 }], { duration: SURUT, fill: 'forwards' });
  const gerak = (e, k, o) => { if (e) anim.push(e.animate(k, { fill: 'backwards', ...o })); };
  const melesat = ms => { root.classList.add('melesat'); const p = 'perspective(1100px) ';
    gerak(hp, [
      { transform: p + `translate3d(${W * .5}px,${-H * .55}px,420px) rotateX(62deg) rotateY(-68deg) rotateZ(150deg)`, easing: 'cubic-bezier(.3,.1,.35,1)' },
      { transform: p + 'translate3d(0px,-26px,190px) rotateX(-14deg) rotateY(26deg) rotateZ(-10deg)', offset: .72, easing: 'cubic-bezier(.6,0,.9,.5)' },
      { transform: p + 'translate3d(0px,0px,0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)' }], { duration: ms }); };
  const mendarat = () => { root.classList.add('mendarat'); const p = 'perspective(1100px) ';
    gerak(hp, [{ transform: p + 'translateZ(0px) rotateX(0deg)' }, { transform: p + 'translateZ(-70px) rotateX(7deg)', offset: .22 }, { transform: p + 'translateZ(18px) rotateX(-2deg)', offset: .55 }, { transform: p + 'translateZ(0px) rotateX(0deg)' }], { duration: 520, delay: 260, easing: 'ease-out' });
    document.querySelectorAll('.role').forEach((e, i) => gerak(e, [{ opacity: 0, transform: `translateX(${i ? 60 : -60}px)` }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 60, easing: 'cubic-bezier(.16,1,.3,1)' }));
    gerak($('.by'), [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 140, easing: 'cubic-bezier(.16,1,.3,1)' }); };

  // hasil: true kalau adegan selesai dengan huruf tepat di tempatnya
  async function scene() {
    const v = Promise.race([muat(), wait(4500).then(() => null)]);
    for (let i = 0; i < 60 && !window.Intro3D && !window.__introGagal && !ended; i++) await wait(50); // tunggu paling lama 3 detik di jaringan lambat
    if (ended) return false;
    const K = window.Intro3D; try { adegan = K && K.buat(cv, W, H, window.__huruf = huruf()); if (adegan) await Promise.race([adegan.siap(), wait(2000)]); } catch { adegan = null; }
    let film = await v; if (ended) return false; if (film) try { await film.play(); } catch { film = null; } // mode hemat daya bisa menolak video
    if (ended || (!adegan && !film)) return false; // tanpa WebGL dan video: langsung ke animasi beranda biasa
    root.classList.add('adegan'); if (!film) vid.style.display = 'none';
    if (!adegan) { await new Promise(r => { film.onended = r; setTimeout(r, 4000); }); await vid.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, fill: 'forwards' }).finished; return false; }
    return new Promise(done => {
      // huruf dan catur berjalan bersamaan: huruf masuk di detik MASUK, saat raja mulai tumbang
      const mulai = performance.now(); let t = 0, last = 0, n = 0, berat = 0, a = false, b = false;
      requestAnimationFrame(function putar(now) {
        if (ended) return done(false);
        if (!n && film && film.currentTime < MASUK && !film.ended && now - mulai < 4000) return requestAnimationFrame(putar);
        if (!n) { cv.style.opacity = 1; if (film) surut(); }
        const d = last ? now - last : 0; last = now; t = Math.min(K.TUTUP, t + Math.min(d, 50) / 1000 * LAJU); // kalau tersendat, adegan melambat dan tidak melompat
        if (n++ > 4 && n < 60 && d > 26 && ++berat === 8) adegan.ringan(); // HP berat: turunkan ketajaman supaya tetap lancar
        adegan.render(t);
        if (!a && t >= K.TERBANG) { a = true; melesat((K.BENTUR - t) * 1000 / LAJU); } if (!b && t >= K.BENTUR) { b = true; mendarat(); }
        t >= K.TUTUP ? done(true) : requestAnimationFrame(putar);
      });
    });
  }

  box.addEventListener('pointerdown', () => skip(false), { once: true });
  addEventListener('keydown', () => skip(false), { once: true });
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    const pas = await Promise.race([scene().catch(() => false), skipped, wait(16000).then(() => false)]); ended = true;
    if (pas && innerWidth === W) root.classList.add('pas'); else { anim.forEach(x => x.cancel()); root.classList.remove('mendarat'); }
    root.classList.remove('intro', 'adegan', 'melesat'); cv.remove(); vid.remove(); URL.revokeObjectURL(vid.src); box.remove(); dispatchEvent(new Event('introdone'));
    history.scrollRestoration = 'auto'; try { adegan?.buang(); } catch {}
  }));
})();
