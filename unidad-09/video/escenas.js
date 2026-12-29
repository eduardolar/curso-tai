DIBUJOS(V => ({
  suegro: V.teatro('sala', [
    { id: 'lola', q: 'funcionaria', x: 150, t: 'Lola' }, { id: 'sue', q: 'mayor', x: 560, t: 'Su suegro' }, { id: 'hos', e: '🏥', x: 710, y: 470, s: 110 },
    { id: 'ing', r: 'Ingresado', x: 580, y: 100, c: 'azul' }, { id: 'd5', r: '5 días', x: 200, y: 190, c: 'verde' },
    { id: 'fal', r: 'Si fallece', x: 580, y: 190, c: 'gris' }, { id: 'd3', r: '3 días', x: 390, y: 275, c: 'ko' },
    { id: 'b1', b: '¿Cuántos días?', x: 190, y: 345 }, { id: 'b2', b: '¿Eh?', x: 150, y: 345 },
  ]),
  derechos: V.teatro('oficina', [
    { id: 'ana', q: 'funcionaria', x: 120, t: 'Ella sola' }, { id: 'g1', q: 'persona', x: 470 }, { id: 'g2', q: 'persona2', x: 580, t: 'En grupo' }, { id: 'g3', q: 'persona4', x: 690 },
    { id: 'u14', r: 'Art. 14', x: 140, y: 110, c: 'azul' }, { id: 'u15', r: 'Art. 15', x: 580, y: 110, c: 'verde' },
    { id: 'for', r: '🎓 Formación', x: 160, y: 215 }, { id: 'hue', r: '✊ Huelga', x: 580, y: 215 },
    { id: 'b1', b: '¡Yo sola!', x: 130, y: 345 }, { id: 'b2', b: '¡Todos!', x: 580, y: 345 },
  ]),
  listas: V.columnas([
    { id: 'k14', t: 'Art. 14: solo', c: 'azul', l: [{ id: 'ina', t: 'Inamovilidad' }, { id: 'aso', t: 'Asociación profesional' }, { id: 'exp', t: 'Libertad de expresión' }, { id: 'des', t: 'Desconexión digital' }] },
    { id: 'k15', t: 'Art. 15: en grupo', c: 'verde', l: [{ id: 'sin', t: 'Libertad sindical' }, { id: 'neg', t: 'Negociación' }, { id: 'hg', t: 'Huelga' }, { id: 'con', t: 'Conflictos colectivos' }, { id: 'reu', t: 'Reunión' }] },
  ], { titulo: 'Dos listas' }),
  reunion: V.teatro('sala', [
    { id: 'e1', q: 'persona2', x: 90 }, { id: 'e2', q: 'persona', x: 200 }, { id: 'e3', q: 'persona3', x: 310 },
    { id: 'jefe', q: 'persona4', x: 680, t: 'Jefe' }, { id: 'rel', e: '🕔', x: 500, y: 430, s: 110 },
    { id: 'p40', r: '40 %', x: 190, y: 100, c: 'verde' }, { id: 'n80', r: '80 de 200', x: 190, y: 200 },
    { id: 'fue', r: 'Fuera de horario', x: 560, y: 200, c: 'azul' },
    { id: 'b1', b: '¡Reunión!', x: 200, y: 345 }, { id: 'b2', b: '¿Ahora?', x: 680, y: 345 },
  ]),
  mesa: V.teatro('sala', [
    { id: 'adm', q: 'presidente', x: 125, t: 'Administración' }, { id: 'tab', o: 'mesa', x: 320, w: 190 },
    { id: 's1', q: 'obrera', x: 500, t: 'Sindicatos' }, { id: 's2', q: 'persona', x: 605 }, { id: 'peq', q: 'persona3', x: 735, t: 'El del 9 %' },
    { id: 'diez', r: '10 % o más', x: 600, y: 110, c: 'verde' }, { id: 'q15', r: 'Máx. 15 por parte', x: 230, y: 110, c: 'azul' },
    { id: 'may', r: 'Mayoría absoluta', x: 400, y: 210 },
    { id: 'b1', b: '¿Y yo?', x: 720, y: 345 }, { id: 'b2', b: 'Negociemos', x: 520, y: 345 },
  ]),
  mesas: V.red([
    { id: 'ga', x: 230, y: 140, e: '🏢', t: 'General de las AAPP', w: 340, c: 'verde' },
    { id: 'gc', x: 230, y: 345, e: '🏛️', t: 'General de cada Administración', w: 420 },
    { id: 'se', x: 230, y: 545, e: '🩺', t: 'Sectorial', w: 260, c: 'amb' },
    { id: 'inc', x: 640, y: 140, e: '💶', t: 'Subida global', w: 250, c: 'verde' },
    { id: 'com', x: 640, y: 345, e: '👥', t: 'Lo común', w: 220 },
    { id: 'res', x: 640, y: 545, e: '🧩', t: 'Lo de su sector', w: 270, c: 'amb' },
  ], [{ id: 'x1', a: 'ga', b: 'inc' }, { id: 'x2', a: 'gc', b: 'com' }, { id: 'x3', a: 'gc', b: 'se', flecha: true }, { id: 'x4', a: 'se', b: 'res' }], { titulo: 'Las Mesas' }),
  pacto: V.teatro('oficina', [
    { id: 'org', q: 'funcionario', x: 90, t: 'Órgano' }, { id: 'sin', q: 'obrera', x: 300, t: 'Sindicato' }, { id: 'gob', q: 'presidente', x: 690, t: 'Gobierno' },
    { id: 'doc', o: 'papel', x: 195, y: 490, z: .9 },
    { id: 'pac', r: 'Pacto', x: 190, y: 100, c: 'verde' }, { id: 'acu', r: 'Acuerdo', x: 590, y: 100, c: 'azul' },
    { id: 'ya', r: 'Se aplica ya', x: 190, y: 200 }, { id: 'apr', r: 'Falta aprobarlo', x: 590, y: 200, c: 'ko' },
    { id: 'b1', b: 'Firmado', x: 100, y: 345 }, { id: 'b2', b: 'Lo apruebo', x: 670, y: 345 },
  ]),
  nomina: V.columnas([
    { id: 'bas', t: 'Básicas', c: 'verde', l: [{ id: 'sue', t: 'Sueldo' }, { id: 'tri', t: 'Trienios' }] },
    { id: 'com', t: 'Complementarias', c: 'azul', l: [{ id: 'ca', t: 'a) Carrera' }, { id: 'cb', t: 'b) El puesto' }, { id: 'cc', t: 'c) Rendimiento' }, { id: 'cd', t: 'd) Fuera de jornada' }] },
  ], { titulo: 'Tu nómina' }),
  trienios: V.teatro('oficina', [
    { id: 'f1', q: 'funcionaria', x: 150, t: 'Técnica' }, { id: 'f2', q: 'persona', x: 500, t: 'Jefe de servicio' }, { id: 'eur', e: '💶', x: 700, y: 430, s: 100 },
    { id: 'an', r: '9 años', x: 320, y: 100, c: 'gris' }, { id: 't1', r: '3 trienios', x: 150, y: 200, c: 'verde' }, { id: 't2', r: '3 trienios', x: 500, y: 200, c: 'verde' },
    { id: 'cp', r: '+ puesto', x: 690, y: 280, c: 'azul' },
    { id: 'b1', b: '¡Yo más!', x: 500, y: 345 }, { id: 'b2', b: 'Igualitos', x: 150, y: 345 },
  ]),
  huelga: V.teatro('calle', [
    { id: 'h1', q: 'funcionaria', x: 110 }, { id: 'h2', q: 'persona', x: 220 }, { id: 'car', l: '¡HUELGA!', x: 165, y: 505 },
    { id: 'hab', q: 'persona4', x: 670, t: 'Nóminas' }, { id: 'nom', o: 'sobre', x: 560, y: 480 },
    { id: 'des', r: 'Se descuenta', x: 560, y: 110, c: 'azul' }, { id: 'nos', r: 'No es sanción', x: 560, y: 205, c: 'verde' },
    { id: 'irs', r: '¿Y si te escapas?', x: 210, y: 110, c: 'gris' }, { id: 'san', r: '+ posible sanción', x: 210, y: 205, c: 'ko' },
    { id: 'b1', b: '¡Me sancionan!', x: 180, y: 345 }, { id: 'b2', b: 'Solo descuento', x: 630, y: 345 },
  ]),
  tele: V.teatro('sala', [
    { id: 'ana', q: 'informatica', x: 140, t: 'En casa' }, { id: 'tab', o: 'mesa', x: 310, w: 190 }, { id: 'pc', e: '💻', x: 310, y: 465, s: 100 },
    { id: 'jefa', q: 'funcionaria', x: 660, t: 'Administración' },
    { id: 'aut', r: 'Autorizado', x: 610, y: 110, c: 'ko' }, { id: 'vol', r: 'Voluntario', x: 190, y: 110, c: 'verde' }, { id: 'rev', r: 'Reversible', x: 400, y: 205, c: 'azul' },
    { id: 'b1', b: 'Hoy desde casa', x: 170, y: 345 }, { id: 'b2', b: 'Autorizado', x: 630, y: 345 },
  ]),
  sueltos: V.tarjetas([
    { id: 'u1', g: '1', t: 'Día por mudanza' }, { id: 'u6', g: '6', t: 'Asuntos particulares', c: 'amb' },
    { id: 'u15', g: '15', t: 'Días por matrimonio', c: 'verde' }, { id: 'u22', g: '22', t: 'Hábiles de vacaciones' },
  ], { titulo: 'Cifras sueltas' }),
  codigo: V.capas([
    { id: 'c54', n: '54', t: 'De conducta', s: 'El gesto', c: 'azul' }, { id: 'c53', n: '53', t: 'Éticos', s: 'El criterio', c: 'verde' }, { id: 'c52', n: '52', t: 'Generales', s: 'Los valores', c: 'amb' },
  ], { titulo: 'Código de Conducta', piramide: true }),
  regalo: V.teatro('oficina', [
    { id: 'ciu', q: 'mayor', x: 90, t: 'Ciudadano' }, { id: 'fun', q: 'funcionario', x: 340, t: 'Funcionario' }, { id: 'ins', o: 'puerta', x: 560, z: .75, t: 'Inspección' }, { id: 'jefa', q: 'funcionaria', x: 700, t: 'Jefa' },
    { id: 'rlj', e: '⌚', x: 220, y: 500, s: 60 },
    { id: 'no', r: '❌ Regalo', x: 190, y: 110, c: 'ko' }, { id: 'ley', r: '¿Ilegal?', x: 620, y: 110, c: 'ko' }, { id: 'avi', r: 'Avisa', x: 480, y: 210, c: 'verde' },
    { id: 'b1', b: 'Para usted', x: 110, y: 345 }, { id: 'b2', b: 'No, gracias', x: 340, y: 345 }, { id: 'b3', b: 'Hazlo ya', x: 690, y: 345 },
  ]),
  nace: V.teatro('sala', [
    { id: 'mad', q: 'persona2', x: 160, t: 'Madre' }, { id: 'beb', e: '👶', x: 340, y: 520, s: 100 }, { id: 'pad', q: 'persona', x: 540, t: 'Padre' }, { id: 'sol', q: 'persona3', x: 700, t: 'Uno solo' },
    { id: 'm20', r: '20 semanas', x: 160, y: 190, c: 'verde' }, { id: 'p20', r: '20 semanas', x: 470, y: 190, c: 'verde' },
    { id: 's34', r: '34 semanas', x: 660, y: 275, c: 'azul' }, { id: 'not', r: '❌ No se ceden', x: 320, y: 95, c: 'ko' },
    { id: 'b1', b: 'Toma las mías', x: 500, y: 345 }, { id: 'b2', b: 'No se puede', x: 170, y: 345 },
  ]),
  semanas: V.barras([
    { id: 'w6', v: .545, g: '6', t: 'Obligatorias', c: 'ko' }, { id: 'w11', v: 1, g: '11', t: 'Hasta 12 meses' }, { id: 'w3', v: .273, g: '3', t: 'Hasta 8 años', c: 'verde' },
  ], { titulo: 'Las 20 semanas' }),
  permisos: V.tabla(['Familiar', 'Enfermo', 'Fallece'], [
    { id: 'q1', c: ['Cónyuge o pareja', '5', '10'] }, { id: 'q2', c: ['1.º de sangre', '5', '10'] },
    { id: 'q3', c: ['1.º por afinidad', '5', '3 o 5'] }, { id: 'q4', c: ['2.º grado', '4', '3 o 5'] },
  ], { titulo: 'Días hábiles' }),
}));
