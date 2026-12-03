/* Pictogramas planos para las tarjetas de las escenas (v:'icons'). viewBox 0 0 64 64. */
SINCRO.pic = (function () {
  const w = b => `<svg viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`;
  const cap = (x, y, c, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}" fill="#fff" opacity=".35"/>`;
  return {
    olympic: w(['#1CB0F6,14,26', '#3C3C3C,32,26', '#FF4B4B,50,26', '#FFC800,23,36', '#58CC02,41,36'].map(s => { const [c, x, y] = s.split(','); return `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${c}" stroke-width="4"/>`; }).join('')),
    world: w(`<circle cx="32" cy="32" r="24" fill="#1CB0F6"/><path d="M18 22c6 2 8 8 4 12s2 10 8 10M40 12c-2 6 4 8 8 8s4 8 0 12" stroke="#58CC02" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="32" cy="32" r="24" fill="none" stroke="#1899D6" stroke-width="3"/>`),
    youth: w(`<circle cx="32" cy="24" r="12" fill="#FFC800"/><path d="M14 58c0-12 8-20 18-20s18 8 18 20z" fill="#FF86C0"/><path d="M26 22h0M38 22h0" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/><path d="M27 28q5 4 10 0" stroke="#3C3C3C" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
    swimmer: w(`<rect x="4" y="40" width="56" height="18" rx="6" fill="#7FDBF0"/>${cap(32, 36, '#FF86C0', 9)}<path d="M8 46q6-4 12 0t12 0t12 0t12 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M40 30l12-16" stroke="#3C3C3C" stroke-width="5" stroke-linecap="round"/>`),
    team: w(`<rect x="2" y="36" width="60" height="22" rx="6" fill="#7FDBF0"/>${cap(12, 40, '#FF86C0')}${cap(26, 40, '#FF86C0')}${cap(40, 40, '#1CB0F6')}${cap(54, 40, '#FF86C0')}${cap(19, 26, '#FF86C0')}${cap(33, 26, '#FF86C0')}${cap(47, 26, '#1CB0F6')}`),
    duet: w(`<rect x="4" y="38" width="56" height="20" rx="6" fill="#7FDBF0"/>${cap(22, 36, '#FF86C0', 10)}${cap(42, 36, '#FF86C0', 10)}`),
    mixed: w(`<rect x="4" y="38" width="56" height="20" rx="6" fill="#7FDBF0"/>${cap(22, 36, '#FF86C0', 10)}${cap(42, 36, '#1CB0F6', 10)}`),
    solo: w(`<rect x="4" y="38" width="56" height="20" rx="6" fill="#7FDBF0"/>${cap(32, 36, '#FF86C0', 11)}`),
    clock: w(`<circle cx="32" cy="34" r="24" fill="#fff" stroke="#FF9600" stroke-width="6"/><path d="M32 34V20M32 34l10 6" stroke="#3C3C3C" stroke-width="5" stroke-linecap="round"/><rect x="26" y="4" width="12" height="7" rx="3" fill="#FF9600"/>`),
    music: w(`<path d="M24 46V14l26-6v32" stroke="#CE82FF" stroke-width="6" fill="none" stroke-linejoin="round"/><circle cx="18" cy="48" r="9" fill="#CE82FF"/><circle cx="44" cy="42" r="9" fill="#CE82FF"/>`),
    judge: w(`<circle cx="32" cy="20" r="11" fill="#FFC800"/><path d="M12 58c0-13 9-22 20-22s20 9 20 22z" fill="#1CB0F6"/><rect x="38" y="30" width="20" height="26" rx="3" fill="#fff" stroke="#3C3C3C" stroke-width="3"/><path d="M42 38h12M42 44h12M42 50h8" stroke="#3C3C3C" stroke-width="2.5"/>`),
    whistle: w(`<path d="M8 30h26a14 14 0 1 1-14 14H8z" fill="#FF4B4B"/><circle cx="34" cy="44" r="5" fill="#fff"/><rect x="8" y="22" width="16" height="8" rx="3" fill="#EA2B2B"/><path d="M50 14l6-6M54 22l8-2M44 10l2-8" stroke="#FFC800" stroke-width="4" stroke-linecap="round"/>`),
    cake: w(`<rect x="10" y="30" width="44" height="26" rx="6" fill="#FF86C0"/><path d="M10 40q5 5 11 0t11 0t11 0t11 0" fill="#fff"/><rect x="29" y="14" width="6" height="16" rx="2" fill="#1CB0F6"/><path d="M32 4q6 6 0 10q-6-4 0-10" fill="#FF9600"/>`),
    calendar: w(`<rect x="8" y="12" width="48" height="44" rx="8" fill="#fff" stroke="#3C3C3C" stroke-width="4"/><rect x="8" y="12" width="48" height="14" rx="6" fill="#FF4B4B"/><text x="32" y="50" font-size="20" font-weight="900" text-anchor="middle" fill="#3C3C3C" font-family="Nunito">31</text>`),
    trophy: w(`<path d="M18 8h28v14a14 14 0 0 1-28 0z" fill="#FFC800"/><path d="M18 14H8q0 12 12 12M46 14h10q0 12-12 12" stroke="#E5A800" stroke-width="4" fill="none"/><rect x="28" y="36" width="8" height="10" fill="#E5A800"/><rect x="18" y="46" width="28" height="10" rx="3" fill="#E5A800"/>`),
    card: w(`<rect x="10" y="6" width="44" height="52" rx="6" fill="#fff" stroke="#1CB0F6" stroke-width="4"/><path d="M18 18h28M18 28h28M18 38h20" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="46" r="8" fill="#58CC02"/><path d="M40 46l3 3 6-6" stroke="#fff" stroke-width="3" fill="none"/>`),
    video: w(`<rect x="6" y="14" width="40" height="36" rx="8" fill="#FF4B4B"/><path d="M46 26l14-8v28l-14-8z" fill="#EA2B2B"/><path d="M22 24v16l12-8z" fill="#fff"/>`),
    check: w(`<circle cx="32" cy="32" r="26" fill="#58CC02"/><path d="M20 33l8 8 16-17" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    cross: w(`<circle cx="32" cy="32" r="26" fill="#FF4B4B"/><path d="M22 22l20 20M42 22L22 42" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`),
    minus: w(`<circle cx="32" cy="32" r="26" fill="#FF9600"/><path d="M18 32h28" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`),
    star: w(`<path d="M32 4l8 17 18 2-13 13 4 18-17-9-17 9 4-18L6 23l18-2z" fill="#FFC800" stroke="#E5A800" stroke-width="3" stroke-linejoin="round"/>`),
    pool: w(`<rect x="4" y="12" width="56" height="40" rx="6" fill="#7FDBF0"/><path d="M4 22h56M4 32h56M4 42h56" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/><rect x="26" y="50" width="12" height="8" rx="2" fill="#FF9600"/>`),
    flag: w(`<path d="M14 58V8" stroke="#3C3C3C" stroke-width="5" stroke-linecap="round"/><path d="M16 10h34l-8 10 8 10H16z" fill="#58CC02"/>`),
    eye: w(`<path d="M4 32q28-28 56 0q-28 28-56 0z" fill="#fff" stroke="#1CB0F6" stroke-width="4"/><circle cx="32" cy="32" r="11" fill="#1CB0F6"/><circle cx="35" cy="29" r="4" fill="#fff"/>`),
    number: n => w(`<circle cx="32" cy="32" r="27" fill="#1CB0F6"/><text x="32" y="43" font-size="${String(n).length > 2 ? 20 : 30}" font-weight="1000" text-anchor="middle" fill="#fff" font-family="Nunito">${n}</text>`)
  };
})();
