// Dibujos del tema 69.
DIBUJOS(V => {
  const { R, T, G } = V;
  const linea = (x1, y1, x2, y2) => `<path class="hilo" d="M${x1} ${y1} L${x2} ${y2}"/>`;
  const punto = (x, y) => `<circle cx="${x}" cy="${y}" r="15" class="punto"/>`;

  // Seis topologías dibujadas
  const celda = (id, i, nombre, dibujo) => { const x = 14 + (i % 3) * 262, y = 14 + Math.floor(i / 3) * 310; return G(id, R(x, y, 248, 296, 'claro') + `<g transform="translate(${x + 124},${y + 120})">${dibujo}</g>` + T(x + 124, y + 256, nombre, 230, 56, { s: 40, c: 'n' })); };
  const estrella = [[-78, -66], [78, -66], [-78, 66], [78, 66]];
  const formas = () => celda('bus', 0, 'Bus', linea(-100, 0, 100, 0) + [[-60, -60], [0, 60], [60, -60]].map(([x, y]) => linea(x, 0, x, y) + punto(x, y)).join(''))
    + G('term', `<rect x="24" y="116" width="20" height="36" rx="4" class="pz ko"/><rect x="232" y="116" width="20" height="36" rx="4" class="pz ko"/>`)
    + celda('est', 1, 'Estrella', estrella.map(([x, y]) => linea(0, 0, x, y) + punto(x, y)).join('') + R(-24, -20, 48, 40, 'amb', 8))
    + celda('ani', 2, 'Anillo', `<circle cx="0" cy="0" r="72" fill="none" class="hilo"/>` + [[0, -72], [72, 0], [0, 72], [-72, 0]].map(([x, y]) => punto(x, y)).join(''))
    + celda('arb', 3, 'Árbol', linea(0, -80, -58, 0) + linea(0, -80, 58, 0) + [-88, -30, 30, 88].map((x, i) => linea(i < 2 ? -58 : 58, 0, x, 80) + punto(x, 80)).join('') + punto(0, -80) + punto(-58, 0) + punto(58, 0))
    + celda('mal', 4, 'Malla', estrella.map(([a, b], i) => estrella.slice(i + 1).map(([c, d]) => linea(a, b, c, d)).join('')).join('') + estrella.map(([x, y]) => punto(x, y)).join(''))
    + celda('hib', 5, 'Híbrida', linea(-100, 40, 30, 40) + [-80, -30].map(x => linea(x, 40, x, -30) + punto(x, -30)).join('') + [[90, -50], [95, 40], [60, 95]].map(([x, y]) => linea(30, 40, x, y) + punto(x, y)).join('') + punto(30, 40));

  // La trama Ethernet, campo a campo, y lo que dice el Tipo
  const campo = (id, i, n, t, c) => { const y = 20 + i * 100; return G(id, R(14, y, 470, 90, c, 10) + T(70, y + 45, n, 100, 70, { s: 38, c: 'gordo', f: 'Lit' }) + T(300, y + 45, t, 330, 80, { s: 36, c: 'n' })); };
  const tipo = (id, i, hex, q) => { const y = 120 + i * 130; return G(id, R(500, y, 286, 116, 'verde') + T(643, y + 36, hex, 270, 50, { s: 38, c: 'gordo', f: 'Lit' }) + T(643, y + 84, q, 270, 44, { s: 34, c: 'n' })); };
  const trama = () => campo('pre', 0, '8', 'Preámbulo', 'gris') + campo('dst', 1, '6', 'MAC destino') + campo('ori', 2, '6', 'MAC origen') + campo('tip', 3, '2', 'Tipo', 'verde') + campo('dat', 4, '46–1500', 'Datos', 'claro') + campo('fcs', 5, '4', 'FCS · CRC-32', 'amb')
    + tipo('ip4', 0, '0x0800', 'IPv4') + tipo('arp', 1, '0x0806', 'ARP') + tipo('ip6', 2, '0x86DD', 'IPv6') + G('byt', T(643, 560, 'cifras en bytes', 270, 40, { s: 30, c: 'suave' }));

  // La dirección MAC y los dos bits del primer byte
  const bits = () => ['·', '·', '·', '·', '·', '·'].map((t, i) => R(64 + i * 84, 320, 76, 90, 'gris', 8)).join('');
  const mac = () => G('cua', T(400, 50, 'MAC: 48 bits', 760, 70, { s: 54, c: 'gordo', f: 'Lit' }))
    + G('oui', R(20, 100, 376, 130, 'verde') + T(208, 145, 'OUI · 24 bits', 350, 50, { s: 40, c: 'n' }) + T(208, 196, 'lo asigna el IEEE', 350, 40, { s: 30 }))
    + G('ext', R(404, 100, 376, 130) + T(592, 145, '24 bits', 350, 50, { s: 40, c: 'n' }) + T(592, 196, 'la organización', 350, 40, { s: 30 }))
    + G('byt', T(400, 285, 'primer byte', 700, 40, { s: 32, c: 'suave' }) + bits())
    + G('ul', R(568, 320, 76, 90, 'amb', 8) + T(606, 448, 'U/L', 100, 40, { s: 34, c: 'n' }) + T(540, 498, '1 = local', 200, 40, { s: 30 }))
    + G('ig', R(652, 320, 76, 90, 'ko', 8) + T(690, 448, 'I/G', 100, 40, { s: 34, c: 'n' }) + T(700, 544, '1 = grupo', 180, 40, { s: 30 }))
    + G('bro', R(20, 570, 760, 62, 'amb') + T(400, 601, 'FF:FF:FF:FF:FF:FF = todos', 730, 50, { s: 36, c: 'n' }));

  // --- Teatro ---
  const rot = (id, r, x, y, c, w) => ({ id, r, x, y, c, w });
  const tea = V.teatro;
  return {
    formas, trama, mac,
    oficinas: tea('oficina', [
      rot('est', 'estrella: cuatro cables', 400, 90, 'gris', 440), rot('hubr', 'un medio para todos', 400, 200, 'ko', 400), rot('swr', 'enlace a enlace', 400, 200, 'verde', 320),
      { id: 'p1', q: 'alumno', x: 60, t: 'Tú' }, { id: 'p2', q: 'persona', x: 200, t: 'PC 2' }, { id: 'hub', q: 'persona4', x: 400, t: 'Hub' }, { id: 'sw', q: 'funcionaria', x: 400, t: 'Switch' }, { id: 'p3', q: 'persona2', x: 600, t: 'PC 3' }, { id: 'p4', q: 'persona3', x: 740, t: 'PC 4' },
      { id: 'so', o: 'sobre', x: 130, y: 500, z: .5 }, { id: 's2', o: 'sobre', x: 270, y: 500, z: .5 }, { id: 's3', o: 'sobre', x: 530, y: 500, z: .5 }, { id: 's4', o: 'sobre', x: 670, y: 500, z: .5 },
      { id: 'b2', b: '¡No era mío!', x: 200, y: 345 },
    ]),
    campus: tea('calle', [
      rot('lan', 'sigue siendo una LAN', 400, 150, 'verde', 420), rot('adm', 'una administración', 400, 250, 'amb', 400), rot('wl', 'WLAN: por radio', 400, 320, 'azul', 340),
      { id: 'e1', o: 'edificio', x: 100, t: 'Edificio 1' }, { id: 'e2', o: 'edificio', x: 700, t: 'Edificio 2' },
      { id: 'yo', q: 'alumno', x: 270, t: 'Tú' }, { id: 'ad', q: 'informatica', x: 440, t: 'Admin' },
      { id: 'so', o: 'sobre', x: 190, y: 500, z: .6 }, { id: 'wf', e: '📶', x: 345, y: 520, s: 60 },
    ]),
    sentidos: tea('sala', [
      rot('ser', 'en serie: bit a bit', 400, 90, 'gris', 380), rot('sim', 'simplex: un sentido', 400, 200, 'amb', 400), rot('half', 'half: por turnos', 400, 200, 'azul', 400), rot('full', 'full: a la vez', 400, 200, 'verde', 400),
      { id: 'a', q: 'persona', x: 130, t: 'Ana' }, { id: 'b', q: 'persona4', x: 670, t: 'Luis' },
      { id: 'so', o: 'sobre', x: 220, y: 460, z: .9 }, { id: 'so2', o: 'sobre', x: 580, y: 560, z: .9 },
    ]),
    destinos: tea('campo', [
      rot('uni', 'unicast: a uno', 400, 160, 'azul', 360), rot('mul', 'multicast: a un grupo', 400, 160, 'verde', 440), rot('bro', 'broadcast: a todos', 400, 160, 'amb', 400), rot('v6', 'IPv6: sin broadcast', 400, 260, 'ko', 400),
      { id: 'yo', q: 'alumno', x: 70, t: 'Tú' }, { id: 'r1', q: 'persona', x: 290 }, { id: 'r2', q: 'persona2', x: 430 }, { id: 'r3', q: 'persona3', x: 570 }, { id: 'r4', q: 'persona4', x: 710 },
      { id: 'e1', o: 'sobre', x: 220, y: 500, z: .5 }, { id: 'e2', o: 'sobre', x: 360, y: 500, z: .5 }, { id: 'e3', o: 'sobre', x: 500, y: 500, z: .5 }, { id: 'e4', o: 'sobre', x: 640, y: 500, z: .5 },
    ]),
    choque: tea('sala', [
      rot('cd', 'CSMA/CD', 400, 90, 'amb', 260), rot('esc', 'escucha', 150, 200, 'gris', 220), rot('det', 'detecta', 400, 200, 'ko', 220), rot('abo', 'aborta', 650, 200, 'ko', 220), rot('ret', 'retrocede al azar', 400, 290, 'verde', 380),
      { id: 'a', q: 'persona', x: 90, t: 'PC A' }, { id: 'b', q: 'persona2', x: 710, t: 'PC B' },
      { id: 'sa', o: 'sobre', x: 180, y: 500, z: .9 }, { id: 'sb', o: 'sobre', x: 620, y: 500, z: .9 }, { id: 'pum', e: '💥', x: 400, y: 530, s: 130 },
      { id: 'da', b: '¡Ahora yo!', x: 90, y: 345 }, { id: 'db', b: '¡No, yo!', x: 710, y: 345 },
    ]),
    wifi: tea('calle', [
      rot('no', 'nodo oculto', 400, 90, 'ko', 300), rot('rts', 'RTS / CTS: reserva', 400, 190, 'verde', 400), rot('lib', 'choque: difícil de oír', 400, 190, 'gris', 500),
      { id: 'mu', o: 'muro', x: 240, z: .7 },
      { id: 't1', q: 'persona', x: 80, t: 'Tableta 1' }, { id: 'ap', q: 'funcionaria', x: 400, t: 'Acceso' }, { id: 't2', q: 'persona2', x: 700, t: 'Tableta 2' },
      { id: 's1', o: 'sobre', x: 165, y: 470, z: .6 }, { id: 's2', o: 'sobre', x: 615, y: 500, z: .6 }, { id: 'pum', e: '💥', x: 510, y: 540, s: 90 },
      { id: 'l1', b: 'Está libre', x: 80, y: 345 }, { id: 'l2', b: 'Está libre', x: 700, y: 345 }, { id: 'ack', b: 'ACK', x: 400, y: 345 },
    ]),
    turno: tea('oficina', [
      rot('tok', 'testigo', 230, 160, 'amb', 220), rot('pol', 'sondeo', 640, 160, 'verde', 220), rot('res', 'reserva', 400, 260, 'gris', 220),
      { id: 'a', q: 'persona', x: 70 }, { id: 'b', q: 'persona2', x: 210 }, { id: 'c', q: 'persona3', x: 350 },
      { id: 'pri', q: 'mayor', x: 560, t: 'Primaria' }, { id: 'sec', q: 'obrera', x: 720, t: 'Secundaria' },
      { id: 'fi', e: '🎫', x: 140, y: 540, s: 60 }, { id: 'q', b: '¿Algo que enviar?', x: 560, y: 345, w: 300 }, { id: 'ay', b: '¿Y el testigo?', x: 210, y: 345 },
    ]),
    salto: tea('calle', [
      rot('ip', 'IP: el servidor', 400, 320, 'verde', 340), rot('m1', 'MAC: el router', 200, 180, 'amb', 340), rot('m2', 'MAC: el servidor', 600, 180, 'amb', 370),
      { id: 'yo', q: 'alumno', x: 70, t: 'Tú' }, { id: 'rt', q: 'policia', x: 400, t: 'Router' }, { id: 'sv', o: 'servidor', x: 720, t: 'Servidor' },
      { id: 'so', o: 'sobre', x: 160, y: 500, z: .9 },
    ]),
    aprende: tea('oficina', [
      rot('t1', 'A → 1', 160, 150, 'verde', 180), rot('t2', 'B → 2', 400, 150, 'verde', 180), rot('t3', 'C → 3', 640, 150, 'verde', 180), rot('inu', 'inunda', 400, 260, 'amb', 220), rot('uno', 'solo por uno', 400, 260, 'azul', 320), rot('fil', 'filtra: no reenvía', 400, 260, 'ko', 380),
      { id: 'a', q: 'persona', x: 70, txt: 'A', t: 'puerto 1' }, { id: 'sw', q: 'funcionaria', x: 310, t: 'Switch' }, { id: 'b', q: 'persona2', x: 530, txt: 'B', t: 'puerto 2' }, { id: 'c', q: 'persona3', x: 720, txt: 'C', t: 'puerto 3' },
      { id: 'so', o: 'sobre', x: 145, y: 500, z: .7 }, { id: 'f2', o: 'sobre', x: 390, y: 500, z: .7 }, { id: 'f3', o: 'sobre', x: 390, y: 440, z: .7 }, { id: 'f4', o: 'sobre', x: 625, y: 500, z: .7 },
    ]),
    aparatos: tea('oficina', [
      { id: 'rep', q: 'obrera', x: 70, t: 'Repetidor' }, { id: 'br', q: 'mayor', x: 230, t: 'Bridge' }, { id: 'sw', q: 'funcionaria', x: 390, t: 'Switch' }, { id: 'ap', q: 'informatica', x: 550, t: 'AP Wi-Fi' }, { id: 'rt', q: 'policia', x: 710, t: 'Router' },
      rot('c1', 'capa 1', 70, 160, 'gris', 130), rot('c2', 'capa 2', 390, 160, 'azul', 440), rot('c3', 'capa 3', 710, 160, 'verde', 140),
      { id: 's1', b: 'Repito', x: 70, y: 320 }, { id: 's2', b: 'Miro la MAC', x: 310, y: 320 }, { id: 's4', b: 'Coordino la celda', x: 550, y: 255, w: 290 }, { id: 's3', b: 'Miro la IP', x: 710, y: 320 },
    ]),
    pasarela: tea('calle', [
      rot('pe', 'puerta de enlace', 400, 150, 'verde', 380), rot('gw', 'gateway: traduce', 400, 250, 'amb', 380), rot('fw', 'firewall: filtra', 400, 320, 'ko', 360),
      { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'pu', o: 'puerta', x: 370, z: .7 }, { id: 'rt', q: 'policia', x: 520, t: 'Router' }, { id: 'ed', o: 'edificio', x: 710, t: 'Otra red' },
      { id: 'so', o: 'sobre', x: 180, y: 500, z: .7 },
    ]),
    cuenta: tea('oficina', [
      rot('z1', '1', 60, 260, 'verde', 90), rot('z2', '2', 170, 260, 'verde', 90), rot('z3', '3', 280, 260, 'verde', 90), rot('z4', '4', 620, 260, 'verde', 90), rot('bc', 'un solo broadcast', 400, 150, 'amb', 400),
      { id: 'a', q: 'persona', x: 60 }, { id: 'b', q: 'persona2', x: 170 }, { id: 'c', q: 'persona3', x: 280 }, { id: 'sw', q: 'funcionaria', x: 390, t: 'Switch' }, { id: 'hub', q: 'persona4', x: 510, t: 'Hub' }, { id: 'd', q: 'obrera', x: 625 }, { id: 'e', q: 'mayor', x: 735 },
    ]),
    dominios: V.red([
      { id: 'rt', x: 400, y: 70, t: 'Router', c: 'verde' }, { id: 's1', x: 200, y: 270, t: 'Switch' }, { id: 's2', x: 600, y: 270, t: 'Switch' },
      { id: 'p1', x: 70, y: 500, t: 'PC', w: 110, c: 'claro' }, { id: 'p2', x: 200, y: 500, t: 'PC', w: 110, c: 'claro' }, { id: 'p3', x: 330, y: 500, t: 'PC', w: 110, c: 'claro' }, { id: 'p4', x: 520, y: 500, t: 'PC', w: 110, c: 'claro' }, { id: 'p5', x: 690, y: 500, t: 'PC', w: 110, c: 'claro' },
      { id: 'col', x: 200, y: 600, t: '7 de colisión', w: 320, h: 64, c: 'amb' }, { id: 'bro', x: 600, y: 600, t: '2 de broadcast', w: 320, h: 64, c: 'ko' },
    ], [
      { id: 'l1', a: 'rt', b: 's1' }, { id: 'l2', a: 'rt', b: 's2' }, { id: 'l3', a: 's1', b: 'p1' }, { id: 'l4', a: 's1', b: 'p2' }, { id: 'l5', a: 's1', b: 'p3' }, { id: 'l6', a: 's2', b: 'p4' }, { id: 'l7', a: 's2', b: 'p5' },
    ]),
    vlan: tea('oficina', [
      rot('v10', 'VLAN 10', 160, 150, 'azul', 240), rot('v20', 'VLAN 20', 640, 150, 'verde', 240), rot('l3', 'hace falta capa 3', 400, 260, 'amb', 380),
      { id: 'mu', o: 'muro', x: 400, z: .6 },
      { id: 'a', q: 'persona', x: 80, txt: '10', t: 'Cuentas' }, { id: 'sw', q: 'funcionaria', x: 230, t: 'Switch' }, { id: 'rt', q: 'policia', x: 560, t: 'Router' }, { id: 'b', q: 'persona2', x: 710, txt: '20', t: 'Personal' },
      { id: 'so', o: 'sobre', x: 155, y: 500, z: .6 },
    ]),
    trunk: tea('rio', [
      rot('tr', 'trunk: varias VLAN', 400, 160, 'amb', 400), rot('tg', '802.1Q: etiqueta', 400, 240, 'verde', 380), rot('nat', 'nativa: sin etiqueta', 400, 320, 'gris', 420),
      { id: 'pu', o: 'puente', x: 400, w: 340, z: .7 },
      { id: 's1', q: 'funcionaria', x: 90, t: 'Switch 1' }, { id: 's2', q: 'funcionario', x: 710, t: 'Switch 2' },
      { id: 'e1', o: 'sobre', x: 190, y: 500, z: .9 }, { id: 'n1', r: '10', x: 190, y: 448, w: 80, c: 'azul' }, { id: 'e2', o: 'sobre', x: 190, y: 590, z: .9 }, { id: 'n2', r: '20', x: 290, y: 600, w: 80, c: 'verde' },
    ]),
    bucle: tea('campo', [
      rot('buc', '¡bucle!', 400, 90, 'ko', 220), rot('rz', 'puente raíz', 130, 200, 'amb', 260), rot('bp', 'BPDU', 400, 200, 'gris', 180), rot('res', 'camino en reserva', 600, 300, 'verde', 360), rot('lac', 'LACP: cables en grupo', 400, 310, 'azul', 440),
      { id: 'mu', o: 'muro', x: 540, z: .6 },
      { id: 's1', q: 'funcionaria', x: 90, t: 'Switch 1' }, { id: 's2', q: 'funcionario', x: 390, t: 'Switch 2' }, { id: 's3', q: 'diputada', x: 710, t: 'Switch 3' },
      { id: 'so', o: 'sobre', x: 180, y: 500, z: .8 },
    ]),
    poe: tea('oficina', [
      rot('fir', 'firma resistiva', 400, 150, 'gris', 340), rot('act', 'activo: negocia', 400, 250, 'verde', 360), rot('pas', 'pasivo: no negocia', 400, 320, 'ko', 400),
      { id: 'pse', q: 'obrera', x: 120, t: 'Switch: PSE' }, { id: 'pd', q: 'informatica', x: 680, t: 'Cámara: PD' },
      { id: 'ray', e: '🔋', x: 220, y: 540, s: 70 }, { id: 'da', o: 'sobre', x: 220, y: 450, z: .7 }, { id: 'q', b: '¿Admites corriente?', x: 160, y: 345, w: 320 },
    ]),
    ataque: tea('noche', [
      rot('flo', 'MAC flooding', 200, 120, 'ko', 320), rot('ps', 'port security', 600, 120, 'verde', 320), rot('off', 'puerto apagado', 360, 320, 'ko', 340),
      { id: 'hk', q: 'hacker', x: 80, t: 'Atacante' }, { id: 'sw', q: 'funcionaria', x: 430, t: 'Switch' }, { id: 'po', q: 'policia', x: 640, t: 'Guardia' },
      { id: 'f1', o: 'sobre', x: 170, y: 420, z: .7 }, { id: 'f2', o: 'sobre', x: 170, y: 490, z: .7 }, { id: 'f3', o: 'sobre', x: 170, y: 560, z: .7 },
      { id: 'alto', b: '¡Alto ahí!', x: 640, y: 345 },
    ]),
    averia: tea('oficina', [
      rot('ip', '169.254…', 200, 140, 'ko', 260), rot('dh', 'DHCP no contestó', 600, 140, 'amb', 360), rot('pg', 'ping sin respuesta', 200, 250, 'gris', 380), rot('ic', 'ICMP filtrado', 600, 250, 'verde', 320),
      { id: 'yo', q: 'alumno', x: 130, t: 'Tú' }, { id: 'tec', q: 'informatica', x: 390, t: 'Técnica' }, { id: 'sv', o: 'servidor', x: 680, t: 'Servidor' },
      { id: 'q', b: '¡No va!', x: 130, y: 345 }, { id: 'ok', b: 'La web sí abre', x: 390, y: 345 },
    ]),
    // --- Esquemas ---
    siglas: V.tarjetas([
      { id: 'pan', e: '🧍', t: 'PAN', s: 'persona' }, { id: 'lan', e: '🏢', t: 'LAN', s: 'edificio o campus', c: 'verde' }, { id: 'man', e: '🏙️', t: 'MAN', s: 'ciudad' },
      { id: 'wan', e: '🌍', t: 'WAN', s: 'país' }, { id: 'wlan', e: '📶', t: 'WLAN', s: 'por radio', c: 'verde' }, { id: 'vl', e: '✂️', t: 'VLAN', s: 'separa', c: 'amb' }, { id: 'san', e: '💾', t: 'SAN', s: 'almacenar', c: 'amb' },
    ]),
    mux: V.tarjetas([
      { id: 'fdm', e: '📻', t: 'FDM', s: 'frecuencias' }, { id: 'tdm', e: '⏱️', t: 'TDM', s: 'tiempos' }, { id: 'wdm', e: '🌈', t: 'WDM', s: 'colores de luz', c: 'verde' },
      { id: 'cdma', e: '🔑', t: 'CDMA', s: 'códigos', c: 'amb' }, { id: 'ofd', e: '🧩', t: 'OFDMA', s: 'subportadoras', c: 'amb' },
    ], { titulo: 'Repartir el medio' }),
    codigos: V.tarjetas([
      { id: 'b10', g: '10BASE-T', t: 'Manchester' }, { id: 'btx', g: '100BASE-TX', t: '4B/5B · MLT-3', c: 'verde' },
      { id: 'dat', g: '100', t: 'Mbps de datos' }, { id: 'lin', g: '125', t: 'Mbit/s en línea', c: 'amb' },
    ]),
    calidad: V.tarjetas([
      { id: 'cau', e: '🛣️', t: 'Caudal', s: 'nominal ≠ útil' }, { id: 'lat', e: '⏳', t: 'Latencia', s: 'demora', c: 'verde' },
      { id: 'jit', e: '🎢', t: 'Jitter', s: 'la demora varía', c: 'amb' }, { id: 'per', e: '🕳️', t: 'Pérdida', s: 'no llega bien', c: 'ko' },
    ]),
    familias: V.columnas([
      { id: 'con', t: 'Contienda', l: [{ id: 'alo', t: 'ALOHA' }, { id: 'csma', t: 'CSMA/CD' }, { id: 'ca', t: 'CSMA/CA' }] },
      { id: 'ctr', t: 'Turno', c: 'verde', l: [{ id: 'tes', t: 'Testigo' }, { id: 'son', t: 'Sondeo' }, { id: 'rsv', t: 'Reserva' }] },
      { id: 'can', t: 'Porción', c: 'amb', l: [{ id: 'fd', t: 'FDMA' }, { id: 'td', t: 'TDMA' }, { id: 'cdm', t: 'CDMA y OFDMA' }] },
    ]),
    variantes: V.tarjetas([
      { id: 'ap', g: 'ALOHA', t: 'habla sin más' }, { id: 'ar', g: 'Ranurado', t: 'solo al empezar ranura' },
      { id: 'uno', g: '1', t: 'libre: ya', c: 'verde' }, { id: 'nop', g: 'No', t: 'ocupado: espera al azar', c: 'verde' }, { id: 'pp', g: 'p', t: 'libre: con probabilidad p', c: 'verde' },
    ], { cols: 2 }),
    retroceso: V.tabla(['Choque', 'Ranuras'], [
      { id: 'n1', c: ['1.º', '0 a 1'] }, { id: 'n2', c: ['2.º', '0 a 3'] }, { id: 'n3', c: ['3.º', '0 a 7'] }, { id: 'top', c: ['Exponente', 'tope 10'] }, { id: 'fin', c: ['16 fallos', 'desiste'] },
    ], { titulo: 'De 0 a 2ⁿ − 1' }),
    dcf: V.pasos([
      { id: 'dif', t: 'Escucha', s: 'libre durante DIFS' }, { id: 'sor', t: 'Sortea un contador', s: 'se congela si está ocupado' }, { id: 'tx', t: 'Transmite', s: 'al llegar a cero' },
      { id: 'ack', t: 'Espera el ACK', s: 'tras SIFS, más corto', c: 'verde' }, { id: 'mal', t: 'Sin ACK', s: 'amplía ventana y reintenta', c: 'ko' },
    ]),
    grupos: V.tarjetas([
      { id: 'g1', g: '802.1', t: 'gestión', c: 'amb' }, { id: 'g3', g: '802.3', t: 'Ethernet', c: 'verde' }, { id: 'g5', g: '802.5', t: 'Token Ring' }, { id: 'g6', g: '802.6', t: 'metropolitana' },
      { id: 'g11', g: '802.11', t: 'Wi-Fi', c: 'verde' }, { id: 'g15', g: '802.15', t: 'personal' }, { id: 'g16', g: '802.16', t: 'WiMAX' },
    ]),
    unos: V.tarjetas([
      { id: 'd', g: '802.1D', t: 'STP' }, { id: 'w', g: '802.1w', t: 'RSTP' }, { id: 's', g: '802.1s', t: 'MSTP' },
      { id: 'q', g: '802.1Q', t: 'VLAN', c: 'verde' }, { id: 'x', g: '802.1X', t: 'acceso por puerto' }, { id: 'ae', g: '802.1AE', t: 'MACsec' },
    ], { titulo: 'Dentro del 802.1' }),
    treses: V.tarjetas([
      { id: 'u', g: '802.3u', t: '100 Mbps' }, { id: 'z', g: '802.3z', t: 'Gigabit fibra' }, { id: 'ab', g: '802.3ab', t: 'Gigabit cobre' },
      { id: 'ae', g: '802.3ae', t: '10 Gigabit', c: 'verde' }, { id: 'ad', g: '802.3ad', t: 'agregación', c: 'verde' }, { id: 'poe', g: 'af · at · bt', t: 'PoE', c: 'amb' }, { id: 'az', g: '802.3az', t: 'bajo consumo' },
    ], { titulo: 'Dentro del 802.3' }),
    modulos: V.barras([
      { id: 'm1', v: .01, g: '1 G', t: 'SFP' }, { id: 'm10', v: .1, g: '10 G', t: 'SFP+' }, { id: 'm40', v: .4, g: '40 G', t: 'QSFP+', c: 'verde' }, { id: 'm100', v: 1, g: '100 G', t: 'QSFP28', c: 'amb' },
    ], { titulo: 'Módulos de fibra' }),
    capas: V.capas([
      { id: 'fw', n: '3–7', t: 'Firewall', c: 'ko' }, { id: 'l3', n: '3', t: 'Router y switch capa 3', c: 'verde' }, { id: 'l2', n: '2', t: 'Bridge, switch, punto de acceso' }, { id: 'l1', n: '1', t: 'Repetidor y hub', c: 'gris' }, { id: 'gwy', n: '↔', t: 'Gateway: traduce', c: 'amb' },
    ]),
    etiqueta: V.tarjetas([
      { id: 'tpid', g: '16 bits', t: 'TPID' }, { id: 'pcp', g: '3 bits', t: 'PCP: prioridad' }, { id: 'dei', g: '1 bit', t: 'DEI: descartable' },
      { id: 'vid', g: '12 bits', t: 'VID: número', c: 'verde' }, { id: 'ran', g: '1–4094', t: 'VLAN útiles', c: 'amb' }, { id: 'tam', g: '1522', t: 'bytes (antes 1518)', c: 'amb' },
    ], { cols: 2, titulo: 'Etiqueta: 4 bytes' }),
    cisco: V.codigo([
      { id: 'i5', x: 'interface GigabitEthernet0/5' }, { id: 'acc', x: ' switchport mode access' }, { id: 'v10', x: ' switchport access vlan 10' },
      { id: 'i24', x: 'interface GigabitEthernet0/24' }, { id: 'tru', x: ' switchport mode trunk' }, { id: 'all', x: ' switchport trunk allowed vlan 10,20' },
    ], { titulo: 'Cisco IOS' }),
    estados: V.tabla(['Estado', 'Aprende', 'Reenvía'], [
      { id: 'dis', c: ['Disabled', 'no', 'no'] }, { id: 'blo', c: ['Blocking', 'no', 'no'] }, { id: 'lis', c: ['Listening', 'no', 'no'] },
      { id: 'lea', c: ['Learning', 'sí', 'no'] }, { id: 'fwd', c: ['Forwarding', 'sí', 'sí'] }, { id: 'dsc', c: ['RSTP', 'Discarding', '(los 3 de arriba)'] },
    ], { titulo: 'Puertos en STP' }),
    potencias: V.tabla(['Estándar', 'Da el PSE', 'Llega al PD'], [
      { id: 'af', c: ['af', '15,4 W', '12,95 W'] }, { id: 'at', c: ['at (PoE+)', '30 W', '25,5 W'] }, { id: 'bt3', c: ['bt tipo 3', '60 W', '51 W'] }, { id: 'bt4', c: ['bt tipo 4', '90 W', '71,3 W'] },
    ], { titulo: '802.3 y sus vatios' }),
    defensas: V.tarjetas([
      { id: 'flo', e: '🌊', t: 'MAC flooding', s: 'llena la tabla', c: 'ko' }, { id: 'ps', e: '🔒', t: 'Port security', s: 'limita MAC', c: 'verde' }, { id: 'sti', e: '📌', t: 'MAC sticky', s: 'se apunta sola', c: 'verde' },
      { id: 'hop', e: '🐇', t: 'VLAN hopping', s: 'trunk seguro, sin DTP', c: 'ko' }, { id: 'spo', e: '🎭', t: 'MAC spoofing', s: 'suplanta', c: 'ko' },
    ]),
    pasos: V.pasos([
      { id: 'fis', t: 'Enlace físico', s: 'LED, cable, radio' }, { id: 'cfg', t: 'Configuración', s: 'ipconfig /all · ip addr' }, { id: 'png', t: 'Ping: a ti y a la puerta', s: '127.0.0.1 y el router' },
      { id: 'vec', t: 'Vecinos', s: 'arp -a · ip neigh' }, { id: 'cam', t: 'Camino y nombres', s: 'tracert · nslookup' },
    ]),
    comandos: V.tabla(['', 'Windows', 'Linux'], [
      { id: 'dir', c: ['Dirección', 'ipconfig', 'ip addr'] }, { id: 'vec', c: ['Vecinos', 'arp -a', 'ip neigh'] }, { id: 'sal', c: ['Saltos', 'tracert', 'traceroute'] }, { id: 'nom', c: ['Nombres', 'nslookup', 'dig'] }, { id: 'tar', c: ['MAC', 'getmac', 'ip link'] },
    ]),
  };
});
