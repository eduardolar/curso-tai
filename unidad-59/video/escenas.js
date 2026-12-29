// Dibujos del tema 59.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Cadenas de copias: arriba incrementales, abajo diferenciales
  const cadenas = (total, inc, dif, dias) => () => {
    const n = inc.length, w = (600 - (n - 1) * 8) / n;
    const fila = (y, p, nombre, vals) => G('t' + p, T(400, y, nombre, 700, 50, { s: 40, c: 'n' }))
      + G(p + '0', R(14, y + 40, 160, 150, 'azul') + T(94, y + 92, total, 150, 56, { s: 46, c: 'gordo', f: 'Lit' }) + T(94, y + 152, 'completa', 150, 40, { s: 28 }))
      + vals.map((v, i) => { const x = 186 + i * (w + 8); return G(p + (i + 1), R(x, y + 40, w, 150, p === 'i' ? 'verde' : 'amb') + T(x + w / 2, y + 92, v, w - 8, 56, { s: 44, c: 'gordo', f: 'Lit' }) + T(x + w / 2, y + 152, dias[i], w - 8, 40, { s: 28 })); }).join('');
    return fila(60, 'i', 'Incrementales (GB)', inc) + fila(350, 'd', 'Diferenciales (GB)', dif);
  };

  return {
    // --- Teatro ---
    borrado: V.teatro('oficina', [
      { id: 'mal', r: 'borrada', x: 480, y: 160, w: 170, c: 'ko' }, { id: 'mal2', r: 'borrada', x: 700, y: 160, w: 170, c: 'ko' },
      { id: 'his', r: 'copia con historial', x: 190, y: 120, w: 340, c: 'verde' },
      { id: 'yo', q: 'alumno', x: 75, t: 'Tú' }, { id: 'com', q: 'persona', x: 250, t: 'Compañero' },
      { id: 'pri', o: 'servidor', x: 480, t: 'Principal' }, { id: 'rep', o: 'servidor', x: 700, t: 'Réplica' },
      { id: 'cin', e: '📼', x: 190, y: 250, s: 100 },
      { id: 'so', o: 'sobre', x: 280, y: 300 }, { id: 'del', r: 'DELETE', x: 280, y: 228, w: 160, c: 'gris' },
      { id: 'uf', b: '¡Hay réplica!', x: 80, y: 345, w: 220 },
    ]),
    dba: V.teatro('oficina', [
      { id: 'min', r: 'mínimo privilegio', x: 190, y: 95, w: 340, c: 'verde' }, { id: 'sep', r: 'separar funciones', x: 610, y: 95, w: 340, c: 'verde' },
      { id: 'adm', r: 'cuenta admin', x: 255, y: 322, w: 215, c: 'gris' },
      { id: 'cop', r: 'copias', x: 480, y: 172, w: 190 }, { id: 'cap', r: 'capacidad', x: 480, y: 247, w: 190 }, { id: 'per', r: 'permisos', x: 480, y: 322, w: 190 },
      { id: 'dis', q: 'persona2', x: 80, t: 'Diseña' }, { id: 'luis', q: 'persona4', x: 270, t: 'Luis' }, { id: 'ana', q: 'informatica', x: 480, t: 'Ana' },
      { id: 'srv', o: 'servidor', x: 700, t: 'SGBD' },
    ]),
    resta: V.teatro('sala', [
      { id: 'sig', r: 'sigue en disco', x: 190, y: 270, w: 290, c: 'verde' }, { id: 'apa', r: 'se apaga', x: 600, y: 270, w: 220, c: 'gris' },
      { id: 'alm', o: 'casa', x: 190, z: 1.25, t: 'Base de datos' },
      { id: 'c1', q: 'obrera', x: 500, t: 'Instancia' }, { id: 'c2', q: 'funcionario', x: 640 },
      { id: 'zz', e: '🌙', x: 700, y: 180, s: 100 },
    ]),
    cifrado: V.teatro('oficina', [
      { id: 'tls', r: 'TLS: protege la red', x: 210, y: 140, w: 370, c: 'verde' }, { id: 'vol', r: 'disco cifrado', x: 390, y: 260, w: 250 },
      { id: 'usr', q: 'funcionaria', x: 120, t: 'Con permiso' }, { id: 'srv', o: 'servidor', x: 400 }, { id: 'lad', q: 'hacker', x: 690, t: 'Ladrón' },
      { id: 'dsk', e: '💽', x: 540, y: 530, s: 90 },
      { id: 'leo', b: 'Leo la nómina', x: 120, y: 345, w: 250 }, { id: 'no', b: 'No entiendo nada', x: 660, y: 345, w: 280 },
    ]),
    lento: V.teatro('oficina', [
      { id: 'cpu', r: 'CPU', x: 110, y: 150, w: 150 }, { id: 'mem', r: 'memoria', x: 320, y: 150, w: 210 }, { id: 'alm', r: 'disco', x: 520, y: 150, w: 150 }, { id: 'red', r: 'red', x: 690, y: 150, w: 130 },
      { id: 'blo', r: 'bloqueos', x: 400, y: 250, w: 230 },
      { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'dba', q: 'informatica', x: 300, t: 'DBA' }, { id: 'srv', o: 'servidor', x: 690, t: 'SGBD' },
      { id: 'va', b: '¡Va lentísimo!', x: 120, y: 345, w: 250 },
    ]),
    replica: V.teatro('datos', [
      { id: 'sin', r: 'síncrono: 5 ms', x: 200, y: 120, w: 330, c: 'verde' }, { id: 'asi', r: 'asíncrono: 1 ms', x: 600, y: 120, w: 340 },
      { id: 'via', r: 'ida y vuelta: 4 ms', x: 400, y: 260, w: 340, c: 'gris' }, { id: 'loc', r: '1 ms', x: 145, y: 318, w: 130, c: 'gris' },
      { id: 'pri', o: 'servidor', x: 170, t: 'Primario' }, { id: 'rep', o: 'servidor', x: 630, t: 'Réplica' },
      { id: 'so', o: 'sobre', x: 300, y: 480 },
    ]),
    split: V.teatro('datos', [
      { id: 'sb', r: 'split brain', x: 400, y: 130, w: 300, c: 'ko' },
      { id: 'n1', o: 'servidor', x: 120, t: 'Nodo 1' }, { id: 'n2', o: 'servidor', x: 690, t: 'Nodo 2' },
      { id: 'cor', e: '✂️', x: 400, y: 290, s: 100 },
      { id: 'quo', q: 'juez', x: 290, t: 'Quórum' }, { id: 'fen', o: 'muro', x: 510, z: .65, t: 'Fencing' },
      { id: 'b1', r: 'mando yo', x: 130, y: 300, w: 210 }, { id: 'b2', r: 'mando yo', x: 670, y: 300, w: 210 },
    ]),
    volumen: V.teatro('datos', [
      { id: 'tam', r: 'un volumen: 2 TB', x: 400, y: 140, w: 330 }, { id: 'ip', r: 'por TCP/IP', x: 370, y: 260, w: 260, c: 'gris' },
      { id: 'cab', o: 'servidor', x: 120, t: 'Cabina' }, { id: 'srv', o: 'servidor', x: 680, t: 'Servidor' },
      { id: 'vol', o: 'sobre', x: 250, y: 470, z: 1.1 },
      { id: 'fm', r: 'lo formatea él', x: 645, y: 320, w: 280, c: 'gris' },
      { id: 'res', r: 'SAN con iSCSI', x: 400, y: 565, w: 300, c: 'verde' },
    ]),
    foto: V.teatro('sala', [
      { id: 'mismo', r: 'mismo riesgo', x: 400, y: 190, w: 280, c: 'ko' }, { id: 'fue', r: 'otra copia, fuera', x: 610, y: 300, w: 330, c: 'verde' },
      { id: 'dba', q: 'informatica', x: 110, t: 'DBA' }, { id: 'cab', o: 'servidor', x: 320, t: 'Cabina' },
      { id: 'sn', e: '📸', x: 320, y: 330, s: 80, t: 'snapshot' }, { id: 'casa', o: 'casa', x: 670, t: 'Otro edificio' },
      { id: 'cp', e: '📼', x: 670, y: 385, s: 70 },
      { id: 'f1', e: '🔥', x: 320, y: 600, s: 130 },
    ]),
    tres: V.teatro('calle', [
      { id: 'inm', r: 'inmutable o desconectada', x: 400, y: 120, w: 470, c: 'gris' },
      { id: 'n3', r: '3 copias', x: 120, y: 240, w: 210 }, { id: 'n2', r: '2 soportes', x: 370, y: 240, w: 240 }, { id: 'n1', r: '1 fuera', x: 660, y: 240, w: 200, c: 'verde' },
      { id: 'ori', o: 'servidor', x: 88, t: 'Original' }, { id: 'nas', o: 'servidor', x: 285, z: .75, t: 'NAS, misma sala' },
      { id: 'men', q: 'obrera', x: 440 }, { id: 'casa', o: 'casa', x: 660, t: 'Otro edificio' },
      { id: 'cin', e: '📼', x: 440, y: 355, s: 70 },
    ]),
    rans: V.teatro('noche', [
      { id: 'cla', r: 'mismas claves', x: 400, y: 200, w: 290, c: 'ko' },
      { id: 'hk', q: 'hacker', x: 100, t: 'Ransomware' }, { id: 'srv', o: 'servidor', x: 290, t: 'Servidor' }, { id: 'repo', o: 'servidor', x: 470, t: 'Repositorio' },
      { id: 'apar', e: '📼', x: 690, y: 540, s: 110, t: 'Desconectada' },
      { id: 'x1', e: '🔒', x: 290, y: 500, s: 110 }, { id: 'x2', e: '🔒', x: 470, y: 500, s: 110 },
      { id: 'ja', b: 'Lo cifro todo', x: 110, y: 345, w: 240 },
    ]),
    maquina: V.teatro('datos', [
      { id: 'ima', r: 'imagen: desde cero', x: 190, y: 120, w: 340 }, { id: 'sin', r: 'sin agente', x: 610, y: 120, w: 260, c: 'gris' },
      { id: 'cbt', r: 'CBT: solo lo cambiado', x: 560, y: 220, w: 420, c: 'verde' }, { id: 'con', r: 'con agente', x: 190, y: 220, w: 260 },
      { id: 'fis', o: 'servidor', x: 100, t: 'Físico' }, { id: 'vm', q: 'funcionario', x: 370, txt: 'VM', t: 'Virtual' },
      { id: 'ag', q: 'informatica', x: 530, t: 'Agente' }, { id: 'pla', q: 'obrera', x: 710, t: 'Plataforma' },
      { id: 'uy', b: '¡Tengo cosas a medias!', x: 370, y: 345, w: 390 },
    ]),
    ha: V.teatro('datos', [
      { id: 'nha', r: 'HA: reinicia', x: 400, y: 130, w: 280, c: 'verde' }, { id: 'mig', r: 'migración en vivo', x: 190, y: 230, w: 330 }, { id: 'tol', r: 'tolerancia a fallos', x: 600, y: 230, w: 370, c: 'gris' },
      { id: 'h1', o: 'servidor', x: 110, t: 'Host 1' }, { id: 'h2', o: 'servidor', x: 690, t: 'Host 2' },
      { id: 'vm', q: 'persona3', x: 260, txt: 'VM' },
      { id: 'fue', e: '🔥', x: 110, y: 590, s: 130 },
      { id: 'ay', b: '¡Me caigo!', x: 260, y: 345 }, { id: 'ya', b: 'Arranco otra vez', x: 520, y: 345, w: 280 },
    ]),
    vdi: V.teatro('oficina', [
      { id: 'lim', r: 'vuelve limpio', x: 308, y: 440, w: 240, c: 'verde' }, { id: 'per', r: 'perfil y datos aparte', x: 590, y: 270, w: 390 },
      { id: 'n200', r: '200 puestos', x: 160, y: 150, w: 260, c: 'gris' }, { id: 'vic', r: 'vulnerabilidad heredada', x: 530, y: 150, w: 440, c: 'ko' },
      { id: 'usr', q: 'persona2', x: 110, t: 'Usuaria' }, { id: 'pc', o: 'portatil', x: 290, t: 'Escritorio' },
      { id: 'img', e: '💿', x: 500, y: 540, s: 110, t: 'Maestra' }, { id: 'arch', e: '🗂️', x: 700, y: 540, s: 100, t: 'Perfil y datos' },
      { id: 'adi', b: 'Cierro sesión', x: 110, y: 345, w: 240 },
    ]),
    opti: V.teatro('oficina', [
      { id: 'vie', r: 'estadísticas viejas', x: 220, y: 160, w: 370, c: 'ko' }, { id: 'hay', r: 'hay millones', x: 610, y: 270, w: 270 },
      { id: 'op', q: 'mayor', x: 150, t: 'Optimizador' }, { id: 'dba', q: 'informatica', x: 380, t: 'DBA' },
      { id: 'tab', e: '🗄️', x: 610, y: 600, s: 230, t: 'Tabla' },
      { id: 'c', b: 'Serán 100 filas', x: 170, y: 345, w: 270 }, { id: 'ok', r: 'actualizar', x: 350, y: 300, w: 220, c: 'verde' },
    ]),
    prueba: V.teatro('oficina', [
      { id: 'lee', r: 'el archivo se lee', x: 220, y: 150, w: 330, c: 'verde' }, { id: 'arr', r: 'la app no arranca', x: 580, y: 250, w: 340, c: 'ko' },
      { id: 'jefe', q: 'persona4', x: 110, t: 'Jefe' }, { id: 'dba', q: 'informatica', x: 320, t: 'DBA' },
      { id: 'app', o: 'portatil', x: 580, z: 1.3, t: 'Aplicación' },
      { id: 'b', b: '¿Cumplimos?', x: 110, y: 345, w: 230 }, { id: 'cla', e: '🔑', x: 735, y: 480, s: 90, t: 'Claves' },
    ]),
    laptop: V.teatro('sala', [
      { id: 't2', r: 'tipo 2', x: 600, y: 160, w: 190, c: 'verde' }, { id: 'so', r: 'sobre Windows', x: 250, y: 160, w: 290, c: 'gris' },
      { id: 'tec', q: 'alumno', x: 140, t: 'Tú' }, { id: 'mesa', o: 'mesa', x: 480, w: 320 },
      { id: 'pc', o: 'portatil', x: 480, y: 510, z: 1.2 }, { id: 'lin', e: '🐧', x: 480, y: 462, s: 70 },
      { id: 'b', b: 'Un Linux de pruebas', x: 150, y: 345, w: 340 },
    ]),
    // --- Esquemas ---
    piezas: V.tarjetas([
      { id: 'esq', e: '🏷️', t: 'Esquema', s: 'nombres sin chocar' }, { id: 'tbs', e: '🗺️', t: 'Tablespace', s: 'dónde se guarda', c: 'verde' },
      { id: 'reg', e: '📜', t: 'Registro', s: 'no es una copia', c: 'amb' },
    ], { cols: 1 }),
    memoria: V.tarjetas([
      { id: 'tot', g: '64', t: 'GiB en total', c: 'gris' }, { id: 'so', g: '8', t: 'GiB sistema' }, { id: 'cac', g: '32', t: 'GiB caché' },
      { id: 'lib', g: '24', t: 'GiB libres', c: 'verde' }, { id: 'con', g: '64', t: 'MiB por conexión', c: 'amb' }, { id: 'p2', g: '200', t: 'conexiones: 12,5 GiB', c: 'verde' },
      { id: 'p5', g: '500', t: 'conexiones: 31,25 GiB', c: 'ko' }, { id: 'sum', g: '71,25', t: 'GiB: no cabe', c: 'ko' }, { id: 'max', g: '384', t: 'como máximo', c: 'verde' },
    ]),
    memoria2: V.tarjetas([
      { id: 'tot', g: '128', t: 'GiB en total', c: 'gris' }, { id: 'so', g: '16', t: 'GiB sistema' }, { id: 'cac', g: '64', t: 'GiB caché' },
      { id: 'con', g: '96', t: 'MiB por conexión', c: 'amb' }, { id: 'lib', g: '48', t: 'GiB libres', c: 'verde' }, { id: 'max', g: '512', t: 'conexiones', c: 'verde' },
    ]),
    plan: V.codigo([
      { id: 'q', x: 'SELECT COUNT(*) FROM pedidos' }, { id: 'w', x: 'WHERE cliente = 42;' },
      { id: 'sc', x: 'SCAN pedidos   (100.000 filas)', c: 'ko' }, { id: 'ix', x: 'CREATE INDEX idx_cliente ...' },
      { id: 'se', x: 'SEARCH pedidos  (cliente=?)', c: 'verde' }, { id: 'res', x: 'resultado, en los dos casos: 100' },
      { id: 'cos', x: 'INSERT: hay que mantener el índice', c: 'amb' },
    ], { titulo: 'Plan de ejecución' }),
    capacidad: V.linea([
      { id: 'hoy', f: 'Hoy', t: '800 GB libres' }, { id: 'cre', f: '+50 GB', t: 'cada mes' },
      { id: 'ped', f: 'Mes 12', t: 'límite para pedir', c: 'amb' }, { id: 'amp', f: '4 meses', t: 'tarda ampliar', c: 'gris' },
      { id: 'lle', f: 'Mes 16', t: 'disco lleno', c: 'ko' },
    ], { titulo: '¿Cuándo pido disco?' }),
    capacidad2: V.linea([
      { id: 'hoy', f: 'Hoy', t: '840 GB libres' }, { id: 'cre', f: '+60 GB', t: 'cada mes' },
      { id: 'amp', f: '3 meses', t: 'tarda ampliar', c: 'gris' }, { id: 'lle', f: 'Mes 14', t: 'disco lleno', c: 'ko' },
      { id: 'ped', f: 'Mes 11', t: 'límite para pedir', c: 'verde' },
    ], { titulo: '¿Cuándo pido disco?' }),
    modelos: V.tarjetas([
      { id: 'blo', e: '🗄️', t: 'Bloques', s: 'cajones numerados' }, { id: 'fic', e: '📁', t: 'Ficheros', s: 'carpetas y nombres', c: 'verde' },
      { id: 'obj', e: '🎫', t: 'Objetos', s: 'clave y metadatos', c: 'amb' },
    ], { cols: 1 }),
    redes: V.columnas([
      { id: 'das', t: 'DAS', l: [{ id: 'd1', t: 'directo al servidor' }, { id: 'd2', t: 'SATA, SAS, PCIe' }] },
      { id: 'nas', t: 'NAS', c: 'verde', l: [{ id: 'n1', t: 'ficheros por red' }, { id: 'n2', t: 'NFS, SMB' }] },
      { id: 'san', t: 'SAN', c: 'amb', l: [{ id: 's1', t: 'bloques: una LUN' }, { id: 's2', t: 'FC, iSCSI, NVMe-oF' }] },
    ]),
    control: V.tarjetas([
      { id: 'zon', e: '🚧', t: 'Zoning', s: 'qué puertos FC se hablan' }, { id: 'lun', e: '🙈', t: 'LUN masking', s: 'qué volúmenes ve', c: 'verde' },
      { id: 'mul', e: '🛣️', t: 'Multipathing', s: 'varios caminos', c: 'amb' },
    ], { cols: 1 }),
    pool: V.barras([
      { id: 'fis', v: .5, g: '10', t: 'TB físicos', c: 'azul' }, { id: 'pro', v: 1, g: '20', t: 'TB prometidos', c: 'gris' },
      { id: 'hoy', v: .375, g: '7,5', t: 'TB escritos', c: 'verde' }, { id: 'man', v: .55, g: '11', t: 'TB si crecen', c: 'ko' },
    ], { titulo: 'Pool thin' }),
    pool2: V.barras([
      { id: 'fis', v: .4, g: '6', t: 'TB físicos', c: 'azul' }, { id: 'pro', v: 1, g: '15', t: 'TB lógicos', c: 'gris' },
      { id: 'hoy', v: .3, g: '4,5', t: 'TB escritos', c: 'verde' },
    ], { titulo: 'Pool thin' }),
    caudal: V.grande([
      { id: 'op', g: '12.000', t: 'IOPS' }, { id: 'tam', g: '16 KiB', t: 'por bloque' }, { id: 'res', g: '187,5', t: 'MiB por segundo' },
    ]),
    caudal2: V.grande([
      { id: 'op', g: '20.000', t: 'IOPS' }, { id: 'tam', g: '8 KiB', t: 'por bloque' }, { id: 'res', g: '156,25', t: 'MiB por segundo' },
    ]),
    capas: V.capas([
      { id: 'hos', t: 'Servidor', s: 'LVM, Storage Spaces' }, { id: 'redv', t: 'Red', s: 'varias cabinas, un espacio', c: 'verde' },
      { id: 'cabi', t: 'Cabina', s: 'pools, thin, clones', c: 'amb' }, { id: 'hip', t: 'Hipervisor', s: 'discos de VM', c: 'gris' },
    ], { titulo: '¿Dónde se virtualiza?' }),
    reloj: V.linea([
      { id: 'orpo', f: 'RPO', t: 'objetivo: 15 min', c: 'gris' }, { id: 'orto', f: 'RTO', t: 'objetivo: 60 min', c: 'gris' },
      { id: 'pun', f: '09:50', t: 'último punto bueno' }, { id: 'fal', f: '10:00', t: 'fallo', c: 'ko' },
      { id: 'vue', f: '11:10', t: 'vuelve el servicio', c: 'verde' },
      { id: 'r1', f: '10 min', t: 'perdidos: cumple', c: 'verde' }, { id: 'r2', f: '70 min', t: 'se pasa en 10', c: 'ko' },
    ]),
    reloj2: V.linea([
      { id: 'orpo', f: 'RPO', t: 'objetivo: 20 min', c: 'gris' }, { id: 'pun', f: '08:05', t: 'último punto bueno' },
      { id: 'fal', f: '08:30', t: 'fallo', c: 'ko' }, { id: 'r1', f: '25 min', t: 'perdidos', c: 'amb' },
      { id: 'r2', f: '5 min', t: 'por encima del RPO', c: 'ko' },
    ]),
    cadenas: cadenas('100', ['8', '8', '8'], ['8', '16', '24'], ['lunes', 'martes', 'miérc.']),
    cadenas2: cadenas('200', ['10', '10', '10', '10'], ['10', '20', '30', '40'], ['día 1', 'día 2', 'día 3', 'día 4']),
    pitr: V.linea([
      { id: 'bas', f: 'Noche', t: 'copia base' }, { id: 'reg', f: 'Todo el día', t: 'registros archivados', c: 'gris' },
      { id: 'par', f: 'PITR', t: 'parar justo antes', c: 'verde' }, { id: 'err', f: '12:23', t: 'DELETE', c: 'ko' },
    ]),
    orden: V.pasos([
      { id: 'ide', e: '🪪', t: 'Identidad' }, { id: 'rd', e: '🌐', t: 'Red' }, { id: 'alm', e: '💽', t: 'Almacenamiento' },
      { id: 'bd', e: '🗄️', t: 'Bases de datos' }, { id: 'apl', e: '💻', t: 'Aplicaciones' },
    ], { titulo: 'Recuperar en orden' }),
    hiper: V.columnas([
      { id: 'u', t: 'Tipo 1', l: [{ id: 'u1', t: 'máquinas virtuales' }, { id: 'u2', t: 'hipervisor' }, { id: 'u3', t: 'hardware' }] },
      { id: 'd', t: 'Tipo 2', c: 'verde', l: [{ id: 'd1', t: 'máquinas virtuales' }, { id: 'd2', t: 'programa hipervisor' }, { id: 'd3', t: 'sistema anfitrión' }, { id: 'd4', t: 'hardware' }] },
      { id: 'k', t: 'Contenedor', c: 'amb', l: [{ id: 'k1', t: 'procesos aislados' }, { id: 'k2', t: 'núcleo del host' }, { id: 'k3', t: 'hardware' }] },
    ]),
    ram: V.tarjetas([
      { id: 'bal', e: '🎈', t: 'Ballooning', s: 'el invitado cede páginas', c: 'verde' }, { id: 'swa', e: '🔁', t: 'Swapping', s: 'mueve sin saber qué hay', c: 'amb' },
    ], { cols: 1 }),
    escritorios: V.tarjetas([
      { id: 'per', e: '🏠', t: 'VDI persistente' }, { id: 'nop', e: '🧽', t: 'VDI no persistente' }, { id: 'ses', e: '👥', t: 'Sesiones compartidas' },
      { id: 'app', e: '🪟', t: 'Aplicación publicada', c: 'verde' }, { id: 'daas', e: '☁️', t: 'DaaS', c: 'amb' },
    ]),
  };
});
