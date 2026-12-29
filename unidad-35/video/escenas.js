DIBUJOS(V => ({
  alcaldia: V.teatro('oficina', [
    { id: 'doc', o: 'papel', x: 320, y: 530, z: .9 }, { id: 'alc', q: 'persona2', x: 170, t: 'Alcaldesa' }, { id: 'tec', q: 'informatica', x: 620, t: 'Técnica' },
    { id: 'mod', r: 'Modelo de guía', x: 210, y: 90, c: 'azul' }, { id: 'no', r: '❌ Aún no obliga', x: 590, y: 90, c: 'ko' },
    { id: 'ada', r: '1 · Adaptar', x: 210, y: 190 }, { id: 'apr', r: '2 · Aprobar', x: 590, y: 190, c: 'verde' },
    { id: 'b1', b: '¡Obliga a todos!', x: 180, y: 345 }, { id: 'b2', b: 'Espera un poco', x: 610, y: 345 },
  ]),
  autor: V.teatro('datos', [
    { id: 'pc', o: 'portatil', x: 500, y: 560 }, { id: 'ccn', q: 'funcionario', x: 160, t: 'CCN' }, { id: 'cert', q: 'informatica', x: 660, t: 'CCN-CERT' },
    { id: 'guia', o: 'papel', x: 300, y: 500, z: .9 },
    { id: 'ela', r: 'Elabora y difunde', x: 210, y: 90, c: 'verde' }, { id: 'cni', r: 'Parte del CNI', x: 210, y: 190, c: 'azul' },
    { id: 'por', r: 'Su portal publica', x: 590, y: 90 }, { id: 'inc', r: 'Responde a incidentes', x: 590, y: 190, c: 'amb' },
    { id: 'b1', b: 'La escribo yo', x: 170, y: 345 }, { id: 'b2', b: 'Yo la cuelgo', x: 640, y: 345 },
  ]),
  auditor: V.teatro('oficina', [
    { id: 'guia', o: 'papel', x: 310, y: 500, z: .9 }, { id: 'aud', q: 'funcionaria', x: 170, t: 'Auditora' }, { id: 'resp', q: 'persona', x: 630, t: 'Responsable' },
    { id: 'da', r: 'Disposición adicional 2ª', x: 400, y: 80, c: 'azul' }, { id: 'docu', r: 'Documentación de auditoría', x: 400, y: 170, c: 'verde' },
    { id: 'conf', r: 'art. 20 d): configurar', x: 400, y: 250 },
    { id: 'b1', b: '¡No son normas!', x: 630, y: 345 }, { id: 'b2', b: 'Pero valen aquí', x: 180, y: 345 },
  ]),
  dosvias: V.columnas([
    { id: 'its', t: 'ITS: obliga', c: 'verde', l: [{ id: 'i1', t: 'Aprueba: titular del Ministerio' }, { id: 'i2', t: 'Propone: Comisión Sectorial' }, { id: 'i3', t: 'Iniciativa: CCN' }, { id: 'i4', t: 'Sale por resolución' }] },
    { id: 'gui', t: 'Guía: orienta', c: 'azul', l: [{ id: 'g1', t: 'La elabora el CCN' }, { id: 'g2', t: 'Sobre todo serie 800' }, { id: 'g3', t: 'Criterios y modelos' }, { id: 'g4', t: 'No es norma' }] },
  ], { titulo: 'No son lo mismo' }),
  series: V.tarjetas([
    { id: 's0', g: '000', t: 'Políticas', c: 'gris' }, { id: 's1', g: '100', t: 'Procedimientos', c: 'gris' }, { id: 's2', g: '200', t: 'Normas', c: 'gris' }, { id: 's3', g: '300', t: 'Instruc. técnicas', c: 'amb' },
    { id: 's4', g: '400', t: 'Guías generales', c: 'gris' }, { id: 's5', g: '500', t: 'Windows', c: 'gris' }, { id: 's6', g: '600', t: 'Otros entornos', c: 'gris' }, { id: 's8', g: '800', t: 'ENS', c: 'verde' },
    { id: 's9', g: '900', t: 'Informes técnicos', c: 'gris' }, { id: 's10', g: '1000', t: 'Empleo seguro', c: 'gris' }, { id: 's20', g: '2000', t: 'Organismo de Certificación', c: 'gris' },
  ], { titulo: 'El catálogo', cols: 4 }),
  adecuar: V.tarjetas([
    { id: 'a0', g: '800', t: 'Glosario' }, { id: 'a1', g: '801', t: 'Responsables' }, { id: 'a3', g: '803', t: 'Valoración' },
    { id: 'a5', g: '805', t: 'Política' }, { id: 'a6', g: '806', t: 'Plan de adecuación' }, { id: 'a8', g: '882', t: 'Riesgos en ent. locales', c: 'amb' },
  ], { titulo: 'Para adecuar', cols: 2 }),
  responsables: V.teatro('oficina', [
    { id: 'ri', q: 'persona3', x: 80, z: .85, t: 'Información' }, { id: 'rv', q: 'mayor', x: 245, z: .85, t: 'Servicio' },
    { id: 'rs', q: 'jueza', x: 410, z: .85, t: 'Seguridad' }, { id: 'ry', q: 'persona', x: 560, z: .85, t: 'Sistema' }, { id: 'tc', q: 'alumno', x: 720, z: .8, t: 'Técnico' },
    { id: 'req', r: 'Fijan requisitos', x: 160, y: 190, c: 'azul' }, { id: 'dec', r: 'Decide cómo y supervisa', x: 400, y: 90, c: 'verde' },
    { id: 'imp', r: 'Implanta y opera', x: 580, y: 190, c: 'amb' }, { id: 'dis', r: '≠ y sin jerarquía', x: 480, y: 275, c: 'ko' },
    { id: 'btc', b: 'Doy de baja', x: 700, y: 365 },
  ]),
  categoria: V.pasos([
    { id: 'p1', e: '🧭', t: '5 dimensiones' }, { id: 'p2', e: '📶', t: 'BAJO, MEDIO o ALTO' }, { id: 'p3', e: '🏷️', t: 'Categoría: la marca el más alto', c: 'verde' },
    { id: 'p4', e: '🔍', t: 'Análisis de riesgos', c: 'amb' }, { id: 'p5', e: '🗓️', t: '806: plan, sin prórroga' },
  ], { titulo: 'Antes de proteger' }),
  compensa: V.teatro('datos', [
    { id: 'srv', o: 'servidor', x: 100, t: 'Servidor' }, { id: 'tec', q: 'informatica', x: 320, t: 'Técnica' }, { id: 'doc', o: 'papel', x: 470, y: 500, z: .9 }, { id: 'rs', q: 'jueza', x: 640, t: 'Resp. seguridad' },
    { id: 'g9', r: '819', x: 210, y: 80, c: 'azul' }, { id: 'no', r: '❌ Sin dinero', x: 590, y: 80, c: 'ko' },
    { id: 'c1', r: 'Igual o mejor', x: 190, y: 175, w: 300, c: 'verde' }, { id: 'c2', r: 'En la Declaración', x: 610, y: 175, w: 330, c: 'verde' }, { id: 'c3', r: 'La aprueba', x: 620, y: 260, w: 240, c: 'verde' },
    { id: 'b1', b: 'No se puede', x: 320, y: 345 }, { id: 'b2', b: 'Aprobado', x: 640, y: 345 },
  ]),
  docs: V.capas([
    { id: 'd1', n: 'org.1', t: 'Política', s: '805 · objetivos', c: 'verde' }, { id: 'd2', n: 'org.2', t: 'Normativa', s: '821 · reglas' }, { id: 'd3', n: 'org.3', t: 'Procedimiento', s: '822 · cómo se hace', c: 'amb' },
  ], { titulo: 'Los documentos', piramide: true }),
  tecno: V.tarjetas([
    { id: 't7', g: '807', t: 'Cifrado' }, { id: 't10', g: '810', t: 'Crear un CERT' }, { id: 't11', g: '811', t: 'Interconexión' }, { id: 't12', g: '812', t: 'Web' },
    { id: 't14', g: '814', t: 'Correo' }, { id: 't16', g: '816', t: 'Wifi' }, { id: 't18', g: '818', t: 'Herramientas' }, { id: 't20', g: '820', t: 'Denegación de servicio' },
    { id: 't23', g: '823', t: 'Nube' }, { id: 't36', g: '836', t: 'VPN', c: 'amb' },
  ], { titulo: 'Por tecnología', cols: 3 }),
  nube: V.teatro('campo', [
    { id: 'nu', e: '☁️', x: 400, y: 430, s: 150 }, { id: 'dat', o: 'sobre', x: 400, y: 560 }, { id: 'org', q: 'persona4', x: 140, t: 'Organismo' }, { id: 'prov', q: 'obrera', x: 660, t: 'Proveedor' },
    { id: 'g23', r: '823', x: 400, y: 80, c: 'azul' }, { id: 'rep', r: 'Reparto de tareas', x: 190, y: 175, w: 320 },
    { id: 'cer', r: 'Su sello no te cubre', x: 600, y: 175, w: 360, c: 'ko' }, { id: 'sal', r: 'Salida: recuperar datos', x: 400, y: 260, c: 'verde' },
    { id: 'b1', b: 'Yo doy permisos', x: 150, y: 355 }, { id: 'b2', b: 'Tengo certificado', x: 640, y: 355 },
  ]),
  copias: V.pasos([
    { id: 'f1', e: '💾', t: '804: implantar' }, { id: 'f2', e: '🔎', t: '808: verificar' }, { id: 'f3', e: '🧑‍⚖️', t: '802: auditar' }, { id: 'f4', e: '🏅', t: '809: formalizar', c: 'verde' },
  ], { titulo: 'Las copias' }),
  conforme: V.teatro('sala', [
    { id: 'doc', o: 'papel', x: 285, y: 500, z: .9 }, { id: 'dir', q: 'persona2', x: 150, t: 'Directora' }, { id: 'rs', q: 'jueza', x: 420, t: 'Resp. seguridad' }, { id: 'cer', q: 'funcionario', x: 660, t: 'Certificación' },
    { id: 'dda', r: 'Declar. de Aplicabilidad', x: 200, y: 80, w: 370, c: 'azul' }, { id: 'dos', r: 'Auditoría: cada 2 años', x: 600, y: 80, w: 370, c: 'amb' },
    { id: 'bas', r: 'BÁSICA: autoevaluación', x: 200, y: 165, w: 370, c: 'verde' }, { id: 'med', r: 'MEDIA y ALTA: auditoría', x: 600, y: 165, w: 370, c: 'verde' },
    { id: 'ext', r: 'Gran cambio: otra', x: 200, y: 250, w: 340, }, { id: 'tres', r: '+3 meses: fuerza mayor', x: 600, y: 250, w: 370, c: 'ko' },
    { id: 'b1', b: '¡Ya cumplimos!', x: 160, y: 345 }, { id: 'b2', b: 'Firmo la lista', x: 420, y: 345 },
  ]),
  certifica: V.tarjetas([
    { id: 'en', e: '🏅', t: 'ENAC', s: 'acredita certificadoras' }, { id: 'oa', e: '🔏', t: 'Entidad u OAT', s: 'certifica el sistema', c: 'verde' },
    { id: 'ap', e: '⏳', t: 'APC del CCN', s: 'excepcional: BÁSICA o MEDIA', c: 'amb' }, { id: 'iso', e: '🔗', t: '825: ISO 27001', s: 'compatible, no equivalente', c: 'gris' },
  ], { titulo: 'Quién certifica', cols: 2 }),
  pueblo: V.teatro('calle', [
    { id: 'alc', q: 'mayor', x: 140, t: 'Alcalde' }, { id: 'dip', q: 'funcionaria', x: 360, t: 'Diputación' }, { id: 'org', q: 'obrera', x: 640, t: 'Organización' },
    { id: 'g83', r: '883 · Entidades locales', x: 210, y: 80, c: 'verde' }, { id: 'g90', r: '890 · PCE-RFS', x: 600, y: 80, c: 'azul' },
    { id: 'noa', r: 'La guía no acredita', x: 200, y: 170, w: 340, c: 'ko' }, { id: 'mu', r: 'µCeENS → BÁSICA', x: 600, y: 170, w: 320, c: 'azul' },
    { id: 'val', r: 'PCE: valida el CCN', x: 400, y: 260, c: 'amb' },
    { id: 'b1', b: '¿Ya cumplimos?', x: 150, y: 345 }, { id: 'b2', b: 'Te ayudamos', x: 360, y: 345 }, { id: 'b3', b: 'Nos cuesta mucho', x: 640, y: 345 },
  ]),
  informe: V.red([
    { id: 'com', x: 180, y: 160, e: '👥', t: 'Comisión: recoge', w: 250 }, { id: 'cc', x: 610, y: 160, e: '🛡️', t: 'CCN: consolida', w: 250, c: 'verde' },
    { id: 'ines', x: 400, y: 330, e: '💻', t: 'INES, 1 vez al año', w: 280, c: 'amb' },
    { id: 'k15', x: 140, y: 520, e: '📏', t: '815: medir', w: 210 }, { id: 'k24', x: 400, y: 520, e: '📊', t: '824: datos', w: 210 }, { id: 'k44', x: 660, y: 520, e: '📘', t: '844: manual', w: 210 },
  ], [{ id: 'l1', a: 'com', b: 'cc' }, { id: 'l2', a: 'ines', b: 'cc' }, { id: 'l3', a: 'k15', b: 'ines' }, { id: 'l4', a: 'k24', b: 'ines' }, { id: 'l5', a: 'k44', b: 'ines' }], { titulo: 'El informe anual' }),
  incidente: V.teatro('noche', [
    { id: 'srv', o: 'servidor', x: 90, t: 'Expedientes' }, { id: 'tec', q: 'informatica', x: 290, t: 'Técnica' }, { id: 'hk', q: 'hacker', x: 510, t: 'Atacante' }, { id: 'ccn', q: 'funcionario', x: 700, t: 'CCN' },
    { id: 'g17', r: '817 · Incidentes', x: 210, y: 80, c: 'azul' }, { id: 'alto', r: 'Alto o más: ¡ya!', x: 600, y: 80, c: 'ko' },
    { id: 'lu', r: 'LUCIA', x: 210, y: 170, c: 'verde' }, { id: 'ev', r: 'Guardar evidencias', x: 600, y: 170, c: 'amb' },
    { id: 'cad', r: 'Cadena de custodia', x: 400, y: 260 },
    { id: 'b1', b: '¡Lo reinstalo!', x: 290, y: 345 }, { id: 'b2', b: 'Avisadme ya', x: 690, y: 345 },
  ]),
  impacto: V.capas([
    { id: 'n6', t: 'Crítico', c: 'ko' }, { id: 'n5', t: 'Muy Alto', c: 'ko' }, { id: 'n4', t: 'Alto', c: 'ko' },
    { id: 'n3', t: 'Medio', c: 'amb' }, { id: 'n2', t: 'Bajo', c: 'gris' }, { id: 'n1', t: 'Irrelevante', c: 'gris' },
  ], { titulo: 'Impacto del incidente' }),
}));
