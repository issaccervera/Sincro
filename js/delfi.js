/* Delfi — la delfín guía. Se dibuja asomándose del agua, con gorra de natación. Estados: normal, happy, wow, sad, wink, think. */
SINCRO.delfi = function (mood = 'normal', cls = 'delfi') {
  const eyes = {
    normal: `<g class="eyes"><ellipse cx="84" cy="96" rx="13" ry="15" fill="#fff"/><ellipse cx="124" cy="96" rx="13" ry="15" fill="#fff"/><ellipse cx="87" cy="99" rx="8" ry="9.5" fill="#0B2E4F"/><ellipse cx="121" cy="99" rx="8" ry="9.5" fill="#0B2E4F"/><circle cx="90" cy="95" r="3.4" fill="#fff"/><circle cx="124" cy="95" r="3.4" fill="#fff"/></g>`,
    happy: `<g class="eyes"><path d="M72 99 Q84 84 96 99" stroke="#0B2E4F" stroke-width="5.5" fill="none" stroke-linecap="round"/><path d="M112 99 Q124 84 136 99" stroke="#0B2E4F" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>`,
    wow: `<g class="eyes"><ellipse cx="84" cy="95" rx="14" ry="17" fill="#fff"/><ellipse cx="124" cy="95" rx="14" ry="17" fill="#fff"/><circle cx="84" cy="97" r="7.5" fill="#0B2E4F"/><circle cx="124" cy="97" r="7.5" fill="#0B2E4F"/><circle cx="87" cy="93" r="3" fill="#fff"/><circle cx="127" cy="93" r="3" fill="#fff"/></g>`,
    sad: `<g class="eyes"><ellipse cx="84" cy="98" rx="12" ry="13" fill="#fff"/><ellipse cx="124" cy="98" rx="12" ry="13" fill="#fff"/><ellipse cx="85" cy="101" rx="7" ry="8" fill="#0B2E4F"/><ellipse cx="123" cy="101" rx="7" ry="8" fill="#0B2E4F"/><circle cx="88" cy="98" r="2.8" fill="#fff"/><circle cx="126" cy="98" r="2.8" fill="#fff"/><path d="M70 84 L94 77" stroke="#0B2E4F" stroke-width="4" stroke-linecap="round"/><path d="M138 84 L114 77" stroke="#0B2E4F" stroke-width="4" stroke-linecap="round"/></g>`,
    wink: `<g class="eyes"><ellipse cx="84" cy="96" rx="13" ry="15" fill="#fff"/><ellipse cx="87" cy="99" rx="8" ry="9.5" fill="#0B2E4F"/><circle cx="90" cy="95" r="3.4" fill="#fff"/><path d="M112 99 Q124 90 136 99" stroke="#0B2E4F" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>`,
    think: `<g class="eyes"><ellipse cx="84" cy="96" rx="13" ry="15" fill="#fff"/><ellipse cx="124" cy="96" rx="13" ry="15" fill="#fff"/><ellipse cx="90" cy="91" rx="7.5" ry="8.5" fill="#0B2E4F"/><ellipse cx="130" cy="91" rx="7.5" ry="8.5" fill="#0B2E4F"/><circle cx="92" cy="88" r="3" fill="#fff"/><circle cx="132" cy="88" r="3" fill="#fff"/></g>`
  }[mood] || '';
  const mouth = {
    normal: `<path d="M118 133 Q134 144 152 133" stroke="#0B2E4F" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M114 128 Q134 156 156 128 Z" fill="#0B2E4F"/><path d="M124 140 Q134 150 146 140 Q136 136 124 140Z" fill="#FF7E9D"/>`,
    wow: `<ellipse cx="135" cy="138" rx="8" ry="10" fill="#0B2E4F"/><ellipse cx="135" cy="142" rx="5" ry="4" fill="#FF7E9D"/>`,
    sad: `<path d="M122 140 Q135 132 148 140" stroke="#0B2E4F" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    wink: `<path d="M116 130 Q134 150 154 130" stroke="#0B2E4F" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M146 136 Q152 148 142 148" fill="#FF7E9D"/>`,
    think: `<path d="M124 138 L148 134" stroke="#0B2E4F" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
  }[mood] || '';
  return `<svg class="${cls} mood-${mood}" viewBox="0 0 200 200" aria-hidden="true">
  <defs>
    <linearGradient id="dbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ED8F0"/><stop offset="1" stop-color="#1E9BD7"/></linearGradient>
    <linearGradient id="dcap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8DB8"/><stop offset="1" stop-color="#F0569A"/></linearGradient>
    <linearGradient id="dwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FD2E6"/><stop offset="1" stop-color="#0B8FB8"/></linearGradient>
  </defs>
  <g class="d-body">
    <path class="d-fin" d="M46 122 C26 104 22 82 30 62 C42 84 54 98 70 106 Z" fill="#1E8CC6"/>
    <path d="M40 176 C34 120 50 64 104 58 C150 54 176 86 178 118 C180 150 168 176 160 186 L48 186 Z" fill="url(#dbody)"/>
    <path d="M104 116 C128 106 170 110 184 126 C190 134 186 148 172 152 C150 158 122 154 108 146 C98 140 96 122 104 116 Z" fill="url(#dbody)"/>
    <path d="M110 140 C130 152 160 154 178 146 C172 160 150 166 128 162 C118 160 110 154 110 140 Z" fill="#E4F9FF"/>
    <path d="M60 176 C60 150 80 136 104 144 C116 150 120 170 118 186 L62 186 Z" fill="#E4F9FF" opacity=".95"/>
    <path d="M50 84 C50 46 84 28 112 28 C144 28 170 48 172 80 C150 66 120 62 104 64 C84 66 64 72 50 84 Z" fill="url(#dcap)"/>
    <path d="M64 58 C84 40 120 36 146 48" stroke="#fff" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/><path d="M52 82 C72 70 110 62 170 78" stroke="#D93F84" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g transform="translate(152 46) rotate(18)"><circle r="9" fill="#FFD166"/><circle cx="0" cy="-10" r="6" fill="#FFF3C4"/><circle cx="9.5" cy="-3" r="6" fill="#FFF3C4"/><circle cx="6" cy="8" r="6" fill="#FFF3C4"/><circle cx="-6" cy="8" r="6" fill="#FFF3C4"/><circle cx="-9.5" cy="-3" r="6" fill="#FFF3C4"/><circle r="5" fill="#FFB703"/></g>
    ${eyes}
    <ellipse cx="72" cy="122" rx="10" ry="6" fill="#FF8FAB" opacity=".7"/><ellipse cx="160" cy="118" rx="8" ry="5" fill="#FF8FAB" opacity=".7"/>
    ${mouth}
    <path class="d-flip" d="M52 150 C34 150 20 160 14 176 C30 174 44 168 58 162 Z" fill="#1E8CC6"/>
  </g>
  <path class="d-water" d="M0 170 Q25 160 50 170 T100 170 T150 170 T200 170 V200 H0 Z" fill="url(#dwater)"/>
  <path class="d-water2" d="M0 178 Q25 170 50 178 T100 178 T150 178 T200 178" stroke="#fff" stroke-width="3" fill="none" opacity=".55"/>
</svg>`;
};
