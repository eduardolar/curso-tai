// Dibujos del tema 50.
DIBUJOS(V => {
  const tu = (x, k = {}) => ({ id: 'tu', q: 'alumno', x, t: 'Tú', ...k });
  const ges = (x, k = {}) => ({ id: 'ges', q: 'funcionario', x, t: 'Gestor', ...k });
  const rot = (id, r, x, y, w, c) => ({ id, r, x, y, w, c });
  const boc = (id, b, x, y, w) => ({ id, b, x, y, w });
  return {
    hueco: V.teatro('sala', [
      rot('sin', 'sin ningún error', 400, 170, 320, 'gris'), rot('cero', '0 filas', 400, 270, 170, 'ko'), rot('nul', 'NULL', 705, 300, 130), rot('ne', 'NOT EXISTS: Registro', 400, 270, 420, 'verde'),
      tu(90), ges(285), { id: 'reg', o: 'puerta', x: 505, t: 'Registro' }, { id: 'sara', q: 'informatica', x: 705, t: 'Sara' },
      boc('q', '¿Cuál está vacío?', 125, 345, 230),
    ]),
    biblio: V.teatro('sala', [
      rot('que', 'QUÉ quiero', 160, 200, 260), rot('plan', 'CÓMO: el plan', 560, 200, 320, 'verde'), rot('igual', 'mismas filas', 640, 420, 250, 'gris'),
      tu(100), ges(390), { id: 'lib', e: '📚', x: 640, y: 600, s: 160 },
      boc('q', 'Libros de 2026', 125, 345, 240), boc('ya', 'Yo elijo el camino', 420, 345, 260),
    ]),
    normas: V.linea([
      { id: 'ansi', f: '1986', t: 'ANSI' }, { id: 'iso', f: '1987', t: 'ISO' }, { id: 'e92', f: 'SQL-92', t: 'JOIN explícitos', c: 'verde' },
      { id: 'e99', f: '1999', t: 'disparadores', c: 'verde' }, { id: 'e03', f: '2003', t: 'ventanas y MERGE', c: 'verde' },
      { id: 'e11', f: '2011', t: 'tablas temporales', c: 'verde' }, { id: 'e16', f: '2016', t: 'JSON', c: 'verde' }, { id: 'e23', f: '2023', t: 'la más reciente', c: 'amb' },
    ], { titulo: 'Norma ISO/IEC 9075' }),
    obras: V.teatro('oficina', [
      rot('r1', 'CREATE ALTER DROP', 190, 170, 350), rot('r2', 'SELECT INSERT…', 190, 270, 350, 'verde'), rot('r3', 'GRANT REVOKE', 600, 170, 350, 'azul'), rot('r4', 'COMMIT ROLLBACK', 600, 270, 350, 'gris'),
      { id: 'ddl', q: 'obrera', x: 100, txt: 'DDL', t: 'estructura' }, { id: 'dml', q: 'funcionario', x: 295, txt: 'DML', t: 'filas' }, { id: 'dcl', q: 'policia', x: 500, txt: 'DCL', t: 'permisos' }, { id: 'tcl', q: 'jueza', x: 695, txt: 'TCL', t: 'confirmar' },
    ]),
    consulta: V.codigo([
      { id: 'sel', x: 'SELECT departamento, COUNT(*)' }, { id: 'fro', x: 'FROM empleados' }, { id: 'whe', x: 'WHERE activo = 1' },
      { id: 'gro', x: 'GROUP BY departamento' }, { id: 'hav', x: 'HAVING COUNT(*) >= 2' }, { id: 'ord', x: 'ORDER BY departamento;' },
    ], { titulo: 'Así se escribe' }),
    plantilla: V.teatro('oficina', [
      rot('cta', 'COUNT(*) = 6', 190, 170, 320), rot('cts', 'COUNT(salario) = 5', 590, 170, 370, 'verde'), rot('med', 'AVG = 2100', 190, 260, 300, 'verde'), rot('mal', 'con cero: 1750', 590, 260, 340, 'ko'),
      rot('s1', '2400', 65, 340, 112), rot('s2', '2100', 195, 340, 112), rot('s3', '2100', 325, 340, 112), rot('s4', '1900', 455, 340, 112), rot('s5', '2000', 585, 340, 112), rot('s6', 'NULL', 715, 340, 112, 'ko'),
      { id: 'ana', q: 'persona2', x: 65, t: 'Ana' }, { id: 'luis', q: 'persona', x: 195, t: 'Luis' }, { id: 'marta', q: 'persona3', x: 325, t: 'Marta' },
      { id: 'pablo', q: 'persona4', x: 455, t: 'Pablo' }, { id: 'sara', q: 'informatica', x: 585, t: 'Sara' }, { id: 'raul', q: 'mayor', x: 715, t: 'Raúl' },
    ]),
    nulo: V.teatro('calle', [
      rot('cond', 'salario = NULL', 280, 170, 340, 'gris'), rot('dis', 'salario <> 2100', 280, 170, 340, 'gris'), rot('unk', 'UNKNOWN', 620, 235, 260, 'ko'), rot('isn', 'salario IS NULL', 280, 250, 340, 'verde'),
      tu(100), ges(335), { id: 'raul', q: 'mayor', x: 620, t: 'Raúl' }, { id: 'pa', o: 'puerta', x: 485, t: 'solo TRUE' },
      boc('q', '¿Sueldo?', 110, 345, 180), boc('ns', 'No se sabe', 620, 345, 210),
    ]),
    logica: V.tabla(['Operación', 'Resultado'], [
      { id: 't1', c: ['TRUE AND UNKNOWN', 'UNKNOWN'] }, { id: 't2', c: ['FALSE AND UNKNOWN', 'FALSE'] }, { id: 't3', c: ['TRUE OR UNKNOWN', 'TRUE'] },
      { id: 't4', c: ['FALSE OR UNKNOWN', 'UNKNOWN'] }, { id: 't5', c: ['NOT UNKNOWN', 'UNKNOWN'] },
    ], { titulo: 'Tres valores' }),
    check: V.teatro('oficina', [
      rot('reg', 'CHECK (n > 0)', 500, 190, 320), rot('unk', 'UNKNOWN', 500, 290, 250, 'gris'), rot('ok', 'fila guardada', 170, 190, 280, 'verde'),
      tu(110), ges(500), { id: 'so', o: 'sobre', x: 215, y: 470 }, boc('q', 'Meto un NULL', 130, 345, 240),
    ]),
    parejas: V.teatro('campo', [
      rot('tot', '3 departamentos, 6 empleados', 400, 160, 600, 'gris'), rot('x18', '3 × 6 = 18 filas', 400, 160, 360, 'verde'), rot('res', 'filas emparejadas', 220, 250, 340), rot('mas', 'sin pareja', 620, 250, 250, 'ko'),
      rot('inf', 'Informática', 165, 345, 300, 'azul'), rot('per', 'Personal', 425, 345, 190, 'verde'),
      { id: 'ana', q: 'persona2', x: 60, t: 'Ana' }, { id: 'luis', q: 'persona', x: 165, t: 'Luis' }, { id: 'raul', q: 'mayor', x: 270, t: 'Raúl' },
      { id: 'marta', q: 'persona3', x: 375, t: 'Marta' }, { id: 'pablo', q: 'persona4', x: 475, t: 'Pablo' }, { id: 'reg', o: 'puerta', x: 605, t: 'Registro' }, { id: 'sara', q: 'informatica', x: 725, t: 'Sara' },
    ]),
    onwhere: V.columnas([
      { id: 'on', t: 'activo en ON', c: 'verde', l: [{ id: 'a1', t: 'Informática' }, { id: 'a2', t: 'Personal' }, { id: 'a3', t: 'Registro: NULL' }] },
      { id: 'wh', t: 'activo en WHERE', c: 'ko', l: [{ id: 'b1', t: 'Informática' }, { id: 'b2', t: 'Personal' }, { id: 'b3', t: 'Registro fuera' }] },
    ], { titulo: 'En un LEFT JOIN' }),
    conj: V.tarjetas([
      { id: 'uni', e: '➕', t: 'UNION', s: 'sin duplicados' }, { id: 'all', e: '👯', t: 'UNION ALL', s: 'con duplicados' },
      { id: 'int', e: '🤝', t: 'INTERSECT', s: 'en los dos', c: 'verde' }, { id: 'exc', e: '➖', t: 'EXCEPT', s: 'del primero y no del segundo', c: 'amb' },
    ], { titulo: 'En vertical' }),
    notin: V.columnas([
      { id: 'ni', t: 'NOT IN', c: 'ko', l: [{ id: 'n1', t: 'lista con NULL' }, { id: 'n2', t: 'UNKNOWN' }, { id: 'n3', t: '0 filas' }] },
      { id: 'ne', t: 'NOT EXISTS', c: 'verde', l: [{ id: 'x1', t: '¿hay alguna fila?' }, { id: 'x2', t: 'mira fuera' }, { id: 'x3', t: 'Registro' }] },
    ], { titulo: '¿Departamento vacío?' }),
    ctec: V.codigo([
      { id: 'w1', x: 'WITH RECURSIVE nivel (n) AS (' }, { id: 'w2', x: '  SELECT 1          -- ancla' }, { id: 'w3', x: '  UNION ALL' },
      { id: 'w4', x: '  SELECT n + 1 FROM nivel WHERE n < 4' }, { id: 'w5', x: ')' }, { id: 'w6', x: 'SELECT n FROM nivel;  -- 1 2 3 4' },
    ], { titulo: 'Una CTE' }),
    podio: V.teatro('sala', [
      rot('fun', 'ROW_NUMBER', 400, 170, 340, 'gris'), rot('ran', 'RANK', 400, 170, 260), rot('den', 'DENSE_RANK', 400, 170, 340, 'verde'),
      rot('a1', '1', 120, 270, 90, 'gris'), rot('a2', '2', 300, 270, 90, 'gris'), rot('a3', '3', 500, 270, 90, 'gris'), rot('a4', '4', 680, 270, 90, 'gris'),
      rot('b1', '1', 120, 270, 90), rot('b2', '2', 300, 270, 90), rot('b3', '2', 500, 270, 90), rot('b4', '4', 680, 270, 90),
      rot('c1', '1', 120, 270, 90, 'verde'), rot('c2', '2', 300, 270, 90, 'verde'), rot('c3', '2', 500, 270, 90, 'verde'), rot('c4', '3', 680, 270, 90, 'verde'),
      rot('s1', '2400', 120, 345, 120, 'claro'), rot('s2', '2100', 300, 345, 120, 'claro'), rot('s3', '2100', 500, 345, 120, 'claro'), rot('s4', '2000', 680, 345, 120, 'claro'),
      { id: 'ana', q: 'persona2', x: 120, t: 'Ana' }, { id: 'luis', q: 'persona', x: 300, t: 'Luis' }, { id: 'marta', q: 'persona3', x: 500, t: 'Marta' }, { id: 'sara', q: 'informatica', x: 680, t: 'Sara' },
    ]),
    sinwhere: V.teatro('oficina', [
      rot('upd', 'UPDATE … sin WHERE', 400, 190, 430, 'ko'), rot('tod', 'todas las filas', 400, 290, 340),
      tu(90), { id: 'ana', q: 'persona2', x: 300, t: 'Ana' }, { id: 'luis', q: 'persona', x: 430, t: 'Luis' }, { id: 'marta', q: 'persona3', x: 560, t: 'Marta' }, { id: 'pablo', q: 'persona4', x: 690, t: 'Pablo' },
    ]),
    ventana: V.teatro('oficina', [
      rot('vis', 'vista', 400, 190, 200), rot('cons', 'guarda la consulta', 190, 300, 340, 'verde'), rot('mat', 'materializada: filas', 590, 300, 390),
      tu(100), { id: 'vid', e: '🪟', x: 400, y: 560, s: 170 }, { id: 'tab', e: '🗄️', x: 660, y: 560, s: 150, t: 'tabla' },
    ]),
    vistas: V.tarjetas([
      { id: 'vis', e: '🪟', t: 'Vista', s: 'consulta guardada' }, { id: 'mat', e: '🧊', t: 'Materializada', s: 'guarda filas; refrescar', c: 'amb' },
      { id: 'ind', e: '🔎', t: 'Índice', s: 'lee antes, escribe lento', c: 'verde' },
    ], { cols: 3, titulo: '¿Qué guarda cada uno?' }),
    ddl: V.teatro('oficina', [
      rot('chk', 'CHECK · UNIQUE', 300, 200, 330), rot('rap', 'lee antes', 630, 200, 230, 'verde'), rot('len', 'escribe más lento', 610, 300, 340, 'ko'),
      tu(90), { id: 'vig', q: 'policia', x: 300, t: 'Restricción' }, { id: 'ind', q: 'informatica', x: 630, t: 'Índice' }, boc('alto', '¡Así no!', 300, 345, 190),
    ]),
    permisos: V.teatro('oficina', [
      rot('gra', 'GRANT SELECT', 190, 170, 300, 'verde'), rot('upd', 'UPDATE (salario)', 190, 260, 340, 'verde'), rot('rev', 'REVOKE', 600, 170, 220, 'ko'), rot('wgo', 'WITH GRANT OPTION', 590, 260, 390),
      { id: 'adm', q: 'jueza', x: 130, t: 'Admin' }, { id: 'u1', q: 'persona', x: 420, t: 'usuario1' }, { id: 'tab', e: '🗂️', x: 670, y: 560, s: 140, t: 'empleados' },
      boc('toma', 'Toma permiso', 150, 345, 240), boc('borro', '¿Y borrar?', 420, 345, 210), boc('no', 'Eso no', 150, 345, 160),
    ]),
    banco: V.teatro('oficina', [
      rot('a0', '500', 250, 320, 130), rot('b0', '100', 610, 320, 130), rot('a1', '300', 250, 320, 130, 'verde'), rot('b1', '300', 610, 320, 130, 'verde'),
      rot('com', 'COMMIT', 250, 180, 220, 'verde'), rot('rol', 'ROLLBACK', 610, 180, 260, 'ko'),
      tu(80), { id: 'c1', e: '🐷', x: 250, y: 560, s: 140, t: 'cuenta 1' }, { id: 'c2', e: '🐷', x: 610, y: 560, s: 140, t: 'cuenta 2' },
      { id: 'so', o: 'sobre', x: 350, y: 430, z: 1.2 }, rot('imp', '200', 430, 250, 120),
    ]),
    savep: V.teatro('oficina', [
      rot('ini', '300', 150, 180, 140, 'claro'), rot('p1', '−50', 400, 180, 140, 'verde'), rot('p2', '−50', 650, 180, 140, 'ko'),
      rot('sp', 'SAVEPOINT', 370, 290, 240), rot('rb', 'ROLLBACK TO', 650, 290, 270, 'ko'), rot('fin', 'COMMIT: 250', 400, 390, 290, 'verde'),
      tu(100), { id: 'c1', e: '🐷', x: 400, y: 560, s: 140, t: 'cuenta 1' },
    ]),
    acid: V.letras([
      { id: 'a', g: 'A', t: 'todo o nada' }, { id: 'c', g: 'C', t: 'válido' }, { id: 'i', g: 'I', t: 'separado' }, { id: 'd', g: 'D', t: 'persiste' },
    ], { titulo: 'ACID' }),
    lecturas: V.teatro('oficina', [
      rot('suc', 'lectura sucia', 400, 170, 330, 'ko'), rot('nor', 'no repetible', 400, 170, 320), rot('fan', 'fantasma', 400, 170, 260, 'gris'),
      rot('v1', 'saldo 100', 190, 280, 250, 'claro'), rot('v2', 'saldo 150', 190, 280, 250, 'verde'), rot('fil', 'una fila más', 610, 280, 290, 'verde'), rot('sinc', 'sin confirmar', 610, 280, 290, 'gris'),
      tu(110), { id: 'otra', q: 'persona4', x: 655, t: 'Otra transacción' }, { id: 'pap', o: 'papel', x: 400, y: 510, z: 1.3 },
    ]),
    niveles: V.tabla(['Nivel', 'Sucia', 'No rep.', 'Fantasma'], [
      { id: 'ru', c: ['READ UNCOMMITTED', 'sí', 'sí', 'sí'] }, { id: 'rc', c: ['READ COMMITTED', 'no', 'sí', 'sí'] },
      { id: 'rr', c: ['REPEATABLE READ', 'no', 'no', 'sí'] }, { id: 'se', c: ['SERIALIZABLE', 'no', 'no', 'no'] },
    ], { titulo: '¿Puede ocurrir?' }),
    abrazo: V.teatro('sala', [
      rot('dl', 'interbloqueo', 400, 180, 320, 'ko'), rot('vic', 'víctima: cancelada', 560, 280, 380, 'gris'),
      { id: 't1', q: 'persona', x: 200, t: 'Transacción 1' }, { id: 't2', q: 'persona3', x: 600, t: 'Transacción 2' },
      { id: 'k1', e: '🔑', x: 300, y: 500, s: 70 }, { id: 'k2', e: '🔑', x: 500, y: 500, s: 70 },
      boc('d1', 'Dame tu llave', 190, 345, 240), boc('d2', 'Antes la tuya', 610, 345, 240),
    ]),
    rutinas: V.teatro('oficina', [
      rot('call', 'CALL', 300, 180, 180), rot('expr', 'SELECT total(7)', 600, 180, 330, 'verde'), rot('par', 'IN · OUT · INOUT', 385, 262, 320, 'gris'),
      tu(90), { id: 'pro', q: 'funcionaria', x: 340, t: 'Procedimiento' }, { id: 'mesa', o: 'mesa', x: 340, w: 150 }, { id: 'fun', q: 'informatica', x: 640, t: 'Función' },
      boc('alta', 'Tramita el alta', 120, 345, 250), boc('val', 'Te doy un valor', 640, 345, 270),
    ]),
    psm: V.tarjetas([
      { id: 'cur', e: '👉', t: 'Cursor', s: 'fila a fila' }, { id: 'sta', g: '45000', t: 'SQLSTATE', s: '5 caracteres', c: 'amb' },
      { id: 'def', e: '🔑', t: 'Definidor', s: 'o invocador', c: 'verde' }, { id: 'din', e: '💉', t: 'SQL dinámico', s: 'parámetros enlazados', c: 'ko' },
    ], { titulo: 'Dentro de una rutina' }),
    cursor: V.pasos([
      { id: 'dec', e: '📝', t: 'DECLARE' }, { id: 'ope', e: '📂', t: 'OPEN' }, { id: 'fet', e: '👉', t: 'FETCH, en bucle', c: 'verde' }, { id: 'clo', e: '📕', t: 'CLOSE', c: 'gris' },
    ], { titulo: 'El cursor' }),
    dialect: V.tabla(['Motor', 'Pista'], [
      { id: 'my', c: ['MySQL', 'DELIMITER //'] }, { id: 'pg', c: ['PostgreSQL', 'plpgsql y $$'] },
      { id: 'ms', c: ['SQL Server', 'EXEC y @'] }, { id: 'or', c: ['Oracle', '/ tras el bloque'] },
    ], { titulo: 'Dialectos' }),
    alarma: V.teatro('datos', [
      rot('at', 'AT: una vez', 190, 180, 290, 'verde'), rot('ev', 'EVERY: se repite', 590, 180, 350), rot('ide', 'idempotente', 400, 255, 290, 'gris'),
      { id: 'rel', e: '⏰', x: 130, y: 540, s: 150 }, { id: 'evt', q: 'obrera', x: 390, t: 'Evento' }, { id: 'bas', e: '🗑️', x: 640, y: 570, s: 130, t: 'sesiones viejas' },
      boc('hora', '¡Es la hora!', 390, 345, 230),
    ]),
    planif: V.tarjetas([
      { id: 'my', g: 'MySQL', t: 'Event Scheduler' }, { id: 'pg', g: 'PostgreSQL', t: 'pg_cron o externo', c: 'verde' },
      { id: 'ms', g: 'SQL Server', t: 'SQL Server Agent', c: 'amb' }, { id: 'or', g: 'Oracle', t: 'DBMS_SCHEDULER', c: 'gris' },
    ], { titulo: 'Quién lleva el reloj' }),
    guardia: V.teatro('oficina', [
      rot('menos', 'salario − 2000', 170, 170, 300, 'gris'), rot('nada', 'no cambia ninguna fila', 560, 170, 440, 'ko'),
      rot('a0', '2400', 330, 340, 120, 'claro'), rot('p0', '1900', 500, 340, 120, 'claro'), rot('a1', '400', 330, 260, 110, 'verde'), rot('p1', '−100', 500, 260, 120, 'ko'),
      tu(90), { id: 'ana', q: 'persona2', x: 330, t: 'Ana' }, { id: 'pablo', q: 'persona4', x: 500, t: 'Pablo' }, { id: 'dis', q: 'policia', x: 690, t: 'Disparador' },
      boc('alto', '¡Alto!', 690, 345, 170),
    ]),
    audit: V.teatro('oficina', [
      rot('two', '2 filas: 2 veces', 400, 170, 360), rot('m', '2100 → 2200', 330, 330, 220, 'verde'), rot('p', '1900 → 2000', 560, 330, 220, 'verde'),
      tu(90), { id: 'marta', q: 'persona3', x: 330, t: 'Marta' }, { id: 'pablo', q: 'persona4', x: 560, t: 'Pablo' }, { id: 'lib', e: '📒', x: 710, y: 560, s: 110, t: 'auditoría' },
      boc('sube', 'Sube 100', 110, 345, 180),
    ]),
    trigdef: V.tarjetas([
      { id: 'bef', e: '⏪', t: 'BEFORE', s: 'valida o corrige' }, { id: 'aft', e: '⏩', t: 'AFTER', s: 'observa', c: 'verde' }, { id: 'ins', e: '🔁', t: 'INSTEAD OF', s: 'en lugar de', c: 'amb' },
      { id: 'row', e: '🧍', t: 'FOR EACH ROW', s: 'por fila' }, { id: 'sta', e: '📦', t: 'STATEMENT', s: 'por sentencia', c: 'verde' }, { id: 'old', e: '👴', t: 'OLD y NEW', s: 'antes y después', c: 'amb' },
    ], { cols: 3, titulo: 'Disparador' }),
    metodo: V.arbol({ id: 'raiz', t: '¿Quién lo activa?' }, [
      { id: 'm1', t: 'alguien lo llama', l: [{ id: 'h1', t: 'procedimiento' }] },
      { id: 'm2', t: 'una expresión', c: 'verde', l: [{ id: 'h2', t: 'función' }] },
      { id: 'm3', t: 'el reloj', c: 'amb', l: [{ id: 'h3', t: 'evento' }] },
      { id: 'm4', t: 'un cambio', c: 'gris', l: [{ id: 'h4', t: 'disparador' }] },
    ]),
  };
});
