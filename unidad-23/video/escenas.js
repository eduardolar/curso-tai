DIBUJOS(V => ({
  sofa: V.teatro('sala', [
    { id: 'papel', o: 'papel', x: 400, y: 560 }, { id: 'nico', q: 'alumno', x: 150, t: 'Nico' }, { id: 'casero', q: 'persona4', x: 660, t: 'Casero' },
    { id: 'sms', r: '📩 Código SMS', x: 200, y: 100, c: 'azul' }, { id: 'duda', r: '¿Como a boli?', x: 600, y: 100 },
    { id: 'simple', r: 'Firma simple', x: 210, y: 210, c: 'verde' }, { id: 'noboli', r: '❌ Como a boli', x: 590, y: 210, c: 'ko' },
    { id: 'b1', b: '¡Firmado!', x: 150, y: 345 }, { id: 'b2', b: '¿Y eso vale?', x: 660, y: 345 },
  ]),
  normas: V.teatro('campo', [
    { id: 'eu', q: 'diputada', x: 120, t: 'Europa' }, { id: 'es', q: 'funcionario', x: 390, t: 'España' }, { id: 'fr', q: 'persona', x: 670, t: 'Prestador francés' },
    { id: 'eidas', r: 'eIDAS', x: 120, y: 210, c: 'azul' }, { id: 'ley', r: 'Ley 6/2020', x: 390, y: 210, c: 'verde' },
    { id: 'comp', r: 'Complementa', x: 190, y: 100 }, { id: 'ofi', r: '🏢 Oficina aquí', x: 610, y: 100 },
    { id: 'vig', r: 'Vigilado', x: 680, y: 210, c: 'gris' }, { id: 'b1', b: '¿Y a mí?', x: 670, y: 345 },
  ]),
  juicio: V.teatro('sala', [
    { id: 'doc', o: 'papel', x: 380, y: 540 }, { id: 'vera', q: 'persona2', x: 120, t: 'Vera' }, { id: 'juez', q: 'juez', x: 660, t: 'Juez' },
    { id: 'a25', r: 'art. 25 eIDAS', x: 210, y: 100, c: 'azul' }, { id: 'vale', r: 'No se rechaza', x: 210, y: 210, c: 'verde' },
    { id: 'peso', r: 'Se valora', x: 600, y: 210 }, { id: 'lec', r: 'LEC: 326.3 / 326.4', x: 580, y: 100, c: 'gris' },
    { id: 'b1', b: 'Mi prueba', x: 120, y: 345 }, { id: 'b2', b: '¿Electrónica?', x: 660, y: 345 },
  ]),
  escalera: V.escalera([
    { id: 's1', g: '1', t: 'Simple', c: 'gris' }, { id: 's2', g: '2', t: 'Avanzada', c: 'azul' }, { id: 's3', g: '3', t: 'Cualificada', c: 'verde' },
  ], { titulo: 'Tres niveles' }),
  ventanilla: V.teatro('oficina', [
    { id: 'karin', q: 'persona3', x: 130, t: 'Karin' }, { id: 'func', q: 'funcionaria', x: 650, t: 'Ventanilla' },
    { id: 'trae', r: 'Trae: cualificada', x: 220, y: 100, c: 'verde' }, { id: 'pide', r: 'Pide: avanzada', x: 610, y: 100, c: 'azul' },
    { id: 'tope', r: 'Tope: cualificada', x: 610, y: 210 }, { id: 'ue', r: 'Vale en toda la UE', x: 220, y: 210 },
    { id: 'b1', b: 'Firmo', x: 130, y: 345 }, { id: 'b2', b: '¡Adelante!', x: 650, y: 345 },
  ]),
  caresu: V.letras([
    { id: 'ca', g: 'CA', t: 'Caducidad' }, { id: 're', g: 'RE', t: 'Revocación' }, { id: 'su', g: 'SU', t: 'Suspensión' },
  ], { titulo: 'Deja de valer' }),
  causas: V.tarjetas([
    { id: 'ka', e: '🙋', t: 'a Lo piden' }, { id: 'kb', e: '🔓', t: 'b Clave en peligro' }, { id: 'kc', e: '⚖️', t: 'c Lo ordenan' },
    { id: 'kd', e: '🕯️', t: 'd Fallece' }, { id: 'ke', e: '🤝', t: 'e Fin de representar' }, { id: 'kf', e: '🚪', t: 'f Cierra el prestador' },
    { id: 'kg', e: '🤥', t: 'g Datos falsos' }, { id: 'kh', e: '🧮', t: 'h Cifrado débil' }, { id: 'ki', e: '📘', t: 'i Sus prácticas' },
  ], { titulo: 'Revocación: art. 5.1', cols: 3 }),
  baja: V.teatro('datos', [
    { id: 'cert', o: 'papel', x: 390, y: 540 }, { id: 'pres', q: 'informatica', x: 130, t: 'Prestadora' }, { id: 'bruno', q: 'persona', x: 660, t: 'Bruno' },
    { id: 'h24', r: '24 horas', x: 170, y: 100 }, { id: 'cinco', r: 'Máx. 5 años', x: 620, y: 100, c: 'azul' },
    { id: 'pausa', r: '⏸️ En pausa', x: 220, y: 210 }, { id: 'rev', r: '❌ Revocado', x: 580, y: 210, c: 'ko' },
    { id: 'b1', b: 'Te aviso', x: 130, y: 345 }, { id: 'b2', b: '¿Mi clave?', x: 660, y: 345 },
  ]),
  identidad: V.teatro('oficina', [
    { id: 'rosa', q: 'medica', x: 130, t: 'Rosa' }, { id: 'nota', q: 'mayor', x: 410, t: 'Notario' }, { id: 'veri', q: 'funcionario', x: 670, t: 'Verificador' },
    { id: 'dni', r: '🪪 DNI o pasaporte', x: 220, y: 100, c: 'azul' }, { id: 'rel', r: 'Menos de 5 años', x: 610, y: 305, c: 'verde' },
    { id: 'firm', r: 'Ante notario', x: 390, y: 210 }, { id: 'video', r: '📹 Vídeo', x: 670, y: 210 },
    { id: 'b1', b: 'Soy yo', x: 130, y: 345 },
  ]),
  tipos: V.columnas([
    { id: 'cu', t: 'Cualificado', c: 'verde', l: [{ id: 'c1', t: 'Verificación previa' }, { id: 'c2', t: 'Lista de confianza' }, { id: 'c3', t: 'Culpa presunta' }] },
    { id: 'nc', t: 'No cualificado', c: 'gris', l: [{ id: 'n1', t: 'Sin permiso previo' }, { id: 'n2', t: 'Comunica en 3 meses' }, { id: 'n3', t: 'Culpa: la prueba el dañado' }] },
  ], { titulo: 'Dos clases' }),
  danos: V.teatro('calle', [
    { id: 'pre', q: 'persona4', x: 130, t: 'Prestador' }, { id: 'ges', q: 'funcionaria', x: 400, t: 'Gestoría' }, { id: 'perj', q: 'persona', x: 670, t: 'Perjudicado' },
    { id: 'delega', r: 'Delega', x: 170, y: 100, c: 'azul' }, { id: 'resp', r: 'Responde él', x: 170, y: 210, c: 'ko' },
    { id: 'seg', r: 'Seguro: 1.500.000 €', x: 580, y: 100 }, { id: 'arch', r: '15 años archivo', x: 590, y: 210, c: 'verde' }, { id: 'mas', r: '+500.000 € por servicio', x: 400, y: 305 },
    { id: 'b1', b: '¡No fui yo!', x: 130, y: 345 }, { id: 'b2', b: '¿Quién paga?', x: 670, y: 345 },
  ]),
  alta: V.pasos([
    { id: 'q1', e: '📨', t: 'Avisa y aporta informe' }, { id: 'q2', e: '🔍', t: 'Verificación previa', s: 'Ley: 6 meses' },
    { id: 'q3', e: '📋', t: 'Lista de confianza' }, { id: 'q4', e: '✅', t: 'Presta como cualificado', c: 'verde' },
  ], { titulo: 'Para cualificarse' }),
  inspeccion: V.teatro('oficina', [
    { id: 'pst', q: 'persona4', x: 150, t: 'Prestador' }, { id: 'insp', q: 'funcionaria', x: 650, t: 'Inspectora' },
    { id: 'feb', r: '1 de febrero', x: 150, y: 100, c: 'azul' }, { id: 'aut', r: 'Autoridad', x: 650, y: 100, c: 'verde' },
    { id: 'inc', r: '🚨 Incidente', x: 150, y: 210, c: 'ko' }, { id: 'diez', r: '10 días', x: 420, y: 210 },
    { id: 'mes', r: 'En 1 mes', x: 660, y: 210 }, { id: 'aper', r: '⚠️ Aviso', x: 400, y: 305 },
    { id: 'b1', b: '¡Inspección!', x: 650, y: 345 }, { id: 'b2', b: '¿Hoy?', x: 150, y: 345 },
  ]),
  multas: V.barras([
    { id: 'm1', v: .167, g: '50.000 €', t: 'Leves: hasta', c: 'gris' }, { id: 'm2', v: .5, g: '150.000 €', t: 'Graves: hasta', c: 'amb' }, { id: 'm3', v: 1, g: '300.000 €', t: 'Muy graves', c: 'ko' },
  ], { titulo: 'Tres multas' }),
  plazos: V.tarjetas([
    { id: 'p5', g: '5', t: 'años de vigencia' }, { id: 'p15', g: '15', t: 'años de archivo' }, { id: 'p3', g: '3', t: 'meses para comunicar' },
    { id: 'p6', g: '6', t: 'meses: verificación', c: 'verde' }, { id: 'p9', g: '9', t: 'meses: sancionar', c: 'verde' }, { id: 'p2', g: '2', t: 'años: certificados DNI', c: 'amb' },
  ], { titulo: 'Cifras', cols: 3 }),
  edades: V.teatro('calle', [
    { id: 'peque', q: 'alumno', x: 100, z: .6, t: 'Menos de 5' }, { id: 'joven', q: 'persona2', x: 290, t: '5 a 29' }, { id: 'adulto', q: 'persona', x: 500, t: '30 a 69' }, { id: 'abu', q: 'mayor', x: 690, t: '70 o más' },
    { id: 'v2', r: '2 años', x: 100, y: 210 }, { id: 'v5', r: '5 años', x: 290, y: 210 }, { id: 'v10', r: '10 años', x: 495, y: 210 }, { id: 'vmas', r: 'Más de 10', x: 690, y: 305 },
    { id: 'ren', r: 'Renueva: 180 días', x: 400, y: 100, c: 'azul' },
  ]),
  chip: V.teatro('sala', [
    { id: 'puerta', o: 'puerta', x: 420 }, { id: 'pc', o: 'portatil', x: 660, y: 560 }, { id: 'sara', q: 'persona2', x: 130, t: 'Sara' },
    { id: 'dnie', e: '🪪', x: 255, y: 570, s: 90 }, { id: 'aut', r: '🔑 Autenticación', x: 210, y: 100, c: 'azul' }, { id: 'fir', r: '✍️ Firma', x: 620, y: 100, c: 'verde' },
    { id: 'dos', r: 'Duran 2 años', x: 210, y: 210 }, { id: 'pad', r: 'PIN: en persona', x: 590, y: 210, c: 'gris' },
    { id: 'b1', b: 'Soy yo', x: 130, y: 345 },
  ]),
}));
