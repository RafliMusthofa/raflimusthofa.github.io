// Ikon & stiker digambar sendiri (SVG)
const ICON = (() => {
  const K = '#0b0f0e', L = '#f5f5f3', D = '#a3a3a0';
  const s = (vb, b, c = '') => `<svg viewBox="${vb}" class="${c}" aria-hidden="true" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
  const st = b => s('-6 -6 112 112', `<g stroke="#fff" stroke-width="13" fill="#fff">${b.replace(/(fill|stroke|stroke-width)="[^"]*"/g, '')}</g><g fill="#ececea">${b}</g>`, 'stk');
  const burst = (n, R, r, c = 50) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r : R; p += (i ? 'L' : 'M') + (c + q * Math.cos(a)).toFixed(1) + ' ' + (c + q * Math.sin(a)).toFixed(1); } return p + 'Z'; };
  let pins = ''; for (const v of [32, 44, 56, 68]) pins += `<path d="M${v} 20V8M${v} 80V92M20 ${v}H8M80 ${v}H92"/>`;
  // objek 3D hasil render (tools/catur-hd/benda.py); bidak catur hanya tampil di animasi masuk dan adegan .sus; versi berbidak: tools/lama/catur-isi
  const bdk = n => `<img class="bdk" src="img/o-${n}.webp" alt="" loading="lazy" decoding="async">`;
  return {
    unduh: s('0 0 24 24', '<g stroke-width="1.7" stroke="#ece6da"><path d="M12 4V15M7.5 10.5L12 15L16.5 10.5M5 19.5H19"/></g>'),
    curl: s('0 0 90 50', '<path d="M4 22C22 2 52 4 48 20C45 33 26 28 32 15C40 2 72 14 80 40M66 36L81 42L86 26"/>'),
    camera: bdk('kode'),
    mega: bdk('orbit'),
    phone3d: bdk('hp'),
    code3d: bdk('kode'),
    cup: bdk('grafik'),
    bag: bdk('kursor'),
    laptop: bdk('terminal'),
    rocket: bdk('kursor'),
    chipS: bdk('orbit'),
    trophy: bdk('grafik'),
    cap: bdk('kode'),
    ig: s('0 0 24 24', '<g stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.6" cy="7.4" r=".6"/></g>'),
    arrow: '<svg viewBox="0 0 20 20" class="ar" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.5 10H14M10.5 6.5L14 10L10.5 13.5" fill="none" stroke-width="1.6"/></svg>',
    cursor: '<svg viewBox="0 0 24 28" class="cur" aria-hidden="true"><path d="M3 2L21 15L12.5 16.5L17 25L13 27L8.6 18.4L3 24Z" fill="#fff" stroke="#0b0f0e" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    app: { bolt: 'M56 10L24 56H48L42 90L76 42H52Z', sword: 'M20 16L64 62M80 16L36 62M26 72L42 58M74 72L58 58M20 84L32 72M80 84L68 72', wallet: 'M14 28H80V80H14ZM14 28L66 14V28M62 46H88V62H62Z', coins: 'M50 34A22 22 0 1 0 50 35M84 62A22 22 0 1 0 84 63', store: 'M14 40L22 16H78L86 40Q80 52 68 40Q60 52 50 40Q40 52 32 40Q22 52 14 40ZM20 48V84H80V48M42 84V62H58V84', leaf: 'M18 82Q10 24 84 16Q86 84 30 76M18 88Q34 50 62 36', triad: 'M50 12A21 21 0 1 0 50 54A21 21 0 1 0 50 12ZM32 43A21 21 0 1 0 32 85A21 21 0 1 0 32 43ZM68 43A21 21 0 1 0 68 85A21 21 0 1 0 68 43Z', pill: 'M28 32H72A18 18 0 0 1 72 68H28A18 18 0 0 1 28 32ZM70 46A4 4 0 1 0 70 47' },
  };
})();
const appIcon = n => `<span class="app-ic"><svg viewBox="0 0 100 100" fill="#e4e4e1" stroke="#0b0f0e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="${ICON.app[n]}"/></svg></span>`;

const WAI = {
  vid: '<svg viewBox="0 0 24 24"><rect x="3" y="6.5" width="12" height="11" rx="2.5"/><path d="M15 11L21 7.5V16.5L15 13"/></svg>',
  tel: '<svg viewBox="0 0 24 24"><path d="M6 3.5L9.5 4.5L10.5 8.5L8.5 10.5Q10 13.7 13.5 15.5L15.5 13.5L19.5 14.5L20.5 18Q19 21 15.5 20Q6.500 17 4 8.500Q3.200 5 6 3.500Z"/></svg>',
  dot: '<svg viewBox="0 0 24 24" class="f"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>',
  bk: '<svg viewBox="0 0 24 24"><path d="M20 12H5M11 5.500L4.500 12L11 18.500"/></svg>',
  smile: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.500"/><path d="M8.500 14Q12 17.500 15.500 14M9 9.500V10M15 9.500V10"/></svg>',
  clip: '<svg viewBox="0 0 24 24"><path d="M19 11L12 18.500Q8.500 21.500 5.800 18.800Q3.200 16 6 13L13.500 5.500Q15.800 3.500 17.800 5.500Q19.700 7.500 17.500 9.700L10.500 16.500"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M5.500 11.500Q6 17.500 12 17.500T18.500 11.500M12 17.500V21"/></svg>',
  tick: '<svg viewBox="0 0 18 12" class="tk"><path d="M1 6.500L4.500 10L11 2M7.500 9L8.500 10L15.500 2"/></svg>',
};
