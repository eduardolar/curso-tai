DIBUJOS(V => ({
  mudanza: V.teatro('calle', [
    { id: 'mad', o: 'edificio', x: 110, z: .95, t: 'Madrid' }, { id: 'otra', o: 'casa', x: 690, z: .95, t: '¿Otra ciudad?' },
    { id: 'mu', o: 'muro', x: 495, z: .9 }, { id: 'vec', q: 'persona', x: 260 }, { id: 'caja', e: '📦', x: 325, y: 570, s: 80 },
    { id: 'ley', r: '📄 Nueva ley', x: 400, y: 160 }, { id: 'boc', b: '¿Nos mudamos?', x: 260, y: 345 }, { id: 'art', r: 'art. 5', x: 500, y: 300, c: 'ko' },
  ]),
  puerta: V.teatro('campo', [
    { id: 'pu', o: 'puerta', x: 95, z: .95, t: 'Preámbulo' }, { id: 'c1', q: 'persona', x: 270, txt: '1' }, { id: 'c9', q: 'persona3', x: 390, txt: '9' },
    { id: 'a10', q: 'mayor', x: 650, txt: '10', t: 'Dignidad' }, { id: 'tp', r: 'Título Preliminar', x: 320, y: 220 }, { id: 't1', r: 'Título I', x: 665, y: 220, c: 'azul' },
    { id: 'no', b: '¡Tú no!', x: 390, y: 345 },
  ]),
  manda: V.teatro('calle', [
    { id: 'g1', q: 'persona', x: 70 }, { id: 'g2', q: 'persona2', x: 170 }, { id: 'g3', q: 'mayor', x: 270 }, { id: 'pue', r: 'Pueblo español', x: 170, y: 160, c: 'verde' },
    { id: 'lla', e: '🔑', x: 170, y: 350, s: 100 }, { id: 'cor', q: 'diputada', x: 420, t: 'Cortes' }, { id: 'rey', q: 'rey', x: 570, t: 'Rey' },
    { id: 'gob', q: 'presidente', x: 710, t: 'Gobierno' }, { id: 'doc', o: 'papel', x: 560, y: 320, z: .9 },
  ]),
  tres: V.teatro('campo', [
    { id: 'uni', q: 'persona', x: 160, t: 'Unidad' }, { id: 'aut', q: 'persona2', x: 400, t: 'Autonomía' }, { id: 'sol', q: 'persona3', x: 640, t: 'Solidaridad' },
    { id: 'x1', r: 'Centralismo', x: 400, y: 190, c: 'ko' }, { id: 'x2', r: 'Soberanías', x: 160, y: 190, c: 'ko' }, { id: 'x3', r: 'Se rompe', x: 640, y: 190, c: 'ko' },
    { id: 'i1', r: 'Indisoluble', x: 160, y: 315, c: 'azul' }, { id: 'i2', r: 'Indivisible', x: 640, y: 315, c: 'verde' },
  ]),
  habla: V.teatro('calle', [
    { id: 'yo', q: 'persona', x: 180 }, { id: 'vec', q: 'persona2', x: 600 }, { id: 'lib', e: '📘', x: 300, y: 600, s: 90 },
    { id: 'b1', b: 'Castellano', x: 180, y: 345 }, { id: 'b2', b: 'Otra lengua', x: 600, y: 345 },
    { id: 'of', r: 'Toda España', x: 200, y: 215, c: 'azul' }, { id: 'com', r: 'Su comunidad', x: 600, y: 215, c: 'verde' }, { id: 'mod', r: 'Modalidades', x: 400, y: 110 },
  ]),
  balcon: V.teatro('calle', [
    { id: 'ay', o: 'edificio', x: 400, z: 1.15, t: 'Ayuntamiento' }, { id: 'es', r: 'España', x: 290, y: 200, c: 'ko' }, { id: 'au', r: 'Comunidad', x: 530, y: 200, c: 'verde' },
    { id: 'al', q: 'mayor', x: 130 }, { id: 'pol', q: 'policia', x: 670 }, { id: 'b1', b: '¡Fuera esa!', x: 135, y: 345 }, { id: 'b2', b: '¡Juntas!', x: 665, y: 345 },
  ]),
  gemelos: V.teatro('sala', [
    { id: 'p', q: 'diputada', x: 100, txt: '6', t: 'Partido' }, { id: 'ur', o: 'urna', x: 215, z: .8 }, { id: 's', q: 'obrera', x: 450, txt: '7', t: 'Sindicato' },
    { id: 'em', q: 'persona4', x: 690, t: 'Empresarios' }, { id: 'r1', r: 'Política', x: 160, y: 170, c: 'azul' }, { id: 'r2', r: 'Económico y social', x: 570, y: 170 },
    { id: 'vol', b: 'Voluntad popular', x: 150, y: 345 }, { id: 'solo', b: '¡Soy el único!', x: 150, y: 260 }, { id: 'int', b: 'Nuestros intereses', x: 570, y: 345 },
    { id: 'ley', o: 'papel', x: 320, y: 600, z: 1, t: 'La ley' },
  ]),
  cuartel: V.teatro('campo', [
    { id: 'ti', q: 'persona', x: 80, ropa: '#5f6f3a', t: 'Tierra' }, { id: 'ar', q: 'persona4', x: 200, ropa: '#24477f', t: 'Armada' }, { id: 'ai', q: 'persona3', x: 320, ropa: '#4a90c8', t: 'Aire' },
    { id: 'm1', r: 'Soberanía', x: 200, y: 110, c: 'verde' }, { id: 'm2', r: 'Integridad', x: 200, y: 190, c: 'verde' }, { id: 'm3', r: 'Ordenamiento', x: 200, y: 270, c: 'verde' },
    { id: 'lo', o: 'papel', x: 470, z: 1.2, t: 'Ley orgánica' }, { id: 'ay', r: 'y del Espacio', x: 600, y: 170, c: 'azul' }, { id: 'rd', r: 'Real decreto', x: 600, y: 90 },
    { id: 'pol', q: 'policia', x: 690, t: 'art. 104' }, { id: 'pb', b: '¡Eso es mío!', x: 660, y: 345 }, { id: 'op', r: '❌ Orden público', x: 600, y: 250, c: 'ko' },
  ]),
  muro: V.teatro('calle', [
    { id: 'ci', q: 'persona', x: 90, t: 'Ciudadano' }, { id: 'mu', o: 'muro', x: 370 }, { id: 'pp', q: 'funcionaria', x: 650, t: 'Poderes públicos' },
    { id: 'ur', o: 'urna', x: 745, z: .7 }, { id: 'ce', r: 'Constitución', x: 400, y: 120, c: 'azul' }, { id: 'eq', r: 'Igualdad real', x: 400, y: 215, c: 'verde' },
    { id: 'bo', b: '¡Fuera muro!', x: 610, y: 345 },
  ]),
  multa: V.teatro('calle', [
    { id: 'per', q: 'persona2', x: 100 }, { id: 'car', e: '🚗', x: 275, y: 600, s: 120 }, { id: 'pol', q: 'policia', x: 440 }, { id: 'nor', o: 'papel', x: 535, y: 545, z: .9 },
    { id: 'ju', q: 'juez', x: 690 }, { id: 'an', r: 'Hecho: antes', x: 180, y: 190, c: 'azul' }, { id: 'de', r: 'Norma: después', x: 580, y: 190 },
    { id: 'bm', b: '¡Multa mayor!', x: 440, y: 345 }, { id: 'nv', b: '¡No vale!', x: 690, y: 345 },
  ]),
  capricho: V.teatro('oficina', [
    { id: 'p1', q: 'persona4', x: 120 }, { id: 'p2', q: 'persona4', x: 680 }, { id: 'fu', q: 'funcionario', x: 400, t: 'Administración' },
    { id: 'ig', r: 'Dos iguales', x: 400, y: 120, c: 'azul' }, { id: 'si', r: 'Sí', x: 120, y: 300, w: 120, c: 'verde' }, { id: 'no', r: 'No', x: 680, y: 300, w: 120, c: 'ko' },
    { id: 'bp', b: '¡Porque sí!', x: 400, y: 345 },
  ]),
  nueve: V.tarjetas([
    { id: 'n1', e: '🏛️', t: '1 Estado' }, { id: 'n2', e: '🧩', t: '2 Unidad' }, { id: 'n3', e: '💬', t: '3 Lengua', c: 'verde' },
    { id: 'n4', e: '🚩', t: '4 Bandera', c: 'verde' }, { id: 'n5', e: '📍', t: '5 Madrid', c: 'verde' }, { id: 'n6', e: '🗳️', t: '6 Partidos', c: 'amb' },
    { id: 'n7', e: '🤝', t: '7 Sindicatos', c: 'amb' }, { id: 'n8', e: '🛡️', t: '8 Ejércitos', c: 'amb' }, { id: 'n9', e: '⚖️', t: '9 Legalidad', c: 'gris' },
  ], { titulo: 'La cadena 1-9' }),

  uno: V.arbol({ id: 'est', t: 'Social, democrático, Derecho' }, [
    { id: 'val', t: '4 valores', c: 'verde', l: [{ id: 'v1', t: 'Libertad' }, { id: 'v2', t: 'Justicia' }, { id: 'v3', t: 'Igualdad' }, { id: 'v4', t: 'Pluralismo' }] },
    { id: 'sob', t: 'Soberanía', c: 'amb', l: [{ id: 'pue', t: 'Pueblo español' }] },
    { id: 'mon', t: 'Forma política', l: [{ id: 'par', t: 'Monarquía parlamentaria' }] },
  ]),

  lenguas: V.capas([
    { id: 'cas', n: '3.1', t: 'Castellano', s: 'toda España' },
    { id: 'otr', n: '3.2', t: 'Otras lenguas', s: 'su comunidad', c: 'verde' },
    { id: 'mod', n: '3.3', t: 'Modalidades', s: 'patrimonio', c: 'amb' },
  ], { titulo: 'Tres niveles' }),

  simbolos: () => {
    const banda = (x, y, w, h, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${color};stroke:var(--tinta-suave);stroke-width:2"/>`;
    return V.T(400, 34, 'Bandera y capital', 760, 50) +
      V.G('r1', banda(30, 80, 420, 70, '#c8102e')) + V.G('am', banda(30, 150, 420, 140, '#ffc400')) + V.G('r2', banda(30, 290, 420, 70, '#c8102e')) +
      V.G('anch', V.T(485, 115, '1', 60, 60) + V.T(485, 220, '2', 60, 60) + V.T(485, 325, '1', 60, 60)) +
      V.G('aut', V.R(540, 120, 240, 200, 'verde') + V.T(660, 185, '🏳️', 200, 60) + V.T(660, 265, 'Autonómica, al lado', 210, 80)) +
      V.G('vil', V.R(30, 390, 750, 100) + V.T(405, 440, '📍 Villa de Madrid', 720, 80)) +
      V.G('esc', V.R(30, 510, 365, 118, 'gris') + V.T(212, 548, '🛡️ Escudo', 340, 50) + V.T(212, 596, 'Ley 33/1981', 340, 45)) +
      V.G('him', V.R(415, 510, 365, 118, 'gris') + V.T(597, 548, '🎵 Himno', 340, 50) + V.T(597, 596, 'RD 1560/1997', 340, 45));
  },

  siete: V.linea([
    { id: 'le', f: 'LE', t: 'Legalidad' }, { id: 'je', f: 'JE', t: 'Jerarquía normativa' }, { id: 'pu', f: 'PU', t: 'Publicidad' },
    { id: 'ir', f: 'IR', t: 'Irretroactividad', c: 'amb' }, { id: 'se', f: 'SE', t: 'Seguridad jurídica' }, { id: 're', f: 'RE', t: 'Responsabilidad' }, { id: 'in', f: 'IN', t: 'No a la arbitrariedad' },
  ], { titulo: 'Siete principios' }),

  reforma: V.pasos([
    { id: 'no', e: '❌', t: 'Una ley', c: 'ko' },
    { id: 'd1', e: '🗳️', t: '2/3 de cada Cámara' },
    { id: 'd2', e: '🔚', t: 'Cortes disueltas' },
    { id: 'd3', e: '🆕', t: 'Nuevas Cortes: 2/3' },
    { id: 'd4', e: '🙋', t: 'Referéndum', c: 'verde' },
  ], { titulo: 'Artículo 168' }),
}));
