DIBUJOS(V => ({
  ventanilla: V.teatro('oficina', [
    { id: 'doc', o: 'papel', x: 200, y: 480, z: .8 }, { id: 'luc', q: 'persona2', x: 90, t: 'Lucía' },
    { id: 'fun', q: 'funcionario', x: 430, t: 'Ministerio' }, { id: 'pre', q: 'presidente', x: 700, t: 'Consejo' },
    { id: 'preg', r: '¿Cuánto costó?', x: 170, y: 110, c: 'azul' }, { id: 'mes', r: '1 mes', x: 430, y: 110 },
    { id: 'nada', r: 'Silencio', x: 462, y: 200, c: 'gris' }, { id: 'no', r: '❌ Desestimada', x: 180, y: 200, c: 'ko' },
    { id: 'rec', r: 'Reclamar', x: 670, y: 110, c: 'verde' }, { id: 'jz', r: 'Al juez', x: 680, y: 200 },
    { id: 'b1', b: '¿Para qué?', x: 430, y: 345 }, { id: 'b2', b: 'No hace falta', x: 160, y: 345 },
  ]),
  mapa: V.tarjetas([
    { id: 'tp', e: '🎯', t: 'Preliminar', s: 'Objeto' }, { id: 't1', e: '🪟', t: 'Título I', s: 'Transparencia' },
    { id: 't2', e: '🤝', t: 'Título II', s: 'Buen gobierno' }, { id: 't3', e: '🏛️', t: 'Título III', s: 'Consejo' },
    { id: 'v1', e: '⚡', t: '11-12-2013', s: 'Título II', c: 'verde' }, { id: 'v2', e: '🐢', t: '10-12-2014', s: 'El resto', c: 'amb' },
  ], { titulo: 'Ley 19/2013', cols: 2 }),
  circulos: V.capas([
    { id: 'c1', n: 'a-d', t: 'Administraciones', s: 'Todo' }, { id: 'c2', n: 'e-i', t: 'Resto del 2.1', s: 'Todo', c: 'verde' },
    { id: 'c3', n: '3', t: 'Partidos y sindicatos', s: 'Publican', c: 'amb' }, { id: 'c4', n: '4', t: 'Contratistas', s: 'Informan', c: 'gris' },
  ], { titulo: 'Quién está obligado' }),
  ayudas: V.teatro('calle', [
    { id: 'aso', q: 'persona3', x: 110, t: 'Asociación' }, { id: 'adm', q: 'funcionaria', x: 690, t: 'Administración' },
    { id: 'din', e: '💶', x: 570, y: 500, s: 90 },
    { id: 'a', r: '100.000 €', x: 170, y: 110 }, { id: 'b', r: '40 %', x: 390, y: 110 }, { id: 'c', r: 'Mín. 5.000 €', x: 635, y: 110, c: 'azul' },
    { id: 'pub', r: '📢 A publicar', x: 200, y: 215, c: 'verde' }, { id: 'sol', r: 'Sin solicitudes', x: 590, y: 215, c: 'ko' },
    { id: 'b1', b: '¿Me toca?', x: 110, y: 345 },
  ]),
  partido: V.teatro('sala', [
    { id: 'doc', o: 'papel', x: 420, y: 480, z: .8 }, { id: 'par', q: 'persona4', x: 120, t: 'Partido' }, { id: 'per', q: 'persona3', x: 660, t: 'Periodista' },
    { id: 'r1', r: 'Art. 3', x: 110, y: 110 }, { id: 'con', r: 'Contratos y ayudas', x: 470, y: 110, c: 'azul' },
    { id: 'r2', r: '📢 Publica', x: 180, y: 215, c: 'verde' }, { id: 'r3', r: '❌ Solicitudes', x: 600, y: 215, c: 'ko' },
    { id: 'b1', b: '¡Quiero datos!', x: 660, y: 345 }, { id: 'b2', b: 'Mira la web', x: 120, y: 345 },
  ]),
  escaparate: V.tarjetas([
    { id: 'a6', g: '6', t: 'Institucional', s: 'Organigrama' }, { id: 'a6b', g: '6 bis', t: 'Tratamientos', s: 'De datos', c: 'gris' },
    { id: 'a7', g: '7', t: 'Jurídica', s: 'Anteproyectos', c: 'amb' }, { id: 'a8', g: '8', t: 'Económica', s: 'Contratos, sueldos', c: 'verde' },
  ], { titulo: 'Publicidad activa' }),
  vigila: V.teatro('oficina', [
    { id: 'por', o: 'servidor', x: 690, t: 'Portal' }, { id: 'cs', q: 'presidente', x: 110, t: 'Consejo' }, { id: 'min', q: 'funcionario', x: 400, t: 'Ministerio' },
    { id: 'doc', o: 'papel', x: 520, y: 480, z: .8 },
    { id: 'r9', r: 'Art. 9', x: 110, y: 110 }, { id: 'gra', r: 'Infracción grave', x: 420, y: 110, c: 'ko' },
    { id: 'res', r: 'Resolución', x: 160, y: 215, c: 'azul' }, { id: 'air', r: 'AIR', x: 690, y: 215, c: 'verde' },
    { id: 'b1', b: '¡Publica!', x: 110, y: 345 }, { id: 'b2', b: 'Uy…', x: 400, y: 345 },
  ]),
  filtros: V.pasos([
    { id: 'f1', e: '📄', t: '¿Información pública?', s: 'Art. 13' }, { id: 'f2', e: '🚪', t: '¿Se inadmite?', s: 'Art. 18' },
    { id: 'f3', e: '🧱', t: '¿Límite o datos?', s: 'Arts. 14 y 15' }, { id: 'f4', e: '📬', t: 'Se entrega', s: 'Todo o en parte', c: 'verde' },
  ], { titulo: 'Tres filtros' }),
  causas: V.tarjetas([
    { id: 'c1', e: '✏️', t: 'En elaboración' }, { id: 'c2', e: '🗒️', t: 'Auxiliar' }, { id: 'c3', e: '🧩', t: 'Reelaborar' },
    { id: 'c4', e: '❓', t: 'No la tiene' }, { id: 'c5', e: '🔁', t: 'Abusiva' },
  ], { titulo: 'Inadmisión: art. 18', cols: 3 }),
  limites: V.tarjetas([
    { id: 'l1', e: '🛡️', t: 'Seguridad', s: 'a – d' }, { id: 'l2', e: '🔎', t: 'Investigar', s: 'e – g' },
    { id: 'l3', e: '💰', t: 'Economía', s: 'h – i' }, { id: 'l4', e: '🤫', t: 'Secretos y más', s: 'j – l' },
    { id: 'l5', e: '⚖️', t: 'Proporción', s: 'Art. 14.2', c: 'verde' }, { id: 'l6', e: '✂️', t: 'En parte', s: 'Art. 16', c: 'verde' },
  ], { titulo: '12 límites', cols: 2 }),
  medico: V.teatro('sala', [
    { id: 'vec', q: 'mayor', x: 110, t: 'Vecino' }, { id: 'fun', q: 'funcionaria', x: 420, t: 'Órgano' }, { id: 'pid', q: 'persona', x: 690, t: 'Quien pide' },
    { id: 'doc', e: '🩺', x: 265, y: 500, s: 80 },
    { id: 'sal', r: 'Dato de salud', x: 160, y: 110, c: 'ko' }, { id: 'dis', r: '✂️ Disociar', x: 620, y: 110, c: 'verde' },
    { id: 'cons', r: 'Consentimiento', x: 170, y: 215 }, { id: 'ley', r: 'o una ley', x: 500, y: 215, c: 'azul' },
    { id: 'b1', b: '¡No!', x: 110, y: 345 }, { id: 'b2', b: '¡Quiero verlo!', x: 670, y: 345 },
  ]),
  datos: V.capas([
    { id: 'd1', t: 'Ideología, religión', s: 'Por escrito', c: 'ko' }, { id: 'd2', t: 'Salud, origen', s: 'Expreso o ley', c: 'amb' },
    { id: 'd3', t: 'Nombre y cargo', s: 'Se dan' }, { id: 'd4', t: 'Otros datos', s: 'Ponderar', c: 'gris' },
    { id: 'd5', t: 'Disociados', s: 'Sin trabas', c: 'verde' },
  ], { titulo: 'Datos: art. 15' }),
  concreta: V.teatro('oficina', [
    { id: 'doc', o: 'papel', x: 210, y: 480, z: .8 }, { id: 'sol', q: 'persona', x: 100, t: 'Solicitante' },
    { id: 'fun', q: 'funcionaria', x: 400, t: 'Órgano' }, { id: 'ter', q: 'persona4', x: 690, t: 'Tercero' },
    { id: 'd10', r: '10 días', x: 110, y: 110 }, { id: 'par', r: '⏸️ Plazo parado', x: 400, y: 110, c: 'gris' }, { id: 'd15', r: '15 días', x: 690, y: 110 },
    { id: 'rem', r: 'Remitir', x: 130, y: 215, c: 'azul' }, { id: 'mes', r: '1 mes + 1', x: 400, y: 215, c: 'verde' }, { id: 'alg', r: 'Alegar', x: 670, y: 215, c: 'azul' },
    { id: 'b1', b: '¿Cuál?', x: 400, y: 345 }, { id: 'b2', b: 'Me opongo', x: 680, y: 345 },
  ]),
  plazos: V.linea([
    { id: 'p1', f: '10 días', t: 'Concretar' }, { id: 'p2', f: '15 días', t: 'Terceros alegan' }, { id: 'p3', f: '1 mes', t: 'Resolver y notificar', c: 'verde' },
    { id: 'p4', f: '+1 mes', t: 'Volumen o complejidad', c: 'verde' }, { id: 'p5', f: 'Silencio', t: 'Desestimada', c: 'ko' }, { id: 'p6', f: '10 días', t: 'Entregar, como máximo', c: 'amb' },
  ], { titulo: 'Los plazos' }),
  reclama: V.teatro('sala', [
    { id: 'doc', o: 'papel', x: 215, y: 480, z: .8 }, { id: 'sol', q: 'persona2', cp: '#d9a441', ropa: '#2f7fc4', x: 100, t: 'Solicitante' },
    { id: 'cs', q: 'presidente', x: 430, t: 'Consejo' }, { id: 'jz', q: 'juez', x: 690, t: 'Juez' },
    { id: 'm1', r: '1 mes', x: 110, y: 110 }, { id: 'm3', r: '3 meses', x: 410, y: 110 }, { id: 'dir', r: 'Directo', x: 690, y: 110, c: 'azul' },
    { id: 'pot', r: 'Potestativa', x: 180, y: 215, c: 'verde' }, { id: 'des', r: '❌ Desestimada', x: 500, y: 215, c: 'ko' },
    { id: 'b1', b: '¡Reclamo!', x: 100, y: 345 },
  ]),
  banco: V.teatro('camara', [
    { id: 'ban', q: 'persona4', x: 120, t: 'Banco de España' }, { id: 'sol', q: 'persona3', x: 340, t: 'Solicitante' },
    { id: 'cs', q: 'presidente', x: 530, t: 'Consejo' }, { id: 'jz', q: 'juez', x: 700, t: 'Juez' },
    { id: 'a23', r: 'Art. 23.2', x: 140, y: 110 }, { id: 'solo', r: 'Solo contencioso', x: 590, y: 110, c: 'verde' },
    { id: 'alz', r: '❌ Alzada', x: 250, y: 215, c: 'ko' }, { id: 'noc', r: '❌ Reclamar', x: 540, y: 215, c: 'ko' },
    { id: 'b1', b: 'No te lo doy', x: 130, y: 345 },
  ]),
  comision: V.tarjetas([
    { id: 'm1', e: '👔', t: 'Presidente', c: 'verde' }, { id: 'm2', e: '🏛️', t: 'Diputado' }, { id: 'm3', e: '🏛️', t: 'Senador' },
    { id: 'm4', e: '🧮', t: 'Tribunal de Cuentas', c: 'amb' }, { id: 'm5', e: '📉', t: 'Autoridad Fiscal', c: 'amb' },
    { id: 'm6', e: '🙋', t: 'Defensor del Pueblo', c: 'gris' }, { id: 'm7', e: '🔐', t: 'Protección de Datos', c: 'gris' },
    { id: 'm8', e: '🏢', t: 'Secretaría de Estado' },
  ], { titulo: 'La Comisión: 8', cols: 2 }),
  nombra: V.pasos([
    { id: 'n1', e: '🙋', t: 'Propone el ministro' }, { id: 'n2', e: '🎤', t: 'Comparece en el Congreso' },
    { id: 'n3', e: '✅', t: 'Mayoría absoluta', s: 'En un mes natural' }, { id: 'n4', e: '📜', t: 'Real Decreto', s: 'Del Gobierno' },
    { id: 'n5', e: '⏳', t: '5 años, sin repetir', c: 'verde' },
  ], { titulo: 'El Presidente' }),
  reparto: V.columnas([
    { id: 'co', t: 'Consejo', c: 'azul', l: [{ id: 'r1', t: 'Recomienda' }, { id: 'r2', t: 'Informa normas' }, { id: 'r3', t: 'Memoria anual' }, { id: 'r4', t: 'Asesora' }] },
    { id: 'pr', t: 'Presidente', c: 'verde', l: [{ id: 'q1', t: 'Fija criterios' }, { id: 'q2', t: 'Reclamaciones' }, { id: 'q3', t: 'Consultas' }, { id: 'q4', t: 'Insta sanciones' }] },
  ], { titulo: 'Art. 38' }),
}));
