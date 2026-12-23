/* Illustrations de LumiJ. Une scène par parcours : ajouter une fonction dans SCENES suffit pour un nouveau parcours. */
let uid = 0;
const flame = (x, y, s = 1, d = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="flame" style="animation-delay:-${d}s"><path d="M0 0C-11-8-11-26 0-46 11-26 11-8 0 0Z" fill="#ffb03b"/><path d="M0-1C-6-7-5-18 0-30 5-18 6-7 0-1Z" fill="#ffe28a"/><path d="M0-1C-3-4-2-10 0-15 2-10 3-4 0-1Z" fill="#fffbe9"/></g></g>`;
const stars = (n, w, h, seed = 7) => { let s = seed, o = ''; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) o += `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * h).toFixed(0)}" r="${(0.7 + r() * 1.3).toFixed(1)}" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`; return `<g fill="#fff3d0">${o}</g>`; };
const grad = (id, stops, dir = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${dir}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const glow = (id, c, a = .8) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${a}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;

const SCENES = {
  /* Le Sinaï à l’aube, le camp à ses pieds */
  fond: u => `<defs>${grad(u + 'a', [[0, '#e98f6a'], [.55, '#f8c691'], [1, '#fdeac4']])}${glow(u + 'g', '#fff4d2', 1)}${grad(u + 'm', [[0, '#c9745a'], [1, '#8b4147']])}</defs>
    <rect width="400" height="300" fill="url(#${u}a)"/><circle cx="262" cy="104" r="120" fill="url(#${u}g)"/><circle cx="262" cy="104" r="34" fill="#fffaf0"/>
    <path d="M0 214C40 170 70 186 104 164 142 186 168 176 210 196 262 160 300 186 336 168 366 180 384 176 400 186V300H0Z" fill="#e39a7c"/>
    <path d="M28 300C70 236 92 214 118 168 134 142 142 112 164 88 172 78 186 80 194 92 214 122 224 150 250 182 276 214 316 244 356 300Z" fill="url(#${u}m)"/>
    <path d="M178 82C190 82 194 92 200 102 218 132 226 152 250 182 276 214 316 244 356 300H232C224 262 204 238 208 206 211 178 190 158 192 130 193 110 184 96 178 82Z" fill="#dd8b64"/>
    <path d="M178 82C186 82 191 87 194 92 190 100 194 108 190 118 184 110 178 116 172 108 170 100 160 104 152 104 158 94 164 80 178 82Z" fill="#fbe3bd"/>
    <path d="M0 262C70 236 130 258 200 250 280 240 340 258 400 244V300H0Z" fill="#5d2c3b"/>
    ${[[52, 270, 1], [92, 262, .8], [128, 274, 1.1], [246, 268, .9], [288, 262, .75], [330, 272, 1.05]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 0 0-22 17 0Z" fill="#f6dfb6"/><path d="M0-22 17 0H5Z" fill="#d9a878"/><path d="M-4 0 0-10 4 0Z" fill="#ffb84d"/></g>`).join('')}`,

  /* Le rouleau ouvert et le yad */
  torah: u => `<defs>${grad(u + 'a', [[0, '#17305f'], [1, '#3b6aa8']])}${grad(u + 'p', [[0, '#e2c58f'], [.12, '#fbf0d6'], [.88, '#fbf0d6'], [1, '#dcbc84']], 'x1="0" y1="0" x2="1" y2="0"')}${grad(u + 'w', [[0, '#6b3b1e'], [.4, '#b8763c'], [1, '#5a2f18']], 'x1="0" y1="0" x2="1" y2="0"')}${glow(u + 'g', '#ffe2a0', .55)}</defs>
    <rect width="400" height="300" fill="url(#${u}a)"/><circle cx="200" cy="140" r="190" fill="url(#${u}g)"/>
    <path d="M0 246C120 232 280 232 400 246V300H0Z" fill="#122549"/>
    <path d="M92 68C150 78 250 78 308 68V232C250 243 150 243 92 232Z" fill="url(#${u}p)"/>
    <text x="284" y="112" text-anchor="end" direction="rtl" style="direction:ltr" font-family="Frank Ruhl Libre,serif" font-weight="600" font-size="30" fill="#2b1c10">בראשית</text>
    <g stroke="#3b2816" stroke-width="3.4" stroke-linecap="round" opacity=".62"><path d="M116 103H190M116 132H178M192 132H284M116 148H232M246 148H284M116 164H160M174 164H284M116 180H252M264 180H284M116 196H206M220 196H284M116 212H284" stroke-dasharray="17 5 9 5 23 5"/></g>
    ${[78, 322].map(x => `<g><rect x="${x - 6}" y="30" width="12" height="240" rx="5" fill="url(#${u}w)"/><rect x="${x - 19}" y="62" width="38" height="176" rx="17" fill="#ecd3a0"/><rect x="${x - 19}" y="62" width="38" height="176" rx="17" fill="url(#${u}w)" opacity=".22"/><rect x="${x - 25}" y="52" width="50" height="13" rx="6" fill="#d9a441"/><rect x="${x - 25}" y="235" width="50" height="13" rx="6" fill="#d9a441"/><circle cx="${x}" cy="28" r="10" fill="#eec36b"/><circle cx="${x}" cy="273" r="9" fill="#c08a30"/></g>`).join('')}
    <g transform="translate(250 176) rotate(38)"><path d="M0 0H8L10-3H112L118 4 112 11H10L8 8H0L-14 6V2Z" fill="#dfe5ee"/><path d="M10 4H112L118 4 112 11H10L8 8H0L-14 6V4Z" fill="#9fabbd"/><circle cx="122" cy="4" r="8" fill="#eef2f7"/></g>`,

  /* Deux bougies, la nuit derrière la fenêtre */
  temps: u => `<defs>${grad(u + 'a', [[0, '#3a2350'], [1, '#7a4468']])}${grad(u + 'n', [[0, '#141a44'], [1, '#4b4a8c']])}${glow(u + 'g', '#ffc463', .75)}${grad(u + 'o', [[0, '#8f6220'], [.45, '#f3cf82'], [1, '#9a6a24']], 'x1="0" y1="0" x2="1" y2="0"')}</defs>
    <rect width="400" height="300" fill="url(#${u}a)"/>
    <path d="M226 210V96C226 52 258 28 292 28 326 28 358 52 358 96V210Z" fill="#c9966b"/><path d="M236 204V98C236 60 262 40 292 40 322 40 348 60 348 98V204Z" fill="url(#${u}n)"/>
    <g transform="translate(236 40)">${stars(22, 110, 130, 31)}</g><path d="M322 82A20 20 0 1 1 304 58 16 16 0 0 0 322 82Z" fill="#fdeec2"/><path d="M292 40V204M236 128H348" stroke="#c9966b" stroke-width="5"/>
    <path d="M0 226H400V300H0Z" fill="#fbf3e2"/><path d="M0 226H400V236H0Z" fill="#e6d3b4"/><path d="M0 262C40 254 60 272 100 262S160 254 200 262 260 272 300 262 360 254 400 262V300H0Z" fill="#efdfc3"/>
    <circle cx="96" cy="92" r="96" fill="url(#${u}g)"/><circle cx="174" cy="92" r="96" fill="url(#${u}g)"/>
    ${[96, 174].map((x, i) => `<path d="M${x - 30} 244C${x - 30} 232 ${x - 9} 234 ${x - 7} 222L${x - 5} 204C${x - 16} 200 ${x - 16} 190 ${x - 5} 186L${x - 6} 172H${x - 17}V160H${x + 17}V172H${x + 6}L${x + 5} 186C${x + 16} 190 ${x + 16} 200 ${x + 5} 204L${x + 7} 222C${x + 9} 234 ${x + 30} 232 ${x + 30} 244Z" fill="url(#${u}o)"/><rect x="${x - 9}" y="102" width="18" height="60" rx="3" fill="#fffaf0"/><rect x="${x + 2}" y="102" width="7" height="60" rx="3" fill="#ead9bb"/><path d="M${x} 104V97" stroke="#4a3526" stroke-width="2"/>${flame(x, 99, 1.05, i)}`).join('')}
    <path d="M232 250C236 222 268 214 300 214 334 214 364 222 368 250Z" fill="#fffdf7"/><path d="M232 250C236 222 268 214 300 214 268 226 258 236 256 250Z" fill="#e7d6bb"/><path d="M246 240C280 230 322 230 354 240" stroke="#c69a45" stroke-width="3" fill="none"/>`,

  /* Lumière dans une synagogue de pierre */
  priere: u => `<defs>${grad(u + 'a', [[0, '#c98a3f'], [1, '#eebf76']])}${grad(u + 'l', [[0, '#fffbe9'], [1, '#ffe2a1']])}${grad(u + 'r', [[0, '#fff3cf', .75], [1, '#fff3cf', 0]])}</defs>
    <rect width="400" height="300" fill="url(#${u}a)"/>
    <g stroke="#b87732" stroke-width="1.6" opacity=".45">${[44, 88, 132, 176].map((y, k) => `<path d="M0 ${y}H400${Array.from({ length: 6 }, (_, i) => `M${i * 74 + (k % 2 ? 38 : 4)} ${y}V${y - 44}`).join('')}"/>`).join('')}</g>
    ${[[92, 84, 30], [200, 62, 40], [308, 84, 30]].map(([x, y, w]) => `<path d="M${x - w - 9} 196V${y + w}A${w + 9} ${w + 9} 0 0 1 ${x + w + 9} ${y + w}V196Z" fill="#8f5524"/><path d="M${x - w} 190V${y + w}A${w} ${w} 0 0 1 ${x + w} ${y + w}V190Z" fill="url(#${u}l)"/><g stroke="#b5742f" stroke-width="3" fill="none"><path d="M${x} ${y}V190M${x - w} ${y + w + 6}H${x + w}M${x - w} ${y + w + 42}H${x + w}"/><circle cx="${x}" cy="${y + w * .72}" r="${w * .34}"/></g>`).join('')}
    <path d="M160 190 86 300H322L240 190Z" fill="url(#${u}r)"/><path d="M62 190 10 300H132L122 190ZM278 190 268 300H390L338 190Z" fill="url(#${u}r)" opacity=".7"/>
    <path d="M0 262H400V300H0Z" fill="#6e3d1c"/><path d="M0 262H400V270H0Z" fill="#8f5524"/>
    <path d="M150 300 162 232H238L250 300Z" fill="#4e2912"/><path d="M146 236H254L246 222H154Z" fill="#7d4620"/>
    <path d="M200 224C184 208 158 206 142 212V186C160 180 186 184 200 198 214 184 240 180 258 186V212C242 206 216 208 200 224Z" fill="#fffaf0"/><path d="M200 224C214 208 242 206 258 212V186C240 180 214 184 200 198Z" fill="#f0dcb4"/>
    <g stroke="#8a6236" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M152 194C166 191 180 194 190 201M152 201C166 198 180 201 190 208M210 201C220 194 234 191 248 194M210 208C220 201 234 198 248 201"/></g>`,

  /* La table : ‘halla, coupe, grenade */
  vivre: u => `<defs>${grad(u + 'a', [[0, '#7b2439'], [1, '#c4583f']])}${grad(u + 'c', [[0, '#7d879a'], [.4, '#f4f7fb'], [1, '#8b95a8']], 'x1="0" y1="0" x2="1" y2="0"')}${grad(u + 'h', [[0, '#efb35c'], [1, '#a95a22']])}${glow(u + 'g', '#ffd58a', .5)}</defs>
    <rect width="400" height="300" fill="url(#${u}a)"/><circle cx="210" cy="150" r="180" fill="url(#${u}g)"/>
    <path d="M0 206H400V300H0Z" fill="#fbf3e2"/><path d="M0 206H400V216H0Z" fill="#e8d2b0"/><path d="M0 268 40 252 80 268 120 252 160 268 200 252 240 268 280 252 320 268 360 252 400 268V300H0Z" fill="#c4583f" opacity=".22"/>
    <path d="M44 246C44 238 262 238 262 246L252 258H54Z" fill="#8a4c26"/><path d="M44 246C44 240 262 240 262 246Z" fill="#b06a38"/>
    <path d="M56 238C52 196 98 168 154 168 210 168 254 196 250 238 230 248 78 248 56 238Z" fill="#8f4a1c"/>
    ${[[84, 214, -28, 30], [116, 196, -28, 34], [152, 190, -28, 36], [190, 197, -28, 34], [222, 216, -28, 29]].map(([x, y, r, w]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="${w}" ry="17" fill="url(#${u}h)"/><path d="M${-w * .72}-7Q0-19 ${w * .72}-7" stroke="#ffdc96" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/></g>`).join('')}
    ${[[100, 226, 24, 28], [136, 220, 24, 32], [174, 220, 24, 32], [210, 228, 24, 26]].map(([x, y, r, w]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="${w}" ry="15" fill="url(#${u}h)"/><path d="M${-w * .7}-6Q0-16 ${w * .7}-6" stroke="#ffdc96" stroke-width="4" stroke-linecap="round" fill="none" opacity=".6"/></g>`).join('')}
    <g fill="#fff3d6">${[[96, 206], [118, 190], [128, 196], [150, 182], [162, 188], [186, 190], [200, 196], [222, 208], [140, 214], [178, 214]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.8" transform="rotate(-25 ${x} ${y})"/>`).join('')}</g>
    <path d="M278 122H346C346 168 334 184 318 190V222C330 226 340 230 342 240H282C284 230 294 226 306 222V190C290 184 278 168 278 122Z" fill="url(#${u}c)"/><ellipse cx="312" cy="122" rx="34" ry="8" fill="#5b1426"/><ellipse cx="312" cy="122" rx="34" ry="8" fill="none" stroke="#eef2f7" stroke-width="3"/><path d="M284 150H340" stroke="#d9a441" stroke-width="4"/>
    <circle cx="366" cy="240" r="23" fill="#b3223a"/><path d="M366 217A23 23 0 0 1 366 263 34 34 0 0 0 366 217Z" fill="#7d1329"/><path d="M357 220 354 207 362 212 366 204 370 212 378 207 375 220Z" fill="#d4503f"/>`,

  /* Un olivier, ses racines visibles */
  histoire: u => `<defs>${grad(u + 'a', [[0, '#a9cbb2'], [1, '#fbedc4']])}${glow(u + 'g', '#fff6d6', .9)}${grad(u + 't', [[0, '#a27a50'], [1, '#5e4029']], 'x1="0" y1="0" x2="1" y2="0"')}</defs>
    <rect width="400" height="300" fill="url(#${u}a)"/><circle cx="312" cy="70" r="80" fill="url(#${u}g)"/>
    <path d="M0 176C60 146 110 160 160 150 230 136 300 160 400 138V300H0Z" fill="#b6bd77"/><path d="M0 196C90 176 160 190 230 184 300 178 350 186 400 176V300H0Z" fill="#8c9a4c"/>
    <path d="M0 220C80 206 150 214 200 212 270 210 340 216 400 206V300H0Z" fill="#7b4f31"/><path d="M0 220C80 206 150 214 200 212 270 210 340 216 400 206V216C340 226 270 220 200 222 150 224 80 216 0 230Z" fill="#5f6f2d"/>
    <g fill="none" stroke="#d9b07a" stroke-linecap="round"><path d="M190 218C176 244 140 246 96 268M196 220C192 250 176 264 164 294M206 220C212 248 230 262 238 296M212 218C230 240 268 244 318 262" stroke-width="8"/><path d="M140 250C122 250 104 246 78 250M176 262C160 268 140 272 126 290M232 266C250 270 262 278 276 292M262 246C286 242 310 240 344 242" stroke-width="4"/></g>
    <path d="M166 222C182 200 172 178 164 158 158 142 150 130 140 122L152 118C164 126 172 134 180 146 184 130 184 116 180 100L194 98C198 114 198 128 200 140 208 126 220 116 236 110L244 120C228 130 218 144 216 162 214 184 224 206 238 222Z" fill="url(#${u}t)"/><path d="M188 218C194 196 186 176 184 158M204 218C204 198 204 184 208 168" stroke="#4a3120" stroke-width="3" fill="none" opacity=".55"/>
    ${[[118, 104, 46, 30], [160, 72, 52, 36], [222, 66, 54, 36], [270, 98, 48, 32], [196, 100, 60, 30]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#56672f"/>`).join('')}
    ${[[112, 94, 34, 18], [156, 60, 40, 22], [222, 53, 42, 22], [272, 86, 36, 19], [196, 86, 40, 16]].map(([x, y, a, b]) => `<ellipse cx="${x + 6}" cy="${y}" rx="${a}" ry="${b}" fill="#8ea055"/>`).join('')}
    <g fill="#c3cf8c">${[[104, 88], [130, 92], [150, 54], [176, 58], [212, 46], [240, 52], [266, 82], [290, 86], [190, 82], [214, 84]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="4" transform="rotate(-24 ${x} ${y})"/>`).join('')}</g>
    <g fill="#2f3a1a">${[[122, 116], [146, 88], [178, 92], [208, 104], [238, 86], [262, 110], [286, 104], [168, 108]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="5.4"/>`).join('')}</g>`,

  /* L’échelle de Jacob */
  pensee: u => `<defs>${grad(u + 'a', [[0, '#0c2536'], [.6, '#1d5564'], [1, '#5b9b95']])}${glow(u + 'g', '#ffe9ae', .95)}${grad(u + 'e', [[0, '#fff3c9'], [1, '#d59a3d']])}</defs>
    <rect width="400" height="300" fill="url(#${u}a)"/>${stars(60, 400, 190, 19)}
    <circle cx="258" cy="26" r="130" fill="url(#${u}g)"/>
    <g fill="#eaf3ea" opacity=".9"><ellipse cx="222" cy="46" rx="46" ry="13"/><ellipse cx="292" cy="38" rx="54" ry="15"/><ellipse cx="256" cy="54" rx="44" ry="12"/></g><g fill="#a9cfc6" opacity=".8"><ellipse cx="208" cy="54" rx="34" ry="7"/><ellipse cx="308" cy="49" rx="40" ry="7"/></g>
    <path d="M0 214C70 186 130 214 200 200 280 184 330 208 400 190V300H0Z" fill="#1a4b53"/>
    <g stroke="url(#${u}e)" stroke-linecap="round" fill="none"><path d="M128 262C172 190 218 120 246 34M170 270C206 196 246 124 266 36" stroke-width="7"/>${Array.from({ length: 11 }, (_, i) => { const t = (i + .7) / 11.4, b = (p0, p1, p2, p3) => (1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * p1 + 3 * (1 - t) * t * t * p2 + t ** 3 * p3; return `<path d="M${b(128, 172, 218, 246).toFixed(1)} ${b(262, 190, 120, 34).toFixed(1)}L${b(170, 206, 246, 266).toFixed(1)} ${b(270, 196, 124, 36).toFixed(1)}" stroke-width="${(6 - t * 3.2).toFixed(1)}"/>`; }).join('')}</g>
    <path d="M0 256C60 240 110 262 180 258 260 254 330 266 400 246V300H0Z" fill="#0c2b34"/>
    <path d="M218 262C216 248 230 242 244 244 258 246 264 254 262 264Z" fill="#7fa09b"/><path d="M218 262C216 248 230 242 244 244 234 250 232 256 234 264Z" fill="#4d7472"/>
    <path d="M250 262C262 246 296 244 326 252 340 256 346 262 348 268H250Z" fill="#c4583f"/><path d="M250 262C262 252 296 256 348 268H250Z" fill="#8a3535"/><circle cx="252" cy="248" r="9" fill="#dcae84"/>`,

  /* Tuiles de lettres */
  alphabet: u => `<defs>${grad(u + 'a', [[0, '#e7b04c'], [1, '#f6d58d']])}</defs><rect width="400" height="300" fill="url(#${u}a)"/>
    ${[['ש', 86, 96, -9, '#7b2439'], ['ל', 188, 78, 5, '#1f3f78'], ['ו', 288, 104, -4, '#56672f'], ['ם', 128, 208, 7, '#1d5564'], ['א', 236, 204, -6, '#5a2f5c'], ['ת', 336, 214, 9, '#b1502f']].map(([l, x, y, r, c]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-41" y="-37" width="86" height="86" rx="17" fill="#a86f1c" opacity=".5"/><rect x="-43" y="-43" width="86" height="86" rx="17" fill="#fffaf0"/><text y="24" text-anchor="middle" font-family="Frank Ruhl Libre,serif" font-size="66" font-weight="600" fill="${c}">${l}</text></g>`).join('')}`
};
export function scene(id, cls = '') {
  const u = 'a' + (++uid) + '-';
  return `<svg class="scene ${cls}" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(SCENES[id] || SCENES.fond)(u)}</svg>`;
}

/* ───────── Ciel d’accueil : quatre moments de la journée ───────── */
const CIELS = {
  aube: { sky: [[0, '#f0a886'], [.5, '#f9d3a5'], [1, '#fef1d6']], h: ['#eab694', '#c98a78', '#8d5560', '#5b3346'], sun: [830, 250, '#fffaf0', '#fff1c4'], win: '#ffe5a8' },
  jour: { sky: [[0, '#9fd0d6'], [.6, '#d9ebdd'], [1, '#fdf3d6']], h: ['#c5d2ae', '#a6b57c', '#7d8f4f', '#56682f'], sun: [860, 175, '#fffdf2', '#fff6cf'], win: '#6f7f8f' },
  soir: { sky: [[0, '#4a2f63'], [.45, '#a9536a'], [.8, '#f09a63'], [1, '#fbd08b']], h: ['#c26a67', '#8c4763', '#583052', '#33203c'], sun: [800, 330, '#fff0c9', '#ffd08a'], win: '#ffd77f' },
  nuit: { sky: [[0, '#14122e'], [.6, '#2d2553'], [1, '#5a4377']], h: ['#4a3a69', '#372b56', '#251d40', '#17122b'], moon: 1, win: '#ffcf6b' }
};
export function sky(phase) {
  const c = CIELS[phase], u = 's' + (++uid) + '-', [a, b, d, e] = c.h;
  const house = (x, y, w, h, dome, lit) => `<g><rect x="${x}" y="${y - h}" width="${w}" height="${h + 40}" fill="${d}"/><rect x="${x}" y="${y - h}" width="${w * .34}" height="${h + 40}" fill="${b}" opacity=".55"/>${dome ? `<path d="M${x + w * .12} ${y - h}A${w * .38} ${w * .36} 0 0 1 ${x + w * .88} ${y - h}Z" fill="${d}"/>` : ''}${lit.map(([i, j]) => `<path d="M${x + i} ${y - j}v-7a4 4 0 0 1 8 0v7z" fill="${c.win}"/>`).join('')}</g>`;
  const cyp = (x, y, h) => `<path d="M${x} ${y - h}C${x + h * .16} ${y - h * .6} ${x + h * .15} ${y - h * .15} ${x} ${y}C${x - h * .15} ${y - h * .15} ${x - h * .16} ${y - h * .6} ${x} ${y - h}Z" fill="${e}"/>`;
  return `<svg class="sky" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${grad(u + 'a', c.sky)}${glow(u + 'g', c.moon ? '#c9b8f0' : c.sun[3], c.moon ? .35 : .9)}</defs>
    <rect width="1200" height="600" fill="url(#${u}a)"/>
    ${c.moon ? `<g opacity=".6">${stars(80, 1200, 400, 11)}</g>` + `<circle cx="850" cy="110" r="150" fill="url(#${u}g)"/><path d="M884 132A44 44 0 1 1 846 70 35 35 0 0 0 884 132Z" fill="#fdf0c8"/>` : `${phase === 'soir' ? `<g opacity=".5">${stars(26, 1200, 150, 5)}</g>` : ''}<circle cx="${c.sun[0]}" cy="${c.sun[1]}" r="230" fill="url(#${u}g)"/><circle cx="${c.sun[0]}" cy="${c.sun[1]}" r="44" fill="${c.sun[2]}"/>`}
    <path d="M0 420C120 360 210 392 320 368 450 340 560 390 690 362 820 334 960 384 1200 338V600H0Z" fill="${a}"/>
    <path d="M0 462C140 420 280 448 420 430 580 410 700 446 860 424 1000 404 1100 420 1200 402V600H0Z" fill="${b}"/>
    <g>${house(470, 452, 40, 34, 0, [[8, 14], [24, 22]])}${house(508, 450, 52, 52, 1, [[10, 20], [30, 34]])}${house(560, 452, 36, 28, 0, [[14, 10]])}${house(596, 448, 46, 44, 0, [[8, 26], [28, 14]])}${house(642, 450, 60, 36, 1, [[12, 12], [38, 18]])}${house(702, 448, 34, 50, 0, [[12, 30]])}${house(736, 450, 44, 26, 0, [[8, 8], [26, 10]])}</g>
    <path d="M0 512C160 470 330 486 520 474 720 462 900 490 1200 452V600H0Z" fill="${d}"/>
    ${cyp(96, 496, 92)}${cyp(126, 494, 66)}${cyp(430, 482, 74)}${cyp(1126, 470, 104)}${cyp(1158, 468, 72)}
    <path d="M0 566C220 530 420 552 640 540 860 528 1020 546 1200 524V600H0Z" fill="${e}"/></svg>`;
}
export const cielClair = p => p === 'aube' || p === 'jour';

/* ───────── Ménorah ───────── */
export function menorah(branches, { pick = true } = {}) {
  const u = 'm' + (++uid) + '-', cx = 220, top = 112, step = 52;
  const arc = k => `M${cx - step * k} ${top}A${step * k} ${step * k * .94} 0 0 0 ${cx + step * k} ${top}`;
  const knop = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="10" ry="6.5" fill="url(#${u}o)"/><ellipse cx="-3" cy="-2" rx="4" ry="2" fill="#fff0c0" opacity=".7"/></g>`;
  return `<svg class="menorah" viewBox="0 20 440 356" role="${pick ? 'group' : 'img'}" aria-label="Ménorah : chaque branche s’allume avec un parcours"><defs>${grad(u + 'o', [[0, '#f7dc97'], [.5, '#d9a441'], [1, '#8f621d']])}${glow(u + 'g', '#ffd27a', .85)}</defs>
    ${[3, 2, 1].map(k => `<path d="${arc(k)}" fill="none" stroke="#7d5416" stroke-width="13" stroke-linecap="round"/><path d="${arc(k)}" fill="none" stroke="url(#${u}o)" stroke-width="10" stroke-linecap="round"/><path d="${arc(k)}" fill="none" stroke="#fff0c0" stroke-width="2" transform="translate(0 -2.5)" opacity=".6"/>`).join('')}
    <path d="M${cx} ${top}V318" stroke="#7d5416" stroke-width="15"/><path d="M${cx} ${top}V318" stroke="#d9a441" stroke-width="12"/><path d="M${cx - 2.5} ${top}V318" stroke="#ffeeb8" stroke-width="2.4" opacity=".75"/>
    ${[1, 2, 3].map(k => { const a = step * k, b = a * .94, t = Math.PI / 4; return knop(cx - a * Math.cos(t), top + b * Math.sin(t), 45) + knop(cx + a * Math.cos(t), top + b * Math.sin(t), -45); }).join('')}
    ${[top + 49, top + 98, top + 147, 282].map(y => knop(cx, y)).join('')}
    <path d="M${cx - 22} 310H${cx + 22}L${cx + 34} 328H${cx - 34}Z" fill="url(#${u}o)"/><path d="M${cx - 48} 328H${cx + 48}L${cx + 56} 344H${cx - 56}Z" fill="#c48f34"/><path d="M${cx - 48} 328H${cx + 48}L${cx + 49} 331H${cx - 49}Z" fill="#fbe2a2"/><path d="M${cx - 72} 344H${cx + 72}L${cx + 80} 362H${cx - 80}Z" fill="#a87528"/><path d="M${cx - 72} 344H${cx + 72}L${cx + 73} 347H${cx - 73}Z" fill="#f0c874"/>
    ${branches.map((b, i) => { const x = cx + (i - 3) * step; return `<g class="br"${pick ? ` tabindex="0" role="button" data-a="branche" data-id="${b.id}"` : ''} aria-label="${b.t} : ${Math.round(b.p * 100)} %"><rect x="${x - 26}" y="24" width="52" height="112" fill="transparent"/>${b.p ? `<circle cx="${x}" cy="${top - 36}" r="${26 + 22 * b.p}" fill="url(#${u}g)"/>` : ''}<path class="cup" d="M${x - 15} ${top - 14}H${x + 15}C${x + 14} ${top - 2} ${x + 8} ${top + 4} ${x} ${top + 4}S${x - 14} ${top - 2} ${x - 15} ${top - 14}Z" fill="url(#${u}o)"/><path d="M${x - 15} ${top - 14}H${x + 15}" stroke="#fff0c0" stroke-width="2"/>${b.p ? flame(x, top - 15, .55 + .5 * b.p, i * .4) : `<path d="M${x} ${top - 15}v-7" stroke="#6d4a1c" stroke-width="2.4" stroke-linecap="round"/>`}</g>`; }).join('')}</svg>`;
}
export const flamme = (s = 1) => `<svg viewBox="-16 -50 32 54" class="solo" aria-hidden="true">${flame(0, 0, s)}</svg>`;

/* ───────── Emblèmes des fêtes ───────── */
const E = {
  roch: ['#b1502f', '<path d="M22 84C40 92 66 86 78 66 88 50 86 34 98 22L106 32C100 44 102 62 90 78 74 100 40 104 20 94Z" fill="#f0d4a0"/><path d="M22 84C40 92 66 86 78 66 88 50 86 34 98 22 94 38 98 54 86 70 70 92 42 96 21 90Z" fill="#fff3d8"/><ellipse cx="102" cy="27" rx="4" ry="8" transform="rotate(-38 102 27)" fill="#5a2a14"/><path d="M50 88l4 11M66 78l8 9M80 62l10 5" stroke="#b98a4c" stroke-width="3"/>'],
  kippour: ['#8492a8', '<path d="M34 100V56A26 26 0 0 1 86 56V100Z" fill="#fffdf6"/><path d="M60 30V100" stroke="#c9d1de" stroke-width="3"/><path d="M60 30A26 26 0 0 1 86 56V100H76V60C76 46 70 36 60 30Z" fill="#dfe5ee"/><circle cx="54" cy="70" r="3" fill="#d9a441"/><circle cx="66" cy="70" r="3" fill="#d9a441"/><path d="M60 8v10M36 16l5 9M84 16l-5 9" stroke="#fff3c9" stroke-width="4" stroke-linecap="round"/>'],
  souccot: ['#56672f', '<path d="M26 50H94V100H26Z" fill="#f6dfb0"/><path d="M26 50H94V60H26Z" fill="#cfa766"/><path d="M50 100V72H70V100Z" fill="#7b4f31"/><path d="M14 50C30 34 44 44 60 32 76 44 90 34 106 50Z" fill="#8ea055"/><path d="M20 48l-6-14M38 42l-4-16M60 36V16M82 42l4-16M100 48l6-14" stroke="#c3cf8c" stroke-width="5" stroke-linecap="round"/><circle cx="36" cy="68" r="5" fill="#c4583f"/><circle cx="84" cy="68" r="5" fill="#e7b04c"/>'],
  simhat: ['#1f3f78', '<rect x="38" y="30" width="44" height="64" rx="12" fill="#c4583f"/><path d="M38 44H82M38 80H82" stroke="#f0c874" stroke-width="4"/><path d="M50 14v18M70 14v18M50 92v14M70 92v14" stroke="#b8763c" stroke-width="6" stroke-linecap="round"/><path d="M46 14h8M66 14h8" stroke="#f0c874" stroke-width="7" stroke-linecap="round"/><path d="M60 52l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#f7dc97"/><path d="M16 40l8 4M12 62h10M104 40l-8 4M108 62H98" stroke="#ffe28a" stroke-width="4" stroke-linecap="round"/>'],
  hanouka: ['#2d2553', `<path d="M16 50v10a44 34 0 0 0 88 0V50M28 50v8a32 25 0 0 0 64 0v-8M40 50v6a20 17 0 0 0 40 0v-6M50 50v5a10 10 0 0 0 20 0v-5M60 40v60M42 104h36" stroke="#e7b04c" stroke-width="5" fill="none" stroke-linecap="round"/>${[16, 28, 40, 50, 60, 70, 80, 92, 104].map((x, i) => `<path d="M${x} ${i === 4 ? 36 : 47}c-4-3-4-9 0-15 4 6 4 12 0 15z" fill="#ffd27a"/>`).join('')}`],
  tevet: ['#5f5a62', '<path d="M12 100V54h12v-8h10v8h12v-8h10v8h10v-8h10v8h12v-8h10v8h10v46z" fill="#d8c9ae"/><path d="M12 72H108M12 86H108M32 54v18M60 54v18M88 54v18M46 72v14M74 72v14" stroke="#a5957a" stroke-width="3"/><path d="M60 40c-6-5-6-14 0-24 6 10 6 19 0 24z" fill="#ffd27a"/>'],
  chevat: ['#7a8f45', '<path d="M56 104C60 84 58 70 50 56M60 80C68 72 74 66 78 54" stroke="#6b4629" stroke-width="7" stroke-linecap="round" fill="none"/>' + [[44, 46], [30, 60], [60, 34], [78, 46], [92, 60], [48, 66], [74, 68]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(r => `<ellipse cy="-7" rx="5" ry="7" transform="rotate(${r})" fill="#fdebee"/>`).join('')}<circle r="3.4" fill="#d9577a"/></g>`).join('')],
  pourim: ['#8a2f6d', '<path d="M18 40C40 30 50 44 60 44S80 30 102 40C106 70 88 84 74 80 66 78 64 68 60 68S54 78 46 80C32 84 14 70 18 40Z" fill="#f0c04e"/><path d="M60 44C70 44 80 30 102 40 106 70 88 84 74 80 66 78 64 68 60 68Z" fill="#d8953a"/><path d="M30 56c6-8 16-7 20 1-6 6-15 6-20-1zM70 57c4-8 14-9 20-1-5 7-14 7-20 1z" fill="#3b1430"/><path d="M60 40C54 24 62 14 74 10 74 24 70 34 60 40Z" fill="#6ec1b0"/><path d="M58 40C48 30 46 18 50 10 60 18 62 30 58 40Z" fill="#e4617c"/>'],
  pessah: ['#c08a30', '<circle cx="60" cy="60" r="42" fill="#f7e3b5"/><circle cx="60" cy="60" r="42" fill="none" stroke="#dcb06a" stroke-width="4"/><g fill="#a86c2c">' + Array.from({ length: 37 }, (_, i) => { const r = i < 1 ? 0 : i < 7 ? 12 : i < 19 ? 23 : 33, n = i < 1 ? 1 : i < 7 ? 6 : i < 19 ? 12 : 18, k = i < 1 ? 0 : i < 7 ? i - 1 : i < 19 ? i - 7 : i - 19, a = k / n * 6.283; return `<ellipse cx="${(60 + r * Math.cos(a)).toFixed(1)}" cy="${(60 + r * Math.sin(a)).toFixed(1)}" rx="2.6" ry="1.8"/>`; }).join('') + '</g><path d="M34 40c8-6 14-2 18 4M78 80c6 2 10-2 12-8" stroke="#c98d45" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>'],
  omer: ['#3a2a52', '<path d="M60 92C34 88 30 62 44 46 46 56 52 58 54 52 58 40 54 28 64 14 66 32 84 40 86 62 88 82 76 92 60 92Z" fill="#f0803c"/><path d="M60 92C44 90 44 72 52 62 56 70 60 66 62 54 72 64 76 72 74 80 72 88 68 92 60 92Z" fill="#ffd468"/><path d="M28 104 92 88M28 88 92 104" stroke="#8a5630" stroke-width="9" stroke-linecap="round"/>'],
  chavouot: ['#4f7a4c', '<path d="M22 98V44A18 18 0 0 1 58 44V98ZM62 98V44A18 18 0 0 1 98 44V98Z" fill="#f3e6c8"/><path d="M48 98V44A18 18 0 0 0 40 26 18 18 0 0 1 58 44V98ZM88 98V44A18 18 0 0 0 80 26 18 18 0 0 1 98 44V98Z" fill="#cfb98c"/><path d="M30 50h14M30 61h14M30 72h14M30 83h14M70 50h14M70 61h14M70 72h14M70 83h14" stroke="#8a7146" stroke-width="3.4" stroke-linecap="round"/><g fill="#e4617c"><circle cx="18" cy="100" r="7"/><circle cx="60" cy="104" r="7"/><circle cx="102" cy="100" r="7"/></g>'],
  av: ['#3d3a4a', '<g fill="#d9c49c"><path d="M12 100V78h28v22zM42 100V78h34v22zM78 100V78h30v22zM18 76V56h30v20zM50 76V56h26v20zM24 54V38h22v16z"/></g><g fill="#ad966c"><path d="M12 100v-5h28v5zM42 100v-5h34v5zM78 100v-5h30v5zM18 76v-5h30v5zM50 76v-5h26v5z"/></g><path d="M88 74C86 62 94 56 92 46 102 52 104 66 98 76Z" fill="#8ea055"/><circle cx="86" cy="26" r="9" fill="#f3e6c8" opacity=".85"/>']
};
export const emblemeCouleur = id => E[id]?.[0] || '#8a6424';
export const embleme = id => `<svg class="emb" viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" rx="30" fill="${E[id][0]}"/>${E[id][1]}</svg>`;
