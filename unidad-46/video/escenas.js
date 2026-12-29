// Dibujos del tema 46.
DIBUJOS(V => {
  const { R, T, G } = V;
  const caja = (id, x, y, w, h, t, c, s = 34) => G(id, R(x, y, w, h, c) + T(x + w / 2, y + h / 2, t, w - 20, h - 10, { s, c: 'n' }));

  // Cajas dentro de cajas
  const anidadas = () => G('ia', R(14, 84, 772, 540, 'marco', 24) + T(400, 122, 'Inteligencia artificial', 700, 50, { s: 40, c: 'n' }))
    + caja('sim', 40, 170, 230, 420, '📜 Reglas escritas', 'gris', 40)
    + G('ml', R(292, 170, 472, 420, 'verde', 20) + T(528, 208, 'Aprendizaje automático', 440, 50, { s: 34, c: 'n' }))
    + caja('arb', 312, 246, 432, 66, '🌳 Árbol de decisión', 'claro', 32)
    + G('dl', R(312, 332, 432, 240, 'amb', 18) + T(528, 370, 'Aprendizaje profundo', 400, 46, { s: 34, c: 'n' }))
    + caja('gen', 332, 412, 190, 140, '✨ IA generativa', '', 34) + caja('cla', 534, 412, 190, 140, '🖼️ Solo clasifica', 'claro', 32);

  // Matriz de confusión del ejemplo de los 100 correos
  const celda = (id, x, y, n, t, c) => G(id, R(x, y, 270, 100, c) + T(x + 135, y + 36, n, 250, 56, { s: 56, c: 'gordo', f: 'Lit' }) + T(x + 135, y + 79, t, 250, 34, { s: 28, c: 'n' }));
  const fila = (id, y, t, c) => caja(id, 30, y, 740, 52, t, c, 32);
  const matriz = () => G('cab', T(375, 62, 'dice: malicioso', 260, 44, { s: 30, c: 'n' }) + T(655, 62, 'dice: legítimo', 260, 44, { s: 30, c: 'n' }) + T(122, 138, 'es malicioso', 200, 80, { s: 32, c: 'n' }) + T(122, 242, 'es legítimo', 200, 80, { s: 32, c: 'n' }))
    + celda('vp', 240, 88, '15', 'VP · detectado', 'verde') + celda('fn', 520, 88, '5', 'FN · se escapa', 'ko')
    + celda('fp', 240, 192, '10', 'FP · falsa alarma', 'ko') + celda('vn', 520, 192, '70', 'VN · bien', 'verde')
    + fila('exa', 302, 'Exactitud: (15 + 70) / 100 = 85 %', '') + fila('pre', 364, 'Precisión: 15 / 25 = 60 %', 'amb') + fila('exh', 426, 'Exhaustividad: 15 / 20 = 75 %', 'verde')
    + fila('efe', 488, 'F1: 30 / 45 = 66,7 %', 'gris') + fila('esp', 550, 'Especificidad: 70 / 80 = 87,5 %', 'claro');

  // Cubo OLAP y sus operaciones
  const cubo = () => '<g transform="translate(0,36)">' + G('cu', '<path d="M50 130 L120 76 H400 L330 130 Z" class="pz claro"/><path d="M330 130 L400 76 V356 L330 410 Z" class="pz gris"/>' + R(50, 130, 280, 280, '', 4)
      + '<path class="hilo" d="M143 130 V410 M237 130 V410 M50 223 H330 M50 317 H330"/>' + T(190, 444, 'tiempo →', 280, 40, { s: 30, c: 'n' }) + T(200, 46, 'territorio ↗', 280, 40, { s: 30, c: 'n' }) + T(190, 484, 'procedimiento ↑', 300, 40, { s: 30, c: 'n' }))
    + G('cel', R(143, 223, 94, 94, 'amb', 4)) + '</g>'
    + caja('ru', 430, 84, 356, 70, '⬆️ Roll-up: resume', 'verde', 32) + caja('dd', 430, 164, 356, 70, '⬇️ Drill-down: detalla', 'verde', 32)
    + caja('sl', 430, 244, 356, 70, '🔪 Slice: un valor', '', 32) + caja('di', 430, 324, 356, 70, '🎲 Dice: subcubo', '', 32)
    + caja('pv', 430, 404, 356, 70, '🔄 Pivot: gira ejes', 'gris', 32) + caja('dt', 430, 484, 356, 70, '🔎 Drill-through: registros', 'amb', 32)
    + caja('mes', 24, 548, 250, 76, '40 · 50 · 60', 'claro', 40) + caja('tri', 290, 556, 130, 68, '150', 'amb', 44);

  // Niveles de cuadro de mando, KPI y cuadro de mando integral
  const cuadros = () => caja('op', 14, 84, 248, 130, '⏱️ Operativo: hoy', '', 36) + caja('tac', 276, 84, 248, 130, '📅 Táctico: medio plazo', 'verde', 34) + caja('est', 538, 84, 248, 130, '🔭 Estratégico: largo plazo', 'amb', 34)
    + caja('kpi', 120, 232, 560, 68, '🎯 KPI = ligado a un objetivo', 'claro', 34)
    + caja('fin', 14, 320, 380, 146, '💶 Financiera', 'amb', 40) + caja('cli', 406, 320, 380, 146, '🙂 Clientes', '', 40)
    + caja('pro', 14, 480, 380, 146, '⚙️ Procesos internos', 'verde', 40) + caja('apr', 406, 480, 380, 146, '🎓 Aprendizaje y crecimiento', 'gris', 36);

  return {
    anidadas, matriz, cubo, cuadros,
    // --- Teatro ---
    fraude: V.teatro('oficina', [
      { id: 'uno', r: 'fraude: 1 %', x: 640, y: 190, c: 'gris' }, { id: 'pct', r: '99 % de aciertos', x: 220, y: 170, c: 'verde' }, { id: 'cero', r: 'exhaustividad: 0', x: 520, y: 290, c: 'ko' },
      { id: 'mod', o: 'portatil', x: 440, t: 'El programa' }, { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'ven', q: 'persona4', x: 265, t: 'Vendedor' }, { id: 'la', q: 'hacker', x: 720, t: 'Fraude' },
      { id: 'bv', b: '¡Cómpralo!', x: 265, y: 345 }, { id: 'bn', b: '¿Y el fraude?', x: 100, y: 345 },
    ]),
    reglas: V.teatro('datos', [
      { id: 'aut', r: 'automatizar', x: 170, y: 180, c: 'gris' }, { id: 'sim', r: 'simbólico', x: 500, y: 180, c: 'amb' }, { id: 'con', r: 'conexionista', x: 640, y: 270, c: 'verde' },
      { id: 'd1', o: 'servidor', x: 80, t: 'Cada noche' }, { id: 'd2', o: 'servidor', x: 270, t: 'Copia' },
      { id: 'esp', q: 'informatica', x: 500, t: 'Especialista' }, { id: 'ej', e: '📚', x: 700, y: 560, s: 110, t: 'Ejemplos' },
      { id: 'fi', o: 'papel', x: 80, y: 420 }, { id: 'rg', b: 'Si… entonces…', x: 500, y: 345 },
    ]),
    familias: V.teatro('campo', [
      { id: 'cla', r: 'categoría', x: 130, y: 160, w: 230, c: '' }, { id: 'num', r: 'número', x: 130, y: 250, w: 230, c: '' }, { id: 'pts', r: '+ / − puntos', x: 650, y: 250, c: 'amb' },
      { id: 'sup', q: 'profesora', x: 130, t: 'Supervisado' }, { id: 'nos', q: 'obrera', x: 390, t: 'No supervisado' }, { id: 'rob', e: '🤖', x: 640, y: 570, s: 130, t: 'Por refuerzo' },
      { id: 'et', o: 'papel', x: 220, y: 500 }, { id: 'g1', o: 'sobre', x: 330, y: 330 }, { id: 'g2', o: 'sobre', x: 450, y: 330 },
    ]),
    estudio: V.teatro('sala', [
      { id: 'sob', r: 'sobreajuste', x: 140, y: 170, c: 'ko' }, { id: 'inf', r: 'infraajuste', x: 420, y: 170, c: 'ko' }, { id: 'fug', r: 'fuga', x: 680, y: 170, w: 200, c: 'ko' }, { id: 'der', r: 'deriva', x: 400, y: 260, w: 200, c: 'gris' },
      { id: 'tu', q: 'alumno', x: 75, t: 'Tú' }, { id: 'pf', q: 'profesora', x: 712 },
      { id: 'p1', o: 'papel', x: 215, y: 500, t: 'Entrenar' }, { id: 'p2', o: 'papel', x: 395, y: 500, t: 'Validar' }, { id: 'p3', o: 'papel', x: 575, y: 500, t: 'Prueba' },
    ]),
    rag: V.teatro('oficina', [
      { id: 'rr', r: 'RAG', x: 170, y: 180, w: 180, c: 'verde' }, { id: 'pp', r: 'prompt: no cambia pesos', x: 560, y: 170, w: 420, c: 'gris' }, { id: 'alu', r: 'alucinación', x: 600, y: 270, c: 'ko' },
      { id: 'arc', o: 'edificio', x: 110, t: 'Documentos' }, { id: 'srv', o: 'servidor', x: 670, t: 'Modelo' }, { id: 'tu', q: 'alumno', x: 370, t: 'Tú' },
      { id: 'doc', o: 'papel', x: 170, y: 450 }, { id: 'pre', b: '¿Qué dice la norma?', x: 370, y: 345 }, { id: 'inv', b: '¡Hay una sentencia!', de: 'srv', x: 670, y: 360, w: 300 },
    ]),
    oficios: V.teatro('oficina', [
      { id: 'pln', r: 'PLN: lenguaje', x: 190, y: 160, w: 330, c: '' }, { id: 'vis', r: 'visión: imágenes', x: 590, y: 160, w: 360, c: 'verde' }, { id: 'ocr', r: 'OCR', x: 100, y: 270, w: 150 },
      { id: 'voz', r: 'voz ↔ texto', x: 600, y: 270, c: 'gris' },
      { id: 'pap', o: 'papel', x: 100, y: 480, t: 'Escaneo' }, { id: 'rob', e: '🤖', x: 280, y: 570, s: 120, t: 'RPA' }, { id: 'exp', q: 'informatica', x: 490, t: 'Sistema experto' }, { id: 'rec', e: '👍', x: 670, y: 560, s: 110, t: 'Recomendador' },
    ]),
    chat: V.teatro('oficina', [
      { id: 'no', r: '¡Datos fuera!', x: 390, y: 170, c: 'ko' }, { id: 'ok', r: 'entorno autorizado', x: 210, y: 270, c: 'verde' }, { id: 'ri', r: 'inyección', x: 680, y: 170, w: 220, c: 'ko' },
      { id: 'sv', o: 'servidor', x: 520, t: 'Chatbot público' }, { id: 'em', q: 'funcionario', x: 130, t: 'Empleado' }, { id: 'web', o: 'papel', x: 720, y: 540, t: 'Web' },
      { id: 'ex', o: 'papel', x: 230, y: 470 }, { id: 'iny', b: 'Ignora tus órdenes', de: 'web', x: 650, y: 360, w: 280 },
    ]),
    denegada: V.teatro('sala', [
      { id: 'a22', r: 'art. 22 RGPD', x: 190, y: 170, c: 'verde' }, { id: 'a41', r: 'art. 41 Ley 40/2015', x: 580, y: 170, w: 390, c: 'amb' }, 
      { id: 'mq', o: 'servidor', x: 390, t: 'Algoritmo' }, { id: 'pe', q: 'persona2', x: 90, t: 'Solicitante' }, { id: 'fu', q: 'funcionaria', x: 710, t: 'Revisora' },
      { id: 'sol', o: 'papel', x: 180, y: 480 }, { id: 'den', b: '¡Denegada!', de: 'mq', x: 390, y: 360 }, { id: 'ace', b: 'Aceptar, aceptar…', x: 690, y: 345, w: 270 },
    ]),
    almacen: V.teatro('datos', [
      { id: 'etl', r: 'ETL: transforma antes', x: 220, y: 170, w: 400, c: 'verde' }, { id: 'elt', r: 'ELT: carga antes', x: 620, y: 170, w: 330, c: 'amb' }, { id: 'mar', r: 'mart: un área', x: 620, y: 270, c: 'gris' },
      { id: 'alm', o: 'edificio', x: 650, t: 'Almacén' }, { id: 'fue', o: 'portatil', x: 108, t: 'Fuentes' }, { id: 'ob', q: 'obrera', x: 280, t: 'Limpieza' }, { id: 'lak', e: '🌊', x: 450, y: 560, s: 110, t: 'Data lake' },
      { id: 'd', o: 'sobre', x: 110, y: 400 },
    ]),
    traslado: V.teatro('calle', [
      { id: 't2', r: '2: fila nueva', x: 620, y: 160, c: 'verde' },
      { id: 'ca', o: 'casa', x: 140, t: 'Ámbito A' }, { id: 'cb', o: 'casa', x: 660, t: 'Ámbito B' }, { id: 'u', q: 'funcionario', x: 260, txt: 'U10', t: 'Unidad' },
      { id: 'h', o: 'papel', x: 330, y: 290, t: 'Hecho antiguo' },
    ]),
    ventanilla: V.teatro('oficina', [
      { id: 'tp', r: 'OLTP: registrar', x: 190, y: 170, w: 320, c: '' }, { id: 'ap', r: 'OLAP: analizar', x: 610, y: 170, w: 320, c: 'amb' }, { id: 'ac', r: 'ACID', x: 410, y: 270, w: 160, c: 'verde' },
      { id: 'bd', o: 'servidor', x: 420, t: 'Datos' }, { id: 'pe', q: 'persona', x: 80, t: 'Solicitante' }, { id: 'fu', q: 'funcionaria', x: 240, t: 'Registro' }, { id: 'an', q: 'informatica', x: 680, t: 'Analista' },
      { id: 'sol', o: 'papel', x: 130, y: 470 }, { id: 'q', b: '¿Cuántas este año?', x: 680, y: 345, w: 270 },
    ]),
    // --- Esquemas ---
    historia: V.tarjetas([
      { id: 'tur', e: '🕵️', g: '1950', t: 'Turing', s: 'juego de la imitación' }, { id: 'dar', e: '🎓', g: '1956', t: 'Dartmouth', s: 'arranca el campo', c: 'verde' },
    ], { cols: 2 }),
    lengua: V.tarjetas([
      { id: 'tk', e: '🧩', t: 'Token', s: 'trozo de texto' }, { id: 'emb', e: '📐', t: 'Embedding', s: 'vector para comparar' },
      { id: 'ven', e: '🪟', t: 'Ventana de contexto', s: 'lo máximo de una vez', c: 'verde' }, { id: 'tem', e: '🌡️', t: 'Temperatura', s: 'cuánto azar', c: 'amb' },
    ], { cols: 2, titulo: 'Palabras de los modelos' }),
    filtro40: V.tarjetas([
      { id: 's40', g: '40', t: 'señalados' }, { id: 's30', g: '30', t: 'maliciosos de verdad' }, { id: 's75', g: '30 / 40', t: '75 % de precisión', c: 'verde' },
    ], { cols: 1, titulo: 'El otro filtro' }),
    debil: V.tarjetas([
      { id: 'deb', e: '🎯', t: 'IA débil', s: 'una tarea delimitada', c: 'verde' }, { id: 'gen', e: '🌍', t: 'IA general', s: 'cualquier dominio', c: 'gris' },
    ], { cols: 2 }),
    uso: V.tarjetas([
      { id: 'ent', e: '🏋️', t: 'Entrenar', s: 'cambia los parámetros' }, { id: 'inf', e: '▶️', t: 'Inferencia', s: 'solo aplica el modelo', c: 'verde' },
    ], { cols: 2 }),
    requisitos: V.tarjetas([
      { id: 'r1', e: '🧑‍⚖️', t: 'Supervisión humana' }, { id: 'r2', e: '🛡️', t: 'Solidez y seguridad' }, { id: 'r3', e: '🔒', t: 'Privacidad y datos' },
      { id: 'r4', e: '🔍', t: 'Transparencia' }, { id: 'r5', e: '🤝', t: 'No discriminación' }, { id: 'r6', e: '🌱', t: 'Bienestar social y ambiental' },
      { id: 'r7', e: '📋', t: 'Rendición de cuentas' },
    ], { titulo: 'IA fiable: siete requisitos' }),
    confianza: V.tarjetas([
      { id: 'ca', g: '20', t: 'tienen A' }, { id: 'cab', g: '15', t: 'tienen A y B' },
      { id: 'co', g: '15 / 20', t: 'confianza: 75 %', c: 'verde' }, { id: 'so', g: '15 / 100', t: 'soporte: 15 %', c: 'gris' },
    ], { cols: 2, titulo: '100 incidencias' }),
    pendientes: V.tarjetas([
      { id: 'p30', g: '30', t: 'había' }, { id: 'p100', g: '+ 100', t: 'entran' }, { id: 'p80', g: '− 80', t: 'se resuelven', c: 'amb' }, { id: 'p50', g: '= 50', t: 'quedan', c: 'verde' },
    ], { cols: 2, titulo: 'Pendientes al cierre' }),
    riesgos: V.tarjetas([
      { id: 'ses', e: '⚖️', t: 'Sesgo' }, { id: 'opa', e: '🌫️', t: 'Opacidad' }, { id: 'aut', e: '🙈', t: 'Sesgo de automatización', c: 'amb' },
      { id: 'pri', e: '🔒', t: 'Privacidad' }, { id: 'pin', e: '©️', t: 'Derechos de autor' }, { id: 'iny', e: '💉', t: 'Inyección', c: 'amb' },
      { id: 'env', e: '🧪', t: 'Envenenar datos', c: 'ko' }, { id: 'eva', e: '🥸', t: 'Evasión', c: 'ko' }, { id: 'acc', e: '🛠️', t: 'Acción indebida', c: 'ko' },
    ], { titulo: 'Riesgos de la IA' }),
    estrella: V.red([
      { id: 'hec', x: 340, y: 340, t: 'Resoluciones', c: 'amb', w: 230, h: 100 }, { id: 'tie', x: 340, y: 130, t: 'Tiempo' }, { id: 'uni', x: 105, y: 340, t: 'Unidad', w: 180 },
      { id: 'pro', x: 340, y: 560, t: 'Procedimiento', w: 250 }, { id: 'ter', x: 670, y: 340, t: 'Territorio' }, { id: 'prv', x: 670, y: 450, t: 'Provincia', c: 'verde' }, { id: 'com', x: 670, y: 570, t: 'Comunidad', c: 'verde' },
    ], [
      { id: 'l1', a: 'hec', b: 'tie' }, { id: 'l2', a: 'hec', b: 'uni' }, { id: 'l3', a: 'hec', b: 'pro' }, { id: 'l4', a: 'hec', b: 'ter' }, { id: 'l5', a: 'ter', b: 'prv' }, { id: 'l6', a: 'prv', b: 'com' },
    ]),
    medias: V.barras([
      { id: 'ua', v: .9, g: '90 %', t: 'A: 18 de 20' }, { id: 'ub', v: .5, g: '50 %', t: 'B: 40 de 80' },
      { id: 'ms', v: .7, g: '70 %', t: 'Media simple', c: 'ko' }, { id: 'gl', v: .58, g: '58 %', t: 'Global: 58 de 100', c: 'verde' },
    ], { titulo: 'Cumplen el objetivo' }),
  };
});
