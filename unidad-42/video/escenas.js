// Dibujos del tema 42.
DIBUJOS(V => {
  const valor = (id, n, x) => ({ id, r: n, x, y: 300, w: 100, c: 'verde' });
  const hueco = i => ({ id: 'p' + i, r: String(i), x: 70 + i * 110, y: 215, w: 100, c: 'gris' });
  const nodo = (id, t, x, y, w = 110, c) => ({ id, t, x, y, w, h: 84, c });
  return {
    // --- Teatro ---
    apuesta: V.teatro('oficina', [
      { id: 'mill', r: '1 000 000 fichas', x: 590, y: 170 }, { id: 'ord', r: 'ordenadas', x: 590, y: 260, c: 'gris' }, { id: 'v20', r: '20 como mucho', x: 200, y: 170, c: 'verde' }, { id: 'medio', r: 'saltar al centro', x: 200, y: 260, c: 'gris' },
      { id: 'vec', q: 'persona2', x: 140, t: 'Vecina' }, { id: 'arc', q: 'funcionario', x: 470, t: 'Archivero' },
      { id: 'f1', o: 'papel', x: 600, z: 1.5 }, { id: 'f2', o: 'papel', x: 660, z: 1.7 }, { id: 'f3', o: 'papel', x: 720, z: 1.4 },
      { id: 'pide', b: '¡Busca la mía!', x: 140, y: 345 }, { id: 'mitad', b: 'Miro en medio', x: 470, y: 345 },
    ]),
    maquina: V.teatro('sala', [
      { id: 'tad', r: 'TAD: contrato', x: 200, y: 170, c: 'verde' }, { id: 'est', r: 'por dentro', x: 600, y: 170 },
      { id: 'maq', o: 'servidor', x: 400, z: 1.1, t: 'Refrescos' },
      { id: 'cli', q: 'persona', x: 110, t: 'Quien usa' }, { id: 'tec', q: 'obrera', x: 690, t: 'Técnica' },
      { id: 'lata', e: '🥤', x: 260, y: 540, s: 80 }, { id: 'bot', b: 'Pulso y sale', x: 130, y: 345 }, { id: 'cam', b: 'Cambio el motor', x: 640, y: 345, w: 280 },
    ]),
    platos: V.teatro('sala', [
      { id: 'lifo', r: 'LIFO: pila', x: 190, y: 170, c: 'verde' }, { id: 'cima', r: 'cima', x: 190, y: 270, c: 'gris' },
      { id: 'mesa', o: 'mesa', x: 520, w: 190 },
      { id: 'p5', r: '5', x: 520, y: 510, w: 170 }, { id: 'p8', r: '8', x: 520, y: 436, w: 170 }, { id: 'p2', r: '2', x: 520, y: 436, w: 170, c: 'azul' }, { id: 'p9', r: '9', x: 520, y: 362, w: 170, c: 'azul' },
      { id: 'q9', r: '9', x: 520, y: 436, w: 170, c: 'azul' },
      { id: 'yo', q: 'alumno', x: 190, t: 'Friegaplatos' },
    ]),
    fila: V.teatro('calle', [
      { id: 'fifo', r: 'FIFO: cola', x: 180, y: 170, c: 'verde' }, { id: 'pri', r: 'cola de prioridad', x: 590, y: 170 }, { id: 'bico', r: 'bicola: dos puntas', x: 400, y: 265, c: 'gris' },
      { id: 'ven', q: 'funcionaria', x: 80 }, { id: 'mos', o: 'mesa', x: 80, w: 110 },
      { id: 'a', q: 'persona', x: 290, txt: 'A' }, { id: 'b', q: 'persona2', x: 390, txt: 'B' }, { id: 'c', q: 'persona3', x: 490, txt: 'C' }, { id: 'd', q: 'alumno', x: 590, txt: 'D' },
      { id: 'gr', q: 'mayor', x: 715, txt: '!', t: 'Muy grave' },
    ]),
    casilleros: V.teatro('oficina', [
      hueco(0), hueco(1), hueco(2), hueco(3), hueco(4), hueco(5), hueco(6),
      valor('v28', '28', 70), valor('v22', '22', 180), valor('v15', '15', 290), valor('v10', '10', 400), valor('v31', '31', 510), valor('v4', '4', 620), valor('v17', '17', 730),
      { id: 'h', r: 'clave mod 7', x: 400, y: 430 },
      { id: 'rec', q: 'funcionaria', x: 130, t: 'Recepción' }, { id: 'hue', q: 'persona', x: 660, txt: '31', t: 'Clave 31' },
      { id: 'col', b: '¡Ocupada!', x: 650, y: 345, w: 200 },
    ]),
    almacen: V.teatro('oficina', [
      { id: 'blo', r: 'bloque: 4096 B', x: 210, y: 170 }, { id: 'reg', r: '13 registros', x: 210, y: 260, c: 'verde' }, { id: 'sob', r: 'sobran 196 B', x: 210, y: 350, c: 'ko' },
      { id: 'tot', r: '770 bloques', x: 590, y: 170 }, { id: 'den', r: 'denso: 10 000', x: 590, y: 260, c: 'gris' }, { id: 'dis', r: 'disperso: 770', x: 590, y: 350, c: 'verde' },
      { id: 'mini', r: 'bloque: 1000 B', x: 210, y: 170 }, { id: 'tres', r: '3 × 300', x: 210, y: 260, c: 'verde' }, { id: 'res', r: 'sobran 100 B', x: 210, y: 350, c: 'ko' },
      { id: 'arc', q: 'funcionario', x: 130, t: 'Archivero' }, { id: 'caja', e: '📦', x: 400, y: 590, s: 160, t: 'Bloque' }, { id: 'us', q: 'persona2', x: 670, t: 'Consulta' },
    ]),
    orden: V.teatro('calle', [
      { id: 'bur', r: 'burbuja', x: 180, y: 170 }, { id: 'mez', r: 'mezcla: n log n', x: 590, y: 170, c: 'verde' }, { id: 'estb', r: 'estable', x: 180, y: 260, c: 'gris' }, { id: 'qs', r: 'quicksort: pivote', x: 590, y: 260, c: 'gris' },
      { id: 'n5', q: 'persona', x: 110, txt: '5' }, { id: 'n1', q: 'persona2', x: 255, txt: '1' }, { id: 'n4', q: 'persona3', x: 400, txt: '4' }, { id: 'n2', q: 'alumno', x: 545, txt: '2' }, { id: 'n8', q: 'persona4', x: 690, txt: '8' },
    ]),
    monedas: V.teatro('oficina', [
      { id: 'dyv', r: 'divide y vencerás', x: 200, y: 160, c: 'gris' }, { id: 'vor', r: 'voraz', x: 600, y: 160 }, { id: 'din', r: 'prog. dinámica', x: 200, y: 250, c: 'gris' }, { id: 'vat', r: 'vuelta atrás', x: 600, y: 250, c: 'gris' },
      { id: 'paga', r: 'pagar 6 €', x: 400, y: 350, c: 'verde' },
      { id: 'mesa', o: 'mesa', x: 400, w: 180 },
      { id: 'm3a', r: '3', x: 355, y: 430, w: 80, c: 'verde' }, { id: 'm3b', r: '3', x: 445, y: 430, w: 80, c: 'verde' },
      { id: 'm4', r: '4', x: 310, y: 510, w: 80 }, { id: 'm1a', r: '1', x: 400, y: 510, w: 80 }, { id: 'm1b', r: '1', x: 490, y: 510, w: 80 },
      { id: 'caj', q: 'funcionaria', x: 130, t: 'Cajera' }, { id: 'cli', q: 'persona3', x: 670, t: 'Cliente' },
    ]),
    espia: V.teatro('datos', [
      { id: 'rle', r: 'AAAABBBCCD', x: 210, y: 170, w: 330 }, { id: 'rle2', r: '4A3B2C1D', x: 590, y: 170, c: 'verde' },
      { id: 'huf', r: 'Huffman', x: 210, y: 260, c: 'gris' }, { id: 'def', r: 'DEFLATE', x: 590, y: 260, c: 'gris' },
      { id: 'crc', r: 'CRC-32', x: 400, y: 345 }, { id: 'sha', r: 'SHA-256', x: 400, y: 425, c: 'verde' },
      { id: 'fic', o: 'papel', x: 400, z: 1.5 },
      { id: 'yo', q: 'alumno', x: 110, t: 'Destino' }, { id: 'hk', q: 'hacker', x: 690, t: 'Atacante' },
    ]),
    peligro: V.teatro('oficina', [
      { id: 'lim', r: 'poner límites', x: 210, y: 170, c: 'verde' }, { id: 'tmp', r: 'temporal y renombrar', x: 210, y: 260, w: 370, c: 'gris' },
      { id: 'bz', r: '40 KB → 4 GB', x: 590, y: 170, c: 'ko' }, { id: 'ruta', r: '../ fuera', x: 590, y: 260, c: 'ko' },
      { id: 'inf', q: 'informatica', x: 130, t: 'Informática' }, { id: 'mal', q: 'hacker', x: 680, t: 'Remitente' },
      { id: 'zip', o: 'sobre', x: 570, y: 540, z: 1.5 }, { id: 'alto', b: '¡Alto ahí!', x: 130, y: 345 },
    ]),
    // --- Esquemas ---
    lineales: V.tabla(['', 'Vector', 'Lista'], [
      { id: 'mem', c: ['En memoria', 'seguido', 'nodos y enlaces'] }, { id: 'acc', c: ['Ir a la posición k', 'O(1)', 'O(n)'] }, { id: 'ins', c: ['Insertar en medio', 'O(n): desplaza', 'O(1) si ya estás'] },
    ], { titulo: 'Vector o lista' }),
    arbol: V.red([
      nodo('r', '8', 400, 100), nodo('i', '3', 220, 250), nodo('de', '10', 580, 250), nodo('h1', '1', 110, 410), nodo('h6', '6', 330, 410),
      nodo('abb', 'menor ← → mayor', 610, 410, 310, 'amb'), nodo('avl', 'AVL, rojo-negro', 210, 560, 330, 'verde'), nodo('cad', 'en cadena: O(n)', 600, 560, 330, 'ko'),
    ], [{ id: 'e1', a: 'r', b: 'i' }, { id: 'e2', a: 'r', b: 'de' }, { id: 'e3', a: 'i', b: 'h1' }, { id: 'e4', a: 'i', b: 'h6' }]),
    grafo: V.red([
      nodo('v1', '1', 400, 110, 90), nodo('v2', '2', 230, 240, 90), nodo('v3', '3', 570, 240, 90), nodo('v4', '4', 100, 390, 90), nodo('v5', '5', 330, 390, 90), nodo('v6', '6', 570, 390, 90),
      nodo('dij', 'Dijkstra', 680, 110, 190, 'amb'), nodo('kru', 'Kruskal, Prim', 135, 110, 240, 'amb'),
      nodo('anc', 'anchura: cola', 210, 560, 320, 'verde'), nodo('pro', 'fondo: pila', 590, 560, 320, 'gris'),
    ], [{ id: 'a12', a: 'v1', b: 'v2' }, { id: 'a13', a: 'v1', b: 'v3' }, { id: 'a24', a: 'v2', b: 'v4' }, { id: 'a25', a: 'v2', b: 'v5' }, { id: 'a36', a: 'v3', b: 'v6' }, { id: 'a56', a: 'v5', b: 'v6' }]),
    organiz: V.tarjetas([
      { id: 'heap', e: '🗑️', t: 'Desordenada' }, { id: 'sec', e: '📚', t: 'Secuencial' }, { id: 'dir', e: '🔢', t: 'Directa' },
      { id: 'hash', e: '🎲', t: 'Dispersa', c: 'amb' }, { id: 'idx', e: '📇', t: 'Indexada', c: 'amb' }, { id: 'isam', e: '📥', t: 'ISAM', s: 'desbordamiento', c: 'amb' },
      { id: 'bmas', e: '🌳', t: 'Árbol B+', s: 'rangos', c: 'verde' },
    ], { titulo: 'Organizar un fichero' }),
    coste: V.tabla(['Coste', 'Con un millón'], [
      { id: 'k1', c: ['O(1)', '1'] }, { id: 'klog', c: ['O(log n)', '20'] }, { id: 'kn', c: ['O(n)', '1 millón'] }, { id: 'knlog', c: ['O(n log n)', '≈ 20 millones'] }, { id: 'kn2', c: ['O(n²)', '1 billón'] },
    ], { titulo: 'Operaciones que pide' }),
    texto: V.columnas([
      { id: 'csv', t: 'CSV', l: [{ id: 'c1', t: 'comas y comillas' }, { id: 'c2', t: 'sin tipos' }] },
      { id: 'json', t: 'JSON', c: 'verde', l: [{ id: 'j1', t: 'objetos y arrays' }, { id: 'j2', t: 'sin fechas' }] },
      { id: 'xml', t: 'XML', c: 'amb', l: [{ id: 'x1', t: 'bien formado' }, { id: 'x2', t: 'válido: con esquema' }] },
    ]),
    medios: V.tarjetas([
      { id: 'pdfa', e: '🗄️', t: 'PDF/A', s: 'conservar' }, { id: 'odf', e: '📝', t: 'ODF · OOXML', s: 'ZIP de XML' }, { id: 'svg', e: '📐', t: 'SVG', s: 'vectorial' },
      { id: 'jpg', e: '📷', t: 'JPEG', s: 'con pérdida', c: 'amb' }, { id: 'png', e: '🖼️', t: 'PNG', s: 'sin pérdida', c: 'amb' }, { id: 'flac', e: '🎵', t: 'FLAC', s: 'sin pérdida', c: 'amb' },
      { id: 'mp3', e: '🎧', t: 'MP3 · Opus', s: 'con pérdida', c: 'amb' }, { id: 'cont', e: '📦', t: 'MP4 · MKV', s: 'contenedor', c: 'verde' }, { id: 'codec', e: '🎬', t: 'H.264 · AV1', s: 'códec', c: 'verde' },
    ], { titulo: 'Documentos y medios' }),
  };
});
