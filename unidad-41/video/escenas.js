// Dibujos del tema 41.
DIBUJOS(V => ({
  // --- Teatro ---
  tienda: V.teatro('calle', [
    { id: 'tb', r: 'Caja: 1 TB', x: 190, y: 190, w: 260 }, { id: 'gib', r: 'Pantalla: 931 GiB', x: 580, y: 190, w: 360, c: 'ko' }, { id: 'ok', r: 'Los mismos bytes', x: 300, y: 285, w: 340, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 110, t: 'Tú' }, { id: 'ven', q: 'funcionario', x: 690, t: 'Tienda' }, { id: 'dis', e: '💽', x: 560, y: 540, s: 100 },
    { id: 'q', b: '¿Y lo que falta?', x: 160, y: 355, w: 270 }, { id: 'r', b: 'No falta nada', x: 640, y: 355 },
  ]),
  cpu: V.teatro('oficina', [
    { id: 'pol', r: 'polling', x: 130, y: 180, w: 200 }, { id: 'int', r: 'interrupción', x: 400, y: 180, w: 250, c: 'verde' }, { id: 'dma', r: 'DMA', x: 660, y: 180, w: 160, c: 'azul' },
    { id: 'jefe', q: 'presidente', x: 90, t: 'CPU' }, { id: 'mozo', q: 'funcionario', x: 540, t: 'DMA' }, { id: 'per', q: 'obrera', x: 340, t: 'Periférico' }, { id: 'mem', o: 'servidor', x: 730, t: 'Memoria' },
    { id: 'ya', b: '¿Ya? ¿Ya?', x: 120, y: 355 }, { id: 'ding', b: '¡Ding! Terminé', x: 340, y: 355 }, { id: 'so', o: 'sobre', x: 450, y: 520 },
  ]),
  cable: V.teatro('oficina', [
    { id: 'ssd', r: 'SSD: 1.000 MB/s', x: 200, y: 180, w: 330, c: 'verde' }, { id: 'usb', r: 'Cable: 480 Mbit/s', x: 590, y: 180, w: 340 }, { id: 'res', r: '480 ÷ 8 = 60 MB/s', x: 400, y: 290, w: 360, c: 'ko' },
    { id: 'pu', o: 'puente', x: 400, y: 570, w: 300 }, { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'dis', e: '💽', x: 210, y: 560, s: 90, t: 'SSD' }, { id: 'pc', o: 'portatil', x: 690, t: 'Portátil' },
    { id: 'so', o: 'sobre', x: 270, y: 500 }, { id: 'q', b: '¿Por qué va tan lento?', x: 140, y: 355, w: 330 },
  ]),
  adapta: V.teatro('sala', [
    { id: 'dig', r: 'HDMI: digital', x: 180, y: 180, w: 290, c: 'verde' }, { id: 'ana', r: 'VGA: analógico', x: 620, y: 180, w: 300 }, { id: 'act', r: 'conversor activo', x: 400, y: 290, w: 340, c: 'azul' },
    { id: 'ella', q: 'persona2', x: 90, t: 'Portátil' }, { id: 'pc', o: 'portatil', x: 225 }, { id: 'mu', o: 'muro', x: 420, z: .8 }, { id: 'mon', e: '🖥️', x: 620, y: 590, s: 120, t: 'Monitor VGA' }, { id: 'so', o: 'sobre', x: 250, y: 470 },
    { id: 'q', b: '¡No se ve!', x: 130, y: 355 },
  ]),
  radio: V.teatro('calle', [
    { id: 'bt', r: 'Bluetooth: 2,4 GHz', x: 210, y: 180, w: 370 }, { id: 'nfc', r: 'NFC: centímetros', x: 600, y: 180, w: 340, c: 'verde' },
    { id: 'ella', q: 'persona3', x: 320, t: 'Empleada' }, { id: 'movil', o: 'movil', x: 130, t: 'Música' }, { id: 'cas', e: '🎧', x: 320, y: 388, s: 80 }, { id: 'lec', o: 'servidor', x: 610, t: 'Lector' }, { id: 'tar', e: '💳', x: 420, y: 510, s: 70 },
  ]),
  camara: V.teatro('oficina', [
    { id: 'det', r: 'detectado', x: 130, y: 180, w: 220, c: 'gris' }, { id: 'ins', r: 'instalado', x: 400, y: 180, w: 220 }, { id: 'aut', r: 'autorizado', x: 670, y: 180, w: 230, c: 'verde' }, { id: 'sel', r: 'seleccionado', x: 400, y: 275, w: 280, c: 'azul' },
    { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'pc', o: 'portatil', x: 240 }, { id: 'nav', q: 'policia', x: 450, t: 'Navegador' }, { id: 'cam', e: '📷', x: 670, y: 560, s: 110, t: 'Cámara' },
    { id: 'no', b: '¡Cámara bloqueada!', x: 450, y: 355, w: 310 },
  ]),
  cola: V.teatro('oficina', [
    { id: 'col', r: 'cola', x: 320, y: 180, w: 160 }, { id: 'drv', r: 'driver y filtros', x: 560, y: 180, w: 280, c: 'azul' }, { id: 'pag', r: 'página interna', x: 590, y: 280, w: 300, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 80, t: 'Tú' }, { id: 'sp', q: 'funcionaria', x: 320, t: 'Spooler' }, { id: 'imp', e: '🖨️', x: 660, y: 570, s: 130, t: 'Impresora' },
    { id: 'doc', o: 'papel', x: 180, y: 510 }, { id: 'q', b: '¿Y mi papel?', x: 110, y: 355 },
  ]),
  raidt: V.teatro('datos', [
    { id: 'r5', r: 'RAID 5: 6 TB', x: 190, y: 180, w: 280 }, { id: 'deg', r: 'degradado', x: 540, y: 180, w: 240, c: 'ko' }, { id: 'nc', r: 'RAID no es copia', x: 400, y: 280, w: 340, c: 'ko' },
    { id: 'd1', q: 'persona', x: 80, txt: '2TB', t: 'Disco 1' }, { id: 'd2', q: 'persona2', x: 210, txt: '2TB', t: 'Disco 2' }, { id: 'd3', q: 'persona3', x: 340, txt: '2TB', t: 'Disco 3' }, { id: 'd4', q: 'persona4', x: 470, txt: '2TB', t: 'Disco 4' },
    { id: 'hs', q: 'obrera', x: 690, t: 'Repuesto' }, { id: 'mal', e: '🦠', x: 720, y: 330, s: 90 },
  ]),
  pantalla: V.teatro('sala', [
    { id: 'fps', r: 'Cámara: 30 fps', x: 200, y: 180, w: 300 }, { id: 'hz', r: 'Monitor: 144 Hz', x: 600, y: 180, w: 320, c: 'verde' }, { id: 'nat', r: 'nativa: 1.920 × 1.080', x: 560, y: 290, w: 420, c: 'azul' },
    { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'cam', e: '📷', x: 230, y: 540, s: 100, t: 'Cámara' }, { id: 'mon', e: '🖥️', x: 580, y: 580, s: 170, t: 'Monitor' },
    { id: 'q', b: '¿Más fluida?', x: 140, y: 355, w: 230 },
  ]),
  registro: V.teatro('oficina', [
    { id: 'ori', r: 'original: vuelve', x: 180, y: 180, w: 310 }, { id: 'exp', r: 'copia al expediente', x: 600, y: 180, w: 370, c: 'verde' }, { id: 'min', r: 'mínimo 200 ppp', x: 400, y: 290, w: 320, c: 'azul' },
    { id: 'ciu', q: 'mayor', x: 90, t: 'Interesado' }, { id: 'fun', q: 'funcionaria', x: 520, t: 'Registro' }, { id: 'esc', e: '🖨️', x: 700, y: 570, s: 120, t: 'Escáner' }, { id: 'doc', o: 'papel', x: 200, y: 500, z: 1.2 },
  ]),
  reunion: V.teatro('oficina', [
    { id: 'aec', r: 'AEC: el eco', x: 190, y: 180, w: 280 }, { id: 'sup', r: 'supresión: el ruido', x: 580, y: 180, w: 370, c: 'verde' }, { id: 'av', r: 'avisar antes de grabar', x: 300, y: 280, w: 430, c: 'azul' },
    { id: 'a', q: 'persona', x: 80, t: 'Sala' }, { id: 'b', q: 'funcionaria', x: 210, t: 'Sala' }, { id: 'p1', o: 'portatil', x: 80, y: 560, z: .8 }, { id: 'p2', o: 'portatil', x: 210, y: 560, z: .8 },
    { id: 'mu', o: 'muro', x: 460, z: .8 }, { id: 'rem', q: 'persona2', x: 690, t: 'En remoto' }, { id: 'vent', e: '🌀', x: 340, y: 450, s: 90 },
    { id: 'q', b: '¡Me oigo doble!', x: 660, y: 355, w: 270 }, { id: 'rec', e: '⏺️', x: 460, y: 390, s: 70 },
  ]),
  // --- Esquemas ---
  clases: V.columnas([
    { id: 'en', t: 'Entrada', l: [{ id: 'tec', t: '⌨️ teclado' }, { id: 'esc', t: '📄 escáner' }, { id: 'mic', t: '🎤 micrófono' }] },
    { id: 'sa', t: 'Salida', c: 'verde', l: [{ id: 'mon', t: '🖥️ monitor' }, { id: 'imp', t: '🖨️ impresora' }, { id: 'alt', t: '🔊 altavoces' }] },
    { id: 'es', t: 'Las dos', c: 'amb', l: [{ id: 'tac', t: '👆 táctil' }, { id: 'red', t: '🌐 tarjeta de red' }, { id: 'mul', t: '📠 multifunción' }] },
  ]),
  piezas: V.tarjetas([
    { id: 'con', e: '🔩', t: 'Controlador de E/S', s: 'hardware con registros' }, { id: 'drv', e: '🧠', t: 'Driver', s: 'software del sistema', c: 'verde' }, { id: 'fw', e: '📟', t: 'Firmware', s: 'dentro del aparato', c: 'amb' },
  ], { cols: 1, titulo: 'Tres piezas' }),
  usb: V.linea([
    { id: 'u2', f: '480 M', t: 'USB 2.0' }, { id: 'g1', f: '5 G', t: 'USB 3.2 Gen 1', c: 'verde' }, { id: 'g2', f: '10 G', t: 'USB 3.2 Gen 2', c: 'verde' }, { id: 'g22', f: '20 G', t: 'USB 3.2 Gen 2×2', c: 'verde' }, { id: 'u4', f: '40 G', t: 'USB4', c: 'amb' }, { id: 'u42', f: '80 G', t: 'USB4 versión 2.0', c: 'amb' },
  ], { titulo: 'bits por segundo' }),
  potencia: V.tarjetas([
    { id: 'n127', g: '127', t: 'dispositivos por bus' }, { id: 'ma', g: '500 · 900', t: 'mA: USB 2.0 · 3.x', s: 'Type A, a 5 V' }, { id: 'pd', g: '240 W', t: 'Power Delivery', c: 'amb' }, { id: 'iso', e: '🎬', t: 'Isócrona', s: 'a tiempo, sin reintentos', c: 'verde' },
  ], { titulo: 'USB, además' }),
  video: V.tarjetas([
    { id: 'vga', e: '📺', t: 'VGA', s: 'analógico, sin audio', c: 'gris' }, { id: 'dvi', e: '🖥️', t: 'DVI', s: 'solo vídeo', c: 'gris' }, { id: 'hdmi', g: '48 G', t: 'HDMI 2.1', s: '1.4: 10,2 · 2.0: 18' },
    { id: 'dp', e: '🔗', t: 'DisplayPort', s: 'encadena monitores', c: 'verde' }, { id: 'tb', g: '40 G', t: 'Thunderbolt 3 y 4', s: 'conector USB-C', c: 'amb' }, { id: 'tb5', g: '80 G', t: 'Thunderbolt 5', s: '1: 10 · 2: 20', c: 'amb' },
  ], { cols: 2, titulo: 'Imagen y sonido' }),
  laser: V.pasos([
    { id: 'l1', t: 'Carga' }, { id: 'l2', t: 'Exposición', s: 'la luz dibuja' }, { id: 'l3', t: 'Revelado', s: 'se pega el tóner' }, { id: 'l4', t: 'Transferencia', s: 'al papel' }, { id: 'l5', t: 'Fusión', s: 'calor y presión', c: 'amb' }, { id: 'l6', t: 'Limpieza' },
  ], { titulo: 'La láser' }),
  puertos: V.tarjetas([
    { id: 'ipp', g: '631', t: 'IPP / IPPS' }, { id: 'lpd', g: '515', t: 'LPD / LPR', c: 'gris' }, { id: 'raw', g: '9100', t: 'RAW, sin cifrar', c: 'amb' }, { id: 'ppp', g: 'ppp', t: 'detalle', c: 'verde' }, { id: 'ppm', g: 'PPM', t: 'velocidad', c: 'verde' }, { id: 'cmyk', e: '🎨', t: 'CMYK' },
  ], { cols: 3, titulo: 'Imprimir en red' }),
  capas3: V.tarjetas([
    { id: 'sata', e: '🔌', t: 'SATA: interfaz', s: '1,5 · 3 · 6 Gbit/s' }, { id: 'nvme', e: '📜', t: 'NVMe: protocolo', c: 'verde' }, { id: 'm2', e: '📏', t: 'M.2: formato físico', s: 'SATA o NVMe', c: 'amb' }, { id: 'iops', e: '⏱️', t: 'IOPS', s: 'operaciones por segundo' },
  ], { cols: 2, titulo: 'Discos' }),
  redal: V.tarjetas([
    { id: 'das', e: '💽', t: 'DAS', s: 'conectado al equipo', c: 'gris' }, { id: 'nas', e: '📁', t: 'NAS', s: 'comparte archivos' }, { id: 'san', e: '🧱', t: 'SAN', s: 'entrega bloques', c: 'verde' },
  ], { cols: 1, titulo: '¿Dónde está el disco?' }),
  raid: V.tabla(['RAID', 'Discos', 'Útil', 'Fallos'], [
    { id: 'r0', c: ['0', '2', 'N × C', 'ninguno'] }, { id: 'r1', c: ['1', '2', 'C', 'uno de dos'] }, { id: 'r5', c: ['5', '3', '(N−1) × C', 'uno'] }, { id: 'r6', c: ['6', '4', '(N−2) × C', 'dos'] }, { id: 'r10', c: ['10', '4, par', '(N÷2) × C', 'uno por pareja'] },
  ], { titulo: 'Mínimos, útil y fallos' }),
  escaneo: V.pasos([
    { id: 'e1', e: '📄', t: '8 × 10 pulgadas', s: 'a 300 ppp' }, { id: 'e2', e: '📐', t: '2.400 × 3.000 píxeles' }, { id: 'e3', e: '✖️', t: '7.200.000 píxeles' }, { id: 'e4', e: '🎨', t: '× 3 bytes (24 bits)' }, { id: 'e5', e: '💾', t: '21.600.000 bytes', s: 'sin comprimir', c: 'verde' },
  ], { titulo: 'Cuánto ocupa' }),
  captura: V.tarjetas([
    { id: 'opt', e: '🔍', t: 'Óptica', s: 'lo que capta', c: 'verde' }, { id: 'int', e: '🪄', t: 'Interpolada', s: 'píxeles calculados', c: 'gris' }, { id: 'ocr', e: '🔤', t: 'OCR', s: 'caracteres' }, { id: 'omr', e: '☑️', t: 'OMR', s: 'casillas' }, { id: 'micr', e: '🧲', t: 'MICR', s: 'tinta magnética' }, { id: 'pdfa', e: '🗄️', t: 'PDF/A', s: 'preservación', c: 'amb' },
  ], { cols: 2, titulo: 'Capturar y leer' }),
  carriles: V.red([
    { id: 'a', x: 90, y: 330, e: '🧑', t: 'A', w: 140 }, { id: 'b', x: 710, y: 330, e: '👩', t: 'B', w: 140 },
    { id: 'sip', x: 400, y: 150, t: 'SIP · SDP', w: 260 }, { id: 'rtp', x: 400, y: 330, t: 'RTP · RTCP', w: 260, c: 'verde' }, { id: 'turn', x: 400, y: 510, t: 'TURN: relé', w: 260, c: 'amb' },
  ], [
    { id: 's1', a: 'a', b: 'sip' }, { id: 's2', a: 'sip', b: 'b' }, { id: 'm1', a: 'a', b: 'rtp' }, { id: 'm2', a: 'rtp', b: 'b' }, { id: 't1', a: 'a', b: 'turn' }, { id: 't2', a: 'turn', b: 'b' },
  ], { titulo: 'Dos carriles' }),
  topo: V.tarjetas([
    { id: 'malla', e: '🕸️', t: 'Malla', s: 'todos con todos' }, { id: 'mcu', e: '🎛️', t: 'MCU', s: 'mezcla', c: 'amb' }, { id: 'sfu', e: '📮', t: 'SFU', s: 'reenvía sin componer', c: 'verde' },
  ], { cols: 1, titulo: 'Reunión de varios' }),
  foto: V.grande([
    { id: 'f1', g: '1.200 × 1.800', t: '4 × 6 pulgadas a 300 ppp' }, { id: 'f2', g: '× 3 bytes', t: '24 bits por píxel' }, { id: 'f3', g: '6.480.000', t: 'bytes sin comprimir' },
  ]),
  perdida2: V.grande([
    { id: 'q1', g: '1.970 + 30', t: '2.000 esperados' }, { id: 'q2', g: '30 ÷ 2.000', t: 'faltan entre esperados' }, { id: 'q3', g: '1,5 %', t: 'de pérdida' },
  ]),
  perdida: V.grande([
    { id: 'p1', g: '980 + 20', t: 'llegan y faltan' }, { id: 'p2', g: '20 ÷ 1.000', t: 'sobre los esperados' }, { id: 'p3', g: '2 %', t: 'de pérdida' },
  ]),
}));
