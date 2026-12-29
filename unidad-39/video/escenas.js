// Dibujos del tema 39.
DIBUJOS(V => ({
  // --- Teatro ---
  gancho: V.teatro('oficina', [
    { id: 'sum', r: '0,1 + 0,2', x: 400, y: 80, w: 260 }, { id: 'no', r: '≠ 0,3 exacto', x: 400, y: 160, w: 300, c: 'ko' },
    { id: 'per', r: '0,000110011…', x: 400, y: 250, w: 340, c: 'verde' },
    { id: 'me', o: 'mesa', x: 470, w: 200 }, { id: 'pc', o: 'portatil', x: 470, y: 510 }, { id: 'ma', q: 'informatica', x: 140, t: 'Marta' },
    { id: 'eh', b: '¿Está roto?', x: 170, y: 345 }, { id: 'ah', b: '¡No es la CPU!', x: 170, y: 345, w: 250 },
  ]),
  restos: V.teatro('sala', [
    { id: 'tot', r: '45 = 101101', x: 400, y: 90, w: 320, c: 'verde' }, { id: 'pes', r: '32 + 8 + 4 + 1', x: 400, y: 180, w: 340 },
    { id: 'lee', r: 'se lee así →', x: 170, y: 270, w: 260, c: 'amb' }, { id: 'pri', r: '1.er resto', x: 650, y: 270, w: 220, c: 'gris' },
    { id: 'b6', q: 'persona', x: 75, txt: '1' }, { id: 'b5', q: 'persona2', x: 190, txt: '0' }, { id: 'b4', q: 'alumno', x: 305, txt: '1' },
    { id: 'b3', q: 'persona3', x: 420, txt: '1' }, { id: 'b2', q: 'funcionario', x: 535, txt: '0' }, { id: 'b1', q: 'funcionaria', x: 650, txt: '1' },
  ]),
  desborde: V.teatro('calle', [
    { id: 'sum', r: '1011 + 0110 = 10001', x: 220, y: 80, w: 390 }, { id: 'des', r: '← un hueco: × 2', x: 620, y: 80, w: 320, c: 'gris' },
    { id: 'max', r: 'C2, 8 bits: −128 a +127', x: 400, y: 160, w: 500, c: 'verde' },
    { id: 'uno', r: '+1', x: 230, y: 245, w: 100, c: 'amb' }, { id: 'neg', r: '−128', x: 620, y: 245, w: 160, c: 'ko' },
    { id: 'mu', o: 'muro', x: 440 }, { id: 'p', q: 'persona', x: 120, txt: '127' },
    { id: 'ov', b: '¡Desbordo!', x: 120, y: 345 },
  ]),
  endian: V.teatro('oficina', [
    { id: 'num', r: '4660 = 0x1234', x: 400, y: 80, w: 340 },
    { id: 'big', r: 'big-endian: 12 34', x: 215, y: 180, w: 370, c: 'verde' }, { id: 'lit', r: 'little-endian: 34 12', x: 600, y: 180, w: 370, c: 'amb' },
    { id: 'mal', r: '0x3412 = 13.330', x: 400, y: 280, w: 340, c: 'ko' },
    { id: 'alto', q: 'funcionaria', x: 250, txt: '12', t: 'alto' }, { id: 'bajo', q: 'funcionario', x: 550, txt: '34', t: 'bajo' },
  ]),
  bcd: V.teatro('sala', [
    { id: 'bin', r: 'binario puro: 11011', x: 210, y: 80, w: 370, c: 'gris' }, { id: 'exc', r: 'exceso 3: dígito + 3', x: 600, y: 80, w: 370, c: 'amb' },
    { id: 'gray', r: 'Gray: cambia 1 bit', x: 400, y: 170, w: 360, c: 'verde' },
    { id: 'n2', r: '0010', x: 250, y: 280, w: 150 }, { id: 'n7', r: '0111', x: 550, y: 280, w: 150 },
    { id: 'd2', q: 'persona', x: 250, txt: '2' }, { id: 'd7', q: 'persona2', x: 550, txt: '7' },
    { id: 'bcd', l: 'BCD', x: 400, y: 440 },
  ]),
  mojibake: V.teatro('oficina', [
    { id: 'uni', r: 'Unicode: el número', x: 210, y: 80, w: 370, c: 'gris' }, { id: 'utf', r: 'UTF-8: los bytes', x: 600, y: 80, w: 350, c: 'verde' },
    { id: 'ok', r: 'canción', x: 160, y: 190, w: 200 }, { id: 'by', r: 'ó = C3 B3', x: 400, y: 260, w: 220, c: 'amb' }, { id: 'ko', r: 'canciÃ³n', x: 630, y: 190, w: 220, c: 'ko' },
    { id: 'em', q: 'persona2', x: 110, t: 'escribe en UTF-8' }, { id: 're', q: 'persona4', x: 690, t: 'lee en Latin-1' },
    { id: 'so', o: 'sobre', x: 230, y: 480 }, { id: 'eh', b: '¿Qué pone?', x: 660, y: 345 },
  ]),
  paridad: V.teatro('calle', [
    { id: 'par', r: 'paridad par', x: 180, y: 80, w: 280, c: 'verde' }, { id: 'env', r: '1011010 + 0', x: 180, y: 170, w: 280 },
    { id: 'dos', r: '2 cambios: no se ve', x: 590, y: 80, w: 380, c: 'ko' }, { id: 'uno', r: '1 cambio: se ve', x: 590, y: 170, w: 330, c: 'amb' },
    { id: 'crc', r: 'CRC: detecta ráfagas', x: 400, y: 270, w: 400, c: 'gris' },
    { id: 'em', q: 'persona3', x: 90, t: 'Envía' }, { id: 'ru', q: 'hacker', x: 400, t: 'Ruido' }, { id: 're', q: 'funcionario', x: 710, t: 'Recibe' },
    { id: 'so', o: 'sobre', x: 180, y: 480 }, { id: 'eh', b: '¡Impar!', x: 690, y: 345, w: 170 },
  ]),
  disco: V.teatro('oficina', [
    { id: 'tb', r: '1 TB = 10¹² B', x: 190, y: 80, w: 330 }, { id: 'gib', r: '931,3 GiB', x: 600, y: 80, w: 260, c: 'ko' },
    { id: 'med', r: '500 GB → 465,7 GiB', x: 400, y: 170, w: 400, c: 'amb' },
    { id: 'mb', r: 'MB = 1.000.000 B', x: 200, y: 260, w: 360, c: 'gris' }, { id: 'mib', r: 'MiB = 1.048.576 B', x: 600, y: 260, w: 360, c: 'verde' },
    { id: 'me', o: 'mesa', x: 560, w: 210 }, { id: 'pc', o: 'portatil', x: 560, y: 510 }, { id: 'p', q: 'persona', x: 130, t: 'Compra' },
    { id: 'caja', e: '💽', x: 250, y: 520, s: 90 }, { id: 'eh', b: '¿Y lo que falta?', x: 160, y: 345, w: 260 },
  ]),
  portero: V.teatro('calle', [
    { id: 'and', r: 'AND: los dos', x: 140, y: 80, w: 240 }, { id: 'or', r: 'OR: alguno', x: 402, y: 80, w: 220, c: 'verde' }, { id: 'not', r: 'NOT: invierte', x: 658, y: 80, w: 250, c: 'gris' },
    { id: 'xor', r: 'XOR: distintos', x: 200, y: 160, w: 310, c: 'amb' }, { id: 'xnor', r: 'XNOR: iguales', x: 580, y: 160, w: 310, c: 'gris' },
    { id: 'uni', r: 'NAND y NOR: universales', x: 400, y: 260, w: 480, c: 'verde' },
    { id: 'pu', o: 'puerta', x: 660 }, { id: 'a', q: 'persona', x: 80, txt: 'A' }, { id: 'b', q: 'persona2', x: 200, txt: 'B' },
    { id: 'po', q: 'policia', x: 460, t: 'Puerta' },
    { id: 'si', b: '¡Pasad!', x: 460, y: 345, w: 170 }, { id: 'no', b: 'Faltan dos', x: 460, y: 345, w: 230 },
  ]),
  memoria: V.teatro('sala', [
    { id: 'com', r: 'combinacional: sin memoria', x: 210, y: 80, w: 390, c: 'gris' }, { id: 'sec', r: 'secuencial: recuerda', x: 610, y: 80, w: 360, c: 'verde' },
    { id: 'mux', r: 'MUX: 4 líneas → 16', x: 210, y: 170, w: 370 }, { id: 'jk', r: 'JK 1 1: conmuta', x: 610, y: 170, w: 330, c: 'amb' },
    { id: 'sr', r: 'SR 1 1: prohibido', x: 610, y: 260, w: 340, c: 'ko' }, { id: 'bi', r: 'biestable: 1 bit', x: 210, y: 260, w: 340, c: 'verde' },
    { id: 'olv', q: 'persona4', x: 200, t: 'Calculadora' }, { id: 'rec', q: 'persona3', x: 560, t: 'Contador' },
    { id: 'pap', o: 'papel', x: 670, y: 520 },
    { id: 'q', b: '¿Qué pasó antes?', x: 220, y: 345, w: 280 }, { id: 'r', b: 'Llevo tres', x: 560, y: 345, w: 220 },
  ]),
  pizarra: V.teatro('sala', [
    { id: 'r77', r: '64 + 8 + 4 + 1 = 77', x: 400, y: 90, w: 420, c: 'verde' }, { id: 'd18', r: '−18 = 1110 1110', x: 400, y: 180, w: 420, c: 'verde' },
    { id: 'r12', r: '12 bits: −2048 a +2047', x: 400, y: 270, w: 500, c: 'verde' }, { id: 'p', q: 'alumno', x: 120 },
  ]),
  cifras: V.teatro('sala', [
    { id: 'n5', r: '0101', x: 250, y: 280, w: 150 }, { id: 'n9', r: '1001', x: 550, y: 280, w: 150 },
    { id: 'd5', q: 'persona', x: 250, txt: '5' }, { id: 'd9', q: 'persona2', x: 550, txt: '9' }, { id: 'bcd', l: 'BCD', x: 400, y: 440 },
  ]),
  // --- Esquemas ---
  bases: V.tarjetas([
    { id: 'b2', g: '2', t: '0 y 1' }, { id: 'b8', g: '8', t: '0 a 7', c: 'gris' },
    { id: 'b10', g: '10', t: '0 a 9', c: 'amb' }, { id: 'b16', g: '16', t: '0 a 9 y A a F', c: 'verde' },
    { id: 'hf', g: '0x1F', t: '= 31' }, { id: 'reg', g: '32 bits', t: '8 dígitos hex', c: 'verde' },
  ], { titulo: 'Las bases' }),
  agrupar: V.tabla(['Paso', 'Trozos', 'Sale'], [
    { id: 'bin', c: ['Binario', '101101101010', '12 bits'] },
    { id: 'hex', c: ['De 4 en 4', '1011 0110 1010', 'B6A'] },
    { id: 'oct', c: ['De 3 en 3', '101 101 101 010', '5552'] },
    { id: 'fra', c: ['0,625 × 2', '1, 0, 1', '0,101'] },
  ], { titulo: 'Atajos' }),
  c2: V.pasos([
    { id: 'pos', t: '+5 = 0000 0101' }, { id: 'inv', t: 'Invertir: 1111 1010', s: 'complemento a 1', c: 'gris' },
    { id: 'mas', t: 'Sumar 1: 1111 1011', s: '−5 en complemento a 2', c: 'verde' }, { id: 'cero', t: 'Un solo cero', s: 'C1 y signo-magnitud: dos', c: 'amb' },
  ], { titulo: 'Fabricar el −5' }),
  ieee: V.tarjetas([
    { id: 'sig', g: '1', t: 'signo' }, { id: 'exp', g: '8', t: 'exponente' }, { id: 'man', g: '23', t: 'mantisa' },
    { id: 'ses', g: '127', t: 'sesgo simple', c: 'verde' }, { id: 'dob', g: '11 · 52', t: 'doble: sesgo 1023', c: 'gris' }, { id: 'sub', g: 'E = 0', t: 'M no cero: subnormal', c: 'amb' },
    { id: 'cero', g: '0', t: 'E y M a ceros', c: 'amb' }, { id: 'inf', g: '∞', t: 'E unos, M ceros', c: 'ko' }, { id: 'nan', g: 'NaN', t: 'E unos, M no cero', c: 'ko' },
  ], { titulo: 'IEEE 754' }),
  utf: V.tabla(['UTF-8', 'Bytes', 'Hasta'], [
    { id: 'u1', c: ['A', '1', 'U+007F'] }, { id: 'u2', c: ['ñ', '2', 'U+07FF'] },
    { id: 'u3', c: ['€', '3', 'U+FFFF'] }, { id: 'u4', c: ['😀', '4', 'U+10FFFF'] },
    { id: 'asc', c: ['ASCII', '7 bits', '128 signos'] }, { id: 'may', c: ['a = 97', 'A = 65', 'saltan 32'] },
  ], { titulo: 'Texto en bytes' }),
  hamming: V.tarjetas([
    { id: 'h1', g: '0', t: '1 · paridad', c: 'amb' }, { id: 'h2', g: '1', t: '2 · paridad', c: 'amb' }, { id: 'h3', g: '1', t: '3 · dato' },
    { id: 'h4', g: '0', t: '4 · paridad', c: 'amb' }, { id: 'h5', g: '0', t: '5 · dato' }, { id: 'h6', g: '1', t: '6 · dato' },
    { id: 'h7', g: '1', t: '7 · dato' }, { id: 'kk', g: '2ᵏ', t: '≥ datos + k + 1', c: 'verde' }, { id: 'ex', g: '1 + 4', t: 'fallan: la 5', c: 'ko' },
  ], { titulo: 'Código Hamming' }),
  boole: V.columnas([
    { id: 'ops', t: 'Operar', l: [{ id: 'and', t: 'AND ·' }, { id: 'or', t: 'OR +' }, { id: 'not', t: 'NOT ′' }, { id: 'abs', t: 'A+A′B = A+B' }] },
    { id: 'mor', t: 'De Morgan', c: 'verde', l: [{ id: 'm1', t: '(A·B)′ = A′+B′' }, { id: 'm2', t: '(A+B)′ = A′·B′' }] },
    { id: 'can', t: 'Canónicas', c: 'amb', l: [{ id: 'sop', t: 'SOP: filas con 1' }, { id: 'pos', t: 'POS: filas con 0' }] },
  ]),
  karnaugh: V.tabla(['AB \\ CD', '00', '01', '11', '10'], [
    { id: 'r00', c: ['00', '1', '0', '0', '1'] }, { id: 'r01', c: ['01', '0', '0', '0', '0'] },
    { id: 'r11', c: ['11', '0', '1', '1', '0'] }, { id: 'r10', c: ['10', '1', '0', '0', '1'] },
  ], { titulo: 'Karnaugh' }),
}));
