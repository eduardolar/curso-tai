// Dibujos del tema 67.
DIBUJOS(V => {
  const T = V.teatro, muneco = (id, q, x, t, o) => ({ id, q, x, t, ...o }), obj = (id, o, x, t, k) => ({ id, o, x, t, ...k }),
    rot = (id, r, x, y, w, c) => ({ id, r, x, y, w, c }), boc = (id, b, x, y, w) => ({ id, b, x, y, w }), emo = (id, e, x, y, s, t) => ({ id, e, x, y, s, t });
  const sobre = (id, x, y) => ({ id, o: 'sobre', x, y });
  return {
    asalto: T('calle', [
      muneco('hk', 'hacker', 70, 'Atacante'), muneco('cf', 'policia', 300, 'Cortafuegos'), obj('sv', 'servidor', 692, 'Servidor web'),
      rot('ng', 'NGFW de última generación', 260, 150, 460), rot('p443', 'puerto 443', 425, 250, 220, 'verde'), rot('par', 'sin parchear', 675, 200, 230, 'ko'),
      emo('q', '❓', 420, 400, 80), sobre('so', 150, 340),
    ]),
    casa: T('calle', [
      obj('casa', 'casa', 420, undefined, { z: 1.2 }), muneco('intr', 'hacker', 65, 'Intruso'), muneco('port', 'policia', 210, 'Portero'),
      emo('cam', '📷', 578, 420, 70, 'Cámara'), emo('alr', '🚨', 420, 340, 70), muneco('arr', 'obrera', 690, 'Reparar'),
      rot('prev', 'preventivo', 170, 290, 250, 'verde'), rot('det', 'detectivo', 420, 180, 230), rot('corr', 'correctivo', 670, 290, 230, 'gris'),
    ]),
    reglas4: V.tarjetas([
      { id: 'mp', e: '🔑', t: 'Mínimo privilegio', s: 'y denegar por defecto' }, { id: 'seg', e: '🧱', t: 'Segmentación', s: 'zonas separadas' },
      { id: 'zt', e: '🕵️', t: 'Zero Trust', s: 'verificar cada acceso' }, { id: 'vis', e: '👁️', t: 'Visibilidad', s: 'registros y alertas' },
    ], { titulo: 'Cuatro reglas' }),
    dmz: V.red([
      { id: 'in', x: 72, y: 340, e: '🌍', t: 'Internet', w: 128 }, { id: 'f1', x: 232, y: 340, e: '🧱', t: 'Exterior', w: 128, c: 'amb' },
      { id: 'web', x: 405, y: 140, e: '🌐', t: 'Web', w: 170, c: 'verde' }, { id: 'mail', x: 405, y: 276, e: '✉️', t: 'Correo', w: 170, c: 'verde' },
      { id: 'dns', x: 405, y: 412, e: '📖', t: 'DNS', w: 170, c: 'verde' }, { id: 'px', x: 405, y: 548, e: '🔁', t: 'Proxy inverso', w: 190, c: 'verde' },
      { id: 'f2', x: 578, y: 340, e: '🧱', t: 'Interior', w: 128, c: 'amb' }, { id: 'lan', x: 728, y: 340, e: '🏢', t: 'Red interna', w: 130 },
    ], [{ id: 'e1', a: 'in', b: 'f1' }, { id: 'e2', a: 'f1', b: 'web' }, { id: 'e3', a: 'f1', b: 'px' }, { id: 'e4', a: 'web', b: 'f2' }, { id: 'e5', a: 'px', b: 'f2' }, { id: 'e6', a: 'f2', b: 'lan' }], { titulo: 'DMZ en medio' }),
    flujos: T('calle', [
      muneco('ex', 'persona', 65, 'Internet'), muneco('f1', 'policia', 195, 'Exterior'), obj('web', 'servidor', 345, 'Web DMZ'), muneco('f2', 'policia', 500, 'Interior'), muneco('adm', 'funcionario', 720, 'Admin'),
      rot('r443', 'solo el servicio', 150, 220, 270, 'verde'), rot('rsal', 'salida: muy poca', 390, 125, 300), rot('rint', 'hacia dentro: lo mínimo', 580, 225, 380, 'ko'), rot('radm', 'admin: LAN → DMZ', 580, 310, 320, 'gris'),
      sobre('so', 100, 330),
    ]),
    asaltodmz: T('calle', [
      muneco('hk', 'hacker', 65, 'Atacante'), obj('web', 'servidor', 320, 'Web DMZ'), muneco('mu', 'policia', 520, 'Interior'), obj('bd', 'servidor', 710, 'Red interna'),
      rot('tom', 'tomado', 320, 300, 180, 'ko'), rot('min', 'solo lo mínimo', 500, 220, 300, 'verde'),
    ]),
    patas: V.columnas([
      { id: 'tp', t: 'Tres patas', l: [{ id: 't1', t: 'un solo cortafuegos' }, { id: 't2', t: 'la más sencilla' }, { id: 't3', t: 'la menos segura' }] },
      { id: 'db', t: 'Doble barrera', c: 'verde', l: [{ id: 'd1', t: 'dos cortafuegos' }, { id: 'd2', t: 'más segura' }, { id: 'd3', t: 'mejor de fabricantes distintos' }] },
    ], { titulo: 'Dos arquitecturas' }),
    nat: T('oficina', [
      muneco('nt', 'funcionario', 200, 'NAT'), muneco('cf', 'policia', 560, 'Cortafuegos'),
      boc('b1', 'Traduzco direcciones', 200, 345, 340), boc('b2', 'Yo autorizo', 560, 345, 240), sobre('so', 70, 220),
    ]),
    vlan: T('oficina', [
      muneco('inv', 'persona4', 80, 'Visita'), muneco('ac', 'policia', 410, 'ACL'), muneco('nom', 'funcionaria', 710, 'Nóminas'),
      rot('v1', 'VLAN visitas', 120, 190, 220, 'gris'), rot('v2', 'VLAN nóminas', 680, 190, 220, 'gris'), rot('c2', 'VLAN = capa 2', 400, 105, 300),
      rot('mic', 'microsegmentación', 400, 210, 300, 'verde'), boc('no', 'No pasas', 410, 345, 200),
    ]),
    zt: T('sala', [
      muneco('em', 'persona2', 90, 'Empleada'), muneco('gu', 'policia', 420, 'Zero Trust'), obj('sv', 'servidor', 710, 'Nóminas'),
      rot('ide', 'identidad', 130, 150, 220), rot('dis', 'dispositivo', 400, 150, 240), rot('ctx', 'contexto', 660, 150, 220), rot('aut', 'autorización', 600, 260, 260, 'verde'),
      boc('b1', 'Abro las nóminas', 120, 345, 300),
    ]),
    nac: T('oficina', [
      obj('pc', 'portatil', 128, 'Desconocido', { z: 1.2 }), muneco('gu', 'policia', 420, 'NAC'), obj('pu', 'puerta', 690, 'La red'),
      rot('ide', 'identidad', 200, 180, 220), rot('est', 'estado del equipo', 560, 180, 340), boc('q', '¿Quién eres?', 420, 345, 240),
    ]),
    estado: T('calle', [
      muneco('tu', 'alumno', 80, 'Tú'), muneco('cf', 'policia', 390, 'Cortafuegos'), obj('web', 'servidor', 710, 'Web'),
      rot('tab', 'anotado: web · 443', 550, 130, 370, 'verde'), rot('sin', 'sin estado', 150, 130, 220, 'gris'), boc('dud', '¿Y este quién es?', 390, 345, 300),
      sobre('so', 165, 340),
    ]),
    tipos: V.capas([
      { id: 'e1', n: 1, t: 'Sin estado', s: 'paquete a paquete', c: 'gris' }, { id: 'e2', n: 2, t: 'Con estado', s: 'tabla de conexiones' },
      { id: 'e3', n: 3, t: 'De aplicación', s: 'abre otra conexión' }, { id: 'e4', n: 4, t: 'NGFW', s: 'DPI, usuario, IPS', c: 'verde' },
      { id: 'e5', n: 5, t: 'WAF', s: 'solo aplicaciones web', c: 'amb' }, { id: 'e6', n: 6, t: 'De host', s: 'un equipo' },
    ], { titulo: 'Seis cortafuegos' }),
    waf: T('calle', [
      muneco('hk', 'hacker', 65, 'Atacante'), muneco('cf', 'policia', 225, 'Filtro'), muneco('waf', 'informatica', 500, 'WAF'), obj('sv', 'servidor', 710, 'Web'),
      rot('p443', '443 abierto', 220, 210, 260, 'verde'), rot('sql', 'inyección SQL', 190, 125, 300, 'ko'), rot('xss', 'XSS', 470, 125, 140, 'ko'),
      boc('alto', '¡Alto!', 500, 345, 150), sobre('so', 130, 340),
    ]),
    app: T('oficina', [
      muneco('cli', 'persona', 80, 'Cliente'), muneco('px', 'funcionaria', 400, 'Proxy'), obj('sv', 'servidor', 720, 'Correo'),
      rot('c1', 'conexión 1', 220, 200, 230), rot('c2', 'conexión 2', 580, 200, 230, 'verde'), rot('smtp', 'entiende SMTP', 400, 110, 300),
      sobre('so', 160, 340), sobre('so2', 500, 340),
    ]),
    lateral: T('oficina', [
      obj('inf', 'portatil', 108, 'Infectado'), emo('vi', '🦠', 108, 440, 70), muneco('gh', 'policia', 370, 'De host'), muneco('tu', 'alumno', 520, 'Tú'), obj('mu', 'muro', 692, 'Perímetro'),
      rot('nv', 'no lo ve', 692, 300, 170, 'gris'), boc('no', 'Aquí no entras', 370, 345, 260), sobre('so', 180, 500),
    ]),
    reglas: V.codigo([
      { id: 'r1', x: '1  internet → dmz    443    permitir' }, { id: 'r2', x: '2  internet → dmz     80    permitir' },
      { id: 'r3', x: '3  lan → internet    443    permitir' }, { id: 'r4', x: '4  lan → dmz          22    permitir' },
      { id: 'r5', x: '5  todo lo demás            denegar', c: 'amb' },
      { id: 'p1', x: 'internet → dmz 443:  regla 1, pasa', c: 'verde' }, { id: 'p2', x: 'internet → dmz 22:   regla 5, fuera', c: 'ko' }, { id: 'p3', x: 'dmz → lan 3306:      regla 5, fuera', c: 'ko' },
    ], { titulo: 'La primera que casa' }),
    orden: V.codigo([
      { id: 't1', x: 'Primero la general:', c: 'ko' }, { id: 'g1', x: '1  cualquiera → dmz   todo  permitir' }, { id: 'g2', x: '2  lan → dmz          3306  denegar' },
      { id: 't2', x: 'Primero la excepción:', c: 'verde' }, { id: 'e1x', x: '1  lan → dmz          3306  denegar' }, { id: 'e2x', x: '2  cualquiera → dmz   todo  permitir' },
    ], { titulo: 'El orden manda' }),
    juegos: V.codigo([
      { id: 'j1', x: '1  lan → internet   443   permitir' }, { id: 'j2', x: '2  lan → juegos     443   denegar' }, { id: 'j3', x: '3  todo lo demás          denegar' },
    ], { titulo: 'Otra oficina' }),
    higiene: V.tarjetas([
      { id: 'dd', e: '🚫', t: 'Denegar por defecto' }, { id: 'ju', e: '📝', t: 'Justificar' }, { id: 'li', e: '🎯', t: 'Limitar origen y destino' },
      { id: 'pr', e: '🙋', t: 'Propietario' }, { id: 'ca', e: '📅', t: 'Caducidad' }, { id: 'pb', e: '🧪', t: 'Probar y revisar' },
    ], { titulo: 'Reglas bien llevadas' }),
    riesgos: V.tarjetas([
      { id: 'any', e: '♾️', t: 'any-any permanente', c: 'ko' }, { id: 'adm', e: '🔓', t: 'Administración abierta a Internet', c: 'ko' },
      { id: 'tra', e: '❔', t: 'Reglas sin trazabilidad', c: 'ko' },
    ], { titulo: 'Señales de riesgo' }),
    salida: T('calle', [
      obj('inf', 'servidor', 90, 'Infectado'), emo('vi', '🦠', 90, 330, 60), muneco('gu', 'policia', 420, 'Salida'), muneco('mc', 'hacker', 682, 'Mando y control'),
      rot('eg', 'egress: solo lo previsto', 420, 200, 440), boc('no', 'Tú no sales', 420, 345, 220), sobre('so', 180, 340),
    ]),
    perfiles: V.tarjetas([
      { id: 'dom', e: '🏢', t: 'Dominio', s: 'la red de la organización' }, { id: 'pri', e: '🏠', t: 'Privado', s: 'redes de confianza' },
      { id: 'pubx', e: '☕', t: 'Público', s: 'el más restrictivo', c: 'amb' },
    ], { cols: 1, titulo: 'Windows: tres perfiles' }),
    cafe: T('sala', [
      muneco('tu', 'alumno', 140, 'Tú'), { id: 'mesa', o: 'mesa', x: 370, w: 230 }, obj('pc', 'portatil', 340, undefined, { y: 508 }), emo('cafe', '☕', 440, 508, 60), muneco('cam', 'persona3', 670, 'Camarera'),
      rot('rw', 'Wi-Fi de cafetería', 520, 160, 360), rot('pub', 'perfil público', 290, 300, 280, 'ko'),
    ]),
    netsh: V.codigo([
      { id: 'n1', x: 'netsh advfirewall firewall add rule' }, { id: 'n2', x: '  name="Web interna"' }, { id: 'n3', x: '  dir=in          (in, out)' },
      { id: 'n4', x: '  action=allow    (allow, block, bypass)' }, { id: 'n5', x: '  protocol=TCP' }, { id: 'n6', x: '  localport=8080' },
    ], { titulo: 'Windows' }),
    linux: V.codigo([
      { id: 'l0', x: 'zonas: public dmz internal trusted', c: 'amb' }, { id: 'l1', x: 'firewall-cmd --permanent --zone=public' }, { id: 'l2', x: '    --add-service=https' },
      { id: 'l3', x: 'firewall-cmd --reload', c: 'verde' }, { id: 'l4', x: 'regla enriquecida (rich rule):', c: 'amb' }, { id: 'l5', x: '  source address="172.19.50.0/27"' }, { id: 'l6', x: '  port="3306" protocol="tcp"  accept' },
    ], { titulo: 'Linux con firewalld' }),
    proxyd: T('oficina', [
      muneco('em', 'persona2', 70, 'Empleada'), muneco('tu', 'alumno', 210, 'Tú'), muneco('px', 'funcionaria', 450, 'Proxy directo'), obj('int', 'servidor', 720, 'Internet'),
      rot('pide', 'pide usuario', 200, 140, 260), rot('filtra', 'filtra URL', 470, 140, 230), rot('reg', 'registra', 690, 140, 170),
      rot('ca', 'CA propia', 170, 235, 210, 'gris'), rot('sq', 'Squid: 3128', 450, 250, 250, 'verde'), rot('tr', 'transparente: NAT', 640, 335, 290, 'gris'),
      sobre('so', 130, 340),
    ]),
    cache: T('oficina', [
      muneco('p1', 'persona', 70), muneco('p2', 'persona2', 180), muneco('p3', 'persona3', 290), muneco('px', 'funcionaria', 500, 'Proxy'), obj('web', 'servidor', 720, 'Web'),
      rot('n20', '20 piden la misma', 190, 190, 340), rot('una', 'una sola petición', 610, 190, 330, 'verde'), rot('cch', 'caché', 430, 310, 150),
      sobre('so', 590, 340),
    ]),
    proxyi: T('calle', [
      muneco('cl', 'persona', 70, 'Cliente'), muneco('px', 'funcionario', 330, 'Proxy inverso'), obj('s1', 'servidor', 540, undefined, { z: .7 }), obj('s2', 'servidor', 640, undefined, { z: .7 }), obj('s3', 'servidor', 740, undefined, { z: .7 }),
      rot('ejm', 'Nginx · HAProxy', 190, 115, 320, 'gris'), rot('tls', 'termina TLS', 250, 210, 250), rot('rep', 'reparte', 540, 210, 180), rot('ocu', 'oculta', 690, 320, 170, 'gris'), rot('waf', 'WAF', 420, 310, 140, 'verde'),
      sobre('so', 130, 340),
    ]),
    ids: T('datos', [
      obj('pc', 'portatil', 108, 'Equipo'), muneco('se', 'informatica', 400, 'IDS'), obj('sv', 'servidor', 710, 'Servidor'),
      rot('sp', 'copia: TAP o SPAN', 165, 245, 300), boc('al', '¡Alerta!', 400, 345, 170), sobre('so', 130, 200), sobre('cp', 400, 200),
    ]),
    ips: T('datos', [
      obj('pc', 'portatil', 108, 'Equipo'), muneco('gu', 'policia', 400, 'IPS'), obj('sv', 'servidor', 710, 'Servidor'),
      rot('lin', 'en línea', 170, 140, 200), rot('mal', 'mal ajustado: corta lo bueno', 550, 140, 450, 'ko'), boc('cor', '¡Cortado!', 400, 345, 200), sobre('so', 130, 240),
    ]),
    metodos: V.columnas([
      { id: 'fir', t: 'Firmas', l: [{ id: 'f1', t: 'patrones conocidos' }, { id: 'f2', t: 'ciego ante un zero-day' }] },
      { id: 'ano', t: 'Anomalías', c: 'amb', l: [{ id: 'a1', t: 'aprende lo normal' }, { id: 'a2', t: 'más falsos positivos' }, { id: 'a3', t: 'requiere ajuste' }] },
    ], { titulo: 'Cómo detecta' }),
    sitios: V.tarjetas([
      { id: 'nids', e: '🌐', t: 'NIDS: la red', s: 'Snort, Suricata' }, { id: 'hids', e: '💻', t: 'HIDS: un equipo', s: 'OSSEC' }, { id: 'waz', e: '🧩', t: 'Wazuh', s: 'HIDS y SIEM' },
      { id: 'wips', e: '📶', t: 'WIPS', s: 'la Wi-Fi' }, { id: 'nba', e: '📈', t: 'NBA', s: 'tráfico inusual' },
    ], { titulo: 'Dónde vigila' }),
    falsas: V.barras([
      { id: 'br', v: .067, g: '36', t: 'ataques reales', c: 'verde' }, { id: 'bf', v: .933, g: '500', t: 'falsas: 93,3 %', c: 'ko' },
    ], { titulo: '536 alertas' }),
    cuenta: V.grande([
      { id: 'al', g: '200', t: 'alertas' }, { id: 're', g: '20', t: 'ataques de verdad' }, { id: 'pc', g: '10 %', t: 'de las alertas' },
    ]),
    cuenta2: V.grande([
      { id: 'al', g: '100', t: 'alertas' }, { id: 're', g: '9', t: 'ataques de verdad' }, { id: 'pc', g: '9 %', t: 'de las alertas' },
    ]),
    siem: V.pasos([
      { id: 'p1', t: 'Recoger', s: 'agentes o syslog' }, { id: 'p2', t: 'Normalizar', s: 'un formato común' }, { id: 'p3', t: 'Correlacionar', s: 'unir fuentes' },
      { id: 'p4', t: 'Alertar', s: 'priorizado, sin repetidas' }, { id: 'p5', t: 'Investigar', s: 'analista del SOC' }, { id: 'p6', t: 'Responder', s: 'contener y aprender' },
    ], { titulo: 'El SIEM' }),
    correl: T('datos', [
      muneco('vpn', 'funcionario', 90, 'VPN'), muneco('sm', 'informatica', 400, 'SIEM'), muneco('fi', 'funcionaria', 710, 'Ficheros'),
      rot('r1', '3 fallos y entra', 150, 260, 290, 'amb'), rot('r2', 'descarga masiva', 650, 260, 290, 'amb'), rot('r3', 'menos de 60 s', 400, 140, 280, 'ko'),
      boc('al', '¡Alerta: Ana!', 400, 345, 230), obj('d1', 'papel', 180, undefined, { y: 520 }), obj('d2', 'papel', 620, undefined, { y: 520 }),
    ]),
    cuidados: T('datos', [
      muneco('hk', 'hacker', 65, 'Atacante'), obj('mu', 'muro', 265, undefined, { z: .8 }), obj('reg', 'papel', 430, 'Registros', { z: 1.8 }), muneco('an', 'informatica', 630, 'Analista'),
      emo('rel', '⏰', 630, 310, 80), rot('hora', 'hora sincronizada', 600, 200, 350, 'verde'), rot('ret', 'retención protegida', 240, 300, 380, 'verde'),
    ]),
    soar: T('oficina', [
      muneco('so', 'obrera', 90, 'SOAR'), obj('pb', 'papel', 245, 'playbook', { z: 1.4 }), obj('pc', 'portatil', 620, 'Equipo'),
      rot('r1', 'bloquear IP', 210, 220, 240), rot('r2', 'aislar equipo', 620, 300, 270), rot('r3', 'abrir ticket', 350, 320, 230), rot('nf', 'NetFlow: quién habló con quién', 400, 110, 520, 'gris'),
    ]),
    miel: T('campo', [
      muneco('hk', 'hacker', 65, 'Atacante'), obj('hp', 'servidor', 310, 'Señuelo'), obj('pa', 'papel', 465, 'Clave falsa', { z: 1.3 }), obj('n1', 'servidor', 600, undefined, { z: .8 }), obj('n2', 'servidor', 710, undefined, { z: .8 }),
      rot('bj', 'baja interacción', 180, 150, 320, 'verde'), rot('alta', 'alta: más riesgo', 540, 150, 320, 'ko'), rot('ht', 'honeytoken', 440, 320, 220), rot('hn', 'honeynet', 660, 320, 190),
    ]),
    respuesta: V.pasos([
      { id: 'v', t: 'Validar' }, { id: 'd', t: 'Delimitar' }, { id: 'co', t: 'Contener', s: 'por ejemplo, bloquear una IP' },
      { id: 'er', t: 'Erradicar' }, { id: 'rc', t: 'Recuperar' }, { id: 'le', t: 'Lecciones' },
    ], { titulo: 'Ante una alerta' }),
    utm: V.caja({ id: 'u', t: 'UTM: todo en una caja' }, [
      { id: 'fw', e: '🧱', t: 'Cortafuegos' }, { id: 'av', e: '🦠', t: 'Antivirus de pasarela' }, { id: 'ip', e: '🚨', t: 'IDS / IPS' }, { id: 'wb', e: '🌐', t: 'Filtrado web' },
    ]),
    cierre: T('calle', [
      muneco('hk', 'hacker', 65, 'Atacante'), muneco('cf', 'policia', 225, 'Filtro'), muneco('waf', 'informatica', 385, 'WAF'), muneco('ob', 'obrera', 535, 'Parches'), obj('sv', 'servidor', 715, 'Web'),
      rot('p443', '443 publicado', 225, 250, 270, 'verde'), rot('cap', 'varias capas', 500, 140, 270, 'verde'), rot('det', 'y alguien que avise', 620, 250, 330), sobre('so', 130, 340),
    ]),
  };
});
