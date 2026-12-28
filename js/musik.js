// ====== MUSIK LATAR ====== satu komposisi dalam 8 lapisan (tools/musik/buat.cjs), semuanya berputar bersamaan;
// tiap bagian halaman punya campuran sendiri dan perpindahannya melebur. Browser melarang suara sebelum layar disentuh, jadi musik mulai di ketukan pertama.
(() => {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const V = '?v=28a', PRE = .25, PUTAR = 32 * 60 / 84, VOLUME = .85; // detik ekor di awal berkas, panjang satu putaran, volume utama
  // campuran per bagian: ubah angkanya untuk mengatur rasa (0 = diam, 1 = penuh)
  const CAMPUR = {
    home: { ruang: .9, piano: 1 },
    highlights: { ruang: .6, piano: .45, bas: .9, ketuk: .9 },
    proses: { ruang: .6, detak: 1, gesek: .1 }, // gesek naik mengikuti scroll, lihat campur()
    about: { ruang: .75, piano: 1, bas: .55, gesek: .3 },
    contents: { ruang: .7, arp: .6, bas: .7 },
    s1: { ruang: .45, arp: 1, bas: .95, ketuk: .9 },
    s2: { ruang: .5, arp: .7, piano: .6, bas: .95, ketuk: 1 },
    s3: { ruang: .5, detak: .8, bas: .95, ketuk: .8 },
    s4: { ruang: .6, piano: .8, bas: .85, ketuk: .65 },
    gallery: { ruang: .85, lonceng: 1, arp: .3, bas: .5 },
    contact: { ruang: .8, gesek: 1, piano: .85 }
  };
  const bagian = Object.keys(CAMPUR).map(id => document.getElementById(id)).filter(Boolean);
  const simpan = v => { try { localStorage.setItem('musik', v); } catch {} }, pilihan = (() => { try { return localStorage.getItem('musik'); } catch {} })();
  let ctx, induk, t0, jam, nyala = false, kini = '', maju = 0, bidak, redam;
  const lapis = {};

  const tombol = document.createElement('button'); tombol.className = 'snd'; tombol.type = 'button';
  tombol.innerHTML = '<span>Musik</span><i></i><i></i><i></i><i></i>'; document.getElementById('fab').after(tombol);
  const tampil = () => { tombol.classList.toggle('on', nyala); tombol.setAttribute('aria-pressed', nyala); tombol.setAttribute('aria-label', nyala ? 'Matikan musik' : 'Nyalakan musik'); };
  tampil();

  const ambil = async n => { const r = await fetch(`audio/${n}.mp3${V}`); if (!r.ok) throw r.status; const d = await r.arrayBuffer(); return new Promise((y, g) => ctx.decodeAudioData(d, y, g)); };
  // lapisan baru diunduh saat pertama kali dibutuhkan, lalu masuk tepat di ketukan yang sedang berjalan
  function siapkan(n) {
    if (lapis[n]) return lapis[n];
    const l = lapis[n] = { g: ctx.createGain(), v: 0 }; l.g.gain.value = 0; l.g.connect(induk);
    ambil(n).then(b => { const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = PRE; s.loopEnd = PRE + PUTAR; s.connect(l.g);
      const w = ctx.currentTime + .06; s.start(w, PRE + (((w - t0) % PUTAR) + PUTAR) % PUTAR); l.siap = true; arah(l, l.v, 1.1); }).catch(() => { delete lapis[n]; });
    return l;
  }
  const arah = (l, v, tc) => { l.v = v; if (l.siap) { const t = ctx.currentTime; l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(v, t, tc); } };

  function campur() {
    if (!nyala || ctx.state !== 'running') return;
    const H = innerHeight; let el = bagian[0]; for (const e of bagian) if (e.getBoundingClientRect().top <= H * .55) el = e;
    const id = el.id, m = { ...CAMPUR[id] };
    if (id === 'proses') { const r = el.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height - H)));
      m.gesek = .1 + .9 * p * p; m.detak = 1 - .55 * p; m.ruang = .6 + .3 * p;
      if (kini === id && maju < .93 && p >= .93 && bidak) { const s = ctx.createBufferSource(); s.buffer = bidak; s.connect(induk); s.start(); } // bidak terakhir mendarat
      maju = p; }
    const tc = kini === id ? .35 : 1; kini = id;
    for (const n in m) siapkan(n);
    for (const n in lapis) { const v = m[n] || 0; if (Math.abs(v - lapis[n].v) > .015) arah(lapis[n], v, tc); }
  }

  function buka() {
    if (ctx) return; ctx = new AC({ latencyHint: 'playback' });
    const batas = ctx.createDynamicsCompressor(); batas.threshold.value = -10; batas.ratio.value = 6; batas.attack.value = .01; batas.release.value = .25;
    induk = ctx.createGain(); induk.gain.value = 0; induk.connect(batas); batas.connect(ctx.destination); t0 = ctx.currentTime;
    ambil('bidak').then(b => bidak = b).catch(() => {});
  }
  const pelan = (v, tc) => { const t = ctx.currentTime; induk.gain.cancelScheduledValues(t); induk.gain.setTargetAtTime(v, t, tc); };
  async function hidupkan() {
    buka(); clearTimeout(redam); await Promise.race([ctx.resume().catch(() => {}), new Promise(r => setTimeout(r, 400))]);
    if (ctx.state !== 'running') return false;
    if (!nyala) { nyala = true; pelan(VOLUME, .7); clearInterval(jam); jam = setInterval(campur, 150); campur(); tampil(); lepas(); }
    return true;
  }
  function matikan() { nyala = false; tampil(); clearInterval(jam); pelan(0, .12); redam = setTimeout(() => ctx.suspend(), 700); }

  // ketukan pertama di mana saja (termasuk "Ketuk untuk lewati") menyalakan musik; menggeser layar tidak dihitung browser sebagai ketukan
  const JENIS = ['pointerup', 'click', 'keydown'];
  const sentuh = e => { const a = e.target.closest?.('.snd,a[target=_blank]'); if (!a && e.key !== 'Escape') hidupkan(); };
  const lepas = () => JENIS.forEach(j => removeEventListener(j, sentuh, true));
  if (pilihan !== 'mati') JENIS.forEach(j => addEventListener(j, sentuh, true));
  tombol.onclick = async () => { lepas(); if (nyala) { matikan(); simpan('mati'); } else if (await hidupkan()) simpan('nyala'); };
  if (pilihan === 'nyala') hidupkan(); // pengunjung lama: ikut menyala bersama animasi masuk kalau browser mengizinkan

  // tab disembunyikan: jeda; kembali: lanjut di ketukan yang sama
  document.addEventListener('visibilitychange', () => { if (!nyala) return; document.hidden ? ctx.suspend() : ctx.resume().catch(() => {}); });
  window.__musik = () => ({ nyala, kini, keadaan: ctx?.state, lapis: Object.fromEntries(Object.entries(lapis).map(([k, l]) => [k, [l.v, +l.g.gain.value.toFixed(2), !!l.siap]])) });
})();
