// Dibujos del tema 64.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Encapsulación: cada capa envuelve a la anterior
  const fila = (y, partes, nombre) => partes.map(([x, w, t, c]) => R(x, y, w, 68, c, 8) + T(x + w / 2, y + 34, t, w - 10, 60, { s: 34, c: 'n' })).join('') + T(400, y + 94, nombre, 700, 40, { s: 30, c: 'suave' });
  const capsula = () => G('d', fila(8, [[470, 180, 'datos', 'claro']], 'datos'))
    + G('seg', fila(132, [[340, 130, 'TCP', 'verde'], [470, 180, 'datos', 'claro']], 'segmento TCP o datagrama UDP'))
    + G('paq', fila(256, [[220, 120, 'IP', 'amb'], [340, 130, 'TCP', 'verde'], [470, 180, 'datos', 'claro']], 'paquete o datagrama IP'))
    + G('tra', fila(380, [[90, 130, 'MAC', ''], [220, 120, 'IP', 'amb'], [340, 130, 'TCP', 'verde'], [470, 180, 'datos', 'claro'], [650, 100, 'FCS', '']], 'trama'))
    + G('bit', R(90, 506, 660, 68, 'gris', 8) + T(420, 540, '1 0 1 1 0 0 1 0 1 1 0 1', 620, 60, { s: 36, f: 'Mono' }) + T(400, 606, 'bits', 700, 40, { s: 30, c: 'suave' }));

  // Fragmentación de 4000 bytes
  const trozo = (id, x, tot, dat, des, mf) => G(id, R(x, 250, 246, 240) + T(x + 123, 292, tot, 220, 60, { s: 54, c: 'gordo', f: 'Lit' }) + T(x + 123, 350, '20 + ' + dat, 225, 44, { s: 32 }) + T(x + 123, 406, 'desde ' + des, 225, 44, { s: 34, c: 'n' }) + T(x + 123, 454, 'MF = ' + mf, 225, 44, { s: 30, c: 'suave' }));
  const frag = () => G('big', R(20, 10, 760, 96, 'amb') + T(400, 58, '4000 bytes: 20 + 3980', 730, 70, { s: 46, c: 'n' }))
    + G('mtu', R(180, 134, 440, 84, 'ko') + T(400, 176, 'MTU 1500', 420, 66, { s: 46, c: 'n' }))
    + trozo('f1', 14, '1500', '1480', '0', '1') + trozo('f2', 277, '1500', '1480', '185', '1') + trozo('f3', 540, '1040', '1020', '370', '0')
    + G('df', R(20, 520, 370, 100, 'gris') + T(205, 570, 'DF: no trocear', 340, 70, { s: 38, c: 'n' }))
    + G('v6', R(410, 520, 370, 100, 'verde') + T(595, 570, 'IPv6: solo el origen', 340, 70, { s: 36, c: 'n' }));

  // Las siete capas de OSI, con la frase para recordarlas al lado
  const CAPAS = [['Aplicación', 'programas', 'Amor', ''], ['Presentación', 'formato', 'Por', ''], ['Sesión', 'diálogo', 'Sopa', ''], ['Transporte', 'puertos', 'Tomar', 'verde'], ['Red', 'IP', 'Recuerda', 'amb'], ['Enlace', 'MAC', 'Favor', 'amb'], ['Física', 'señales', 'Por', 'gris']];
  const siete = () => T(400, 30, 'OSI', 700, 46, { s: 36, c: 'n' }) + CAPAS.map(([n, f, w, c], i) => { const y = 66 + i * 80, k = 7 - i;
    return G('c' + k, R(14, y, 580, 72, c, 10) + T(60, y + 36, k, 70, 60, { s: 40, c: 'gordo', f: 'Lit' }) + T(105, y + 36, n, 260, 60, { s: 36, c: 'n', a: 'start' }) + T(576, y + 36, f, 180, 60, { s: 30, c: 'suave', a: 'end' }))
      + G('p' + k, T(700, y + 36, w, 180, 60, { s: 40, c: 'gordo', f: 'Lit' })); }).join('');

  // OSI junto a TCP/IP, a la misma altura
  const caja = (id, x, y, w, h, t, c) => G(id, R(x, y, w, h, c, 10) + T(x + w / 2, y + h / 2, t, w - 16, h - 6, { s: 32, c: 'n' }));
  const pilas = () => G('osi', T(139, 34, 'OSI', 240, 60, { s: 46, c: 'gordo', f: 'Lit' })) + G('tcp', T(409, 34, 'TCP/IP', 240, 60, { s: 46, c: 'gordo', f: 'Lit' }))
    + ['Aplicación', 'Presentación', 'Sesión', 'Transporte', 'Red', 'Enlace', 'Física'].map((t, i) => caja('o' + (7 - i), 14, 70 + i * 78, 250, 72, t)).join('')
    + caja('k4', 284, 70, 250, 228, 'Aplicación', 'verde') + caja('k3', 284, 304, 250, 72, 'Transporte', 'verde') + caja('k2', 284, 382, 250, 72, 'Internet', 'verde') + caja('k1', 284, 460, 250, 150, 'Enlace', 'verde')
    + caja('tls', 560, 270, 226, 62, '🔒 TLS', 'amb') + caja('bgp', 560, 362, 226, 62, 'BGP usa TCP', 'amb') + caja('arp', 560, 426 + 4, 226, 62, 'ARP', 'amb');

  return {
    capsula, frag,
    // --- Teatro ---
    camino: V.teatro('calle', [
      { id: 'ip', r: 'IP: el servidor', x: 400, y: 250, w: 360, c: 'verde' }, { id: 'm1', r: 'MAC: el router', x: 205, y: 140, w: 340 }, { id: 'm2', r: 'MAC: el servidor', x: 595, y: 140, w: 360 },
      { id: 't1', r: 'TTL 64', x: 225, y: 340, c: 'gris' }, { id: 't2', r: 'TTL 63', x: 570, y: 340, c: 'gris' },
      { id: 'eq', q: 'alumno', x: 75, t: 'Tu equipo' }, { id: 'rt', q: 'policia', x: 400, t: 'Router' }, { id: 'sv', o: 'servidor', x: 720, t: 'Servidor' },
      { id: 'so', o: 'sobre', x: 175, y: 500, z: 1.1 }, { id: 'duda', e: '❓', x: 400, y: 350, s: 90 },
    ]),
    capas: V.teatro('oficina', [
      { id: 'pro', r: 'protocolo', x: 400, y: 190 }, { id: 'ser', r: 'servicio', x: 145, y: 230, c: 'verde' }, { id: 'itf', r: 'interfaz', x: 655, y: 230 },
      { id: 'a2', q: 'persona', x: 70, t: 'Capa N+1' }, { id: 'a1', q: 'funcionario', x: 220, t: 'Capa N' }, { id: 'b1', q: 'funcionaria', x: 580, t: 'Capa N' }, { id: 'b2', q: 'persona2', x: 730, t: 'Capa N+1' },
      { id: 'doc', o: 'papel', x: 70, y: 355 }, { id: 'so', o: 'sobre', x: 300, y: 360 },
    ]),
    mira: V.teatro('oficina', [
      { id: 'n1', r: 'capa 1', x: 130, y: 220, c: 'gris' }, { id: 'n2', r: 'capa 2', x: 400, y: 220 }, { id: 'n3', r: 'capa 3', x: 670, y: 220, c: 'verde' },
      { id: 'rep', q: 'obrera', x: 130, t: 'Repetidor' }, { id: 'sw', q: 'funcionaria', x: 400, t: 'Switch' }, { id: 'rt', q: 'policia', x: 670, t: 'Router' },
      { id: 's1', b: 'Solo repito', x: 130, y: 345 }, { id: 's2', b: 'Miro la MAC', x: 400, y: 345 }, { id: 's3', b: 'Miro la IP', x: 670, y: 345 },
      { id: 'so', o: 'sobre', x: 60, y: 110 },
    ]),
    cadena: V.teatro('oficina', [
      { id: 'd', r: 'datos', x: 80, y: 340, w: 140, c: 'claro' }, { id: 'seg', r: 'segmento', x: 240, y: 260, w: 180, c: 'verde' }, { id: 'paq', r: 'paquete', x: 400, y: 340, w: 160 }, { id: 'tra', r: 'trama', x: 560, y: 260, w: 140, c: 'azul' }, { id: 'bit', r: 'bits', x: 720, y: 340, w: 120, c: 'gris' },
      { id: 'p1', q: 'persona2', x: 80, t: 'Aplicación' }, { id: 'p2', q: 'funcionaria', x: 240, t: 'Transporte' }, { id: 'p3', q: 'funcionario', x: 400, t: 'Internet' }, { id: 'p4', q: 'obrera', x: 560, t: 'Enlace' },
      { id: 'cab', e: '🔌', x: 720, y: 540, s: 100, t: 'Cable' }, { id: 'so', o: 'sobre', x: 80, y: 150, z: 1.2 },
    ]),
    tijeras: V.teatro('calle', [
      { id: 'r1', r: '1500', x: 530, y: 150, w: 100 }, { id: 'r2', r: '1500', x: 638, y: 150, w: 100 }, { id: 'r3', r: '1040', x: 744, y: 150, w: 100 },
      { id: 'pu', o: 'puerta', x: 430, t: 'MTU 1500' }, { id: 'rt', q: 'obrera', x: 275, t: 'Router' }, { id: 'dt', q: 'persona', x: 720, t: 'Destino' },
      { id: 'lb', r: '4000', x: 100, y: 390, w: 150, c: 'ko' }, { id: 'big', o: 'sobre', x: 100, y: 520, z: 1.6 },
      { id: 'f1', o: 'sobre', x: 290, y: 450, z: .8 }, { id: 'f2', o: 'sobre', x: 290, y: 500, z: .8 }, { id: 'f3', o: 'sobre', x: 290, y: 550, z: .8 },
      { id: 'no', b: '¡No me cortes!', x: 135, y: 300 }, { id: 'v6', b: 'Trocea tú, origen', x: 200, y: 140, w: 330 },
    ]),
    grito: V.teatro('sala', [
      { id: 'br', r: 'broadcast', x: 150, y: 130, c: 'gris' }, { id: 'un', r: 'unicast', x: 480, y: 130, c: 'gris' }, { id: 'mac', r: 'MAC', x: 480, y: 240, w: 140 },
      { id: 'mu', o: 'muro', x: 695 }, { id: 'pa', r: 'no pasa', x: 695, y: 290, w: 180, c: 'ko' },
      { id: 'yo', q: 'alumno', x: 75, t: 'Tu equipo' }, { id: 'v1', q: 'persona', x: 250 }, { id: 'v2', q: 'persona3', x: 355 }, { id: 'rt', q: 'policia', x: 480, t: 'Router' },
      { id: 'ca', e: '🗒️', x: 75, y: 250, s: 80 }, { id: 'gr', b: '¿Quién es?', x: 110, y: 345 }, { id: 'si', b: '¡Soy yo!', x: 480, y: 345 }, { id: 'doc', o: 'papel', x: 420, y: 520 },
    ]),
    guia: V.teatro('sala', [
      { id: 'arp', r: 'IP → MAC', x: 150, y: 170, w: 260 }, { id: 'ip', r: 'nombre → IP', x: 470, y: 170, w: 300, c: 'verde' },
      { id: 'yo', q: 'alumno', x: 110, t: 'Tu equipo' }, { id: 'dns', q: 'funcionaria', x: 430, t: 'DNS' }, { id: 'sv', o: 'servidor', x: 710, t: 'Web' },
      { id: 'q', b: '¿Dónde está esa web?', x: 150, y: 345, w: 280 }, { id: 'a', b: 'En esta IP', x: 430, y: 345 }, { id: 'so', o: 'sobre', x: 210, y: 520 },
    ]),
    aviso: V.teatro('calle', [
      { id: 'nd', r: 'IPv6: vecinos', x: 400, y: 100, w: 320, c: 'gris' }, { id: 'np', r: 'sin puertos', x: 190, y: 200, c: 'gris' }, { id: 'ttl', r: 'TTL 0', x: 700, y: 330, w: 160, c: 'ko' },
      { id: 'yo', q: 'alumno', x: 75, t: 'Tu equipo' }, { id: 'ms', q: 'mayor', x: 440, t: 'ICMP' }, { id: 'rt', q: 'policia', x: 570, t: 'Router' },
      { id: 'so', o: 'sobre', x: 690, y: 480 }, { id: 'av', b: '¡Tiempo excedido!', x: 250, y: 345, w: 310 },
    ]),
    llamada: V.teatro('sala', [
      { id: 'udp', r: 'UDP: sin saludo', x: 400, y: 430, w: 330, c: 'gris' },
      { id: 'cli', q: 'alumno', x: 100, t: 'Cliente' }, { id: 'srv', q: 'funcionaria', x: 700, t: 'Servidor' },
      { id: 'syn', b: 'SYN · 1000', x: 130, y: 345 }, { id: 'sa', b: 'SYN-ACK · 5000, ack 1001', x: 590, y: 250, w: 330 }, { id: 'ack', b: 'ACK · ack 5001', x: 210, y: 150 },
      { id: 'post', o: 'sobre', x: 200, y: 520 },
    ]),
    portal: V.teatro('calle', [
      { id: 'din', r: 'cliente: 49152–65535', x: 540, y: 100, w: 460, c: 'gris' }, { id: 'rg', r: '0–65535', x: 170, y: 150, c: 'gris' }, { id: 'pt', r: 'puerto = programa', x: 500, y: 220, w: 400 },
      { id: 'ed', o: 'edificio', x: 115, z: 1.05, t: 'Una IP' },
      { id: 'p80', q: 'persona', x: 350, txt: '80', t: 'HTTP' }, { id: 'p443', q: 'persona2', x: 510, txt: '443', t: 'HTTPS' }, { id: 'p22', q: 'persona3', x: 670, txt: '22', t: 'SSH' },
      { id: 'so', o: 'sobre', x: 120, y: 520 },
    ]),
    // --- Esquemas ---
    siete, pilas,
    mensajes: V.arbol({ id: 'raiz', t: '¿Qué resuelve cada uno?' }, [
      { id: 'marp', t: 'ARP', l: [{ id: 'arp1', t: 'IP → MAC' }] },
      { id: 'dns', t: 'DNS', c: 'amb', l: [{ id: 'dns1', t: 'nombre → IP' }] },
      { id: 'icmp', t: 'ICMP', c: 'verde', l: [{ id: 'ic1', t: 'errores' }, { id: 'ic2', t: 'sin puertos' }] },
      { id: 'nd', t: 'Vecinos', c: 'gris', l: [{ id: 'nd1', t: 'IPv6' }, { id: 'nd2', t: 'ICMPv6' }] },
    ]),
    tcpudp: V.tabla(['', 'TCP', 'UDP'], [
      { id: 'con', c: ['Conexión', 'sí', 'no'] }, { id: 'ent', c: ['Entrega', 'fiable', 'sin garantías'] }, { id: 'ord', c: ['Orden', 'sí', 'no'] },
      { id: 'uni', c: ['Unidad', 'flujo', 'datagramas'] }, { id: 'ctl', c: ['Control', 'flujo, congestión', 'ninguno'] }, { id: 'cab', c: ['Cabecera', '20 o más', '8'] },
    ], { titulo: 'Dos transportes' }),
    puertos: V.tarjetas([
      { id: 'ftp', g: '20 · 21', t: 'FTP' }, { id: 'ssh', g: '22', t: 'SSH' }, { id: 'tel', g: '23', t: 'Telnet' },
      { id: 'smtp', g: '25', t: 'SMTP', c: 'amb' }, { id: 'pop', g: '110', t: 'POP3', c: 'amb' }, { id: 'imap', g: '143', t: 'IMAP', c: 'amb' },
      { id: 'http', g: '80', t: 'HTTP', c: 'verde' }, { id: 'https', g: '443', t: 'HTTPS', c: 'verde' }, { id: 'rdp', g: '3389', t: 'RDP' },
    ], { titulo: 'Puertos sobre TCP' }),
    puertos2: V.tarjetas([
      { id: 'dns', g: '53', t: 'DNS', c: 'amb' }, { id: 'dhcp', g: '67 · 68', t: 'DHCP', c: 'amb' }, { id: 'ntp', g: '123', t: 'NTP', c: 'amb' },
      { id: 'snmp', g: '161 · 162', t: 'SNMP', c: 'amb' }, { id: 'ldap', g: '389', t: 'LDAP (TCP)' },
      { id: 'tls', g: 'TLS', t: '993 · 995 · 465' },
    ], { titulo: 'Más puertos' }),
  };
});
