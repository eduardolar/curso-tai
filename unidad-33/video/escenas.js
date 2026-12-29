// Dibujos del tema 33.
DIBUJOS(V => ({
  // --- Teatro ---
  ruta: V.teatro('calle', [
    { id: 'imp', r: 'impacto significativo', x: 620, y: 100, w: 360, c: 'verde' }, { id: 'ya', r: 'de inmediato', x: 585, y: 180, w: 280 }, { id: 'priv', r: 'empresa privada', x: 190, y: 100, w: 300, c: 'gris' },
    { id: 'min', o: 'edificio', x: 365, t: 'Ministerio' },
    { id: 'hk', q: 'hacker', x: 72, t: 'Atacante' }, { id: 'emp', q: 'informatica', x: 200, t: 'Empresa' }, { id: 'inc', q: 'funcionaria', x: 545, t: 'INCIBE-CERT' }, { id: 'cert', q: 'policia', x: 720, t: 'CCN-CERT' },
    { id: 'q', b: '¿A quién llamo?', x: 200, y: 345 }, { id: 'so', o: 'sobre', x: 200, y: 250 }, { id: 'so2', o: 'sobre', x: 345, y: 270 },
  ]),
  otros: V.teatro('calle', [
    { id: 'crit', r: 'operador crítico', x: 130, y: 180, w: 250 }, { id: 'int', r: 'Oficina de Coordinación', x: 420, y: 100, w: 400, c: 'verde' }, { id: 'def', r: 'ESPDEF-CERT', x: 670, y: 220, w: 240, c: 'azul' },
    { id: 'op', q: 'obrera', x: 100, t: 'Operador' }, { id: 'cs', q: 'informatica', x: 300, t: 'CSIRT' }, { id: 'mi', q: 'diputado', x: 500, t: 'Interior' }, { id: 'mil', q: 'policia', ropa: '#5b6b3a', x: 690, t: 'Defensa' },
    { id: 'so', o: 'sobre', x: 110, y: 310 },
  ]),
  firma: V.teatro('sala', [
    { id: 'act', r: 'activos', x: 130, y: 90, w: 200 }, { id: 'cat', r: 'categoría', x: 400, y: 90, w: 220 }, { id: 'dec', r: 'decisiones', x: 670, y: 90, w: 220 },
    { id: 'dda', r: 'Declaración de Aplicabilidad', x: 400, y: 175, w: 500, c: 'verde' }, { id: 'comp', r: 'compensatoria: por escrito', x: 400, y: 260, w: 460 },
    { id: 'me', o: 'mesa', x: 400, w: 200 },
    { id: 'seg', q: 'funcionaria', x: 160, t: 'Resp. seguridad' }, { id: 'sis', q: 'funcionario', x: 650, t: 'Resp. sistema' },
    { id: 'pa', o: 'papel', x: 400, y: 535 }, { id: 'yo', b: 'Firmo yo', x: 160, y: 345 },
  ]),
  orgt: V.teatro('oficina', [
    { id: 'r1', r: 'org.1 · el marco', x: 140, y: 90, w: 260 }, { id: 'r2', r: 'org.2 · las reglas', x: 330, y: 175, w: 280, c: 'verde' }, { id: 'r3', r: 'org.3 · el cómo', x: 500, y: 90, w: 250, c: 'azul' }, { id: 'r4', r: 'org.4 · permiso', x: 660, y: 260, w: 250, c: 'gris' },
    { id: 'p1', q: 'presidente', x: 100, txt: 'P', t: 'Política' }, { id: 'p2', q: 'diputada', x: 290, txt: 'N', t: 'Normativa' }, { id: 'p3', q: 'funcionario', x: 480, txt: 'P', t: 'Procedimientos' }, { id: 'p4', q: 'jueza', x: 690, txt: 'A', t: 'Autorización' },
    { id: 'no', b: '¡Sin permiso, no!', x: 690, y: 345, w: 290 }, { id: 'pa', o: 'papel', x: 190, y: 530 },
  ]),
  nube: V.teatro('campo', [
    { id: 'nu', r: 'nube: ya en BÁSICA', x: 400, y: 90, w: 350, c: 'verde' }, { id: 'cad', r: 'cadena de suministro: ALTA', x: 400, y: 175, w: 470 }, { id: 'cp', r: 'catálogo CPSTIC', x: 400, y: 260, w: 320, c: 'azul' },
    { id: 'sv', o: 'servidor', x: 400, t: 'La nube' },
    { id: 'ay', q: 'persona4', x: 130, t: 'Ayuntamiento' }, { id: 'pr', q: 'obrera', x: 650, t: 'Proveedor' },
    { id: 'so', o: 'sobre', x: 190, y: 500 }, { id: 'q', b: 'Mi correo, arriba', x: 130, y: 345, w: 250 },
  ]),
  copias: V.teatro('calle', [
    { id: 'todos', r: 'copias: siempre', x: 160, y: 90, w: 280 }, { id: 'r1', r: 'MEDIO: probar', x: 400, y: 175, w: 260, c: 'verde' }, { id: 'r2', r: 'ALTO: en otro sitio', x: 620, y: 90, w: 320, c: 'azul' },
    { id: 'cpd', o: 'edificio', x: 130, t: 'CPD' }, { id: 'otro', o: 'edificio', x: 670, color: '#9fd0a8', t: 'Otro lugar' },
    { id: 'tec', q: 'informatica', x: 390, t: 'Técnica' },
    { id: 'fu', e: '🔥', x: 130, y: 390, s: 110 }, { id: 'co', o: 'papel', x: 280, y: 520, sello: true }, { id: 'ok', b: '¡Se recupera!', x: 390, y: 345 },
  ]),
  puesto: V.teatro('oficina', [
    { id: 'aut', r: 'autenticidad', x: 160, y: 90, w: 260 }, { id: 'baj', r: 'BAJO: no aplica', x: 400, y: 175, w: 300, c: 'gris' }, { id: 'alt', r: 'ALTO: cierra sesión', x: 620, y: 260, w: 340, c: 'azul' },
    { id: 'me', o: 'mesa', x: 400, w: 220 }, { id: 'pc', o: 'portatil', x: 400, y: 535 },
    { id: 'ana', q: 'persona2', x: 230, t: 'Empleada' }, { id: 'cot', q: 'mayor', x: 700, t: 'Cotilla' },
    { id: 'lk', e: '🔒', x: 400, y: 450, s: 90 }, { id: 'q', b: '¿Y la clave?', x: 560, y: 345, de: 'cot' },
  ]),
  clase: V.teatro('sala', [
    { id: 'con', r: 'concienciación', x: 160, y: 90, w: 280 }, { id: 'for', r: 'formación', x: 420, y: 175, w: 230, c: 'verde' }, { id: 'tres', r: 'las 3 categorías', x: 640, y: 90, w: 290, c: 'azul' },
    { id: 'pro', q: 'profesora', x: 130, t: 'Formadora' }, { id: 'al1', q: 'persona', x: 390, t: 'Personal' }, { id: 'al2', q: 'persona3', x: 520 }, { id: 'al3', q: 'persona4', x: 660 },
    { id: 'q', b: '¿Cómo aviso?', x: 390, y: 345 },
  ]),
  audit: V.teatro('sala', [
    { id: 'dos', r: 'cada 2 años', x: 150, y: 90, w: 250 }, { id: 'ext', r: 'cambio: extraordinaria', x: 560, y: 90, w: 420, c: 'azul' }, { id: 'tres', r: '+3 meses', x: 150, y: 175, w: 200, c: 'gris' },
    { id: 'sus', r: 'ALTA: puede suspender', x: 560, y: 175, w: 400, c: 'ko' }, { id: 'ccn', r: 'el CCN puede pedirlo', x: 400, y: 260, w: 370, c: 'verde' },
    { id: 'aud', q: 'jueza', x: 110, t: 'Auditora' }, { id: 'seg', q: 'funcionaria', x: 430, t: 'Resp. seguridad' }, { id: 'sis', q: 'funcionario', x: 670, t: 'Resp. sistema' },
    { id: 'inf', o: 'papel', x: 190, y: 500 }, { id: 'q', b: 'Lo corrijo yo', x: 670, y: 345 },
  ]),
  basica: V.teatro('oficina', [
    { id: 'bas', r: 'BÁSICA: autoevaluación', x: 400, y: 90, w: 420, c: 'verde' }, { id: 'evi', r: 'medida a medida', x: 200, y: 180, w: 320 }, { id: 'ries', r: 'riesgos: cada año', x: 590, y: 260, w: 320, c: 'azul' },
    { id: 'adm', q: 'informatica', x: 130, t: 'Administra' }, { id: 'seg', q: 'funcionaria', x: 420, t: 'Resp. seguridad' }, { id: 'sis', q: 'funcionario', x: 670, t: 'Resp. sistema' },
    { id: 'pa', o: 'papel', x: 210, y: 500 }, { id: 'q', b: 'Me reviso yo', x: 130, y: 345 },
  ]),
  conf: V.teatro('calle', [
    { id: 'dec', r: 'declaración', x: 130, y: 90, w: 230, c: 'verde' }, { id: 'cer', r: 'certificación', x: 530, y: 90, w: 260, c: 'azul' }, { id: 'sede', r: 'sede electrónica o portal', x: 360, y: 180, w: 430 }, { id: 'mes', r: '24 meses', x: 670, y: 260, w: 200, c: 'gris' },
    { id: 'pc', o: 'portatil', x: 325, y: 560, t: 'Su web' },
    { id: 'ay', q: 'persona4', x: 130, t: 'BÁSICA' }, { id: 'ent', q: 'mayor', x: 495, t: 'Certificadora' }, { id: 'con', q: 'persona2', x: 705, t: 'MEDIA o ALTA' },
    { id: 'pa', o: 'papel', x: 205, y: 500, sello: true }, { id: 'pa2', o: 'papel', x: 575, y: 500, sello: true }, { id: 'q', b: 'Me declaro conforme', x: 130, y: 345, w: 320 },
  ]),
  reconf: V.teatro('datos', [
    { id: 'ven', r: 'MEDIA: ventanilla única', x: 230, y: 90, w: 430, c: 'verde' }, { id: 'det', r: 'MEDIA: detectar y responder', x: 560, y: 175, w: 460 }, { id: 'r3', r: 'ALTA: reconfigurar', x: 250, y: 260, w: 340, c: 'azul' },
    { id: 'sv', o: 'servidor', x: 90, t: 'Crítico' }, { id: 'mu', o: 'muro', x: 480, t: 'Cortafuegos' },
    { id: 'tec', q: 'informatica', x: 280, t: 'Técnica' }, { id: 'hk', q: 'hacker', x: 700, t: 'Atacante' },
    { id: 'q', b: '¡Aislado!', x: 280, y: 345 },
  ]),
  reconex: V.teatro('oficina', [
    { id: 'inf', r: 'informe de exposición', x: 400, y: 90, w: 390, c: 'verde' }, { id: 'aut', r: 'autoriza reconectar', x: 620, y: 175, w: 340 }, { id: 'ig', r: 'si es de Intervención, participa', x: 400, y: 260, w: 530, c: 'gris' },
    { id: 'min', q: 'funcionario', x: 130, t: 'Ministerio' }, { id: 'cert', q: 'policia', x: 390, t: 'CCN-CERT' }, { id: 'sgad', q: 'diputado', x: 660, t: 'Adm. Digital' },
    { id: 'pa', o: 'papel', x: 460, y: 500 }, { id: 'q', b: '¿Me reconecto?', x: 130, y: 345 }, { id: 'ok', b: 'Autorizado', x: 660, y: 345 },
  ]),
  informe: V.teatro('sala', [
    { id: 'rec', r: 'recoge datos', x: 150, y: 90, w: 260 }, { id: 'art', r: 'procedimientos y método', x: 420, y: 175, w: 430, c: 'verde' }, { id: 'usa', r: 'mejora continua', x: 640, y: 90, w: 300, c: 'azul' },
    { id: 'com', q: 'diputada', x: 130, t: 'Comisión Sectorial' }, { id: 'ccn', q: 'policia', x: 400, t: 'CCN' }, { id: 'aut', q: 'presidente', x: 670, t: 'Autoridades' },
    { id: 'pa', o: 'papel', x: 210, y: 500 },
  ]),
  // --- Esquemas ---
  pasos5: V.pasos([{ id: 'p1', e: '📦', t: 'Activos' }, { id: 'p2', e: '🧭', t: 'Dimensiones' }, { id: 'p3', e: '📶', t: 'Nivel de cada una' }, { id: 'p4', e: '🏷️', t: 'Categoría' }, { id: 'p5', e: '🛡️', t: 'Medidas y refuerzos' }], { titulo: 'Cinco pasos' }),
  familias: V.tarjetas([{ id: 'org', e: '🏛️', g: 'org', t: 'Organizativo', s: '4 medidas' }, { id: 'op', g: 'op', t: 'Operacional', s: '7 bloques', c: 'verde' }, { id: 'mp', g: 'mp', t: 'Protección', s: '8 ámbitos', c: 'amb' }], { cols: 1, titulo: 'Anexo II' }),
  lectura: V.tabla(['Medida', 'Depende de', 'Básica o Bajo', 'Media o Medio', 'Alta o Alto'], [
    { id: 'pl', c: ['op.pl.1', 'categoría', 'aplica', '+ R1', '+ R2'] }, { id: 'acc', c: ['op.acc.3', 'C I T A', 'n.a.', 'aplica', '+ R1'] }, { id: 'web', c: ['mp.s.2', 'categoría', 'R1 o R2', 'R1 o R2', 'R2 + R3'] },
  ], { titulo: 'La ficha' }),
  riesgos: V.escalera([{ id: 'ba', g: 'BÁSICA', t: 'informal' }, { id: 'me', g: 'MEDIA', t: 'semiformal', c: 'amb' }, { id: 'al', g: 'ALTA', t: 'formal', c: 'verde' }], { titulo: 'Análisis de riesgos' }),
  madurez: V.escalera([{ id: 'l2', g: 'L2', t: 'BÁSICA' }, { id: 'l3', g: 'L3', t: 'MEDIA', c: 'amb' }, { id: 'l4', g: 'L4', t: 'ALTA', c: 'verde' }], { titulo: 'Madurez mínima' }),
  bloques: V.tarjetas([
    { id: 'pl', g: 'op.pl', t: 'Planificación' }, { id: 'acc', g: 'op.acc', t: 'Acceso' }, { id: 'exp', g: 'op.exp', t: 'Explotación', c: 'amb' }, { id: 'ext', g: 'op.ext', t: 'Externos' },
    { id: 'nub', g: 'op.nub', t: 'Nube' }, { id: 'cont', g: 'op.cont', t: 'Continuidad' }, { id: 'mon', g: 'op.mon', t: 'Vigilancia' },
  ], { titulo: 'Siete bloques' }),
  ambitos: V.tarjetas([
    { id: 'if', e: '🏢', t: 'Instalaciones' }, { id: 'per', e: '👥', t: 'Personal' }, { id: 'eq', e: '💻', t: 'Equipos' }, { id: 'com', e: '📡', t: 'Comunicaciones' },
    { id: 'si', e: '💾', t: 'Soportes' }, { id: 'sw', e: '🧩', t: 'Aplicaciones' }, { id: 'info', e: '📄', t: 'Información' }, { id: 's', e: '🌐', t: 'Servicios' },
  ], { cols: 2, titulo: 'Ocho ámbitos mp' }),
  cont: V.tabla(['Disponibilidad', 'Bajo', 'Medio', 'Alto'], [
    { id: 'c1', c: ['Análisis de impacto', 'n.a.', 'sí', 'sí'] }, { id: 'c2', c: ['Plan de continuidad', 'n.a.', 'n.a.', 'sí'] }, { id: 'c3', c: ['Pruebas', 'n.a.', 'n.a.', 'sí'] }, { id: 'c4', c: ['Medios alternativos', 'n.a.', 'n.a.', 'sí'] },
  ], { titulo: 'Continuidad' }),
  dims: V.tarjetas([
    { id: 'c', g: 'C', t: 'Criptografía' }, { id: 'i', g: 'I', t: 'Firma electrónica' }, { id: 't', g: 'T', t: 'Sellos de tiempo', c: 'amb' },
    { id: 'a', g: 'A', t: 'Bloqueo de puesto' }, { id: 'd', g: 'D', t: 'Copias de seguridad', c: 'verde' },
  ], { cols: 2, titulo: 'Cada dimensión' }),
  calendario: V.linea([
    { id: 'f1', f: 'mar 2024', t: 'ordinaria' }, { id: 'f2', f: 'oct 2025', t: 'cambio: extraordinaria', c: 'amb' }, { id: 'f3', f: 'oct 2027', t: 'siguiente ordinaria', c: 'verde' }, { id: 'f4', f: 'ene 2028', t: 'tope con fuerza mayor', c: 'gris' },
  ], { titulo: 'Un ejemplo' }),
  caminos: V.columnas([
    { id: 'b', t: 'BÁSICA', c: 'verde', l: [{ id: 'b1', t: 'Autoevaluación' }, { id: 'b2', t: 'Declaración' }, { id: 'b3', t: 'Firma la entidad' }] },
    { id: 'm', t: 'MEDIA y ALTA', l: [{ id: 'm1', t: 'Auditoría' }, { id: 'm2', t: 'Certificación' }, { id: 'm3', t: 'Firma la certificadora' }] },
  ], { titulo: 'Conformidad' }),
  palabras: V.tarjetas([
    { id: 'ev', e: '👀', t: 'Evento', s: 'un indicio' }, { id: 'in', e: '💥', t: 'Incidente', s: 'hace daño' }, { id: 'ci', e: '🌐', t: 'Ciberincidente', s: 'en el ciberespacio' }, { id: 'co', e: '🔓', t: 'Compromiso', s: 'queda expuesto', c: 'amb' },
  ], { titulo: 'Cuatro palabras' }),
  ciclo: V.pasos([{ id: 'f1', t: 'Preparación' }, { id: 'f2', t: 'Identificación' }, { id: 'f3', t: 'Contención' }, { id: 'f4', t: 'Erradicación' }, { id: 'f5', t: 'Recuperación' }, { id: 'f6', t: 'Lecciones aprendidas' }], { titulo: 'Según el temario' }),
  servicios: V.tarjetas([
    { id: 'sop', e: '🛠️', t: 'Soporte y coordinación' }, { id: 'div', e: '📚', t: 'Buenas prácticas CCN-STIC' }, { id: 'for', e: '🎓', t: 'Formación' }, { id: 'avi', e: '🚨', t: 'Avisos y alertas', c: 'amb' },
  ], { titulo: 'Cuatro servicios' }),
}));
