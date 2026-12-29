// Dibujos del tema 43.
DIBUJOS(V => {
  const yo = x => ({ id: 'yo', q: 'alumno', x, t: 'Tú' });
  return {
    // --- Teatro ---
    hotel: V.teatro('sala', [
      { id: 'abs', r: 'abstraer', x: 200, y: 140, w: 250 }, { id: 'rep', r: 'repartir', x: 600, y: 140, w: 250, c: 'verde' },
      { id: 'f1', e: '⚙️', x: 90, y: 250, s: 64, t: 'Procesos' }, { id: 'f2', e: '🧠', x: 245, y: 250, s: 64, t: 'Memoria' }, { id: 'f3', e: '🗂️', x: 400, y: 250, s: 64, t: 'Ficheros' }, { id: 'f4', e: '🔌', x: 555, y: 250, s: 64, t: 'E/S' }, { id: 'f5', e: '🔒', x: 710, y: 250, s: 64, t: 'Seguridad' },
      { id: 'hw', o: 'servidor', x: 700, t: 'Hardware' }, yo(100), { id: 'so', q: 'funcionaria', x: 430, t: 'Sistema' },
      { id: 'ped', b: '¡Guárdame esto!', x: 130, y: 345, w: 280 },
    ]),
    ventanilla: V.teatro('oficina', [
      { id: 'um', r: 'usuario: anillo 3', x: 200, y: 170, w: 350, c: 'gris' }, { id: 'km', r: 'kernel: anillo 0', x: 600, y: 170, w: 350, c: 'verde' }, { id: 'exc', r: '¡Excepción!', x: 570, y: 290, w: 250, c: 'ko' },
      { id: 'pu', o: 'puerta', x: 350, t: 'syscall' }, { id: 'app', q: 'persona', x: 90, t: 'Programa' }, { id: 'ker', q: 'policia', x: 570, t: 'Núcleo' }, { id: 'fich', o: 'papel', x: 730, t: 'Fichero' },
      { id: 'mal', b: '¡Toco el hardware!', x: 130, y: 345, w: 300 }, { id: 'pet', o: 'sobre', x: 180, y: 480 },
    ]),
    fork: V.teatro('campo', [
      { id: 'zo', r: 'zombie', x: 430, y: 290, w: 200, c: 'gris' }, { id: 'hu', r: 'huérfano', x: 430, y: 290, w: 220 },
      { id: 'pa', q: 'mayor', x: 150, t: 'Padre' }, { id: 'hi', q: 'persona', x: 430, z: .75, t: 'Hijo' }, { id: 'uno', q: 'funcionaria', x: 690, t: 'PID 1' },
      { id: 'fk', b: 'fork()', x: 150, y: 345 }, { id: 'r0', b: 'Me llega 0', x: 430, y: 415 }, { id: 'rp', b: 'El PID del hijo', x: 160, y: 345, w: 270 },
      { id: 'duda', e: '❓', x: 300, y: 200, s: 100 },
    ]),
    hilos: V.teatro('oficina', [
      { id: 'pro', r: 'un proceso: el despacho', x: 400, y: 150, w: 480 }, { id: 'pila', r: 'cada hilo, su pila', x: 400, y: 260, w: 360, c: 'gris' },
      { id: 'h1', q: 'funcionaria', x: 130, t: 'Hilo 1' }, { id: 'h2', q: 'funcionario', x: 320, t: 'Hilo 2' }, { id: 'h3', q: 'informatica', x: 510, t: 'Hilo 3' },
      { id: 'mem', o: 'papel', x: 710, t: 'Memoria' }, { id: 'bum', e: '💥', x: 320, y: 360, s: 90 },
    ]),
    ollas: V.teatro('sala', [
      { id: 'conc', r: 'concurrencia', x: 400, y: 150, w: 340 }, { id: 'par', r: 'paralelismo', x: 400, y: 150, w: 340, c: 'verde' },
      { id: 'o1', e: '🍲', x: 180, y: 330, s: 100 }, { id: 'o2', e: '🍲', x: 400, y: 330, s: 100 }, { id: 'o3', e: '🍲', x: 620, y: 330, s: 100 },
      { id: 'c1', q: 'obrera', x: 180 }, { id: 'c2', q: 'persona3', x: 400 }, { id: 'c3', q: 'persona4', x: 620 },
    ]),
    turnos: V.teatro('calle', [
      { id: 'mf', r: 'FCFS: 6,67', x: 140, y: 140, w: 245, c: 'gris' }, { id: 'ms', r: 'SJF: 2,67', x: 400, y: 140, w: 245, c: 'verde' }, { id: 'mr', r: 'RR: 5,33', x: 660, y: 140, w: 245 },
      { id: 'qu', r: 'quantum 2', x: 180, y: 260, w: 250 }, { id: 'conv', r: 'efecto convoy', x: 180, y: 260, w: 300, c: 'ko' }, { id: 'cpu', r: 'CPU', x: 680, y: 320, w: 160, c: 'claro' },
      { id: 'jefa', q: 'informatica', x: 480, t: 'Planifica' },
      { id: 'A', q: 'persona', x: 70, txt: 'A', t: 'A: 8' }, { id: 'B', q: 'persona2', x: 180, txt: 'B', t: 'B: 4' }, { id: 'C', q: 'persona3', x: 290, txt: 'C', t: 'C: 2' },
    ]),
    avisos: V.teatro('sala', [
      { id: 'poll', r: 'polling', x: 130, y: 150, w: 200, c: 'gris' }, { id: 'inte', r: 'interrupción', x: 400, y: 150, w: 290 }, { id: 'rdma', r: 'DMA', x: 670, y: 150, w: 160, c: 'verde' }, { id: 'spo', r: 'spooling: en cola', x: 400, y: 260, w: 360, c: 'claro' },
      { id: 'dev', o: 'servidor', x: 690, t: 'Dispositivo' }, { id: 'cpu', q: 'funcionario', x: 100, t: 'CPU' }, { id: 'dma', q: 'obrera', x: 420, t: 'DMA' },
      { id: 'pre', b: '¿Ya está?', x: 120, y: 345 }, { id: 'avi', b: '¡Listo!', x: 670, y: 320, de: 'dev' }, { id: 'paq', o: 'sobre', x: 590, y: 500 },
    ]),
    permisos: V.teatro('calle', [
      { id: 'r7', r: 'rwx = 7', x: 130, y: 170, w: 220, c: 'verde' }, { id: 'r5', r: 'r-x = 5', x: 400, y: 170, w: 220 }, { id: 'r4', r: 'r-- = 4', x: 670, y: 170, w: 220, c: 'gris' },
      { id: 'r6', r: 'rw- = 6', x: 130, y: 170, w: 220, c: 'verde' }, { id: 'g4', r: 'r-- = 4', x: 400, y: 170, w: 220 }, { id: 'o0', r: '--- = 0', x: 670, y: 170, w: 220, c: 'gris' },
      { id: 'um', r: 'umask 022: queda 644', x: 400, y: 170, w: 420, c: 'verde' },
      { id: 'stk', r: 'sticky bit en /tmp', x: 400, y: 290, w: 380 },
      { id: 'yo', q: 'alumno', x: 130, t: 'Tú: propietario' }, { id: 'gr', q: 'persona3', x: 400, t: 'Grupo' }, { id: 'ot', q: 'persona4', x: 670, t: 'Otros' },
    ]),
    movil: V.teatro('noche', [
      { id: 'sb', r: 'sandboxing', x: 570, y: 170, w: 300, c: 'verde' }, { id: 'bat', e: '🔋', x: 110, y: 180, s: 90, t: 'Batería' },
      { id: 'muro', o: 'muro', x: 510 }, { id: 'app', q: 'persona2', x: 110, t: 'App' }, yo(310), { id: 'otra', q: 'persona', x: 700, t: 'Otra app' },
      { id: 'cam', e: '📷', x: 310, y: 240, s: 90 }, { id: 'pide', b: '¿Me dejas la cámara?', x: 160, y: 345, w: 300 }, { id: 'no', b: 'No', x: 350, y: 345 },
    ]),
    fila: V.teatro('calle', [
      { id: 'cpu', r: 'CPU', x: 680, y: 320, w: 160, c: 'claro' }, { id: 'env', r: 'sube su prioridad', x: 400, y: 160, w: 380, c: 'verde' },
      { id: 'X', q: 'persona', x: 80, txt: 'X', t: 'X: 7' }, { id: 'Y', q: 'persona2', x: 200, txt: 'Y', t: 'Y: 3' }, { id: 'Z', q: 'persona3', x: 320, txt: 'Z', t: 'Z: 5' },
      { id: 'P', q: 'persona4', x: 100, txt: 'P', t: 'P: 6' }, { id: 'Q', q: 'funcionaria', x: 260, txt: 'Q', t: 'Q: 2' }, { id: 'W', q: 'mayor', x: 150, t: 'Espera mucho' },
    ]),
    // --- Esquemas ---
    memo: V.tarjetas([
      { id: 'dv', g: '0x0A3C', t: 'virtual' }, { id: 'df', g: '0x5A3C', t: 'física', c: 'verde' }, { id: 'lru', t: 'LRU', s: 'sin usarse' },
      { id: 'fifo', t: 'FIFO', s: 'la más antigua' }, { id: 'pag', t: 'Páginas', s: 'tamaño fijo' }, { id: 'seg', t: 'Segmentos', s: 'huecos sueltos', c: 'amb' },
    ], { cols: 2 }),
    tipos: V.tarjetas([
      { id: 'lot', e: '📚', t: 'Por lotes', s: 'en cola' }, { id: 'comp', e: '👥', t: 'Compartido', s: 'turnos rápidos' }, { id: 'real', e: '⏱️', t: 'Tiempo real', s: 'plazo fijo', c: 'amb' },
      { id: 'emb', e: '📟', t: 'Embebido', s: 'pocos recursos' }, { id: 'dist', e: '🕸️', t: 'Distribuido', s: 'varias como una' }, { id: 'multi', e: '🪪', t: 'Multiusuario', s: 'varias cuentas', c: 'verde' },
    ], { cols: 2 }),
    nucleos: V.tabla(['', 'Ejemplo', 'Rasgo'], [
      { id: 'mono', c: ['Monolítico', 'Linux', 'rápido'] }, { id: 'micro', c: ['Microkernel', 'Minix, QNX', 'aísla fallos'] },
      { id: 'hib', c: ['Híbrido', 'Windows NT, XNU', 'equilibrio'] }, { id: 'exo', c: ['Exokernel', 'Aegis', 'solo reparte'] },
    ], { titulo: 'Cuatro núcleos' }),
    pagina: V.red([
      { id: 'v', x: 130, y: 140, w: 220, t: 'virtual 0x1F04' }, { id: 'm', x: 400, y: 140, w: 150, t: 'MMU', c: 'amb' }, { id: 'f', x: 670, y: 140, w: 220, t: 'física 0x2F04', c: 'verde' },
      { id: 't', x: 400, y: 285, w: 440, t: 'página 1 → marco 2' }, { id: 'd', x: 400, y: 425, w: 260, h: 110, e: '💽', t: 'fallo de página', c: 'gris' },
      { id: 'p1', x: 140, y: 560, w: 230, t: '4 KB llenos' }, { id: 'p2', x: 400, y: 560, w: 230, t: '4 KB llenos' }, { id: 'p3', x: 660, y: 560, w: 230, t: 'sobran 2 KB', c: 'ko' },
    ], [{ id: 'l1', a: 'v', b: 'm', flecha: 1 }, { id: 'l2', a: 'm', b: 'f', flecha: 1 }, { id: 'l3', a: 'm', b: 't' }], { titulo: 'Paginación' }),
    cinco: V.tarjetas([
      { id: 'c1', t: 'Página 1', s: '4 KB llenos' }, { id: 'c2', t: 'Página 2', s: '4 KB llenos' }, { id: 'c3', t: 'Página 3', s: '4 KB llenos' },
      { id: 'c4', t: 'Página 4', s: '4 KB llenos' }, { id: 'c5', t: 'Página 5', s: 'sobran 2 KB', c: 'amb' },
    ], { titulo: 'Un proceso de 18 KB' }),
    redir: V.tarjetas([
      { id: 'dos', g: '>>', t: 'añade al final', c: 'verde' }, { id: 'uno', g: '>', t: 'sobrescribe' }, { id: 'bar', g: '|', t: 'pasa a otro comando' },
    ], { cols: 1, titulo: 'Salida de un comando' }),
    fich: V.tarjetas([
      { id: 'fat', g: 'FAT32', s: 'hasta 4 GB', c: 'amb' }, { id: 'ex', g: 'exFAT', s: 'Windows y macOS' }, { id: 'ntfs', g: 'NTFS', s: 'ACL y journaling' },
      { id: 'ext', g: 'ext4', s: 'Linux, 16 TB', c: 'verde' }, { id: 'apfs', g: 'APFS', s: 'Apple, SSD' }, { id: 'ino', g: 'inodo', s: 'sin el nombre', c: 'verde' },
    ], { cols: 2, titulo: 'Sistemas de ficheros' }),
    windows: V.tarjetas([
      { id: 'pro', e: '💼', t: 'Pro', s: 'dominio' }, { id: 'tpm', e: '🔐', t: 'TPM 2.0', s: 'lo pide W11' }, { id: 'uac', e: '🛡️', t: 'UAC', s: 'confirma' },
      { id: 'efs', e: '📄', t: 'EFS', s: 'ficheros', c: 'verde' }, { id: 'bit', e: '💽', t: 'BitLocker', s: 'volumen', c: 'verde' }, { id: 'cmd', e: '⌨️', t: 'net start', s: 'servicios' },
      { id: 'hklm', e: '🖥️', t: 'HKLM', s: 'el equipo', c: 'amb' }, { id: 'hkcu', e: '🙋', t: 'HKCU', s: 'usuario actual', c: 'amb' }, { id: 'ps', e: '🐚', t: 'PowerShell', s: 'cmdlets' },
    ], { titulo: 'Windows 11' }),
    dirs: V.arbol({ id: 'raiz', t: '/ (la raíz)' }, [
      { id: 'etc', t: 'etc', c: 'verde', l: [{ id: 'pas', t: 'passwd' }, { id: 'sha', t: 'shadow' }] },
      { id: 'home', t: 'home', c: 'verde', l: [{ id: 'h1', t: 'usuarios' }] },
      { id: 'var', t: 'var', c: 'verde', l: [{ id: 'v1', t: 'log' }] },
      { id: 'dev', t: 'dev', c: 'verde', l: [{ id: 'd1', t: 'discos' }] },
      { id: 'proc', t: 'proc', c: 'verde', l: [{ id: 'p1', t: 'núcleo' }] },
    ]),
    consola: V.codigo([
      { id: 'ls', x: 'ls -la                  # con ocultos' }, { id: 'grep', x: 'grep -c Autor libro.txt # líneas' }, { id: 'tail', x: 'tail -f app.log         # en vivo' },
      { id: 'kill', x: 'kill -9 4321            # fuerza' }, { id: 'tar', x: 'tar -czf copia.tar.gz datos' }, { id: 'df', x: 'df -h                   # discos' },
      { id: 'du', x: 'du -sh datos            # carpeta' }, { id: 'tub', x: 'cat fich | wc -l        # tubería' },
    ], { titulo: 'La terminal' }),
    cron: V.tabla(['Campo', 'Valor'], [
      { id: 'min', c: ['minuto', '30'] }, { id: 'hor', c: ['hora', '2'] }, { id: 'dia', c: ['día del mes', '15'] }, { id: 'mes', c: ['mes', '3'] }, { id: 'sem', c: ['día de la semana', '*'] },
    ], { titulo: 'crontab: 30 2 15 3 *' }),
    cron2: V.tabla(['Campo', 'Valor'], [
      { id: 'min', c: ['minuto', '0'] }, { id: 'hor', c: ['hora', '3'] }, { id: 'dia', c: ['día del mes', '10'] }, { id: 'mes', c: ['mes', '6'] }, { id: 'sem', c: ['día de la semana', '*'] },
    ], { titulo: 'crontab: 0 3 10 6 *' }),
    moviles: V.columnas([
      { id: 'and', t: 'Android', c: 'verde', l: [{ id: 'a1', t: 'Linux' }, { id: 'a2', t: '.apk' }, { id: 'a3', t: 'ART' }, { id: 'a4', t: 'UID y permisos' }] },
      { id: 'ios', t: 'iOS', l: [{ id: 'i1', t: 'XNU' }, { id: 'i2', t: '.ipa' }, { id: 'i3', t: 'código nativo' }, { id: 'i4', t: 'sandboxing' }] },
    ]),
  };
});
