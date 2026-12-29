// Dibujos del tema 44.
DIBUJOS(V => {
  const { R, T, G } = V;

  // La tabla EMPLEADO, por columnas, con sus etiquetas
  const emp = () => {
    const cols = [['cdni', 14, 215, 'dni', ['11111111A', '22222222B', '33333333C']], ['cem', 233, 245, 'email', ['ana@org.es', 'luis@org.es', 'eva@org.es']], ['cnom', 482, 175, 'nombre', ['Ana Gil', 'Luis Paz', 'Eva Sanz']], ['cdep', 661, 125, 'dept_id', ['10', '10', '20']]];
    const chip = (id, x, y, w, t, c) => G(id, R(x, y, w, 76, c, 14) + T(x + w / 2, y + 38, t, w - 16, 68, { s: 36, c: 'n' }));
    return G('rel', T(400, 50, 'EMPLEADO', 500, 60, { s: 48, c: 'gordo', f: 'Lit' }))
      + cols.map(([id, x, w, h, f]) => G(id, R(x, 96, w, 68, 'amb', 8) + T(x + w / 2, 130, h, w - 10, 56, { s: 34, c: 'n' }) + f.map((v, i) => R(x, 170 + i * 74, w, 68, 'claro', 8) + T(x + w / 2, 204 + i * 74, v, w - 12, 56, { s: 30 })).join(''))).join('')
      + G('tup', `<rect x="10" y="240" width="780" height="76" rx="12" fill="none" stroke="#e0662f" stroke-width="7"/>`)
      + chip('gra', 14, 420, 376, 'grado: 4', 'verde') + chip('car', 410, 420, 376, 'cardinalidad: 3', 'verde')
      + chip('sk', 14, 420 + 100, 376, 'dni + nombre: super', 'gris') + chip('cand', 410, 520, 376, 'dni, email: candidatas', 'azul')
      + chip('pk', 14, 420, 246, 'primaria', 'amb') + chip('alt', 277, 420, 246, 'alternativa', 'azul') + chip('fk', 540, 420, 246, 'ajena', 'verde');
  };

  // Selección (filas) y proyección (columnas)
  const filtro = () => {
    const F = [['Ana', '1800', 'Madrid'], ['Luis', '2100', 'Madrid'], ['Eva', '1900', 'Sevilla'], ['Raúl', '2500', 'Madrid']];
    const fila = (i, v, c) => [0, 1, 2].map(k => R(14 + k * 260, 170 + i * 76, 252, 68, c, 8) + T(140 + k * 260, 204 + i * 76, v[k], 236, 56, { s: 34 })).join('');
    return G('cab', ['nombre', 'salario', 'ciudad'].map((t, k) => R(14 + k * 260, 96, 252, 66, 'amb', 8) + T(140 + k * 260, 129, t, 236, 56, { s: 34, c: 'n' })).join(''))
      + G('f1', fila(0, F[0], 'claro')) + G('f2', fila(1, F[1], 'claro')) + G('f3', fila(2, F[2], 'claro')) + G('f4', fila(3, F[3], 'claro'))
      + G('fuera', `<rect x="10" y="318" width="780" height="76" rx="10" fill="#e0432f40" stroke="#c5352a" stroke-width="7"/><path d="M24 356 H776" stroke="#c5352a" stroke-width="7"/>`)
      + G('col', `<rect x="10" y="90" width="260" height="382" rx="12" fill="none" stroke="#2f9e62" stroke-width="8"/>`)
      + G('sel', R(14, 500, 376, 110, 'azul') + T(202, 555, 'σ selección: filas', 350, 90, { s: 38, c: 'n' }))
      + G('pro', R(410, 500, 376, 110, 'verde') + T(598, 555, 'π proyección: columnas', 350, 90, { s: 36, c: 'n' }));
  };

  // Una semana de copias: incrementales en cadena y diferenciales acumulados
  const copias = () => {
    const dia = ['Dom', 'Lun', 'Mar', 'Mié'];
    const caja = (id, x, y, w, t, c) => G(id, R(x, y, w, 92, c, 12) + T(x + w / 2, y + 46, t, w - 10, 80, { s: 34, c: 'n' }));
    return G('dias', dia.map((d, i) => T(108 + i * 195, 40, d, 180, 50, { s: 38, c: 'n' })).join(''))
      + G('ti', T(400, 112, 'incrementales', 500, 46, { s: 34, c: 'suave' }))
      + caja('c1', 20, 145, 176, 'completa', 'amb') + caja('i1', 215, 145, 176, 'lunes', 'azul') + caja('i2', 410, 145, 176, 'martes', 'azul') + caja('i3', 605, 145, 176, 'miércoles', 'azul')
      + G('td', T(400, 292, 'diferenciales', 500, 46, { s: 34, c: 'suave' }))
      + caja('c2', 20, 325, 176, 'completa', 'amb') + caja('d1', 215, 325, 176, '1 día', 'verde') + caja('d2', 410, 325, 176, '2 días', 'verde') + caja('d3', 605, 325, 176, '3 días', 'verde')
      + G('falla', R(20, 440, 760, 76, 'ko', 14) + T(400, 478, 'El disco falla el jueves', 730, 64, { s: 40, c: 'n' }))
      + G('tres', R(20, 534, 760, 90, 'gris', 14) + T(400, 579, '3 copias · 2 soportes · 1 fuera', 730, 76, { s: 40, c: 'n' }));
  };

  // Los datos de los retos con números
  const ficha = (id, y, t, c) => G(id, R(60, y, 680, 130, c, 18) + T(400, y + 65, t, 650, 110, { s: 50, c: 'n' }));
  const cuentas = () => ficha('gc', 250, '5 columnas · 9 filas', 'amb')
    + ficha('r1', 80, 'R: 2 columnas, 3 filas', 'azul') + ficha('s1', 240, 'S: 3 columnas, 4 filas', 'azul') + ficha('rs', 440, 'R × S: 5 columnas, 12 filas', 'verde')
    + ficha('ab', 80, 'R(A, B) · candidata: A', 'amb') + ficha('k1', 260, '{A}', 'verde') + ficha('k2', 420, '{A, B}', 'verde')
    + ficha('m1', 150, 'R: 3 tuplas · S: 6 tuplas', 'azul') + ficha('m2', 350, '3 × 6 = 18', 'verde');

  return {
    emp, filtro, copias, cuentas,
    // --- Teatro ---
    cocina: V.teatro('sala', [
      { id: 'como', r: 'decide el cómo', x: 390, y: 200 }, { id: 'pu', o: 'puerta', x: 575, t: 'Cocina' }, { id: 'disco', o: 'servidor', x: 710, t: 'Disco' },
      { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sg', q: 'funcionaria', x: 370, t: 'SGBD' },
      { id: 'com', o: 'papel', x: 190, y: 520 }, { id: 'b1', b: 'Los de Madrid', x: 100, y: 345, w: 270 }, { id: 'b2', b: '¡Voy!', x: 370, y: 345 },
    ]),
    ficheros: V.teatro('oficina', [
      { id: 'd1', r: 'calle nueva', x: 230, y: 165, c: 'verde' }, { id: 'd2', r: 'calle vieja', x: 560, y: 165, c: 'ko' },
      { id: 'neg', r: 'edad: −5', x: 230, y: 255, c: 'ko' }, { id: 'fan', r: 'cliente fantasma', x: 560, y: 255, w: 340, c: 'ko' },
      { id: 'ma', q: 'persona2', x: 85, t: 'Marta' }, { id: 'nom', q: 'funcionario', x: 290, t: 'Nóminas' }, { id: 'per', q: 'diputada', x: 480, t: 'Personal' }, { id: 'bec', q: 'persona4', x: 705, t: 'Becario' },
      { id: 'sue', e: '💶', x: 592, y: 520, s: 60 },
      { id: 'm1', b: '¡Me mudé!', x: 85, y: 345 }, { id: 'm2', b: '¿Y esos sueldos?', x: 690, y: 345, w: 290 },
    ]),
    cambios: V.teatro('oficina', [
      { id: 'fis', r: 'física', x: 190, y: 160, w: 260, c: 'verde' }, { id: 'log', r: 'lógica', x: 560, y: 160, w: 260, c: 'verde' },
      { id: 'idx', r: 'índice nuevo', x: 190, y: 255 }, { id: 'col', r: 'columna nueva', x: 560, y: 255 }, { id: 'dos', r: '1 tabla → 2 tablas', x: 500, y: 255, w: 400 },
      { id: 'srv', o: 'servidor', x: 90, t: 'Disco' }, { id: 'adm', q: 'informatica', x: 280, t: 'Admin' }, { id: 'yo', q: 'alumno', x: 690, t: 'Tú' },
      { id: 'app', o: 'portatil', x: 520, y: 540, t: 'Tu app' }, { id: 'ok', b: 'Sigue igual', x: 690, y: 345 },
    ]),
    guardia: V.teatro('oficina', [
      { id: 'rech', r: 'rechazar', x: 135, y: 160 }, { id: 'casc', r: 'cascada', x: 385, y: 160 }, { id: 'nul', r: 'poner NULL', x: 650, y: 160 },
      { id: 'd99', r: 'dept_id = 99', x: 160, y: 255 }, { id: 'no', r: 'no existe', x: 640, y: 255, c: 'ko' },
      { id: 'mu', o: 'muro', x: 260, z: .55 }, { id: 'dep', o: 'edificio', x: 690, t: 'Departamento' }, { id: 'emp', q: 'diputado', x: 90, t: 'Empleado' }, { id: 'sg', q: 'funcionaria', x: 390, t: 'SGBD' },
      { id: 'b', b: 'Así no pasas', x: 390, y: 345, w: 260 },
    ]),
    atajo: V.teatro('datos', [
      { id: 'r12', r: 'no subversión', x: 210, y: 170 }, { id: 'r11', r: 'distribución', x: 600, y: 170, c: 'verde' },
      { id: 's1', o: 'servidor', x: 485, z: .9, t: 'Datos' }, { id: 's2', o: 'servidor', x: 612, z: .9 }, { id: 's3', o: 'servidor', x: 735, z: .9 },
      { id: 'mu', o: 'muro', x: 215, z: .55 },
      { id: 'hk', q: 'hacker', x: 80, t: 'Atajo' }, { id: 'sg', q: 'funcionaria', x: 350, t: 'SGBD' },
      { id: 'bh', b: 'Fila a fila', x: 80, y: 345 }, { id: 'bs', b: '¡Por ahí no!', x: 350, y: 345 },
    ]),
    banco: V.teatro('sala', [
      { id: 'ra', r: '−100 €', x: 285, y: 170, c: 'ko' }, { id: 'rb', r: '+100 €', x: 505, y: 170, c: 'verde' },
      { id: 'com', r: 'COMMIT', x: 395, y: 265, c: 'verde' }, { id: 'rol', r: 'ROLLBACK', x: 395, y: 265, c: 'ko' }, { id: 'sav', r: 'SAVEPOINT', x: 645, y: 265 },
      { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sg', q: 'funcionaria', x: 685, t: 'SGBD' },
      { id: 'ca', e: '🏦', x: 285, y: 540, s: 110, t: 'Cuenta A' }, { id: 'cb', e: '🏦', x: 505, y: 540, s: 110, t: 'Cuenta B' },
      { id: 'bi', e: '💶', x: 285, y: 420, s: 80 }, { id: 'luz', e: '⚡', x: 400, y: 345, s: 90 }, { id: 'du', b: '¿Y mis 100 €?', x: 90, y: 345, w: 270 },
    ]),
    saldo: V.teatro('oficina', [
      { id: 'sin', r: 'sin confirmar', x: 215, y: 165, c: 'ko' }, { id: 'com', r: 'COMMIT', x: 640, y: 165, c: 'verde' },
      { id: 'v5', r: '500 €', x: 280, y: 255 }, { id: 'v4', r: '400 €', x: 520, y: 255 },
      { id: 'n12', r: '12 filas', x: 280, y: 255 }, { id: 'n13', r: '13 filas', x: 520, y: 255 },
      { id: 'ana', q: 'persona3', x: 110, t: 'Ana' }, { id: 'luis', q: 'persona', x: 690, t: 'Luis' },
      { id: 'cta', e: '🏦', x: 400, y: 540, s: 120, t: 'Saldo' }, { id: 'nue', q: 'diputado', x: 400, t: 'Fila nueva' },
      { id: 'a1', b: 'Veo 500', x: 110, y: 345 }, { id: 'l1', b: 'Lo cambio', x: 690, y: 345 }, { id: 'a2', b: '¿Ahora 400?', x: 110, y: 345, w: 250 },
    ]),
    cruce: V.teatro('calle', [
      { id: 'rs', r: 'S: leer', x: 225, y: 160, c: 'verde' }, { id: 'rx', r: 'X: escribir', x: 575, y: 160, c: 'ko' },
      { id: 'fa', r: 'tiene la A', x: 135, y: 255 }, { id: 'fb', r: 'tiene la B', x: 665, y: 255 },
      { id: 'ana', q: 'persona3', x: 110, t: 'Ana' }, { id: 'sg', q: 'funcionaria', x: 400, t: 'SGBD' }, { id: 'luis', q: 'persona', x: 690, t: 'Luis' },
      { id: 'b1', b: 'Dame la B', x: 110, y: 345 }, { id: 'b2', b: 'Dame la A', x: 690, y: 345 },
      { id: 'cic', e: '🔁', x: 400, y: 340, s: 110 }, { id: 'vic', r: 'víctima', x: 665, y: 345, c: 'ko' },
    ]),
    caida: V.teatro('datos', [
      { id: 'wal', r: 'primero el log', x: 400, y: 160 }, { id: 't1', r: 'T1: confirmada', x: 200, y: 160, c: 'verde' }, { id: 't2', r: 'T2: activa', x: 600, y: 160, c: 'ko' },
      { id: 'f1', r: '1 análisis', x: 140, y: 265 }, { id: 'f2', r: '2 rehacer', x: 400, y: 265, c: 'verde' }, { id: 'f3', r: '3 deshacer', x: 660, y: 265, c: 'ko' },
      { id: 'dis', o: 'servidor', x: 670, t: 'Disco' }, { id: 'ge', q: 'obrera', x: 130, t: 'Recuperación' },
      { id: 'lg', e: '📒', x: 400, y: 540, s: 120, t: 'Log' }, { id: 'luz', e: '⚡', x: 540, y: 410, s: 110 }, { id: 'chk', e: '🚩', x: 400, y: 390, s: 90 },
    ]),
    borrado: V.teatro('oficina', [
      { id: 'h5', r: '10:05 borrada', x: 190, y: 165, c: 'ko' }, { id: 'h4', r: 'volver a 10:04', x: 590, y: 165, c: 'verde' },
      { id: 'base', r: 'copia base', x: 230, y: 260 }, { id: 'arch', r: 'WAL archivado', x: 560, y: 260 },
      { id: 'rpo', r: 'RPO: datos', x: 230, y: 165 }, { id: 'rto', r: 'RTO: tiempo', x: 570, y: 165, c: 'gris' },
      { id: 'al', q: 'diputado', x: 110, t: 'Alguien' }, { id: 'yo', q: 'alumno', x: 690, t: 'Tú' },
      { id: 'tab', e: '📋', x: 400, y: 540, s: 130, t: 'Tabla' }, { id: 'ups', b: '¡Uy!', x: 110, y: 345 }, { id: 'rb', b: '¿ROLLBACK?', x: 690, y: 345, w: 250 },
      { id: 'pitr', r: 'PITR', x: 400, y: 360, w: 180, c: 'verde' },
    ]),
    consulta: V.teatro('oficina', [
      { id: 'p1', r: 'toda la tabla', x: 215, y: 165 }, { id: 'p2', r: 'con índice', x: 575, y: 165 }, { id: 'ig', r: 'mismo resultado', x: 400, y: 255, c: 'verde' },
      { id: 'yo', q: 'alumno', x: 85, t: 'Tú' }, { id: 'an', q: 'funcionario', x: 300, t: 'Analizador' }, { id: 'op', q: 'obrera', x: 500, t: 'Optimizador' },
      { id: 'dic', e: '📚', x: 700, y: 540, s: 110, t: 'Diccionario' },
      { id: 'q', b: 'Mi consulta', x: 85, y: 345 }, { id: 'no', b: 'No existe', x: 300, y: 345 }, { id: 'bar', b: 'El más barato', x: 500, y: 345, w: 280 },
    ]),
    // --- Esquemas ---
    problemas: V.tarjetas([
      { id: 'rep', e: '👯', t: 'copias distintas', s: 'fuente única' }, { id: 'prog', e: '⌨️', t: 'programar', s: 'SQL' }, { id: 'form', e: '🧩', t: 'formatos', s: 'un esquema' },
      { id: 'abs', e: '🤪', t: 'datos absurdos', s: 'integridad' }, { id: 'med', e: '✂️', t: 'a medias', s: 'ACID' }, { id: 'pis', e: '🥊', t: 'se pisan', s: 'concurrencia' },
      { id: 'ver', e: '👀', t: 'todos ven', s: 'permisos' },
    ], { cols: 3, titulo: 'Con ficheros sueltos' }),
    niveles: V.capas([
      { id: 'ext', t: 'Externo', s: 'lo que ve cada uno', c: 'verde' },
      { id: 'con', t: 'Conceptual', s: 'todo, en un esquema' },
      { id: 'int', t: 'Interno', s: 'cómo se guarda en disco', c: 'amb' },
    ], { titulo: 'ANSI/SPARC · 1975' }),
    codd: V.tarjetas([
      { id: 'gua', g: '1–4', t: 'guardar y encontrar' }, { id: 'man', g: '5–7', t: 'manejar' },
      { id: 'ind', g: '8–11', t: 'independencias', c: 'verde' }, { id: 'pro', g: '12', t: 'no subversión', c: 'ko' },
      { id: 'cero', g: '0', t: 'todo relacional', c: 'amb' }, { id: 'vis', g: '6', t: 'actualizar vistas', c: 'gris' },
    ], { cols: 2, titulo: 'Reglas de Codd' }),
    ops: V.columnas([
      { id: 'fu', t: 'Fundamentales', l: [{ id: 'sel', t: 'σ selección' }, { id: 'pro', t: 'π proyección' }, { id: 'uni', t: '∪ unión' }, { id: 'dif', t: '− diferencia' }, { id: 'pc', t: '× producto' }] },
      { id: 'de', t: 'Derivadas', c: 'verde', l: [{ id: 'int', t: '∩ intersección' }, { id: 'joi', t: '⨝ joins' }, { id: 'div', t: '÷ división' }, { id: 'semi', t: '⋉ semi-join' }, { id: 'anti', t: '▷ anti-join' }] },
    ]),
    acid: V.letras([
      { id: 'a', g: 'A', t: 'Atomicidad', s: 'todo o nada' }, { id: 'c', g: 'C', t: 'Consistencia', s: 'cumple reglas' },
      { id: 'i', g: 'I', t: 'Aislamiento', s: 'sin interferencias' }, { id: 'd', g: 'D', t: 'Durabilidad', s: 'sobrevive' },
    ], { titulo: 'ACID' }),
    aisl: V.tabla(['Nivel', 'Sucia', 'No repet.', 'Fantasma'], [
      { id: 'ru', c: ['READ UNCOMMITTED', 'sí', 'sí', 'sí'] }, { id: 'rc', c: ['READ COMMITTED', 'no', 'sí', 'sí'] },
      { id: 'rr', c: ['REPEATABLE READ', 'no', 'no', 'sí'] }, { id: 'se', c: ['SERIALIZABLE', 'no', 'no', 'no'] },
    ], { titulo: '¿Qué puede pasar?' }),
    piezas: V.red([
      { id: 'cons', x: 130, y: 140, e: '❓', t: 'Consulta' }, { id: 'ana', x: 400, y: 140, e: '🔎', t: 'Analizador' }, { id: 'opt', x: 670, y: 140, e: '🧮', t: 'Optimizador' },
      { id: 'eje', x: 670, y: 340, e: '⚙️', t: 'Ejecutor' }, { id: 'alm', x: 400, y: 340, e: '🗃️', t: 'Almacén' }, { id: 'dis', x: 130, y: 340, e: '💽', t: 'Disco' },
      { id: 'dic', x: 200, y: 540, e: '📚', t: 'Diccionario', w: 260, c: 'amb' }, { id: 'tra', x: 590, y: 540, e: '🛡️', t: 'Transacciones', w: 300, c: 'verde' },
    ], [
      { id: 'e1', a: 'cons', b: 'ana', flecha: 1 }, { id: 'e2', a: 'ana', b: 'opt', flecha: 1 }, { id: 'e3', a: 'opt', b: 'eje', flecha: 1 }, { id: 'e4', a: 'eje', b: 'alm', flecha: 1 }, { id: 'e5', a: 'alm', b: 'dis', flecha: 1 },
    ]),
  };
});
