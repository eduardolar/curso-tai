// Dibujos del tema 36.
DIBUJOS(V => ({
  // --- Teatro ---
  ventanilla: V.teatro('sala', [
    { id: 'mesa', o: 'mesa', x: 640, w: 230 },
    { id: 'ro', q: 'persona2', x: 60, t: 'Rosa' }, { id: 'paco', q: 'persona4', x: 340, t: 'Paco, gestor' }, { id: 'fun', q: 'funcionaria', x: 690, t: 'Ventanilla' },
    { id: 'p1', o: 'papel', x: 185, y: 545, z: .7 }, { id: 'p2', o: 'papel', x: 455, y: 545, z: .7 },
    { id: 'sa', r: 'habla por una S.A.', x: 390, y: 110, w: 320, c: 'gris' },
    { id: 'libre', r: 'elige', x: 100, y: 220, w: 150, c: 'verde' }, { id: 'obl', r: 'obligado', x: 320, y: 220, w: 200, c: 'ko' },
    { id: 'no', b: 'Por internet', x: 660, y: 345 }, { id: 'eh', b: '¿Y ella sí?', x: 320, y: 345 }, { id: 'ok', b: 'Vale', x: 660, y: 345 },
  ]),
  gente: V.teatro('calle', [
    { id: 'min', r: 'art. 14.2: al menos', x: 400, y: 110, w: 400 }, { id: 'mas', r: '14.3: reglamento', x: 400, y: 200, w: 340, c: 'verde' }, { id: 'act', r: 'en su profesión', x: 400, y: 320, w: 290, c: 'gris' },
    { id: 'ga', q: 'presidente', x: 80, txt: 'a', t: 'Empresa' }, { id: 'gb', q: 'mayor', x: 240, txt: 'b', t: 'Comunidad' }, { id: 'gc', q: 'profesora', x: 400, txt: 'c', t: 'Colegiada' },
    { id: 'gd', q: 'persona4', x: 560, txt: 'd', t: 'Representa' }, { id: 'ge', q: 'funcionario', x: 720, txt: 'e', t: 'Empleado' },
  ]),
  derechos: V.teatro('oficina', [
    { id: 'd13', r: 'art. 13: cualquiera', x: 200, y: 110, w: 370, c: 'verde' }, { id: 'd53', r: 'art. 53: interesado', x: 600, y: 110, w: 370 },
    { id: 'page', r: 'comunicarse: PAGe', x: 200, y: 200, w: 340, c: 'gris' }, { id: 'est', r: 'ver el estado', x: 600, y: 185, w: 260, c: 'gris' }, { id: 'orig', r: 'sin originales', x: 600, y: 258, w: 260, c: 'gris' },
    { id: 'vec', q: 'persona3', x: 190, t: 'Sin expediente' }, { id: 'int', q: 'persona', x: 540, t: 'Interesado' },
    { id: 'exp', o: 'papel', x: 690, y: 500 }, { id: 'como', b: '¿Cómo va lo mío?', x: 540, y: 345 },
  ]),
  habilitado: V.teatro('oficina', [
    { id: 'mesa', o: 'mesa', x: 460, w: 190 },
    { id: 'n80', r: '80 años', x: 130, y: 220, w: 170, c: 'gris' }, { id: 'a122', r: 'art. 12.2', x: 420, y: 110, w: 190 }, { id: 'esc', r: 'por escrito', x: 420, y: 200, w: 220, c: 'verde' },
    { id: 'lista', r: 'trámites fijados', x: 620, y: 290, w: 300, c: 'amb' }, { id: 'nopo', r: 'sin poder', x: 130, y: 290, w: 180, c: 'ko' },
    { id: 'luis', q: 'mayor', x: 130, t: 'Luis' }, { id: 'fh', q: 'funcionaria', x: 650, t: 'Habilitada' },
    { id: 'nose', b: 'No tengo certificado', x: 160, y: 345, w: 280 }, { id: 'si', b: 'Consiento', x: 150, y: 345 }, { id: 'yo', b: 'Firmo con el mío', x: 640, y: 345 },
    { id: 'doc', o: 'papel', x: 560, y: 545, z: .7 },
  ]),
  firmar: V.teatro('oficina', [
    { id: 'mesa', o: 'mesa', x: 420, w: 200 },
    { id: 'idn', r: 'identificarse', x: 200, y: 110, w: 270, c: 'gris' }, { id: 'fir', r: 'firmar', x: 600, y: 110, w: 200 },
    { id: 'r101', r: 'voluntad e integridad', x: 600, y: 200, w: 370, c: 'verde' }, { id: 'r105', r: 'firmar identifica', x: 200, y: 200, w: 320, c: 'verde' },
    { id: 'u', q: 'persona3', x: 170, t: 'Interesada' }, { id: 'f', q: 'funcionario', x: 650, t: 'Administración' },
    { id: 'pc', o: 'portatil', x: 420, y: 500 }, { id: 'soy', b: 'Soy yo', x: 170, y: 345 }, { id: 'quiero', b: 'Y lo quiero', x: 170, y: 345 }, { id: 'pide', b: '¡Firme!', x: 650, y: 345 },
  ]),
  sede: V.teatro('calle', [
    { id: 'ed', o: 'edificio', x: 110, t: 'Titular público' }, { id: 'pu', o: 'puerta', x: 400, t: 'Sede' }, { id: 'aso', o: 'puerta', x: 660, z: .8, t: 'Sede asociada' },
    { id: 'resp', r: 'responde de todo lo suyo', x: 215, y: 100, w: 400 }, { id: 'ivr', r: 'íntegra · veraz · al día', x: 230, y: 190, w: 420, c: 'verde' },
    { id: 'cert', r: '🔒 certificado web', x: 610, y: 100, w: 330, c: 'gris' }, { id: 'quej', r: 'quejas', x: 600, y: 190, w: 160, c: 'gris' }, { id: 'sub', r: 'subsede', x: 660, y: 340, w: 170, c: 'ko' },
    { id: 'u', q: 'persona3', x: 270 }, { id: 'ok', b: 'Vengo a un trámite', x: 270, y: 345, w: 270 },
  ]),
  puertas: V.teatro('calle', [
    { id: 'po', o: 'puerta', x: 120, t: 'Portal' }, { id: 'se', o: 'puerta', x: 400, t: 'Sede' }, { id: 'pg', o: 'puerta', x: 680, t: 'PAGe' },
    { id: 'inf', r: 'información', x: 120, y: 280, w: 230, c: 'gris' }, { id: 'tra', r: 'trámites', x: 400, y: 280, w: 200, c: 'verde' }, { id: 'com', r: 'puerta común', x: 670, y: 280, w: 240 },
    { id: 'gob', r: '.gob.es', x: 120, y: 190, w: 180 }, { id: 'sedep', r: 'con su sede', x: 670, y: 190, w: 240, c: 'gris' }, { id: 'area', r: 'área personal', x: 400, y: 190, w: 250, c: 'gris' },
    { id: 'todas', r: 'todas tienen PAGe', x: 560, y: 100, w: 340, c: 'verde' },
    { id: 'u', q: 'persona', x: 260 }, { id: 'duda', b: '¿Por cuál entro?', x: 260, y: 345 },
  ]),
  adm: V.teatro('datos', [
    { id: 'srv', o: 'servidor', x: 150, t: 'Programa' },
    { id: 'sello', r: 'sello: NIF y nombre', x: 400, y: 100, w: 370, c: 'verde' }, { id: 'aut', r: 'sello o CSV', x: 170, y: 200, w: 230 }, { id: 'per', r: 'art. 43: persona', x: 620, y: 190, w: 300 },
    { id: 'cinco', r: '5 años en la sede', x: 190, y: 300, w: 320, c: 'gris' }, { id: 'num', r: 'n.º profesional', x: 620, y: 262, w: 290, c: 'gris' }, { id: 'imp', r: '¿quién responde?', x: 400, y: 410, w: 300, c: 'ko' },
    { id: 'em', q: 'funcionaria', x: 620, t: 'Empleada' }, { id: 'pol', q: 'policia', x: 740 },
    { id: 'doc', o: 'papel', x: 270, y: 510 }, { id: 'solo', r: 'sin nadie', x: 400, y: 200, w: 200, c: 'gris' }, { id: 'yofir', b: 'Firmo yo', x: 600, y: 345 },
  ]),
  puente: V.teatro('rio', [
    { id: 'pte', o: 'puente', x: 400, w: 430 },
    { id: 'conv', r: 'convenio', x: 400, y: 110, w: 220 }, { id: 'sup', r: 'sello superpuesto', x: 400, y: 200, w: 330, c: 'verde' },
    { id: 'dir', r: 'directorio general', x: 350, y: 290, w: 330, c: 'gris' }, { id: 'art', r: 'art. 157', x: 660, y: 200, w: 170, c: 'gris' },
    { id: 'ay', q: 'funcionaria', x: 90, t: 'Ayuntamiento' }, { id: 'mi', q: 'funcionario', x: 710, t: 'Ministerio' },
    { id: 'so', o: 'sobre', x: 180, y: 480 }, { id: 'app', o: 'portatil', x: 180, y: 500 },
    { id: 'pide', b: '¿Me la dejas?', x: 700, y: 345 },
  ]),
  archivo: V.teatro('oficina', [
    { id: 'arm', o: 'servidor', x: 420, t: 'Archivo único' },
    { id: 'fin', r: 'procedimientos acabados', x: 260, y: 110, w: 420 }, { id: 'aut', r: 'autorización', x: 660, y: 110, w: 240, c: 'verde' },
    { id: 'ue', r: '🌍 dentro de la UE', x: 420, y: 210, w: 360 },
    { id: 'censo', r: 'censo', x: 110, y: 300, w: 150, c: 'gris' }, { id: 'padron', r: 'padrón', x: 290, y: 300, w: 160, c: 'gris' }, { id: 'fisc', r: 'fiscales', x: 480, y: 300, w: 170, c: 'gris' }, { id: 'salud', r: 'salud (SNS)', x: 680, y: 300, w: 210, c: 'gris' },
    { id: 'jefe', q: 'presidente', x: 130, t: 'Jefe' }, { id: 'arch', q: 'funcionaria', x: 690, t: 'Archivo' },
    { id: 'borro', b: '¿Lo borro ya?', x: 150, y: 345 }, { id: 'quieto', b: '¡Quieto!', x: 690, y: 345 },
  ]),
  copia: V.teatro('oficina', [
    { id: 'mesa', o: 'mesa', x: 420, w: 200 },
    { id: 'vale', r: 'mismo valor', x: 220, y: 110, w: 250, c: 'verde' }, { id: 'q15', r: '15 días', x: 600, y: 110, w: 180 }, { id: 'meta', r: 'con metadatos', x: 220, y: 200, w: 280, c: 'gris' },
    { id: 'cod', r: 'código de cotejo', x: 600, y: 200, w: 300, c: 'gris' }, { id: 'sinf', r: 'informativo: sin firma', x: 400, y: 290, w: 390, c: 'gris' },
    { id: 'u', q: 'persona', x: 140, t: 'Interesado' }, { id: 'f', q: 'funcionaria', x: 660, t: 'Habilitada' },
    { id: 'orig', o: 'papel', x: 290, y: 500 }, { id: 'dup', o: 'portatil', x: 460, y: 500 }, { id: 'quiero', b: 'Quiero una copia', x: 150, y: 345 }, { id: 'hecho', b: 'Auténtica', x: 660, y: 345 },
  ]),
  // --- Esquemas ---
  normas: V.columnas([
    { id: 'lpac', t: 'LPAC 39/2015', c: 'verde', l: [{ id: 'l1', t: '🙋 tu lado' }, { id: 'l2', t: 'canal y firma' }, { id: 'l3', t: 'documentos' }] },
    { id: 'l40', t: 'Ley 40/2015', l: [{ id: 'r1', t: '🏛️ su lado' }, { id: 'r2', t: 'sede y portal' }, { id: 'r3', t: 'archivo' }] },
    { id: 'rd', t: 'RD 203/2021', c: 'amb', l: [{ id: 'd1', t: 'desarrolla las dos' }, { id: 'd2', t: 'en vigor 2-4-2021' }] },
  ], { titulo: 'Tres normas' }),
  principios: V.tarjetas([
    { id: 'neu', e: '🧩', t: 'Neutralidad tecnológica' }, { id: 'acc', e: '♿', t: 'Accesibilidad' }, { id: 'fac', e: '👆', t: 'Facilidad de uso' },
    { id: 'int', e: '🔗', t: 'Interoperabilidad' }, { id: 'pro', e: '⚖️', t: 'Proporcionalidad' }, { id: 'per', e: '🔮', t: 'Proactividad' },
  ], { titulo: 'Art. 2 RD 203/2021', cols: 2 }),
  cinco: V.tarjetas([
    { id: 'sol', e: '📝', t: 'Solicitudes' }, { id: 'dec', e: '📣', t: 'Declaraciones y comunicaciones' }, { id: 'rec', e: '⚖️', t: 'Recursos' },
    { id: 'des', e: '↩️', t: 'Desistir de acciones' }, { id: 'ren', e: '🙅', t: 'Renunciar a derechos' }, { id: 'resto', e: '🪪', t: 'Resto: identificarse', c: 'gris' },
  ], { titulo: 'Firma obligatoria', cols: 2 }),
  letrac: V.pasos([
    { id: 'reg', e: '👤', t: 'Registro previo' }, { id: 'com', e: '📨', t: 'Comunicar a la SGAD' }, { id: 'mes', e: '⏳', t: '2 meses de espera', c: 'amb' },
    { id: 'ue', e: '🌍', t: 'Recursos técnicos en la UE', c: 'verde' }, { id: 'ab', e: '➕', t: 'Nunca solos: también a) o b)', c: 'gris' },
  ], { titulo: 'Sistemas de la letra c' }),
  contenido: V.tarjetas([
    { id: 'tit', e: '🏛️', t: 'Titular y gestores' }, { id: 'acto', e: '📜', t: 'Acto de creación' }, { id: 'sis', e: '🔑', t: 'Sistemas de firma' },
    { id: 'hora', e: '📅', t: 'Hora y días inhábiles' }, { id: 'inc', e: '🛠️', t: 'Incidencias técnicas' }, { id: 'que', e: '📮', t: 'Sugerencias y quejas' },
    { id: 'csv', e: '🔎', t: 'Comprobar el CSV' }, { id: 'ofi', e: '🗺️', t: 'Oficinas cercanas' },
  ], { titulo: 'Mínimos de una sede', cols: 2 }),
  crear: V.pasos([
    { id: 'dec', e: '💡', t: 'Decidir crearla' }, { id: 'mem', e: '📊', t: 'Memoria e informe favorable', c: 'amb' },
    { id: 'apr', e: '✍️', t: 'Orden o resolución', c: 'amb' }, { id: 'pub', e: '📰', t: 'Boletín y directorio del PAGe', c: 'verde' },
  ], { titulo: 'Crear sede en el Estado' }),
  expediente: V.columnas([
    { id: 'si', t: 'Entra', c: 'verde', l: [{ id: 's1', t: 'pruebas' }, { id: 's2', t: 'informes pedidos' }, { id: 's3', t: 'resolución' }, { id: 's4', t: 'su ejecución' }] },
    { id: 'no', t: 'No entra', c: 'ko', l: [{ id: 'n1', t: 'notas' }, { id: 'n2', t: 'borradores' }, { id: 'n3', t: 'opiniones' }, { id: 'n4', t: 'internos' }] },
  ], { titulo: 'El expediente' }),
}));
