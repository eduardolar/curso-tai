// Dibujos del tema 68.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Paquete con ESP en modo transporte y en modo túnel (verde: cifrado)
  const barra = (id, x, y, w, t, c) => G(id, R(x, y, w, 110, c, 10) + T(x + w / 2, y + 55, t, w - 12, 100, { s: 34, c: 'n' }));
  const paquete = () => G('tt', T(400, 50, 'Modo transporte', 700, 60, { s: 44, c: 'gordo', f: 'Lit' }))
    + barra('ipo', 40, 100, 230, 'IP original', 'amb') + barra('esp1', 278, 100, 150, 'ESP', 'gris') + barra('dat1', 436, 100, 320, '🔒 datos', 'verde')
    + G('tu', T(400, 300, 'Modo túnel', 700, 60, { s: 44, c: 'gordo', f: 'Lit' }))
    + barra('ipn', 24, 350, 180, 'IP nueva', '') + barra('esp2', 212, 350, 120, 'ESP', 'gris') + barra('ipi', 340, 350, 240, '🔒 IP original', 'verde') + barra('dat2', 588, 350, 188, '🔒 datos', 'verde')
    + G('ley', T(400, 540, '🔒 = va cifrado', 700, 60, { s: 36, c: 'n' }));

  return {
    paquete,
    // --- Teatro ---
    porteria: V.teatro('oficina', [
      { id: 'ofi', o: 'edificio', x: 690, t: 'Oficina' },
      { id: 'idf', r: 'identificarse', x: 190, y: 170, w: 320 }, { id: 'una', r: 'una sola puerta', x: 590, y: 170, w: 340 },
      { id: 'pla', r: 'sus plantas', x: 190, y: 290, w: 320, c: 'verde' }, { id: 'ras', r: 'queda anotado', x: 590, y: 290, w: 340, c: 'verde' },
      { id: 'tec', q: 'informatica', x: 80, t: 'Técnica' }, { id: 'por', q: 'policia', x: 370, t: 'Portería' },
    ]),
    camino: V.teatro('calle', [
      { id: 'gw', o: 'puerta', x: 305, t: 'VPN o ZTNA' }, { id: 'srv', o: 'servidor', x: 725, t: 'Servidor' },
      { id: 'net', r: 'Internet', x: 130, y: 170, c: 'gris' }, { id: 'mfa', r: 'MFA', x: 305, y: 290, w: 140, c: 'verde' },
      { id: 'log', r: 'registra', x: 520, y: 170, w: 200 }, { id: 'sol', r: 'único salto', x: 640, y: 290, w: 270 },
      { id: 'tec', q: 'informatica', x: 70, t: 'Técnica' }, { id: 'bas', q: 'policia', x: 520, t: 'Bastión' },
      { id: 'so', o: 'sobre', x: 175, y: 470, z: .8 },
    ]),
    troyano: V.teatro('sala', [
      { id: 'srv', o: 'servidor', x: 715, t: 'Red interna' },
      { id: 'mfa', r: '2.º factor ✔', x: 190, y: 170, w: 300, c: 'verde' }, { id: 'tun', r: 'túnel cifrado', x: 450, y: 290, w: 300, c: 'verde' },
      { id: 'lim', r: 'no limpia el equipo', x: 580, y: 170, w: 390, c: 'ko' },
      { id: 'tco', q: 'funcionario', x: 85, t: 'Técnico' }, { id: 'por', o: 'portatil', x: 250, t: 'Su portátil' },
      { id: 'bug', e: '🐛', x: 250, y: 450, s: 90 },
    ]),
    escucha: V.teatro('calle', [
      { id: 'srv', o: 'servidor', x: 715, t: 'Servidor' },
      { id: 'tel', r: 'Telnet: en claro', x: 215, y: 170, w: 350, c: 'ko' }, { id: 'ssh', r: 'SSH: cifrado', x: 600, y: 170, w: 320, c: 'verde' },
      { id: 'tec', q: 'informatica', x: 80, t: 'Técnica' }, { id: 'cur', q: 'hacker', x: 400, t: 'Fisgón' },
      { id: 'so', o: 'sobre', x: 185, y: 460 },
      { id: 've', b: '¡Veo tu clave!', x: 400, y: 320 }, { id: 'no', b: 'No entiendo nada', x: 400, y: 320, w: 310 },
    ]),
    rdp: V.teatro('oficina', [
      { id: 'gw', o: 'puerta', x: 440, t: 'VPN o pasarela' }, { id: 'srv', o: 'servidor', x: 700, t: 'Windows' },
      { id: 'exp', r: 'RDP publicado', x: 570, y: 170, w: 330, c: 'ko' }, { id: 'nla', r: 'NLA', x: 640, y: 290, w: 140, c: 'verde' }, { id: 'mfa', r: 'MFA', x: 440, y: 290, w: 140, c: 'verde' },
      { id: 'adm', q: 'funcionario', x: 90, t: 'Admin' }, { id: 'int', q: 'hacker', x: 230, t: 'Intruso' },
      { id: 'bo', b: '¡Es muy larga!', x: 100, y: 320 },
    ]),
    huella: V.teatro('oficina', [
      { id: 'srv', o: 'servidor', x: 395, t: 'Servidor' },
      { id: 'hk', r: 'host key', x: 395, y: 170, w: 220 }, { id: 'adm2', r: 'por otro canal', x: 650, y: 290, w: 280, c: 'gris' }, { id: 'ok', r: 'coinciden ✔', x: 150, y: 290, w: 270, c: 'verde' },
      { id: 'tu', q: 'alumno', x: 85, t: 'Tú' }, { id: 'adm', q: 'funcionaria', x: 675, t: 'Administradora' },
      { id: 'fal', e: '🎭', x: 395, y: 350, s: 90 },
      { id: 'h1', o: 'papel', x: 215, y: 470 }, { id: 'h2', o: 'papel', x: 555, y: 470 },
      { id: 'q', b: '¿Coinciden?', x: 135, y: 320 },
    ]),
    llaves: V.teatro('oficina', [
      { id: 'srv', o: 'servidor', x: 690, t: 'Servidor' },
      { id: 'host', r: 'host key: el servidor', x: 560, y: 170, w: 430, c: 'gris' },
      { id: 'ana', q: 'persona3', x: 100, t: 'Ana' },
      { id: 'pri', r: '🔒 privada', x: 130, y: 290, w: 240, c: 'ko' }, { id: 'pub', r: '🔑 pública', x: 390, y: 290, w: 240, c: 'verde' },
    ]),
    bastion: V.teatro('datos', [
      { id: 'srv', o: 'servidor', x: 710, t: 'Servidores' },
      { id: 'end', r: 'endurecido', x: 250, y: 170, w: 270, c: 'verde' }, { id: 'aud', r: 'auditoría', x: 400, y: 290, w: 240 },
      { id: 'tec', q: 'informatica', x: 85, t: 'Técnica' }, { id: 'bas', q: 'policia', x: 400, t: 'Bastión' },
      { id: 'so', o: 'sobre', x: 190, y: 460 }, { id: 'no', e: '🚫', x: 600, y: 300, s: 80 }, { id: 'web', r: 'ni web ni correo', x: 610, y: 170, w: 360, c: 'ko' },
    ]),
    pam: V.teatro('sala', [
      { id: 'srv', o: 'servidor', x: 715, t: 'Servidor' },
      { id: 'gua', r: 'custodia la clave', x: 210, y: 170, w: 360 }, { id: 'rot', r: 'la rota', x: 590, y: 170, w: 220, c: 'verde' }, { id: 'gra', r: 'graba la sesión', x: 560, y: 290, w: 330, c: 'gris' },
      { id: 'tco', q: 'funcionario', x: 85, t: 'Técnico' }, { id: 'pa', q: 'funcionaria', x: 400, t: 'PAM' },
      { id: 'key', e: '🔑', x: 300, y: 470, s: 80 }, { id: 'cam', e: '📹', x: 560, y: 390, s: 80 },
    ]),
    marta: V.teatro('oficina', [
      { id: 'por', o: 'portatil', x: 320, t: 'Su sesión' },
      { id: 't1', r: '09:00 entra', x: 190, y: 170, w: 290, c: 'verde' }, { id: 't2', r: '09:30 se va', x: 190, y: 290, w: 290, c: 'gris' },
      { id: 't3', r: '10:30 se cierra', x: 590, y: 170, w: 340, c: 'ko' }, { id: 'lim', r: '1 hora sin actividad', x: 560, y: 290, w: 410 },
      { id: 'mar', q: 'persona2', x: 150, t: 'Marta' },
      { id: 'can', e: '🔒', x: 320, y: 440, s: 90 },
    ]),
    sedes: V.teatro('calle', [
      { id: 'tun', o: 'puente', x: 400, w: 260 },
      { id: 'mad', o: 'edificio', x: 110, t: 'Madrid' }, { id: 'sev', o: 'edificio', x: 690, t: 'Sevilla' },
      { id: 'sas', r: 'sitio a sitio', x: 400, y: 170, w: 320 }, { id: 'nada', r: 'puestos sin programas', x: 400, y: 290, w: 440, c: 'verde' },
      { id: 'so', o: 'sobre', x: 250, y: 440 },
    ]),
    remoto: V.teatro('calle', [
      { id: 'org', o: 'edificio', x: 690, t: 'Organización' }, { id: 'tun', o: 'puente', x: 450, w: 190 },
      { id: 'tit', r: 'acceso remoto', x: 400, y: 170, w: 340 }, { id: 'cli', r: 'con cliente VPN', x: 220, y: 290, w: 340, c: 'verde' },
      { id: 'tu', q: 'alumno', x: 85, t: 'Tú' }, { id: 'por', o: 'portatil', x: 225, t: 'Cliente' },
      { id: 'so', o: 'sobre', x: 330, y: 450 },
    ]),
    split: V.teatro('campo', [
      { id: 'org', o: 'edificio', x: 700, t: 'Organización' },
      { id: 'com', r: 'túnel completo', x: 190, y: 140, w: 340 }, { id: 'spl', r: 'split tunneling', x: 610, y: 140, w: 340, c: 'verde' },
      { id: 'net', e: '🌐', x: 400, y: 345, s: 100, t: 'Internet' },
      { id: 'tu', q: 'alumno', x: 85, t: 'Tú' },
      { id: 's1', o: 'sobre', x: 195, y: 500 }, { id: 's2', o: 'sobre', x: 195, y: 390 },
      { id: 'dos', r: 'dos mundos a la vez', x: 400, y: 225, w: 380, c: 'ko' },
    ]),
    correo: V.teatro('oficina', [
      { id: 'e50', r: 'ESP: opaco y sellado', x: 205, y: 170, w: 380, c: 'verde' }, { id: 'a51', r: 'AH: se ve, sellado', x: 600, y: 170, w: 370 },
      { id: 'n50', r: '50', x: 205, y: 290, w: 120, c: 'gris' }, { id: 'n51', r: '51', x: 600, y: 290, w: 120, c: 'gris' },
      { id: 'pe', q: 'obrera', x: 110, t: 'ESP' }, { id: 'pa', q: 'persona', x: 690, t: 'AH' },
      { id: 's1', o: 'sobre', x: 250, y: 500, z: 1.4 }, { id: 'o1', e: '🔒', x: 250, y: 420, s: 70 },
      { id: 's2', o: 'sobre', x: 545, y: 500, z: 1.4 }, { id: 'o2', e: '👀', x: 545, y: 420, s: 70 },
    ]),
    directos: V.teatro('datos', [
      { id: 'a', o: 'servidor', x: 130, t: 'Servidor A' }, { id: 'b', o: 'servidor', x: 670, t: 'Servidor B' },
      { id: 'tra', r: 'transporte', x: 400, y: 170, w: 280, c: 'verde' }, { id: 'cab', r: 'misma cabecera IP', x: 400, y: 290, w: 380 },
      { id: 'so', o: 'sobre', x: 260, y: 470, z: 1.3 },
    ]),
    nat: V.teatro('calle', [
      { id: 'srv', o: 'servidor', x: 720, t: 'Pasarela' },
      { id: 'ree', r: 'cambia direcciones', x: 400, y: 170, w: 390 }, { id: 'ah', r: 'AH: falla', x: 150, y: 290, w: 250, c: 'ko' }, { id: 'natt', r: 'ESP en UDP 4500', x: 620, y: 290, w: 340, c: 'verde' },
      { id: 'tec', q: 'informatica', x: 80, t: 'Técnica' }, { id: 'nat', q: 'obrera', x: 400, t: 'NAT' },
      { id: 'so', o: 'sobre', x: 185, y: 470 },
    ]),
    ike: V.teatro('sala', [
      { id: 'udp', r: 'IKEv2 · UDP 500', x: 400, y: 170, w: 350 }, { id: 'sa', r: 'IKE SA', x: 400, y: 290, w: 200, c: 'verde' },
      { id: 'pa', q: 'funcionaria', x: 130, t: 'Pasarela A' }, { id: 'pb', q: 'funcionario', x: 670, t: 'Pasarela B' },
      { id: 'doc', o: 'papel', x: 400, y: 440, z: 1.3 }, { id: 'ch', r: 'CHILD_SA: ESP o AH', x: 400, y: 550, w: 390 },
      { id: 'q1', b: 'Soy A, ¿y tú?', x: 150, y: 320 }, { id: 'q2', b: 'Y yo soy B', x: 650, y: 320 },
    ]),
    replay: V.teatro('noche', [
      { id: 'srv', q: 'funcionaria', x: 690, t: 'Pasarela' },
      { id: 'ven', r: 'ventana anti-repetición', x: 540, y: 170, w: 480, c: 'verde' }, { id: 'num', r: 'número ya visto', x: 560, y: 290, w: 330, c: 'ko' },
      { id: 'hk', q: 'hacker', x: 150, t: 'Atacante' },
      { id: 'so', o: 'sobre', x: 390, y: 470, z: 1.3 }, { id: 'cop', b: 'Lo mando otra vez', x: 170, y: 320, w: 330 },
    ]),
    pfs: V.teatro('noche', [
      { id: 'caj', e: '📦', x: 610, y: 570, s: 150, t: 'Grabado antes' },
      { id: 'pfs', r: 'PFS', x: 400, y: 170, w: 160, c: 'verde' }, { id: 'dh', r: 'Diffie-Hellman nuevo', x: 560, y: 290, w: 420 },
      { id: 'hk', q: 'hacker', x: 150, t: 'Atacante' },
      { id: 'key', e: '🔑', x: 270, y: 480, s: 90 }, { id: 'can', e: '🔒', x: 610, y: 420, s: 90 },
      { id: 'no', b: '¡No se abre!', x: 170, y: 320 },
    ]),
    wg: V.teatro('oficina', [
      { id: 'pub', r: 'claves públicas', x: 210, y: 170, w: 340, c: 'verde' }, { id: 'pre', r: 'IP permitidas', x: 600, y: 170, w: 330 },
      { id: 'fal', r: 'revocar, DNS, filtrar…', x: 400, y: 290, w: 470, c: 'ko' },
      { id: 'p1', q: 'informatica', x: 160, t: 'Un extremo' }, { id: 'p2', q: 'funcionario', x: 640, t: 'Otro peer' },
      { id: 'k1', e: '🔑', x: 285, y: 470, s: 80 }, { id: 'k2', e: '🔑', x: 515, y: 470, s: 80 },
    ]),
    vecino: V.teatro('calle', [
      { id: 'w2', r: 'WPA2: prueba en casa', x: 230, y: 170, w: 420, c: 'ko' }, { id: 'sae', r: 'WPA3: SAE', x: 640, y: 170, w: 260, c: 'verde' },
      { id: 'ap', e: '📶', x: 450, y: 420, s: 100, t: 'Tu Wi-Fi' },
      { id: 'vec', q: 'persona', x: 110, t: 'Vecino' }, { id: 'tu', q: 'alumno', x: 700, t: 'Tú' },
      { id: 'so', o: 'sobre', x: 560, y: 470 }, { id: 'bo', b: 'Ya probaré claves', x: 160, y: 320, w: 310 },
    ]),
    ent: V.teatro('oficina', [
      { id: 'sup', r: 'suplicante', x: 140, y: 170, w: 260, c: 'gris' }, { id: 'aut', r: 'autenticador', x: 420, y: 170, w: 280, c: 'gris' }, { id: 'sea', r: 'servidor', x: 690, y: 170, w: 210, c: 'gris' },
      { id: 'eap', r: 'EAP', x: 260, y: 290, w: 140, c: 'verde' }, { id: 'rad', r: 'RADIUS', x: 560, y: 290, w: 190, c: 'verde' },
      { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'ap', q: 'obrera', x: 410, t: 'Punto de acceso' }, { id: 'srv', q: 'funcionaria', x: 700, t: 'RADIUS' },
      { id: 'c1', e: '📜', x: 215, y: 480, s: 80 }, { id: 'c2', e: '📜', x: 595, y: 480, s: 80 },
    ]),
    visitas: V.teatro('oficina', [
      { id: 'mu', o: 'muro', x: 420 }, { id: 'srv', o: 'servidor', x: 690, t: 'Red interna' },
      { id: 'inv', r: 'invitados', x: 160, y: 170, w: 240, c: 'verde' }, { id: 'seg', r: 'segmentada', x: 420, y: 290, w: 260 },
      { id: 'vis', q: 'persona4', x: 120, t: 'Visita' },
    ]),
    lista: V.teatro('calle', [
      { id: 'ap', e: '📶', x: 640, y: 560, s: 140, t: 'Wi-Fi' },
      { id: 'ssid', r: 'SSID oculto', x: 190, y: 170, w: 300, c: 'gris' }, { id: 'mac', r: 'filtro por MAC', x: 600, y: 170, w: 330, c: 'gris' }, { id: 'cop', r: 'se copian', x: 210, y: 290, w: 260, c: 'ko' },
      { id: 'int', q: 'hacker', x: 210, t: 'Intruso' },
    ]),
    edr: V.teatro('oficina', [
      { id: 'por', o: 'portatil', x: 285, t: 'Puesto' }, { id: 'mu', o: 'muro', x: 525 },
      { id: 'av', r: 'antivirus: detecta', x: 190, y: 170, w: 360, c: 'gris' }, { id: 'ed', r: 'EDR: qué pasó', x: 600, y: 170, w: 320, c: 'verde' },
      { id: 'pro', r: 'procesos y conexiones', x: 240, y: 290, w: 440 }, { id: 'ais', r: 'aislar', x: 620, y: 290, w: 200, c: 'ko' },
      { id: 'us', q: 'persona2', x: 90, t: 'Marta' }, { id: 'seg', q: 'informatica', x: 700, t: 'Seguridad' },
      { id: 'bug', e: '🐛', x: 285, y: 430, s: 90 },
    ]),
    parche: V.teatro('oficina', [
      { id: 'srv', o: 'servidor', x: 715, t: 'Red interna' },
      { id: 'vpn', r: 'VPN y 2.º factor ✔', x: 230, y: 170, w: 390, c: 'verde' }, { id: 'sin', r: 'sin parches', x: 230, y: 290, w: 280, c: 'ko' },
      { id: 'adm', r: 'sin ser administrador', x: 585, y: 290, w: 390 },
      { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'por', o: 'portatil', x: 280, t: 'Tu portátil' },
      { id: 'bug', e: '🐛', x: 280, y: 440, s: 90 },
    ]),
    dmz: V.teatro('calle', [
      { id: 'mu', o: 'muro', x: 540 },
      { id: 'web', o: 'servidor', x: 350, t: 'Web o proxy' }, { id: 'int', o: 'servidor', x: 710, t: 'Interna' },
      { id: 'lab', r: 'DMZ', x: 350, y: 290, w: 160 }, { id: 'pue', r: 'solo lo necesario', x: 210, y: 170, w: 370, c: 'verde' },
      { id: 'vis', q: 'persona', x: 90, t: 'Internet' },
    ]),
    proveedor: V.teatro('oficina', [
      { id: 'srv', o: 'servidor', x: 690, t: 'Un sistema' },
      { id: 'ide', r: 'identidad propia', x: 200, y: 170, w: 360, c: 'verde' }, { id: 'dia', r: 'caduca en 2 días', x: 590, y: 170, w: 360 },
      { id: 'ras', r: 'con rastro', x: 200, y: 290, w: 270, c: 'gris' }, { id: 'com', r: 'cuenta compartida ✖', x: 570, y: 290, w: 420, c: 'ko' },
      { id: 'pr', q: 'obrera', x: 120, t: 'Proveedora' },
    ]),
    tren: V.teatro('campo', [
      { id: 'por', o: 'portatil', x: 600, t: 'Perdido' },
      { id: 'cif', r: 'disco cifrado', x: 190, y: 170, w: 310, c: 'verde' }, { id: 'mdm', r: 'borrado por MDM', x: 590, y: 170, w: 360 },
      { id: 'cre', r: 'credenciales anuladas', x: 400, y: 290, w: 450, c: 'ko' },
      { id: 'tu', q: 'alumno', x: 150, t: 'Tú' }, { id: 'tr', e: '🚆', x: 420, y: 560, s: 130 },
    ]),
    cortafuegos: V.teatro('calle', [
      { id: 'srv', o: 'servidor', x: 710, t: 'Pasarela' },
      { id: 'pue', r: 'abro el puerto 50', x: 210, y: 170, w: 380, c: 'ko' }, { id: 'pro', r: 'protocolo IP 50', x: 600, y: 170, w: 350, c: 'verde' },
      { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'cf', q: 'policia', x: 420, t: 'Cortafuegos' },
      { id: 'so', o: 'sobre', x: 195, y: 460 }, { id: 'no', b: 'Ese no lo conozco', x: 420, y: 320, w: 330 },
    ]),
    // --- Esquemas ---
    requisitos: V.tarjetas([
      { id: 'aut', e: '🪪', t: 'Autenticar' }, { id: 'cif', e: '🔒', t: 'Cifrar' }, { id: 'lim', e: '🚧', t: 'Limitar' },
      { id: 'reg', e: '📓', t: 'Registrar', c: 'verde' }, { id: 'rev', e: '✂️', t: 'Revocar', c: 'verde' },
    ], { titulo: 'Acceso remoto seguro' }),
    servicios: V.tarjetas([
      { id: 'ssh', g: '22', t: 'SSH', s: 'cifra', c: 'verde' }, { id: 'tel', g: '23', t: 'Telnet', s: 'en claro', c: 'ko' }, { id: 'rdp', g: '3389', t: 'RDP', s: 'TLS, NLA, MFA', c: 'amb' },
    ], { cols: 3, titulo: 'Puertos TCP' }),
    limites: V.linea([
      { id: 'l1', f: '09:00', t: 'Inicio' }, { id: 'l2', f: '09:30', t: 'Última actividad', c: 'gris' },
      { id: 'l3', f: '10:30', t: 'Cierre por inactividad', c: 'amb' }, { id: 'l4', f: '17:00', t: 'Límite absoluto', c: 'ko' },
    ]),
    registro: V.tarjetas([
      { id: 'qui', e: '🙋', t: 'Identidad individual' }, { id: 'equ', e: '💻', t: 'Equipo' }, { id: 'ini', e: '🕘', t: 'Hora de inicio' }, { id: 'fin', e: '🚪', t: 'Cierre y motivo', c: 'amb' },
    ], { titulo: 'El registro' }),
    rutas: V.columnas([
      { id: 'rb', t: 'Route-based', l: [{ id: 'r1', t: 'Interfaz lógica' }, { id: 'r2', t: 'Decide por rutas' }, { id: 'r3', t: 'ACL y routing', c: 'amb' }] },
      { id: 'pb', t: 'Policy-based', c: 'verde', l: [{ id: 'p1', t: 'Políticas' }, { id: 'p2', t: 'Selectores' }, { id: 'p3', t: 'ACL y routing', c: 'amb' }] },
    ]),
    tabla: V.tabla(['', 'Qué es'], [
      { id: 'ik', c: ['IKE SA', 'protege la negociación'] }, { id: 'chi', c: ['CHILD_SA', 'para ESP o AH'] },
      { id: 'spd', c: ['SPD', 'la política'] }, { id: 'sad', c: ['SAD', 'las SA activas'] },
    ], { titulo: 'Las piezas' }),
    niveles: V.tabla(['Nivel', 'VPN'], [
      { id: 'tra', c: ['Transporte', 'TLS · OpenVPN'], k: 'verde' }, { id: 'red', c: ['Red', 'IPsec · WireGuard'] }, { id: 'enl', c: ['Enlace', 'PPTP · L2F · L2TP'], k: 'amb' },
    ]),
    alcance: V.red([
      { id: 'web', x: 150, y: 170, e: '🌐', t: 'HTTPS' }, { id: 'uno', x: 150, y: 470, e: '📄', t: 'Una web' },
      { id: 'vpn', x: 560, y: 170, e: '🛡️', t: 'VPN TLS' }, { id: 'r1', x: 370, y: 470, e: '📁', t: 'Ficheros', w: 160 }, { id: 'r2', x: 550, y: 470, e: '🖨️', t: 'Impresora', w: 160 }, { id: 'r3', x: 720, y: 470, e: '🗄️', t: 'Datos', w: 140 },
    ], [{ id: 'h1', a: 'web', b: 'uno', flecha: 1 }, { id: 'h2', a: 'vpn', b: 'r1', flecha: 1 }, { id: 'h3', a: 'vpn', b: 'r2', flecha: 1 }, { id: 'h4', a: 'vpn', b: 'r3', flecha: 1 }]),
    escalera: V.escalera([
      { id: 'wep', g: 'WEP', t: 'obsoleto', c: 'ko' }, { id: 'tkip', g: 'WPA', t: 'con TKIP, obsoleto', c: 'ko' }, { id: 'w2', g: 'WPA2', t: 'AES-CCMP', c: 'verde' }, { id: 'w3', g: 'WPA3', t: 'SAE', c: 'verde' },
    ]),
    controles: V.tarjetas([
      { id: 'inv', e: '📋', t: 'Inventario y base segura' }, { id: 'par', e: '🩹', t: 'Parches' }, { id: 'cta', e: '👤', t: 'Sin ser admin' },
      { id: 'fw', e: '🧱', t: 'Firewall de host' }, { id: 'usb', e: '🔌', t: 'Macros y USB' }, { id: 'for', e: '🎓', t: 'Formación' },
    ], { titulo: 'El puesto' }),
    incidente: V.pasos([
      { id: 'i1', e: '✂️', t: 'Aislar' }, { id: 'i2', e: '🔍', t: 'Investigar' }, { id: 'i3', e: '🧹', t: 'Erradicar' }, { id: 'i4', e: '✅', t: 'Recuperar y verificar' },
    ]),
    subred: V.red([
      { id: 'a', x: 140, y: 200, e: '🏢', t: 'Sede A' }, { id: 'b', x: 660, y: 200, e: '🏢', t: 'Sede B' }, { id: 'n', x: 660, y: 500, e: '🆕', t: 'Subred nueva', w: 240, c: 'amb' },
      { id: 'q', x: 190, y: 480, e: '🧭', t: 'Rutas y selectores', w: 300, c: 'verde' },
    ], [{ id: 't', a: 'a', b: 'b', t: 'túnel activo' }, { id: 'l', a: 'b', b: 'n' }]),
  };
});
