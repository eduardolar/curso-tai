// Dibujos del tema 51.
DIBUJOS(V => {
  const { R, T, G } = V;
  const raya = (d, extra = '') => `<path class="hilo" d="${d}"${extra}/>`;
  const guion = ' stroke-dasharray="14 10"';

  // Las seis relaciones del diagrama de clases
  const REL = [['r1', 'Asociación', 'Cliente', 'Pedido'], ['r2', 'Agregación', 'Equipo', 'Jugador'], ['r3', 'Composición', 'Pedido', 'Línea'],
    ['r4', 'Dependencia', 'Informe', 'Exportador'], ['r5', 'Herencia', 'C. Ahorro', 'Cuenta'], ['r6', 'Realización', 'PagoTarjeta', '«Pago»']];
  const punta = y => ({
    r1: raya(`M420 ${y} H610`),
    r2: `<path d="M420 ${y} l24 -14 l24 14 l-24 14Z" style="fill:var(--superficie);stroke:var(--b1);stroke-width:4"/>` + raya(`M468 ${y} H610`),
    r3: `<path d="M420 ${y} l24 -14 l24 14 l-24 14Z" style="fill:var(--b1);stroke:var(--b1);stroke-width:4"/>` + raya(`M468 ${y} H610`),
    r4: raya(`M420 ${y} H606`, guion) + raya(`M590 ${y - 13} L610 ${y} L590 ${y + 13}`),
    r5: raya(`M420 ${y} H584`) + `<path d="M610 ${y} l-28 -17 v34Z" style="fill:var(--superficie);stroke:var(--b1);stroke-width:4"/>`,
    r6: raya(`M420 ${y} H584`, guion) + `<path d="M610 ${y} l-28 -17 v34Z" style="fill:var(--superficie);stroke:var(--b1);stroke-width:4"/>`,
  });
  const simbolos = () => G('esun', R(14, 10, 378, 96, 'verde') + T(203, 58, 'es-un: heredar', 360, 80, { s: 40, c: 'n' }))
    + G('tiene', R(408, 10, 378, 96, 'amb') + T(597, 58, 'tiene-un: componer', 360, 80, { s: 40, c: 'n' }))
    + REL.map(([id, n, a, b], i) => { const y = 162 + i * 84; return G(id, T(16, y, n, 228, 60, { s: 36, c: 'n', a: 'start' }) + R(250, y - 30, 170, 60, 'claro', 8) + T(335, y, a, 160, 54, { s: 30 }) + punta(y)[id] + R(610, y - 30, 180, 60, 'claro', 8) + T(700, y, b, 170, 54, { s: 30 })); }).join('');

  // Una clase en UML: tres zonas, visibilidad y multiplicidad
  const fila = (id, y, s, t, c) => G(id, R(440, y, 346, 70, c, 10) + T(480, y + 35, s, 60, 60, { s: 46, c: 'gordo', f: 'Lit' }) + T(520, y + 35, t, 250, 60, { s: 34, c: 'n', a: 'start' }));
  const clase = () => G('cn', R(30, 30, 370, 80, '', 8) + T(215, 70, 'Cuenta', 350, 70, { s: 46, c: 'n' }))
    + G('ca', R(30, 110, 370, 110, 'claro', 0) + T(215, 145, '− saldo', 350, 44, { s: 34 }) + T(215, 190, '# id', 350, 44, { s: 34 }))
    + G('co', R(30, 220, 370, 110, 'claro', 0) + T(215, 255, '+ ingresar()', 350, 44, { s: 34 }) + T(215, 300, '+ saldo()', 350, 44, { s: 34 }))
    + fila('v1', 30, '+', 'pública', 'verde') + fila('v2', 107, '−', 'privada', 'ko') + fila('v3', 184, '#', 'protegida', 'amb') + fila('v4', 261, '~', 'de paquete', 'gris')
    + G('mul', R(30, 440, 220, 90, '', 8) + T(140, 485, 'Cliente', 200, 70, { s: 40, c: 'n' }) + raya('M250 485 H550') + R(550, 440, 220, 90, '', 8) + T(660, 485, 'Pedido', 200, 70, { s: 40, c: 'n' })
      + T(285, 455, '1', 60, 50, { s: 44, c: 'gordo', f: 'Lit' }) + T(495, 455, '0..*', 110, 50, { s: 44, c: 'gordo', f: 'Lit' }));

  // Diagrama de secuencia
  const flecha = (y, a, b, llena) => { const s = b > a ? -1 : 1; return llena ? `<path d="M${b} ${y} l${22 * s} -12 v24Z" style="fill:var(--b1)"/>` : raya(`M${b + 20 * s} ${y - 12} L${b} ${y} L${b + 20 * s} ${y + 12}`); };
  const secu = () => G('cli', R(90, 14, 220, 70, '', 10) + T(200, 49, 'Cliente', 200, 60, { s: 38, c: 'n' }) + raya('M200 84 V620', guion))
    + G('sis', R(490, 14, 220, 70, '', 10) + T(600, 49, 'Sistema', 200, 60, { s: 38, c: 'n' }) + raya('M600 84 V620', guion))
    + G('tie', raya('M50 110 V590 M36 570 L50 592 L64 570') + T(70, 350, 'tiempo', 120, 40, { s: 30, c: 'suave', a: 'start' }))
    + G('m1', raya('M200 160 H590') + flecha(160, 200, 600, true) + T(400, 134, 'síncrono: espera', 370, 44, { s: 34, c: 'n' }))
    + G('m2', raya('M600 240 H210', guion) + flecha(240, 600, 200) + T(400, 214, 'respuesta', 370, 44, { s: 32 }))
    + G('m3', raya('M200 330 H590') + flecha(330, 200, 600) + T(400, 304, 'asíncrono: sigue', 370, 44, { s: 34, c: 'n' }))
    + G('loop', R(150, 380, 500, 70, 'verde', 10) + T(400, 415, 'loop: repetición', 480, 60, { s: 36, c: 'n' }))
    + G('alt', R(150, 462, 500, 70, 'amb', 10) + T(400, 497, 'alt: alternativas', 480, 60, { s: 36, c: 'n' }))
    + G('opt', R(150, 544, 500, 70, 'gris', 10) + T(400, 579, 'opt: opcional', 480, 60, { s: 36, c: 'n' }));

  return {
    simbolos, clase, secu,
    // --- Teatro ---
    aves: V.teatro('campo', [
      { id: 'ave', r: 'Ave: volar()', x: 500, y: 170, c: 'verde' }, { id: 'lis', r: 'Liskov', x: 400, y: 260 },
      { id: 'err', r: '💥 error', x: 660, y: 270, c: 'ko' },
      { id: 'yo', q: 'alumno', x: 90, t: 'Tú' },
      { id: 'ag', e: '🦅', x: 300, y: 560, s: 100, t: 'Águila' }, { id: 'pa', e: '🦆', x: 460, y: 560, s: 100, t: 'Pato' }, { id: 'pin', e: '🐧', x: 650, y: 560, s: 110, t: 'Pingüino' },
      { id: 'ord', b: '¡A volar!', x: 110, y: 345 }, { id: 'nopin', b: 'Yo no vuelo', de: 'pin', x: 650, y: 420 },
    ]),
    cuentas: V.teatro('sala', [
      { id: 'mol', r: 'clase Cuenta', x: 190, y: 170, c: 'verde' }, { id: 'cons', r: 'constructor', x: 590, y: 170, c: 'gris' },
      { id: 'neg', r: '−5: error', x: 590, y: 260, c: 'ko' }, { id: 'cont', r: 'creadas: 2', x: 400, y: 260 },
      { id: 'g1', e: '🍪', x: 250, y: 320, s: 90 }, { id: 'g2', e: '🍪', x: 400, y: 320, s: 90 }, { id: 'g3', e: '🍪', x: 550, y: 320, s: 90 },
      { id: 'a', q: 'persona', x: 80, t: 'a' }, { id: 'h', e: '🐷', x: 230, y: 565, s: 120 }, { id: 'b', q: 'persona2', x: 390, t: 'b' },
      { id: 'h2', e: '🐷', x: 560, y: 565, s: 120 }, { id: 'c', q: 'persona3', x: 710, t: 'c' },
      { id: 's0', r: '100', x: 230, y: 350, w: 130 }, { id: 's1', r: '125', x: 230, y: 350, w: 130 }, { id: 's2', r: '135', x: 230, y: 350, w: 130 }, { id: 'sc', r: '135', x: 580, y: 350, w: 130 },
    ]),
    animales: V.teatro('campo', [
      { id: 'var', r: 'Animal m', x: 190, y: 170, c: 'gris' }, { id: 'comp', r: 'Quien(m): animal', x: 590, y: 170, w: 380 },
      { id: 'eje', r: 'sobrescritura: al ejecutar', x: 400, y: 260, w: 470, c: 'verde' },
      { id: 'i1', r: 'imprimir(texto)', x: 500, y: 390, w: 400, c: 'claro' }, { id: 'i2', r: 'imprimir(texto, copias)', x: 500, y: 480, w: 440, c: 'claro' },
      { id: 'yo', q: 'informatica', x: 90 }, { id: 'perro', e: '🐕', x: 390, y: 565, s: 150, t: 'es un Perro' },
      { id: 'preg', b: '¿Cómo suenas?', x: 110, y: 345 }, { id: 'guau', b: '¡Guau!', de: 'perro', x: 450, y: 420 },
    ]),
    equipo: V.teatro('campo', [
      { id: 'agr', r: 'agregación ◇', x: 210, y: 170, c: 'verde' }, { id: 'cmp', r: 'composición ◆', x: 600, y: 170 },
      { id: 'vivo', r: 'siguen ahí', x: 210, y: 270, c: 'gris' }, { id: 'borr', r: 'todo borrado', x: 620, y: 270, c: 'ko' },
      { id: 'eq', e: '🏆', x: 210, y: 345, s: 80, t: 'Equipo' },
      { id: 'j1', q: 'persona', x: 150, t: 'Jugador' }, { id: 'j2', q: 'persona3', x: 290, t: 'Jugadora' },
      { id: 'ped', o: 'papel', x: 620, y: 520, z: 1.6, t: 'Pedido' }, { id: 'l1', r: 'línea 1', x: 540, y: 350, w: 150, c: 'claro' }, { id: 'l2', r: 'línea 2', x: 705, y: 350, w: 150, c: 'claro' },
    ]),
    notif: V.teatro('oficina', [
      { id: 'coh', r: 'cohesión alta', x: 200, y: 170, c: 'verde' }, { id: 'aco', r: 'acoplamiento bajo', x: 590, y: 170, c: 'verde' },
      { id: 'abs', r: 'Notificador', x: 620, y: 290, c: 'gris' }, { id: 'new', r: 'new Correo()', x: 260, y: 270, c: 'ko' },
      { id: 'mon', q: 'persona', x: 70 }, { id: 'ped', q: 'obrera', x: 290, t: 'Pedido' },
      { id: 'cor', e: '📧', x: 460, y: 520, s: 70, t: 'Correo' }, { id: 'sms', e: '📱', x: 590, y: 520, s: 70, t: 'SMS' }, { id: 'dob', e: '🎭', x: 720, y: 520, s: 70, t: 'Doble' },
      { id: 'so', o: 'sobre', x: 130, y: 555 }, { id: 'q', b: '¿Y si es SMS?', x: 270, y: 345 },
    ]),
    expediente: V.teatro('oficina', [
      { id: 'obs', r: 'Observer', x: 400, y: 170, c: 'verde' },
      { id: 'fun', q: 'funcionario', x: 110, t: 'Expediente' }, { id: 'u1', q: 'persona2', x: 400, t: 'Correo' }, { id: 'u2', q: 'persona', x: 550, t: 'SMS' }, { id: 'u3', q: 'funcionaria', x: 700, t: 'Panel' },
      { id: 'doc', o: 'papel', x: 190, y: 480 },
      { id: 's1', o: 'sobre', x: 150, y: 330 }, { id: 's2', o: 'sobre', x: 150, y: 330 }, { id: 's3', o: 'sobre', x: 150, y: 330 },
      { id: 'res', b: '¡Resuelto!', x: 130, y: 345 },
    ]),
    mvc: V.teatro('oficina', [
      { id: 'no', r: 'no es GoF', x: 400, y: 160, c: 'gris' },
      { id: 'sal', r: 'saldo 100', x: 680, y: 290, c: 'claro' }, { id: 'fin', r: 'saldo 70', x: 680, y: 290, c: 'verde' },
      { id: 'mal', r: 'saldo insuficiente', x: 330, y: 220, w: 350, c: 'ko' },
      { id: 'yo', q: 'alumno', x: 80, t: 'Tú' }, { id: 'con', q: 'funcionario', x: 310, t: 'Controlador' }, { id: 'vis', o: 'portatil', x: 500, z: 1.2, t: 'Vista' }, { id: 'mod', o: 'servidor', x: 700, t: 'Modelo' },
      { id: 'so', o: 'sobre', x: 160, y: 440 },
      { id: 'o1', b: 'Retira 30', x: 100, y: 345 }, { id: 'o2', b: 'Retira 100', x: 100, y: 345 },
    ]),
    cajero: V.teatro('calle', [
      { id: 'pin', r: 'Identificar con PIN', x: 220, y: 160, w: 370, c: 'claro' }, { id: 'imp', r: 'Imprimir justificante', x: 600, y: 160, w: 370, c: 'claro' },
      { id: 'ret', r: 'Retirar dinero', x: 400, y: 260, c: 'verde' },
      { id: 'inc', r: '«include»', x: 372, y: 350 }, { id: 'ext', r: '«extend»', x: 625, y: 350, c: 'gris' }, { id: 'act', r: 'actor', x: 90, y: 238, w: 130, c: 'gris' },
      { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'atm', e: '🏧', x: 660, y: 565, s: 160, t: 'Cajero' },
      { id: 'tick', b: '¿Y el papel?', x: 100, y: 345 },
    ]),
    // --- Esquemas ---
    ideas: V.tarjetas([
      { id: 'abs', e: '📺', t: 'Abstracción', s: 'lo esencial' }, { id: 'enc', e: '🏧', t: 'Encapsulación', s: 'controla el acceso' },
      { id: 'mod', e: '🚗', t: 'Modularidad', s: 'piezas' }, { id: 'pol', e: '▶️', t: 'Polimorfismo', s: 'según el objeto' },
    ], { titulo: 'Cuatro ideas' }),
    tipos: V.tabla(['', 'Abstracta', 'Interfaz'], [
      { id: 'ins', c: ['¿Objetos?', 'no', 'no'] }, { id: 'cod', c: ['Código hecho', 'sí', 'no'] }, { id: 'atr', c: ['Atributos de instancia', 'sí', 'no'] },
      { id: 'cua', c: ['Java y C#', 'solo una', 'varias'] }, { id: 'pal', c: ['En Java', 'extends', 'implements'] }, { id: 'fin', c: ['final class', 'sin hijas', '—'] }, { id: 'cpp', c: ['C++', 'varias clases', '—'] },
    ], { titulo: 'Dos moldes a medias' }),
    solid: V.tarjetas([
      { id: 's', g: 'S', t: 'Responsabilidad única' }, { id: 'o', g: 'O', t: 'Abierto/cerrado' },
      { id: 'l', g: 'L', t: 'Sustitución de Liskov' }, { id: 'i', g: 'I', t: 'Segregación de interfaces' },
      { id: 'd', g: 'D', t: 'Inversión de dependencias' },
    ], { cols: 2, titulo: 'SOLID' }),
    pros: V.columnas([
      { id: 'si', t: '👍 Puede', c: 'verde', l: [{ id: 'p1', t: 'Reutilizar' }, { id: 'p2', t: 'Localizar cambios' }, { id: 'p3', t: 'Probar por piezas' }] },
      { id: 'no', t: '👎 Riesgo', c: 'ko', l: [{ id: 'n1', t: 'Herencias profundas' }, { id: 'n2', t: 'Alias y efectos laterales' }, { id: 'n3', t: 'Sobreingeniería' }] },
    ], { titulo: 'Potencial, no automático' }),
    familias: V.arbol({ id: 'raiz', t: 'GoF: 23' }, [
      { id: 'cre', t: 'Creacionales', l: [{ id: 'n5', t: '5' }, { id: 'd1', t: 'crear' }] },
      { id: 'est', t: 'Estructurales', c: 'amb', l: [{ id: 'n7', t: '7' }, { id: 'd2', t: 'combinar' }] },
      { id: 'com', t: 'De comportamiento', c: 'verde', l: [{ id: 'n11', t: '11' }, { id: 'd3', t: 'repartir tareas' }] },
    ]),
    crea: V.tarjetas([
      { id: 'fm', e: '🏭', t: 'Factory Method', s: 'decide la subclase' }, { id: 'af', e: '🪑', t: 'Abstract Factory', s: 'familias' },
      { id: 'bu', e: '🧱', t: 'Builder', s: 'paso a paso' }, { id: 'pr', e: '🐑', t: 'Prototype', s: 'clona' },
      { id: 'si', e: '👑', t: 'Singleton', s: 'uno solo', c: 'amb' },
    ], { cols: 2, titulo: 'Creacionales: 5' }),
    estru: V.tarjetas([
      { id: 'ad', e: '🔌', t: 'Adapter', s: 'traduce' }, { id: 'fa', e: '🛎️', t: 'Facade', s: 'simplifica' }, { id: 'co', e: '🌳', t: 'Composite', s: 'árbol' },
      { id: 'br', e: '🌉', t: 'Bridge', s: 'separa' }, { id: 'de', e: '🎀', t: 'Decorator', s: 'añade', c: 'verde' }, { id: 'px', e: '💂', t: 'Proxy', s: 'controla', c: 'amb' },
      { id: 'fl', e: '🪶', t: 'Flyweight', s: 'comparte' },
    ], { cols: 3, titulo: 'Estructurales: 7' }),
    comp: V.tarjetas([
      { id: 'cha', e: '⛓️', t: 'Chain of Resp.' }, { id: 'cmd', e: '🧾', t: 'Command' }, { id: 'int', e: '🔤', t: 'Interpreter' },
      { id: 'ite', e: '👉', t: 'Iterator' }, { id: 'med', e: '☎️', t: 'Mediator' }, { id: 'mem', e: '💾', t: 'Memento' },
      { id: 'obs', e: '📣', t: 'Observer', c: 'verde' }, { id: 'sta', e: '🚦', t: 'State', c: 'amb' }, { id: 'str', e: '♟️', t: 'Strategy', c: 'amb' },
      { id: 'tem', e: '📋', t: 'Template Method' }, { id: 'vis', e: '🧳', t: 'Visitor' },
    ], { cols: 3, titulo: 'De comportamiento: 11' }),
    uml: V.arbol({ id: 'raiz', t: 'UML 2.x: 14' }, [
      { id: 'est', t: 'Estructura: 7', l: [{ id: 'cla', t: 'clases y objetos' }, { id: 'des', t: 'despliegue' }, { id: 'paq', t: 'paquetes, perfil…' }] },
      { id: 'com', t: 'Comportamiento: 7', c: 'verde', l: [{ id: 'cu', t: 'casos de uso' }, { id: 'act', t: 'actividad, estados' }, { id: 'inx', t: '4 de interacción' }] },
    ]),
  };
});
