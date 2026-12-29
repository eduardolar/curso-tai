// Dibujos del tema 32.
DIBUJOS(V => ({
  gancho: V.teatro('oficina', [
    { id: 'mar', q: 'funcionaria', x: 120, t: 'Marta' }, { id: 'srv', o: 'servidor', x: 690, t: 'Sistema' }, { id: 'doc', o: 'papel', x: 250, y: 530 },
    { id: 'n1', r: 'BAJO', x: 110, y: 130, c: 'verde', w: 140 }, { id: 'n2', r: 'BAJO', x: 260, y: 130, c: 'verde', w: 140 }, { id: 'n3', r: 'BAJO', x: 410, y: 130, c: 'verde', w: 140 }, { id: 'n4', r: 'BAJO', x: 560, y: 130, c: 'verde', w: 140 }, { id: 'n5', r: 'ALTO', x: 710, y: 130, c: 'ko', w: 140 },
    { id: 'q', r: '¿Y la nota?', x: 400, y: 260 }, { id: 'b1', b: '¿Media?', x: 130, y: 345 }, { id: 'res', r: 'Categoría ALTA', x: 400, y: 340, c: 'ko' },
  ]),
  ley: V.capas([
    { id: 'l40', n: '1', t: 'Ley 40/2015', s: 'art. 156.2', c: 'azul' }, { id: 'rd', n: '2', t: 'RD 311/2022', s: 'el ENS', c: 'verde' }, { id: 'an', n: '3', t: 'Anexo II', s: 'las medidas', c: 'amb' },
  ], { titulo: 'De dónde sale', piramide: true }),
  relevo: V.teatro('calle', [
    { id: 'viejo', q: 'mayor', x: 190, t: 'RD 3/2010' }, { id: 'nuevo', q: 'persona', x: 690, t: 'RD 311/2022' },
    { id: 'der', r: '❌ Derogado', x: 180, y: 210, c: 'ko' }, { id: 'fec', r: '3 de mayo', x: 610, y: 120, c: 'verde' },
    { id: 'm24', r: '24 meses', x: 390, y: 300 }, { id: 'sis', o: 'portatil', x: 370, t: 'Ya existía' }, { id: 'dia', r: 'Vigor: día siguiente', x: 210, y: 120 },
  ]),
  vecina: V.teatro('sala', [
    { id: 'mes', o: 'mesa', x: 540, w: 240 }, { id: 'ros', q: 'persona2', x: 110, t: 'Rosa' }, { id: 'fun', q: 'funcionario', x: 690, t: 'Ayuntamiento' },
    { id: 'sob', o: 'sobre', x: 190, y: 480 }, { id: 'lp', r: 'art. 13.h LPAC', x: 230, y: 120, c: 'azul' }, { id: 'ens', r: 'art. 1.2 ENS', x: 600, y: 120, c: 'verde' },
    { id: 'pro', r: 'Información y servicios', x: 400, y: 225 }, { id: 'b1', b: '¿Y mis datos?', x: 110, y: 345 }, { id: 'b2', b: 'Protegidos', x: 690, y: 345 },
  ]),
  alcance: V.tarjetas([
    { id: 'a1', e: '🏛️', g: '2.1', t: 'Sector público' }, { id: 'a2', e: '🤫', g: '2.2', t: 'Clasificada' }, { id: 'a3', e: '🏢', g: '2.3', t: 'Empresas' },
    { id: 'a4', e: '📶', g: '2.4', t: 'Redes 5G' }, { id: 'a5', e: '🪪', g: 'art. 3', t: 'Datos personales' }, { id: 'a6', e: '📖', g: 'Anexo IV', t: 'Glosario' },
  ], { titulo: 'A quién y a qué' }),
  empresa: V.teatro('calle', [
    { id: 'ayto', o: 'edificio', x: 110, t: 'Diputación' }, { id: 'inf', q: 'informatica', x: 690, t: 'Empresa' }, { id: 'fun', q: 'funcionario', x: 250, t: 'Contrata' },
    { id: 'con', o: 'papel', x: 345, y: 520 }, { id: 'srv', o: 'servidor', x: 470, t: 'El del contrato' },
    { id: 'art', r: 'art. 2.3', x: 130, y: 110, c: 'azul' }, { id: 'pol', r: 'Política propia', x: 620, y: 110, c: 'verde' },
    { id: 'pli', r: 'Pliegos: conformidad', x: 210, y: 210 }, { id: 'poc', r: 'POC', x: 690, y: 250, c: 'verde' }, { id: 'ult', r: 'Responde lo público', x: 250, y: 310, c: 'ko' },
  ]),
  principios: V.tarjetas([
    { id: 'p1', e: '🧩', t: 'Integral' }, { id: 'p2', e: '⚖️', t: 'Riesgos' }, { id: 'p3', e: '🚨', t: 'PDRC' }, { id: 'p4', e: '🧅', t: 'Líneas' },
    { id: 'p5', e: '👀', t: 'Vigila' }, { id: 'p6', e: '🔁', t: 'Reevalúa' }, { id: 'p7', e: '👥', t: 'Responsables' },
  ], { cols: 3, titulo: 'Siete principios' }),
  defensa: V.teatro('campo', [
    { id: 'mu', o: 'muro', x: 380, t: 'Cortafuegos' }, { id: 'pu', o: 'puerta', x: 510, z: .9 }, { id: 'srv', o: 'servidor', x: 715, t: 'Datos' },
    { id: 'hk', q: 'hacker', x: 90, t: 'Intruso' }, { id: 'gu', q: 'policia', x: 590, z: .9, t: 'Guardia' },
    { id: 'o', r: 'Organizativas', x: 150, y: 110, c: 'azul' }, { id: 'f', r: 'Físicas', x: 420, y: 110, c: 'verde' }, { id: 'l', r: 'Lógicas', x: 650, y: 110 },
    { id: 'art', r: 'art. 9', x: 400, y: 215 }, { id: 'b1', b: '¡Uf, otra!', x: 90, y: 345 },
  ]),
  ciclo: V.pasos([
    { id: 's1', e: '🛡️', t: 'Prevención', s: 'que no pase', c: 'verde' }, { id: 's2', e: '🔎', t: 'Detección', s: 'descubrir', c: 'azul' },
    { id: 's3', e: '🚒', t: 'Respuesta', s: 'restaurar', c: 'amb' }, { id: 's4', e: '🗄️', t: 'Conservación', s: 'datos y servicios', c: 'gris' },
  ], { titulo: 'art. 8' }),
  responsables: V.teatro('oficina', [
    { id: 'ri', q: 'jueza', x: 100, t: 'Información' }, { id: 'rs', q: 'funcionario', x: 300, t: 'Servicio' }, { id: 'rg', q: 'funcionaria', x: 500, t: 'Seguridad' }, { id: 'ry', q: 'informatica', x: 700, t: 'Sistema' },
    { id: 'i', r: 'Requisitos', x: 200, y: 120, c: 'azul' }, { id: 'd', r: 'Decide', x: 500, y: 120, c: 'verde' }, { id: 'm', r: 'Implementa', x: 690, y: 220 },
    { id: 'sep', r: 'Distintos', x: 300, y: 220, c: 'ko' }, { id: 'b1', b: '¿Quién manda?', x: 500, y: 345 },
  ]),
  politica: V.tarjetas([
    { id: 'c1', e: '🎯', t: 'Misión' }, { id: 'c2', e: '📜', t: 'Marco legal' }, { id: 'c3', e: '🧑‍💼', t: 'Roles' },
    { id: 'c4', e: '🪑', t: 'Comités' }, { id: 'c5', e: '🗂️', t: 'Documentos' }, { id: 'c6', e: '🪪', t: 'Riesgos de datos' },
  ], { titulo: 'La política, art. 12.1' }),
  aprueba: V.tabla(['Quién', 'La aprueba'], [
    { id: 't1', c: ['Ministerio', 'Su titular'] }, { id: 't2', c: ['SGAD', 'Su titular'] }, { id: 't3', c: ['Organismo estatal', 'Su órgano, o la del ministerio'] },
    { id: 't4', c: ['Municipios', 'Común comarcal o provincial'] }, { id: 't5', c: ['Empresa', 'Máximo órgano ejecutivo'] },
  ], { titulo: 'Quién la aprueba' }),
  requisitos: V.teatro('datos', [
    { id: 'srv', o: 'servidor', x: 660, t: 'Nuevo' }, { id: 'tec', q: 'persona4', x: 120, t: 'Técnico' }, { id: 'a1', q: 'persona', x: 290, t: 'admin' }, { id: 'a2', q: 'persona3', x: 420, t: 'admin' },
    { id: 'n15', r: '15 requisitos', x: 180, y: 110, c: 'verde' }, { id: 'aut', r: 'Sin permiso', x: 600, y: 110, c: 'ko' }, { id: 'cta', r: '¿Quién fue?', x: 360, y: 220 },
    { id: 'pap', o: 'papel', x: 535, y: 500, z: 1.2 }, { id: 'igual', r: 'Papel: igual', x: 590, y: 310, c: 'azul' }, { id: 'b1', b: 'Es una prueba', x: 120, y: 345 },
  ]),
  dimensiones: V.tarjetas([
    { id: 'd', g: 'D', t: 'Disponibilidad' }, { id: 'a', g: 'A', t: 'Autenticidad' }, { id: 'i', g: 'I', t: 'Integridad' },
    { id: 'c', g: 'C', t: 'Confidencialidad', c: 'verde' }, { id: 't', g: 'T', t: 'Trazabilidad' },
  ], { cols: 2, titulo: 'Cinco dimensiones' }),
  caida: V.teatro('calle', [
    { id: 'web', o: 'portatil', x: 660, t: 'Registro' }, { id: 'ros', q: 'persona3', x: 130, t: 'Ciudadana' }, { id: 'hk', q: 'hacker', x: 420, t: 'Intruso' },
    { id: 'cae', r: '💥 Caída', x: 650, y: 210, c: 'ko' }, { id: 'sup', r: 'Suplantación', x: 420, y: 110, c: 'amb' }, { id: 'fil', r: 'Filtración', x: 150, y: 110, c: 'azul' },
    { id: 'cam', r: 'Importe cambiado', x: 250, y: 230 }, { id: 'b1', b: '¡Hoy vence!', x: 130, y: 345 }, { id: 'b2', b: 'Soy tu empresa', x: 420, y: 345 },
  ]),
  niveles: V.escalera([
    { id: 'n1', e: '🤏', g: 'BAJO', t: 'limitado', c: 'verde' }, { id: 'n2', e: '😟', g: 'MEDIO', t: 'grave', c: 'amb' }, { id: 'n3', e: '🔥', g: 'ALTO', t: 'muy grave', c: 'ko' },
  ], { titulo: 'El daño' }),
  categoria: V.teatro('sala', [
    { id: 'val', q: 'jueza', x: 120, t: 'Información' }, { id: 'vs', q: 'funcionario', x: 300, t: 'Servicio' }, { id: 'mar', q: 'funcionaria', x: 620, t: 'Seguridad' },
    { id: 'doc', o: 'papel', x: 210, y: 500 }, { id: 'v', r: 'Valoran', x: 210, y: 110, c: 'azul' }, { id: 'k', r: 'Categoriza', x: 620, y: 110, c: 'verde' },
    { id: 'ano', r: 'Cada año', x: 400, y: 220 }, { id: 'b1', b: '¡Es ALTA!', x: 620, y: 345 },
  ]),
  regla: V.tabla(['Si alguna llega a', 'Categoría'], [
    { id: 'r3', c: ['ALTO', 'ALTA'], k: 'ko' }, { id: 'r2', c: ['MEDIO, y ninguna más', 'MEDIA'], k: 'amb' }, { id: 'r1', c: ['BAJO, y ninguna más', 'BÁSICA'], k: 'verde' },
  ], { titulo: 'La regla del máximo' }),
}));
