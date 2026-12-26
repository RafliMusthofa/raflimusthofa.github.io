// Ikon & stiker digambar sendiri (SVG)
const ICON = (() => {
  const K = '#0b0f0e', L = '#f5f5f3', D = '#a3a3a0';
  const s = (vb, b, c = '') => `<svg viewBox="${vb}" class="${c}" aria-hidden="true" fill="none" stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
  const st = b => s('-6 -6 112 112', `<g stroke="#fff" stroke-width="13" fill="#fff">${b.replace(/(fill|stroke|stroke-width)="[^"]*"/g, '')}</g><g fill="#ececea">${b}</g>`, 'stk');
  const burst = (n, R, r, c = 50) => { let p = ''; for (let i = 0; i < n * 2; i++) { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r : R; p += (i ? 'L' : 'M') + (c + q * Math.cos(a)).toFixed(1) + ' ' + (c + q * Math.sin(a)).toFixed(1); } return p + 'Z'; };
  let pins = ''; for (const v of [32, 44, 56, 68]) pins += `<path d="M${v} 20V8M${v} 80V92M20 ${v}H8M80 ${v}H92"/>`;
  return {
    curl: s('0 0 90 50', '<path d="M4 22C22 2 52 4 48 20C45 33 26 28 32 15C40 2 72 14 80 40M66 36L81 42L86 26"/>'),
    chip: s('0 0 100 100', `<g transform="matrix(.8 .38 -.8 .38 50 10)"><g transform="translate(8 8)" fill="${K}"><rect x="18" y="18" width="64" height="64" rx="6"/></g>${pins}<rect x="18" y="18" width="64" height="64" rx="6" fill="#fff"/><rect x="34" y="34" width="32" height="32" rx="4" fill="${L}"/><rect x="43" y="43" width="14" height="14" fill="${K}"/></g><path d="M86 4V16M80 10H92" />`),
    burst: `<svg viewBox="-4 -4 112 112" aria-hidden="true"><path d="${burst(9, 50, 29, 54)}" fill="${K}"/><path d="${burst(9, 50, 29)}" fill="var(--bf,#fff)" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
    spike: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${burst(11, 50, 28)}" fill="#fff"/></svg>`,
    camera: s('-4 -4 128 98', `<rect x="4" y="22" width="112" height="64" rx="9" fill="#e9e9e7"/><path d="M4 40H116V68H4Z" fill="${K}"/><path d="M40 22L46 8H74L80 22Z" fill="#fff"/><circle cx="60" cy="54" r="25" fill="#fff"/><circle cx="60" cy="54" r="17" fill="${K}"/><circle cx="60" cy="54" r="9" fill="#4a5250"/><circle cx="55" cy="49" r="3" fill="#fff"/><rect x="12" y="14" width="18" height="8" rx="2" fill="${L}"/><rect x="92" y="28" width="14" height="8" fill="#fff"/>`),
    mega: s('-4 -4 120 104', `<path d="M10 40L74 8V84L10 58Z" fill="#fff"/><ellipse cx="74" cy="46" rx="13" ry="38" fill="#d9d9d6"/><ellipse cx="74" cy="46" rx="6" ry="17" fill="${K}"/><rect x="4" y="38" width="16" height="22" rx="5" fill="${L}"/><path d="M26 64L34 92H48L42 71Z" fill="${L}"/><path d="M96 22L108 14M99 46H113M96 70L108 78" stroke="${L}" stroke-width="6"/>`),
    phone3d: s('0 0 120 130', `<g transform="rotate(-14 60 70)"><rect x="34" y="24" width="60" height="100" rx="13" fill="${K}"/><rect x="26" y="20" width="60" height="100" rx="13" fill="#6b7371"/><rect x="32" y="27" width="48" height="84" rx="7" fill="#fff"/><path d="M46 27H66V31Q66 34 62 34H50Q46 34 46 31Z" fill="${K}"/><rect x="42" y="56" width="30" height="30" rx="8" fill="${D}"/><rect x="40" y="52" width="30" height="30" rx="8" fill="${L}"/></g><path d="M88 22Q100 24 102 36M90 10Q112 12 114 34" stroke="${L}" stroke-width="6"/>`),
    code3d: s('0 0 120 110', `<rect x="14" y="14" width="98" height="88" rx="10" fill="#9a9f9d"/><rect x="6" y="8" width="98" height="88" rx="10" fill="#fff"/><path d="M6 28H104"/><circle cx="18" cy="18" r="3" fill="${K}"/><circle cx="29" cy="18" r="3" fill="${K}"/><circle cx="40" cy="18" r="3" fill="${K}"/><g stroke="${K}" stroke-width="13"><path d="M38 48L24 62L38 76M72 48L86 62L72 76M60 42L50 82"/></g><g stroke="${L}" stroke-width="8"><path d="M38 48L24 62L38 76M72 48L86 62L72 76M60 42L50 82"/></g>`),
    cup: s('0 0 110 120', `<path d="M26 22H8Q6 52 34 56M84 22H102Q104 52 76 56" stroke-width="13"/><path d="M26 22H8Q6 52 34 56M84 22H102Q104 52 76 56" stroke="${L}" stroke-width="7"/><path d="M22 10H88Q90 66 55 72Q20 66 22 10Z" fill="${L}"/><path d="M76 12Q78 54 58 70Q90 64 87 11Z" fill="${D}" stroke="none"/><path d="M48 70H62V92H48Z" fill="${D}"/><path d="M32 92H78L82 110H28Z" fill="${L}"/><path d="M55 24L60 35L72 36L63 44L66 56L55 50L44 56L47 44L38 36L50 35Z" fill="#fff"/>`),
    bag: s('0 0 120 110', `<path d="M42 28V16Q42 10 48 10H72Q78 10 78 16V28" stroke-width="7"/><path d="M16 34L104 28L110 92L22 102Z" fill="${D}"/><rect x="8" y="28" width="96" height="70" rx="10" fill="${L}"/><path d="M8 52Q56 74 104 52"/><rect x="48" y="54" width="18" height="18" rx="4" fill="#fff"/>`),
    laptop: st('<path d="M22 20H78Q82 20 82 24V64H18V24Q18 20 22 20Z"/><path d="M8 64H92L96 78H4Z"/><path d="M40 34L31 42L40 50M60 34L69 42L60 50M53 31L47 53"/>'),
    rocket: st('<path d="M50 4Q74 26 68 66H32Q26 26 50 4Z"/><circle cx="50" cy="34" r="9"/><path d="M32 46L14 66V80L33 68M68 46L86 66V80L67 68M40 66L50 94L60 66"/>'),
    chipS: st('<rect x="22" y="22" width="56" height="56" rx="6"/><rect x="38" y="38" width="24" height="24" rx="3"/>' + pins.replace(/20/g, '22').replace(/80/g, '78')),
    trophy: st('<path d="M28 10H72Q74 54 50 58Q26 54 28 10Z"/><path d="M28 18H12Q12 42 34 44M72 18H88Q88 42 66 44"/><path d="M45 58H55V76H45Z"/><path d="M32 76H68L72 90H28Z"/>'),
    cap: st('<path d="M50 18L96 40L50 62L4 40Z"/><path d="M24 50V72Q50 88 76 72V50"/><path d="M90 43V70"/>'),
    ig: s('0 0 24 24', '<g stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="16.6" cy="7.4" r=".6"/></g>'),
    arrow: '<svg viewBox="0 0 20 20" class="ar" aria-hidden="true"><circle cx="10" cy="10" r="10"/><path d="M5.5 10H14M10.5 6.5L14 10L10.5 13.5" fill="none" stroke-width="1.6"/></svg>',
    cursor: '<svg viewBox="0 0 24 28" class="cur" aria-hidden="true"><path d="M3 2L21 15L12.5 16.5L17 25L13 27L8.6 18.4L3 24Z" fill="#fff" stroke="#0b0f0e" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    app: { bolt: 'M56 10L24 56H48L42 90L76 42H52Z', sword: 'M20 16L64 62M80 16L36 62M26 72L42 58M74 72L58 58M20 84L32 72M80 84L68 72', wallet: 'M14 28H80V80H14ZM14 28L66 14V28M62 46H88V62H62Z', coins: 'M50 34A22 22 0 1 0 50 35M84 62A22 22 0 1 0 84 63', store: 'M14 40L22 16H78L86 40Q80 52 68 40Q60 52 50 40Q40 52 32 40Q22 52 14 40ZM20 48V84H80V48M42 84V62H58V84', leaf: 'M18 82Q10 24 84 16Q86 84 30 76M18 88Q34 50 62 36', pill: 'M28 32H72A18 18 0 0 1 72 68H28A18 18 0 0 1 28 32ZM70 46A4 4 0 1 0 70 47' },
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
