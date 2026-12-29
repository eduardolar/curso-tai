// Tema 3: derechos y deberes (arts. 10 a 55)
DIBUJOS(V => ({
  piso: V.teatro('calle', [
    { id: 'casa', o: 'casa', x: 120, z: .95, t: 'Vivienda' }, { id: 'vec', q: 'persona2', x: 300 }, { id: 'juez', q: 'juez', x: 650, t: 'Tribunal' },
    { id: 'caja', e: '📦', x: 385, y: 600, s: 80 }, { id: 'boc', b: '¡Amparo!', x: 300, y: 345 }, { id: 'no', b: 'Así no', x: 650, y: 345 },
    { id: 'a47', r: 'art. 47', x: 210, y: 190 }, { id: 'rector', r: 'Principio rector', x: 560, y: 190, c: 'azul' }, { id: 'ley', r: '📄 Según las leyes', x: 400, y: 100, c: 'verde' },
  ]),
  mapa: V.capas([
    { id: 'm10', n: '10', t: 'Suelto' }, { id: 'm1', n: '11-13', t: 'Cap. I · Extranjeros' }, { id: 'm2', n: '14-38', t: 'Cap. II · Derechos', c: 'verde' },
    { id: 'm3', n: '39-52', t: 'Cap. III · Rectores', c: 'amb' }, { id: 'm4', n: '53-54', t: 'Cap. IV · Garantías' }, { id: 'm5', n: '55', t: 'Cap. V · Suspensión', c: 'ko' },
  ], { titulo: 'Título I' }),
  capdos: V.arbol({ id: 'r', t: 'Capítulo II' }, [
    { id: 'c14', t: 'art. 14', c: 'amb', l: [{ id: 'ig', t: 'Igualdad' }] },
    { id: 's1', t: 'Sección 1.ª', c: 'verde', l: [{ id: 'f15', t: '15 a 29' }, { id: 'fun', t: 'Fundamentales' }] },
    { id: 's2', t: 'Sección 2.ª', l: [{ id: 'f30', t: '30 a 38' }, { id: 'deb', t: 'Y deberes' }] },
  ]),
  frontera: V.teatro('calle', [
    { id: 'esp', q: 'persona', x: 90, t: 'De origen' }, { id: 'pas', e: '🛂', x: 185, y: 500, s: 75 }, { id: 'ext', q: 'persona3', x: 345, t: 'Extranjero' },
    { id: 'urna', o: 'urna', x: 510 }, { id: 'quita', b: '¡Fuera!', x: 90, y: 345 }, { id: 'func', q: 'funcionaria', x: 680 },
    { id: 'no', b: 'No te la quito', x: 660, y: 345 }, { id: 'voto', b: '¿Voto?', x: 345, y: 345 },
    { id: 'muni', r: 'Municipales', x: 470, y: 225, c: 'verde' }, { id: 'rec', r: 'Reciprocidad', x: 470, y: 135 }, { id: 'e18', r: '18 años', x: 140, y: 225, c: 'azul' },
    { id: 'asilo', r: 'Asilo: por ley', x: 160, y: 115, c: 'azul' },
  ]),
  dignidad: V.teatro('campo', [
    { id: 'per', q: 'mayor', x: 400, txt: '10' }, { id: 'a', q: 'persona', x: 190 }, { id: 'b', q: 'persona2', x: 610 },
    { id: 'dig', r: 'Dignidad', x: 400, y: 190 }, { id: 'fund', r: 'Orden y paz', x: 400, y: 290, c: 'verde' },
    { id: 'dudh', e: '🌍', x: 80, y: 420, s: 100 }, { id: 'int', r: 'Declaración Universal', x: 230, y: 90, c: 'azul' }, { id: 'tra', r: 'Tratados', x: 630, y: 90, c: 'azul' },
  ]),
  detencion: V.teatro('oficina', [
    { id: 'pol', q: 'policia', x: 90 }, { id: 'det', q: 'persona', x: 225, t: 'Detenido' }, { id: 'abo', q: 'persona4', x: 395, t: 'Abogado' },
    { id: 'juez', q: 'juez', x: 690, t: 'Juez' },
    { id: 'h72', r: '⏱ 72 horas', x: 180, y: 180 }, { id: 'info', b: 'Tus derechos', x: 135, y: 345 }, { id: 'habeas', r: 'Habeas corpus', x: 540, y: 180, c: 'verde' },
    { id: 'lib', r: 'Libre o al juez', x: 420, y: 95, c: 'azul' },
  ]),
  domicilio: V.teatro('noche', [
    { id: 'casa', o: 'casa', x: 130, z: 1.1, t: 'Domicilio' }, { id: 'due', q: 'persona2', x: 340, t: 'Titular' }, { id: 'pol', q: 'policia', x: 680 },
    { id: 'orden', o: 'papel', x: 600, y: 470, z: .8 }, { id: 'sob', o: 'sobre', x: 480, y: 560, z: .9 },
    { id: 'pasa', b: 'Pase', x: 340, y: 345 }, { id: 'alto', b: '¿Puedo?', x: 680, y: 345 },
    { id: 'v1', r: 'Consiente', x: 140, y: 200, c: 'verde' }, { id: 'v2', r: 'Juez', x: 400, y: 200, c: 'verde' }, { id: 'v3', r: 'Flagrante', x: 650, y: 200, c: 'verde' },
    { id: 'sec', r: 'Cartas: secreto', x: 400, y: 95, c: 'azul' },
  ]),
  kiosco: V.teatro('calle', [
    { id: 'per', q: 'persona3', x: 110, t: 'Periodista' }, { id: 'rev', o: 'papel', x: 240, y: 500 }, { id: 'gob', q: 'presidente', x: 480, t: 'Gobierno' },
    { id: 'juez', q: 'juez', x: 690, t: 'Juez' },
    { id: 'veraz', r: 'Veraz', x: 140, y: 200, c: 'verde' }, { id: 'censura', r: 'Sin censura previa', x: 420, y: 100, c: 'azul' },
    { id: 'quita', b: '¡Retírenla!', x: 480, y: 345 }, { id: 'no', r: '✋ Solo juez', x: 610, y: 200, c: 'ko' },
  ]),
  plaza: V.teatro('calle', [
    { id: 'm1', q: 'persona', x: 80 }, { id: 'm2', q: 'persona2', x: 180 }, { id: 'm3', q: 'persona3', x: 280 }, { id: 'aut', q: 'funcionaria', x: 690, t: 'Autoridad' },
    { id: 'avi', o: 'papel', x: 385, y: 460, z: .8 }, { id: 'aviso', b: 'Avisamos', x: 180, y: 345 }, { id: 'vale', b: 'Recibido', x: 690, y: 345 },
    { id: 'no', r: 'Sin permiso previo', x: 230, y: 180, c: 'verde' }, { id: 'peligro', r: '⚠️ Peligro', x: 620, y: 180, c: 'ko' }, { id: 'a21', r: 'art. 21', x: 400, y: 90 },
  ]),
  club: V.teatro('sala', [
    { id: 'a', q: 'persona', x: 90 }, { id: 'b', q: 'mayor', x: 190 }, { id: 'reg', q: 'funcionario', x: 440, t: 'Registro' }, { id: 'juez', q: 'juez', x: 690, t: 'Juez' },
    { id: 'libro', o: 'papel', x: 315, y: 480, z: .9 }, { id: 'pub', r: 'Solo publicidad', x: 370, y: 190, c: 'azul' }, { id: 'sec', r: '🚫 Secretas', x: 150, y: 90, c: 'ko' },
    { id: 'para', r: '🚫 Paramilitares', x: 500, y: 90, c: 'ko' }, { id: 'dis', b: 'Disuelta', x: 690, y: 345 }, { id: 'fund', r: 'Fundaciones', x: 140, y: 260, c: 'verde' },
  ]),
  desfile: V.teatro('calle', [['23', 'persona', '🗳️'], ['24', 'jueza', '⚖️'], ['25', 'persona4', '🔓'], ['26', 'funcionario', '🚫'], ['27', 'alumno', '📚'], ['28', 'obrera', '✊']].flatMap(([n, q, e], k) => [{ id: 'a' + n, q, txt: n, x: 75 + k * 130 }, { id: 'e' + n, e, x: 75 + k * 130, y: 330, s: 90 }])),
  cuartel: V.teatro('campo', [
    { id: 'c1', q: 'persona', x: 80 }, { id: 'c2', q: 'persona2', x: 180 }, { id: 'mil', q: 'policia', ropa: '#5b6b3a', x: 420, t: 'Militar' },
    { id: 's1', o: 'sobre', x: 270, y: 500, z: .8 }, { id: 's2', o: 'sobre', x: 505, y: 500, z: .8 },
    { id: 'jun', r: 'Juntos o solos', x: 180, y: 200, c: 'verde' }, { id: 'solo', r: 'Solo individual', x: 450, y: 110, c: 'ko' },
    { id: 'si', b: 'Pido...', x: 420, y: 345 }, { id: 'a29', r: 'art. 29', x: 690, y: 200 },
  ]),
  fabrica: V.teatro('calle', [
    { id: 'ed', o: 'edificio', x: 650, z: 1, t: 'Empresa' }, { id: 'o1', q: 'obrera', x: 80 }, { id: 'o2', q: 'persona3', x: 185 }, { id: 'jefe', q: 'presidente', x: 480, t: 'Empresario' },
    { id: 'huelga', b: '¡Huelga!', x: 130, y: 345 }, { id: 'cierre', b: 'Pues cierro', x: 480, y: 345 },
    { id: 'h', r: 'art. 28.2', x: 140, y: 200, c: 'verde' }, { id: 'c', r: 'art. 37.2', x: 450, y: 200 }, { id: 'lo', r: 'Ley orgánica', x: 160, y: 95, c: 'azul' },
  ]),
  secdos: V.tarjetas([
    { id: 'p30', e: '🛡️', t: '30 Defensa' }, { id: 'p31', e: '💶', t: '31 Impuestos' }, { id: 'p32', e: '💍', t: '32 Matrimonio' },
    { id: 'p33', e: '🏠', t: '33 Propiedad' }, { id: 'p34', e: '🎁', t: '34 Fundación' }, { id: 'p35', e: '💼', t: '35 Trabajo' },
    { id: 'p36', e: '🎓', t: '36 Colegios' }, { id: 'p37', e: '🤝', t: '37 Convenios' }, { id: 'p38', e: '🏪', t: '38 Empresa' },
  ], { titulo: 'Sección 2.ª' }),
  rectores: V.tarjetas([
    { id: 'r39', e: '👨‍👩‍👧', t: '39 Familia', c: 'amb' }, { id: 'r40', e: '🧰', t: '40 Empleo', c: 'amb' }, { id: 'r43', e: '🩺', t: '43 Salud', c: 'amb' },
    { id: 'r44', e: '🎭', t: '44 Cultura', c: 'amb' }, { id: 'r45', e: '🌳', t: '45 Ambiente', c: 'amb' }, { id: 'r47', e: '🏠', t: '47 Vivienda', c: 'amb' },
    { id: 'r49', e: '♿', t: '49 Discapacidad', c: 'amb' }, { id: 'r50', e: '👵', t: '50 Mayores', c: 'amb' }, { id: 'r51', e: '🛒', t: '51 Consumo', c: 'amb' },
  ], { titulo: 'Principios rectores' }),
  niveles: V.capas([
    { id: 'n1', n: '🥇', t: '14 · 15-29', s: 'amparo', c: 'verde' }, { id: 'n2', n: '🥈', t: 'Capítulo II', s: 'ley', c: 'azul' }, { id: 'n3', n: '🥉', t: 'Capítulo III', s: 'sus leyes', c: 'amb' },
  ], { titulo: 'art. 53' }),
  vias: V.tabla(['Derecho', 'Amparo', 'L. orgánica'], [
    { id: 'v14', c: ['art. 14', 'Sí', 'No'] }, { id: 'v15', c: ['15 a 29', 'Sí', 'Sí'] }, { id: 'vob', c: ['Objeción', 'Sí', 'No'] },
    { id: 'vres', c: ['Resto 30-38', 'No', 'No'] }, { id: 'vrec', c: ['39 a 52', 'No', 'No'] },
  ]),
  defensor: V.teatro('camara', [
    { id: 'cor', q: 'diputada', x: 100, t: 'Cortes' }, { id: 'def', q: 'mayor', x: 260, t: 'Defensor' }, { id: 'adm', q: 'funcionario', x: 540, t: 'Administración' },
    { id: 'juez', q: 'juez', x: 710, t: 'Juez' }, { id: 'inf', o: 'papel', x: 185, y: 570, z: .7 },
    { id: 'eli', b: 'Te elijo', x: 100, y: 345 }, { id: 'vig', b: 'Te vigilo', x: 300, y: 345 }, { id: 'no', r: '✋ No juzga', x: 620, y: 200, c: 'ko' },
    { id: 'tit', r: 'Todo el Título I', x: 260, y: 130, c: 'verde' },
  ]),
  estados: V.teatro('noche', [
    { id: 'gob', q: 'presidente', x: 130, t: 'Gobierno' }, { id: 'con', o: 'congreso', x: 640, z: .9, t: 'Congreso' }, { id: 'veci', q: 'persona2', x: 370 },
    { id: 'al', r: 'Alarma · 15 días', x: 210, y: 90 }, { id: 'ex', r: 'Excepción · 30+30', x: 560, y: 190, c: 'azul' }, { id: 'si', r: 'Sitio', x: 650, y: 90, c: 'ko' },
    { id: 'pido', b: '¿Me autorizas?', x: 150, y: 345 }, { id: 'ay', b: '¿Y yo qué?', x: 370, y: 345 },
  ]),
  tres: V.tabla(['Estado', 'Declara', 'Suspende'], [
    { id: 'alar', c: ['Alarma', 'Gobierno', 'Nada'] }, { id: 'exc', c: ['Excepción', 'Gobierno', 'Menos 17.3'] }, { id: 'sit', c: ['Sitio', 'Congreso', 'Toda la lista'] },
  ], { titulo: 'art. 116 y 55' }),
  lista: V.tarjetas([
    { id: 'l17', e: '⛓️', t: '17' }, { id: 'l18', e: '🚪', t: '18.2 y 18.3' }, { id: 'l19', e: '🚶', t: '19' },
    { id: 'l20', e: '📰', t: '20.1 a, d · 20.5' }, { id: 'l21', e: '📣', t: '21' }, { id: 'l28', e: '✊', t: '28.2' }, { id: 'l37', e: '⚖️', t: '37.2' },
  ], { titulo: 'art. 55.1' }),
  ddc: V.letras([
    { id: 'd1', g: 'D', t: 'Detención 17.2' }, { id: 'd2', g: 'D', t: 'Domicilio 18.2' }, { id: 'c3', g: 'C', t: 'Cartas 18.3' },
  ], { titulo: 'Suspensión individual' }),
}));
