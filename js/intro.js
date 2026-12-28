// ====== ANIMASI MASUK (sekitar 6,5 detik) ====== video catur HD (tools/catur-hd): ratu menjatuhkan raja sambil nama pemilik muncul besar di bawah.
// Setelah raja tumbang, huruf PORTFOLIO 3D sudah masuk di atas video dan menyusun diri (js/intro3d.js); video meredup lalu hilang, HP chat naik lalu turun halus dan memunculkan "Halo!".
// Browser baru mengizinkan suara setelah layar diketuk, jadi intro menunggu ketukan sebentar (TUNGGU); tanpa ketukan tetap jalan, hanya tanpa suara.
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
  const TUNGGU = 4500; // lama menunggu ketukan (ms)
  const MASUK = 2.2, SURUT = 2150, LAJU = 1.2, NAIK = .4, LAMA_HP = 3700; // detik video saat huruf mulai masuk, lama video meredup sampai hilang (ms), kecepatan adegan huruf, detik adegan saat HP mulai naik, lama HP naik lalu turun (ms; turunnya berlanjut sesudah tirai intro dibuka)
  const surut = () => vid.animate([{ opacity: 1, easing: 'ease-out' }, { opacity: .6, offset: .4 }, { opacity: .5, offset: .7, easing: 'ease-in-out' }, { opacity: 0 }], { duration: SURUT, fill: 'forwards' });
  const gerak = (e, k, o) => { if (e) anim.push(e.animate(k, { fill: 'backwards', ...o })); };
  // HP naik dari bawah layar, melambat di puncak, lalu turun halus ke tempatnya: satu gerakan tanpa hentakan (kecepatan nol di puncak dan di akhir).
  // Yang digerakkan bungkusnya, jadi kemiringan dari sensor/mouse (.mascot) dan ayunan (.hp) tetap menyambung saat gerakan selesai.
  const naik = document.createElement('div'); naik.style.cssText = 'position:absolute;inset:0;will-change:transform'; naik.append(...hp.childNodes); hp.append(naik);
  const melesat = ms => { root.classList.add('melesat'); const p = 'perspective(1100px) ', atas = hp.offsetTop, puncak = Math.min(H * .2, atas - H * .08);
    gerak(naik, [
      { transform: p + `translate3d(0px,${H - atas + 60}px,0px) rotateX(-12deg) rotateY(-20deg) rotateZ(5deg)`, easing: 'cubic-bezier(.3,.3,.4,1)' },
      { transform: p + `translate3d(0px,${-puncak}px,0px) rotateX(4deg) rotateY(7deg) rotateZ(-2deg)`, offset: .48, easing: 'cubic-bezier(.37,0,.5,1)' },
      { transform: p + 'translate3d(0px,0px,0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)' }], { duration: ms }); };
  // nama besar: tiap huruf naik dari balik garis, diam, lalu naik keluar saat huruf PORTFOLIO masuk
  const nama = document.createElement('div'); nama.className = 'in-nama';
  nama.innerHTML = CONFIG.name.split(' ').map(k => `<p>${[...k].map(h => `<i>${h}</i>`).join('')}</p>`).join('');
  const namaH = [...nama.querySelectorAll('i')];
  const namaMasuk = () => { box.append(nama); gerak(nama, [{ opacity: 0 }, { opacity: 1 }], { duration: 350, delay: 150 });
    namaH.forEach((e, i) => gerak(e, [{ transform: 'translateY(115%) rotate(9deg)' }, { transform: 'none' }], { duration: 850, delay: 200 + i * 38, easing: 'cubic-bezier(.16,1,.3,1)' })); };
  const namaKeluar = () => { namaH.forEach((e, i) => gerak(e, [{ transform: 'none' }, { transform: 'translateY(-115%)' }], { duration: 480, delay: i * 16, easing: 'cubic-bezier(.6,0,.8,.3)', fill: 'both' }));
    gerak(nama, [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 480, fill: 'both' }); };
  const mendarat = () => { root.classList.add('mendarat');
    document.querySelectorAll('.role').forEach((e, i) => gerak(e, [{ opacity: 0, transform: `translateX(${i ? 60 : -60}px)` }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 60, easing: 'cubic-bezier(.16,1,.3,1)' }));
    gerak($('.by'), [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 600, delay: 140, easing: 'cubic-bezier(.16,1,.3,1)' }); };

  // sebelum animasi mulai: ketukan = mulai dengan suara; sesudahnya: ketukan = lewati
  const teks = box.querySelector('span'), M = () => window.Musik; let mulaiAdegan = false, diketuk = false, ketuk; const ketukan = new Promise(r => ketuk = r);
  async function gerbang() {
    if (M() && !M().mati && !M().menyala()) { box.classList.add('siaga'); await Promise.race([ketukan, wait(TUNGGU)]); if (diketuk) await Promise.race([M().hidup(), wait(500)]); }
    mulaiAdegan = true; box.classList.remove('siaga'); teks.textContent = 'Ketuk untuk lewati';
  }

  // hasil: true kalau adegan selesai dengan huruf tepat di tempatnya
  async function scene() {
    const v = Promise.race([muat(), wait(8000).then(() => null)]);
    for (let i = 0; i < 60 && !window.Intro3D && !window.__introGagal && !ended; i++) await wait(50); // tunggu paling lama 3 detik di jaringan lambat
    if (ended) return false;
    const K = window.Intro3D; try { adegan = K && K.buat(cv, W, H, window.__huruf = huruf()); if (adegan) await Promise.race([adegan.siap(), wait(2000)]); } catch { adegan = null; }
    let film = await v; if (ended) return false; if (film || adegan) await gerbang(); if (ended) return false; if (film) try { await film.play(); M()?.catur(film); } catch { film = null; } // mode hemat daya bisa menolak video
    if (ended || (!adegan && !film)) return false; // tanpa WebGL dan video: langsung ke animasi beranda biasa
    root.classList.add('adegan'); namaMasuk(); if (!film) vid.style.display = 'none';
    if (!adegan) { await new Promise(r => { film.onended = r; setTimeout(r, 4000); }); namaKeluar(); await vid.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, fill: 'forwards' }).finished; return false; }
    return new Promise(done => {
      // huruf dan catur berjalan bersamaan: huruf masuk di detik MASUK, saat raja mulai tumbang
      const mulai = performance.now(); let t = 0, last = 0, n = 0, berat = 0, a = false, b = false;
      requestAnimationFrame(function putar(now) {
        if (ended) return done(false);
        if (!n && (film ? film.currentTime < MASUK && !film.ended && now - mulai < 5000 : now - mulai < MASUK * 1000)) return requestAnimationFrame(putar);
        if (!n) { cv.style.opacity = 1; M()?.huruf(); namaKeluar(); if (film) surut(); }
        const d = last ? now - last : 0; last = now; t = Math.min(K.TUTUP, t + Math.min(d, 50) / 1000 * LAJU); // kalau tersendat, adegan melambat dan tidak melompat
        if (n++ > 4 && n < 60 && d > 26 && ++berat === 8) adegan.ringan(); // HP berat: turunkan ketajaman supaya tetap lancar
        adegan.render(t);
        if (!a && t >= NAIK) { a = true; melesat(LAMA_HP); } if (!b && t >= K.BENTUR) { b = true; mendarat(); }
        t >= K.TUTUP ? done(true) : requestAnimationFrame(putar);
      });
    });
  }

  const tekan = () => { if (mulaiAdegan || diketuk) { if (mulaiAdegan) M()?.lewati(); skip(false); } else { diketuk = true; teks.textContent = 'Memuat…'; ketuk(); } };
  box.addEventListener('pointerup', tekan); addEventListener('keydown', e => { if (!ended && !e.repeat) tekan(); });
  teks.textContent = 'Ketuk untuk mulai dengan suara'; try { if (localStorage.getItem('musik') === 'mati') { teks.textContent = 'Ketuk untuk lewati'; diketuk = true; } } catch {}
  requestAnimationFrame(() => requestAnimationFrame(async () => {
    const pas = await Promise.race([scene().catch(() => false), skipped, wait(22000).then(() => false)]); ended = true;
    if (pas && innerWidth === W) root.classList.add('pas'); else { anim.forEach(x => x.cancel()); root.classList.remove('mendarat'); }
    root.classList.remove('intro', 'adegan', 'melesat'); cv.remove(); vid.remove(); URL.revokeObjectURL(vid.src); box.remove(); dispatchEvent(new Event('introdone'));
    history.scrollRestoration = 'auto'; try { adegan?.buang(); } catch {}
  }));
})();
