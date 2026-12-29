DIBUJOS(V => ({
  ley: V.teatro('calle', [
    { id: 'tc', o: 'edificio', x: 650, z: 1.15, t: 'Tribunal Constitucional' }, { id: 'vec', q: 'persona', x: 110, t: 'Tu vecino' },
    { id: 'pap', o: 'papel', x: 205, y: 520, z: .9 }, { id: 'nl', r: 'Ley recién publicada', x: 250, y: 140 },
    { id: 'bo', b: '¡La recurro!', x: 120, y: 345 }, { id: 'por', q: 'funcionario', x: 450 }, { id: 'no', b: '¿Seguro?', x: 450, y: 345 },
  ]),
  proponen: V.teatro('camara', [
    { id: 'con', q: 'diputada', x: 80, t: 'Congreso' }, { id: 'sen', q: 'diputado', x: 225, t: 'Senado' }, { id: 'rey', q: 'rey', x: 400, t: 'Rey' },
    { id: 'gob', q: 'presidente', x: 575, t: 'Gobierno' }, { id: 'cgpj', q: 'jueza', x: 720, t: 'CGPJ' },
    { id: 'n1', r: '4', x: 80, y: 340, w: 90 }, { id: 'n2', r: '4', x: 225, y: 340, w: 90 }, { id: 'n3', r: '2', x: 575, y: 340, w: 90, c: 'verde' }, { id: 'n4', r: '2', x: 720, y: 340, w: 90, c: 'verde' },
    { id: 'tq', r: '3/5 en las Cámaras', x: 200, y: 190, c: 'azul' }, { id: 'do', r: '12 magistrados', x: 400, y: 100 }, { id: 'aut', r: 'Parlamentos autonómicos', x: 560, y: 270, c: 'verde' },
  ]),
  requisitos: V.teatro('oficina', [
    { id: 'mag', q: 'juez', x: 90, t: 'Juez o fiscal' }, { id: 'pro', q: 'mayor', x: 250, t: 'Profesor' }, { id: 'fun', q: 'funcionaria', x: 400, t: 'Funcionaria' },
    { id: 'abo', q: 'persona4', x: 550, t: 'Abogado' }, { id: 'nov', q: 'persona2', x: 710, t: 'Abogada' },
    { id: 'an', r: 'Más de 15 años', x: 300, y: 150, c: 'verde' }, { id: 'doce', b: 'Llevo 12', x: 710, y: 345 }, { id: 'ko', r: 'No llega', x: 690, y: 190, c: 'ko' },
    { id: 'mit', r: '40 % de cada sexo', x: 300, y: 250, c: 'azul' },
  ]),
  tercios: V.linea([
    { id: 't0', f: 'Año 0', t: 'Congreso: 4' }, { id: 't3', f: 'Año 3', t: 'Senado: 4', c: 'verde' }, { id: 't6', f: 'Año 6', t: 'Gobierno 2 + CGPJ 2', c: 'amb' },
    { id: 't9', f: 'Año 9', t: 'Vuelve el Congreso' },
  ], { titulo: 'Nueve años, por tercios' }),
  relevo: V.teatro('sala', [
    { id: 'pu', o: 'puerta', x: 710, z: .95 }, { id: 'vie', q: 'mayor', x: 420, t: 'Saliente' }, { id: 'nue', q: 'persona3', x: 100, t: 'Relevo' },
    { id: 'rep', b: '¡Repito!', x: 420, y: 345 }, { id: 'nr', r: 'No seguidas', x: 420, y: 180, c: 'ko' }, { id: 'ag', r: 'Aún no hay acuerdo', x: 230, y: 100 },
    { id: 'sigo', r: 'Sigue en su silla', x: 620, y: 100, c: 'azul' }, { id: 'res', r: 'Solo lo que quedaba', x: 190, y: 260, c: 'verde' },
  ]),
  empate: V.teatro('sala', [
    { id: 'a', q: 'juez', x: 90, t: '6 a favor' }, { id: 'b', q: 'jueza', x: 710, t: '6 en contra' }, { id: 'me', o: 'mesa', x: 400, w: 260 },
    { id: 'pre', q: 'presidente', x: 400, y: 520, t: 'Presidencia' }, { id: 'emp', r: 'Empate', x: 400, y: 120, c: 'ko' },
    { id: 'vc', b: '¡Decido yo!', x: 400, y: 250 }, { id: 'ple', r: 'Lo elige el Pleno', x: 170, y: 330, c: 'azul' }, { id: 'tres', r: '3 años', x: 650, y: 330 },
  ]),
  salas: V.arbol({ id: 'ple', t: 'Pleno: 12' }, [
    { id: 's1', t: 'Sala Primera: 6', l: [{ id: 'x1', t: 'Sección: 3' }, { id: 'x2', t: 'Sección: 3' }] },
    { id: 's2', t: 'Sala Segunda: 6', c: 'verde', l: [{ id: 'x3', t: 'Sección: 3' }, { id: 'x4', t: 'Sección: 3' }] },
  ]),
  vias: V.columnas([
    { id: 'rec', t: 'Recurso', l: [{ id: 'r1', t: 'Lista cerrada' }, { id: 'r2', t: 'La ley en abstracto' }, { id: 'r3', t: '3 meses' }, { id: 'r4', t: 'No suspende' }] },
    { id: 'cue', t: 'Cuestión', c: 'verde', l: [{ id: 'q1', t: 'Juez o tribunal' }, { id: 'q2', t: 'Dentro de un pleito' }, { id: 'q3', t: 'Antes de la sentencia' }, { id: 'q4', t: 'Para el pleito' }] },
  ]),
  juez: V.teatro('sala', [
    { id: 'p1', q: 'persona', x: 80, t: 'Parte' }, { id: 'ju', q: 'jueza', x: 310, t: 'Jueza' }, { id: 'fi', q: 'funcionario', x: 540, t: 'Fiscal' }, { id: 'p2', q: 'persona2', x: 710, t: 'Parte' },
    { id: 'ley', o: 'papel', x: 205, y: 500, z: .9 }, { id: 'duda', b: '¿Es constitucional?', x: 310, y: 345 }, { id: 'diez', r: '10 días', x: 620, y: 200 },
    { id: 'auto', r: 'Decide por auto', x: 180, y: 120, c: 'azul' }, { id: 'para', r: 'Pleito en pausa', x: 590, y: 120, c: 'ko' },
    { id: 'pide', b: '¡Plantéela!', x: 100, y: 250 }, { id: 'env', o: 'sobre', x: 410, y: 520, z: .9 },
  ]),
  bilateral: V.teatro('oficina', [
    { id: 'gob', q: 'presidente', x: 120, t: 'Gobierno' }, { id: 'ccaa', q: 'funcionaria', x: 690, t: 'Comunidad' }, { id: 'me', o: 'mesa', x: 400, w: 260 },
    { id: 'com', r: 'Comisión Bilateral', x: 400, y: 120, c: 'azul' }, { id: 'neg', b: '¿Negociamos?', x: 160, y: 345 }, { id: 'si', b: 'De acuerdo', x: 640, y: 345 },
    { id: 'av', o: 'sobre', x: 300, y: 450, z: .9, t: 'Aviso al Tribunal' }, { id: 'n9', r: '9 meses', x: 400, y: 230, c: 'verde' },
    { id: 'dip', q: 'diputada', x: 500, y: 600, t: '50 diputados' }, { id: 'n3', r: '3 meses', x: 400, y: 320 },
  ]),
  derechos: V.tarjetas([
    { id: 'd14', e: '⚖️', t: 'Art. 14', s: 'igualdad', c: 'verde' }, { id: 'd15', e: '🗽', t: 'Arts. 15 a 29', s: 'Sección 1.ª', c: 'verde' },
    { id: 'd30', e: '🕊️', t: 'Art. 30.2', s: 'objeción de conciencia', c: 'verde' }, { id: 'd35', e: '💼', t: 'Art. 35', s: 'trabajo: sin amparo', c: 'ko' },
  ], { titulo: '¿Qué tiene amparo?' }),
  amparo: V.teatro('calle', [
    { id: 'dip', q: 'diputada', x: 130, t: 'Cámaras' }, { id: 'pol', q: 'policia', x: 400, t: 'Administración' }, { id: 'ju', q: 'juez', x: 670, t: 'Juez' },
    { id: 'm3', r: '3 meses', x: 130, y: 250 }, { id: 'd20', r: '20 días', x: 400, y: 250, c: 'verde' }, { id: 'd30', r: '30 días', x: 670, y: 250, c: 'azul' },
    { id: 'a42', r: 'art. 42', x: 130, y: 160, c: 'claro' }, { id: 'a43', r: 'art. 43', x: 400, y: 160, c: 'claro' }, { id: 'a44', r: 'art. 44', x: 670, y: 160, c: 'claro' },
    { id: 'no', b: '¡Disuélvanse!', x: 400, y: 345 },
  ]),
  veto: V.teatro('calle', [
    { id: 'gob', q: 'presidente', x: 100, t: 'Gobierno' }, { id: 'dec', o: 'papel', x: 410, y: 540, z: 1.2, t: 'Decreto autonómico' }, { id: 'aut', q: 'funcionaria', x: 690, t: 'Comunidad' },
    { id: 'st', b: '¡Impugnado!', x: 110, y: 345 }, { id: 'sus', r: '⏸️ Suspendido', x: 400, y: 125, c: 'ko' }, { id: 'c5', r: 'Máximo 5 meses', x: 400, y: 235 },
    { id: 'uf', b: '¡Era automático!', x: 650, y: 345 },
  ]),
  mapa: V.tarjetas([
    { id: 'mr', g: 'R', t: 'Recurso' }, { id: 'mi', g: 'I', t: 'Impugnación 161.2' }, { id: 'ma', g: 'A', t: 'Amparo' },
    { id: 'mc', g: 'C', t: 'Cuestión', c: 'verde' }, { id: 'mf', g: 'C', t: 'Conflictos', c: 'verde' }, { id: 'mt', g: 'T', t: 'Tratados', c: 'amb' },
  ], { titulo: 'La regla RIA-CCA-T' }),
  tratado: V.teatro('rio', [
    { id: 'pte', o: 'puente', x: 400, y: 600, w: 420 }, { id: 'gob', q: 'presidente', x: 110, t: 'Gobierno' }, { id: 'ext', q: 'persona4', x: 690, t: 'Otro país' },
    { id: 'tr', o: 'sobre', x: 280, y: 460, z: 1.1, t: 'Tratado' }, { id: 'alto', b: '¡Espera!', x: 120, y: 345 },
    { id: 'antes', r: 'Antes de obligarse', x: 400, y: 160, c: 'azul' }, { id: 'vin', r: 'Vinculante', x: 400, y: 260, c: 'verde' }, { id: 'ce', r: 'Reformar la CE', x: 400, y: 100 },
  ]),
  pueblo: V.teatro('campo', [
    { id: 'al', q: 'persona4', x: 100, t: 'Municipio' }, { id: 'vec', q: 'mayor', x: 250, t: 'Otro' }, { id: 'ley', o: 'papel', x: 410, y: 540, z: 1.1, t: 'Ley autonómica' },
    { id: 'tc', o: 'edificio', x: 670, z: 1.05, t: 'Tribunal' }, { id: 'me', b: '¡Me afecta!', x: 110, y: 345 },
    { id: 'unico', r: 'Único destinatario', x: 250, y: 160, c: 'verde' }, { id: 'frac', r: '1/7 y 1/6', x: 560, y: 270 },
  ]),
  sentencia: V.pasos([
    { id: 'p1', e: '📰', t: 'Se publica en el BOE', s: 'con los votos particulares' }, { id: 'p2', e: '📅', t: 'Cosa juzgada', s: 'desde el día siguiente' },
    { id: 'p3', e: '🚫', t: 'No cabe recurso', c: 'ko' }, { id: 'p4', e: '📣', t: 'Frente a todos', s: 'si tumba una ley', c: 'verde' },
  ], { titulo: 'La sentencia' }),
  supremo: V.teatro('sala', [
    { id: 'per', q: 'persona2', x: 100 }, { id: 'ts', q: 'juez', x: 400, t: 'Tribunal Supremo' }, { id: 'tc', q: 'jueza', x: 690, t: 'Constitucional' },
    { id: 'pap', o: 'papel', x: 560, y: 480, z: .9 }, { id: 'recu', b: '¡La recurro!', x: 130, y: 345 }, { id: 'nada', b: 'No puedo', x: 400, y: 345 },
    { id: 'gar', r: 'Garantías: aparte', x: 560, y: 180, c: 'verde' },
  ]),
  auto: V.red([
    { id: 'am', x: 150, y: 190, e: '🙋', t: 'Amparo', w: 230 }, { id: 'sa', x: 640, y: 190, e: '👥', t: 'Sala', w: 230 },
    { id: 'pl', x: 640, y: 500, e: '🏛️', t: 'Pleno', c: 'verde', w: 230 }, { id: 'pz', x: 150, y: 500, e: '⏸️', t: 'Plazo parado', c: 'amb', w: 250 },
  ], [{ id: 'e1', a: 'am', b: 'sa', flecha: 1 }, { id: 'e2', a: 'sa', b: 'pl', t: 'cuestión', flecha: 1 }, { id: 'e3', a: 'sa', b: 'pz' }], { titulo: 'La autocuestión' }),
}));
