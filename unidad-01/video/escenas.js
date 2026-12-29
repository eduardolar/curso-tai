// Dibujos del tema 1. Cada pieza lleva data-id; el guion la hace aparecer o la ilumina.
(() => {
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 28}" text-anchor="${o.a || 'middle'}" class="${o.c || ''}">${s}</text>`;
const R = (x, y, w, h, c = '', r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c || 'pz'}"/>`;
const G = (id, h) => `<g data-id="${id}">${h}</g>`;
const PL = [['I', 'Derechos y deberes', '10–55'], ['II', 'Corona', '56–65'], ['III', 'Cortes Generales', '66–96'], ['IV', 'Gobierno', '97–107'], ['V', 'Gobierno y Cortes', '108–116'], ['VI', 'Poder Judicial', '117–127'], ['VII', 'Economía', '128–136'], ['VIII', 'Territorio', '137–158'], ['IX', 'T. Constitucional', '159–165'], ['X', 'Reforma', '166–169']];
const E = {};
E.edificio = () => PL.map(([n, t, a], i) => { const y = 470 - i * 44; return G('t' + (i + 1), R(30, y, 530, 42, 'pz', 4) + T(72, y + 31, n, { s: 27, c: 'n' }) + T(118, y + 31, t, { a: 'start' }) + T(548, y + 31, a, { a: 'end', s: 26, c: 'suave' })); }).join('')
  + G('tp', R(10, 514, 570, 50, 'pz gris', 4) + T(295, 549, 'Título Preliminar · 1–9', { s: 29, c: 'n' }))
  + G('pre', R(195, 566, 200, 64, 'pz puerta', 4) + T(295, 607, 'Preámbulo'))
  + G('at', `<path class="pz gris" d="M60 72 L295 8 L530 72 Z"/>` + T(295, 60, 'Disposiciones', { s: 27 }))
  + G('n169', T(690, 330, '169', { s: 76, c: 'gordo' }) + T(690, 368, 'artículos'))
  + G('d4', T(690, 52, '4 adicionales')) + G('d9', T(690, 92, '9 transitorias')) + G('d1', T(690, 132, '1 derogatoria')) + G('df', T(690, 172, '1 final'))
  + G('lorg', T(690, 250, 'Orgánica', { s: 36, c: 'corg' })) + G('ldog', T(690, 508, 'Dogmática', { s: 36, c: 'cdog' }))
  + G('z1', T(690, 432, 'Sección 1.ª')) + G('z2', T(690, 602, 'o todo entero'));
E.edificio.todo = ['tp', 'pre', 'at', ...PL.map((_, i) => 't' + (i + 1))];
const cajas = (n, y, id) => { const w = (560 - (n - 1) * 12) / n; return ['I', 'II', 'III', 'IV', 'V'].slice(0, n).map((r, i) => { const h = R(200 + i * (w + 12), y + 14, w, 92) + T(200 + i * (w + 12) + w / 2, y + 74, r, { s: 38, c: 'n' }); return id && i === 1 ? G('r2', h) : h; }).join(''); };
E.habitaciones = () => [['f8', 'VIII', 3, 30], ['f3', 'III', 3, 170], ['f1', 'I', 5, 310]].map(([id, n, c, y]) => G(id, R(30, y, 744, 120, 'pz claro') + T(112, y + 76, n, { s: 46, c: 'gordo' }) + cajas(c, y, id === 'f1'))).join('')
  + G('regla', T(400, 530, '1 · 3 · 8', { s: 84, c: 'gordo' })) + G('once', T(400, 600, '11 capítulos', { s: 40, c: 'n' }));
E.habitaciones.junto = { r2: 'f1' };
E.tabique = () => T(400, 56, 'Título I · Capítulo II', { s: 36, c: 'n' }) + R(20, 84, 760, 530, 'marco')
  + G('a14', R(300, 470, 200, 124, 'pz amb') + T(400, 530, '14', { s: 52, c: 'n' }) + T(400, 574, 'Igualdad'))
  + G('s1', R(44, 110, 340, 330) + T(214, 190, 'Sección 1.ª', { s: 40, c: 'n' }) + T(214, 270, '15 – 29', { s: 54, c: 'gordo' }) + T(214, 340, 'vida, libertad,') + T(214, 380, 'reunión, huelga'))
  + G('s2', R(416, 110, 340, 330) + T(586, 190, 'Sección 2.ª', { s: 40, c: 'n' }) + T(586, 270, '30 – 38', { s: 54, c: 'gordo' }));
const PASOS = [['31 oct', 'Cortes', '🏛️'], ['6 dic', 'Pueblo', '🗳️'], ['27 dic', 'Rey', '👑'], ['29 dic', 'BOE', '📰']];
E.camino = a => a === 'pasos'
  ? T(30, 60, '1978', { a: 'start', s: 54, c: 'gordo' }) + PASOS.map(([f, q, i], k) => { const y = 420 - k * 90, x = 20 + k * 192; return G('e' + (k + 1), R(x, y, 182, 610 - y, 'pz verde') + T(x + 91, y + 64, i, { s: 46 }) + T(x + 91, y + 116, f, { s: 36, c: 'n' }) + T(x + 91, y + 156, q, { s: 32 })); }).join('')
  : [['1975', 'Muere Franco', '⚫'], ['1976', 'Ley para la Reforma Política', '🌉'], ['1977', 'Elecciones', '🗳️']].map(([f, q, i], k) => { const y = 40 + k * 195; return G('h' + (k + 1), R(30, y, 740, 160) + T(130, y + 102, i, { s: 64 }) + T(220, y + 72, f, { a: 'start', s: 50, c: 'gordo' }) + T(220, y + 122, q, { a: 'start', s: 36 })); }).join('');
const per = (id, x, y, t, c, t2) => G(id, `<circle cx="${x}" cy="${y - 34}" r="34" class="pz ${c}"/><path class="pz ${c}" d="M${x - 58} ${y + 74} a58 62 0 0 1 116 0 z"/>` + T(x, y + 114, t, { s: 32, c: 'n' }) + (t2 ? T(x, y + 148, t2, { s: 30 }) : ''));
E.ponencia = () => G('ucd', [180, 400, 620].map((x, i) => per('u' + i, x, 110, 'UCD', 'amb').replace(/data-id="u\d"/, '')).join(''))
  + per('psoe', 110, 350, 'PSOE', '') + per('pce', 303, 350, 'PCE', '') + per('ap', 497, 350, 'AP', '') + per('mc', 690, 350, 'Minoría', '', 'Catalana')
  + G('pnv', T(400, 590, 'PNV: sin ponente', { s: 38, c: 'mal' }));
const bar = (id, x, p, t, i, c) => G(id, R(x, 90, 250, 420, 'marco') + R(x, 90 + 420 * (1 - p), 250, 420 * p, 'pz ' + c) + T(x + 125, 60, i, { s: 44 }) + T(x + 125, 350, t, { s: 52, c: 'gordo' }));
E.votos = () => bar('part', 90, .6711, '67,11 %', '🚶', '') + bar('si', 460, .8787, '87,87 %', '👍', 'verde')
  + G('part', T(215, 566, 'Participación', { s: 36, c: 'n' })) + G('si', T(585, 566, 'Sí', { s: 36, c: 'n' }) + T(585, 606, 'de los votos emitidos'));
const AN = [['1812', 'La Pepa · 384 artículos'], ['1834', 'Carta otorgada'], ['1837', 'Voto según el dinero'], ['1845', 'Voto según el dinero'], ['1856', 'Nonnata'], ['1869', 'Voto de todos los hombres'], ['1876', 'La que más duró'], ['1931', 'República'], ['1978', 'Consenso']];
E.historia = () => `<path class="hilo" d="M60 40 V600"/>` + AN.map(([y, t], i) => { const Y = 14 + i * 69; return G('y' + y, `<circle cx="60" cy="${Y + 30}" r="13" class="punto"/>` + R(96, Y, 510, 58, y === '1978' ? 'pz verde' : 'pz') + T(150, Y + 41, y, { s: 34, c: 'n' }) + T(208, Y + 40, t, { a: 'start' })); }).join('')
  + G('u12', T(700, 54, '1 cámara', { c: 'n', s: 32 })) + G('u31', T(700, 537, '1 cámara', { c: 'n', s: 32 }));
E.notas = () => ['Escrita', 'Extensa', 'Consensuada', 'Rígida', 'Normativa', 'Popular', 'Monárquica', 'Derivada'].map((t, i) => { const x = 20 + (i % 2) * 388, y = 16 + (i >> 1) * 104; return G('n' + (i + 1), R(x, y, 372, 90) + T(x + 48, y + 62, t[0], { s: 50, c: 'gordo' }) + T(x + 96, y + 57, t, { a: 'start', s: 36 })); }).join('')
  + ['Libertad', 'Justicia', 'Igualdad', 'Pluralismo'].map((t, i) => G('v' + (i + 1), R(20 + i * 194, 460, 178, 150, 'pz amb') + T(109 + i * 194, 534, ['LI', 'J', 'I', 'PLU'][i], { s: 50, c: 'n' }) + T(109 + i * 194, 584, t, { s: 30 }))).join('');
E.reformas = () => [['r92', '1992', '13.2', 'Municipales', '🗳️'], ['r11', '2011', '135', 'Estabilidad', '💶'], ['r24', '2024', '49', 'Discapacidad', '♿'], ['r26', '2026', '69.3', 'Ibiza, Formentera', '🏝️']].map(([id, a, n, t, i], k) => { const x = 20 + (k % 2) * 388, y = 16 + (k >> 1) * 250; return G(id, R(x, y, 372, 234) + T(x + 66, y + 74, i, { s: 50 }) + T(x + 230, y + 72, a, { s: 48, c: 'n' }) + T(x + 186, y + 146, 'art. ' + n, { s: 50, c: 'gordo' }) + T(x + 186, y + 202, t, { s: 34 })); }).join('')
  + G('b167', R(20, 528, 760, 90, 'pz verde') + T(400, 588, 'Las 4 por el 167', { s: 42, c: 'n' }));
const pasos = (x, l) => l.map(([id, t, s], i) => G(id, (i ? `<path class="hilo" d="M${x + 184} ${124 + (i - 1) * 100 - 12 + 92} v14"/>` : '') + R(x, 118 + i * 102, 368, 86, s || 'pz') + T(x + 184, 172 + i * 102, t, { s: 31 }))).join('');
E.caminos = () => G('h7', T(204, 78, '167', { s: 72, c: 'cok' })) + G('h8', T(596, 78, '168', { s: 72, c: 'corg' }))
  + pasos(20, [['a1', '3/5 de cada Cámara', 'pz verde'], ['a2', 'Si no: comisión', 'pz verde'], ['a3', 'Si no: 2/3 + may. abs.', 'pz verde'], ['a4', 'Referéndum si se pide', 'pz verde']])
  + pasos(412, [['b1', '2/3 de cada Cámara', 'pz amb'], ['b2', 'Disolución', 'pz amb'], ['b3', 'Elecciones', 'pz amb'], ['b4', '2/3 otra vez', 'pz amb'], ['b5', 'Referéndum siempre', 'pz amb']]);
const hoja = (id, x, n, pie) => G(id, R(x, 130, 320, 340, 'pz claro', 20) + `<path class="cab" d="M${x} 210 v-60 a20 20 0 0 1 20 -20 h280 a20 20 0 0 1 20 20 v60 z"/>` + T(x + 160, 184, 'DIC 1978', { s: 34, c: 'blanco' }) + T(x + 160, 384, n, { s: 150, c: 'gordo' }));
E.calendario = () => hoja('c6', 50, '6') + hoja('c29', 430, '29') + G('c29', T(590, 530, 'En vigor', { s: 38, c: 'n' }))
  + G('duda', T(210, 540, '¿?', { s: 64, c: 'mal' })) + G('voto', T(210, 530, '🗳️ Votó el pueblo', { s: 36, c: 'n' }));
E.calendario.todo = ['c6', 'c29'];
// Una personita sube por el edificio
const ed = E.edificio; E.edificio = Object.assign(a => ed(a) + `<g data-id="yo" data-x="600" data-y="626"><g transform="translate(600,626) scale(.42)">${MUNECOS.muneco('alumno')}</g></g>`, { todo: ed.todo });
for (const k in E) E[k].todo ||= [...E[k]().matchAll(/data-id="([^"]+)"/g)].map(m => m[1]);
window.ESCENAS = E;
DIBUJOS(V => ({
  fiesta: V.teatro('calle', [{ id: 'c6', r: '6 de diciembre', x: 220, y: 150, c: 'ko' }, { id: 'c29', r: '29 de diciembre', x: 590, y: 150, c: 'azul' }, { id: 'g1', q: 'persona', x: 110 }, { id: 'g2', q: 'persona2', x: 220 }, { id: 'g3', q: 'mayor', x: 330 }, { id: 'conf', e: '🎉', x: 220, y: 360, s: 110 }, { id: 'boe', o: 'papel', x: 600, z: 1.5, t: 'BOE' }, { id: 'duda', e: '❓', x: 600, y: 400, s: 120 }]),
  urna: V.teatro('calle', [{ id: 'c6', r: '6 de diciembre', x: 230, y: 150, c: 'verde' }, { id: 'c29', r: '29 de diciembre', x: 600, y: 150, c: 'azul' }, { id: 'g1', q: 'persona', x: 60 }, { id: 'g2', q: 'persona2', x: 160 }, { id: 'g3', q: 'mayor', x: 260 }, { id: 'ur', o: 'urna', x: 500, z: 1.1 }, { id: 'boe', o: 'papel', x: 690, z: 1.5, t: 'BOE' }]),
  censura: V.teatro('camara', [{ id: 'pre', q: 'presidente', x: 590, t: 'Gobierno' }, { id: 'd1', q: 'diputada', x: 90 }, { id: 'd2', q: 'diputado', x: 190 }, { id: 'd3', q: 'persona3', x: 290, t: 'Congreso' }, { id: 'boc', b: '¡Fuera!', x: 190, y: 380 }, { id: 'pl', r: 'Título V', x: 400, y: 190, c: 'verde' }]),
  puente: V.teatro('rio', [{ id: 'dic', q: 'dictador', x: 70, y: 510, z: .8 }, { id: 'de', r: 'Dictadura', x: 130, y: 130, c: 'gris' }, { id: 'dm', r: 'Democracia', x: 650, y: 130, c: 'verde' }, { id: 'pu', o: 'puente', x: 400, y: 520, w: 380 }, { id: 'ley', r: 'Ley para la Reforma Política', x: 400, y: 290, w: 330 }, { id: 'p1', q: 'persona', x: 60, y: 508, z: .72 }, { id: 'p2', q: 'persona2', x: 130, y: 508, z: .72 }, { id: 'p3', q: 'persona4', x: 200, y: 508, z: .72 }, { id: 'ur', o: 'urna', x: 740, y: 508, z: .8 }, { id: 'el', r: '1977', x: 720, y: 390, c: 'ko' }]),
  siete: V.teatro('sala', [...[['u1', 'persona4', 'UCD'], ['u2', 'presidente', 'UCD'], ['u3', 'diputado', 'UCD'], ['psoe', 'mayor', 'PSOE'], ['pce', 'funcionario', 'PCE'], ['ap', 'juez', 'AP', { ropa: '#3a4760', pe: 'corbata' }], ['mc', 'persona', 'Catalana']].map(([id, q, t, m], k) => ({ id, q, x: 85 + k * 105, y: 560, ...m })), { id: 'mesa', o: 'mesa', x: 400, y: 640, w: 520 }, ...['UCD', 'UCD', 'UCD', 'PSOE', 'PCE', 'AP', 'Catalana'].map((l, k) => ({ id: 'l' + (k + 1), l, x: 85 + k * 105, y: 548 })), { id: 'pnv', r: 'PNV: sin ponente', x: 560, y: 180, c: 'ko' }]),
  relevo: V.teatro('calle', [{ id: 'con', o: 'congreso', x: 120, z: .7 }, { id: 'e1', q: 'diputada', x: 110, t: 'Cortes' }, { id: 'e2', q: 'persona3', x: 300, t: 'Pueblo' }, { id: 'e3', q: 'rey', x: 490, t: 'Rey' }, { id: 'e4', o: 'edificio', x: 700, z: .9, t: 'BOE' }, { id: 'f1', r: '31 oct', x: 110, y: 340, c: 'azul' }, { id: 'f2', r: '6 dic', x: 300, y: 340, c: 'azul' }, { id: 'f3', r: '27 dic', x: 490, y: 300, c: 'azul' }, { id: 'f4', r: '29 dic', x: 700, y: 300, c: 'verde' }, { id: 'doc', o: 'papel', x: 170, y: 560, z: .8 }]),
  pendulo: V.teatro('campo', [{ id: 'b1', r: 'Un bando', x: 180, y: 150, c: 'ko' }, { id: 'b2', r: 'El otro', x: 620, y: 150, c: 'azul' }, { id: 'r1', q: 'dictador', x: 160, ropa: '#a8323a' }, { id: 'r2', q: 'presidente', x: 640, ropa: '#2350b8' }, { id: 'doc', o: 'papel', x: 260, y: 600, z: 1.2 }]),
  puerta14: V.teatro('sala', [{ id: 'pu', o: 'puerta', x: 560, z: 1.35, t: 'Sección 1.ª' }, { id: 'a15', q: 'persona2', x: 700, txt: '15' }, { id: 'a14', q: 'persona', x: 150, txt: '14', t: 'Igualdad' }, { id: 'no', b: 'Tú no entras', x: 420, y: 330 }, { id: 'c2', r: 'Capítulo II', x: 400, y: 90, c: 'azul' }]),
  guerra: V.teatro('noche', [{ id: 'g', e: '💥', x: 200, y: 330, s: 130 }, { id: 'al', e: '🚨', x: 600, y: 330, s: 110 }, { id: 'p', q: 'diputada', x: 400 }, { id: 'pa', o: 'papel', x: 500, z: 1 }, { id: 'st', e: '⛔', x: 500, y: 590, s: 100 }, { id: 'n', r: 'art. 169', x: 400, y: 130 }]),
  aprobado: V.teatro('campo', [{ id: 'yo', q: 'alumno', x: 330 }, { id: 'pr', q: 'profesora', x: 480 }, { id: 'c', e: '🎉', x: 170, y: 420, s: 120 }, { id: 'd', e: '📚', x: 640, y: 600, s: 110 }]),
  alarma: V.teatro('noche', [{ id: 'si', e: '🚨', x: 400, y: 330, s: 130 }, { id: 'con', o: 'congreso', x: 610, z: 1 }, { id: 'pre', q: 'presidente', x: 200, t: 'Gobierno' }, { id: 'dip', q: 'diputada', x: 610, t: 'Congreso' }, { id: 'boc', b: '¡Alarma!', x: 200, y: 330 }, { id: 'pl', r: 'Título V', x: 400, y: 150, c: 'verde' }]),
  deuda: V.teatro('oficina', [{ id: 'f', q: 'funcionaria', x: 180, t: 'Hacienda' }, { id: 'm1', e: '💶', x: 410, y: 600, s: 110 }, { id: 'm2', e: '💶', x: 570, y: 600, s: 110 }, { id: 'm3', e: '💶', x: 490, y: 460, s: 110 }, { id: 'pl', r: 'Título VII', x: 250, y: 190, c: 'verde' }, { id: 'ar', r: 'art. 135', x: 570, y: 190 }]),
  votar: V.teatro('calle', [{ id: 'g1', q: 'persona2', x: 60 }, { id: 'g2', q: 'persona3', x: 150 }, { id: 'g3', q: 'mayor', x: 240 }, { id: 'cas', o: 'casa', x: 110, z: .9 }, { id: 'ur', o: 'urna', x: 640, z: 1.1 }, { id: 'pa', r: '67,11 % vota', x: 250, y: 150, c: 'azul' }, { id: 'si', r: '87,87 % sí', x: 610, y: 150, c: 'verde' }]),
  otorgar: V.teatro('sala', [{ id: 'rei', q: 'reina', x: 170, t: 'Corona' }, { id: 'pue', q: 'persona', x: 640, t: 'Pueblo', m: 1 }, { id: 'boc', b: 'Os la doy', x: 190, y: 310 }, { id: 'doc', o: 'papel', x: 290, y: 590, z: 1 }, { id: 'a', r: '1834', x: 520, y: 130 }]),
  unica: V.teatro('calle', [{ id: 'c1', o: 'congreso', x: 200, z: 1.05 }, { id: 'c2', o: 'congreso', x: 600, z: 1.05 }, { id: 'p1', q: 'diputada', x: 200, t: 'Pepa' }, { id: 'p2', q: 'diputado', x: 600, t: 'Repú' }, { id: 'a1', r: '1812', x: 200, y: 230 }, { id: 'a2', r: '1931', x: 600, y: 230 }]),
  veinte: V.teatro('camara', [{ id: 'd1', q: 'diputada', x: 120 }, { id: 'd2', q: 'diputado', x: 230 }, { id: 'd3', q: 'persona3', x: 340 }, { id: 'boc', b: '¡Referéndum!', x: 230, y: 330 }, { id: 'n', r: 'Son 20', x: 230, y: 190, c: 'ko' }, { id: 'f', r: 'Hacen falta 35', x: 590, y: 190, c: 'verde' }, { id: 'no', e: '✋', x: 600, y: 520, s: 140 }]),
  corona: V.teatro('sala', [{ id: 'mu', o: 'muro', x: 560 }, { id: 'rey', q: 'rey', x: 140, t: 'art. 57' }, { id: 'v', r: '168', x: 560, y: 180, c: 'ko' }, { id: 'pr', l: 'Título Preliminar', x: 560, y: 225 }, { id: 'co', l: 'Título II · Corona', x: 560, y: 270 }, { id: 'se', l: 'Sección 1.ª', x: 560, y: 315 }]),
}));
})();
