// ====== BACKSOUND ====== suasana tanpa lagu dalam 4 lapisan (tools/musik/buat.cjs), semuanya berputar bersamaan;
// tiap bagian halaman punya campuran sendiri dan perpindahannya melebur. Browser melarang suara sebelum layar disentuh, jadi suara mulai di ketukan pertama.
(() => {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const V = '?v=28e', PRE = .25, PUTAR = 32 * 60 / 84, VOLUME = .85; // detik ekor di awal berkas, panjang satu putaran, volume utama
  // campuran per bagian: ubah angkanya untuk mengatur rasa (0 = diam, 1 = penuh)
  const CAMPUR = {
    home: { suasana: 1, kilau: .3 },
    highlights: { suasana: .9, kilau: .55 },
    proses: { suasana: .6, jam: 1, tegang: .1 }, // tegang naik mengikuti scroll, lihat campur()
    about: { suasana: 1, kilau: .35 },
    contents: { suasana: .85, kilau: .6 },
    s1: { suasana: .9, kilau: .5 },
    s2: { suasana: .9, kilau: .65 },
    s3: { suasana: .8, tegang: .35 },
    s4: { suasana: .95, kilau: .4 },
    gallery: { suasana: .7, kilau: 1 },
    contact: { suasana: 1, kilau: .7 }
  };
  const bagian = Object.keys(CAMPUR).map(id => document.getElementById(id)).filter(Boolean);
  const simpan = v => { try { localStorage.setItem('musik', v); } catch {} }, pilihan = (() => { try { return localStorage.getItem('musik'); } catch {} })();
  let ctx, induk, t0, jam, nyala = false, kini = '', maju = -1, redam, putar = null;
  // bidak ke-i mendarat di titik ini pada adegan gulir (rumus "tiba" di tools/catur-hd/susun.py)
  const TIBA = [...Array(12).keys()].map(i => .34 + .5 * i / 11), akar = document.documentElement;
  const lapis = {};

  const tombol = document.createElement('button'); tombol.className = 'snd'; tombol.type = 'button';
  tombol.innerHTML = '<span>Suara</span><i></i><i></i><i></i><i></i>'; document.getElementById('fab').after(tombol);
  const tampil = () => { tombol.classList.toggle('on', nyala); tombol.setAttribute('aria-pressed', nyala); tombol.setAttribute('aria-label', nyala ? 'Matikan suara' : 'Nyalakan suara'); };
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
      m.tegang = .1 + .9 * p * p; m.jam = 1 - .4 * p;
    }
    if (akar.classList.contains('intro')) { m.kilau = 0; m.suasana = .55; } // lebih pelan selama animasi masuk, supaya bunyi catur menonjol
    const tc = kini === id ? .35 : 1.4; kini = id;
    for (const n in m) siapkan(n);
    for (const n in lapis) { const v = m[n] || 0; if (Math.abs(v - lapis[n].v) > .015) arah(lapis[n], v, tc); }
  }

  function buka() {
    if (ctx) return; ctx = new AC({ latencyHint: 'balanced' });
    const batas = ctx.createDynamicsCompressor(); batas.threshold.value = -10; batas.ratio.value = 6; batas.attack.value = .01; batas.release.value = .25;
    induk = ctx.createGain(); induk.gain.value = 0; induk.connect(batas); batas.connect(ctx.destination); t0 = ctx.currentTime;
  }
  const pelan = (v, tc) => { const t = ctx.currentTime; induk.gain.cancelScheduledValues(t); induk.gain.setTargetAtTime(v, t, tc); };
  // ---- bunyi sekali ---- diunduh dan dibuka lebih awal (boleh sebelum layar disentuh) supaya tepat waktu
  const efek = {}, OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const siapEfek = n => efek[n] ||= fetch(`audio/${n}.mp3${V}`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); })
    .then(d => new Promise((y, g) => new OC(2, 1, 44100).decodeAudioData(d, y, g))).then(b => efek[n].b = b).catch(() => {});
  function bunyi(n, { dari = 0, laju = 1, keras = 1, pan = 0 } = {}) {
    const b = efek[n]?.b; if (!nyala || !b || ctx.state !== 'running') return null;
    const s = ctx.createBufferSource(), v = ctx.createGain(); s.buffer = b; s.playbackRate.value = laju; v.gain.value = keras; s.connect(v);
    if (pan && ctx.createStereoPanner) { const q = ctx.createStereoPanner(); q.pan.value = pan; v.connect(q); q.connect(induk); } else v.connect(induk);
    s.start(0, Math.max(0, dari)); return s.g = v, s;
  }
  // dipanggil js/main.js tiap kali adegan catur yang digulir maju: satu "tok" untuk tiap bidak yang mendarat
  function langkah(p) {
    if (maju >= 0 && p > maju && nyala) for (let i = 0; i < 12; i++) if (TIBA[i] > maju && TIBA[i] <= p) bunyi('bidak', { laju: i === 11 ? .72 : 1.2 - .035 * ((i * 5) % 9), keras: i === 11 ? 1.2 : .5 + .02 * i, pan: ((i * 5) % 7 - 3) * .15 });
    maju = p;
  }
  // chat(true) = pesan terkirim, chat(false) = pesan masuk; dipanggil js/main.js saat gelembung chat muncul
  const chat = kirim => bunyi(kirim ? 'wa-kirim' : 'wa-masuk', { keras: .8 });
  // dipanggil js/intro.js
  window.Musik = {
    mati: pilihan === 'mati', menyala: () => nyala && ctx.state === 'running', hidup: () => hidupkan(), langkah, chat,
    catur: film => { putar = bunyi('catur', { dari: film.currentTime + (ctx?.outputLatency || ctx?.baseLatency || 0), keras: 1.1 }); }, huruf: () => { const a = putar, s = bunyi('huruf', { keras: .8 }); putar = s && { stop() { redup(a); redup(s); } }; },
    lewati: () => { if (putar?.g) redup(putar); else putar?.stop(); putar = null; }
  };
  const redup = s => { if (!s) return; const t = ctx.currentTime; s.g.gain.setTargetAtTime(0, t, .08); s.stop(t + .6); };
  if (pilihan !== 'mati' && akar.classList.contains('intro')) { siapEfek('catur'); siapEfek('huruf'); }
  async function hidupkan() {
    buka(); clearTimeout(redam); await Promise.race([ctx.resume().catch(() => {}), new Promise(r => setTimeout(r, 400))]);
    if (ctx.state !== 'running') return false;
    if (!nyala) { nyala = true; ['bidak', 'wa-kirim', 'wa-masuk'].forEach(siapEfek); pelan(VOLUME, akar.classList.contains('intro') ? .08 : .7); clearInterval(jam); jam = setInterval(campur, 150); campur(); tampil(); lepas(); }
    return true;
  }
  function matikan() { nyala = false; tampil(); clearInterval(jam); pelan(0, .12); redam = setTimeout(() => ctx.suspend(), 700); }

  // ketukan pertama di mana saja (termasuk "Ketuk untuk lewati") menyalakan musik; menggeser layar tidak dihitung browser sebagai ketukan
  const JENIS = ['pointerup', 'click', 'keydown'];
  const sentuh = e => { const a = e.target.closest?.('.snd,a[target=_blank]'); if (!a && e.key !== 'Escape') hidupkan(); };
  const lepas = () => JENIS.forEach(j => removeEventListener(j, sentuh, true));
  if (pilihan !== 'mati') JENIS.forEach(j => addEventListener(j, sentuh, true));
  tombol.onclick = async () => { lepas(); if (nyala) { matikan(); simpan('mati'); } else if (await hidupkan()) simpan('nyala'); };
  if (pilihan !== 'mati') hidupkan(); // langsung menyala bersama animasi masuk kalau browser mengizinkan; kalau tidak, di ketukan pertama

  // tab disembunyikan: jeda; kembali: lanjut di ketukan yang sama
  document.addEventListener('visibilitychange', () => { if (!nyala) return; document.hidden ? ctx.suspend() : ctx.resume().catch(() => {}); });
  window.__musik = () => ({ nyala, kini, keadaan: ctx?.state, lapis: Object.fromEntries(Object.entries(lapis).map(([k, l]) => [k, [l.v, +l.g.gain.value.toFixed(2), !!l.siap]])) });
})();
