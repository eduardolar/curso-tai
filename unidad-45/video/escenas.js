// Dibujos del tema 45.
DIBUJOS(V => {
  const tu = x => ({ id: 'tu', q: 'alumno', x, t: 'Tú' });
  return {
    // --- Teatro ---
    biblio: V.teatro('sala', [
      { id: 'esq', r: 'esquema', x: 130, y: 170, c: 'gris' }, { id: 'ins', r: 'instancia', x: 130, y: 260, c: 'gris' },
      { id: 'prog', r: 'programa', x: 420, y: 170, c: 'verde' },
      tu(90), { id: 'sg', q: 'funcionaria', x: 420, t: 'SGBD' }, { id: 'lib', e: '📚', x: 680, y: 580, s: 150, t: 'Base de datos' },
      { id: 'b1', b: '¿Me buscas esto?', x: 130, y: 345 }, { id: 'b2', b: '¡Voy!', x: 420, y: 345 },
      { id: 'otra', e: '🗃️', x: 250, y: 580, s: 100, t: 'Otra base' },
    ]),
    viaje: V.teatro('oficina', [
      { id: 'ses', r: 'sesión', x: 100, y: 160 }, { id: 'cat', r: 'catálogo', x: 270, y: 250, c: 'gris' }, { id: 'pla', r: 'plan barato', x: 370, y: 160, c: 'verde' },
      { id: 'mem', r: 'memoria o disco', x: 660, y: 160, w: 250 }, { id: 'reg', r: 'registro', x: 600, y: 250, c: 'gris' },
      tu(80), { id: 'an', q: 'policia', x: 240, t: 'Analizador' }, { id: 'op', q: 'informatica', x: 400, t: 'Optimizador' }, { id: 'ej', q: 'obrera', x: 560, t: 'Ejecutor' }, { id: 'bu', q: 'funcionaria', x: 720, t: 'Búferes' },
      { id: 'so', o: 'sobre', x: 80, y: 340 },
    ]),
    reparto: V.teatro('calle', [
      { id: 'mod', r: 'id mod 3', x: 120, y: 260, c: 'verde' },
      { id: 'ran', r: 'por rango', x: 120, y: 260, c: 'verde' },
      tu(80),
      { id: 'f0', q: 'funcionario', x: 330, txt: '0', t: 'Fragmento 0' }, { id: 'f1', q: 'funcionaria', x: 510, txt: '1', t: 'Fragmento 1' }, { id: 'f2', q: 'persona3', x: 690, txt: '2', t: 'Fragmento 2' },
      { id: 'fa', q: 'funcionario', x: 380, txt: 'A', t: '1 a 12' }, { id: 'fb', q: 'funcionaria', x: 640, txt: 'B', t: '13 a 24' },
      { id: 'p10', r: '10', x: 260, y: 160, w: 84 }, { id: 'p11', r: '11', x: 370, y: 160, w: 84 }, { id: 'p12', r: '12', x: 480, y: 160, w: 84 }, { id: 'p13', r: '13', x: 590, y: 160, w: 84 }, { id: 'p14', r: '14', x: 700, y: 160, w: 84 },
      { id: 'p15', r: '15', x: 90, y: 160, w: 84 }, { id: 'p16', r: '16', x: 90, y: 160, w: 84, c: 'verde' },
      { id: 'gordo', o: 'servidor', x: 420, t: 'Tu servidor' },
      { id: 'hot', e: '🔥', x: 728, y: 440, s: 70 },
    ]),
    replica: V.teatro('oficina', [
      { id: 'asi', r: 'réplica asíncrona', x: 500, y: 160, w: 340 }, { id: 'nob', r: 'no es copia de seguridad', x: 400, y: 250, w: 460, c: 'ko' },
      tu(90), { id: 'li', q: 'funcionario', x: 360, t: 'Líder' }, { id: 'se', q: 'funcionaria', x: 650, t: 'Seguidor' },
      { id: 'so', o: 'sobre', x: 150, y: 470 },
      { id: 'ok', b: '¡Confirmado!', x: 360, y: 345 }, { id: 'no', b: 'Aún no me llega', x: 650, y: 345 }, { id: 'eh', b: '¿Y mi cambio?', x: 100, y: 345 },
      { id: 'bo', e: '🗑️', x: 500, y: 595, s: 90 },
    ]),
    gemelos: V.teatro('sala', [
      { id: 'val', r: 'mismos valores', x: 450, y: 170 },
      { id: 'set', r: 'conjunto', x: 120, y: 170, c: 'gris' }, { id: 'bag', r: 'bolsa', x: 300, y: 250, c: 'gris' }, { id: 'lis', r: 'lista', x: 500, y: 170, c: 'gris' }, { id: 'arr', r: 'matriz', x: 680, y: 250, c: 'gris' },
      { id: 'o1', r: 'OID 1', x: 330, y: 340, c: 'verde' }, { id: 'o2', r: 'OID 2', x: 570, y: 340, c: 'verde' },
      tu(90), { id: 'g1', q: 'funcionario', x: 330, t: 'Empleado' }, { id: 'g2', q: 'funcionario', x: 570, t: 'Empleado' },
      { id: 'du', b: '¿El mismo?', x: 110, y: 345 },
    ]),
    orm: V.teatro('calle', [
      { id: 'cla', r: 'clases', x: 110, y: 170 }, { id: 'tab', r: 'tablas', x: 690, y: 170, c: 'verde' }, { id: 'nn', r: 'problema N+1', x: 400, y: 260, c: 'ko' },
      tu(90), { id: 'tr', q: 'informatica', x: 380, t: 'ORM' }, { id: 'sv', o: 'servidor', x: 690, t: 'Relacional' },
      { id: 'so', o: 'sobre', x: 180, y: 480 },
      { id: 'b1', b: '100 pedidos', x: 110, y: 345 }, { id: 'b2', b: 'Otra consulta...', x: 400, y: 345 },
      { id: 'uno', r: '101 consultas', x: 400, y: 170, c: 'amb' },
    ]),
    corte: V.teatro('rio', [
      { id: 'par', r: 'P: partición', x: 400, y: 160 }, { id: 'coh', r: 'C: coherente', x: 200, y: 250, c: 'verde' }, { id: 'ate', r: 'A: atendiendo', x: 600, y: 250, c: 'verde' },
      { id: 'c1', q: 'persona', x: 80 }, { id: 'fa', q: 'funcionaria', x: 220, t: 'Oficina A' }, { id: 'fb', q: 'funcionario', x: 580, t: 'Oficina B' }, { id: 'c2', q: 'persona2', x: 720 },
      { id: 'cut', e: '✂️', x: 400, y: 470, s: 100 },
      { id: 'b1', b: '¡Ese nombre!', x: 110, y: 345 }, { id: 'b2', b: '¡Ese nombre!', x: 690, y: 345 }, { id: 'es', b: 'Espera', x: 580, y: 345 },
    ]),
    taquilla: V.teatro('sala', [
      { id: 'ca', r: 'caché', x: 100, y: 170, c: 'gris' }, { id: 'rdb', r: 'RDB: fotos', x: 340, y: 170, c: 'verde' }, { id: 'aof', r: 'AOF: diario', x: 620, y: 170, c: 'verde' },
      { id: 'par', r: 'partición: dónde', x: 200, y: 260, w: 320 }, { id: 'ord', r: 'ordenación: en qué orden', x: 570, y: 340, w: 410 },
      tu(100), { id: 'gu', q: 'funcionaria', x: 440, t: 'Clave-valor' }, { id: 'ta', e: '🗄️', x: 670, y: 580, s: 140, t: 'Taquillas' },
      { id: 'b1', b: 'Clave 27', x: 130, y: 345 }, { id: 'val', o: 'papel', x: 560, y: 480 },
    ]),
    zombi: V.teatro('noche', [
      { id: 'log', r: 'commit log', x: 150, y: 110, c: 'gris' }, { id: 'ram', r: 'memoria', x: 400, y: 110, c: 'gris' }, { id: 'sst', r: 'SSTable', x: 650, y: 110, c: 'gris' },
      { id: 'com', r: 'compactación', x: 300, y: 200 }, { id: 'tom', r: 'tombstone', x: 600, y: 200, c: 'ko' },
      { id: 'kp', r: 'partición: dónde', x: 195, y: 170 }, { id: 'ag', r: 'agrupación: orden', x: 610, y: 170, c: 'verde' },
      tu(80), { id: 'ra', q: 'funcionaria', x: 300, t: 'Réplica A' }, { id: 'rb', q: 'funcionario', x: 480, t: 'Réplica B' }, { id: 'rc', q: 'persona2', x: 660, t: 'Réplica C' },
      { id: 'd1', o: 'papel', x: 300, y: 350 }, { id: 'd2', o: 'papel', x: 480, y: 350 }, { id: 'd3', o: 'papel', x: 660, y: 350 },
      { id: 'x1', e: '❌', x: 300, y: 345, s: 80 }, { id: 'x2', e: '❌', x: 480, y: 345, s: 80 },
      { id: 'gh', e: '👻', x: 570, y: 545, s: 90 }, { id: 'eh', b: '¡Si lo borré!', x: 110, y: 345 },
    ]),
    // --- Esquemas ---
    sql: V.tarjetas([
      { id: 'ddl', e: '🏗️', g: 'DDL', t: 'definir' }, { id: 'dml', e: '✏️', g: 'DML', t: 'manipular' },
      { id: 'dcl', e: '🔐', g: 'DCL', t: 'privilegios' }, { id: 'tcl', e: '🔁', g: 'TCL', t: 'transacciones' },
    ]),
    gestores: V.tarjetas([
      { id: 'ora', t: 'Oracle', s: 'comercial', c: 'amb' }, { id: 'mss', t: 'SQL Server', s: 'comercial', c: 'amb' }, { id: 'db2', t: 'Db2', s: 'comercial', c: 'amb' },
      { id: 'pg', t: 'PostgreSQL', s: 'libre', c: 'verde' }, { id: 'mar', t: 'MariaDB', s: 'libre', c: 'verde' }, { id: 'lite', t: 'SQLite', s: 'libre, embebido', c: 'verde' },
      { id: 'der', t: 'Derby', s: 'libre, embebible', c: 'verde' }, { id: 'my', t: 'MySQL', s: 'abierto y comercial' }, { id: 'au', t: 'Aurora', s: 'nube de pago', c: 'gris' },
    ], { titulo: 'Gestores relacionales' }),
    indices: V.tarjetas([
      { id: 'arb', e: '🌳', t: 'Árbol B+', s: 'rangos y orden' }, { id: 'has', e: '#️⃣', t: 'Hash', s: 'solo igualdad' },
      { id: 'inv', e: '📖', t: 'Invertido', s: 'términos' }, { id: 'esp', e: '🗺️', t: 'Espacial', s: 'proximidad' },
    ], { titulo: 'Tipos de índice' }),
    objetos: V.columnas([
      { id: 'oo', t: 'Objetos', c: 'verde', l: [{ id: 'oid', t: 'OID' }, { id: 'odl', t: 'ODL: define' }, { id: 'oql', t: 'OQL: consulta' }] },
      { id: 'or', t: 'Obj-rel.', l: [{ id: 'sqlt', t: 'tablas y SQL' }, { id: 'tip', t: 'tipos propios' }, { id: 'her', t: 'herencia de tipos' }] },
      { id: 'om', t: 'ORM', c: 'amb', l: [{ id: 'ext', t: 'capa externa' }, { id: 'tra', t: 'clases a tablas' }, { id: 'jak', t: 'Jakarta Persistence' }] },
    ]),
    base: V.columnas([
      { id: 'acid', t: 'ACID', l: [{ id: 'cor', t: 'datos correctos' }, { id: 'igu', t: 'copias iguales al confirmar' }, { id: 'rel', t: 'relacionales' }] },
      { id: 'bas', t: 'BASE', c: 'verde', l: [{ id: 'dis', t: 'sigue respondiendo' }, { id: 'bla', t: 'estado blando' }, { id: 'eve', t: 'consistencia eventual' }] },
    ]),
    cuorum: V.tabla(['W', 'R', '¿R+W > 3?'], [
      { id: 'q22', c: ['2', '2', '4: sí'] }, { id: 'q11', c: ['1', '1', '2: no'] }, { id: 'q31', c: ['3', '1', '4: sí'] }, { id: 'q21', c: ['2', '1', '3: no'] },
    ], { titulo: 'N = 3 réplicas' }),
    familias: V.tarjetas([
      { id: 'kv', e: '🔑', t: 'Clave-valor', s: 'Redis, DynamoDB, Riak' }, { id: 'doc', e: '📄', t: 'Documental', s: 'MongoDB, Couchbase, CouchDB', c: 'verde' },
      { id: 'col', e: '📊', t: 'Columna ancha', s: 'Cassandra, HBase', c: 'amb' }, { id: 'gra', e: '🕸️', t: 'Grafos', s: 'Neo4j, JanusGraph', c: 'gris' },
    ], { titulo: 'Cuatro familias NoSQL' }),
    embeber: V.columnas([
      { id: 'emb', t: 'Embeber', c: 'verde', l: [{ id: 'jun', t: 'se lee junto' }, { id: 'ato', t: 'lectura atómica' }, { id: 'peq', t: 'datos pequeños' }] },
      { id: 'ref', t: 'Referenciar', c: 'amb', l: [{ id: 'gra', t: 'relación grande' }, { id: 'sep', t: 'cambia aparte' }, { id: 'dup', t: 'no duplica' }] },
    ]),
    grafo: V.red([
      { id: 'ana', x: 140, y: 190, e: '👩', t: 'Ana' }, { id: 'ami', x: 600, y: 190, e: '🧑', t: 'Persona' },
      { id: 'gr', x: 140, y: 500, e: '👥', t: 'Grupo' }, { id: 'sub', x: 400, y: 500, e: '👥', t: 'Subgrupo' }, { id: 'rec', x: 670, y: 500, e: '📁', t: 'Recurso' },
    ], [
      { id: 'a1', a: 'ana', b: 'ami', t: 'AMIGO_DE', flecha: true }, { id: 'a2', a: 'ana', b: 'gr', flecha: true }, { id: 'a3', a: 'gr', b: 'sub', flecha: true }, { id: 'a4', a: 'sub', b: 'rec', flecha: true },
    ]),
  };
});
