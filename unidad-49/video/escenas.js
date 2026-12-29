// Dibujos del tema 49.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Referencia cruzada: la instrucción arriba y la matriz debajo
  const linea = (id, y, t, c) => G(id, R(60, y, 680, 66, c) + T(400, y + 33, t, 660, 60, { s: 34, c: 'n' }));
  const fila = (id, y, n, a, b) => G(id, R(60, y, 220, 84, 'gris') + T(170, y + 42, n, 200, 60, { s: 36, c: 'n' }) + R(290, y, 220, 84, 'claro') + T(400, y + 42, a, 200, 60, { s: 42, c: 'gordo', f: 'Lit' }) + R(520, y, 220, 84, 'claro') + T(630, y + 42, b, 200, 60, { s: 42, c: 'gordo', f: 'Lit' }));
  const matriz = () => linea('tr', 24, 'TRANSFORM Sum(Importe)', 'amb') + linea('se', 104, 'SELECT Producto … GROUP BY', 'verde') + linea('pv', 184, 'PIVOT Mes', '')
    + G('hd', R(290, 286, 220, 76) + T(400, 324, 'Ene', 200, 60, { s: 38, c: 'n' }) + R(520, 286, 220, 76) + T(630, 324, 'Feb', 200, 60, { s: 38, c: 'n' }))
    + fila('mesas', 378, 'Mesas', '120', '150') + fila('sillas', 478, 'Sillas', '80', '120');

  // La cuadrícula QBE
  const X = [14, 190, 396, 602], W = [166, 196, 196, 184];
  const celda = (i, y, t, c) => R(X[i], y, W[i], 82, c) + T(X[i] + W[i] / 2, y + 41, t, W[i] - 12, 70, { s: 31, c: 'n' });
  const renglon = (id, y, nombre, l, c) => G(id, celda(0, y, nombre, 'gris') + l.map((t, i) => celda(i + 1, y, t, c)).join(''));
  const qbe = () => renglon('campo', 40, 'Campo', ['Nombre', 'Departamento', 'Activo'], '')
    + renglon('orden', 136, 'Orden', ['Ascendente', '', ''], 'claro')
    + renglon('mostrar', 232, 'Mostrar', ['☑', '☑', '☐'], 'claro')
    + renglon('cri', 328, 'Criterios', ['', '"Informática"', 'True'], 'verde')
    + G('o', celda(0, 424, 'O', 'gris') + celda(1, 424, '', 'claro') + celda(2, 424, '"Personal"', 'amb'))
    + G('hueco', celda(3, 424, '', 'ko'))
    + G('tru', celda(3, 424, 'True', 'verde'));

  // La del reto: otra instrucción, sin cifras
  const par = (id, y, n) => G(id, R(60, y, 220, 84, 'gris') + T(170, y + 42, n, 200, 60, { s: 32, c: 'n' }) + R(290, y, 220, 84, 'claro') + T(400, y + 42, 'cuenta', 200, 60, { s: 34 }) + R(520, y, 220, 84, 'claro') + T(630, y + 42, 'cuenta', 200, 60, { s: 34 }));
  const matriz2 = () => linea('tr', 24, 'TRANSFORM Count(*)', 'amb') + linea('se', 104, 'SELECT Provincia … GROUP BY', 'verde') + linea('pv', 184, 'PIVOT Estado', '')
    + G('hd', R(290, 286, 220, 76) + T(400, 324, 'Estado 1', 200, 60, { s: 36, c: 'n' }) + R(520, 286, 220, 76) + T(630, 324, 'Estado 2', 200, 60, { s: 36, c: 'n' }))
    + par('f1', 378, 'Provincia 1') + par('f2', 478, 'Provincia 2');

  return {
    matriz, matriz2, qbe,
    access2: V.teatro('oficina', [
      { id: 'cor', r: '[Fecha inicio]', x: 250, y: 165, w: 350 },
      { id: 'tu', q: 'alumno', x: 150, t: 'Tú' }, { id: 'ac', q: 'informatica', x: 610, t: 'Access' },
      { id: 'q1', b: '¿Fecha inicio?', x: 610, y: 345, w: 290 },
    ]),
    unir: V.codigo([
      { id: 's1', x: 'SELECT Nombre, Provincia FROM A', c: 'verde' }, { id: 'un', x: 'UNION' }, { id: 's2', x: 'SELECT Nombre FROM B', c: 'ko' },
    ], { titulo: 'Dos frente a uno' }),
    // --- Teatro ---
    elena: V.teatro('oficina', [
      { id: 'act', r: 'lista de activos', x: 300, y: 180, w: 340 }, { id: 'tr', r: 'True también en O', x: 300, y: 180, w: 340, c: 'verde' }, { id: 'no', r: 'Activo: No', x: 660, y: 270, w: 230, c: 'ko' },
      { id: 'tu', q: 'alumno', x: 70, t: 'Tú' }, { id: 'ma', q: 'persona2', x: 190, t: 'Marta' }, { id: 'mc', q: 'persona', x: 300, t: 'Marcos' }, { id: 'lu', q: 'funcionario', x: 410, t: 'Luis' }, { id: 'sa', q: 'funcionaria', x: 520, t: 'Sara' }, { id: 'el', q: 'persona3', x: 718, t: 'Elena' },
      { id: 'duda', b: '¿Y esta?', x: 70, y: 345 },
    ]),
    archivo: V.teatro('sala', [
      { id: 'rc', r: 'consulta: la orden', x: 230, y: 165, w: 390 }, { id: 'rt', r: 'tabla: guarda', x: 640, y: 260, w: 290, c: 'verde' },
      { id: 'cab', e: '🗄️', x: 672, y: 595, s: 160, t: 'Tabla' }, { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'ar', q: 'mayor', x: 420, t: 'Archivero' },
      { id: 'nu', e: '📁', x: 555, y: 420, s: 80 }, { id: 'doc', o: 'papel', x: 420, y: 530, z: 1.1 }, { id: 'ped', b: 'Los terminados de 2026', x: 100, y: 345, w: 330 },
    ]),
    recados: V.teatro('oficina', [
      { id: 'ver', r: 'ver: selección', x: 200, y: 160, w: 340, c: 'verde' }, { id: 'med', r: 'medir: totales', x: 600, y: 160, w: 340 },
      { id: 'reo', r: 'cruzar: matriz', x: 200, y: 245, w: 340, c: 'azul' }, { id: 'act', r: 'actuar: acción', x: 600, y: 245, w: 340, c: 'ko' },
      { id: 'tu', q: 'alumno', x: 180, t: 'Tú' }, { id: 'je', q: 'diputada', x: 610, t: 'La jefa' },
      { id: 'bv', b: '¿Qué hay pendiente?', x: 610, y: 345, w: 330 }, { id: 'bm', b: '¿Total por área?', x: 610, y: 345, w: 330 }, { id: 'bx', b: '¿Áreas y trimestres?', x: 610, y: 345, w: 330 }, { id: 'ba', b: '¡Sube ese sueldo!', x: 610, y: 345, w: 330 },
    ]),
    servidor: V.teatro('datos', [
      { id: 'pt', r: 'paso a través', x: 400, y: 150, w: 330 }, { id: 'sl', r: 'solo lectura', x: 620, y: 235, w: 300, c: 'gris' }, { id: 'dd', r: 'CREATE · ALTER · DROP', x: 385, y: 320, w: 470, c: 'verde' },
      { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 690, t: 'SQL Server' }, { id: 'so', o: 'sobre', x: 210, y: 510, z: 1.4 },
    ]),
    access: V.teatro('oficina', [
      { id: 'cor', r: '[Fecha inicial]', x: 250, y: 165, w: 350 }, { id: 'par', r: 'PARAMETERS', x: 610, y: 165, w: 310, c: 'gris' },
      { id: 'tu', q: 'alumno', x: 150, t: 'Tú' }, { id: 'ac', q: 'informatica', x: 610, t: 'Access' },
      { id: 'q1', b: '¿Fecha inicial?', x: 610, y: 345, w: 290 }, { id: 'q2', b: '¿Fecha final?', x: 610, y: 345, w: 290 },
      { id: 'd1', b: '1 de enero', x: 150, y: 345, w: 240 }, { id: 'd2', b: '31 de diciembre', x: 150, y: 345, w: 280 },
    ]),
    foto: V.teatro('oficina', [
      { id: 'into', r: 'SELECT … INTO', x: 210, y: 170, w: 340 }, { id: 'lunes', r: 'copia del lunes', x: 620, y: 290, w: 310, c: 'verde' }, { id: 'mar', r: 'martes: hay más', x: 210, y: 265, w: 340, c: 'gris' },
      { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'cab', e: '🗄️', x: 360, y: 595, s: 150, t: 'Origen' }, { id: 'copia', e: '📄', x: 650, y: 595, s: 140, t: 'Copia' },
      { id: 'cam', e: '📸', x: 525, y: 440, s: 80 }, { id: 'n1', e: '📁', x: 230, y: 420, s: 90 },
    ]),
    ficha: V.teatro('sala', [
      { id: 'del', r: 'DELETE: fila entera', x: 230, y: 165, w: 400, c: 'ko' }, { id: 'upd', r: 'UPDATE: = Null', x: 610, y: 245, w: 320, c: 'verde' },
      { id: 'tu', q: 'alumno', x: 120, t: 'Tú' }, { id: 'us', q: 'persona2', x: 640, t: 'Usuaria' },
      { id: 'fi', e: '🪪', x: 380, y: 595, s: 140, t: 'Su ficha' }, { id: 'tel', e: '📞', x: 380, y: 420, s: 90 }, { id: 'bo', b: 'Borra mi teléfono', x: 640, y: 345, w: 290 },
    ]),
    portero: V.teatro('calle', [
      { id: 'and', r: 'misma fila: And', x: 205, y: 170, w: 370, c: 'verde' }, { id: 'or', r: 'otra fila: Or', x: 600, y: 170, w: 340 },
      { id: 'p1', q: 'persona', x: 70, txt: 'sí', t: 'Madrid' }, { id: 'p2', q: 'persona2', x: 200, txt: 'sí', t: 'Toledo' }, { id: 'p3', q: 'mayor', x: 330, txt: 'no', t: 'Toledo' },
      { id: 'gu', q: 'policia', x: 460, t: 'Filtro' },
    ]),
    montones: V.teatro('oficina', [
      { id: 'w', r: 'WHERE', x: 140, y: 165, w: 220, c: 'ko' }, { id: 'gb', r: 'GROUP BY', x: 400, y: 165, w: 240 }, { id: 'hv', r: 'HAVING > 200', x: 660, y: 165, w: 250, c: 'verde' }, { id: 'hc', r: 'HAVING Count(*) > 2', x: 400, y: 165, w: 420, c: 'verde' },
      { id: 's1', r: 'Informática 250', x: 320, y: 300, w: 270, c: 'verde' }, { id: 's2', r: 'Personal 130', x: 610, y: 300, w: 250, c: 'gris' },
      { id: 'tu', q: 'alumno', x: 80, t: 'Tú' }, { id: 'mesa', o: 'mesa', x: 470, w: 420 },
      { id: 'g1', l: '100', x: 230, y: 480 }, { id: 'g2', l: '150', x: 340, y: 480 }, { id: 'g3', l: '80', x: 450, y: 480 }, { id: 'g4', l: '120 sin pagar', x: 575, y: 480 }, { id: 'g5', l: '50', x: 700, y: 480 },
    ]),
    pedidos: V.teatro('sala', [
      { id: 'in', r: 'INNER: 3 filas', x: 210, y: 165, w: 340, c: 'gris' }, { id: 'lf', r: 'LEFT: 4 filas', x: 600, y: 165, w: 340, c: 'verde' },
      { id: 'an', q: 'persona3', x: 130, pelo: 'mono', ropa: '#2b8a9a', t: 'Ana' }, { id: 'br', q: 'persona4', x: 400, t: 'Bruno' }, { id: 'ca', q: 'persona2', x: 660, cp: '#222222', ropa: '#c2477f', t: 'Carmen' },
      { id: 'p10', l: 'pedido 10', x: 270, y: 245 }, { id: 'p11', l: 'pedido 11', x: 420, y: 245 }, { id: 'p12', l: 'pedido 12', x: 570, y: 245 },
      { id: 'nul', r: 'Null', x: 400, y: 345, w: 150, c: 'ko' },
    ]),
    colas: V.teatro('calle', [
      { id: 'un', r: 'UNION', x: 230, y: 170, w: 240 }, { id: 'ua', r: 'UNION ALL', x: 560, y: 170, w: 300, c: 'verde' },
      { id: 'nac', r: 'Nacionales', x: 140, y: 335, w: 250, c: 'gris' }, { id: 'int', r: 'Internacionales', x: 650, y: 335, w: 280, c: 'gris' },
      { id: 'a1', q: 'persona', x: 80, t: 'Leo' }, { id: 'a2', q: 'persona3', x: 200, t: 'Eva' }, { id: 'b1', q: 'persona3', x: 600, t: 'Eva' }, { id: 'b2', q: 'funcionario', x: 720, t: 'Max' },
    ]),
    // --- Esquemas ---
    cuade: V.tarjetas([
      { id: 'c', g: 'C', t: 'Creación de tabla', s: 'SELECT … INTO' }, { id: 'u', g: 'U', t: 'Actualizar', s: 'UPDATE … SET', c: 'verde' },
      { id: 'a', g: 'A', t: 'Anexar', s: 'INSERT INTO', c: 'amb' }, { id: 'de', g: 'DE', t: 'Eliminar', s: 'DELETE', c: 'ko' },
    ], { titulo: 'Acción: CUADE' }),
    comodines: V.tarjetas([
      { id: 'as', g: '*', t: 'cualquier cadena' }, { id: 'qm', g: '?', t: 'un carácter' }, { id: 'di', g: '#', t: 'un dígito', c: 'verde' },
      { id: 'li', g: '[ ]', t: 'uno de la lista', c: 'verde' }, { id: 'ne', g: '[! ]', t: 'uno de fuera', c: 'verde' }, { id: 'an', g: '% _', t: 'estándar y ANSI-92', c: 'amb' },
    ], { titulo: 'Comodines de Access' }),
    fases: V.pasos([
      { id: 'fr', t: '1 · FROM y JOIN' }, { id: 'wh', t: '2 · WHERE', c: 'ko' }, { id: 'gb', t: '3 · GROUP BY' }, { id: 'hv', t: '4 · HAVING', c: 'ko' }, { id: 'se', t: '5 · SELECT', c: 'verde' }, { id: 'ob', t: '6 · ORDER BY', c: 'verde' },
    ], { titulo: 'FEWEGEHESEO' }),
    traduce: V.tabla(['', 'Access', 'Estándar'], [
      { id: 'com', c: ['Comodines', '* ?', '% _'] }, { id: 'fec', c: ['Fechas', '#…#', "DATE '…'"] }, { id: 'uni', c: ['Unir textos', '&', '||'] },
      { id: 'si', c: ['Condición', 'IIf', 'CASE WHEN'] }, { id: 'nul', c: ['Null', 'Nz', 'COALESCE'] }, { id: 'ref', c: ['Cruzada', 'TRANSFORM', 'no hay'] }, { id: 'full', c: ['Externa total', 'no hay', 'FULL JOIN'] },
    ], { titulo: 'Traductor' }),
  };
});
