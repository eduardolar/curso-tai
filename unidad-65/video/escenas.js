// Dibujos del tema 65.
DIBUJOS(V => {
  const { R, T, G } = V;
  const caja = (id, x, y, w, h, t, c, s = 36) => G(id, R(x, y, w, h, c, 12) + T(x + w / 2, y + h / 2, t, w - 16, h - 6, { s, c: 'n' }));

  // Los cuatro octetos
  const octetos = () => ['192', '168', '1', '10'].map((n, i) => G('o' + i, R(20 + i * 194, 40, 178, 190) + T(109 + i * 194, 110, n, 160, 90, { s: 70, c: 'gordo', f: 'Lit' }) + T(109 + i * 194, 190, '8 bits', 160, 44, { s: 32, c: 'suave' }))).join('')
    + caja('t32', 20, 254, 370, 100, '32 bits', 'verde', 48) + caja('v255', 410, 254, 370, 100, 'de 0 a 255', 'verde', 44)
    + caja('mil', 20, 378, 760, 110, '2³² ≈ 4.300 millones', 'amb', 48) + caja('iana', 20, 512, 760, 100, 'IANA agotó su reserva: 2011', 'ko', 40);

  // Bloques de una subred
  const bloques = (tit, ini, pines) => () => T(400, 36, tit, 760, 56, { s: 40, c: 'n' })
    + ini.map((n, i) => caja('b' + i, 90, 76 + i * 126, 440, 112, '.' + n[0] + '  a  .' + n[1], i % 2 ? 'claro' : '', 46)).join('')
    + pines.map(([id, i, t, c]) => caja(id, 560, 94 + i * 126, 220, 76, t, c || 'amb', 36)).join('');
  const b64 = bloques('/26: bloques de 64', [[0, 63], [64, 127], [128, 191], [192, 255]], [['p77', 1, 'el .77'], ['p200', 3, 'el .200'], ['s4', 0, '4 subredes', 'verde']]);
  const b16 = bloques('/28: bloques de 16', [[32, 47], [48, 63], [64, 79], [80, 95]], [['p77', 2, 'el .77']]);

  // VLSM
  const fila = (id, y, h, a, b, c) => G(id, R(20, y, 760, h, c, 10) + T(36, y + h / 2, a, 330, h - 6, { s: 36, c: 'n', a: 'start' }) + T(764, y + h / 2, b, 390, h - 6, { s: 36, c: 'gordo', f: 'Lit', a: 'end' }));
  const vlsm = () => T(400, 34, '192.168.20.0/24', 760, 56, { s: 40, c: 'n' })
    + fila('A', 72, 180, 'A: 100 hosts', '/25 · .0 a .127') + fila('B', 260, 120, 'B: 50 hosts', '/26 · .128 a .191', 'verde')
    + fila('C', 388, 90, 'C: 20 hosts', '/27 · .192 a .223', 'amb') + fila('D', 486, 68, 'D: enlace, 2', '/30 · .224 a .227', 'claro')
    + fila('lib', 562, 68, 'libres: 28', '.228 a .255', 'gris');

  const resumen = (n, fuera) => V.red(
    [...n.map((v, i) => ({ id: 'r' + i, x: 105 + i * 170, y: 130, w: 150, h: 100, t: '.' + v + '.0/24' })),
      { id: 'res', x: 360, y: 420, w: 480, h: 120, t: '192.168.' + n[0] + '.0/22', c: 'verde' },
      ...(fuera ? [{ id: 'f', x: 700, y: 560, w: 180, h: 90, t: '.' + fuera + '.0: fuera', c: 'ko' }] : [])],
    n.map((v, i) => ({ id: 'l' + i, a: 'r' + i, b: 'res' })), { titulo: 'Una sola ruta' });

  return {
    octetos, vlsm,
    bloques: b64, bloques16: b16,
    // --- Teatro ---
    casa: V.teatro('sala', [
      { id: 'ipt', r: '192.168.1.10:51000', x: 195, y: 190, w: 370, c: 'azul' }, { id: 'ipp', r: '203.0.113.5:40001', x: 605, y: 190, w: 370, c: 'verde' },
      { id: 'srvip', r: '93.184.216.34:443', x: 590, y: 300, w: 370, c: 'gris' }, { id: 'tab', r: 'tabla NAT', x: 215, y: 300 },
      { id: 'tu', q: 'alumno', x: 85, t: 'Tú' }, { id: 'rt', q: 'funcionario', x: 400, t: 'Router' }, { id: 'sv', o: 'servidor', x: 698, t: 'Servidor web' },
      { id: 'so', o: 'sobre', x: 200, y: 500 }, { id: 'duda', e: '❓', x: 560, y: 450, s: 90 },
    ]),
    calle: V.teatro('calle', [
      { id: 'red', r: 'calle = red', x: 210, y: 190 }, { id: 'host', r: 'portal = equipo', x: 590, y: 190, c: 'verde' },
      { id: 'ip', r: '192.168.1.10', x: 400, y: 290, c: 'azul' },
      { id: 'ct', q: 'persona3', x: 90, t: 'Cartero' }, { id: 'cs', o: 'casa', x: 640, t: 'Portal 10' },
      { id: 'so', o: 'sobre', x: 195, y: 490 },
    ]),
    barrio: V.teatro('calle', [
      { id: 'c0', r: 'host: todo a 0', x: 170, y: 190, w: 310, c: 'gris' }, { id: 'c1', r: 'host: todo a 1', x: 630, y: 190, w: 310, c: 'ko' },
      { id: 'form', r: '2ᵐ − 2', x: 385, y: 290, w: 200, c: 'verde' }, { id: 'ex', r: '/31: 2 · /32: 1', x: 400, y: 100, w: 290 },
      { id: 'cs', o: 'casa', x: 110, t: 'Red' }, { id: 'e1', q: 'persona', x: 320, t: 'Equipo' }, { id: 'e2', q: 'persona2', x: 450, t: 'Equipo' }, { id: 'bc', q: 'mayor', x: 690, t: 'Broadcast' },
      { id: 'voz', b: '¡A todos!', x: 680, y: 320 },
    ]),
    empresa: V.teatro('oficina', [
      { id: 'n300', r: '300 equipos', x: 190, y: 160 }, { id: 'cc', r: 'clase C: 254', x: 600, y: 160, c: 'ko' },
      { id: 'cb', r: 'clase B: 65.534', x: 600, y: 250, w: 340, c: 'gris' }, { id: 'ci', r: 'CIDR /23: 510', x: 190, y: 250, w: 320, c: 'verde' },
      { id: 'jefe', q: 'persona4', x: 160, t: 'Jefe' }, { id: 'adm', q: 'informatica', x: 610, t: 'Técnica' },
      { id: 'q', b: 'Una sola red', x: 190, y: 340 },
    ]),
    clase200: V.teatro('oficina', [
      { id: 'ip', r: '200.1.2.3', x: 400, y: 170, c: 'azul' }, { id: 'rg', r: '192 a 223', x: 400, y: 280 },
      { id: 'sv', q: 'funcionaria', x: 230, txt: '200', t: 'Primer octeto' }, { id: 'cl', q: 'persona3', x: 570, txt: 'C', t: 'Clase C' },
    ]),
    frontera: V.teatro('calle', [
      { id: 'ini', r: '172.16.0.0', x: 130, y: 180, c: 'azul' }, { id: 'fin', r: '172.31.255.255', x: 430, y: 180, w: 300, c: 'azul' },
      { id: 'pub', r: '172.32.5.1', x: 660, y: 300, c: 'verde' },
      { id: 'mu', o: 'muro', x: 510 }, { id: 'v', q: 'persona2', x: 200, t: 'Privada' }, { id: 'f', q: 'persona3', x: 690, t: 'Pública' },
    ]),
    apipa: V.teatro('oficina', [
      { id: 'ip', r: '169.254.x.x', x: 230, y: 200, c: 'amb' },
      { id: 'tu', q: 'alumno', x: 180, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 620, t: 'DHCP apagado' },
      { id: 'q', b: '¿Me dais una IP?', x: 200, y: 320 }, { id: 'no', e: '💤', x: 620, y: 350, s: 90 }, { id: 'yo', b: 'Pues me la pongo yo', x: 250, y: 320, w: 330 },
    ]),
    cgnat: V.teatro('calle', [
      { id: 'ip', r: '100.90.0.7', x: 355, y: 170, c: 'amb' }, { id: 'rg', r: '100.64.0.0/10', x: 355, y: 270, w: 300, c: 'gris' },
      { id: 'cs', o: 'casa', x: 140, t: 'Tu casa' }, { id: 'rt', q: 'funcionario', x: 390, t: 'Tu router' }, { id: 'op', q: 'policia', x: 660, t: 'Operador' },
      { id: 'so', o: 'sobre', x: 565, y: 500 }, { id: 'sh', b: 'Sois muchos', x: 660, y: 320 },
    ]),
    limite: V.teatro('sala', [
      { id: 'ip', r: '255.255.255.255', x: 250, y: 180, w: 380 },
      { id: 'tu', q: 'alumno', x: 80, t: 'Tú' }, { id: 'v1', q: 'persona2', x: 230, t: 'Vecina' }, { id: 'v2', q: 'persona3', x: 370, t: 'Vecino' }, { id: 'rt', q: 'funcionario', x: 520, t: 'Router' }, { id: 'mu', o: 'muro', x: 690 },
      { id: 'gr', b: '¡A todos!', x: 100, y: 320 }, { id: 'no', b: 'Yo no lo paso', x: 540, y: 320 },
    ]),
    seis: V.teatro('oficina', [
      { id: 'n2', r: '2 bits: 4', x: 200, y: 200, c: 'ko' }, { id: 'n3', r: '3 bits: 8', x: 600, y: 200, c: 'verde' }, { id: 'pf', r: '/27', x: 400, y: 310, w: 160 },
      ...[1, 2, 3, 4, 5, 6].map(i => ({ id: 'd' + i, q: ['persona', 'persona2', 'persona3', 'funcionaria', 'informatica', 'obrera'][i - 1], x: 70 + (i - 1) * 132, z: .8, txt: String(i) })),
    ]),
    pide60: V.teatro('oficina', [
      { id: 'n', r: '60 + 2 = 62', x: 220, y: 180, w: 280 }, { id: 'p', r: '/26: 62 hosts', x: 580, y: 180, w: 320, c: 'verde' }, { id: 'no', r: '/27: solo 30', x: 580, y: 290, w: 300, c: 'ko' },
      { id: 'jefe', q: 'persona4', x: 160, t: 'Jefe' }, { id: 'adm', q: 'informatica', x: 610, t: 'Técnica' },
      { id: 'q', b: 'Son 60 equipos', x: 180, y: 320 },
    ]),
    aparcar: V.teatro('calle', [
      { id: 'gr', r: 'la grande, primero', x: 400, y: 190, w: 380, c: 'verde' },
      { id: 'bus', e: '🚌', x: 160, y: 590, s: 170, t: 'Subred grande' }, { id: 'm1', e: '🛵', x: 460, y: 590, s: 100, t: 'Pequeña' }, { id: 'm2', e: '🛵', x: 650, y: 590, s: 100, t: 'Pequeña' },
      { id: 'no', b: '¡No quepo!', x: 170, y: 350 },
    ]),
    fuego: V.teatro('oficina', [
      { id: 'nat', r: 'traduce', x: 220, y: 170, c: 'gris' }, { id: 'fw', r: 'filtra', x: 580, y: 170, c: 'verde' },
      { id: 'rt', q: 'funcionario', x: 210, t: 'NAT' }, { id: 'po', q: 'policia', x: 590, t: 'Cortafuegos' },
      { id: 's1', b: 'Cambio direcciones', x: 220, y: 320, w: 320 }, { id: 's2', b: 'Yo decido quién pasa', x: 580, y: 320, w: 330 }, { id: 'so', o: 'sobre', x: 350, y: 500 },
    ]),
    envios: V.teatro('calle', [
      { id: 'uni', r: 'unicast: a uno', x: 190, y: 160, w: 320, c: 'azul' }, { id: 'mul', r: 'multicast: grupo', x: 590, y: 160, w: 350, c: 'verde' }, { id: 'any', r: 'anycast: al cercano', x: 400, y: 260, w: 400 },
      { id: 'tu', q: 'alumno', x: 80, t: 'Tú' }, { id: 'a', q: 'persona2', x: 350, t: 'Cerca' }, { id: 'b', q: 'persona', x: 500, t: 'Grupo' }, { id: 'c', q: 'persona3', x: 700, t: 'Lejos' },
      { id: 'so', o: 'sobre', x: 180, y: 500 }, { id: 'so2', o: 'sobre', x: 180, y: 460, z: .7 },
    ]),
    slaac: V.teatro('sala', [
      { id: 'pre', r: 'prefijo + tu identificador', x: 400, y: 160, w: 520, c: 'verde' }, { id: 'nd', r: 'sin DHCP', x: 400, y: 260, c: 'gris' },
      { id: 'tu', q: 'alumno', x: 130, t: 'Tú' }, { id: 'rt', q: 'funcionario', x: 660, t: 'Router' },
      { id: 'ra', b: 'RA: mi prefijo es este', x: 610, y: 320, w: 330 }, { id: 'so', o: 'sobre', x: 560, y: 500 }, { id: 'ok', b: '¡Me la monto!', x: 150, y: 320 },
    ]),
    dora: V.teatro('oficina', [
      { id: 'd', b: 'Discover: ¿hay alguien?', x: 160, y: 190, w: 300 }, { id: 'o', b: 'Offer: te ofrezco una', x: 640, y: 190, w: 300 },
      { id: 'r', b: 'Request: me la quedo', x: 160, y: 320, w: 300 }, { id: 'a', b: 'Acknowledge: tuya', x: 640, y: 320, w: 300 },
      { id: 'u68', r: 'UDP 68', x: 290, y: 410, w: 160, c: 'gris' }, { id: 'u67', r: 'UDP 67', x: 510, y: 410, w: 160, c: 'gris' },
      { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', q: 'persona2', x: 688, t: 'Servidor DHCP' },
      { id: 'so', o: 'sobre', x: 210, y: 510 },
    ]),
    relay: V.teatro('oficina', [
      { id: 'br', r: 'broadcast', x: 150, y: 180, c: 'gris' }, { id: 'un', r: 'unicast', x: 570, y: 180, c: 'verde' },
      { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'rt', q: 'funcionario', x: 410, t: 'Relay' }, { id: 'sv', q: 'persona2', x: 710, t: 'DHCP' },
      { id: 'q', b: '¡Necesito IP!', x: 110, y: 320 }, { id: 'yo', b: 'Yo se lo llevo', x: 410, y: 320 }, { id: 'so', o: 'sobre', x: 200, y: 500 },
    ]),
    dns: V.teatro('oficina', [
      { id: 'rec', r: 'recursiva', x: 130, y: 150, c: 'azul' }, { id: 'ite', r: 'iterativas', x: 560, y: 150, c: 'verde' }, { id: 'cache', r: 'caché: TTL', x: 240, y: 240, w: 240, c: 'amb' },
      { id: 'tu', q: 'alumno', x: 70, t: 'Tú' }, { id: 'res', q: 'informatica', x: 240, t: 'Resolver' }, { id: 'raiz', q: 'rey', x: 420, t: 'Raíz' }, { id: 'tld', q: 'persona4', x: 565, t: '.com' }, { id: 'aut', q: 'funcionaria', x: 705, t: 'Autoritativo' },
      { id: 'q', b: 'www.ejemplo.com', x: 100, y: 320, w: 300 }, { id: 'a1', b: 'Ve a .com', x: 420, y: 320 }, { id: 'a2', b: 'Ve a su dueño', x: 540, y: 320 }, { id: 'a3', b: 'Aquí va la IP', x: 690, y: 320 },
      { id: 'so', o: 'sobre', x: 150, y: 510, z: .5 },
    ]),
    correo: V.teatro('calle', [
      { id: 'p10', r: 'MX 10: primero', x: 390, y: 200, w: 320, c: 'verde' }, { id: 'p20', r: 'MX 20', x: 680, y: 300, w: 170, c: 'gris' },
      { id: 'ct', q: 'persona3', x: 80, t: 'Correo' }, { id: 's1', o: 'servidor', x: 430, t: 'Prioridad 10' }, { id: 's2', o: 'servidor', x: 680, t: 'Prioridad 20' },
      { id: 'so', o: 'sobre', x: 180, y: 500 },
    ]),
    rutas: V.teatro('calle', [
      { id: 'dst', r: 'para 10.1.2.3', x: 170, y: 170, w: 300, c: 'azul' }, { id: 'dst2', r: 'para 10.1.3.9', x: 170, y: 170, w: 300, c: 'azul' },
      { id: 'ma', r: '/8', x: 270, y: 320, w: 100, c: 'gris' }, { id: 'mb', r: '/16', x: 420, y: 320, w: 100 }, { id: 'mc', r: '/24', x: 570, y: 320, w: 100, c: 'verde' }, { id: 'md', r: '/0', x: 720, y: 320, w: 100, c: 'gris' },
      { id: 'rt', q: 'funcionario', x: 65, t: 'Router' }, { id: 'a', q: 'persona3', x: 270, txt: 'A', t: 'vía A' }, { id: 'b', q: 'persona', x: 420, txt: 'B', t: 'vía B' }, { id: 'c', q: 'persona2', x: 570, txt: 'C', t: 'vía C' }, { id: 'd', q: 'mayor', x: 720, txt: 'D', t: 'vía D' },
      { id: 'so', o: 'sobre', x: 165, y: 500, z: .6 },
    ]),
    rip: V.teatro('calle', [
      { id: 'max', r: 'máximo: 15 saltos', x: 250, y: 180, w: 380, c: 'verde' }, { id: 'inf', r: '16: inalcanzable', x: 590, y: 290, w: 350, c: 'ko' },
      { id: 'rt', q: 'funcionario', x: 110, t: 'RIP' }, { id: 'mu', o: 'muro', x: 660 },
      { id: 'so', o: 'sobre', x: 210, y: 500 }, { id: 'no', b: 'Allí no llego', x: 140, y: 320 },
    ]),
    horizonte: V.teatro('sala', [
      { id: 'sh', r: 'horizonte dividido', x: 400, y: 160, w: 400, c: 'verde' },
      { id: 'a', q: 'funcionaria', x: 170, t: 'Router A' }, { id: 'b', q: 'funcionario', x: 630, t: 'Router B' },
      { id: 'av', b: 'Sé llegar a esa red', x: 180, y: 320, w: 320 }, { id: 'no', b: 'A ti no te la repito', x: 610, y: 320, w: 320 }, { id: 'so', o: 'sobre', x: 270, y: 500 },
    ]),
    // --- Esquemas ---
    mascara: V.pasos([
      { id: 'p0', e: '🎭', t: '255.255.255.192', s: 'contar los bits a 1' }, { id: 'p1', t: '255 = 11111111', s: '3 × 8 = 24 unos' },
      { id: 'p2', t: '192 = 11000000', s: '128 + 64: 2 unos' }, { id: 'p3', t: '24 + 2 = /26', s: '32 − 26 = 6 bits de host', c: 'verde' },
    ], { titulo: 'De máscara a prefijo' }),
    mk248: V.codigo([
      { id: 'm', x: '255.255.255.248' }, { id: 'u', x: '248 = 11111000' }, { id: 's', x: '24 + 5 = /29', c: 'verde' },
    ], { titulo: 'Contar unos' }),
    binario: V.codigo([
      { id: 'ip', x: '.77          = 01 001101' }, { id: 'ms', x: 'máscara .192 = 11 000000' }, { id: 'rd', x: 'red .64      = 01 000000', c: 'verde' },
      { id: 'bc', x: 'broadc. .127 = 01 111111', c: 'amb' }, { id: 'hs', x: 'hosts: .65 a .126 (62)' }, { id: 'wc', x: 'wildcard: 0.0.0.63', c: 'gris' },
    ], { titulo: '192.168.10.77/26' }),
    prefijos: V.tabla(['Prefijo', 'Bloque', 'Hosts'], [
      { id: 'f24', c: ['/24', '256', '254'] }, { id: 'f25', c: ['/25', '128', '126'] }, { id: 'f26', c: ['/26', '64', '62'] }, { id: 'f27', c: ['/27', '32', '30'] },
      { id: 'f28', c: ['/28', '16', '14'] }, { id: 'f29', c: ['/29', '8', '6'] }, { id: 'f30', c: ['/30', '4', '2'] },
    ], { titulo: '256 − máscara = bloque' }),
    potencias: V.tarjetas([
      { id: 'p4', g: '4 = 2²', t: 'roba 2 bits' }, { id: 'p5', g: '5 → 8', t: 'roba 3 bits', c: 'verde' }, { id: 'p9', g: '2⁹ = 512', t: 'se queda corto', c: 'ko' }, { id: 'p600', g: '600 → 1.024', t: 'roba 10 bits', c: 'verde' },
    ], { titulo: '2ⁿ subredes' }),
    clases: V.tabla(['Clase', '1.er octeto', 'Máscara'], [
      { id: 'a', c: ['A', '0 a 127', '/8'] }, { id: 'b', c: ['B', '128 a 191', '/16'] }, { id: 'c', c: ['C', '192 a 223', '/24'] },
      { id: 'd', c: ['D', '224 a 239', 'multicast'] }, { id: 'e', c: ['E', '240 a 255', 'reservada'] },
    ], { titulo: 'Clases históricas' }),
    privadas: V.tarjetas([
      { id: 'd10', g: '10/8', t: 'redes grandes' }, { id: 'd172', g: '172.16/12', t: 'hasta 172.31', c: 'amb' }, { id: 'd192', g: '192.168/16', t: 'en casa', c: 'verde' },
    ], { cols: 1, titulo: 'Privadas: RFC 1918' }),
    especiales: V.tarjetas([
      { id: 'lo', g: '127/8', t: 'loopback' }, { id: 'll', g: '169.254/16', t: 'sin DHCP' }, { id: 'z', g: '0.0.0.0', t: 'aún sin IP' },
      { id: 'def', g: '0.0.0.0/0', t: 'ruta por defecto', c: 'verde' }, { id: 'mc', g: '224/4', t: 'multicast', c: 'amb' }, { id: 'cg', g: '100.64/10', t: 'CG-NAT', c: 'amb' },
    ], { titulo: 'Especiales' }),
    res4: resumen([4, 5, 6, 7], 8), res16: resumen([16, 17, 18, 19]),
    res6: V.teatro('calle', [
      { id: 'no', r: '6 no es múltiplo de 4', x: 400, y: 170, w: 460, c: 'ko' }, { id: 'bl', r: 'bloques: 4–7 y 8–11', x: 400, y: 280, w: 420 },
      { id: 'r6', q: 'persona', x: 130, txt: '.6', t: '/24' }, { id: 'r7', q: 'persona2', x: 290, txt: '.7', t: '/24' }, { id: 'r8', q: 'persona3', x: 510, txt: '.8', t: '/24' }, { id: 'r9', q: 'funcionaria', x: 670, txt: '.9', t: '/24' },
    ]),
    tiposnat: V.tarjetas([
      { id: 'est', g: '1 ↔ 1', t: 'estático' }, { id: 'din', g: 'un grupo', t: 'dinámico', c: 'gris' }, { id: 'pat', g: 'puerto', t: 'PAT o NAPT', c: 'verde' }, { id: 'dnat', g: 'hacia dentro', t: 'DNAT', c: 'amb' },
    ], { titulo: 'Cuatro NAT' }),
    v6num: V.grande([{ id: 'b', g: '128 bits', t: 'IPv6' }, { id: 'n', g: '3,4 × 10³⁸', t: 'direcciones' }, { id: 'g', g: '8 grupos', t: 'de 16 bits, en hexadecimal' }]),
    abreviar: V.codigo([
      { id: 'l1', x: '2001:0db8:85a3:0000:0000:8a2e:0370:7334' }, { id: 'l2', x: '2001:db8:85a3:0:0:8a2e:370:7334', c: 'amb' }, { id: 'l3', x: '2001:db8:85a3::8a2e:370:7334', c: 'verde' }, { id: 'una', x: '"::" solo una vez', c: 'ko' },
    ], { titulo: 'Abreviar' }),
    corto1: V.codigo([
      { id: 'c', x: '2001:db8::1' }, { id: 'v', x: 'se ven 3 grupos' }, { id: 'l', x: '2001:db8:0:0:0:0:0:1', c: 'amb' }, { id: 'r', x: '8 − 3 = 5 de ceros', c: 'verde' },
    ], { titulo: 'Expandir' }),
    corto2: V.codigo([
      { id: 'l', x: '2001:0db8:0000:0000:0000:0000:0000:0001' }, { id: 's', x: '2001:db8:0:0:0:0:0:1', c: 'amb' }, { id: 'c', x: '2001:db8::1', c: 'verde' },
    ], { titulo: 'En dos pasos' }),
    tipos6: V.tarjetas([
      { id: 'g', g: '2000::/3', t: 'global' }, { id: 'l', g: 'fe80::/10', t: 'enlace local', c: 'amb' }, { id: 'u', g: 'fc00::/7', t: 'local única' },
      { id: 'm', g: 'ff00::/8', t: 'multicast', c: 'verde' }, { id: 'lo', g: '::1', t: 'loopback', c: 'gris' }, { id: 'z', g: '::', t: 'sin especificar', c: 'gris' },
    ], { cols: 2, titulo: 'Prefijos IPv6' }),
    sitio: V.grande([{ id: 'a', g: '/48', t: 'lo que suele recibir un sitio' }, { id: 'b', g: '2¹⁶ = 65.536', t: 'subredes' }, { id: 'c', g: '/64', t: '64 de red + 64 de interfaz' }]),
    eui: V.codigo([
      { id: 'm', x: 'MAC  00:1A:2B:3C:4D:5E' }, { id: 'f', x: '00:1A:2B:FF:FE:3C:4D:5E', c: 'amb' }, { id: 'b', x: 'bit 7: 00 pasa a 02' }, { id: 'r', x: '021a:2bff:fe3c:4d5e', c: 'verde' },
    ], { titulo: 'EUI-64' }),
    cabecera: V.tarjetas([
      { id: 't', g: '40 bytes', t: 'tamaño fijo' }, { id: 'h', g: 'Hop Limit', t: 'como el TTL', c: 'verde' }, { id: 'x', g: 'extensión', t: 'las opciones', c: 'amb' },
      { id: 'c', g: 'sin checksum', t: '', c: 'gris' }, { id: 'f', g: 'origen', t: 'único que trocea', c: 'ko' }, { id: 'i', g: 'IPsec', t: 'no cifra solo', c: 'gris' },
    ], { titulo: 'Cabecera IPv6' }),
    convivir: V.tarjetas([
      { id: 'p', e: '🥞', t: 'pila doble' }, { id: 't', e: '🚇', t: 'túneles', c: 'amb' }, { id: 'n', e: '🔁', t: 'NAT64 + DNS64', c: 'verde' },
    ], { cols: 1, titulo: 'IPv4 e IPv6 juntos' }),
    lote: V.tarjetas([
      { id: 'ip', e: '🏠', t: 'IP' }, { id: 'ms', e: '🎭', t: 'máscara' }, { id: 'gw', e: '🚪', t: 'puerta de enlace' }, { id: 'dns', e: '📖', t: 'DNS' },
    ], { titulo: 'El lote, con lease' }),
    modos: V.tarjetas([
      { id: 'au', e: '♾️', t: 'automática', s: 'permanente', c: 'verde' }, { id: 'di', e: '⏳', t: 'dinámica', s: 'con lease' }, { id: 'ma', e: '📌', t: 'manual', s: 'reserva por MAC', c: 'amb' },
    ], { cols: 1, titulo: 'Cómo asigna' }),
    lease8: V.linea([
      { id: 'i', f: '0 h', t: 'lease de 8 horas' }, { id: 't1', f: '4 h', t: 'T1, 50 %: a su servidor', c: 'verde' }, { id: 't2', f: '7 h', t: 'T2, 87,5 %: a cualquiera', c: 'amb' }, { id: 'f', f: '8 h', t: 'deja de usar la IP', c: 'ko' },
    ], { titulo: 'Renovar' }),
    lease24: V.linea([
      { id: 'i', f: '0 h', t: 'lease de 24 horas' }, { id: 't1', f: '12 h', t: 'T1: a su servidor', c: 'verde' }, { id: 't2', f: '21 h', t: 'T2: a cualquiera', c: 'amb' }, { id: 'f', f: '24 h', t: 'caduca', c: 'ko' },
    ], { titulo: 'Lease de un día' }),
    jerarquia: V.capas([
      { id: 'r', t: 'Raíz: 13 identidades' }, { id: 't', t: 'TLD: .com .es .org', c: 'verde' }, { id: 'd', t: 'ejemplo.com', c: 'amb' }, { id: 's', t: 'www.ejemplo.com', c: 'claro' },
    ], { piramide: true, titulo: 'Un árbol al revés' }),
    registros: V.tarjetas([
      { id: 'a', g: 'A', t: 'IPv4' }, { id: 'aaaa', g: 'AAAA', t: 'IPv6' }, { id: 'cn', g: 'CNAME', t: 'alias', c: 'verde' }, { id: 'mx', g: 'MX', t: 'correo', c: 'verde' },
      { id: 'ns', g: 'NS', t: 'quién manda', c: 'amb' }, { id: 'soa', g: 'SOA', t: 'datos de zona', c: 'amb' }, { id: 'ptr', g: 'PTR', t: 'IP a nombre' }, { id: 'txt', g: 'TXT', t: 'SPF, DKIM', c: 'gris' },
    ], { cols: 2, titulo: 'Registros DNS' }),
    soa: V.codigo([
      { id: 's', x: 'SOA  servidor principal' }, { id: 'c', x: 'correo: admin.ejemplo.com', c: 'amb' }, { id: 'n', x: 'número de serie' }, { id: 'p', x: 'plazos' },
    ], { titulo: 'Registro SOA' }),
    dnsmas: V.tarjetas([
      { id: 'p', g: '53', t: 'UDP, y también TCP' }, { id: 'sec', e: '✍️', t: 'DNSSEC firma', s: 'no oculta', c: 'verde' }, { id: 'fl', e: '🧹', t: '/flushdns', s: 'vacía la caché' }, { id: 'sink', e: '🕳️', t: 'sinkhole', s: 'atrapa lo malicioso', c: 'amb' },
    ], { titulo: 'Más de DNS' }),
    estdin: V.columnas([
      { id: 'e', t: 'Estática', l: [{ id: 'e1', t: 'a mano' }, { id: 'e2', t: 'sin tráfico de control' }, { id: 'e3', t: 'no se adapta' }] },
      { id: 'd', t: 'Dinámica', c: 'verde', l: [{ id: 'd1', t: 'la aprende' }, { id: 'd2', t: 'gasta CPU y memoria' }, { id: 'd3', t: 'se adapta' }] },
    ], { titulo: 'Dos clases de ruta' }),
    protos: V.tarjetas([
      { id: 'rip', g: 'RIP', t: 'cuenta saltos' }, { id: 'ospf', g: 'OSPF', t: 'mapa y Dijkstra', c: 'verde' }, { id: 'eigrp', g: 'EIGRP', t: 'de Cisco', c: 'gris' }, { id: 'bgp', g: 'BGP', t: 'entre operadores', c: 'amb' },
    ], { titulo: 'Protocolos' }),
    cifras: V.tarjetas([
      { id: 'r2', g: 'RIPv2', t: 'UDP 520' }, { id: 'os', g: 'OSPF', t: 'IP, protocolo 89', c: 'verde' }, { id: 'ng', g: 'RIPng', t: 'UDP 521' }, { id: 'o3', g: 'OSPFv3', t: 'para IPv6', c: 'verde' },
    ], { titulo: 'Cómo viajan' }),
  };
});
