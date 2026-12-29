// Dibujos del tema 28.
DIBUJOS(V => ({
  // --- Teatro ---
  ventanilla: V.teatro('oficina', [
    { id: 'ay', r: 'ayuda al alquiler', x: 400, y: 80, w: 340, c: 'gris' }, { id: 'con', r: 'consentimiento', x: 200, y: 190, w: 300, c: 'ko' }, { id: 'ley', r: 'ley o competencia', x: 590, y: 190, w: 330, c: 'verde' },
    { id: 'lu', q: 'persona2', x: 130, t: 'Lucía' }, { id: 'fu', q: 'funcionario', x: 650, t: 'Funcionario' },
    { id: 'so', o: 'sobre', x: 250, y: 500 },
    { id: 'bq', b: '¿Marco la casilla?', x: 170, y: 345, w: 290 }, { id: 'br', b: 'No hace falta', x: 610, y: 345, w: 250 },
  ]),
  contrata: V.teatro('oficina', [
    { id: 'med', r: 'ENS: las de origen', x: 400, y: 130, w: 370, c: 'verde' },
    { id: 'srv', o: 'servidor', x: 720, t: 'Sede' }, { id: 'al', q: 'presidente', x: 130, t: 'Ayuntamiento' }, { id: 'em', q: 'persona4', x: 550, t: 'Empresa' },
    { id: 'do', o: 'papel', x: 230, y: 470, t: 'Contrato' },
    { id: 'bu', b: 'Pongo las mías', x: 540, y: 345, w: 280 }, { id: 'no', b: 'Las nuestras', x: 160, y: 345, w: 250 },
  ]),
  campana: V.teatro('calle', [
    { id: 'rl', r: 'letra f', x: 180, y: 130, w: 180, c: 'ko' }, { id: 'ce', r: 'letras c y e', x: 600, y: 130, w: 260, c: 'verde' },
    { id: 'al', q: 'presidente', x: 110, t: 'Alcalde' }, { id: 've', q: 'persona3', x: 470, t: 'Vecina' }, { id: 'jz', q: 'jueza', x: 690, t: 'RGPD' },
    { id: 'pad', o: 'papel', x: 240, y: 470, t: 'Padrón' },
    { id: 'b1', b: '¡Me interesa!', x: 150, y: 345, w: 260 }, { id: 'no', b: 'Eso no vale', x: 660, y: 345, w: 230 },
  ]),
  viaje: V.teatro('campo', [
    { id: 'art', r: 'art. 28 LPAC', x: 400, y: 70, w: 280 }, { id: 'd10', r: '10 días', x: 400, y: 155, w: 200, c: 'amb' }, { id: 'san', r: 'sancionar o inspeccionar', x: 400, y: 240, w: 450, c: 'ko' },
    { id: 'f1', q: 'funcionaria', x: 100, t: 'Tiene el dato' }, { id: 'lu', q: 'persona2', x: 400, t: 'Lucía' }, { id: 'f2', q: 'funcionario', x: 700, t: 'Tramita' },
    { id: 'so', o: 'sobre', x: 170, y: 500 },
    { id: 'pet', b: '¿Me lo pasas?', x: 660, y: 345, w: 250 }, { id: 'lub', b: 'Me opongo', x: 400, y: 345, w: 220 }, { id: 'opo', b: '¡Yo me opongo!', x: 150, y: 345, w: 270 },
  ]),
  camaras: V.teatro('calle', [
    { id: 'eip', r: 'EIPD: antes', x: 270, y: 90, w: 270, c: 'verde' }, { id: 'ar', r: 'alto riesgo', x: 640, y: 90, w: 250, c: 'ko' },
    { id: 'cam', e: '📹', x: 450, y: 220, s: 120 },
    { id: 'al', q: 'presidente', x: 100, t: 'Ayuntamiento' }, { id: 'v1', q: 'persona', x: 380 }, { id: 'v2', q: 'mayor', x: 520 }, { id: 'v3', q: 'persona3', x: 670 },
    { id: 'pap', o: 'papel', x: 230, y: 470, t: 'Riesgos' },
    { id: 'bq', b: '¿Me graban?', x: 560, y: 345, w: 250 }, { id: 'bal', b: '¡A grabar!', x: 140, y: 345, w: 220 },
  ]),
  chat: V.teatro('oficina', [
    { id: 'da', r: 'datos · claves · internos', x: 400, y: 80, w: 470, c: 'gris' }, { id: 'nun', r: 'aquí no entran', x: 610, y: 190, w: 300, c: 'ko' },
    { id: 'ia', o: 'servidor', x: 700, t: 'IA sin permiso' }, { id: 'tec', q: 'persona', x: 110, t: 'Técnico' }, { id: 'com', q: 'funcionaria', x: 420, t: 'Compañera' },
    { id: 'ex', o: 'papel', x: 220, y: 480, t: 'Expediente' },
    { id: 'bq', b: 'Resúmeme esto', x: 150, y: 345, w: 270 }, { id: 'ok', b: '¡Ahí no!', x: 420, y: 345, w: 200 },
  ]),
  nube: V.teatro('datos', [
    { id: 'enc', r: 'encargada', x: 640, y: 80, w: 250, c: 'verde' }, { id: 'res', r: 'responsable', x: 640, y: 175, w: 260, c: 'ko' }, 
    { id: 'nu', e: '☁️', x: 400, y: 230, s: 150 },
    { id: 'fu', q: 'funcionaria', x: 100, t: 'Funcionaria' }, { id: 'emp', q: 'persona4', x: 690, t: 'Empresa' },
    { id: 'pa', e: '🗑️', x: 420, y: 530, s: 100, t: 'Papelera' },
    { id: 'ar', o: 'papel', x: 230, y: 470, t: 'Informe' },
    { id: 'bq', b: '¡Lo borré!', x: 140, y: 345, w: 220 }, { id: 'be', b: 'Lo uso para mí', x: 640, y: 345, w: 270 },
  ]),
  cartera: V.teatro('calle', [
    { id: 'vol', r: 'voluntaria', x: 400, y: 70, w: 250 }, { id: 'gr', r: 'gratis', x: 160, y: 160, w: 180, c: 'verde' }, { id: 'uno', r: 'al menos una', x: 600, y: 160, w: 270 }, { id: 'm24', r: '24 meses', x: 390, y: 230, w: 210, c: 'amb' },
    { id: 'pue', o: 'puerta', x: 720, t: 'Servicios' },
    { id: 'es', q: 'diputada', x: 90, t: 'Estado' }, { id: 'ci', q: 'persona', x: 330, t: 'Ciudadano' }, { id: 'fu', q: 'funcionaria', x: 560, t: 'Ventanilla' },
    { id: 'mv', o: 'movil', x: 190, y: 480, t: 'Cartera' },
    { id: 'bq', b: 'No la quiero', x: 330, y: 345, w: 240 }, { id: 'ok', b: 'Pasa igual', x: 560, y: 345, w: 210 },
  ]),
  canal: V.teatro('oficina', [
    { id: 'dig', r: 'digital por defecto', x: 560, y: 80, w: 380 }, { id: 'r1', r: 'art. 14.1: elige', x: 190, y: 180, w: 320, c: 'verde' }, { id: 'r2', r: 'art. 14.2: obligados', x: 580, y: 180, w: 390, c: 'amb' },
    { id: 'may', q: 'mayor', x: 110, t: 'Jubilado' }, { id: 'aso', q: 'persona3', x: 420, t: 'Asociación' }, { id: 'fu', q: 'funcionario', x: 690, t: 'Sede' },
    { id: 'pap', o: 'papel', x: 230, y: 480, t: 'Papel' }, { id: 'so', o: 'sobre', x: 320, y: 480 },
    { id: 'bq', b: 'Ahora en papel', x: 160, y: 345, w: 280 }, { id: 'ba', b: '¿Y nosotros?', x: 440, y: 345, w: 250 },
  ]),
  // --- Esquemas ---
  tres: V.tarjetas([
    { id: 'rgpd', e: '🧍', t: 'RGPD y LOPDGDD', s: '¿lícito?' }, { id: 'ens', e: '🛡️', t: 'ENS', s: '¿protegido?', c: 'verde' },
    { id: 'eni', e: '🔗', t: 'ENI', s: '¿se entienden?', c: 'amb' }, { id: 'da', e: '🪢', t: 'LOPDGDD, DA 1.ª', s: 'datos + seguridad', c: 'gris' },
  ], { titulo: 'Tres normas' }),
  bases: V.columnas([
    { id: 'si', t: 'Sirven', c: 'verde', l: [{ id: 'c', t: 'c: obligación legal' }, { id: 'e', t: 'e: interés público' }, { id: 'ran', t: 'rango de ley' }] },
    { id: 'nob', t: 'No son la base', c: 'ko', l: [{ id: 'cons', t: 'consentimiento' }, { id: 'il', t: 'interés legítimo' }] },
  ], { titulo: 'Art. 6.1 RGPD' }),
  formulario: V.tabla(['Campo', '¿Se pide?'], [
    { id: 'nif', c: ['Nombre y NIF', 'sí'] }, { id: 'ing', c: ['Ingresos', 'sí'] }, { id: 'cta', c: ['Cuenta', 'sí'] },
    { id: 'pro', c: ['Profesión', 'no'] }, { id: 'emp', c: ['Padrón', 'lo consultan'] },
  ], { titulo: 'Ayuda al alquiler' }),
  docs: V.tarjetas([
    { id: 'reg', e: '📒', t: 'Registro', s: 'art. 30' }, { id: 'inv', e: '🌐', t: 'Inventario público', s: 'art. 31.2', c: 'verde' },
    { id: 'eipd', e: '🔍', t: 'EIPD', s: 'art. 35', c: 'amb' }, { id: 'med', e: '🔒', t: 'Medidas', s: 'art. 32', c: 'gris' },
  ], { titulo: 'Demostrarlo' }),
  riesgo: V.tarjetas([
    { id: 'perf', e: '🤖', t: 'Perfiles que deciden' }, { id: 'esp', e: '🏥', t: 'Datos especiales o penales' },
    { id: 'zona', e: '📹', t: 'Vigilar zona pública' }, { id: 'prev', e: '📨', t: 'Consulta previa', s: 'art. 36.1', c: 'amb' },
  ], { titulo: 'Alto riesgo' }),
  flujo: V.pasos([
    { id: 'bo', e: '✏️', t: 'Borrador', s: 'la herramienta' }, { id: 're', e: '👀', t: 'Revisión', s: 'coherencia', c: 'verde' },
    { id: 'va', e: '🔎', t: 'Validación', s: 'fuente oficial', c: 'verde' }, { id: 'aj', e: '🛠️', t: 'Ajuste', s: 'corregir', c: 'verde' },
  ], { titulo: 'Con la IA' }),
  nube4: V.tarjetas([
    { id: 'alm', e: '📥', t: 'Almacenar', s: 'qué subes' }, { id: 'sin', e: '🔄', t: 'Sincronizar', s: 'no es copia', c: 'amb' },
    { id: 'acc', e: '🔑', t: 'Acceder', s: 'cerrar sesión', c: 'verde' }, { id: 'rec', e: '♻️', t: 'Recuperar', s: 'qué versión', c: 'gris' },
  ], { titulo: 'En la nube' }),
  cav: V.tarjetas([
    { id: 'ca', g: 'C', t: 'Cartera', c: 'amb' }, { id: 'al', g: 'A', t: 'Al menos una', c: 'amb' }, { id: 'vo', g: 'V', t: 'Voluntaria', c: 'amb' },
    { id: 'gra', e: '🆓', t: 'Gratis', s: 'personas físicas', c: 'verde' }, { id: 'cod', e: '💻', t: 'Código abierto' }, { id: 'ctl', e: '🎛️', t: 'Control del usuario' },
  ], { titulo: 'La cartera' }),
}));
