DIBUJOS(V => ({
  familia: V.teatro('sala', [
    { id: 'mad', q: 'persona2', cp: '#d9a441', ropa: '#2f7fc4', x: 90, t: 'Madre' }, { id: 'hija', q: 'persona2', x: 240, t: 'Hija, 20' },
    { id: 'rey', q: 'rey', x: 440, t: 'El Rey' }, { id: 'hijo', q: 'alumno', x: 660, z: .75, t: 'Hijo, 12' },
    { id: 'cor', e: '👑', x: 550, y: 400, s: 90 }, { id: 'quien', r: '¿Quién hereda?', x: 400, y: 120 },
    { id: 'manda', r: '¿Y quién manda?', x: 400, y: 215, c: 'azul' }, { id: 'reg', r: 'Regencia', x: 120, y: 215, c: 'verde' },
    { id: 'b1', b: '¡Me toca!', x: 240, y: 345 }, { id: 'b2', b: '¿Yo?', x: 660, y: 325 },
  ]),
  trono: V.teatro('sala', [
    { id: 'gob', q: 'presidente', x: 110, t: 'Gobierno' }, { id: 'rey', q: 'rey', x: 400, t: 'Jefe del Estado' }, { id: 'dip', q: 'diputada', x: 690, t: 'Cortes' },
    { id: 'sim', r: 'Símbolo de unidad', x: 400, y: 100, c: 'azul' }, { id: 'arb', r: 'Arbitra y modera', x: 400, y: 190, c: 'verde' },
    { id: 'ext', r: '🌍 Representa', x: 400, y: 280 }, { id: 'pol', r: 'La política', x: 120, y: 280 },
    { id: 'b1', b: '¡Ayúdanos!', x: 690, y: 345 }, { id: 'b2', b: 'No decido yo', x: 400, y: 345 },
  ]),
  invio: V.teatro('sala', [
    { id: 'ju', q: 'juez', x: 110, t: 'Juez' }, { id: 'rey', q: 'rey', x: 400, t: 'El Rey' }, { id: 'min', q: 'funcionaria', x: 690, t: 'Quien refrenda' },
    { id: 'i1', r: 'Inviolable', x: 400, y: 100, c: 'verde' }, { id: 'i2', r: 'Sin responsabilidad', x: 400, y: 190, c: 'verde' },
    { id: 'no', r: '❌ Inmune', x: 120, y: 280, c: 'ko' }, { id: 'ref', r: 'Refrendo', x: 690, y: 245, c: 'azul' },
    { id: 'doc', o: 'papel', x: 520, y: 470, z: .9 }, { id: 'b1', b: '¡A juicio!', x: 115, y: 345 }, { id: 'b2', b: 'Respondo yo', x: 675, y: 345 },
  ]),
  arbol: V.red([
    { id: 'r', x: 400, y: 140, e: '👑', t: 'Rey' }, { id: 'a', x: 140, y: 325, e: '👩', t: 'Ana †', c: 'gris' }, { id: 'b', x: 400, y: 325, e: '👨', t: 'Bruno', c: 'verde' },
    { id: 'c', x: 660, y: 325, e: '👩', t: 'Carla' }, { id: 'l', x: 140, y: 525, e: '👦', t: 'Luis', c: 'amb' }, { id: 'e', x: 400, y: 525, e: '👧', t: 'Elena', c: 'amb' },
  ], [{ id: 'x1', a: 'r', b: 'a' }, { id: 'x2', a: 'r', b: 'b' }, { id: 'x3', a: 'r', b: 'c' }, { id: 'x4', a: 'a', b: 'l' }, { id: 'x5', a: 'b', b: 'e' }], { titulo: 'La familia' }),
  ligrase: V.letras([
    { id: 'li', g: 'LI', t: 'Línea' }, { id: 'gra', g: 'GRA', t: 'Grado' }, { id: 's', g: 'S', t: 'Sexo' }, { id: 'e', g: 'E', t: 'Edad' },
  ], { titulo: 'El orden' }),
  boda: V.teatro('campo', [
    { id: 'inf', q: 'persona2', x: 90, t: 'Infanta' }, { id: 'nov', q: 'persona3', x: 200, t: 'Novio' }, { id: 'ani', e: '💍', x: 145, y: 400, s: 70 },
    { id: 'rey', q: 'rey', x: 390, t: 'Rey' }, { id: 'dip', q: 'diputada', x: 510, t: 'Cortes' }, { id: 'pu', o: 'puerta', x: 750, z: .9 },
    { id: 'n1', b: '¡No!', x: 390, y: 345 }, { id: 'n2', b: '¡No!', x: 510, y: 345 },
    { id: 'los', r: 'Los dos', x: 560, y: 190, c: 'azul' }, { id: 'fu', r: 'Fuera de la sucesión', x: 215, y: 190, c: 'ko' },
  ]),
  abdica: V.teatro('camara', [
    { id: 'jc', q: 'mayor', x: 130, t: 'Juan Carlos I' }, { id: 'fe', q: 'rey', x: 420, t: 'Felipe VI' }, { id: 'dip', q: 'diputada', x: 680, t: 'Cortes' },
    { id: 'cor', e: '👑', x: 130, y: 370, s: 90 }, { id: 'ley', r: 'LO 3/2014', x: 200, y: 110, c: 'azul' },
    { id: 'f1', r: '18 de junio', x: 200, y: 200 }, { id: 'f2', r: '19 de junio', x: 580, y: 200, c: 'verde' },
    { id: 'b1', b: 'Abdico', x: 130, y: 345 }, { id: 'b2', b: '¡Proclamado!', x: 680, y: 345 },
  ]),
  nino: V.teatro('sala', [
    { id: 'mad', q: 'persona2', cp: '#d9a441', ropa: '#2f7fc4', x: 110, t: 'Regente' }, { id: 'rn', q: 'alumno', x: 370, z: .75, t: 'Rey menor' }, { id: 'cor', e: '👑', x: 370, y: 420, s: 70 },
    { id: 'tu', q: 'mayor', x: 560, t: 'Tutor' }, { id: 'dip', q: 'diputada', x: 710, t: 'Cortes' },
    { id: 'reg', r: 'Las funciones', x: 170, y: 190, c: 'verde' }, { id: 'tut', r: 'La persona', x: 590, y: 190, c: 'azul' },
    { id: 'nom', r: 'En su nombre', x: 270, y: 95 }, { id: 'b1', b: 'Firmo por él', x: 130, y: 345 }, { id: 'b2', b: 'Yo te cuido', x: 560, y: 345 },
  ]),
  regtut: V.columnas([
    { id: 'cr', t: 'Regencia', c: 'verde', l: [{ id: 'g1', t: 'Ejerce funciones' }, { id: 'g2', t: 'Padre o madre' }, { id: 'g3', t: 'Pariente próximo' }, { id: 'g4', t: 'Cortes: 1, 3 o 5' }] },
    { id: 'ct', t: 'Tutela', c: 'azul', l: [{ id: 't1', t: 'Cuida al menor' }, { id: 't2', t: 'El del testamento' }, { id: 't3', t: 'Padre o madre viudos' }, { id: 't4', t: 'Cortes' }] },
  ], { titulo: 'No es lo mismo' }),
  jura: V.teatro('camara', [
    { id: 'rey', q: 'rey', x: 160, t: 'Rey' }, { id: 'her', q: 'persona2', x: 400, t: 'Heredera' }, { id: 'reg', q: 'persona4', x: 640, t: 'Regente' },
    { id: 'b1', b: 'Juro', x: 160, y: 345 }, { id: 'b2', b: 'Juro', x: 400, y: 345 }, { id: 'b3', b: 'Juro', x: 640, y: 345 },
    { id: 'cum', r: 'Cumplir la ley', x: 160, y: 130, c: 'azul' }, { id: 'fid', r: '+ Fidelidad al Rey', x: 520, y: 210, c: 'verde' },
    { id: 'ed', r: 'A los 18', x: 500, y: 110 },
  ]),
  firma: V.teatro('oficina', [
    { id: 'dip', q: 'diputada', x: 100, t: 'Cortes' }, { id: 'doc', o: 'papel', x: 220, y: 540, z: 1 }, { id: 'rey', q: 'rey', x: 420, t: 'Rey' },
    { id: 'pre', q: 'presidente', x: 660, t: 'Presidente' },
    { id: 'ley', r: 'Ley aprobada', x: 180, y: 190, c: 'azul' }, { id: 'dias', r: '15 días', x: 420, y: 100 },
    { id: 'veto', r: '❌ Veto', x: 470, y: 190, c: 'ko' }, { id: 'ind', r: '❌ Indulto general', x: 590, y: 270, c: 'ko' },
    { id: 'b1', b: 'No me gusta', x: 420, y: 345 }, { id: 'b2', b: '¿Vienes?', x: 660, y: 345 },
  ]),
  diez: V.tarjetas([
    { id: 'fa', e: '📜', t: 'a Leyes' }, { id: 'fb', e: '🏛️', t: 'b Cortes' }, { id: 'fc', e: '🗳️', t: 'c Referéndum' },
    { id: 'fd', e: '🧑‍💼', t: 'd Presidente', c: 'verde' }, { id: 'fe', e: '👥', t: 'e Ministros', c: 'verde' }, { id: 'ff', e: '🖊️', t: 'f Decretos', c: 'verde' },
    { id: 'fg', e: '🪑', t: 'g Consejo', c: 'amb' }, { id: 'fh', e: '🛡️', t: 'h Ejércitos', c: 'amb' }, { id: 'fi', e: '🕊️', t: 'i Gracia', c: 'amb' },
    { id: 'fj', e: '🎓', t: 'j Academias', c: 'gris' },
  ], { titulo: 'Artículo 62', cols: 4 }),
  fuera: V.teatro('rio', [
    { id: 'pu', o: 'puente', x: 400, w: 330 }, { id: 'rey', q: 'rey', x: 90, t: 'Rey' }, { id: 'emb', q: 'persona3', x: 710, t: 'Embajador' },
    { id: 'dip', q: 'diputada', x: 310, t: 'Cortes' },
    { id: 'm1', r: 'Embajadores', x: 140, y: 100, c: 'azul' }, { id: 'm2', r: 'Tratados', x: 400, y: 190, c: 'azul' },
    { id: 'm3', r: 'Guerra y paz', x: 640, y: 100, c: 'ko' }, { id: 'b1', b: '¡Autorizado!', x: 310, y: 345 }, { id: 'b2', b: 'Me presento', x: 670, y: 345 },
  ]),
  refr: V.teatro('oficina', [
    { id: 'pg', q: 'presidente', x: 100, t: 'Pdte. Gobierno' }, { id: 'rey', q: 'rey', x: 320, t: 'Rey' },
    { id: 'pc', q: 'persona4', x: 530, t: 'Pdte. Congreso' }, { id: 'min', q: 'funcionaria', x: 710, t: 'Ministro' },
    { id: 'doc', o: 'papel', x: 215, y: 480, z: .9 }, { id: 'gen', r: 'Casi todo', x: 110, y: 190, c: 'verde' },
    { id: 'dos', r: 'Presidente y art. 99', x: 530, y: 190, c: 'azul' }, { id: 'val', r: 'Sin firma, no vale', x: 320, y: 95, c: 'ko' },
    { id: 'b1', b: 'Firmo', x: 100, y: 345 }, { id: 'b2', b: 'Firmo yo', x: 530, y: 345 }, { id: 'b3', b: '¡Yo!', x: 710, y: 345 },
  ]),
  casa: V.teatro('sala', [
    { id: 'pre', e: '💰', x: 110, y: 560, s: 120, t: 'Presupuestos' }, { id: 'rey', q: 'rey', x: 310, t: 'Rey' },
    { id: 'm1', q: 'funcionario', x: 540, t: 'Civil' }, { id: 'm2', q: 'policia', x: 690, t: 'Militar' },
    { id: 'glo', r: 'Cantidad global', x: 180, y: 190 }, { id: 'lib', r: 'La reparte libre', x: 310, y: 95, c: 'verde' },
    { id: 'sin', r: '65.2: sin refrendo', x: 590, y: 190, c: 'azul' }, { id: 'b1', b: 'Te nombro', x: 320, y: 345 }, { id: 'b2', b: '¡Gracias!', x: 540, y: 345 },
  ]),
  reforma: V.pasos([
    { id: 'p1', e: '💡', t: 'Iniciativa' }, { id: 'p2', e: '🗳️', t: 'Principio: 2/3 y 2/3' }, { id: 'p3', e: '🔚', t: 'Cortes disueltas' },
    { id: 'p4', e: '🆕', t: 'Nuevas: 2/3 y 2/3' }, { id: 'p5', e: '🙋', t: 'Referéndum obligatorio', c: 'verde' },
  ], { titulo: 'Artículo 168' }),
}));
