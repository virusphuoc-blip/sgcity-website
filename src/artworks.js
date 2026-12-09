/**
 * Custom theme-reactive SVG gaming artwork for SG City:
 * - Hero Saigon skyline (Bitexco Financial Tower, Landmark 81, Saigon River & road grid)
 * - 6 in-game scene artworks for the Gallery section
 */

export function getHeroSkylineSvg() {
  return `
<svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="sgSkyGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--sky-top)" />
      <stop offset="56%" stop-color="var(--sky-mid)" />
      <stop offset="86%" stop-color="var(--sky-horizon)" stop-opacity="0.48" />
      <stop offset="100%" stop-color="var(--bg-page)" />
    </linearGradient>
    <radialGradient id="sgOrbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="var(--orb-color)" stop-opacity="0.95" />
      <stop offset="45%" stop-color="var(--orb-color)" stop-opacity="0.32" />
      <stop offset="100%" stop-color="var(--orb-color)" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="sgRoadGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--water-tint)" stop-opacity="0.95" />
      <stop offset="100%" stop-color="var(--bg-page)" />
    </linearGradient>
  </defs>

  <rect width="1440" height="760" fill="url(#sgSkyGrad)" />

  <!-- Glowing Sun / Neon Moon -->
  <circle cx="1070" cy="240" r="210" fill="url(#sgOrbGlow)" />
  <circle cx="1070" cy="240" r="92" fill="var(--orb-color)" opacity="0.72" />
  <g fill="var(--sky-mid)" opacity="0.45">
    <rect x="960" y="252" width="220" height="5" />
    <rect x="960" y="268" width="220" height="7" />
    <rect x="960" y="286" width="220" height="9" />
    <rect x="960" y="306" width="220" height="12" />
  </g>

  <!-- Stars / City atmosphere -->
  <g fill="#ffffff" opacity="0.55">
    <circle cx="180" cy="95" r="1.5" /><circle cx="320" cy="60" r="1.8" />
    <circle cx="490" cy="115" r="1.3" /><circle cx="640" cy="70" r="1.6" />
    <circle cx="810" cy="90" r="1.4" /><circle cx="1290" cy="85" r="1.7" />
    <circle cx="1370" cy="145" r="1.2" /><circle cx="720" cy="145" r="1.2" />
  </g>

  <!-- Far Skyline Silhouette -->
  <g fill="var(--building-far)" opacity="0.88">
    <rect x="40" y="360" width="70" height="200" />
    <rect x="125" y="320" width="60" height="240" />
    <rect x="200" y="350" width="90" height="210" />
    <rect x="330" y="310" width="65" height="250" />
    <rect x="420" y="340" width="84" height="220" />
    <rect x="540" y="295" width="72" height="265" />
    <rect x="640" y="330" width="66" height="230" />
    <rect x="740" y="290" width="78" height="270" />
    <rect x="1150" y="315" width="68" height="245" />
    <rect x="1240" y="285" width="76" height="275" />
    <rect x="1335" y="340" width="85" height="220" />
  </g>

  <!-- Near Saigon Landmarks: Bitexco Financial Tower + Landmark 81 -->
  <g fill="var(--building-near)" stroke="var(--building-stroke)" stroke-opacity="0.48" stroke-width="1.6">
    <!-- Left district towers -->
    <rect x="825" y="285" width="64" height="275" />
    <rect x="900" y="325" width="52" height="235" />

    <!-- Bitexco Financial Tower with Helipad -->
    <path d="M978 560 L992 178 Q1016 155 1044 176 L1062 560 Z" />
    <ellipse cx="1064" cy="276" rx="34" ry="7" fill="var(--window-lit-1)" stroke="none" opacity="0.92" />
    <line x1="1044" y1="276" x2="1096" y2="276" stroke="#ffffff" stroke-width="2" opacity="0.85" />

    <!-- Mid-rise Q1 block -->
    <rect x="1095" y="310" width="60" height="250" />

    <!-- Landmark 81 stepped spire -->
    <path d="M1174 560 L1174 260 L1188 260 L1188 210 L1200 210 L1200 150 L1212 150 L1212 86 L1220 86 L1220 150 L1232 150 L1232 210 L1244 210 L1244 260 L1258 260 L1258 560 Z" />
    <line x1="1216" y1="42" x2="1216" y2="86" stroke="var(--window-lit-2)" stroke-width="2.5" />
    <circle cx="1216" cy="40" r="4" fill="var(--window-lit-2)" stroke="none" />
  </g>

  <!-- Illuminated Tower Windows -->
  <g fill="var(--window-lit-1)" opacity="0.72">
    <rect x="840" y="308" width="12" height="5" /><rect x="862" y="308" width="12" height="5" />
    <rect x="840" y="326" width="12" height="5" /><rect x="862" y="344" width="12" height="5" />
    <rect x="1004" y="210" width="28" height="4" /><rect x="1002" y="230" width="32" height="4" />
    <rect x="1000" y="250" width="36" height="4" /><rect x="998" y="294" width="40" height="4" />
    <rect x="996" y="316" width="44" height="4" /><rect x="994" y="338" width="46" height="4" />
    <rect x="1205" y="168" width="22" height="4" /><rect x="1196" y="226" width="40" height="4" />
    <rect x="1186" y="278" width="58" height="4" /><rect x="1186" y="304" width="58" height="4" />
  </g>
  <g fill="var(--window-lit-2)" opacity="0.78">
    <rect x="1108" y="332" width="14" height="5" /><rect x="1130" y="352" width="14" height="5" />
    <rect x="912" y="346" width="24" height="5" /><rect x="912" y="372" width="24" height="5" />
    <rect x="1204" y="336" width="24" height="5" /><rect x="1010" y="370" width="26" height="5" />
  </g>

  <!-- Horizon Road & River Perspective Grid -->
  <rect x="0" y="556" width="1440" height="204" fill="url(#sgRoadGrad)" />
  <line x1="0" y1="556" x2="1440" y2="556" stroke="var(--road-line)" stroke-width="2" opacity="0.75" />
  <g stroke="var(--road-line)" stroke-opacity="0.28" stroke-width="1.2">
    <line x1="0" y1="588" x2="1440" y2="588" />
    <line x1="0" y1="628" x2="1440" y2="628" />
    <line x1="0" y1="678" x2="1440" y2="678" />
    <line x1="720" y1="556" x2="120" y2="760" />
    <line x1="720" y1="556" x2="460" y2="760" />
    <line x1="720" y1="556" x2="720" y2="760" />
    <line x1="720" y1="556" x2="980" y2="760" />
    <line x1="720" y1="556" x2="1320" y2="760" />
  </g>

  <!-- Speed Light Trails -->
  <g stroke-linecap="round">
    <line x1="640" y1="612" x2="940" y2="612" stroke="var(--window-lit-2)" stroke-width="3" opacity="0.7" />
    <line x1="880" y1="648" x2="1240" y2="648" stroke="var(--window-lit-1)" stroke-width="2.5" opacity="0.6" />
    <line x1="220" y1="664" x2="520" y2="664" stroke="var(--window-lit-1)" stroke-width="2" opacity="0.45" />
  </g>
</svg>`;
}

export const GALLERY_SCENES = [
  {
    id: 'quan-1-dem',
    title: 'Trung tâm Quận 1 về đêm',
    desc: 'Bản đồ 2×2 km tái hiện đường phố thật, vòng xoay, đại lộ trung tâm và tháp Bitexco rực sáng.',
    svg: `
<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g1Sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--sky-top)" />
      <stop offset="65%" stop-color="var(--sky-mid)" />
      <stop offset="100%" stop-color="var(--sky-horizon)" stop-opacity="0.5" />
    </linearGradient>
  </defs>
  <rect width="640" height="400" fill="url(#g1Sky)" />
  <circle cx="485" cy="110" r="56" fill="var(--orb-color)" opacity="0.65" />
  <g fill="var(--building-near)" stroke="var(--building-stroke)" stroke-opacity="0.55" stroke-width="1.5">
    <rect x="42" y="135" width="76" height="145" />
    <rect x="132" y="100" width="84" height="180" />
    <path d="M265 280 L278 68 Q305 50 330 68 L345 280 Z" />
    <ellipse cx="348" cy="134" rx="26" ry="5" fill="var(--window-lit-1)" stroke="none" />
    <rect x="385" y="118" width="90" height="162" />
    <rect x="495" y="88" width="95" height="192" />
  </g>
  <!-- Boulevard & Car -->
  <polygon points="0,280 640,280 640,400 0,400" fill="var(--water-tint)" />
  <polygon points="240,280 400,280 560,400 80,400" fill="#0d0e1a" />
  <line x1="320" y1="280" x2="320" y2="400" stroke="var(--road-line)" stroke-width="3" stroke-dasharray="14 10" />
  <!-- Sports Sedan silhouette -->
  <g transform="translate(245 316)">
    <rect x="10" y="20" width="130" height="32" rx="8" fill="var(--accent-1)" />
    <path d="M32 20 L52 4 L106 4 L124 20 Z" fill="var(--bg-elevated)" stroke="var(--accent-2)" stroke-width="2" />
    <rect x="18" y="32" width="22" height="7" rx="3" fill="#ff3b5c" />
    <rect x="110" y="32" width="22" height="7" rx="3" fill="#ff3b5c" />
  </g>
  <rect x="16" y="16" width="150" height="28" rx="6" fill="rgba(0,0,0,0.55)" stroke="var(--accent-2)" />
  <text x="28" y="35" fill="var(--accent-2)" font-family="monospace" font-size="12" font-weight="700">QUẬN 1 • 2×2 KM</text>
</svg>`,
  },
  {
    id: 'xe-sai-gon',
    title: '32 xe thật kiểu Sài Gòn',
    desc: 'Lái Vios, Camry, Wave, Nouvo và nhiều dòng xe quen thuộc trên đường phố Việt Nam.',
    svg: `
<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="400" fill="var(--bg-elevated)" />
  <ellipse cx="320" cy="312" rx="250" ry="38" fill="var(--accent-1)" opacity="0.22" />
  <!-- Garage floor grid -->
  <g stroke="var(--road-line)" stroke-opacity="0.24" stroke-width="1">
    <line x1="0" y1="280" x2="640" y2="280" />
    <line x1="0" y1="320" x2="640" y2="320" />
    <line x1="0" y1="365" x2="640" y2="365" />
    <line x1="160" y1="280" x2="60" y2="400" />
    <line x1="320" y1="280" x2="320" y2="400" />
    <line x1="480" y1="280" x2="580" y2="400" />
  </g>
  <!-- Sedan side profile (Camry / Vios style) -->
  <g transform="translate(80 185)">
    <path d="M24 85 L44 48 L112 24 L232 24 L296 52 L348 64 L356 96 L16 96 Z" fill="var(--accent-2)" opacity="0.92" />
    <path d="M116 32 L222 32 L274 54 L96 54 Z" fill="var(--bg-page)" />
    <circle cx="90" cy="96" r="24" fill="#0d0d16" stroke="var(--accent-1)" stroke-width="5" />
    <circle cx="288" cy="96" r="24" fill="#0d0d16" stroke="var(--accent-1)" stroke-width="5" />
    <rect x="332" y="68" width="20" height="8" rx="3" fill="#fff7c2" />
  </g>
  <!-- Motorbike silhouette (Wave / Nouvo style) -->
  <g transform="translate(460 218)">
    <circle cx="26" cy="70" r="18" fill="#0d0d16" stroke="var(--accent-2)" stroke-width="4" />
    <circle cx="102" cy="70" r="18" fill="#0d0d16" stroke="var(--accent-2)" stroke-width="4" />
    <path d="M26 70 L50 38 L86 38 L102 70 M76 38 L92 14 L108 16" fill="none" stroke="var(--accent-1)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <rect x="18" y="18" width="200" height="30" rx="6" fill="rgba(0,0,0,0.55)" stroke="var(--accent-1)" />
  <text x="30" y="38" fill="var(--text-primary)" font-family="monospace" font-size="12" font-weight="700">GARAGE • 32 MẪU XE THẬT</text>
  <text x="30" y="72" fill="var(--text-secondary)" font-family="sans-serif" font-size="13">VIOS • CAMRY • WAVE • NOUVO ...</text>
</svg>`,
  },
  {
    id: 'online-8-nguoi',
    title: 'Online tối đa 8 người/phòng',
    desc: 'Lập phòng cùng bạn bè, đua tốc độ xuyên phố hoặc chạy xe dạo quanh Sài Gòn thời gian thực.',
    svg: `
<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="400" fill="var(--sky-top)" />
  <polygon points="0,190 640,190 640,400 0,400" fill="var(--bg-elevated)" />
  <polygon points="260,190 380,190 600,400 40,400" fill="#090c18" stroke="var(--accent-2)" stroke-opacity="0.5" />
  <line x1="320" y1="190" x2="320" y2="400" stroke="var(--accent-1)" stroke-width="3" stroke-dasharray="12 10" />
  <!-- 3 racing cars -->
  <rect x="195" y="290" width="84" height="40" rx="10" fill="var(--accent-1)" />
  <rect x="350" y="268" width="80" height="36" rx="10" fill="var(--accent-2)" />
  <rect x="288" y="220" width="60" height="26" rx="8" fill="var(--accent-3)" />
  <!-- Room HUD -->
  <rect x="18" y="18" width="225" height="92" rx="10" fill="rgba(0,0,0,0.62)" stroke="var(--accent-2)" />
  <text x="32" y="42" fill="var(--accent-2)" font-family="monospace" font-size="12" font-weight="700">PHÒNG ONLINE • 8/8 NGƯỜI</text>
  <g fill="#22c55e">
    <circle cx="38" cy="64" r="5" /><circle cx="60" cy="64" r="5" /><circle cx="82" cy="64" r="5" /><circle cx="104" cy="64" r="5" />
    <circle cx="126" cy="64" r="5" /><circle cx="148" cy="64" r="5" /><circle cx="170" cy="64" r="5" /><circle cx="192" cy="64" r="5" />
  </g>
  <text x="32" y="92" fill="var(--text-secondary)" font-family="monospace" font-size="11">ĐỒNG BỘ THỜI GIAN THỰC</text>
  <!-- Speedometer -->
  <circle cx="556" cy="322" r="52" fill="rgba(0,0,0,0.7)" stroke="var(--accent-1)" stroke-width="4" />
  <text x="556" y="328" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="24" font-weight="800">142</text>
  <text x="556" y="348" text-anchor="middle" fill="var(--accent-2)" font-family="monospace" font-size="11">KM/H</text>
</svg>`,
  },
  {
    id: 'nhiem-vu-hanh-dong',
    title: 'Nhiệm vụ, vũ khí & cướp xe',
    desc: 'Hoàn thành chuỗi nhiệm vụ đường phố, trang bị vũ khí và tự do hành động trong thành phố mở.',
    svg: `
<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="400" fill="var(--sky-mid)" />
  <!-- Radar Minimap -->
  <rect x="34" y="36" width="230" height="230" rx="14" fill="rgba(4,8,20,0.88)" stroke="var(--accent-2)" stroke-width="2" />
  <g stroke="var(--accent-2)" stroke-opacity="0.25" stroke-width="2">
    <line x1="34" y1="100" x2="264" y2="100" />
    <line x1="34" y1="168" x2="264" y2="168" />
    <line x1="105" y1="36" x2="105" y2="266" />
    <line x1="190" y1="36" x2="190" y2="266" />
  </g>
  <polyline points="105,220 105,168 190,168 190,92" fill="none" stroke="var(--accent-1)" stroke-width="5" stroke-linecap="round" />
  <circle cx="105" cy="220" r="8" fill="var(--accent-2)" />
  <circle cx="190" cy="92" r="10" fill="var(--accent-1)" />
  <!-- Mission Briefing Panel -->
  <rect x="296" y="36" width="310" height="328" rx="14" fill="rgba(8,10,24,0.86)" stroke="var(--border-strong)" />
  <text x="320" y="74" fill="var(--accent-1)" font-family="monospace" font-size="13" font-weight="700">NHIỆM VỤ ĐANG MỞ</text>
  <text x="320" y="108" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="800">Giao hàng xuyên Quận 1</text>
  <rect x="320" y="132" width="260" height="10" rx="5" fill="rgba(255,255,255,0.12)" />
  <rect x="320" y="132" width="186" height="10" rx="5" fill="var(--accent-2)" />
  <text x="320" y="182" fill="var(--text-secondary)" font-family="sans-serif" font-size="14">• Trang bị vũ khí tự vệ</text>
  <text x="320" y="212" fill="var(--text-secondary)" font-family="sans-serif" font-size="14">• Đổi xe linh hoạt trên phố</text>
  <text x="320" y="242" fill="var(--text-secondary)" font-family="sans-serif" font-size="14">• Nhận thưởng mua nhà &amp; xe mới</text>
  <rect x="320" y="286" width="170" height="42" rx="8" fill="var(--accent-1)" />
  <text x="405" y="313" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="800">NHẬN NHIỆM VỤ</text>
</svg>`,
  },
  {
    id: 'mua-nha-sai-gon',
    title: 'Mua nhà & sở hữu bất động sản',
    desc: 'Tích lũy tài sản trong game để mua nhà phố, biệt thự trung tâm và có garage đậu xe riêng.',
    svg: `
<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="400" fill="var(--sky-top)" />
  <rect x="0" y="285" width="640" height="115" fill="var(--bg-elevated)" />
  <!-- Modern Saigon Townhouse / Villa -->
  <rect x="130" y="110" width="380" height="190" rx="8" fill="var(--building-near)" stroke="var(--accent-2)" stroke-width="2" />
  <rect x="155" y="132" width="140" height="68" rx="4" fill="var(--window-lit-1)" opacity="0.35" stroke="var(--window-lit-1)" />
  <rect x="325" y="132" width="160" height="68" rx="4" fill="var(--window-lit-2)" opacity="0.35" stroke="var(--window-lit-2)" />
  <!-- Garage door -->
  <rect x="155" y="220" width="150" height="80" fill="rgba(255,255,255,0.08)" stroke="var(--accent-1)" />
  <line x1="155" y1="242" x2="305" y2="242" stroke="var(--accent-1)" stroke-opacity="0.5" />
  <line x1="155" y1="264" x2="305" y2="264" stroke="var(--accent-1)" stroke-opacity="0.5" />
  <rect x="355" y="224" width="62" height="76" fill="var(--accent-2)" opacity="0.28" stroke="var(--accent-2)" />
  <!-- Badge -->
  <rect x="24" y="24" width="210" height="32" rx="6" fill="rgba(0,0,0,0.65)" stroke="var(--accent-1)" />
  <text x="38" y="45" fill="var(--accent-2)" font-family="monospace" font-size="12" font-weight="700">BẤT ĐỘNG SẢN • ĐÃ SỞ HỮU</text>
</svg>`,
  },
  {
    id: 'hoc-lai-xe',
    title: 'Chế độ Học lái xe & Tự do',
    desc: 'Luyện kỹ năng cầm lái từ cơ bản đến thành thạo trước khi tự do dạo phố khắp Quận 1.',
    svg: `
<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="640" height="400" fill="var(--bg-page)" />
  <!-- Practice track -->
  <path d="M70 320 C120 120, 290 120, 320 220 C350 320, 520 320, 570 110" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="64" stroke-linecap="round" />
  <path d="M70 320 C120 120, 290 120, 320 220 C350 320, 520 320, 570 110" fill="none" stroke="var(--accent-2)" stroke-width="4" stroke-dasharray="14 12" />
  <!-- Traffic cones -->
  <g fill="var(--accent-1)">
    <polygon points="155,190 165,165 175,190" />
    <polygon points="285,260 295,235 305,260" />
    <polygon points="445,275 455,250 465,275" />
    <polygon points="500,155 510,130 520,155" />
  </g>
  <!-- Steering Wheel HUD -->
  <circle cx="115" cy="95" r="46" fill="rgba(0,0,0,0.65)" stroke="var(--accent-2)" stroke-width="6" />
  <circle cx="115" cy="95" r="12" fill="var(--accent-1)" />
  <line x1="74" y1="95" x2="156" y2="95" stroke="var(--accent-2)" stroke-width="5" />
  <line x1="115" y1="95" x2="115" y2="138" stroke="var(--accent-2)" stroke-width="5" />
  <rect x="182" y="64" width="235" height="62" rx="10" fill="rgba(0,0,0,0.65)" stroke="var(--border-strong)" />
  <text x="198" y="90" fill="var(--accent-2)" font-family="monospace" font-size="13" font-weight="700">CHẾ ĐỘ HỌC LÁI XE</text>
  <text x="198" y="112" fill="var(--text-secondary)" font-family="sans-serif" font-size="13">Sa hình • Vào cua • Đỗ xe chuẩn</text>
</svg>`,
  },
];
