DIBUJOS(V => ({
  gancho: V.teatro('calle', [
    { id: 'emp', q: 'persona', x: 130, t: 'Empresa' }, { id: 'ayto', q: 'funcionaria', x: 430, t: 'Ayuntamiento' }, { id: 'aepd', q: 'jueza', x: 690, t: 'AEPD' },
    { id: 'mismo', r: 'Mismo fallo', x: 400, y: 100 }, { id: 'tope', r: '10 M o 2 %', x: 170, y: 200, c: 'ko' },
    { id: 'duda', r: '¿Y aquí?', x: 460, y: 200 }, { id: 'cero', r: 'Sin multa', x: 660, y: 200, c: 'verde' },
    { id: 'boe', r: 'BOE: + 1 millón', x: 190, y: 290, c: 'azul' },
    { id: 'b1', b: '¡Ups!', x: 130, y: 345 }, { id: 'b2', b: '¡Ups!', x: 430, y: 345 },
  ]),
  papeles: V.teatro('oficina', [
    { id: 'contrato', o: 'papel', x: 235, y: 500, z: .9 }, { id: 'resp', q: 'funcionaria', x: 100, t: 'Responsable' },
    { id: 'enc', q: 'persona4', x: 390, t: 'Encargado' }, { id: 'sub', q: 'obrera', x: 670, t: 'Subencargado' },
    { id: 'fines', r: 'Fines y medios', x: 180, y: 100 }, { id: 'aut', r: '✍️ Por escrito', x: 610, y: 100, c: 'verde' },
    { id: 'devo', r: 'Se devuelven', x: 190, y: 195 }, { id: 'cuenta', r: 'Por su cuenta', x: 590, y: 195, c: 'azul' },
    { id: 'propio', r: 'Ya es responsable', x: 400, y: 290, c: 'ko' }, { id: 'pub', e: '📢', x: 520, y: 520, s: 80 },
    { id: 'b1', b: 'Guarda esto', x: 100, y: 345 }, { id: 'b2', b: '¿Subcontrato?', x: 390, y: 345 },
  ]),
  juntos: V.teatro('sala', [
    { id: 'acu', o: 'papel', x: 200, y: 500, z: .9 }, { id: 'c1', q: 'funcionaria', x: 100, t: 'Consejería A' }, { id: 'c2', q: 'funcionario', x: 310, t: 'Consejería B' },
    { id: 'vec', q: 'mayor', x: 690, t: 'Vecino' },
    { id: 'corr', r: 'Corresponsables', x: 210, y: 130 }, { id: 'cual', r: 'Ante cualquiera', x: 590, y: 220, c: 'verde' },
    { id: 'b1', b: '¿A cuál voy?', x: 690, y: 345 },
  ]),
  demo: V.tarjetas([
    { id: 'd24', e: '🧾', t: 'Poder demostrar', s: 'art. 24', c: 'verde' }, { id: 'd251', e: '📐', t: 'Desde el diseño', s: 'art. 25.1' },
    { id: 'd252', e: '🔒', t: 'Por defecto', s: 'art. 25.2' }, { id: 'd30', e: '📒', t: 'Registro', s: 'art. 30' },
    { id: 'd32', e: '🛡️', t: 'Seguridad', s: 'art. 32' }, { id: 'd250', g: '250', t: 'Excepción', c: 'amb' },
  ], { titulo: 'Las obligaciones', cols: 2 }),
  medidas: V.tarjetas([
    { id: 'ma', g: 'a', t: 'Seudonimizar y cifrar' }, { id: 'mb', g: 'b', t: 'Cuatro cualidades', s: 'permanentes' },
    { id: 'mc', g: 'c', t: 'Restaurar rápido' }, { id: 'md', g: 'd', t: 'Comprobar que funciona' },
  ], { titulo: 'Artículo 32.1', cols: 2 }),
  brecha: V.teatro('datos', [
    { id: 'srv', o: 'servidor', x: 100 }, { id: 'hk', q: 'hacker', x: 300, t: 'Atacante' },
    { id: 'uni', q: 'profesora', x: 670, t: 'Universidad' }, { id: 'candado', e: '🔒', x: 100, y: 420, s: 90 },
    { id: 'conf', r: 'Confidencialidad', x: 200, y: 100 }, { id: 'integ', r: 'Integridad', x: 620, y: 100, c: 'azul' },
    { id: 'disp', r: 'Disponibilidad', x: 400, y: 195, c: 'ko' }, { id: 'b1', b: '¡No abre!', x: 670, y: 345 },
  ]),
  escalera: V.escalera([
    { id: 'e1', e: '📝', g: 'Siempre', t: 'Documentar', c: 'verde' }, { id: 'e2', e: '🏛️', g: 'Riesgo', t: 'Notificar', c: 'amb' }, { id: 'e3', e: '👥', g: 'Alto', t: 'Comunicar', c: 'ko' },
  ], { titulo: 'Tras la brecha' }),
  ruta: V.pasos([
    { id: 'r1', e: '🔎', t: 'Detectar' }, { id: 'r2', e: '🧯', t: 'Contener' }, { id: 'r3', e: '⚖️', t: 'Valorar' },
    { id: 'r4', e: '📨', t: 'Notificar o comunicar' }, { id: 'r5', e: '🗂️', t: 'Documentar', c: 'verde' },
  ], { titulo: 'D-C-V-N-D' }),
  aviso: V.teatro('oficina', [
    { id: 'enc', q: 'persona4', x: 100, t: 'Encargado' }, { id: 'resp', q: 'funcionaria', x: 400, t: 'Responsable' }, { id: 'aepd', q: 'jueza', x: 690, t: 'AEPD' },
    { id: 'h72', r: '72 horas', x: 400, y: 100 }, { id: 'sabe', r: 'Desde que lo sabe', x: 400, y: 195, c: 'azul' },
    { id: 'motivos', r: '+ los motivos', x: 650, y: 290, c: 'ko' }, { id: 'sobre', o: 'sobre', x: 545, y: 470 },
    { id: 'b1', b: '¡Brecha!', x: 100, y: 345 }, { id: 'b2', b: 'Notifico', x: 400, y: 345 },
  ]),
  comunica: V.teatro('calle', [
    { id: 'port', o: 'portatil', x: 390 }, { id: 'resp', q: 'funcionaria', x: 120, t: 'Responsable' }, { id: 'vec', q: 'mayor', x: 670, t: 'Afectado' },
    { id: 'alto', r: 'Alto riesgo', x: 400, y: 100, c: 'ko' }, { id: 'claro', r: 'Lenguaje claro', x: 400, y: 195 },
    { id: 'cif', r: '🔐 Cifrado', x: 150, y: 290, c: 'verde' }, { id: 'public', r: '📣 Aviso público', x: 620, y: 290, c: 'azul' },
    { id: 'b1', b: 'Te aviso', x: 120, y: 345 }, { id: 'b2', b: '¿Mis datos?', x: 670, y: 345 },
  ]),
  nar: V.letras([
    { id: 'n', g: 'N', t: 'Naturaleza' }, { id: 'a', g: 'A', t: 'Afectados' }, { id: 'r', g: 'R', t: 'Registros' },
    { id: 'd', g: 'D', t: 'DPD', c: 'verde' }, { id: 'c', g: 'C', t: 'Efectos', c: 'verde' }, { id: 'm', g: 'M', t: 'Medidas', c: 'verde' },
  ], { titulo: 'NAR-DCM' }),
  eipd: V.teatro('calle', [
    { id: 'cam', e: '📹', x: 330, y: 420, s: 100 }, { id: 'resp', q: 'funcionaria', x: 130, t: 'Ayuntamiento' }, { id: 'via', q: 'persona', x: 470, t: 'Viandante' }, { id: 'aepd', q: 'jueza', x: 690, t: 'AEPD' },
    { id: 'antes', r: 'ANTES de empezar', x: 220, y: 100 }, { id: 'previa', r: 'Consulta previa', x: 610, y: 195, c: 'azul' },
    { id: 'alto', r: '⚠️ Alto riesgo', x: 220, y: 195, c: 'ko' }, { id: 'b1', b: '¿Me graban?', x: 470, y: 345 }, { id: 'b2', b: 'Consulto', x: 130, y: 345 },
  ]),
  peo: V.tarjetas([
    { id: 'p', g: 'P', t: 'Perfiles con efectos' }, { id: 'e', g: 'E', t: 'Especiales a gran escala', c: 'amb' }, { id: 'o', g: 'O', t: 'Observar zona pública', c: 'verde' },
  ], { titulo: 'PEO', cols: 1 }),
  quien: V.tarjetas([
    { id: 'q1', e: '🏛️', t: 'Organismo público' }, { id: 'q2', e: '👀', t: 'Observar a gran escala' }, { id: 'q3', e: '🧬', t: 'Sensibles o penales' },
    { id: 'q4', e: '🎓', t: 'Universidades', c: 'verde' }, { id: 'q5', e: '🩺', t: 'Médica por su cuenta: no', c: 'ko' }, { id: 'q6', e: '🤝', t: 'Uno para varios', c: 'amb' },
  ], { titulo: '¿Quién necesita DPD?', cols: 2 }),
  dpd: V.teatro('sala', [
    { id: 'alc', q: 'presidente', x: 110, t: 'Alcalde' }, { id: 'del', q: 'persona3', txt: 'DPD', x: 400, t: 'DPD' }, { id: 'vec', q: 'mayor', x: 690, t: 'Vecino' },
    { id: 'orden', r: '❌ Órdenes', x: 150, y: 100, c: 'ko' }, { id: 'dolo', r: 'Dolo o negligencia', x: 570, y: 100 },
    { id: 'diez', r: '10 días', x: 140, y: 195, c: 'azul' }, { id: 'dos', r: '2 meses', x: 670, y: 195, c: 'verde' },
    { id: 'dire', r: 'Avisa a dirección', x: 400, y: 290 },
    { id: 'b1', b: 'Di que sí', x: 110, y: 345 }, { id: 'b2', b: 'No', x: 400, y: 345 },
  ]),
  isaca: V.letras([
    { id: 'i', g: 'I', t: 'Informar' }, { id: 's', g: 'S', t: 'Supervisar' }, { id: 'a1', g: 'A', t: 'Asesorar EIPD' },
    { id: 'co', g: 'C', t: 'Cooperar' }, { id: 'a2', g: 'A', t: 'Atender' }, { id: 'no', g: '❌', t: 'Decidir', c: 'ko' },
  ], { titulo: 'ISACA' }),
  multas: V.barras([
    { id: 'm10', v: .5, g: '10 M', t: 'o el 2 %' }, { id: 'm20', v: 1, g: '20 M', t: 'o el 4 %', c: 'ko' },
  ], { titulo: 'Topes del RGPD' }),
  relojes: V.columnas([
    { id: 'inf', t: 'Infracción', c: 'azul', l: [{ id: 'i3', t: 'Muy grave: 3 años' }, { id: 'i2', t: 'Grave: 2 años' }, { id: 'i1', t: 'Leve: 1 año' }] },
    { id: 'san', t: 'Sanción', c: 'verde', l: [{ id: 's1', t: 'Hasta 40.000 €: 1' }, { id: 's2', t: 'Hasta 300.000 €: 2' }, { id: 's3', t: 'Más de 300.000 €: 3' }] },
  ], { titulo: 'Prescripción' }),
  curioso: V.teatro('oficina', [
    { id: 'pc', o: 'portatil', x: 300, y: 560 }, { id: 'func', q: 'funcionario', x: 180, t: 'Funcionario' }, { id: 'vec', q: 'mayor', x: 470, t: 'Vecino' }, { id: 'juez', q: 'juez', x: 690, t: 'Juez' },
    { id: 'pro', r: 'Protección datos', x: 190, y: 100, c: 'azul' }, { id: 'penal', r: 'Penal', x: 660, y: 100, c: 'ko' },
    { id: 'disc', r: 'Disciplinaria', x: 420, y: 195 }, { id: 'muy', r: 'Muy grave', x: 160, y: 290, c: 'ko' }, { id: 'inh', r: '6 a 12 años', x: 640, y: 290 },
    { id: 'b1', b: 'Solo miro', x: 180, y: 345 }, { id: 'b2', b: '¡Eh!', x: 470, y: 345 },
  ]),
  admin: V.teatro('camara', [
    { id: 'mini', q: 'funcionaria', x: 90, t: 'Ministerio' }, { id: 'dire', q: 'diputado', x: 290, t: 'Director' }, { id: 'aepd', q: 'jueza', x: 500, t: 'AEPD' }, { id: 'defe', q: 'persona', x: 700, t: 'Defensor' },
    { id: 'nomulta', r: '❌ Multa', x: 130, y: 100, c: 'ko' }, { id: 'decl', r: 'Declara infracción', x: 540, y: 100 },
    { id: 'med', r: 'Medidas', x: 450, y: 195, c: 'verde' }, { id: 'web', r: '🌐 Web AEPD', x: 160, y: 195, c: 'azul' },
    { id: 'amo', r: 'Amonestación', x: 590, y: 100 }, { id: 'discip', r: 'Disciplina', x: 620, y: 290, c: 'gris' },
    { id: 'b1', b: '¡Ni caso!', x: 290, y: 345 },
  ]),
}));
