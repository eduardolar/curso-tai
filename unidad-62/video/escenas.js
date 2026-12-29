// Dibujos del tema 62.
DIBUJOS(V => {
  // «Tú» es siempre el mismo muñeco
  const yo = (x, o = {}) => ({ id: 'yo', q: 'persona', x, t: 'Tú', ...o });
  return {
    // --- Gancho y final ---
    banco: V.teatro('calle', [
      { id: 'dir', r: 'bien escrita', x: 130, y: 230, w: 230, c: 'verde' }, { id: 'dns', r: 'DNS alterado', x: 400, y: 150, w: 270, c: 'ko' }, { id: 'hosts', r: 'fichero hosts', x: 420, y: 240, w: 270, c: 'ko' }, { id: 'ph', r: 'pharming', x: 660, y: 150 },
      { id: 'real', o: 'edificio', x: 350, t: 'Tu banco' }, { id: 'falsa', o: 'casa', x: 695, t: 'Web falsa' }, yo(110), { id: 'hk', q: 'hacker', x: 515, t: 'Atacante' },
      { id: 'so', o: 'sobre', x: 205, y: 520, z: .8 }, { id: 'duda', e: '❓', x: 250, y: 345, s: 90 },
    ]),
    // --- Tríada y riesgo ---
    expediente: V.teatro('oficina', [
      { id: 'c', r: 'confidencialidad', x: 170, y: 150, w: 310 }, { id: 'i', r: 'integridad', x: 440, y: 240, c: 'amb' }, { id: 'd', r: 'disponibilidad', x: 620, y: 150, w: 300, c: 'verde' },
      { id: 'fu', q: 'funcionaria', x: 110, t: 'Funcionaria' }, { id: 'me', o: 'mesa', x: 330, w: 150 }, { id: 'doc', o: 'papel', x: 330, y: 508, z: 1.1, t: 'Expediente' },
      { id: 'hk', q: 'hacker', x: 690, t: 'Intruso' }, { id: 'oreja', e: '👂', x: 655, y: 420, s: 80 }, { id: 'lapiz', e: '✏️', x: 430, y: 420, s: 80 }, { id: 'corta', e: '✂️', x: 225, y: 430, s: 80 },
    ]),
    modos: V.tabla(['Ataque', 'Hace', 'Rompe'], [
      { id: 'interr', c: ['Interrupción', 'corta', 'disponibilidad'] }, { id: 'interc', c: ['Intercepción', 'escucha', 'confidencialidad'] },
      { id: 'modif', c: ['Modificación', 'altera', 'integridad'] }, { id: 'fabri', c: ['Fabricación', 'inventa', 'autenticidad'] },
    ], { titulo: 'Cuatro formas de atacar' }),
    permisos: V.teatro('oficina', [
      { id: 'ok', r: 'clave correcta', x: 180, y: 230, c: 'verde' }, { id: 'per', r: '¿tiene permiso?', x: 560, y: 150, w: 310, c: 'ko' },
      { id: 'em', q: 'persona3', x: 130, t: 'Empleado' }, { id: 'pu', o: 'puerta', x: 445, t: 'Otra sección' }, { id: 'doc', o: 'papel', x: 640, y: 560, z: 1.4, t: 'Ajeno' },
    ]),
    riesgo: V.tarjetas([
      { id: 'mit', e: '🔧', t: 'Mitigar', s: 'controles' }, { id: 'tra', e: '🤝', t: 'Transferir', s: 'seguro', c: 'amb' },
      { id: 'ace', e: '📝', t: 'Aceptar', s: 'documentado', c: 'gris' }, { id: 'evi', e: '🗑️', t: 'Evitar', s: 'fuera la actividad', c: 'verde' },
    ], { titulo: 'Riesgo = probabilidad × impacto' }),
    // --- CPD ---
    energia: V.teatro('datos', [
      { id: 'corte', r: 'sin luz', x: 110, y: 150, c: 'ko' }, { id: 'seis', r: 'corte: 6 horas', x: 180, y: 250, c: 'ko' }, { id: 'quince', r: 'SAI: 15 min', x: 510, y: 250 },
      { id: 'sai', e: '🔋', x: 290, y: 560, s: 120, t: 'SAI' }, { id: 'gru', e: '⛽', x: 470, y: 560, s: 120, t: 'Grupo electrógeno' },
      { id: 'srv', o: 'servidor', x: 690, t: 'Racks' }, { id: 'tec', q: 'obrera', x: 110, t: 'Técnica' },
      { id: 'mag', r: 'magnetotérmico', x: 200, y: 150, w: 330 }, { id: 'dif', r: 'diferencial', x: 590, y: 150, c: 'verde' },
    ]),
    modulos: V.teatro('datos', [
      { id: 'nec', r: 'hacen falta 2', x: 210, y: 230, c: 'verde' }, { id: 'hay', r: 'hay 4', x: 580, y: 230 },
      { id: 'm1', o: 'servidor', x: 110, t: 'SAI 1' }, { id: 'm2', o: 'servidor', x: 290, t: 'SAI 2' }, { id: 'm3', o: 'servidor', x: 470, t: 'SAI 3' }, { id: 'm4', o: 'servidor', x: 650, t: 'SAI 4' },
    ]),
    esclusa: V.teatro('oficina', [
      { id: 'tg', r: 'tailgating', x: 160, y: 150, c: 'ko' }, { id: 'es', r: 'esclusa', x: 580, y: 150, c: 'verde' },
      { id: 'p1', o: 'puerta', x: 440 }, { id: 'p2', o: 'puerta', x: 650 },
      { id: 'op', q: 'informatica', x: 300, t: 'Operadora' }, { id: 'in', q: 'hacker', x: 100, t: 'Sin tarjeta' },
      { id: 'gas', e: '🧯', x: 190, y: 280, s: 90 }, { id: 'gl', r: 'gases limpios', x: 420, y: 270, c: 'gris' },
    ]),
    tiers: V.tabla(['Tier', 'Disponible', 'Parada/año'], [
      { id: 't1', c: ['I', '99,671 %', '28,8 h'] }, { id: 't2', c: ['II', '99,741 %', '22,7 h'] }, { id: 't3', c: ['III', '99,982 %', '1,6 h'] }, { id: 't4', c: ['IV', '99,995 %', '0,4 h'], k: 'verde' },
    ], { titulo: 'TIA-942 y Uptime' }),
    medidas: V.tarjetas([
      { id: 'pue', g: 'PUE', t: 'total / TI', s: 'mejor cerca de 1' }, { id: 'rto', g: 'RTO', t: 'cuánto tardas', c: 'amb' }, { id: 'rpo', g: 'RPO', t: 'cuánto pierdes', c: 'verde' },
    ], { cols: 1 }),
    plazos: V.teatro('oficina', [
      { id: 'v', r: 'volver: 4 horas', x: 230, y: 160, w: 320 }, { id: 'p', r: 'perder: 15 min', x: 580, y: 250, w: 320, c: 'verde' },
      { id: 'jf', q: 'funcionaria', x: 200, t: 'Jefa' }, { id: 'srv', o: 'servidor', x: 590, t: 'Servicio' }, { id: 'b', b: '¡Se ha caído!', x: 200, y: 345 },
    ]),
    contador: V.teatro('datos', [
      { id: 'tot', r: 'total: 2.000 kWh', x: 210, y: 180, w: 360 }, { id: 'ti', r: 'TI: 1.600 kWh', x: 600, y: 180, w: 330, c: 'verde' },
      { id: 'cpd', o: 'edificio', x: 200, t: 'Todo el CPD' }, { id: 'srv', o: 'servidor', x: 600, t: 'Equipos de TI' }, { id: 'tec', q: 'obrera', x: 400, t: 'Técnica' },
    ]),
    // --- Personas y malware ---
    engano: V.teatro('oficina', [
      { id: 'ph', r: 'phishing', x: 110, y: 150, c: 'gris' }, { id: 'sp', r: 'spear phishing', x: 400, y: 150, w: 300 }, { id: 'wh', r: 'whaling', x: 675, y: 150, c: 'ko' },
      { id: 'sm', r: 'SMS: smishing', x: 190, y: 250, w: 320, c: 'gris' }, { id: 'vi', r: 'voz: vishing', x: 590, y: 250, w: 300, c: 'gris' },
      { id: 'hk', q: 'hacker', x: 110, t: 'Estafador' }, { id: 'jefa', q: 'presidente', x: 660, t: 'Directivo', ropa: '#6b2d5c' }, yo(400),
      { id: 'so', o: 'sobre', x: 195, y: 500 }, { id: 'movil', o: 'movil', x: 295, y: 595, z: .7 }, { id: 'dame', b: '¡Dame tu clave!', x: 110, y: 345, w: 270 },
    ]),
    trampas: V.tarjetas([
      { id: 'pre', e: '🎭', t: 'Pretexting', s: 'historia inventada' }, { id: 'bai', e: '💾', t: 'Baiting', s: 'USB señuelo', c: 'amb' }, { id: 'qui', e: '🤝', t: 'Quid pro quo', s: 'ayuda a cambio' },
      { id: 'tai', e: '🚪', t: 'Tailgating', s: 'colarse', c: 'gris' }, { id: 'hoa', e: '📢', t: 'Hoax', s: 'bulo', c: 'verde' },
    ]),
    usb: V.teatro('calle', [
      { id: 'et', r: 'Nóminas 2026', x: 385, y: 260, w: 270 }, yo(130), { id: 'usb', e: '💾', x: 420, y: 590, s: 90 }, { id: 'pc', o: 'portatil', x: 650, z: 1.2, t: 'Tu portátil' },
      { id: 'b', b: '¿Qué habrá?', x: 130, y: 345 }, { id: 'n', r: 'baiting', x: 670, y: 260, w: 180, c: 'ko' },
    ]),
    bichos: V.teatro('oficina', [
      { id: 'vi', r: 'virus', x: 110, y: 150, c: 'gris' }, { id: 'gu', r: 'gusano', x: 420, y: 150, c: 'verde' }, { id: 'tr', r: 'troyano', x: 660, y: 150, c: 'amb' },
      { id: 'pc1', o: 'portatil', x: 110, z: .9 }, { id: 'pc2', o: 'portatil', x: 420, z: .9 }, { id: 'pc3', o: 'portatil', x: 660, z: .9 },
      { id: 'us', q: 'persona3', x: 262, t: 'Usuario' }, { id: 'f', o: 'papel', x: 110, y: 490 }, { id: 'g', e: '🐛', x: 110, y: 480, s: 80 }, { id: 'caja', e: '🎁', x: 660, y: 480, s: 90 },
      { id: 'clic', b: 'Lo abro', x: 262, y: 345 }, { id: 'ran', r: 'ransomware: rescate', x: 400, y: 250, w: 420, c: 'ko' },
    ]),
    especies: V.tarjetas([
      { id: 'key', e: '⌨️', t: 'Keylogger', s: 'teclas' }, { id: 'roo', e: '🫥', t: 'Rootkit', s: 'se oculta', c: 'amb' }, { id: 'bac', e: '🚪', t: 'Backdoor', s: 'puerta trasera' },
      { id: 'bot', e: '🧟', t: 'Botnet', s: 'zombis con C&C', c: 'verde' }, { id: 'ads', e: '📣', t: 'Adware', s: 'anuncios', c: 'gris' }, { id: 'spy', e: '🕵️', t: 'Spyware', s: 'espía' },
    ]),
    // --- Red ---
    amplifica: V.teatro('datos', [
      { id: 'orig', r: 'origen: la víctima', x: 200, y: 150, w: 370, c: 'ko' }, { id: 'ser', r: 'DNS, NTP, memcached', x: 560, y: 240, w: 430 },
      { id: 'at', q: 'hacker', x: 90, t: 'Atacante' }, { id: 'sv', o: 'servidor', x: 420, t: 'Servicio' }, { id: 'vic', q: 'persona2', x: 690, t: 'Víctima' },
      { id: 'p', o: 'sobre', x: 180, y: 480, z: .8 }, { id: 'g1', o: 'sobre', x: 470, y: 410, z: 1.15 }, { id: 'g2', o: 'sobre', x: 470, y: 510, z: 1.15 }, { id: 'au', b: '¡Para!', x: 690, y: 345 },
    ]),
    difusion: V.teatro('datos', [
      { id: 'bc', r: 'a difusión', x: 240, y: 150, c: 'gris' }, { id: 'sm', r: 'echo ICMP: Smurf', x: 220, y: 240, w: 380 }, { id: 'fr', r: 'echo UDP: Fraggle', x: 590, y: 150, w: 390, c: 'verde' },
      { id: 'at', q: 'hacker', x: 90, t: 'Atacante' }, { id: 'e1', q: 'funcionario', x: 300 }, { id: 'e2', q: 'funcionaria', x: 420 }, { id: 'e3', q: 'informatica', x: 545 }, { id: 'vic', q: 'persona2', x: 690, t: 'Víctima' },
      { id: 'p', o: 'sobre', x: 180, y: 480, z: .8 }, { id: 'g', o: 'sobre', x: 420, y: 340, z: .7 },
    ]),
    enmedio: V.teatro('oficina', [
      { id: 'mitm', r: 'hombre en el medio', x: 400, y: 150, w: 390, c: 'ko' }, { id: 'arp', r: 'ARP spoofing', x: 400, y: 250, w: 300 },
      { id: 'pc', q: 'funcionaria', x: 110, t: 'Equipo' }, { id: 'rt', q: 'policia', x: 690, t: 'Router' }, { id: 'hk', q: 'hacker', x: 400, t: 'Atacante' },
      { id: 'so', o: 'sobre', x: 180, y: 500 }, { id: 'b', b: 'Yo soy el router', x: 400, y: 345, w: 300 },
    ]),
    nombres: V.tarjetas([
      { id: 'pois', e: '☠️', t: 'DNS poisoning', s: 'caché corrompida' }, { id: 'snif', e: '👂', t: 'Sniffing', s: 'modo promiscuo', c: 'amb' }, { id: 'scan', e: '🔍', t: 'Barrido', s: 'puertos abiertos', c: 'gris' },
      { id: 'bgp', e: '🛣️', t: 'BGP hijacking', s: 'prefijos ajenos', c: 'verde' }, { id: 'rpki', e: '🛂', t: 'RPKI', s: 'quién puede anunciar', c: 'verde' }, { id: 'mac', e: '🎭', t: 'MAC spoofing', s: 'otra MAC' },
    ]),
    // --- Aplicaciones y claves ---
    sql: V.codigo([
      { id: 'q1', x: "SELECT nombre FROM usuarios" }, { id: 'q2', x: "WHERE nombre='admin'--'", c: 'ko' }, { id: 'q3', x: "  AND clave='cualquiera'", c: 'gris' },
      { id: 'q4', x: "Entra admin sin la clave", c: 'amb' }, { id: 'q5', x: "Parametrizada: el texto es un dato", c: 'verde' },
    ], { titulo: 'Inyección SQL' }),
    web: V.tarjetas([
      { id: 'xss', g: 'XSS', t: 'script en otros navegadores', s: 'escapar salida, CSP' }, { id: 'csrf', g: 'CSRF', t: 'petición con tu sesión', s: 'token, SameSite', c: 'amb' }, { id: 'path', g: '../', t: 'path traversal', s: 'lista blanca', c: 'verde' },
    ], { cols: 1 }),
    puertas: V.teatro('calle', [
      { id: 'n', r: 'una clave, 500 cuentas', x: 400, y: 150, w: 470, c: 'ko' }, { id: 'k', r: 'Temporal2026', x: 170, y: 250, w: 290 },
      { id: 'p1', o: 'puerta', x: 310 }, { id: 'p2', o: 'puerta', x: 490 }, { id: 'p3', o: 'puerta', x: 670 }, { id: 'hk', q: 'hacker', x: 90, t: 'Atacante' },
      { id: 'sp', r: 'password spraying', x: 560, y: 250, w: 380, c: 'verde' },
    ]),
    claves_mal: V.tarjetas([
      { id: 'bru', e: '🔨', t: 'Fuerza bruta', s: 'todas' }, { id: 'dic', e: '📖', t: 'Diccionario', s: 'habituales' }, { id: 'rai', e: '🌈', t: 'Rainbow table', s: 'hash precalculado', c: 'amb' },
      { id: 'stu', e: '♻️', t: 'Stuffing', s: 'filtradas', c: 'amb' }, { id: 'pth', e: '🎟️', t: 'Pass-the-Hash', s: 'sin la clave', c: 'ko' },
    ]),
    fallos: V.tarjetas([
      { id: 'buf', e: '🥛', t: 'Desbordamiento', s: 'memoria de más' },  
      { id: 'def', e: '🛡️', t: 'ASLR, NX, canarios', s: 'defensas', c: 'verde' }, { id: 'cve', g: 'CVE', t: 'identificador', c: 'amb' }, { id: 'zero', g: '0-day', t: 'sin parche', c: 'ko' },
    ]),
    cvss: V.tabla(['CVSS 3.1', 'Severidad'], [
      { id: 'ba', c: ['0,1 a 3,9', 'baja'] }, { id: 'me', c: ['4,0 a 6,9', 'media'] }, { id: 'al', c: ['7,0 a 8,9', 'alta'], k: 'amb' }, { id: 'cr', c: ['9,0 a 10,0', 'crítica'], k: 'ko' },
    ], { titulo: 'Gravedad' }),
    parche: V.teatro('datos', [
      { id: 'a', r: '9,8 aislado', x: 160, y: 230, c: 'gris' }, { id: 'b', r: '7,5 y ya atacado', x: 590, y: 230, w: 360, c: 'ko' },
      { id: 's1', o: 'servidor', x: 75 }, { id: 'mu', o: 'muro', x: 245 }, { id: 's2', o: 'servidor', x: 535 }, { id: 'tec', q: 'informatica', x: 405, t: 'Técnica' }, { id: 'hk', q: 'hacker', x: 735, t: 'Atacante' },
    ]),
    // --- Criptografía ---
    llaves: V.teatro('sala', [
      { id: 'pub', r: 'pública de Luis', x: 190, y: 150, w: 340, c: 'verde' }, { id: 'priv', r: 'privada de Luis', x: 610, y: 150, w: 340, c: 'ko' }, { id: 'una', r: 'una sola clave', x: 400, y: 250, w: 320 },
      { id: 'ana', q: 'persona2', x: 110, t: 'Ana' }, { id: 'luis', q: 'persona3', x: 690, t: 'Luis' },
      { id: 'so', o: 'sobre', x: 250, y: 470, z: 1.3 }, { id: 'cand', e: '🔒', x: 250, y: 420, s: 60 }, { id: 'k1', e: '🔑', x: 205, y: 570, s: 70 }, { id: 'k2', e: '🔑', x: 595, y: 570, s: 70 },
    ]),
    rsa: V.pasos([
      { id: 'r1', e: '🔢', t: 'n = 61 × 53 = 3.233' }, { id: 'r2', e: '📣', t: 'Pública: (3233, 17)' }, { id: 'r3', e: '🤫', t: 'Privada: d = 2.753' }, { id: 'r4', e: '🔒', t: '65 se cifra como 2.790' },
    ], { titulo: 'RSA de juguete' }),
    algoritmos: V.columnas([
      { id: 'sim', t: 'Simétricos', l: [{ id: 's1', t: 'AES' }, { id: 's2', t: 'DES y 3DES' }, { id: 's3', t: 'ChaCha20' }] },
      { id: 'asi', t: 'Asimétricos', c: 'verde', l: [{ id: 'a1', t: 'RSA' }, { id: 'a2', t: 'ECDSA' }, { id: 'a3', t: 'Diffie-Hellman' }] },
    ]),
    aes: V.tabla(['Clave AES', 'Rondas'], [
      { id: 'k128', c: ['128 bits', '10'] }, { id: 'k192', c: ['192 bits', '12'] }, { id: 'k256', c: ['256 bits', '14'] },
    ], { titulo: 'Bloques de 128 bits' }),
    modosc: V.tarjetas([
      { id: 'ecb', g: 'ECB', t: 'patrones a la vista', c: 'ko' }, { id: 'cbc', g: 'CBC', t: 'encadena, con IV' }, { id: 'ctr', g: 'CTR', t: 'contador, paralelo' }, { id: 'gcm', g: 'GCM', t: 'cifra y autentica', c: 'verde' },
    ]),
    cuantico: V.tarjetas([
      { id: 'kem', g: 'ML-KEM', t: 'intercambio', s: 'FIPS 203', c: 'verde' }, { id: 'dsa', g: 'ML-DSA', t: 'firma', s: 'FIPS 204' }, { id: 'slh', g: 'SLH-DSA', t: 'firma con hash', s: 'FIPS 205' },
      { id: 'ecc', g: 'ECC 256', t: 'como RSA 3.072', c: 'amb' },
    ], { titulo: 'Curvas y post-cuántica' }),
    huella: V.teatro('oficina', [
      { id: 'h1', r: 'hola → b221d9db…', x: 210, y: 150, w: 390 }, { id: 'h2', r: 'Hola → e633f4fc…', x: 590, y: 250, w: 390, c: 'verde' }, { id: 'bits', r: '138 de 256 bits', x: 200, y: 250, w: 340, c: 'gris' },
      { id: 'fu', q: 'funcionario', x: 200, t: 'Funcionario' }, { id: 'maq', e: '⚙️', x: 440, y: 560, s: 130, t: 'Función hash' }, { id: 'doc', o: 'papel', x: 320, y: 540 }, { id: 'res', o: 'papel', x: 600, y: 540, t: 'Resumen' },
    ]),
    hashes: V.tabla(['Hash', 'Bits', 'Estado'], [
      { id: 'md5', c: ['MD5', '128', 'roto'], k: 'ko' }, { id: 'sha1', c: ['SHA-1', '160', 'roto'], k: 'ko' }, { id: 's256', c: ['SHA-256', '256', 'seguro'], k: 'verde' }, { id: 's512', c: ['SHA-512', '512', 'seguro'], k: 'verde' },
    ]),
    gemelos: V.teatro('oficina', [
      { id: 'igual', r: '123456 → 8d969eef…', x: 400, y: 150, w: 420, c: 'ko' }, { id: 'sa', r: 'salt A1: 777a91f1…', x: 200, y: 250, w: 375, c: 'verde' }, { id: 'sb', r: 'salt B2: 99833ecb…', x: 600, y: 250, w: 375, c: 'verde' },
      { id: 'u1', q: 'persona2', x: 170, t: 'Usuaria 1' }, { id: 'u2', q: 'persona3', x: 630, t: 'Usuario 2' }, { id: 'bd', o: 'servidor', x: 400, t: 'Base de datos' },
      { id: 'b1', b: '123456', x: 170, y: 345 }, { id: 'b2', b: '123456', x: 630, y: 345 },
    ]),
    longitud: V.tabla(['Clave', 'Se agota en'], [
      { id: 'l8', c: ['8 minúsculas', '20,9 s'], k: 'ko' }, { id: 'l95', c: ['8 de 95 signos', '7,7 días'] }, { id: 'l12', c: ['12 minúsculas', '110 días'] }, { id: 'l16', c: ['16 minúsculas', '138.000 años'], k: 'verde' },
    ], { titulo: '10.000 millones por segundo' }),
    hmac: V.teatro('sala', [
      { id: 'clave', r: 'misma clave', x: 250, y: 150, w: 280 }, { id: 'quien', r: '¿quién lo hizo?', x: 650, y: 230, w: 270, c: 'ko' },
      { id: 'e1', q: 'funcionaria', x: 110, t: 'Envía' }, { id: 'r1', q: 'funcionario', x: 390, t: 'Recibe' }, { id: 'ter', q: 'juez', x: 690, t: 'Tercero' },
      { id: 'k1', e: '🔑', x: 200, y: 500, s: 60 }, { id: 'k2', e: '🔑', x: 300, y: 500, s: 60 },
    ]),
    // --- PKI y firma ---
    cadena: V.pasos([
      { id: 'raiz', e: '🌳', t: 'CA raíz', s: 'se firma a sí misma' }, { id: 'inter', e: '🌿', t: 'CA intermedia', s: 'firmada por la raíz' }, { id: 'serv', e: '🌐', t: 'Certificado del servidor', s: 'firmado por la intermedia' },
    ], { titulo: 'Cadena de confianza' }),
    revoca: V.teatro('oficina', [
      { id: 'ocho', r: 'caduca en 8 meses', x: 210, y: 150, w: 390 }, { id: 'rev', r: 'revocado', x: 610, y: 150, c: 'ko' }, { id: 'crl', r: 'CRL: lista', x: 190, y: 250, c: 'gris' }, { id: 'ocsp', r: 'OCSP: uno', x: 590, y: 250, c: 'gris' },
      { id: 'sv', o: 'servidor', x: 110, t: 'Servidor' }, { id: 'hk', q: 'hacker', x: 340, t: 'Ladrón' }, { id: 'nav', q: 'persona3', x: 650, t: 'Cliente' }, { id: 'key', e: '🔑', x: 210, y: 500, s: 80 }, { id: 'st', b: 'Te lo grapo yo', de: 'sv', x: 110, y: 345, w: 300 },
    ]),
    firma: V.teatro('oficina', [
      { id: 'hs', r: 'hash del documento', x: 400, y: 150, w: 400 }, { id: 'priv', r: 'privada de Ana', x: 180, y: 250, w: 320, c: 'ko' }, { id: 'pub', r: 'pública de Ana', x: 620, y: 250, w: 320, c: 'verde' },
      { id: 'ana', q: 'persona2', x: 110, t: 'Ana' }, { id: 'luis', q: 'persona3', x: 690, t: 'Luis' }, { id: 'doc', o: 'papel', x: 210, y: 520, z: 1.3 }, { id: 'sello', e: '🖋️', x: 290, y: 450, s: 70 },
      { id: 'cambio', e: '✏️', x: 400, y: 430, s: 80 }, { id: 'no', b: '¡No coinciden!', x: 690, y: 345, w: 300 }, { id: 'ok', b: 'Coinciden', x: 690, y: 345 },
    ]),
    formatos: V.tarjetas([
      { id: 'cad', g: 'CAdES', t: 'cualquier fichero' }, { id: 'xad', g: 'XAdES', t: 'XML (Facturae)', c: 'amb' }, { id: 'pad', g: 'PAdES', t: 'dentro del PDF', c: 'verde' },
      { id: 'ses', e: '✍️', t: 'Simple', c: 'gris' }, { id: 'aes', e: '🔗', t: 'Avanzada', c: 'gris' }, { id: 'qes', e: '🏅', t: 'Cualificada', s: '+ certificado + QSCD', c: 'verde' },
    ]),
    // --- Acceso ---
    factores: V.teatro('sala', [
      { id: 'sa', r: 'sabes', x: 130, y: 150, c: 'gris' }, { id: 'ti', r: 'tienes', x: 400, y: 150, c: 'amb' }, { id: 'er', r: 'eres', x: 670, y: 150, c: 'verde' },
      { id: 'mfa', r: 'categorías distintas', x: 400, y: 250, w: 430 },
      { id: 'u1', q: 'persona2', x: 130 }, yo(400), { id: 'u3', q: 'persona3', x: 640 },
      { id: 'pin', b: 'Mi PIN', x: 130, y: 345 }, { id: 'mov', o: 'movil', x: 495, y: 540 }, { id: 'huella', e: '👆', x: 735, y: 470, s: 70 },
    ]),
    acceso: V.tarjetas([
      { id: 'acl', g: 'ACL', t: 'por recurso' }, { id: 'rbac', g: 'RBAC', t: 'por roles', c: 'amb' }, { id: 'abac', g: 'ABAC', t: 'por atributos', c: 'verde' }, { id: 'min', e: '🤏', t: 'Mínimo privilegio', c: 'gris' },
    ]),
    kerberos: V.teatro('oficina', [
      { id: 'as', r: 'AS', x: 370, y: 310, w: 130 }, { id: 'tgs', r: 'TGS', x: 540, y: 310, w: 150, c: 'verde' },
      { id: 'cli', q: 'persona3', x: 90, t: 'Cliente' }, { id: 'k1', q: 'funcionaria', x: 370, t: 'Portería' }, { id: 'k2', q: 'funcionario', x: 540, t: 'Taquilla' }, { id: 'sv', o: 'servidor', x: 725, t: 'Servidor' },
      { id: 'tgt', e: '🎫', x: 190, y: 500, s: 60, t: 'TGT' }, { id: 'tk', e: '🎟️', x: 250, y: 420, s: 60 },
    ]),
    protocolos: V.tarjetas([
      { id: 'ldap', g: 'LDAP', t: 'directorio', s: '389 y 636' }, { id: 'rad', g: 'RADIUS', t: 'acceso a la red', s: 'UDP 1812, 1813', c: 'amb' }, { id: 'tac', g: 'TACACS+', t: 'administrar equipos', s: 'TCP 49', c: 'amb' },
      { id: 'saml', g: 'SAML', t: 'sesión única', s: 'XML' }, { id: 'oauth', g: 'OAuth', t: 'autoriza', c: 'verde' }, { id: 'oidc', g: 'OIDC', t: 'autentica', c: 'verde' },
    ]),
    // --- Incidencias ---
    cau: V.teatro('oficina', [
      { id: 'n1', r: 'N1', x: 330, y: 230, w: 130 }, { id: 'n2', r: 'N2', x: 500, y: 230, w: 130, c: 'amb' }, { id: 'n3', r: 'N3', x: 680, y: 230, w: 130, c: 'verde' },
      { id: 'us', q: 'persona2', x: 90, t: 'Usuaria' }, { id: 't1', q: 'informatica', x: 330, t: 'CAU' }, { id: 't2', q: 'funcionario', x: 500, t: 'Especialista' }, { id: 't3', q: 'obrera', x: 680, t: 'Fabricante' },
      { id: 'b', b: '¡No imprime!', x: 90, y: 345, w: 250 }, { id: 'parte', o: 'papel', x: 205, y: 530 },
    ]),
    registros: V.tarjetas([
      { id: 'inc', e: '🚑', t: 'Incidencia', s: 'recuperar' }, { id: 'pet', e: '🛎️', t: 'Petición', s: 'del catálogo', c: 'amb' }, { id: 'pro', e: '🔎', t: 'Problema', s: 'causa común', c: 'verde' }, { id: 'cam', e: '🔁', t: 'Cambio', s: 'autorizar', c: 'gris' },
    ], { titulo: 'ITIL' }),
    matriz: V.tabla(['', 'Urgente', 'Ordinaria'], [
      { id: 'amp', c: ['Impacto amplio', 'P1', 'P2'] }, { id: 'lim', c: ['Impacto limitado', 'P2', 'P3'] },
    ], { titulo: 'Matriz de ejemplo' }),
    reloj: V.teatro('oficina', [
      { id: 'ab', r: '10:00 parte', x: 117, y: 150, w: 210, c: 'gris' }, { id: 're', r: '10:06 responden', x: 405, y: 150, w: 285, c: 'verde' }, { id: 'ok', r: '10:19 funciona', x: 660, y: 250, w: 270, c: 'ko' }, { id: 'sla', r: 'SLA: 10 y 15 min', x: 200, y: 250, w: 340 },
      { id: 'us', q: 'persona2', x: 130, t: 'Usuaria' }, { id: 'te', q: 'informatica', x: 450, t: 'Técnica' }, { id: 'pc', o: 'portatil', x: 640, z: 1.2 },
    ]),
    picerl: V.letras([
      { id: 'p', g: 'P', t: 'Preparación' }, { id: 'i', g: 'I', t: 'Identificación' }, { id: 'c', g: 'C', t: 'Contención' },
      { id: 'e', g: 'E', t: 'Erradicación' }, { id: 'r', g: 'R', t: 'Recuperación' }, { id: 'l', g: 'L', t: 'Lecciones' },
    ], { titulo: 'PICERL' }),
    equipos: V.tarjetas([
      { id: 'ccn', e: '🏛️', t: 'CCN-CERT', s: 'sector público' }, { id: 'inc', e: '🏠', t: 'INCIBE-CERT', s: 'ciudadanos, empresas', c: 'amb' }, { id: 'def', e: '🪖', t: 'ESPDEF-CERT', s: 'Defensa', c: 'verde' }, { id: 'aepd', g: '72 h', t: 'AEPD', s: 'datos personales', c: 'ko' },
    ]),
    // --- Control remoto ---
    remoto: V.teatro('sala', [
      { id: 'id', r: '¿quién llama?', x: 180, y: 150, w: 300 }, { id: 'ver', r: 'solo observar', x: 590, y: 150, w: 300, c: 'verde' }, { id: 'fin', r: 'cerrar y anotar', x: 400, y: 240, w: 330, c: 'gris' },
      { id: 'te', q: 'informatica', x: 110, t: 'Técnica' }, { id: 'us', q: 'mayor', x: 690, t: 'Usuario' }, { id: 'pc', o: 'portatil', x: 510, z: 1.1 }, { id: 'ojo', e: '👀', x: 320, y: 500, s: 80 },
      { id: 'b1', b: '¿Me deja ver?', x: 110, y: 345, w: 260 }, { id: 'b2', b: 'Sí, adelante', x: 690, y: 345, w: 250 },
    ]),
    puertos: V.tarjetas([
      { id: 'rdp', g: '3389', t: 'RDP' }, { id: 'vnc', g: '5900', t: 'VNC', c: 'amb' }, { id: 'ssh', g: '22', t: 'SSH', c: 'verde' }, { id: 'tel', g: '23', t: 'Telnet, sin cifrar', c: 'ko' },
    ], { titulo: 'Puertos TCP' }),
  };
});
