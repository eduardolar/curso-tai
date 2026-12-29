// Dibujos del tema 61.
DIBUJOS(V => {
  const rot = (id, r, x, y, c, w) => ({ id, r, x, y, c, w });
  const boc = (id, b, x, y = 345, w) => ({ id, b, x, y, w });
  const tu = (x) => ({ id: 'tu', q: 'alumno', x, t: 'Tú' });
  return {
    // --- Teatro ---
    llamadas: V.teatro('oficina', [
      { id: 'srv', o: 'servidor', x: 705, t: 'Copias' },
      { id: 'ana', q: 'diputada', x: 100, t: 'Ana' }, { id: 'tec', q: 'informatica', x: 420, t: 'Técnica' },
      { id: 'so', o: 'sobre', x: 610, y: 470, z: 1.3 }, 
      rot('cop', 'copia de seguridad', 600, 160), rot('alta', 'todo: prioridad alta', 230, 240, 'ko', 380),
      boc('b1', '¡Se corta!', 100), boc('b2', 'Todo urgente', 420, 345, 230),
    ]),
    planta: V.teatro('oficina', [
      { id: 'sw', o: 'servidor', x: 370, t: 'Conmutador' },
      tu(90), { id: 'us', q: 'persona', x: 700, t: 'Usuario' },
      { id: 'so', o: 'sobre', x: 610, y: 500 },
      rot('ges', 'gestión', 140, 240, 'verde'), rot('ctl', 'control', 400, 170, 'amb'), rot('dat', 'datos', 650, 240),
      boc('no', '¡No abre la web!', 110, 345, 250),
    ]),
    marta: V.teatro('oficina', [
      { id: 'vpn', o: 'puerta', x: 420, t: 'VPN' }, { id: 'sw', o: 'servidor', x: 700, t: 'Conmutador' },
      { id: 'rr', q: 'funcionario', x: 80, t: 'RRHH' }, { id: 'ma', q: 'persona2', x: 220, t: 'Marta' },
      { id: 'll', e: '🔑', x: 150, y: 450, s: 60 },
      rot('alta', 'alta: entra', 140, 160, 'verde', 240), rot('cam', 'cambia puesto', 405, 160, 'amb', 260), rot('baja', 'baja: fuera', 670, 160, 'ko', 220),
      rot('dir', 'directorio: borrado', 210, 250, 'gris', 370), rot('cert', 'certificado', 400, 160, 'ko', 240), rot('ssh', 'clave SSH', 665, 250, 'ko', 220),
    ]),
    operador: V.teatro('oficina', [
      { id: 'rt', o: 'servidor', x: 600, t: 'Router' },
      { id: 'lu', q: 'funcionario', x: 180, t: 'Luis' },
      rot('ok', '✅ consultar', 420, 180, 'verde'), rot('ko', '⛔ cambiar', 650, 290, 'ko'),
      boc('b1', 'Usuario y clave', 180, 345, 250),
    ]),
    portero: V.teatro('oficina', [
      { id: 'rad', o: 'servidor', x: 710, t: 'RADIUS' },
      { id: 'pc', q: 'persona', x: 80, t: 'Suplicante' }, { id: 'po', q: 'policia', x: 390, t: 'Autenticador' },
      { id: 'so', o: 'sobre', x: 180, y: 470 }, { id: 'so2', o: 'sobre', x: 500, y: 470 },
      rot('eapol', 'EAPOL', 235, 250, 'verde'), rot('radt', 'RADIUS', 550, 250, 'amb'), rot('eap', 'dentro va EAP', 400, 160, 'gris', 300),
      boc('alto', '¡Alto!', 390), boc('pasa', 'Adelante', 390, 345, 180),
    ]),
    telefono: V.teatro('oficina', [
      { id: 'te', q: 'persona3', x: 100, txt: 'TEL', t: 'Teléfono viejo' }, { id: 'po', q: 'policia', x: 520, t: 'Conmutador' },
      rot('mac', 'excepción por MAC', 260, 190, 'amb', 350), rot('lim', 'con VLAN y ACL', 570, 270, 'verde', 320),
      boc('q', '¿Quién eres?', 520), boc('n', 'No sé 802.1X', 100, 345, 220),
    ]),
    dhcp: V.teatro('oficina', [
      { id: 'sw', o: 'servidor', x: 400, t: 'Conmutador' },
      { id: 'ha', q: 'hacker', x: 100, t: 'Router casero' }, { id: 'pc', q: 'persona', x: 700, t: 'Vecino' },
      { id: 'so', o: 'sobre', x: 200, y: 470 },
      rot('fal', 'direcciones falsas', 190, 240, 'ko', 350), rot('snp', 'DHCP snooping', 560, 290, 'verde', 300),
      boc('b', '¡Toma tu IP!', 100, 345, 220),
    ]),
    wifi: V.teatro('oficina', [
      { id: 'ap', e: '📡', x: 400, y: 440, s: 130, t: 'Punto de acceso' },
      { id: 'c1', q: 'persona', x: 80 }, { id: 'c2', q: 'persona2', x: 200 }, { id: 'c3', q: 'persona3', x: 600 }, { id: 'c4', q: 'mayor', x: 720 },
      rot('n', '80 clientes', 150, 200, 'amb', 220), rot('can', 'mismo canal', 655, 200, 'ko', 240), rot('cap', 'tiempo de aire', 400, 200, 'verde', 240),
      boc('b', 'Va lento', 200, 345, 160),
    ]),
    snmp: V.teatro('datos', [
      { id: 'eq', o: 'servidor', x: 720, t: 'Equipo' },
      { id: 'ge', q: 'informatica', x: 100, t: 'Gestor' }, { id: 'ag', q: 'funcionario', x: 570, t: 'Agente' },
      { id: 'so', o: 'sobre', x: 200, y: 450 }, { id: 'so2', o: 'sobre', x: 470, y: 550 },
      rot('p161', 'UDP 161', 640, 160), rot('p162', 'UDP 162', 140, 160), rot('trap', 'trap: sin acuse', 390, 160, 'gris', 280), rot('inf', 'inform: con acuse', 390, 250, 'verde', 340),
      boc('ask', '¿Cuánto llevas?', 110, 345, 260), boc('av', '¡Enlace caído!', 570, 345, 240), boc('ok', 'Recibido', 110),
    ]),
    guion: V.teatro('datos', [
      { id: 's1', o: 'servidor', x: 390, z: .8 }, { id: 's2', o: 'servidor', x: 540, z: .8 }, { id: 's3', o: 'servidor', x: 690, z: .8 },
      tu(90),
      { id: 'so', o: 'sobre', x: 190, y: 500 },
      rot('ssh', 'SSH v2, no Telnet', 220, 170, 'gris', 340), rot('net', 'NETCONF + YANG', 560, 270, 'verde', 340), rot('ide', 'repetir = igual', 560, 360, 'amb', 320),
    ]),
    cola: V.teatro('calle', [
      { id: 'po', q: 'policia', x: 690, t: 'Enlace' },
      { id: 'vz', q: 'diputada', x: 90, t: 'Voz' }, { id: 'cp', q: 'mayor', x: 260, t: 'Copia' }, { id: 'web', q: 'persona', x: 430, t: 'Web' },
      rot('a1', 'ALTA', 90, 320, 'ko', 140), rot('a2', 'ALTA', 260, 320, 'ko', 140), rot('a3', 'ALTA', 430, 320, 'ko', 140),
      rot('nada', 'misma capacidad', 400, 170, 'gris', 340),
      boc('b', 'Uno cada vez', 690, 345, 230),
    ]),
    arreglo: V.teatro('calle', [
      { id: 'po', q: 'policia', x: 450, t: 'Cola' },
      { id: 'cp', q: 'mayor', x: 90, t: 'Copia' }, { id: 'vz', q: 'diputada', x: 250, t: 'Voz' },
      rot('dsc', 'DSCP validado', 210, 170, 'gris', 300), rot('pri', 'baja latencia, con límite', 550, 250, 'verde', 440), rot('sha', 'shaping', 100, 290, 'amb', 180),
      boc('esp', 'Tú, poco a poco', 450, 345, 270), boc('bien', '¡Se oye bien!', 250, 345, 230),
    ]),
    usb: V.teatro('oficina', [
      { id: 'pf', q: 'persona3', x: 100, t: 'Profe' }, { id: 'do', q: 'funcionario', x: 440, t: 'GPO dominio' }, { id: 'ou', q: 'funcionaria', x: 690, t: 'GPO de la OU' },
      { id: 'usb', e: '💾', x: 178, y: 560, s: 70 },
      rot('res', 'USB bloqueado', 200, 220, 'ko', 300),
      boc('d', 'USB, bloqueado', 440, 345, 250), boc('o', 'Yo no digo nada', 690, 345, 260),
    ]),
    revisa: V.teatro('datos', [
      { id: 's1', o: 'servidor', x: 390, z: .8 }, { id: 's2', o: 'servidor', x: 540, z: .8 }, { id: 's3', o: 'servidor', x: 690, z: .8 },
      tu(90),
      rot('apr', 'lo aprobado', 160, 270, 'verde', 260), rot('real', 'lo que hay', 540, 300, 'amb'), rot('der', 'deriva', 400, 170, 'ko', 220),
    ]),
    roles: V.teatro('oficina', [
      { id: 'a', q: 'funcionaria', x: 180, t: 'Secretaría' }, { id: 'b', q: 'funcionario', x: 400, t: 'Secretaría' }, { id: 'c', q: 'persona2', x: 620, t: 'Secretaría' },
      rot('rol', 'un rol: mismos permisos', 400, 220, 'verde', 480),
    ]),
    claves: V.teatro('oficina', [
      { id: 'a', q: 'informatica', x: 180, t: 'Administradora' }, { id: 'b', q: 'persona', x: 620, t: 'Becario' },
      rot('dom', 'un solo dominio', 400, 160, 'gris', 320), rot('r1', 'clave exigente', 180, 320, 'ko', 300), rot('r2', 'clave normal', 620, 320, 'verde', 280), rot('pso', 'PSO', 400, 250, 'amb', 160),
    ]),
    fondo: V.teatro('oficina', [
      { id: 'an', q: 'persona2', x: 100, t: 'Ana (OU)' }, { id: 'do', q: 'funcionario', x: 440, t: 'GPO dominio' }, { id: 'ou', q: 'funcionaria', x: 690, t: 'GPO de la OU' },
      rot('res', 'fondo azul', 200, 220, 'azul', 260),
      boc('d', 'Fondo azul', 440, 345, 220), boc('o', 'Yo de fondos, nada', 670, 345, 300),
    ]),
    cuarentena: V.teatro('oficina', [
      { id: 'pc', q: 'persona', x: 100, t: 'Portátil' }, { id: 'po', q: 'policia', x: 420, t: 'NAC' },
      rot('ok', 'identidad: bien', 160, 170, 'verde', 320), rot('mal', 'postura: mal', 160, 270, 'ko', 280), rot('cua', 'cuarentena', 600, 180, 'amb', 260),
    ]),
    arp: V.teatro('oficina', [
      { id: 'sw', o: 'servidor', x: 420, t: 'Conmutador' },
      { id: 'ha', q: 'hacker', x: 110, t: 'Intruso' }, { id: 'po', q: 'policia', x: 660, t: 'Inspector' },
      rot('tab', 'tabla del DHCP snooping', 560, 200, 'verde', 440), rot('arpm', 'ARP que miente', 180, 290, 'ko', 320),
      boc('b', 'El router soy yo', 110, 345, 270), boc('n', 'No cuadra', 660, 345, 190),
    ]),
    potencia: V.teatro('campo', [
      { id: 'ap', e: '📡', x: 120, y: 560, s: 140, t: 'Más potencia' },
      { id: 'cli', q: 'persona2', x: 680, t: 'Cliente' },
      rot('ida', 'te oigo ➡️', 250, 250, 'verde', 260), rot('vue', '⬅️ no me llega', 520, 325, 'ko', 300), rot('asi', 'enlace asimétrico', 400, 170, 'amb', 360),
      boc('b', '¿Me oyes?', 680, 345, 200),
    ]),
    // --- Esquemas ---
    planos: V.tarjetas([
      { id: 'ges', e: '🛠️', t: 'Gestión', s: 'configurar y auditar', c: 'verde' }, { id: 'ctl', e: '🧭', t: 'Control', s: 'decidir cómo reenviar', c: 'amb' }, { id: 'dat', e: '📦', t: 'Datos', s: 'reenviar tramas' },
    ], { cols: 1, titulo: 'Tres planos' }),
    fcaps: V.letras([
      { id: 'f', g: 'F', t: 'Fallos' }, { id: 'c', g: 'C', t: 'Configuración' }, { id: 'a', g: 'A', t: 'Contabilidad' }, { id: 'p', g: 'P', t: 'Rendimiento' }, { id: 's', g: 'S', t: 'Seguridad' },
    ], { titulo: 'FCAPS' }),
    aaa: V.tarjetas([
      { id: 'aut', e: '🪪', t: 'Autenticación', s: '¿quién eres?' }, { id: 'azr', e: '🚦', t: 'Autorización', s: '¿qué puedes hacer?', c: 'verde' }, { id: 'con', e: '📒', t: 'Contabilidad', s: '¿qué hiciste?', c: 'amb' },
    ], { cols: 1, titulo: 'AAA' }),
    quien: V.columnas([
      { id: 'rad', t: 'RADIUS', l: [{ id: 'r1', t: 'acceso a la red' }, { id: 'r2', t: 'cable y Wi-Fi' }] },
      { id: 'tac', t: 'TACACS+', c: 'verde', l: [{ id: 't1', t: 'administrar equipos' }, { id: 't2', t: 'órdenes en routers' }] },
    ]),
    mfa: V.tarjetas([
      { id: 'sab', e: '🧠', t: 'Algo que sabes' }, { id: 'tie', e: '📱', t: 'Algo que tienes', c: 'verde' }, { id: 'ere', e: '👆', t: 'Algo que eres', c: 'amb' },
    ], { cols: 1, titulo: 'Factores' }),
    dir: V.tarjetas([
      { id: 'ldap', e: '📇', t: 'LDAP', s: 'consultar · 389' }, { id: 'ldaps', e: '🔒', t: 'LDAPS', s: 'con TLS · 636', c: 'verde' }, { id: 'ker', e: '🎟️', t: 'Kerberos', s: 'tíquets · 88', c: 'amb' }, { id: 'ad', e: '🗂️', t: 'Active Directory', s: 'de Microsoft', c: 'gris' },
    ], { titulo: 'El directorio' }),
    ad: V.capas([
      { id: 'bos', t: '🌲🌲 Bosque' }, { id: 'arb', t: '🌲 Árbol', c: 'verde' }, { id: 'domi', t: 'Dominio', c: 'amb' }, { id: 'uo', t: 'OU: unidad organizativa', c: 'gris' },
    ], { titulo: 'Active Directory', piramide: true }),
    gpo: V.pasos([
      { id: 'loc', t: 'Local', c: 'gris' }, { id: 'sit', t: 'Sitio' }, { id: 'dom', t: 'Dominio', c: 'verde' }, { id: 'oun', t: 'OU: gana', c: 'amb' },
    ], { titulo: 'Orden de las GPO' }),
    dn: V.codigo([
      { id: 'cn', x: 'CN=Ana Ruiz,' }, { id: 'oud', x: 'OU=Biblioteca,' }, { id: 'd1', x: 'DC=uni,' }, { id: 'd2', x: 'DC=es' },
    ], { titulo: 'Un nombre distinguido' }),
    nac: V.tarjetas([
      { id: 'cor', e: '💻', t: 'Corporativo', s: 'a su segmento', c: 'verde' }, { id: 'inv', e: '🧳', t: 'Invitado', s: 'solo Internet' }, { id: 'des', e: '❓', t: 'Desconocido', s: 'cuarentena', c: 'amb' },
    ], { cols: 1, titulo: 'NAC decide' }),
    mecan: V.tarjetas([
      { id: 'vlan', e: '🧱', t: 'VLAN', s: 'separa' }, { id: 'stp', e: '🔁', t: 'STP', s: 'sin bucles', c: 'verde' }, { id: 'lacp', e: '🔗', t: 'LACP', s: 'agrega enlaces', c: 'amb' }, { id: 'lldp', e: '📣', t: 'LLDP', s: 'vecinos', c: 'gris' },
    ], { titulo: 'En el conmutador' }),
    lacpq: V.barras([
      { id: 'uno', v: .25, g: '1 Gb/s', t: 'una conversación', c: 'amb' }, { id: 'tot', v: 1, g: '4 Gb/s', t: 'total, 4 enlaces', c: 'verde' },
    ], { titulo: 'Cuatro de 1 Gb/s' }),
    firm: V.pasos([
      { id: 'p1', t: 'Aviso' }, { id: 'p2', t: 'Evaluación' }, { id: 'p3', t: 'Prueba' }, { id: 'p4', t: 'Respaldo', c: 'amb' }, { id: 'p5', t: 'Actualización', c: 'verde' }, { id: 'p6', t: 'Verificación' },
    ], { titulo: 'Microprograma' }),
    vers: V.tabla(['Versión', 'Seguridad'], [
      { id: 'v1', c: ['SNMPv1', 'comunidad en claro'] }, { id: 'v2', c: ['SNMPv2c', 'comunidad en claro'] }, { id: 'v3', c: ['SNMPv3', 'usuarios y vistas'] }, { id: 'priv', c: ['authPriv', 'autentica y cifra'] },
    ], { titulo: 'Versiones de SNMP' }),
    mib: V.arbol({ id: 'raiz', t: 'MIB: el árbol' }, [
      { id: 'int', t: 'Interfaces', l: [{ id: 'oid', t: 'OID: 1.3.6…' }] },
      { id: 'cpu', t: 'CPU', c: 'verde' }, { id: 'mem', t: 'Memoria', c: 'amb' },
    ]),
    calc: V.pasos([
      { id: 'p0', t: '225 000 000 octetos · 60 s', c: 'gris' }, { id: 'p1', t: '× 8 = 1 800 000 000 bits' }, { id: 'p2', t: '÷ 60 s = 30 Mb/s', c: 'verde' }, { id: 'p3', t: '÷ 100 Mb/s × 100 = 30 %', c: 'amb' },
    ], { titulo: 'Uso de un enlace' }),
    calc2: V.pasos([
      { id: 'q0', t: '450 000 000 octetos · 30 s · 1 Gb/s', c: 'gris' }, { id: 'q1', t: '× 8 = 3 600 000 000 bits' }, { id: 'q2', t: '÷ 30 s = 120 Mb/s', c: 'verde' }, { id: 'q3', t: '÷ 1 Gb/s × 100 = 12 %', c: 'amb' },
    ], { titulo: 'Ahora tú' }),
    vuelta: V.grande([
      { id: 'tope', g: '2³²', t: '4 294 967 296 y vuelve a 0' }, { id: 'sum', g: '+ 2³²', t: 'si la lectura nueva es menor' },
    ], { titulo: 'Contador de 32 bits' }),
    sev: V.tarjetas([
      { id: 's0', g: '0', t: 'Emergencia', c: 'ko' }, { id: 's1', g: '1', t: 'Alerta', c: 'ko' }, { id: 's2', g: '2', t: 'Crítico', c: 'amb' }, { id: 's3', g: '3', t: 'Error', c: 'amb' },
      { id: 's4', g: '4', t: 'Aviso' }, { id: 's5', g: '5', t: 'Nota' }, { id: 's6', g: '6', t: 'Informativo', c: 'gris' }, { id: 's7', g: '7', t: 'Depuración', c: 'gris' },
    ], { cols: 2, titulo: 'Severidad syslog' }),
    pri: V.grande([
      { id: 'for', g: 'PRI', t: 'facility × 8 + severidad' }, { id: 'ej', g: '131', t: '16 × 8 + 3' },
    ]),
    pri85: V.grande([
      { id: 'num', g: '85', t: 'PRI = facility × 8 + severidad' }, { id: 'sol', g: '10 y 5', t: '10 × 8 + 5' },
    ]),
    fuentes: V.tarjetas([
      { id: 'snm', e: '📈', t: 'SNMP', s: 'contadores' }, { id: 'sys', e: '📝', t: 'Syslog', s: 'sucesos' }, { id: 'flu', e: '🗣️', t: 'Flujos', s: 'quién con quién', c: 'verde' },
      { id: 'sfl', e: '🎲', t: 'sFlow', s: 'muestras', c: 'gris' }, { id: 'cap', e: '🔬', t: 'Captura', s: 'cada paquete', c: 'amb' }, { id: 'rmo', e: '🛰️', t: 'RMON', s: 'sonda local', c: 'gris' },
    ], { titulo: 'Qué fuente' }),
    senales: V.tarjetas([
      { id: 'crc', e: '💥', t: 'Errores CRC', s: 'cable o transceptor', c: 'ko' }, { id: 'des', e: '🗑️', t: 'Descartes', s: 'cola o política', c: 'amb' }, { id: 'arr', e: '🔌', t: 'Sube y baja', s: 'enlace inestable' }, { id: 'jit', e: '🎢', t: 'Jitter alto', s: 'colas', c: 'gris' },
    ], { titulo: 'Señales' }),
    espejo: V.barras([
      { id: 'ent', v: 1, g: '3 Gb/s', t: 'tres puertos copiados', c: 'amb' }, { id: 'sal', v: .333, g: '1 Gb/s', t: 'puerto del analizador', c: 'ko' },
    ], { titulo: 'Puerto espejo' }),
    acl: V.tabla(['Orden', 'Origen', 'Acción'], [
      { id: 'r1', c: ['1', '10.1.0.0/16', 'permitir'] }, { id: 'r2', c: ['2', '10.1.5.0/24', 'denegar'] },
    ], { titulo: 'ACL hacia gestión' }),
    dscp: V.grande([
      { id: 'ds', g: '8 bits', t: 'campo DS' }, { id: 'six', g: '6 → 64', t: 'DSCP: valores posibles' }, { id: 'ecn', g: '2', t: 'ECN: avisa de congestión' },
    ]),
    polsha: V.columnas([
      { id: 'pol', t: 'Policing', c: 'ko', l: [{ id: 'p1', t: 'descarta o remarca' }, { id: 'p2', t: 'no retiene' }] },
      { id: 'sha', t: 'Shaping', c: 'verde', l: [{ id: 's1', t: 'retrasa en cola' }, { id: 's2', t: 'búfer lleno: descarta' }] },
    ], { titulo: '20 Mb/s y perfil de 10' }),
    vecad: V.letras([
      { id: 'v', g: 'V', t: 'Ver alcance' }, { id: 'e', g: 'E', t: 'Línea base' }, { id: 'c', g: 'C', t: 'Correlacionar' }, { id: 'a', g: 'A', t: 'Aislar' }, { id: 'd', g: 'D', t: 'Documentar' },
    ], { titulo: 'VECAD' }),
  };
});
