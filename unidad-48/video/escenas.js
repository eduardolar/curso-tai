// Dibujos del tema 48.
DIBUJOS(V => {
  const tu = (x, y) => ({ id: 'yo', q: 'alumno', x, t: 'Tú', ...y });

  return {
    // --- Teatro ---
    caja: V.teatro('calle', [
      { id: 'r1', r: '0.1', x: 260, y: 150, w: 120 }, { id: 'r2', r: '0.2', x: 540, y: 150, w: 120 },
      { id: 'tot', r: '0.30000000000000004', x: 400, y: 250, w: 520, c: 'verde' }, { id: 'falso', r: '¿== 0.3?  False', x: 400, y: 335, w: 340, c: 'ko' },
      { id: 'bin', r: 'binario: aproximado', x: 195, y: 335, w: 345, c: 'gris' }, { id: 'cent', r: '10 + 20 = 30 céntimos', x: 595, y: 335, w: 385, c: 'verde' },
      { id: 'me', o: 'mesa', x: 440, w: 230 }, { id: 'pc', o: 'portatil', x: 440, y: 505 },
      tu(100), { id: 'cj', q: 'funcionaria', x: 690, t: 'Caja' }, { id: 'duda', e: '❓', x: 320, y: 460, s: 80 },
    ]),
    planos: V.teatro('sala', [
      { id: 'n1', r: 'sintaxis: forma', x: 160, y: 140, w: 290 }, { id: 'n2', r: 'semántica: sentido', x: 420, y: 225, w: 340, c: 'verde' }, { id: 'n3', r: 'pragmática: uso', x: 640, y: 140, w: 300, c: 'azul' },
      { id: 'cod', r: '"treinta" + 5', x: 570, y: 320, w: 300, c: 'claro' }, { id: 'te', r: 'TypeError', x: 400, y: 460, w: 210, c: 'ko' },
      { id: 'hab', q: 'persona4', x: 110 }, { id: 'oy', q: 'persona2', x: 690 }, { id: 'frase', b: 'El número verde sumó la silla', x: 130, y: 350, w: 260 },
    ]),
    trad: V.teatro('oficina', [
      { id: 'a1', r: 'entero, antes', x: 140, y: 150, w: 250 }, { id: 'a2', r: 'frase a frase', x: 400, y: 240, w: 250, c: 'verde' }, { id: 'a3', r: 'lo caliente', x: 650, y: 150, w: 240, c: 'azul' },
      { id: 'comp', q: 'funcionaria', x: 90, t: 'Compilador' }, { id: 'inter', q: 'informatica', x: 280, t: 'Intérprete' }, { id: 'jit', q: 'obrera', x: 480, t: 'JIT' }, tu(690),
      { id: 'fu', e: '🔥', x: 480, y: 350, s: 80 }, { id: 'exe', o: 'sobre', x: 160, y: 420, t: 'ejecutable' },
    ]),
    dll: V.teatro('oficina', [
      { id: 'din', r: 'dinámico: aparte', x: 210, y: 150, w: 330 }, { id: 'est', r: 'estático: dentro', x: 590, y: 150, w: 330, c: 'verde' },
      tu(90), { id: 'otro', q: 'persona3', x: 700, t: 'Otro equipo' }, { id: 'lib', o: 'papel', x: 270, y: 490, t: '.dll' },
      { id: 'app', o: 'sobre', x: 190, y: 420, z: 1.2 }, { id: 'nos', b: '¡No arranca!', x: 690, y: 345 },
    ]),
    mudanza: V.teatro('calle', [
      { id: 'imp', r: 'imperativo: cómo', x: 200, y: 140, w: 340 }, { id: 'dec', r: 'declarativo: qué', x: 600, y: 140, w: 340, c: 'verde' },
      tu(90), { id: 'mozo', q: 'persona4', x: 300, t: 'Mozo' }, { id: 'jefa', q: 'persona2', x: 710, t: 'Vecina' },
      { id: 'caja', e: '📦', x: 390, y: 560, s: 90 }, { id: 'paso', b: 'Coge, sube, baja', x: 100, y: 345 }, { id: 'quiero', b: 'Quiero la mudanza hecha', x: 690, y: 345, w: 270 },
    ]),
    hilos: V.teatro('datos', [
      { id: 'cr', r: 'contador: 0', x: 400, y: 190, w: 260 }, { id: 'w1', r: 'queda 1, no 2', x: 400, y: 300, w: 290, c: 'ko' },
      { id: 'h1', q: 'informatica', x: 150, t: 'Hilo 1' }, { id: 'h2', q: 'funcionario', x: 650, t: 'Hilo 2' }, { id: 'cont', o: 'papel', x: 400, y: 520 },
      { id: 'b1', b: 'Leo 0', x: 150, y: 345 }, { id: 'b2', b: 'Leo 0', x: 650, y: 345 },
    ]),
    abrazo: V.teatro('datos', [
      { id: 'inter', r: 'interbloqueo', x: 400, y: 150, w: 280, c: 'ko' }, { id: 'car', r: 'carrera: depende del orden', x: 400, y: 240, w: 500 }, { id: 'ina', r: 'inanición: sin turno', x: 400, y: 450, w: 340, c: 'gris' },
      { id: 'h1', q: 'informatica', x: 150, t: 'Hilo 1' }, { id: 'h2', q: 'funcionario', x: 650, t: 'Hilo 2' },
      { id: 's1', b: 'Dame lo tuyo', x: 150, y: 345 }, { id: 's2', b: 'Y tú lo tuyo', x: 650, y: 345 },
    ]),
    guarda: V.teatro('calle', [
      { id: 'cond', r: 'divisor != 0 && …', x: 440, y: 150, w: 370, c: 'verde' }, { id: 'd0', r: 'divisor = 0', x: 140, y: 240, w: 250, c: 'gris' },
      { id: 'pu', o: 'puerta', x: 660, t: 'total / divisor' }, tu(100), { id: 'gu', q: 'policia', x: 430, t: 'Guarda' },
      { id: 'alto', b: '¡Cero! No pasas', x: 430, y: 345 },
    ]),
    puertas: V.teatro('calle', [
      { id: 'antes', r: 'antes: 0 o más', x: 200, y: 150, w: 320 }, { id: 'despues', r: 'después: 1 o más', x: 600, y: 150, w: 350, c: 'verde' },
      { id: 'p1', o: 'puerta', x: 240 }, { id: 'p2', o: 'puerta', x: 540 },
      { id: 'wh', q: 'funcionario', x: 90, t: 'while' }, { id: 'dw', q: 'policia', x: 710, t: 'do-while' }, tu(390),
    ]),
    copia: V.teatro('oficina', [
      { id: 'valor', r: 'por valor: copia', x: 200, y: 150, w: 330 }, { id: 'refe', r: 'referencia: original', x: 590, y: 150, w: 380, c: 'verde' },
      { id: 'fun', r: 'función: devuelve', x: 200, y: 260, w: 340, c: 'claro' }, { id: 'pro', r: 'procedimiento: hace', x: 600, y: 260, w: 370, c: 'claro' },
      tu(100), { id: 'fn', q: 'funcionaria', x: 690, t: 'Subprograma' },
      { id: 'orig', o: 'papel', x: 220, y: 500, t: 'original' }, { id: 'cop', o: 'papel', x: 220, y: 430, t: 'copia' },
    ]),
    munecas: V.teatro('sala', [
      { id: 'pila', r: 'sin base: pila llena', x: 400, y: 150, w: 390, c: 'ko' }, { id: 'lim', r: 'CPython: 1000 llamadas', x: 400, y: 235, w: 440, c: 'gris' },
      { id: 'p3', q: 'persona2', x: 110, z: 1.05, txt: '3', t: 'fact(3)' }, { id: 'p2', q: 'persona', x: 300, z: .92, txt: '2', t: 'fact(2)' },
      { id: 'p1', q: 'persona3', x: 490, z: .8, txt: '1', t: 'fact(1)' }, { id: 'p0', q: 'persona4', x: 680, z: .68, txt: '0', t: 'caso base' },
      { id: 'r3', r: '6', x: 110, y: 340, w: 90, c: 'verde' }, { id: 'r2', r: '2', x: 300, y: 370, w: 90, c: 'verde' }, { id: 'r1', r: '1', x: 490, y: 400, w: 90, c: 'verde' }, { id: 'r0', r: '1', x: 680, y: 428, w: 90, c: 'verde' },
    ]),
    butacas: V.teatro('sala', [
      { id: 'ind', r: 'índices desde 0', x: 200, y: 150, w: 320 }, { id: 'dir', r: 'acceso directo', x: 590, y: 150, w: 300, c: 'verde' }, { id: 'err', r: 'IndexError', x: 640, y: 260, w: 230, c: 'ko' },
      { id: 's0', q: 'persona', x: 100, txt: '0' }, { id: 's1', q: 'persona2', x: 240, txt: '1' }, { id: 's2', q: 'persona3', x: 380, txt: '2' },
      { id: 'nu', q: 'mayor', x: 710, t: 'Nuevo' },
    ]),
    ambito: V.teatro('sala', [
      { id: 'amb', r: 'ámbito: dónde se ve', x: 210, y: 140, w: 390 }, { id: 'vid', r: 'vida: cuánto dura', x: 610, y: 140, w: 350, c: 'verde' },
      { id: 'casa', o: 'casa', x: 580, z: 1.5 },
      { id: 'fuera', q: 'persona', x: 140, t: 'fuera' }, { id: 'dentro', q: 'persona3', x: 560, t: 'dentro' },
      { id: 'z3', r: 'z = 3', x: 140, y: 280, w: 160 }, { id: 'z8', r: 'z = 8', x: 560, y: 260, w: 160, c: 'azul' }, { id: 'devo', b: 'Devuelvo 8', x: 560, y: 345 },
    ]),
    // --- Esquemas ---
    niveles: V.capas([
      { id: 'n4', t: '4.ª generación', s: 'SQL: dices qué', c: 'verde' }, { id: 'n3', t: 'Alto nivel', s: 'C, Java, Python' },
      { id: 'n2', t: 'Ensamblador', s: 'mov eax, 1', c: 'amb' }, { id: 'n1', t: 'Máquina', s: 'ceros y unos', c: 'gris' },
    ], { titulo: 'Niveles' }),
    trad2: V.tarjetas([
      { id: 'co', e: '📦', t: 'Compilador', s: 'todo antes' }, { id: 'in', e: '🗣️', t: 'Intérprete', s: 'sobre la marcha' },
      { id: 'ji', e: '🔥', t: 'JIT', s: 'lo que se repite' }, { id: 'tr', e: '🔁', t: 'Transpilador', s: 'alto → alto', c: 'verde' },
      { id: 'cr', e: '🔀', t: 'Cruzado', s: 'otra plataforma', c: 'amb' },
    ], { titulo: 'La familia' }),
    fases: V.letras([
      { id: 'le', g: 'LE', t: 'Léxico', s: 'tokens' }, { id: 'si', g: 'SI', t: 'Sintáctico', s: 'árbol' }, { id: 'se', g: 'SE', t: 'Semántico', s: 'sentido' },
      { id: 'in', g: 'IN', t: 'Intermedio' }, { id: 'op', g: 'OP', t: 'Optimizar' }, { id: 'ob', g: 'OB', t: 'Objeto' }, { id: 'en', g: 'EN', t: 'Enlazado' },
    ], { titulo: 'Siete fases' }),
    frase: V.codigo([
      { id: 'src', x: 'a = b + 1;' }, { id: 'tok', x: 'tokens: a  =  b  +  1  ;' }, { id: 'ast', x: 'árbol:  asignación con una suma' },
      { id: 'tab', x: 'tabla:  cada nombre, tipo y ámbito' }, { id: 'par', x: 'if (x > 0 {', c: 'ko' },
    ], { titulo: 'Por dentro' }),
    parad: V.tarjetas([
      { id: 'im', e: '🍳', t: 'Imperativo', s: 'C, COBOL' }, { id: 'oo', e: '🧱', t: 'Objetos', s: 'Java, C++' }, { id: 'fu', e: '🧮', t: 'Funcional', s: 'Haskell', c: 'verde' },
      { id: 'lo', e: '🧠', t: 'Lógico', s: 'Prolog', c: 'amb' }, { id: 'co', e: '🚦', t: 'Concurrente', s: 'Go, Erlang' },
    ], { titulo: 'Paradigmas' }),
    pura: V.codigo([
      { id: 'd1', x: 'def impura(x): # usa tot, de fuera' }, { id: 'i1', x: 'impura(2)   → 2', c: 'ko' }, { id: 'i2', x: 'impura(2)   → 4', c: 'ko' },
      { id: 'd3', x: 'def pura(x, y): return x + y' }, { id: 'p1', x: 'pura(3, 4)  → 7', c: 'verde' }, { id: 'p2', x: 'pura(3, 4)  → 7', c: 'verde' },
    ], { titulo: 'Pura o impura' }),
    prolog: V.red([
      { id: 'juan', x: 120, y: 390, e: '👨', t: 'Juan' }, { id: 'maria', x: 400, y: 170, e: '👩', t: 'María' }, { id: 'ana', x: 680, y: 390, e: '👧', t: 'Ana' },
      { id: 'reg', x: 400, y: 550, t: 'abuelo = padre de un padre', w: 600, c: 'amb' },
    ], [
      { id: 'e1', a: 'juan', b: 'maria', t: 'padre', flecha: true }, { id: 'e2', a: 'maria', b: 'ana', t: 'padre', flecha: true }, { id: 'ab', a: 'juan', b: 'ana', t: 'abuelo', flecha: true },
    ], { titulo: 'Hechos y reglas' }),
    ejes: V.tabla(['', 'Fuerte', 'Débil'], [
      { id: 'est', c: ['Estático', 'Java', ''] }, { id: 'din', c: ['Dinámico', 'Python', 'JavaScript'] },
    ], { titulo: 'Dos ejes' }),
    sumas: V.codigo([
      { id: 'py', x: '"7" + 1   # Python: TypeError', c: 'ko' }, { id: 'js1', x: '"7" + 1   // JavaScript: "71"' }, { id: 'js2', x: '"7" - 1   // JavaScript: 6' },
    ], { titulo: 'Texto y número' }),
    bits: V.grande([
      { id: 'v1', g: '2⁸ = 256', t: 'valores con 8 bits' }, { id: 'v2', g: '−128 a 127', t: '8 bits con signo' }, { id: 'v3', g: '127 + 1 → −128', t: 'desbordamiento' },
    ]),
    prec: V.codigo([
      { id: 'l1', x: '2 + 3 * 4     → 14' }, { id: 'l2', x: '(2 + 3) * 4   → 20' }, { id: 'l3', x: '20 - 5 - 3    → 12' }, { id: 'l4', x: 'a = b = 0     # de derecha a izquierda' },
    ], { titulo: 'Quién va antes' }),
    calc: V.codigo([
      { id: 'q', x: '4 + 3 * 5' }, { id: 's1', x: '3 * 5  = 15' }, { id: 's2', x: '4 + 15 = 19', c: 'verde' },
    ], { titulo: 'Paso a paso' }),
    detalles: V.codigo([
      { id: 'div', x: '5 / 2   → C y Java: 2   Python: 2.5' }, { id: 'rem', x: '-9 % 4  → JavaScript: -1  Python: 3' },       { id: 'pre', x: 'x = 5;  y = ++x   → x = 6, y = 6' }, { id: 'pos', x: 'x = 5;  y = x++   → x = 6, y = 5' },
    ], { titulo: 'Cambia según lenguaje' }),
    traza: V.tabla(['Vuelta', 'x antes', '¿x > 0?', 'x después'], [
      { id: 'v1', c: ['1', '7', 'sí', '4'] }, { id: 'v2', c: ['2', '4', 'sí', '1'] }, { id: 'v3', c: ['3', '1', 'sí', '−2'] }, { id: 'v4', c: ['4', '−2', 'no: sale', '−2'], k: 'ko' },
    ], { titulo: 'x = 7, resta 3' }),
    rango: V.codigo([
      { id: 'c1', x: 'total = 0' }, { id: 'c2', x: 'for i in range(2, 6):' }, { id: 'c3', x: '    total += i' }, { id: 'res', x: '# i: 2 3 4 5   total: 14', c: 'verde' },
    ]),
    inc: V.codigo([
      { id: 'd', x: 'def inc(x):' }, { id: 's', x: '    x = x + 1' }, { id: 'r', x: '    return x' },
      { id: 'a8', x: 'a = 8' }, { id: 'll', x: 'b = inc(a)' }, { id: 'pr', x: 'print(a, b)    # 8 9', c: 'verde' },
    ]),
    imprime: V.codigo([
      { id: 'd', x: 'def pr(n):' }, { id: 'c', x: '    if n == 0: return' }, { id: 'ida', x: '    print(n)     # ida: 2 1' }, { id: 'vuelta', x: '    pr(n-1); print(n)  # vuelta: 1 2' },
    ]),
    ibuc: V.codigo([
      { id: 'i1', x: 'j = 0' }, { id: 'i2', x: 'while j < 14:' }, { id: 'i3', x: '    j += 5' }, { id: 'i4', x: '# j: 5, 10, 15', c: 'verde' },
    ]),
    sinret: V.codigo([
      { id: 'd', x: 'def f(x):' }, { id: 's', x: '    x * 2      # sin return', c: 'ko' }, { id: 'p', x: 'print(f(4))  # None', c: 'verde' },
    ]),
    doce: V.codigo([
      { id: 'v', x: 'vector de 12 elementos' }, { id: 'ult', x: 'índices: 0 … 11', c: 'verde' }, { id: 'fuera', x: 'v[12]  → error de índice', c: 'ko' },
    ]),
    oo: V.codigo([
      { id: 'v', x: 'valido = true' }, { id: 'o', x: 'valido || registrar()' }, { id: 'res', x: '// registrar() no se llama', c: 'verde' },
    ]),
    orden: V.pasos([
      { id: 'un', t: 'Unarios' }, { id: 'mu', t: '*  /  %' }, { id: 'su', t: '+  -' }, { id: 'co', t: 'Comparaciones' }, { id: 'as', t: 'Asignación' },
    ], { titulo: 'De más a menos' }),
    sube: V.pasos([
      { id: 'f1', e: '💥', t: 'La función falla', c: 'ko' }, { id: 'f2', e: '⬆️', t: 'Quien la llamó' }, { id: 'f3', e: '🖥️', t: 'El entorno', c: 'gris' },
    ], { titulo: 'Nadie la trata' }),
    suma: V.codigo([
      { id: 'd', x: 'def suma(n):' }, { id: 'c', x: '    return 0 if n==0 else n+suma(n-1)' }, { id: 'des', x: 'suma(4) = 4 + 3 + 2 + 1 + 0' }, { id: 'tot', x: '        = 10', c: 'verde' },
    ]),
    reg: V.caja({ id: 'ficha', t: 'Registro: persona' }, [
      { id: 'nom', e: '🔤', t: 'nombre', s: 'texto' }, { id: 'eda', e: '🔢', t: 'edad', s: 'entero' }, { id: 'act', e: '✅', t: 'activo', s: 'sí o no' },
    ], { cols: 3 }),
    piezas: V.pasos([
      { id: 'cab', e: '📥', t: 'Cabecera y dependencias' }, { id: 'dec', e: '🏷️', t: 'Declaraciones' }, { id: 'def', e: '🔧', t: 'Definiciones' },
      { id: 'ent', e: '🚪', t: 'Punto de entrada', c: 'verde' }, { id: 'ini', e: '🔒', t: 'Inicio y cierre' },
    ], { titulo: 'Un programa' }),
    errores: V.tarjetas([
      { id: 'com', e: '⛔', t: 'Compilación', s: 'paréntesis abierto' }, { id: 'eje', e: '💥', t: 'Ejecución', s: 'dividir entre 0' }, { id: 'log', e: '🤫', t: 'Lógico', s: '20 % por 15 %', c: 'ko' },
    ], { titulo: 'Tres errores' }),
    excep: V.codigo([
      { id: 't0', x: 'try:' }, { id: 't1', x: '    print("1")' }, { id: 't2', x: '    int("hola")    # falla', c: 'ko' }, { id: 't3', x: '    print("2")' },
      { id: 't4', x: 'except ValueError:' }, { id: 't5', x: '    print("3")' }, { id: 't6', x: 'finally:' }, { id: 't7', x: '    print("4")' },
      { id: 't8', x: 'print("5")' }, { id: 'sal', x: 'sale: 1 3 4 5', c: 'verde' },
    ]),
  };
});
