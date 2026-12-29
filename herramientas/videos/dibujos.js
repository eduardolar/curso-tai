// Caja de dibujos animados para los vídeos. Lienzo 800 × 640. Cada pieza lleva id: el guion la hace aparecer ([+id]) o la ilumina ([*id]).
// Colores (c): azul (por defecto), 'verde', 'amb', 'gris', 'claro', 'ko'. El texto se ajusta solo a su hueco (nunca baja de 26).
(() => {
const cx = document.createElement('canvas').getContext('2d');
const mide = (s, t, f) => { cx.font = `600 ${t}px ${f || 'Plex'}, sans-serif`; return cx.measureText(s).width; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const col = c => 'pz ' + ({ azul: '' }[c] ?? c ?? '');
const R = (x, y, w, h, c = '', r = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${col(c)}"/>`;
const G = (id, h) => `<g data-id="${id}">${h}</g>`;
// Texto centrado en (x,y) dentro de un hueco w × h; parte en líneas y encoge si hace falta
function T(x, y, s, w = 760, h = 60, o = {}) {
  if (s == null || s === '') return '';
  s = String(s); const min = o.min || 26, f = o.f, pal = s.split(' '); let t = o.s || 34, l = [s];
  for (;; t--) {
    l = []; let a = '';
    for (const p of pal) { const b = a ? a + ' ' + p : p; if (a && mide(b, t, f) > w) { l.push(a); a = p; } else a = b; }
    l.push(a);
    if ((l.length * t * 1.14 <= h && l.every(z => mide(z, t, f) <= w)) || t <= min) break;
  }
  const y0 = y - (l.length - 1) * t * .57 + t * .35, a = o.a || 'middle';
  return l.map((z, i) => `<text x="${x}" y="${(y0 + i * t * 1.14).toFixed(1)}" font-size="${t}" text-anchor="${a}" class="${o.c || ''}${/\p{Extended_Pictographic}/u.test(z) ? ' emo' : ''}"${f ? ` style="font-family:${f}"` : ''}>${esc(z)}</text>`).join('');
}
// Pieza que se puede mover con [>id:x,y]
const GM = (p, h) => `<g data-id="${p.id}" data-x="${p.x}" data-y="${p.y}"${p.b ? ` data-boc="${p.de || ''}"` : ''}>${h}</g>`;
const cab = t => t ? T(400, 34, t, 760, 50, { s: 36, c: 'n' }) : '';
const V = { R, G, T, esc };

// Tarjetas en cuadrícula: { id, e: emoji, g: dato grande, t: texto, s: texto pequeño, c }
V.tarjetas = (l, { cols = l.length > 4 ? 3 : 2, titulo } = {}) => () => {
  const y0 = titulo ? 74 : 12, f = Math.ceil(l.length / cols), w = (772 - (cols - 1) * 16) / cols, h = Math.min(300, (628 - y0 - (f - 1) * 16) / f), y1 = y0 + (628 - y0 - f * h - (f - 1) * 16) / 2;
  return cab(titulo) + l.map((p, i) => { const x = 14 + (i % cols) * (w + 16), y = y1 + Math.floor(i / cols) * (h + 16);
    const q = [p.e && ['e', 1.15], p.g && ['g', 1.25], p.t && ['t', 1], p.s && ['s', .85]].filter(Boolean), tot = q.reduce((a, b) => a + b[1], 0); let yy = y + 10;
    return G(p.id, R(x, y, w, h, p.c) + q.map(([k, pe]) => { const hh = (h - 20) * pe / tot, m = yy + hh / 2; yy += hh;
      return k === 'e' ? T(x + w / 2, m, p.e, w - 20, hh, { s: Math.min(64, hh * .75) }) : k === 'g' ? T(x + w / 2, m, p.g, w - 24, hh, { s: Math.min(58, hh * .85), c: 'gordo', f: 'Lit' }) : k === 't' ? T(x + w / 2, m, p.t, w - 24, hh, { s: 36, c: p.g ? '' : 'n' }) : T(x + w / 2, m, p.s, w - 24, hh, { s: 30, c: 'suave' }); }).join('')); }).join('');
};
// Capas apiladas (OSI, pirámide de normas, plantas): de arriba abajo. { id, n, t, s, c }
V.capas = (l, { titulo, piramide } = {}) => () => {
  const y0 = titulo ? 74 : 12, h = Math.min(110, (628 - y0 - (l.length - 1) * 8) / l.length), y1 = y0 + (628 - y0 - l.length * h - (l.length - 1) * 8) / 2;
  return cab(titulo) + l.map((p, i) => { const w = piramide ? 380 + 380 * (l.length > 1 ? i / (l.length - 1) : 1) : 760, x = 400 - w / 2, y = y1 + i * (h + 8), n = p.n != null ? 92 : 0, sw = p.s ? w * .36 : 0;
    return G(p.id, R(x, y, w, h, p.c, 10) + (n ? T(x + 50, y + h / 2, p.n, 80, h, { s: 38, c: 'gordo', f: 'Lit' }) : '') + T(p.s || n ? x + n + (n ? 4 : 20) : 400, y + h / 2, p.t, w - n - sw - 28, h - 6, { s: 36, c: 'n', a: p.s || n ? 'start' : 'middle' }) + (p.s ? T(x + w - 16, y + h / 2, p.s, sw, h - 6, { s: 29, c: 'suave', a: 'end' }) : '')); }).join('');
};
// Pasos con flechas, de arriba abajo. { id, e, t, s, c }
V.pasos = (l, { titulo } = {}) => () => {
  const y0 = titulo ? 74 : 12, g = 26, h = Math.min(120, (628 - y0 - (l.length - 1) * g) / l.length), y1 = y0 + (628 - y0 - l.length * h - (l.length - 1) * g) / 2;
  return cab(titulo) + l.map((p, i) => { const y = y1 + i * (h + g);
    return G(p.id, (i ? `<path class="hilo" d="M400 ${y - g + 2} v${g - 8} m-9 -8 l9 9 l9 -9"/>` : '') + R(70, y, 660, h, p.c) + T(122, y + h / 2, p.e ?? i + 1, 80, h, { s: Math.min(46, h * .7), c: 'gordo', f: 'Lit' }) + T(178, y + (p.s ? h * .33 : h / 2), p.t, 536, p.s ? h * .52 : h - 6, { s: 38, c: 'n', a: 'start' }) + (p.s ? T(178, y + h * .74, p.s, 536, h * .42, { s: 30, c: 'suave', a: 'start' }) : '')); }).join('');
};
// Escalera que sube: { id, e, g: fecha o dato, t, c }  (3 a 5 peldaños)
V.escalera = (l, { titulo } = {}) => () => { const w = 772 / l.length, d = Math.min(90, 300 / l.length);
  return cab(titulo) + l.map((p, i) => { const y = 400 - i * d, x = 14 + i * w; return G(p.id, R(x, y, w - 8, 626 - y, p.c) + T(x + w / 2 - 4, y + 42, p.e, w, 60, { s: 46 }) + T(x + w / 2 - 4, y + 100, p.g, w - 22, 50, { s: 40, c: 'n' }) + T(x + w / 2 - 4, y + 165, p.t, w - 22, 80, { s: 31 })); }).join(''); };
// Línea del tiempo vertical: { id, f: fecha, t, c }  (hasta 9)
V.linea = (l, { titulo } = {}) => () => { const y0 = titulo ? 74 : 12, p = Math.min(140, (620 - y0) / l.length), h = p - 10;
  return cab(titulo) + `<path class="hilo" d="M44 ${y0} V${y0 + p * l.length - 10}"/>` + l.map((q, i) => { const y = y0 + i * p; return G(q.id, `<circle cx="44" cy="${y + h / 2}" r="13" class="punto"/>` + R(80, y, 706, h, q.c, 10) + T(100, y + h / 2, q.f, 190, h - 6, { s: 38, c: 'gordo', f: 'Lit', a: 'start' }) + T(300, y + h / 2, q.t, 474, h - 4, { s: 34, a: 'start' })); }).join(''); };
// Columnas para comparar: [{ id, t: título, c, l: [{ id, t }] }]  (2 o 3)
V.columnas = (cs, { titulo } = {}) => () => { const y0 = titulo ? 74 : 12, w = (772 - (cs.length - 1) * 16) / cs.length, m = Math.max(...cs.map(c => c.l.length)), h = Math.min(140, (628 - y0 - 88) / m - 10);
  return cab(titulo) + cs.map((c, i) => { const x = 14 + i * (w + 16); return G(c.id, T(x + w / 2, y0 + 38, c.t, w - 10, 76, { s: 50, f: 'Lit', c: 'gordo' })) + c.l.map((p, k) => { const y = y0 + 86 + k * (h + 10); return G(p.id, R(x, y, w, h, p.c || c.c) + T(x + w / 2, y + h / 2, p.t, w - 22, h - 8, { s: 34 })); }).join(''); }).join(''); };
// Barras de proporción: { id, v: 0-1, g: cifra, t, c }  (2 a 4)
V.barras = (l, { titulo } = {}) => () => { const w = 772 / l.length, b = Math.min(230, w - 24); return cab(titulo) + l.map((p, i) => { const x = 14 + i * w + (w - b) / 2; return G(p.id, R(x, 84, b, 430, 'marco') + R(x, 84 + 430 * (1 - p.v), b, 430 * p.v, p.c) + T(x + b / 2, p.v < .2 ? 514 - 430 * p.v - 44 : 514 - 215 * p.v, p.g, b - 14, 70, { s: 52, c: 'gordo', f: 'Lit' }) + T(x + b / 2, 572, p.t, w - 14, 96, { s: 34, c: 'n' })); }).join(''); };
// Uno a tres datos enormes: { id, g, t }
V.grande = (l, { titulo } = {}) => () => { const y0 = titulo ? 74 : 12, h = (628 - y0) / l.length; return cab(titulo) + l.map((p, i) => { const y = y0 + i * h; return G(p.id, T(400, y + h * .4, p.g, 760, h * .6, { s: Math.min(170, h * .56), c: 'gordo', f: 'Lit' }) + T(400, y + h * .82, p.t, 760, h * .3, { s: 40, c: 'n' })); }).join(''); };
// Letras de un truco para recordar: { id, g: letra(s), t: palabra }  (hasta 8)
V.letras = (l, { titulo } = {}) => V.tarjetas(l.map(p => ({ c: 'amb', ...p })), { cols: l.length > 6 ? 4 : l.length > 4 ? 3 : l.length === 4 ? 2 : l.length, titulo });
// Una caja con cosas dentro: V.caja({ id, t }, [tarjetas], { cols })
V.caja = (m, l, { cols = 2 } = {}) => () => { const f = Math.ceil(l.length / cols), w = (716 - (cols - 1) * 16) / cols, h = Math.min(250, (520 - (f - 1) * 16) / f); return G(m.id, R(14, 12, 772, 616, 'marco', 24) + T(400, 52, m.t, 720, 60, { s: 40, c: 'n' })) + l.map((p, i) => { const x = 42 + (i % cols) * (w + 16), y = 92 + Math.floor(i / cols) * (h + 16), dos = p.g || p.e, tres = dos && p.s; return G(p.id, R(x, y, w, h, p.c) + (dos ? T(x + w / 2, y + h * (tres ? .25 : .34), p.g || p.e, w - 20, h * .42, { s: 52, c: 'gordo', f: p.g ? 'Lit' : undefined }) : '') + T(x + w / 2, y + h * (tres ? .57 : dos ? .73 : p.s ? .34 : .5), p.t, w - 20, h * (tres ? .3 : dos || p.s ? .44 : .9), { s: 36, c: 'n' }) + (p.s ? T(x + w / 2, y + h * (tres ? .84 : .74), p.s, w - 20, h * (tres ? .26 : .44), { s: 30, c: 'suave' }) : '')); }).join(''); };
// Árbol de dos o tres niveles: V.arbol({ id, t }, [{ id, t, c, l: [{ id, t }] }])
V.arbol = (r, l) => () => { const w = 772 / l.length, m = Math.max(1, ...l.map(q => (q.l || []).length)), h = Math.min(96, 330 / m - 10); return G(r.id, R(210, 12, 380, 96, r.c) + T(400, 60, r.t, 360, 88, { s: 38, c: 'n' })) + l.map((q, i) => { const x = 14 + i * w, c = x + w / 2 - 4; return G(q.id, `<path class="hilo" d="M400 108 V140 H${c} V168"/>` + R(x, 168, w - 8, 104, q.c) + T(c, 220, q.t, w - 26, 96, { s: 34, c: 'n' })) + (q.l || []).map((z, k) => G(z.id, R(x + 6, 288 + k * (h + 10), w - 20, h, 'claro') + T(c, 288 + k * (h + 10) + h / 2, z.t, w - 34, h - 6, { s: 31 }))).join(''); }).join(''); };
// Tabla con pocas filas: V.tabla(['', 'A', 'B'], [{ id, c: ['Fila', 'sí', 'no'] }])
V.tabla = (ca, fs, { titulo } = {}) => () => { const y0 = titulo ? 74 : 12, w = 772 / ca.length, h = Math.min(110, (628 - y0 - 66) / fs.length); return cab(titulo) + ca.map((t, i) => T(14 + i * w + w / 2, y0 + 30, t, w - 12, 60, { s: 34, c: 'n' })).join('') + fs.map((f, k) => { const y = y0 + 66 + k * h; return G(f.id, R(14, y, 772, h - 8, f.k) + f.c.map((t, i) => T(14 + i * w + w / 2, y + h / 2 - 4, t, w - 16, h - 12, { s: 32, c: i ? '' : 'n' })).join('')); }).join(''); };
// Líneas de código o de consola: { id, x: código, c }  (máximo 42 caracteres por línea)
V.codigo = (l, { titulo } = {}) => () => { const y0 = titulo ? 74 : 12, h = Math.min(76, (620 - y0) / l.length), z = Math.min(34, 744 / (.602 * Math.max(...l.map(p => p.x.length)))), y1 = y0 + (620 - y0 - h * l.length) / 2; return cab(titulo) + R(8, y1 - 6, 784, h * l.length + 12, 'gris') + l.map((p, i) => G(p.id, (p.c ? R(14, y1 + i * h + 3, 772, h - 6, p.c, 6) : '') + `<text x="28" y="${y1 + i * h + h / 2 + z * .35}" font-size="${z.toFixed(1)}" style="font-family:Mono,monospace;white-space:pre">${esc(p.x)}</text>`)).join(''); };
// Red o esquema libre: nodos { id, x, y, e, t, c, w, h } (x,y = centro) y enlaces { id, a, b, t, flecha }
V.red = (ns, es, { titulo } = {}) => () => { const N = Object.fromEntries(ns.map(n => [n.id, { w: 190, h: n.e ? 130 : 84, ...n }])); return cab(titulo) + es.map(e => { const a = N[e.a], b = N[e.b], dx = b.x - a.x, dy = b.y - a.y, corta = (n, s) => { const k = Math.min(n.w / 2 / Math.abs(dx || 1e-6), n.h / 2 / Math.abs(dy || 1e-6)); return [n.x + s * dx * k, n.y + s * dy * k]; }, p = corta(a, 1), q = corta(b, -1), an = Math.atan2(dy, dx), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, z = d => `${q[0] - 18 * Math.cos(an + d)} ${q[1] - 18 * Math.sin(an + d)}`; return G(e.id, `<path class="hilo" d="M${p} L${q}${e.flecha ? ` M${z(.5)} L${q} L${z(-.5)}` : ''}"/>` + (e.t ? T(mx + (Math.abs(dy) > Math.abs(dx) ? 14 : 0), my - (Math.abs(dy) > Math.abs(dx) ? 0 : 20), e.t, 220, 40, { s: 28, c: 'n', a: Math.abs(dy) > Math.abs(dx) ? 'start' : 'middle' }) : '')); }).join('') + Object.values(N).map(n => GM(n, R(n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, n.c) + (n.e ? T(n.x, n.y - n.h * .2, n.e, n.w, 60, { s: 46 }) : '') + T(n.x, n.y + (n.e ? n.h * .27 : 0), n.t, n.w - 14, n.e ? n.h * .44 : n.h - 6, { s: 32, c: 'n' }))).join(''); };

// TEATRO: decorado con personajes y objetos que se mueven. V.teatro('calle', [actores], { titulo })
// Decorados: calle, campo, rio, sala, camara (parlamento), oficina, datos, noche. El suelo está en y = 600.
// Actor: { id, x, y: 600, z: tamaño (1 = 240 de alto), t: cartelito debajo } más UNA de estas:
//   q: 'rey' (muñeco: ver QUIEN en munecos.js; txt: letra o número en el pecho; m: 1 mira al otro lado)   o: 'urna' (objeto: ver OBJ; w: ancho en mesa y puente)
//   l: 'PSOE' (cartelito oscuro suelto, para que quede por delante de una mesa)
//   El bocadillo sigue solo al muñeco que tiene debajo cuando anda; si habla otro, dilo con de: 'id'
//   e: '🎉' (emoji, s: tamaño)   b: '¡Aprobado!' (bocadillo con la punta en x,y; w: ancho)   r: 'art. 14' (rótulo; w, c)
V.teatro = (fondo, l, { titulo } = {}) => () => {
  const M = window.MUNECOS; if (!M.FONDO[fondo]) throw Error('decorado desconocido: ' + fondo);
  return `<g class="fondo"><clipPath id="cf"><rect width="800" height="640" rx="26"/></clipPath><g clip-path="url(#cf)">${M.FONDO[fondo]}</g></g>` + (titulo ? `<rect x="150" y="10" width="500" height="54" rx="27" fill="#fffd"/>` + T(400, 38, titulo, 470, 46, { s: 34, c: 'n' }) : '') + l.map(a => {
    const p = { y: 600, z: 1, ...a }, z = p.z * 1.45; let h = '';
    if (p.q) { if (!M.QUIEN[p.q]) throw Error('muñeco desconocido: ' + p.q); h = M.muneco(p.q, p); } else if (p.o) { if (!M.OBJ[p.o]) throw Error('objeto desconocido: ' + p.o); h = M.OBJ[p.o](p); }
    else if (p.l) return GM(p, eti({ x: p.x, t: p.l }, p.y));
    else if (p.e) return GM(p, T(p.x, p.y - (p.s || 80) / 2, p.e, 400, 400, { s: p.s || 80 }) + (p.t ? eti(p, p.y + 20) : ''));
    else if (p.b) { const w = p.w || Math.min(330, Math.max(110, mide(p.b, 32) + 44)), hh = mide(p.b, 32) > w - 30 ? 96 : 62; return GM(p, `<path d="M${p.x - 14} ${p.y - 24} L${p.x} ${p.y} L${p.x + 14} ${p.y - 24}Z" fill="#fff"/><rect x="${dentro(p.x, w) - w / 2}" y="${p.y - 20 - hh}" width="${w}" height="${hh}" rx="24" fill="#fff"/>` + T(dentro(p.x, w), p.y - 20 - hh / 2, p.b, w - 24, hh - 8, { s: 32, c: 'n' })); }
    else if (p.r) { const w = p.w || Math.min(420, mide(p.r, 40) + 50); return GM(p, R((p.x = dentro(p.x, w)) - w / 2, p.y - 70, w, 70, p.c || 'amb', 18) + T(p.x, p.y - 35, p.r, w - 20, 64, { s: 40, c: 'n' })); }
    else throw Error('actor sin q, o, l, e, b ni r: ' + p.id);
    return GM(p, `<g transform="translate(${p.x},${p.y}) scale(${p.m ? -z : z},${z})">${h}</g>` + (p.t ? eti(p, p.y + 22) : ''));
  }).join('');
};
const dentro = (x, w) => Math.max(12 + w / 2, Math.min(788 - w / 2, x)); // ningún rótulo ni bocadillo se sale del decorado
const eti = (p, y) => { const w = mide(p.t, 27) + 26; return `<rect x="${p.x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="19" fill="#1c2230"/>` + T(p.x, y, p.t, 400, 40, { s: 27, c: 'blanco' }); };

// Uso en escenas.js:  DIBUJOS(V => ({ nombre: V.tarjetas([...]), otro: V.linea([...]) }));
window.DIBUJOS = f => { const E = f(V); for (const k in E) { E[k].todo = [...E[k]().matchAll(/data-id="([^"]+)"/g)].map(m => m[1]); } window.ESCENAS = { ...window.ESCENAS, ...E }; };
})();
