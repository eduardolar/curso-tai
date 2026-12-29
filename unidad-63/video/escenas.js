// Dibujos del tema 63.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Reloj de los tres enlaces: mensaje entero frente a trocitos (misma escala en los dos)
  const ejes = (t, x0, s, y) => [0, 1, 2, 3].map(k => k < 3 ? T(70, y + k * 46 + 20, 'enlace ' + (k + 1), 120, 40, { s: 28, c: 'suave' }) : '').join('') + T(400, y - 30, t, 760, 50, { s: 36, c: 'n' });
  const enlaces = y => [0, 1, 2].map(k => T(70, y + k * 50 + 21, 'enlace ' + (k + 1), 120, 40, { s: 28, c: 'suave' })).join('');
  const bloques = (y, id) => [0, 1, 2].map(k => G(id + (k + 1), R(140 + k * 208, y + k * 50, 204, 42, 'ko', 8) + T(242 + k * 208, y + k * 50 + 21, '4 s', 190, 38, { s: 30, c: 'n' }))).join('');
  const trozos = (y, n, id) => [0, 1, 2].map(k => G(id + (k + 1), Array.from({ length: n }, (_, i) => R(140 + (i + k) * 26, y + k * 50, 23, 42, 'verde', 4)).join(''))).join('');
  const tiempos = () => G('ent', T(400, 36, 'Entero: 8 Mbit', 760, 50, { s: 36, c: 'n' }) + enlaces(80)) + bloques(80, 'b')
    + G('t12', T(680, 258, '12 s', 180, 70, { s: 56, c: 'gordo', f: 'Lit' }))
    + G('tro', T(400, 350, '8 trozos de 1 Mbit', 760, 50, { s: 36, c: 'n' }) + enlaces(400)) + trozos(400, 8, 'p')
    + G('t5', T(500, 590, '5 s', 180, 70, { s: 56, c: 'gordo', f: 'Lit' }));
  const cuatro = () => G('tro', T(400, 80, '4 trozos de 1 Mbit', 760, 60, { s: 44, c: 'n' }) + enlaces(190)) + trozos(190, 4, 'p')
    + G('for', R(100, 380, 600, 96, 'amb') + T(400, 428, '(4 + 3 − 1) × 0,5', 560, 80, { s: 52, c: 'n' }))
    + G('tres', T(400, 560, '3 s', 300, 100, { s: 96, c: 'gordo', f: 'Lit' }));

  // Serie frente a paralelo
  const bit = (x, y, t) => R(x, y, 54, 54, 'claro', 10) + T(x + 27, y + 27, t, 50, 50, { s: 36, c: 'n' });
  const hilos = () => G('ser', T(400, 40, 'Serie: un hilo', 700, 50, { s: 38, c: 'n' }) + '<path class="hilo" d="M60 120 H740"/>' + ['1', '0', '1', '1', '0'].map((t, i) => bit(130 + i * 110, 93, t)).join(''))
    + G('par', T(400, 232, 'Paralelo: varios hilos', 700, 50, { s: 38, c: 'n' }) + [0, 1, 2, 3].map(k => `<path class="hilo" d="M60 ${305 + k * 70} H740"/>`).join(''))
    + G('lle', [[520, '1'], [430, '0'], [600, '1'], [470, '1']].map(([x, t], k) => bit(x, 278 + k * 70, t)).join(''))
    + G('skew', R(190, 560, 420, 70, 'ko') + T(400, 595, 'desfase: skew', 390, 60, { s: 40, c: 'n' }));
  // Formato 8N1: 10 bits por carácter
  const ocho = () => G('tit', T(400, 90, '8N1', 400, 100, { s: 90, c: 'gordo', f: 'Lit' }))
    + G('ini', R(18, 210, 70, 130, 'amb', 8) + T(53, 275, 'I', 60, 60, { s: 44, c: 'n' }) + T(70, 375, 'inicio', 130, 40, { s: 30 }))
    + G('dat', [0, 1, 2, 3, 4, 5, 6, 7].map(i => R(94 + i * 77, 210, 71, 130, 'verde', 8) + T(129 + i * 77, 275, 'D', 60, 60, { s: 40, c: 'n' })).join('') + T(400, 375, '8 datos', 300, 40, { s: 32 }))
    + G('fin', R(712, 210, 70, 130, 'amb', 8) + T(747, 275, 'P', 60, 60, { s: 44, c: 'n' }) + T(728, 375, 'parada', 130, 40, { s: 30 }))
    + G('diez', R(60, 440, 320, 110) + T(220, 495, '10 bits', 300, 90, { s: 60, c: 'n' }))
    + G('pct', R(420, 440, 320, 110, 'verde') + T(580, 495, '80 % útil', 300, 90, { s: 56, c: 'n' }));

  const P = (id, x, y, e, t, c, w) => ({ id, x, y, e, t, c, ...(w && { w }) });
  const E = (id, a, b) => ({ id, a, b });
  const todos = (ids) => ids.flatMap((a, i) => ids.slice(i + 1).map(b => E('l' + a + b, a, b)));

  return {
    hilos, ocho, tiempos, cuatro,
    // --- Teatro ---
    reto: V.teatro('calle', [
      { id: 'en', r: '3 enlaces de 2 Mbit/s', x: 400, y: 100, c: 'gris' }, { id: 't12', r: '12 s', x: 210, y: 210, c: 'ko' }, { id: 't5', r: '5 s', x: 590, y: 210, c: 'verde' }, { id: 'msg', r: '8 Mbit', x: 400, y: 310 },
      { id: 'yo', q: 'alumno', x: 75, t: 'Tú' }, { id: 'n1', o: 'servidor', x: 310, z: .8 }, { id: 'n2', o: 'servidor', x: 500, z: .8 }, { id: 'de', q: 'persona2', x: 725, t: 'Destino' },
      { id: 'so', o: 'sobre', x: 175, y: 480, z: .9 },
    ]),
    campus: V.teatro('campo', [
      { id: 'dist', r: '600 m', x: 400, y: 190 }, { id: 'lan', r: 'LAN: campus', x: 400, y: 100, c: 'verde' },
      { id: 'a', o: 'edificio', x: 130, t: 'Edificio A' }, { id: 'b', o: 'edificio', x: 670, t: 'Edificio B' }, { id: 'yo', q: 'alumno', x: 300, t: 'Tú' },
      { id: 'so', o: 'sobre', x: 390, y: 450 },
    ]),
    sentido: V.teatro('sala', [
      { id: 'sim', r: 'simplex', x: 400, y: 130, c: 'gris' }, { id: 'hd', r: 'half-duplex', x: 400, y: 215 }, { id: 'fd', r: 'full-duplex', x: 400, y: 300, c: 'verde' },
      { id: 'a', q: 'persona', x: 100, t: 'Extremo A' }, { id: 'b', q: 'persona2', x: 700, t: 'Extremo B' },
      { id: 'hb', b: 'Ahora yo', x: 670, y: 345 },
      { id: 's1', o: 'sobre', x: 210, y: 440 }, { id: 's2', o: 'sobre', x: 590, y: 530 },
    ]),
    hub: V.teatro('oficina', [
      { id: 'cl', r: 'Ethernet con hub', x: 400, y: 130, c: 'gris' }, { id: 'hd', r: 'half-duplex', x: 400, y: 260, c: 'verde' },
      { id: 'a', q: 'persona3', x: 110, t: 'Equipo 1' }, { id: 'h', o: 'servidor', x: 400, z: .8, t: 'Hub' }, { id: 'b', q: 'informatica', x: 690, t: 'Equipo 2' },
      { id: 'tu', b: 'Espero turno', x: 660, y: 345 },
      { id: 'so', o: 'sobre', x: 210, y: 480 },
    ]),
    motor: V.teatro('oficina', [
      { id: 'utp', r: 'UTP', x: 175, y: 130, c: 'gris' }, { id: 'stp', r: 'STP / FTP', x: 420, y: 130, c: 'verde' }, { id: 'rj', r: 'RJ45', x: 665, y: 130 },
      { id: 'cien', r: '100 m por tramo', x: 400, y: 250 },
      { id: 'ob', q: 'obrera', x: 140, t: 'Instaladora' }, { id: 'so', o: 'sobre', x: 250, y: 500 }, { id: 'pc', o: 'portatil', x: 480, t: 'Puesto' },
      { id: 'mot', e: '⚙️', x: 680, y: 560, s: 130, t: 'Motores' }, { id: 'ray', e: '⚡', x: 580, y: 430, s: 90 },
    ]),
    puesto: V.teatro('oficina', [
      { id: 'cat', r: 'Cat 6', x: 180, y: 110 }, { id: 'diez', r: '10 Gbit/s', x: 620, y: 110, c: 'gris' }, { id: 'met', r: '80 m', x: 400, y: 200 }, { id: 'max', r: '10G: hasta 55 m', x: 400, y: 305, c: 'ko' },
      { id: 'ar', o: 'servidor', x: 100, t: 'Armario' }, { id: 'yo', q: 'alumno', x: 690, t: 'Tú' }, { id: 'so', o: 'sobre', x: 230, y: 500 },
    ]),
    satel: V.teatro('campo', [
      { id: 'km', r: '35 786 km', x: 200, y: 110 }, { id: 'ida', r: 'subir y bajar: 0,24 s', x: 215, y: 205, c: 'gris' }, { id: 'vuelta', r: 'ida y vuelta: 0,48 s', x: 215, y: 300, c: 'ko' },
      { id: 'sat', e: '🛰️', x: 660, y: 180, s: 120, t: 'GEO' },
      { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'ot', q: 'persona2', x: 700, t: 'Al otro lado' }, { id: 'so', o: 'sobre', x: 210, y: 480 },
    ]),
    aire: V.teatro('calle', [
      { id: 'mw', r: 'microondas: punto a punto', x: 400, y: 100, c: 'gris' }, { id: 'ab', r: 'medio abierto', x: 250, y: 215, c: 'ko' }, { id: 'cif', r: '🔒 cifrar', x: 620, y: 215, c: 'verde' },
      { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'rad', e: '📡', x: 400, y: 560, s: 120 }, { id: 'esp', q: 'hacker', x: 690, t: 'Curioso' },
      { id: 'oi', b: '¡Lo oigo!', x: 690, y: 345 },
    ]),
    dte: V.teatro('oficina', [
      { id: 'dt', r: 'DTE: produce datos', x: 210, y: 110, c: 'verde' }, { id: 'dc', r: 'DCE: adapta señal', x: 590, y: 210 }, { id: 'rol', r: 'son papeles', x: 400, y: 310, c: 'gris' },
      { id: 'ro', q: 'informatica', x: 110, t: 'Router' }, { id: 'mo', q: 'funcionario', x: 410, t: 'Módem' }, { id: 'li', o: 'servidor', x: 710, z: .9, t: 'Operador' },
      { id: 'so', o: 'sobre', x: 220, y: 500 },
    ]),
    ont: V.teatro('oficina', [
      { id: 'dt', r: 'DTE: produce datos', x: 210, y: 110, c: 'verde' }, { id: 'dc', r: 'DCE: adapta señal', x: 590, y: 210 },
      { id: 'ro', q: 'informatica', x: 110, t: 'Router' }, { id: 'mo', q: 'funcionario', x: 410, t: 'ONT' }, { id: 'li', o: 'servidor', x: 710, z: .9, t: 'Operador' },
      { id: 'so', o: 'sobre', x: 220, y: 500 },
    ]),
    voces: V.teatro('sala', [
      { id: 'dif', r: 'red de difusión', x: 400, y: 110 }, { id: 'med', r: 'medio compartido', x: 400, y: 210, c: 'gris' },
      { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'p1', q: 'persona', x: 340 }, { id: 'p2', q: 'persona3', x: 520 }, { id: 'p3', q: 'persona2', x: 700, t: 'Ana' },
      { id: 'gr', b: '¡Para Ana!', x: 110, y: 345 }, { id: 'si', b: '¡Es mío!', x: 690, y: 345 },
    ]),
    destinos: V.teatro('sala', [
      { id: 'uni', r: 'unicast: uno', x: 210, y: 110 }, { id: 'bro', r: 'broadcast: todos', x: 590, y: 110 }, { id: 'mul', r: 'multicast: grupo', x: 195, y: 220, c: 'verde' }, { id: 'any', r: 'anycast: el cercano', x: 605, y: 220, c: 'verde' },
      { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'r1', q: 'persona', x: 380 }, { id: 'r2', q: 'persona3', x: 540 }, { id: 'r3', q: 'persona2', x: 700 },
      { id: 's1', o: 'sobre', x: 200, y: 340, z: .8 }, { id: 's2', o: 'sobre', x: 200, y: 430, z: .6 }, { id: 's3', o: 'sobre', x: 200, y: 520, z: .6 },
    ]),
    tren: V.teatro('campo', [
      { id: 'ho', r: 'handover: otra celda', x: 400, y: 90, c: 'verde' }, { id: 'roa', r: 'roaming: red visitada', x: 400, y: 180 },
      { id: 'c1', e: '📡', x: 110, y: 310, s: 110, t: 'Celda A' }, { id: 'c2', e: '📡', x: 450, y: 310, s: 110, t: 'Celda B' }, { id: 'c3', e: '📡', x: 675, y: 310, s: 110, t: 'Otro operador' },
      { id: 'yo', q: 'alumno', x: 110, z: .85, t: 'Tú' },
    ]),
    pared: V.teatro('sala', [
      { id: 'b24', r: '2,4 GHz: llega más', x: 400, y: 90, c: 'verde' }, { id: 'b5', r: '5 GHz: más capacidad', x: 400, y: 180 }, { id: 'b6', r: '6 GHz: más espectro', x: 400, y: 270, c: 'gris' },
      { id: 'ro', e: '📶', x: 100, y: 520, s: 130, t: 'Router' }, { id: 'mu', o: 'muro', x: 390 }, { id: 'yo', q: 'alumno', x: 680, t: 'Tú' },
      { id: 'on', o: 'sobre', x: 220, y: 480 },
    ]),
    cascos: V.teatro('calle', [
      { id: 'pan', r: 'PAN · 802.15', x: 210, y: 110, c: 'verde' }, { id: 'diez', r: 'típico: 10 m', x: 590, y: 110 }, { id: 'ban', r: '2,4 GHz', x: 210, y: 215, c: 'gris' }, { id: 'par', r: 'emparejar: claves', x: 590, y: 215 },
      { id: 'yo', q: 'alumno', x: 150, t: 'Tú' }, { id: 'aur', e: '🎧', x: 300, y: 450, s: 100, t: 'Cascos' }, { id: 'mov', o: 'movil', x: 560, t: 'Móvil' },
      { id: 'so', o: 'sobre', x: 470, y: 450 },
    ]),
    central: V.teatro('oficina', [
      { id: 'est', r: 'estrella', x: 400, y: 110 }, { id: 'ko', r: 'cae la red', x: 400, y: 240, c: 'ko' },
      { id: 'a', q: 'persona', x: 75, t: 'Equipo 1' }, { id: 'b', q: 'persona2', x: 220, t: 'Equipo 2' }, { id: 'sw', o: 'servidor', x: 392, z: .8, t: 'Nodo central' }, { id: 'c', q: 'persona3', x: 565, t: 'Equipo 3' }, { id: 'd', q: 'informatica', x: 715, t: 'Equipo 4' },
      { id: 'ro', e: '💥', x: 392, y: 420, s: 120 },
    ]),
    contadores: V.teatro('calle', [
      { id: 'mm', r: 'mMTC', x: 400, y: 120, c: 'verde' }, { id: 'muc', r: 'muchísimos aparatos', x: 400, y: 240 },
      { id: 'yo', q: 'alumno', x: 80, t: 'Tú' }, { id: 'c1', e: '📟', x: 250, y: 560, s: 90 }, { id: 'c2', e: '📟', x: 400, y: 560, s: 90 }, { id: 'c3', e: '📟', x: 550, y: 560, s: 90 }, { id: 'an', e: '📡', x: 710, y: 500, s: 130 },
    ]),
    pago: V.teatro('sala', [
      { id: 'nfc', r: 'NFC', x: 400, y: 120, c: 'verde' }, { id: 'cm', r: 'pocos centímetros', x: 400, y: 240 },
      { id: 'yo', q: 'alumno', x: 200, t: 'Tú' }, { id: 'mov', o: 'movil', x: 330 }, { id: 'lec', e: '📟', x: 560, y: 560, s: 110, t: 'Lector' },
    ]),
    // --- Esquemas ---
    alcance: V.escalera([
      { id: 'pan', e: '🎧', g: '1–10 m', t: 'PAN' }, { id: 'lan', e: '🏫', g: '≈ 1 km', t: 'LAN' }, { id: 'man', e: '🏙️', g: '10–50 km', t: 'MAN' }, { id: 'wan', e: '🌍', g: 'países', t: 'WAN' },
    ], { titulo: 'Por alcance' }),
    otras: V.tarjetas([
      { id: 'wlan', e: '📶', g: 'WLAN', t: 'el medio' }, { id: 'san', e: '🗄️', g: 'SAN', t: 'la función', c: 'amb' }, { id: 'vpn', e: '🔒', g: 'VPN', t: 'red lógica', c: 'verde' },
    ], { cols: 3, titulo: 'Otro criterio' }),
    estrella: V.red([
      P('sw', 400, 330, '🎛️', 'Centro'), P('a', 130, 140, '💻', 'PC'), P('b', 670, 140, '💻', 'PC'), P('c', 130, 530, '💻', 'PC'), P('d', 670, 530, '💻', 'PC'),
      { id: 'fis', x: 400, y: 120, t: 'física: estrella', c: 'amb', w: 270 }, { id: 'log', x: 400, y: 550, t: 'con hub: bus', c: 'verde', w: 270 },
    ], [E('l1', 'sw', 'a'), E('l2', 'sw', 'b'), E('l3', 'sw', 'c'), E('l4', 'sw', 'd')]),
    topos: V.tarjetas([
      { id: 'bus', e: '🚌', t: 'Bus' }, { id: 'est', e: '⭐', t: 'Estrella' }, { id: 'ani', e: '⭕', t: 'Anillo' }, { id: 'mal', e: '🕸️', t: 'Malla' }, { id: 'arb', e: '🌳', t: 'Árbol' }, { id: 'hib', e: '🧩', t: 'Híbrida' },
    ], { titulo: 'Topologías' }),
    anillo: V.red([
      P('a', 400, 140, '💻', 'PC'), P('b', 660, 330, '💻', 'PC'), P('c', 400, 520, '💻', 'PC'), P('d', 140, 330, '💻', 'PC'), { id: 'tk', x: 400, y: 330, t: 'Token Ring', c: 'amb', w: 220 },
    ], [E('l1', 'a', 'b'), E('l2', 'b', 'c'), E('l3', 'c', 'd'), E('l4', 'd', 'a')], { titulo: 'IEEE 802.5' }),
    malla: V.red([
      P('a', 400, 70, '💻', '1', '', 120), P('b', 680, 250, '💻', '2', '', 120), P('c', 590, 450, '💻', '3', '', 120), P('d', 210, 450, '💻', '4', '', 120), P('e', 120, 250, '💻', '5', '', 120),
      { id: 'for', x: 400, y: 588, t: '5 × 4 / 2 = 10', c: 'amb', w: 330 },
    ], todos(['a', 'b', 'c', 'd', 'e'])),
    malla4: V.red([
      P('a', 150, 110, '🏢', 'Sede 1'), P('b', 650, 110, '🏢', 'Sede 2'), P('c', 650, 420, '🏢', 'Sede 3'), P('d', 150, 420, '🏢', 'Sede 4'),
      { id: 'for', x: 400, y: 575, t: '4 × 3 / 2 = 6', c: 'amb', w: 330 },
    ], todos(['a', 'b', 'c', 'd'])),
    medidas: V.tarjetas([
      { id: 'bau', e: '🔔', g: 'baudios', t: 'símbolos/s' }, { id: 'bps', e: '🔟', g: 'bit/s', t: 'bits/s', c: 'verde' }, { id: 'hz', e: '🎚️', g: 'Hz', t: 'ancho de banda', c: 'amb' },
    ], { cols: 3, titulo: 'Tres medidas' }),
    qam: V.grande([{ id: 'mod', g: '2400 × 4', t: 'baudios × bits por símbolo' }, { id: 'res', g: '9600', t: 'bit/s con 16-QAM' }]),
    techos: V.tarjetas([
      { id: 'nyq', g: 'Nyquist', t: 'canal sin ruido' }, { id: 'sha', g: 'Shannon', t: 'canal con ruido', c: 'verde' }, { id: 'bw', e: '🎚️', t: 'ancho de banda', c: 'amb' }, { id: 'snr', e: '📢', t: 'señal / ruido', c: 'amb' },
    ]),
    mux: V.tarjetas([
      { id: 'fdm', e: '📻', g: 'FDM', t: 'frecuencia' }, { id: 'tdm', e: '⏱️', g: 'TDM', t: 'tiempo', c: 'amb' }, { id: 'wdm', e: '🌈', g: 'WDM', t: 'color de luz', c: 'verde' }, { id: 'cdm', e: '🔑', g: 'CDMA', t: 'código', c: 'gris' },
    ], { titulo: 'Qué se reparte' }),
    cats: V.tabla(['', 'Velocidad', 'Dato'], [
      { id: 'c5e', c: ['Cat 5e', '1 Gbit/s', '100 MHz'] }, { id: 'c6', c: ['Cat 6', '10 Gbit/s', 'hasta 55 m'] }, { id: 'c6a', c: ['Cat 6a', '10 Gbit/s', 'a 100 m'] }, { id: 'c8', c: ['Cat 8', '25–40 Gbit/s', 'hasta 30 m'] },
    ], { titulo: 'Par trenzado' }),
    fibra: V.columnas([
      { id: 'mono', t: 'Monomodo', c: 'verde', l: [{ id: 'm1', t: 'núcleo ≈ 9 µm' }, { id: 'm2', t: 'luz casi recta' }, { id: 'm3', t: 'largas distancias' }] },
      { id: 'multi', t: 'Multimodo', c: 'amb', l: [{ id: 'u1', t: 'núcleo 50 µm' }, { id: 'u2', t: 'luz rebotando' }, { id: 'u3', t: 'distancias cortas' }] },
    ], { titulo: 'Fibra óptica' }),
    familias: V.capas([
      { id: 'ter', t: 'Terminal', s: 'PC, sensor' }, { id: 'ada', t: 'Terminación', s: 'módem, ONT', c: 'gris' }, { id: 'rep', t: 'Repite señal', s: 'hub, repetidor', c: 'claro' }, { id: 'sw', t: 'Tramas · MAC', s: 'switch, puente', c: 'verde' }, { id: 'rt', t: 'Entre redes IP', s: 'router', c: 'amb' }, { id: 'sup', t: 'Por encima', s: 'cortafuegos, proxy' },
    ], { titulo: 'Equipos' }),
    puertosw: V.red([
      P('sw', 400, 250, '🎛️', 'Switch'), P('yo', 400, 80, '✉️', 'destino ❓', 'amb', 210), P('a', 130, 500, '💻', 'PC 1'), P('b', 400, 500, '💻', 'PC 2'), P('c', 670, 500, '💻', 'PC 3'),
    ], [{ id: 'in', a: 'yo', b: 'sw', flecha: 1 }, { id: 'l1', a: 'sw', b: 'a', flecha: 1 }, { id: 'l2', a: 'sw', b: 'b', flecha: 1 }, { id: 'l3', a: 'sw', b: 'c', flecha: 1 }]),
    gens: V.linea([
      { id: 'g1', f: '1G', t: 'voz analógica' }, { id: 'g2', f: '2G', t: 'GSM, GPRS y EDGE' }, { id: 'g3', f: '3G', t: 'UMTS y HSPA' }, { id: 'g4', f: '4G', t: 'LTE, núcleo IP' }, { id: 'g5', f: '5G', t: '5G NR, desde 2019', c: 'verde' },
    ], { titulo: 'Generaciones móviles' }),
    acceso: V.tabla(['Acceso', 'Reparte', 'Dónde'], [
      { id: 'fd', c: ['FDMA', 'bandas', '1G, 2G'] }, { id: 'td', c: ['TDMA', 'tiempo', '2G GSM'] }, { id: 'cd', c: ['CDMA', 'códigos', '3G UMTS'] }, { id: 'of', c: ['OFDMA', 'subportadoras', '4G y 5G'] },
    ]),
    cinco: V.tarjetas([
      { id: 'emb', e: '🎬', g: 'eMBB', t: 'banda ancha' }, { id: 'url', e: '🤖', g: 'URLLC', t: 'muy baja latencia', c: 'amb' }, { id: 'mmt', e: '📟', g: 'mMTC', t: 'muchos aparatos', c: 'verde' },
    ], { cols: 3, titulo: 'Escenarios 5G' }),
    wifis: V.linea([
      { id: 'b', f: '802.11b', t: '11 Mbit/s' }, { id: 'g', f: '802.11g', t: '54 Mbit/s' }, { id: 'n', f: '802.11n', t: 'Wi-Fi 4: 600 Mbit/s' }, { id: 'ax', f: '802.11ax', t: 'Wi-Fi 6: 9,6 Gbit/s', c: 'verde' },
    ], { titulo: 'Máximos teóricos' }),
    conm: V.columnas([
      { id: 'cir', t: 'Circuitos', c: 'gris', l: [{ id: 'c1', t: 'se reserva' }, { id: 'c2', t: 'retardo estable' }] },
      { id: 'men', t: 'Mensajes', c: 'amb', l: [{ id: 'm1', t: 'entero' }, { id: 'm2', t: 'guardar y reenviar' }] },
      { id: 'paq', t: 'Paquetes', c: 'verde', l: [{ id: 'p1', t: 'troceado' }, { id: 'p2', t: 'enlaces compartidos' }] },
    ]),
    modelos: V.columnas([
      { id: 'dg', t: 'Datagramas', c: 'amb', l: [{ id: 'd1', t: 'cada uno solo' }, { id: 'd2', t: 'pueden desordenarse' }, { id: 'd3', t: 'IP' }] },
      { id: 'cv', t: 'Circuito virtual', c: 'verde', l: [{ id: 'v1', t: 'camino previo' }, { id: 'v2', t: 'suelen ir en orden' }, { id: 'v3', t: 'X.25, Frame Relay, ATM' }] },
    ]),
  };
});
