// Dibujos del tema 47.
DIBUJOS(V => ({
  // --- Teatro ---
  borrado: V.teatro('oficina', [
    { id: 'causa', r: 'todo en una tabla', x: 400, y: 160, w: 390, c: 'ko' }, { id: 'fin', r: 'cada cosa, su tabla', x: 400, y: 160, w: 420, c: 'verde' },
    { id: 'borra', r: 'borrar fila', x: 230, y: 270, c: 'ko' }, { id: 'arch', r: 'Archivo', x: 450, y: 270, c: 'gris' },
    { id: 'ana', q: 'persona2', x: 80, t: 'Ana' }, { id: 'mat', o: 'papel', x: 250, t: 'matrícula' }, { id: 'mario', q: 'persona', x: 450, t: 'Mario Soto' }, { id: 'dep', o: 'edificio', x: 680, t: 'Documentación' },
    { id: 'eh', b: '¿Y yo qué?', x: 450, y: 350 }, { id: 'duda', e: '❓', x: 620, y: 360, s: 90 },
  ]),
  plano: V.teatro('oficina', [
    { id: 'con', r: 'conceptual', x: 145, y: 170, w: 250 }, { id: 'log', r: 'lógico', x: 405, y: 170, w: 220, c: 'verde' }, { id: 'fis', r: 'físico', x: 660, y: 170, w: 220, c: 'amb' },
    { id: 'cs', r: 'entidades', x: 145, y: 260, w: 230, c: 'claro' }, { id: 'ls', r: 'tablas', x: 405, y: 260, w: 200, c: 'claro' }, { id: 'fs', r: 'tipos', x: 660, y: 260, w: 200, c: 'claro' },
    { id: 'fa', r: 'Fecha_Alta', x: 400, y: 260, w: 280, c: 'gris' }, { id: 'ft', r: 'Fecha/Hora + índice', x: 400, y: 345, w: 420, c: 'gris' },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'obra', q: 'obrera', x: 640, t: 'Diseño' }, { id: 'casa', o: 'casa', x: 390, z: 1.2 }, { id: 'pl', o: 'papel', x: 200 },
  ]),
  aulas: V.teatro('calle', [
    { id: 'deb', r: 'entidad débil', x: 220, y: 160, w: 310, c: 'amb' }, { id: 'clave', r: 'B + 2', x: 590, y: 170, w: 180, c: 'verde' },
    { id: 'au', r: 'Aula 2', x: 590, y: 260, w: 190 }, { id: 'ed', o: 'edificio', x: 220, z: 1.35, t: 'Edificio B' },
    { id: 'vi', q: 'persona3', x: 590, t: 'Visita' }, { id: 'q', b: '¿De qué edificio?', x: 590, y: 350, w: 320 },
  ]),
  coches: V.teatro('calle', [
    { id: 'tipo', r: '1 : N', x: 250, y: 160, w: 180 }, { id: 'gr', r: 'grado 2', x: 560, y: 160, w: 220, c: 'gris' },
    { id: 'col', r: 'tabla: grado = columnas', x: 400, y: 260, w: 420, c: 'claro' }, { id: 'fil', r: 'cardinalidad = filas', x: 400, y: 345, w: 420, c: 'claro' },
    { id: 'par', r: '(0,N)', x: 110, y: 350, w: 170, c: 'verde' }, { id: 'uno', r: 'un titular', x: 570, y: 440, w: 220, c: 'gris' }, { id: 'verbo', r: 'tiene', x: 280, y: 500, w: 150 },
    { id: 'vec', q: 'persona4', x: 110, t: 'Vecino' }, { id: 'c1', e: '🚗', x: 460, s: 130 }, { id: 'c2', e: '🚙', x: 660, s: 130 },
  ]),
  libros: V.teatro('sala', [
    { id: 'nm', r: 'N : M', x: 400, y: 155, w: 180 }, { id: 'k1', r: 'ID_Socio', x: 150, y: 215, w: 240, c: 'claro' }, { id: 'k2', r: 'ID_Libro', x: 650, y: 215, w: 240, c: 'claro' },
    { id: 'pre', r: 'Préstamos', x: 400, y: 295, w: 260, c: 'verde' }, { id: 'fe', r: 'fecha', x: 400, y: 385, w: 160, c: 'gris' },
    { id: 'soc', q: 'mayor', x: 100, t: 'Socio' }, { id: 'mesa', o: 'mesa', x: 400, w: 190 }, { id: 'hoja', o: 'papel', x: 400, y: 510 }, { id: 'lib', e: '📕', x: 690, s: 120, t: 'Libro' },
  ]),
  lucia: V.teatro('oficina', [
    { id: 'act', r: 'actualización', x: 210, y: 170, w: 320 }, { id: 'ins', r: 'inserción', x: 620, y: 170, w: 250, c: 'amb' }, { id: 'bor', r: 'borrado', x: 400, y: 260, w: 220, c: 'ko' },
    { id: 'tres', r: '3 filas', x: 330, y: 350, w: 180, c: 'gris' },
    { id: 'luc', q: 'funcionaria', x: 90, t: 'Lucía Gil' }, { id: 'f1', o: 'papel', x: 240, t: 'fila' }, { id: 'f2', o: 'papel', x: 330, t: 'fila' }, { id: 'f3', o: 'papel', x: 420, t: 'fila' },
    { id: 'muro', o: 'muro', x: 565, z: .75 }, { id: 'redes', e: '📘', x: 715, s: 110, t: 'Redes' }, { id: 'sin', b: '¿Y mis alumnos?', x: 660, y: 420, w: 260, de: 'redes' },
  ]),
  integridad: V.teatro('sala', [
    { id: 'huer', r: 'huérfano: no', x: 240, y: 160, w: 300, c: 'ko' }, { id: 'casc', r: 'en cascada', x: 580, y: 160, w: 270, c: 'amb' },
    { id: 'm99', r: 'alumno 99', x: 290, y: 260, w: 250, c: 'gris' }, { id: 'blo', r: 'bloqueado', x: 560, y: 260, w: 250, c: 'verde' },
    { id: 'pol', q: 'policia', x: 90, t: 'Access' }, { id: 'so', o: 'sobre', x: 210, y: 500, z: 1.2 }, { id: 'e1', q: 'persona3', x: 340 }, { id: 'e2', q: 'funcionario', x: 460 }, { id: 'dep', o: 'edificio', x: 660, t: 'Departamento' },
    { id: 'alto', b: '¡No existe!', x: 90, y: 350 },
  ]),
  tipos: V.teatro('oficina', [
    { id: 'flo', r: '0.30000000000000004', x: 400, y: 160, w: 460, c: 'ko' },
    { id: 'mal', r: 'Número: 1001', x: 250, y: 250, w: 320, c: 'ko' }, { id: 'imp', r: '19,99 €', x: 630, y: 250, w: 220, c: 'gris' },
    { id: 'cp', r: '01001', x: 250, y: 340, w: 200, c: 'gris' }, { id: 'mon', r: 'Moneda', x: 630, y: 340, w: 220, c: 'verde' },
    { id: 'txt', r: 'Texto corto', x: 330, y: 440, w: 270, c: 'verde' },
    { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'so', o: 'sobre', x: 320, y: 560, z: 1.3 }, { id: 'eur', e: '💶', x: 630, s: 120 },
    { id: 'fh', r: 'Fecha/Hora: 8 bytes', x: 400, y: 160, w: 410 },
  ]),
  // --- Esquemas ---
  atributos: V.tarjetas([
    { id: 'sim', e: '📅', t: 'Simple', s: 'elipse' }, { id: 'com', e: '🧩', t: 'Compuesto', s: 'elipses colgando' }, { id: 'mul', e: '📞', t: 'Multivaluado', s: 'doble elipse', c: 'verde' },
    { id: 'der', e: '🧮', t: 'Derivado', s: 'discontinua', c: 'amb' }, { id: 'ide', e: '🪪', t: 'Identificador', s: 'subrayado' }, { id: 'dom', e: '🎨', t: 'Dominio', s: 'valores posibles', c: 'gris' },
  ], { titulo: 'Atributos', cols: 2 }),
  extendido: V.red([
    { id: 'per', x: 400, y: 140, t: 'PERSONAL', w: 250 }, { id: 'tri', x: 400, y: 255, t: '▽', w: 90, h: 70, c: 'amb' },
    { id: 'doc', x: 200, y: 370, t: 'DOCENTE', w: 240 }, { id: 'adm', x: 600, y: 370, t: 'ADMINISTR.', w: 240 },
    { id: 'sol', x: 670, y: 255, t: 'O: solapa', w: 210, h: 70, c: 'verde' },
    { id: 'mat', x: 260, y: 540, t: 'alumno + asignatura', w: 400, h: 110, c: 'claro' }, { id: 'tut', x: 670, y: 540, t: 'TUTOR', w: 180 },
  ], [
    { id: 'a1', a: 'per', b: 'tri' }, { id: 'a2', a: 'tri', b: 'doc' }, { id: 'a3', a: 'tri', b: 'adm' }, { id: 'ag', a: 'mat', b: 'tut' },
  ], { titulo: 'E/R extendido' }),
  traduce: V.tabla(['En el E/R', 'En tablas'], [
    { id: 'comp', c: ['Compuesto', 'varios campos'] }, { id: 'mult', c: ['Multivaluado', 'otra tabla'] }, { id: 'deriv', c: ['Derivado', 'no se guarda'] },
    { id: 'unon', c: ['1:N', 'ajena en el lado N'] }, { id: 'nm', c: ['N:M', 'tabla intermedia'] }, { id: 'unou', c: ['1:1', 'ajena sin repetir'] }, { id: 'debil', c: ['Débil', 'con clave fuerte'] },
  ], { titulo: 'La traducción' }),
  plana: V.tabla(['Alumno', 'Asignatura', 'Profesor', 'Dpto.'], [
    { id: 'r1', c: ['Ana', 'Ofimática', 'Lucía Gil', 'Informática'] }, { id: 'r2', c: ['Ana', 'Archivo', 'Mario Soto', 'Documentación'] },
    { id: 'r3', c: ['Bruno', 'Ofimática', 'Lucía Gil', 'Informática'] }, { id: 'r4', c: ['Carmen', 'Ofimática', 'Lucía Gil', 'Informática'] },
  ], { titulo: 'Matrículas' }),
  asignaturas: V.tabla(['ID_Asignatura', 'Asignatura', 'ID_Profesor', 'Profesor'], [
    { id: 's1', c: ['10', 'Ofimática', 'P1', 'Lucía Gil'] }, { id: 's2', c: ['20', 'Archivo', 'P2', 'Mario Soto'] },
  ], { titulo: 'Asignaturas' }),
  archivos: V.tarjetas([
    { id: 'ac', g: '.accdb', t: 'la base, formato actual', c: 'verde' }, { id: 'md', g: '.mdb', t: 'la base, formato antiguo' }, { id: 'la', g: '.laccdb', t: 'bloqueo mientras está abierta', c: 'amb' },
  ], { titulo: 'Archivos de Access', cols: 1 }),
  formas: V.escalera([
    { id: 'n1', g: '1FN', t: 'un valor' }, { id: 'n2', g: '2FN', t: 'toda la clave', c: 'verde' }, { id: 'n3', g: '3FN', t: 'solo la clave', c: 'amb' }, { id: 'n4', g: 'FNBC', t: 'la más dura', c: 'gris' },
  ], { titulo: 'Formas normales' }),
  tutorias: V.tabla(['Alumno', 'Asignatura', 'Profesor'], [
    { id: 't1', c: ['A1', 'M1', 'T1'] }, { id: 't2', c: ['A2', 'M1', 'T1'] }, { id: 't3', c: ['A1', 'M2', 'T2'] }, { id: 't4', c: ['A3', 'M2', 'T3'] }, { id: 't5', c: ['A2', 'M2', 'T2'] },
  ], { titulo: 'Tutorías' }),
  objetos: V.tarjetas([
    { id: 'tab', e: '🗄️', t: 'Tabla', s: 'guarda' }, { id: 'con', e: '🔎', t: 'Consulta', s: 'pregunta' }, { id: 'for', e: '📝', t: 'Formulario', s: 'captura' },
    { id: 'inf', e: '🖨️', t: 'Informe', s: 'imprime' }, { id: 'mac', e: '🔁', t: 'Macro', s: 'automatiza' }, { id: 'mod', e: '💻', t: 'Módulo', s: 'VBA' },
  ], { titulo: 'Seis objetos', cols: 3 }),
  subtipos: V.tabla(['Número', 'Bytes', 'Alcance'], [
    { id: 'byt', c: ['Byte', '1', '0 a 255'] }, { id: 'ent', c: ['Entero', '2', '±32 mil'] }, { id: 'lar', c: ['Entero largo', '4', '±2.147 mill.'] },
    { id: 'sim', c: ['Simple', '4', '7 dígitos'] }, { id: 'dob', c: ['Doble', '8', '15 dígitos'] }, { id: 'dec', c: ['Decimal', '12', 'escala 28'] },
  ], { titulo: 'Subtipos' }),
  otros: V.tarjetas([
    { id: 'tc', g: '255', t: 'Texto corto' }, { id: 'tl', g: '1 GB', t: 'Texto largo' }, { id: 'aut', g: '4 bytes', t: 'Autonumérico', c: 'amb' },
    { id: 'adj', g: '256 MB', t: 'Adjuntos', c: 'verde' }, { id: 'ole', g: '1 GB', t: 'Objeto OLE', c: 'verde' }, { id: 'hip', g: '8.192', t: 'Hipervínculo', c: 'verde' },
    { id: 'sn', e: '✅', t: 'Sí/No' }, { id: 'bus', e: '📋', t: 'Búsquedas' }, { id: 'big', g: '8 bytes', t: 'Número grande' },
  ], { titulo: 'Más tipos', cols: 3 }),
  props: V.tarjetas([
    { id: 'for', e: '👀', t: 'Formato' }, { id: 'mas', e: '⌨️', t: 'Máscara' }, { id: 'tit', e: '🏷️', t: 'Título' },
    { id: 'pre', e: '🎁', t: 'Valor inicial' }, { id: 'reg', e: '⚖️', t: 'Regla', c: 'amb' }, { id: 'men', e: '💬', t: 'Texto de validación', c: 'amb' },
    { id: 'req', e: '🚫', t: 'Requerido', c: 'verde' }, { id: 'idx', e: '📇', t: 'Indexado', c: 'verde' }, { id: 'tam', e: '📏', t: 'Tamaño' },
  ], { titulo: 'Propiedades', cols: 3 }),
}));
