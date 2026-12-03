/* Ilustraciones propias (SVG) para explicar el reglamento. Se usan en escenas de video (v:'ill') y en preguntas (ill:'nombre'). */
SINCRO.ill = (function () {
  const T = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 13}" font-weight="${o.w || 800}" fill="${o.c || '#3C3C3C'}" text-anchor="${o.a || 'middle'}" font-family="Nunito, sans-serif">${t}</text>`;
  const cap = (x, y, c = '#FF86C0', r = 9) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}"/><path d="M${-r} 0 A${r} ${r} 0 0 1 ${r} 0" fill="#fff" opacity=".35"/></g>`;
  const judge = (x, y, c = '#1CB0F6') => `<g transform="translate(${x} ${y})"><circle cy="-7" r="5" fill="${c}"/><rect x="-7" y="-1" width="14" height="10" rx="4" fill="${c}"/></g>`;
  const wrap = (body, vb = '0 0 400 260') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const water = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#7FDBF0"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#lanes)" opacity=".5"/>`;
  const defs = `<defs><pattern id="lanes" width="400" height="22" patternUnits="userSpaceOnUse"><line x1="0" y1="11" x2="400" y2="11" stroke="#fff" stroke-width="2" stroke-dasharray="8 6"/></pattern></defs>`;
  return {
    pool: () => wrap(defs + water(40, 40, 320, 192) +
      `<rect x="132" y="76" width="154" height="120" rx="6" fill="#1199D3" opacity=".85"/>` + T(209, 130, '12 m × 12 m', { c: '#fff', s: 15, w: 900 }) + T(209, 150, '3.0 m de profundidad', { c: '#fff', s: 13 }) +
      T(200, 28, '25 m mínimo', { s: 14, w: 900 }) + T(22, 140, '15 m', { s: 14, w: 900 }) + T(355, 222, 'resto: 2.0 m', { s: 12, c: '#0A6E9E', a: 'end' }) +
      `<rect x="180" y="232" width="40" height="18" rx="4" fill="#FF9600"/>` + T(200, 246, 'entrada', { s: 10, c: '#fff' }) + T(200, 258, '', {}) +
      `<path d="M40 30 L360 30" stroke="#3C3C3C" stroke-width="2"/><path d="M30 40 L30 232" stroke="#3C3C3C" stroke-width="2"/>` +
      T(360, 60, '27 °C', { s: 13, c: '#E57A00', a: 'end' })),
    panels: () => wrap(defs + water(70, 70, 260, 120) + T(200, 135, 'ALBERCA', { s: 16, c: '#fff', w: 1000 }) +
      [0, 1, 2, 3, 4].map(i => judge(110 + i * 45, 50, '#1CB0F6')).join('') + T(200, 24, 'Panel de Elementos · 5 juezas', { s: 13, w: 900, c: '#1899D6' }) +
      [0, 1, 2, 3, 4].map(i => judge(110 + i * 45, 214, '#CE82FF')).join('') + T(200, 250, 'Panel de Impresión Artística · 5 juezas', { s: 13, w: 900, c: '#9B4DE0' }) +
      [0, 1, 2].map(i => judge(26, 92 + i * 34, '#FF9600')).join('') + T(26, 74, '3 DTC', { s: 11, w: 900, c: '#E57A00' }) +
      [0, 1].map(i => judge(374, 110 + i * 34, '#58CC02')).join('') + T(374, 92, '2 STC', { s: 11, w: 900, c: '#58A700' }) +
      judge(374, 30, '#FF4B4B') + T(374, 52, 'Árbitro', { s: 10, w: 900, c: '#EA2B2B' })),
    timeline: () => wrap(
      `<rect x="20" y="96" width="90" height="46" rx="10" fill="#FFC800"/>` + T(65, 116, 'CAMINATA', { s: 12, w: 1000, c: '#7A5600' }) + T(65, 133, '20 s o 30 s', { s: 12, c: '#7A5600' }) +
      `<rect x="116" y="96" width="70" height="46" rx="10" fill="#FF86C0"/>` + T(151, 116, 'ORILLA', { s: 12, w: 1000, c: '#fff' }) + T(151, 133, 'máx. 10 s', { s: 12, c: '#fff' }) +
      `<rect x="190" y="96" width="190" height="46" rx="10" fill="#1CB0F6"/>` + T(285, 116, 'RUTINA EN EL AGUA', { s: 12, w: 1000, c: '#fff' }) + T(285, 133, 'siempre termina en el agua', { s: 11, c: '#fff' }) +
      `<path d="M116 160 L380 160" stroke="#3C3C3C" stroke-width="3"/><path d="M116 152 L116 168 M380 152 L380 168" stroke="#3C3C3C" stroke-width="3"/>` +
      T(248, 186, 'Tiempo de la rutina = de que empieza a que termina la MÚSICA', { s: 12, w: 900 }) + T(248, 206, 'tolerancia: ± 5 segundos', { s: 12, c: '#58A700', w: 900 }) +
      `<path d="M116 60 L116 92" stroke="#58CC02" stroke-width="3"/>` + T(116, 52, '♪ empieza la música', { s: 12, c: '#58A700', w: 900 }) +
      `<path d="M380 60 L380 92" stroke="#FF4B4B" stroke-width="3"/>` + T(380, 52, 'termina ♪', { s: 12, c: '#EA2B2B', w: 900, a: 'end' }) +
      T(65, 86, 'no cuenta', { s: 11, c: '#777' })),
    scale: () => wrap([[0, '#FF4B4B'], [2, '#FF7A45'], [4, '#FF9600'], [5, '#FFC800'], [6, '#C5D90A'], [7, '#9BD000'], [8, '#58CC02'], [9, '#1CB0F6'], [10, '#CE82FF']].map(([v, c], i, a) => {
      const x = 20 + v * 36, w = (i < a.length - 1 ? a[i + 1][0] - v : .6) * 36; return `<rect x="${x}" y="90" width="${w}" height="40" fill="${c}"/>`;
    }).join('') + Array.from({ length: 11 }, (_, i) => T(20 + i * 36, 150, String(i), { s: 14, w: 1000 })).join('') +
      T(56, 78, 'muy débil', { s: 11 }) + T(166, 78, 'deficiente', { s: 11 }) + T(218, 62, 'satisf.', { s: 11 }) + T(254, 78, 'competente', { s: 11 }) + T(290, 62, 'bueno', { s: 11 }) + T(326, 78, 'muy bueno', { s: 11 }) + T(376, 62, 'excelente', { s: 11 }) +
      T(200, 196, 'Rutinas: de 0.25 en 0.25 (7.25 · 7.5 · 7.75)', { s: 14, w: 900, c: '#1899D6' }) + T(200, 222, 'Figuras: de décima en décima (7.1 · 7.2 · 7.3)', { s: 14, w: 900, c: '#9B4DE0' })),
    team: () => wrap(defs + water(30, 70, 340, 120) + [0, 1, 2, 3, 4, 5].map(i => cap(80 + i * 48, 115, '#FF86C0', 15)).join('') + [0, 1].map(i => cap(152 + i * 96, 155, '#1CB0F6', 15)).join('') +
      T(200, 40, 'Equipo: de 4 a 8 atletas', { s: 17, w: 1000 }) + T(200, 222, 'rosa = mujeres · azul = hombres (máximo 2)', { s: 14, w: 900 }) + T(200, 246, 'Faltan atletas para 8 → −2 puntos por cada una', { s: 13, c: '#EA2B2B', w: 900 })),
    ages: () => wrap(Array.from({ length: 12 }, (_, i) => T(40 + i * 30, 238, String(10 + i), { s: 11, c: '#777' })).join('') +
      [['12U', 10, 12, '#FF86C0', 40], ['Youth', 13, 15, '#FFC800', 82], ['Junior', 15, 19, '#58CC02', 124], ['Senior', 15, 21.4, '#1CB0F6', 166]].map(([n, a, b, c, y]) =>
        `<rect x="${40 + (a - 10) * 30 - 12}" y="${y}" width="${(b - a) * 30 + 24}" height="30" rx="15" fill="${c}"/>` + T(40 + ((a + Math.min(b, 20)) / 2 - 10) * 30, y + 20, n, { s: 14, w: 1000, c: '#fff' })).join('') +
      T(390, 186, '…y más', { s: 11, a: 'end', c: '#1899D6' }) + T(200, 22, 'MUJERES · edad al 31 de diciembre', { s: 14, w: 1000 })),
    acro: () => wrap(`<rect x="0" y="150" width="400" height="110" fill="#7FDBF0"/>` +
      /* A: volante en el aire */ `<g transform="translate(50 0)">${cap(0, 172, '#1CB0F6')}${cap(-16, 176, '#1CB0F6')}${cap(16, 176, '#1CB0F6')}<path d="M0 60 q-20 30 0 60" stroke="#FF86C0" stroke-width="6" fill="none" stroke-linecap="round"/>${cap(0, 52, '#FF86C0', 10)}<path d="M-12 120 L0 150 M12 120 L0 150" stroke="#1899D6" stroke-width="3" stroke-dasharray="4 4"/>${T(0, 228, 'A · Airborne', { s: 14, w: 1000, c: '#fff' })}${T(0, 246, 'en el aire', { s: 11, c: '#fff' })}</g>` +
      /* B: balance sobre soporte */ `<g transform="translate(150 0)"><rect x="-8" y="110" width="16" height="44" rx="6" fill="#1CB0F6"/>${cap(0, 104, '#1CB0F6')}<rect x="-6" y="56" width="12" height="40" rx="5" fill="#FF86C0"/>${cap(0, 50, '#FF86C0', 9)}${T(0, 228, 'B · Balance', { s: 14, w: 1000, c: '#fff' })}${T(0, 246, 'conectadas', { s: 11, c: '#fff' })}</g>` +
      /* P: plataforma */ `<g transform="translate(250 0)"><rect x="-40" y="118" width="80" height="14" rx="6" fill="#1CB0F6"/>${cap(-28, 140, '#1CB0F6')}${cap(0, 142, '#1CB0F6')}${cap(28, 140, '#1CB0F6')}<rect x="-6" y="70" width="12" height="46" rx="5" fill="#FF86C0"/>${cap(0, 62, '#FF86C0', 9)}<path d="M-6 80 L-24 66 M6 80 L24 66" stroke="#FF86C0" stroke-width="6" stroke-linecap="round"/>${T(0, 228, 'P · Platform', { s: 14, w: 1000, c: '#fff' })}${T(0, 246, 'plataforma', { s: 11, c: '#fff' })}</g>` +
      /* C: combinado */ `<g transform="translate(350 0)">${cap(-12, 172, '#1CB0F6')}${cap(12, 172, '#1CB0F6')}<rect x="-6" y="110" width="12" height="40" rx="5" fill="#1CB0F6"/>${cap(0, 104, '#FF86C0', 9)}<path d="M0 90 q20-40 0-60" stroke="#FF86C0" stroke-width="5" fill="none" stroke-dasharray="6 5"/>${cap(0, 30, '#FF86C0', 9)}${T(0, 228, 'C · Combined', { s: 14, w: 1000, c: '#fff' })}${T(0, 246, 'mezcla', { s: 11, c: '#fff' })}</g>` +
      T(200, 22, 'Los 4 grupos de acrobacias de equipo', { s: 15, w: 1000 })),
    sync: () => wrap([['Pequeño', '−0.1', '#FFC800', 8, true], ['Obvio', '−0.5', '#FF9600', 26, true], ['Mayor', '−3.0', '#FF4B4B', 0, false]].map(([n, v, c, d, second], i) => {
      const x = 70 + i * 130; const leg = (dx, ang, col) => `<g transform="translate(${x + dx} 150) rotate(${ang})"><rect x="-6" y="-80" width="12" height="80" rx="6" fill="${col}"/></g>`;
      return `<rect x="${x - 56}" y="150" width="112" height="22" rx="6" fill="#7FDBF0"/>` + leg(-18, 0, '#FF86C0') + (second ? leg(18, d, '#FF86C0') : `<circle cx="${x + 18}" cy="140" r="10" fill="none" stroke="#FF4B4B" stroke-width="3" stroke-dasharray="4 3"/>`) +
        T(x, 200, n, { s: 15, w: 1000, c }) + T(x, 222, v, { s: 20, w: 1000, c }) + T(x, 244, ['un poquito tarde', 'se ven dos movimientos', 'falta el movimiento'][i], { s: 11, c: '#777' });
    }).join('') + T(200, 30, 'Errores de sincronía', { s: 16, w: 1000 })),
    hybrid: () => wrap([['Base Mark', .5, '#AFAFAF'], ['T3a', .65, '#FF4B4B'], ['S2', .9, '#1CB0F6'], ['F1a', .1, '#58CC02']].map(([n, v, c], i, a) => {
      const y0 = 220 - a.slice(0, i).reduce((t, x) => t + x[1] * 90, 0); const h = v * 90; return `<rect x="150" y="${y0 - h}" width="100" height="${h}" rx="6" fill="${c}" stroke="#fff" stroke-width="2"/>` + T(140, y0 - h / 2 + 5, n, { s: 13, w: 1000, a: 'end' }) + T(260, y0 - h / 2 + 5, '+' + v.toFixed(2), { s: 13, w: 900, a: 'start', c });
    }).join('') + T(200, 22, 'El DD de un híbrido se arma como torre', { s: 15, w: 1000 }) + T(200, 248, 'DD = 0.5 + 0.65 + 0.90 + 0.10 = 2.15', { s: 15, w: 1000, c: '#1899D6' })),
    board: () => wrap(`<rect x="40" y="30" width="320" height="200" rx="16" fill="#3C3C3C"/>` + T(200, 64, 'MARCADOR', { s: 14, w: 1000, c: '#FFC800' }) +
      [['Elementos', '78.4500'], ['Impresión Artística', '95.2500'], ['Penalización', '−8.0000'], ['TOTAL', '165.7000']].map(([a, b], i) => T(70, 100 + i * 34, a, { s: 15, w: 900, c: i === 2 ? '#FF4B4B' : '#fff', a: 'start' }) + T(330, 100 + i * 34, b, { s: 16, w: 1000, c: i === 2 ? '#FF4B4B' : i === 3 ? '#58CC02' : '#fff', a: 'end' })).join('')),
    cards: () => wrap([['7.5', 0], ['8.0', 0], ['7.75', 0], ['8.25', 1], ['7.0', 1]].map(([v, x], i) =>
      `<g transform="translate(${30 + i * 72} 60)"><rect width="60" height="80" rx="10" fill="${x ? '#F0F0F0' : '#fff'}" stroke="${x ? '#CECECE' : '#1CB0F6'}" stroke-width="3"/>${T(30, 50, v, { s: 20, w: 1000, c: x ? '#AFAFAF' : '#1899D6' })}${x ? '<path d="M6 6 L54 74 M54 6 L6 74" stroke="#FF4B4B" stroke-width="4" stroke-linecap="round"/>' : ''}${judge(30, 104, x ? '#CECECE' : '#1CB0F6')}</g>`).join('') +
      T(200, 36, 'Se quitan la más alta y la más baja', { s: 15, w: 1000 }) + T(200, 206, '7.5 + 8.0 + 7.75 = 23.25 ÷ 3 = 7.75', { s: 15, w: 1000, c: '#58A700' }) + T(200, 232, 'y luego × grado de dificultad (DD)', { s: 13, c: '#777' }))
  };
})();
