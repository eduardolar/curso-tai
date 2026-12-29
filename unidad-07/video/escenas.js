DIBUJOS(V => ({
  multa: V.teatro('calle', [
    { id: 'ana', q: 'persona2', x: 110, t: 'Ana' }, { id: 'pap', o: 'papel', sello: 1, x: 275, y: 490 },
    { id: 'def', q: 'mayor', x: 430, t: 'Defensor' }, { id: 'tc', o: 'congreso', x: 645, z: .8, t: 'Constitucional' },
    { id: 'anula', r: '❌ Anular', x: 190, y: 110, c: 'ko' }, { id: 'ley', r: '¿Y ante el TC?', x: 600, y: 190, c: 'azul' },
    { id: 'b1', b: '¡Anúlela!', x: 120, y: 345 }, { id: 'b2', b: 'No puedo', x: 430, y: 345 },
  ]),
  cortes: V.teatro('camara', [
    { id: 'cor', q: 'diputada', x: 110, t: 'Cortes' }, { id: 'def', q: 'mayor', x: 330, t: 'Defensor' },
    { id: 'gob', q: 'presidente', x: 540, t: 'Gobierno' }, { id: 'ju', q: 'juez', x: 710, t: 'Jueces' },
    { id: 'alto', r: 'Alto comisionado', x: 220, y: 100, c: 'verde' }, { id: 'cuenta', r: 'Da cuenta', x: 220, y: 190, c: 'azul' },
    { id: 'orden', r: 'Sin instrucciones', x: 590, y: 100 }, { id: 'pres', r: '💰 De las Cortes', x: 590, y: 190 },
    { id: 'b1', b: '¡Obedece!', x: 540, y: 345 }, { id: 'b2', b: 'No', x: 330, y: 345 },
  ]),
  supervisa: V.red([
    { id: 'd', x: 400, y: 320, e: '🧑‍⚖️', t: 'Defensor', c: 'verde', w: 210 },
    { id: 'e', x: 150, y: 150, e: '🏢', t: 'Estatal', w: 220 }, { id: 'a', x: 650, y: 150, e: '🗺️', t: 'Autonómica', w: 220 },
    { id: 'l', x: 150, y: 500, e: '🏘️', t: 'Local', w: 220 }, { id: 'm', x: 650, y: 500, e: '🪖', t: 'Militar', w: 220 },
  ], [{ id: 'x1', a: 'd', b: 'e', flecha: 1 }, { id: 'x2', a: 'd', b: 'a', flecha: 1 }, { id: 'x3', a: 'd', b: 'l', flecha: 1 }, { id: 'x4', a: 'd', b: 'm', flecha: 1 }], { titulo: 'A quién vigila' }),
  eleccion: V.pasos([
    { id: 'p1', e: '👥', t: 'Comisión Mixta propone', s: 'mayoría simple' }, { id: 'p2', e: '🏛️', t: 'Congreso vota', s: '3/5 de sus miembros' },
    { id: 'p3', e: '🗺️', t: 'Senado ratifica', s: '3/5' }, { id: 'p4', e: '✍️', t: 'Firman los Presidentes', s: 'de Congreso y Senado · BOE' },
    { id: 'p5', e: '🤝', t: 'Toma posesión', s: 'ante las dos Mesas', c: 'verde' },
  ], { titulo: 'El camino' }),
  voto: V.teatro('camara', [
    { id: 'can', q: 'persona3', x: 100, t: 'Candidata' }, { id: 'u1', o: 'urna', x: 330, t: 'Congreso' }, { id: 'u2', o: 'urna', x: 570, t: 'Senado' },
    { id: 'com', q: 'diputado', x: 725, t: 'Comisión' },
    { id: 'n1', r: '3/5', x: 330, y: 210, c: 'verde' }, { id: 'n2', r: '3/5', x: 570, y: 210, c: 'verde' },
    { id: 'n3', r: 'o absoluta', x: 570, y: 120, c: 'azul' }, { id: 'mes', r: 'Máx. 1 mes', x: 220, y: 120 },
    { id: 'b1', b: '¡Fallo!', de: 'can', x: 450, y: 345 }, { id: 'b2', b: 'Otra propuesta', x: 670, y: 345 },
  ]),
  plazos: V.grande([
    { id: 'd10', g: '10 días', t: 'mínimo antes del Congreso' }, { id: 'd20', g: '20 días', t: 'máximo para el Senado' }, { id: 'm1', g: '1 mes', t: 'máximo para proponer otra vez' },
  ], { titulo: 'Regla 10-20-1' }),
  mandato: V.barras([
    { id: 'leg', v: .444, g: '4', t: 'Legislatura', c: 'gris' }, { id: 'dp', v: .556, g: '5', t: 'Defensor', c: 'verde' }, { id: 'tcm', v: 1, g: '9', t: 'Magistrados del TC', c: 'azul' },
  ], { titulo: 'Años de mandato' }),
  cargo: V.teatro('oficina', [
    { id: 'eva', q: 'persona3', x: 120, t: 'Eva, abogada' }, { id: 'pu', o: 'puerta', x: 340, z: .9 },
    { id: 'def', q: 'mayor', x: 500, t: 'Defensor' }, { id: 'car', e: '🪪', x: 640, y: 480, s: 80, t: 'Carné' },
    { id: 'dias', r: '10 días', x: 140, y: 110 }, { id: 'desde', r: 'Desde el nombramiento', x: 250, y: 205, c: 'azul' },
    { id: 'no', r: '❌ Partido', x: 620, y: 110, c: 'ko' }, { id: 'ren', r: 'Renuncia', x: 640, y: 205, c: 'ko' },
    { id: 'b1', b: 'Cierro el bufete', x: 140, y: 345 }, { id: 'b2', b: '¿Y mi carné?', x: 540, y: 345 },
  ]),
  fuero: V.teatro('calle', [
    { id: 'pol', q: 'policia', x: 100, t: 'Policía' }, { id: 'def', q: 'mayor', x: 380, t: 'Defensor' }, { id: 'ju', q: 'juez', x: 680, t: 'Sala Penal' },
    { id: 'inv', r: '🛡️ Inviolable', x: 380, y: 100, c: 'verde' }, { id: 'fla', r: 'Flagrante delito', x: 175, y: 205 },
    { id: 'ts', r: 'Tribunal Supremo', x: 620, y: 205, c: 'azul' },
    { id: 'b1', b: '¡Queda detenido!', x: 140, y: 345 }, { id: 'b2', b: 'Lo juzgo yo', x: 660, y: 345 },
  ]),
  cese: V.tarjetas([
    { id: 're', g: 'RE', t: 'Renuncia', c: 'azul' }, { id: 'ma', g: 'MA', t: 'Mandato expirado', c: 'azul' }, { id: 'mu', g: 'MU', t: 'Muerte', c: 'azul' },
    { id: 'in', g: 'IN', t: 'Incapacidad', c: 'amb' }, { id: 'ne', g: 'NE', t: 'Negligencia', c: 'amb' }, { id: 'co', g: 'CO', t: 'Condena firme dolosa', c: 'amb' },
  ], { titulo: 'Seis ceses', cols: 3 }),
  declara: V.columnas([
    { id: 'c1', t: 'RE · MA · MU', c: 'azul', l: [{ id: 'q1', t: 'Lo declara el Presidente del Congreso' }, { id: 'v1', t: 'Sin votación' }] },
    { id: 'c2', t: 'IN · NE · CO', c: 'amb', l: [{ id: 'q2', t: '3/5 de cada Cámara' }, { id: 'v2', t: 'Debate y audiencia' }] },
  ], { titulo: '¿Quién decide?' }),
  relevo: V.teatro('oficina', [
    { id: 'pu', o: 'puerta', x: 730, z: .9 }, { id: 'def', q: 'mayor', x: 110, t: 'Defensor' },
    { id: 'a1', q: 'funcionaria', x: 320, t: 'Adjunto 1.º' }, { id: 'a2', q: 'funcionario', x: 500, t: 'Adjunto 2.º' },
    { id: 'int', r: 'Por su orden', x: 400, y: 110, c: 'verde' }, { id: 'nue', r: 'Elegir: máx. 1 mes', x: 400, y: 210 },
    { id: 'b1', b: 'Me voy', x: 110, y: 345 }, { id: 'b2', b: 'Me toca', x: 320, y: 345 },
  ]),
  queja: V.teatro('calle', [
    { id: 'luis', q: 'persona', x: 90, t: 'Luis' }, { id: 'so', o: 'sobre', x: 200, y: 480, z: 1.2 },
    { id: 'def', q: 'mayor', x: 440, t: 'Defensor' }, { id: 'ofi', o: 'edificio', x: 690, z: 1, t: 'Organismo' },
    { id: 'firma', r: 'Firmada', x: 130, y: 100 }, { id: 'ano', r: '1 año', x: 130, y: 190, c: 'azul' },
    { id: 'gratis', r: 'Gratis', x: 390, y: 100, c: 'verde' }, { id: 'sin', r: 'Sin abogado', x: 420, y: 190, c: 'verde' },
    { id: 'q15', r: '15 días', x: 660, y: 100, c: 'amb' },
    { id: 'b1', b: '¡Me quejo!', x: 100, y: 345 }, { id: 'b2', b: 'Informe, ya', x: 500, y: 345 },
  ]),
  filtro: V.teatro('sala', [
    { id: 'an', q: 'hacker', x: 90, t: 'Anónimo' }, { id: 'def', q: 'mayor', x: 310, t: 'Defensor' },
    { id: 'alc', q: 'diputada', x: 520, t: 'Alcaldesa' }, { id: 'ju', q: 'juez', x: 710, t: 'Juzgado' },
    { id: 'no', r: '❌ Anónima', x: 140, y: 110, c: 'ko' }, { id: 'aut', r: '❌ Su competencia', x: 520, y: 200, c: 'ko' },
    { id: 'jui', r: 'Juicio pendiente', x: 600, y: 100, c: 'azul' }, { id: 'rec', r: 'Sin recurso', x: 200, y: 215 },
    { id: 'b1', b: 'No firmo', x: 90, y: 345 }, { id: 'b2', b: 'No entro', x: 310, y: 345 },
  ]),
  carta: V.teatro('noche', [
    { id: 'muro', o: 'muro', x: 250, z: 1.1 }, { id: 'pre', q: 'persona2', x: 100, t: 'Presa' }, { id: 'so', o: 'sobre', x: 180, y: 370, z: 1.2 },
    { id: 'fun', q: 'policia', x: 420, t: 'Dirección' }, { id: 'def', q: 'mayor', x: 680, t: 'Defensor' },
    { id: 'cen', r: '❌ Censura', x: 420, y: 110, c: 'ko' }, { id: 'exc', r: 'Excepción y sitio', x: 190, y: 205, c: 'azul' },
    { id: 'sig', r: 'Sigue actuando', x: 620, y: 205, c: 'verde' },
    { id: 'b1', b: 'A ver eso', x: 420, y: 345 }, { id: 'b2', b: '¡Prohibido!', x: 680, y: 345 },
  ]),
  tramite: V.pasos([
    { id: 't1', e: '✉️', t: 'Presentar', s: 'en 1 año' }, { id: 't2', e: '🔎', t: 'Registrar y admitir', s: 'acuse de recibo' },
    { id: 't3', e: '📄', t: 'Informe del jefe', s: '15 días, ampliables' }, { id: 't4', e: '🧑‍💼', t: 'Funcionario afectado', s: 'al menos 10 días' },
    { id: 't5', e: '💬', t: 'Recomendación y respuesta', s: '1 mes', c: 'verde' },
  ], { titulo: 'La queja' }),
  puede: V.columnas([
    { id: 'no', t: 'No puede', c: 'ko', l: [{ id: 'n1', t: 'Anular un acto' }, { id: 'n2', t: 'Multar' }, { id: 'n3', t: 'Dictar sentencia' }] },
    { id: 'si', t: 'Sí puede', c: 'verde', l: [{ id: 's1', t: 'Recomendar' }, { id: 's2', t: 'Sugerir cambiar la norma' }, { id: 's3', t: 'Pedir que inspeccionen' }] },
  ], { titulo: 'La frontera' }),
  escala: V.escalera([
    { id: 'e1', e: '💬', g: '1 mes', t: 'Recomienda' }, { id: 'e2', e: '🧑‍💼', g: 'Ministro', t: 'o máxima autoridad' },
    { id: 'e3', e: '📕', g: 'Informe', t: 'a las Cortes' }, { id: 'e4', e: '📛', g: 'Nombres', t: 'de responsables' },
  ], { titulo: 'Sube la presión' }),
  tribunal: V.teatro('sala', [
    { id: 'def', q: 'mayor', x: 110, t: 'Defensor' }, { id: 'ley', o: 'papel', x: 250, y: 500, z: 1.1 },
    { id: 'ju', q: 'jueza', x: 490, t: 'Constitucional' }, { id: 'fis', q: 'funcionario', x: 705, t: 'Fiscal General' },
    { id: 'ri', r: 'Inconstitucionalidad', x: 230, y: 100, c: 'azul' }, { id: 'am', r: 'Amparo', x: 230, y: 190, c: 'verde' },
    { id: 'art', r: 'art. 162.1 CE', x: 610, y: 100 }, { id: 'del', r: '¿Delito?', x: 610, y: 200, c: 'ko' },
    { id: 'b1', b: '¡Recurro!', x: 150, y: 345 }, { id: 'b2', b: 'Admitido', x: 490, y: 345 },
  ]),
}));
