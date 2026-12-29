// Dibujos del tema 66.
DIBUJOS(V => ({
  // --- Teatro ---
  gancho: V.teatro('noche', [
    { id: 'si', r: 'cifrado', x: 260, y: 150, c: 'verde' }, { id: 'dom', r: 'ese dominio', x: 540, y: 150 }, { id: 'no', r: '¿honrados? Ni idea', x: 400, y: 260, c: 'ko' },
    { id: 'tu', q: 'alumno', x: 110, t: 'Tú' }, { id: 'web', q: 'hacker', x: 660, t: 'Web tramposa' },
    { id: 'can', e: '🔒', x: 520, y: 530, s: 110 }, { id: 'duda', e: '❓', x: 110, y: 340, s: 90 }, { id: 'ojo', e: '🔎', x: 270, y: 530, s: 100 },
    { id: 'boc', b: '¡Fíate de mí!', x: 660, y: 345 },
  ]),
  tiers: V.teatro('calle', [
    { id: 'g', r: 'no paga', x: 130, y: 250, c: 'verde' }, { id: 'pag', r: 'paga y comparte', x: 400, y: 160 }, { id: 'acc', r: 'da acceso', x: 670, y: 250 }, 
    { id: 't1', q: 'presidente', x: 130, t: 'Tier 1' }, { id: 't2', q: 'funcionaria', x: 400, t: 'Tier 2' }, { id: 't3', q: 'obrera', x: 670, t: 'Tier 3' },
    { id: 'di', e: '💶', x: 330, y: 480, s: 60 },
  ]),
  ixp: V.teatro('calle', [
    { id: 'esp', r: 'Espanix', x: 270, y: 180 }, { id: 'cat', r: 'CATNIX', x: 530, y: 180 },
    { id: 'pu', o: 'puente', x: 400, w: 190, t: 'IXP' },
    { id: 'o1', q: 'persona', x: 100, t: 'Red A' }, { id: 'o2', q: 'persona2', x: 700, t: 'Red B' },
    { id: 'so', o: 'sobre', x: 230, y: 480 },
  ]),
  ftp: V.teatro('oficina', [
    { id: 'ctl', r: 'control: 21', x: 400, y: 160 }, { id: 'dat', r: 'datos', x: 640, y: 160, c: 'gris' }, { id: 'ac', r: 'activo: desde el 20', x: 560, y: 320, c: 'ko' }, { id: 'pas', r: 'pasivo: abres tú', x: 240, y: 270, c: 'verde' },
    { id: 'mu', o: 'muro', x: 300, t: 'Cortafuegos' },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 710, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 590, y: 520 }, { id: 'so2', o: 'sobre', x: 190, y: 450 },
  ]),
  camino: V.teatro('calle', [
    { id: 'dns', r: '1 · DNS: la IP', x: 210, y: 130 }, { id: 'tcp', r: '2 · conexión', x: 590, y: 130 }, { id: 'tls', r: '3 · cifrado', x: 210, y: 230, c: 'verde' }, { id: 'pet', r: '4 · petición', x: 590, y: 230 }, { id: 'res', r: '5 · respuesta', x: 210, y: 320 },
    { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 700, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 220, y: 500 }, { id: 'cdn', r: 'CDN: copias', x: 590, y: 320, c: 'azul' },
  ]),
  frag: V.teatro('oficina', [
    { id: 'url', r: ':8443/tienda?talla=m', x: 400, y: 160, w: 560, c: 'claro' }, { id: 'fr', r: '#precios: se queda', x: 210, y: 300, c: 'ko' },
    { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 700, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 230, y: 500 },
  ]),
  verbos: V.teatro('sala', [
    { id: 'get', r: 'GET: traer', x: 160, y: 110 }, { id: 'post', r: 'POST: enviar', x: 440, y: 110 }, { id: 'put', r: 'PUT: cambiar todo', x: 200, y: 210 }, { id: 'patch', r: 'PATCH: un trozo', x: 590, y: 210 }, { id: 'del', r: 'DELETE: borrar', x: 400, y: 310, c: 'ko' },
    { id: 'pide', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 700, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 220, y: 500 },
  ]),
  doble: V.teatro('oficina', [
    { id: 'f', r: 'una sola ficha', x: 560, y: 230, c: 'verde' },
    { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 700, t: 'Servidor' },
    { id: 's1', o: 'sobre', x: 230, y: 500, t: 'PUT' }, { id: 's2', o: 'sobre', x: 230, y: 400 },
  ]),
  portero: V.teatro('calle', [
    { id: 'n401', r: '401', x: 190, y: 200, w: 140 }, { id: 'n403', r: '403', x: 400, y: 170, w: 140, c: 'ko' },
    { id: 'pu', o: 'puerta', x: 660, t: 'Privado' },
    { id: 'tu', q: 'alumno', x: 110, t: 'Tú' }, { id: 'po', q: 'policia', x: 470, t: 'Servidor' },
    { id: 'c', e: '🪪', x: 340, y: 500, s: 70 },
    { id: 'b1', b: '¿Quién eres?', x: 470, y: 345 }, { id: 'b2', b: 'Sé quién eres. No.', x: 470, y: 345 },
  ]),
  cookie: V.teatro('sala', [
    { id: 'set', r: 'Set-Cookie', x: 540, y: 200 }, { id: 'co', r: 'Cookie', x: 220, y: 200, c: 'verde' },
    { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', q: 'informatica', x: 700, t: 'Servidor' },
    { id: 'ck', e: '🍪', x: 570, y: 500, s: 70 },
  ]),
  etag: V.teatro('sala', [
    { id: 'img', r: 'foto + ETag', x: 190, y: 200, c: 'claro' },
    { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', q: 'informatica', x: 700, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 220, y: 500 },
    { id: 'q', b: '¿Ha cambiado?', x: 140, y: 345 }, { id: 'r', b: '304: usa tu copia', x: 660, y: 345 },
  ]),
  flujos: V.teatro('datos', [
    { id: 'x', r: 'paquete perdido', x: 400, y: 110, c: 'ko' },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 710, t: 'Servidor' },
    { id: 'a', o: 'sobre', x: 250, y: 200, t: 'foto 1' }, { id: 'b', o: 'sobre', x: 250, y: 330, t: 'foto 2' }, { id: 'c', o: 'sobre', x: 250, y: 460, t: 'foto 3' },
  ]),
  saludo: V.teatro('oficina', [
    { id: 'fin', r: '1 ida y vuelta', x: 400, y: 120, c: 'verde' },
    { id: 'tu', q: 'alumno', x: 110, t: 'Tú' }, { id: 'sv', q: 'informatica', x: 690, t: 'Servidor' },
    { id: 'cert', o: 'papel', x: 550, y: 500, t: 'certificado' },
    { id: 'h1', b: 'ClientHello + mi clave', x: 180, y: 345, w: 320 }, { id: 'h2', b: 'ServerHello + mi clave', x: 620, y: 345, w: 320 }, { id: 'h3', b: 'Esa no, dame otra', x: 640, y: 345 },
  ]),
  cadena: V.teatro('oficina', [
    { id: 'nav', r: 'ya en tu navegador', x: 190, y: 220, c: 'verde' }, { id: 'priv', r: 'privada: en casa', x: 610, y: 220, c: 'ko' },
    { id: 'raiz', q: 'rey', x: 110, t: 'CA raíz' }, { id: 'int', q: 'funcionario', x: 370, t: 'CA intermedia' }, { id: 'srv', o: 'servidor', x: 700, t: 'Servidor' },
    { id: 'doc', o: 'papel', x: 530, y: 500, t: 'certificado' },
  ]),
  telnet: V.teatro('oficina', [
    { id: 'claro', r: 'Telnet: en claro', x: 400, y: 140, c: 'ko' }, { id: 'ssh', r: 'SSH: cifrado', x: 400, y: 240, c: 'verde' },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'ha', q: 'hacker', x: 400, t: 'Fisgón' }, { id: 'sv', o: 'servidor', x: 710, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 200, y: 500, t: 'clave' },
    { id: 'leo', b: '¡La leo!', x: 400, y: 345 }, { id: 'no', b: 'No entiendo nada', x: 400, y: 345 },
  ]),
  cdn: V.teatro('calle', [
    { id: 'inv', r: 'invalidar o cambiar URL', x: 400, y: 150, c: 'verde' }, { id: 'vieja', r: 'copia vieja', x: 360, y: 260, c: 'ko' }, { id: 'nueva', r: 'foto nueva', x: 660, y: 260 },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'copia', o: 'servidor', x: 360, t: 'CDN' }, { id: 'ori', o: 'servidor', x: 700, t: 'Origen' },
    { id: 'foto', e: '🖼️', x: 360, y: 480, s: 80 },
  ]),
  mudanza: V.teatro('calle', [
    { id: 'perm', r: 'para siempre', x: 650, y: 150, c: 'ko' }, { id: 'temp', r: 'por un rato', x: 600, y: 240 }, { id: 'post', r: 'sigue siendo POST', x: 250, y: 160, c: 'verde' },
    { id: 'casa', o: 'casa', x: 690, t: 'Ruta nueva' }, { id: 'vieja', o: 'casa', x: 360, t: 'Ruta vieja' },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' },
    { id: 'so', o: 'sobre', x: 200, y: 520, t: 'POST' },
    { id: 'me', r: 'me he mudado', x: 360, y: 320, c: 'claro' },
  ]),
  pasarela: V.teatro('oficina', [
    { id: 'n502', r: '502: responde mal', x: 230, y: 130 }, { id: 'n504', r: '504: no responde', x: 570, y: 230, c: 'ko' }, { id: 'n503', r: '503: saturado', x: 400, y: 320, c: 'gris' },
    { id: 'tu', q: 'alumno', x: 80, t: 'Tú' }, { id: 'pr', q: 'funcionario', x: 320, t: 'Proxy' }, { id: 'or', q: 'informatica', x: 680, t: 'Origen' },
    { id: 'mal', b: '#@%&$!', x: 680, y: 345 }, { id: 'mudo', b: '...', x: 680, y: 345 }, { id: 'zzz', e: '💤', x: 575, y: 440, s: 70 },
  ]),
  cors: V.teatro('oficina', [
    { id: 'acao', r: 'Allow-Origin: permiso', x: 560, y: 150, c: 'verde' }, { id: 'orig', r: 'esquema + host + puerto', x: 400, y: 250, w: 480, c: 'claro' },
    { id: 'web', o: 'portatil', x: 115, z: .85, t: 'Tu página' }, { id: 'nav', q: 'policia', x: 360, t: 'Navegador' }, { id: 'api', o: 'servidor', x: 700, t: 'Otro origen' },
    { id: 'so', o: 'sobre', x: 590, y: 500 },
    { id: 'alto', b: 'No la puedes leer', x: 360, y: 345 }, { id: 'pasa', b: 'Adelante, léela', x: 360, y: 345 },
  ]),
  pago: V.teatro('oficina', [
    { id: 'dos', r: '¡cobrado dos veces!', x: 400, y: 170, c: 'ko' },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', q: 'funcionaria', x: 700, t: 'Tienda' },
    { id: 's1', o: 'sobre', x: 220, y: 500, t: 'POST' }, { id: 's2', o: 'sobre', x: 220, y: 405 },
    { id: 'c1', o: 'papel', x: 450, y: 500, t: 'cargo' }, { id: 'c2', o: 'papel', x: 575, y: 500, t: 'cargo' },
  ]),
  pfs: V.teatro('noche', [
    { id: 'eph', r: 'claves de usar y tirar', x: 560, y: 160, c: 'verde' }, { id: 'no', r: 'no se descifra', x: 220, y: 230 },
    { id: 'ha', q: 'hacker', x: 150, t: 'Ladrón' }, { id: 'sv', o: 'servidor', x: 700, t: 'Servidor' },
    { id: 'g1', o: 'sobre', x: 290, y: 600, t: 'grabado' }, { id: 'key', e: '🔑', x: 600, y: 440, s: 80 },
    { id: 'tira', e: '🗑️', x: 480, y: 590, s: 100 },
    { id: 'jeje', b: '¡Ya es mía!', x: 150, y: 345 }, { id: 'ay', b: 'No puedo leerlo', x: 150, y: 345 },
  ]),
  hsts: V.teatro('calle', [
    { id: 'http', r: 'http://', x: 190, y: 170, c: 'ko' }, { id: 'https', r: 'https://', x: 400, y: 260, c: 'verde' }, { id: 'h', r: 'HSTS', x: 600, y: 170 },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'nav', q: 'policia', x: 340, t: 'Navegador' }, { id: 'sv', o: 'servidor', x: 710, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 470, y: 500 },
    { id: 'me', b: 'Me acuerdo: cifrado', x: 340, y: 345 },
  ]),
  limite: V.teatro('oficina', [
    { id: 'n429', r: '429', x: 560, y: 160, c: 'ko' }, { id: 'lim', r: 'límite de uso', x: 250, y: 260 },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', q: 'informatica', x: 700, t: 'Servidor' },
    { id: 's1', o: 'sobre', x: 220, y: 570 }, { id: 's2', o: 'sobre', x: 220, y: 480 }, { id: 's3', o: 'sobre', x: 220, y: 390 },
    { id: 'b', b: '¡Demasiadas!', x: 700, y: 345 },
  ]),
  metodo: V.teatro('sala', [
    { id: 'n405', r: '405', x: 560, y: 160, c: 'ko' }, { id: 'ex', r: 'existe, pero así no', x: 300, y: 260 },
    { id: 'tu', q: 'alumno', x: 100, t: 'Tú' }, { id: 'sv', q: 'informatica', x: 690, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 220, y: 500, t: 'DELETE' },
    { id: 'b', b: 'Ese método no', x: 690, y: 345 },
  ]),
  // --- Esquemas ---
  servicios: V.tarjetas([
    { id: 'web', e: '🌐', t: 'Web', s: 'HTTP' }, { id: 'cor', e: '✉️', t: 'Correo', s: 'SMTP, POP3, IMAP' },
    { id: 'dns', e: '📖', t: 'Nombres', s: 'DNS' }, { id: 'rem', e: '⌨️', t: 'Acceso remoto', s: 'SSH' },
  ], { titulo: 'Cada servicio, su protocolo' }),
  tipos: V.columnas([
    { id: 'as', t: 'ASCII', c: 'gris', l: [{ id: 'as1', t: 'texto plano' }] },
    { id: 'bi', t: 'Binario', c: 'verde', l: [{ id: 'bi1', t: 'imágenes' }, { id: 'bi2', t: 'programas' }, { id: 'bi3', t: 'comprimidos' }] },
  ]),
  origen: V.codigo([
    { id: 'base', x: 'https://tienda.ejemplo.es/a', c: 'amb' }, { id: 'si', x: 'https://tienda.ejemplo.es/b   mismo', c: 'verde' },
    { id: 'o1', x: 'http://tienda.ejemplo.es      esquema' }, { id: 'o2', x: 'https://tienda.ejemplo.es:8443 puerto' }, { id: 'o3', x: 'https://api.ejemplo.es        host' },
  ], { titulo: 'El origen' }),
  ids: V.tarjetas([
    { id: 'h2', g: 'h2', t: 'HTTP/2 con TLS' }, { id: 'h2c', g: 'h2c', t: 'HTTP/2 en claro', c: 'amb' }, { id: 'h3', g: 'h3', t: 'HTTP/3', c: 'verde' },
  ], { titulo: 'Identificadores' }),
  ms: V.grande([
    { id: 'cu', g: '4 × 50', t: 'viajes por milisegundos' }, { id: 'to', g: '200 ms', t: 'primera respuesta' },
  ]),
  record: V.capas([
    { id: 'hs', t: 'Handshake', s: 'negocia claves' }, { id: 'rc', t: 'Record', s: 'cifra y protege', c: 'verde' }, { id: 'tc', t: 'TCP', c: 'gris' },
  ], { titulo: 'TLS en dos capas' }),
  tls123: V.tabla(['', 'TLS 1.2', 'TLS 1.3'], [
    { id: 'rt', c: ['Handshake', '2 RTT', '1 RTT'] }, { id: 'rsa', c: ['Clave con RSA', 'permitido', 'eliminado'] },
    { id: 'com', c: ['Compresión', 'posible', 'eliminada'] }, { id: 'ae', c: ['Sin AEAD', 'posible', 'eliminadas'] },
  ], { titulo: 'Qué cambia' }),
  tlsver: V.capas([
    { id: 'ssl', t: 'SSL 2.0 y 3.0', s: 'prohibidos', c: 'ko' }, { id: 't10', t: 'TLS 1.0 y 1.1', s: 'deprecados', c: 'ko' },
    { id: 't12', t: 'TLS 1.2', s: 'mínimo CCN', c: 'amb' }, { id: 't13', t: 'TLS 1.3', s: 'recomendada', c: 'verde' },
  ], { titulo: 'Versiones' }),
  suite: V.codigo([
    { id: 'p', x: 'TLS_' }, { id: 'k', x: 'ECDHE_        intercambio de claves' }, { id: 'a', x: 'RSA_          quién es el servidor' },
    { id: 'c', x: 'AES_128_GCM_  cifra los datos' }, { id: 'h', x: 'SHA256        resumen' },
  ], { titulo: 'Suite de TLS 1.2' }),
  rtt: V.barras([
    { id: 'r12', v: 1, g: '4 RTT', t: 'TCP + TLS 1.2', c: 'amb' }, { id: 'r13', v: .75, g: '3 RTT', t: 'TCP + TLS 1.3' }, { id: 'rq', v: .5, g: '2 RTT', t: 'HTTP/3 (QUIC)', c: 'verde' },
  ], { titulo: 'Hasta la respuesta' }),
  redes: V.red([
    { id: 'op', x: 160, y: 130, e: '📡', t: 'Operadora', w: 230 }, { id: 'em', x: 640, y: 130, e: '🏢', t: 'Empresa', w: 230 },
    { id: 'un', x: 160, y: 500, e: '🎓', t: 'Universidad', w: 230 }, { id: 'nu', x: 640, y: 500, e: '☁️', t: 'Nube', w: 230 },
    { id: 'ip', x: 400, y: 315, t: 'Hablan IP', c: 'verde', w: 230, h: 100 },
  ], []),
  historia: V.linea([
    { id: 'h69', f: '1969', t: 'ARPANET' }, { id: 'h83', f: '1983', t: 'Adopta TCP/IP' }, { id: 'h89', f: '1989', t: 'La Web', c: 'verde' },
    { id: 'h11', f: '2011', t: 'IANA sin IPv4', c: 'amb' }, { id: 'h22', f: '2022', t: 'Nuevos RFC de HTTP' },
  ], { titulo: 'Cinco hitos' }),
  organismos: V.tarjetas([
    { id: 'iana', e: '🌐', t: 'IANA · ICANN', s: 'raíz y números' }, { id: 'rir', e: '🗺️', t: 'RIR (5)', s: 'bloques de IP' }, { id: 'ietf', e: '📜', t: 'IETF', s: 'RFC' },
    { id: 'w3c', e: '🕸️', t: 'W3C', s: 'HTML, CSS' }, { id: 'ieee', e: '📶', t: 'IEEE', s: 'cable y wifi' }, { id: 'itu', e: '🇺🇳', t: 'ITU', s: 'ONU' },
  ], { titulo: 'Quién hace qué' }),
  ftps: V.columnas([
    { id: 'cf', t: 'FTPS', l: [{ id: 'f1', t: 'FTP + TLS' }, { id: 'f2', t: 'dos conexiones' }, { id: 'f3', t: '990 o 21' }] },
    { id: 'cs', t: 'SFTP', c: 'verde', l: [{ id: 's1', t: 'dentro de SSH' }, { id: 's2', t: 'una conexión' }, { id: 's3', t: 'puerto 22' }] },
  ]),
  modos: V.columnas([
    { id: 't', t: 'Activo', c: 'ko', l: [{ id: 'a1', t: 'abre el servidor' }, { id: 'a2', t: 'choca con el cortafuegos' }] },
    { id: 'modo', t: 'Pasivo', c: 'verde', l: [{ id: 'p1', t: 'abres tú' }, { id: 'p2', t: 'pasa' }] },
  ]),
  url: V.codigo([
    { id: 'es', x: 'https://          esquema' }, { id: 'ho', x: 'www.ejemplo.com   servidor' }, { id: 'pt', x: ':8443             puerto' },
    { id: 'ru', x: '/ruta             ruta' }, { id: 'co', x: '?param=x          consulta' }, { id: 'fr', x: '#seccion          fragmento', c: 'amb' },
  ], { titulo: 'Una URL a trozos' }),
  metodos: V.columnas([
    { id: 'seg', t: 'Seguros', c: 'verde', l: [{ id: 's1', t: 'GET' }, { id: 's2', t: 'HEAD' }, { id: 's3', t: 'OPTIONS' }, { id: 's4', t: 'TRACE' }] },
    { id: 'ide', t: 'Repetibles', c: 'amb', l: [{ id: 'i1', t: 'PUT' }, { id: 'i2', t: 'DELETE' }] },
    { id: 'no', t: 'Ninguno', c: 'gris', l: [{ id: 'n1', t: 'POST' }, { id: 'n2', t: 'PATCH' }, { id: 'n3', t: 'CONNECT' }] },
  ]),
  clases: V.capas([
    { id: 'c1', n: '1xx', t: 'Informa', c: 'gris' }, { id: 'c2', n: '2xx', t: 'Éxito', c: 'verde' }, { id: 'c3', n: '3xx', t: 'Haz algo más' },
    { id: 'c4', n: '4xx', t: 'Fallo del cliente', c: 'amb' }, { id: 'c5', n: '5xx', t: 'Fallo del servidor', c: 'ko' },
  ], { titulo: 'La primera cifra' }),
  versiones: V.pasos([
    { id: 'v1', e: '1.1', t: 'Texto, en cola', s: 'una lenta frena a las demás' },
    { id: 'v2', e: '2', t: 'Muchas en un TCP', s: 'una pérdida las frena todas' },
    { id: 'v3', e: '3', t: 'QUIC sobre UDP', s: 'cada flujo va por libre', c: 'verde' },
  ], { titulo: 'HTTP' }),
  garantias: V.tarjetas([
    { id: 'conf', e: '🙈', t: 'Confidencialidad', c: 'verde' }, { id: 'int', e: '🧩', t: 'Integridad', c: 'verde' },
    { id: 'aut', e: '🪪', t: 'Autenticación', c: 'verde' }, { id: 'rep', e: '✍️', t: 'No repudio', s: 'no lo da', c: 'ko' },
  ], { titulo: 'Qué da TLS' }),
}));
