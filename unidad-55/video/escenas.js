// Dibujos del tema 55.
DIBUJOS(V => {
  const { R, T, G } = V;
  const muestra = (id, y, tono, ratio, veredicto, c, texto = 'Enviar', tam = 64) => G(id, R(40, y, 720, 150, 'claro') + `<text x="190" y="${y + 98}" font-size="${tam}" text-anchor="middle" style="fill:${tono};font-family:Lit">${texto}</text>` + T(455, y + 75, ratio, 230, 80, { s: 56, c: 'gordo', f: 'Lit' }) + R(590, y + 40, 150, 70, c) + T(665, y + 75, veredicto, 140, 60, { s: 38, c: 'n' }));
  const grises = () => G('min', R(150, 82, 500, 76, 'amb') + T(400, 120, 'AA normal: 4,5 : 1', 480, 66, { s: 42, c: 'n' }))
    + muestra('g1', 180, '#777777', '4,48 : 1', 'No', 'ko') + muestra('g2', 345, '#767676', '4,54 : 1', 'Sí', 'verde')
    + muestra('g3', 250, '#8a8a8a', '3,5 : 1', 'Sí', 'verde', 'Título', 62)
    + G('gro', R(40, 510, 720, 110, 'verde') + T(400, 565, 'Texto grande: basta 3 : 1', 690, 80, { s: 44, c: 'n' }));

  return {
    grises,
    marta: V.teatro('sala', [
      { id: 'raton', r: 'solo con ratón', x: 200, y: 160, w: 300, c: 'ko' }, { id: 'dias', r: '20 días hábiles', x: 590, y: 160, w: 320 },
      { id: 'nocons', r: 'no considerada', x: 200, y: 255, w: 300, c: 'ko' }, { id: 'recl', r: 'puede reclamar', x: 590, y: 255, w: 320, c: 'verde' },
      { id: 'mi', o: 'edificio', x: 670, t: 'Ministerio' }, { id: 'm', q: 'persona2', x: 110, t: 'Marta' }, { id: 'fun', q: 'funcionario', x: 500, t: 'Entidad' },
      { id: 'so', o: 'sobre', x: 215, y: 510 }, { id: 'bm', b: '¡No llego al botón!', x: 150, y: 345, w: 300 }, { id: 'duda', e: '❓', x: 110, y: 345, s: 80 }, { id: 'sil', b: '…', x: 500, y: 345, w: 110 },
    ]),
    ambito: V.teatro('calle', [
      { id: 'sp', r: 'sector público', x: 260, y: 160, w: 340, c: 'verde' }, { id: 'a56', r: 'arts. 5 y 6', x: 650, y: 160, w: 250 },
      { id: 'fon', r: 'fondos públicos', x: 650, y: 255, w: 280, c: 'gris' }, { id: 'cont', r: 'webs y apps', x: 260, y: 255, w: 300 },
      { id: 'age', q: 'funcionario', x: 60, t: 'Estado' }, { id: 'ccaa', q: 'funcionaria', x: 180, t: 'CCAA' }, { id: 'loc', q: 'persona4', x: 300, t: 'Local' }, { id: 'jus', q: 'juez', x: 425, t: 'Justicia' },
      { id: 'con', q: 'obrera', x: 580, t: 'Concesión' }, { id: 'col', q: 'profesora', x: 720, t: 'Colegio' },
    ]),
    barreras: V.teatro('sala', [
      { id: 'per', r: 'Perceptible', x: 105, y: 200, w: 188 }, { id: 'ope', r: 'Operable', x: 302, y: 200, w: 180, c: 'verde' }, { id: 'com', r: 'Comprensible', x: 498, y: 200, w: 188, c: 'azul' }, { id: 'rob', r: 'Robusto', x: 695, y: 200, w: 180, c: 'gris' },
      { id: 'p1', q: 'persona3', x: 105, t: 'Sorda' }, { id: 'p2', q: 'persona', x: 302, t: 'Teclado' }, { id: 'p3', q: 'mayor', x: 498, t: 'Formulario' }, { id: 'p4', q: 'informatica', x: 695, t: 'Lector' },
      { id: 'b1', b: 'Sin subtítulos', x: 105, y: 345, w: 185 }, { id: 'b2', b: 'Solo con ratón', x: 302, y: 345, w: 185 }, { id: 'b3', b: '¿Error 17?', x: 498, y: 345, w: 180 }, { id: 'b4', b: '¿Es un botón?', x: 695, y: 345, w: 185 },
    ]),
    comprobar: V.teatro('oficina', [
      { id: 'tool', r: 'QualWeb · WAVE', x: 190, y: 165, w: 330, c: 'gris' }, { id: 'sem', r: 'main · header · nav', x: 590, y: 165, w: 390, c: 'verde' },
      { id: 'enc', r: 'h1 → h3', x: 190, y: 260, w: 200, c: 'ko' }, { id: 'art', r: 'art. 17.3', x: 590, y: 260, w: 200 },
      { id: 'rob', e: '🤖', x: 140, y: 600, s: 150, t: 'Automática' }, { id: 'exp', q: 'informatica', x: 420, t: 'Experta' }, { id: 'inf', o: 'papel', x: 660, y: 500, z: 1.6, t: 'Informe' },
      { id: 'alt', r: 'falta un alt', x: 170, y: 340, w: 250, c: 'ko' }, { id: 'sirve', b: '¿Ese texto sirve?', x: 420, y: 345, w: 280 },
    ]),
    control: V.teatro('oficina', [
      { id: 'lnk', r: 'enlace «Accesibilidad»', x: 205, y: 160, w: 380, c: 'verde' }, { id: 'carga', r: 'carga desproporcionada', x: 600, y: 160, w: 370, c: 'ko' },
      { id: 'ano', r: '1 vez al año', x: 130, y: 250, w: 230 }, { id: 'web', r: 'web: 2 años', x: 390, y: 250, w: 230, c: 'gris' }, { id: 'app', r: 'app: 3 años', x: 650, y: 250, w: 230, c: 'gris' },
      { id: 'sub', r: 'Subsecretarías', x: 390, y: 340, w: 290, c: 'azul' }, { id: 'oct', r: 'antes del 1 de octubre', x: 440, y: 245, w: 400 }, { id: 'enac', r: 'vía ENAC', x: 660, y: 340, w: 220, c: 'verde' },
      { id: 'dec', o: 'papel', x: 95, y: 510, z: 1.7, t: 'Declaración' }, { id: 'ges', q: 'persona', x: 240, t: 'Gestor' }, { id: 'uni', q: 'funcionaria', x: 440, t: 'Unidad' }, { id: 'cer', q: 'persona4', x: 660, t: 'Certificadora' },
      { id: 'excu', b: '¡No hubo tiempo!', x: 240, y: 345, w: 280 }, { id: 'noo', b: 'No es motivo', x: 500, y: 345, w: 230 },
    ]),
    queja: V.teatro('oficina', [
      { id: 'mail', r: 'correo o formulario', x: 205, y: 160, w: 370, c: 'gris' }, { id: 'tel', r: 'y teléfono u oficina', x: 600, y: 160, w: 370, c: 'gris' },
      { id: 'd20', r: '20 días hábiles', x: 190, y: 255, w: 320 }, { id: 'm2', r: '2 meses', x: 530, y: 255, w: 200 }, { id: 'rec', r: 'recursos', x: 715, y: 255, w: 150, c: 'verde' },
      { id: 'nc', r: 'no considerada', x: 190, y: 340, w: 300, c: 'ko' }, { id: 'de', r: 'desestimada', x: 530, y: 340, w: 260, c: 'ko' }, { id: 'd10', r: '10 días: aclarar', x: 600, y: 340, w: 320, c: 'azul' },
      { id: 'm', q: 'persona2', x: 75, t: 'Marta' }, { id: 'fun', q: 'funcionario', x: 310, t: 'Entidad' }, { id: 'uni', q: 'funcionaria', x: 520, t: 'Unidad' }, { id: 'sup', q: 'presidente', x: 715, t: 'Superior' },
      { id: 'so', o: 'sobre', x: 170, y: 510 },
    ]),
    usable: V.teatro('sala', [
      { id: 'efa', r: 'eficacia', x: 140, y: 160, w: 220 }, { id: 'efi', r: 'eficiencia', x: 400, y: 160, w: 240, c: 'verde' }, { id: 'sat', r: 'satisfacción', x: 660, y: 160, w: 240, c: 'azul' },
      { id: 'resp', r: 'responsive', x: 600, y: 255, w: 280 }, { id: 'mf', r: 'mobile first', x: 600, y: 345, w: 280, c: 'verde' }, { id: 'css', r: 'media queries', x: 200, y: 255, w: 300, c: 'gris' },
      { id: 'noacc', r: '≠ accesible', x: 345, y: 345, w: 200, c: 'ko' },
      { id: 'tu', q: 'alumno', x: 120, t: 'Tú' }, { id: 'me', o: 'mesa', x: 340, w: 180 }, { id: 'pc', o: 'portatil', x: 340, y: 510 }, { id: 'mov', o: 'movil', x: 600, y: 560, z: 1.6, t: 'Móvil' },
      { id: 'dni', b: '¿Otra vez el DNI?', x: 180, y: 345, w: 290 },
    ]),
    pide: V.teatro('oficina', [
      { id: 'gra', r: 'gratis', x: 190, y: 160, w: 260, c: 'verde' }, { id: 'marg', r: 'costes marginales', x: 590, y: 160, w: 350 },
      { id: 'exc', r: 'sin exclusivas', x: 190, y: 250, w: 300, c: 'ko' }, { id: 'r3', r: 'revisión: 3 años', x: 590, y: 250, w: 340, c: 'gris' },
      { id: 'd20', r: '20 días + 20', x: 190, y: 322, w: 290 }, { id: 'des', r: 'silencio: no', x: 590, y: 322, w: 290, c: 'ko' },
      { id: 'tu', q: 'alumno', x: 90, t: 'Tú' }, { id: 'un', q: 'funcionaria', x: 420, t: 'Unidad' }, { id: 'org', q: 'funcionario', x: 690, t: 'Organismo' },
      { id: 'so', o: 'sobre', x: 190, y: 510 }, { id: 'fu', r: 'citar la fuente', x: 650, y: 322, w: 260 }, { id: 'fe', r: 'la fecha', x: 400, y: 322, w: 190 }, { id: 'al', r: 'no alterar', x: 150, y: 322, w: 240 },
    ]),
    portal: V.teatro('datos', [
      { id: 'cat', r: 'catálogo federado', x: 200, y: 160, w: 350, c: 'verde' }, { id: 'apo', r: 'Iniciativa Aporta', x: 600, y: 160, w: 350 },
      { id: 'red', r: 'Red.es', x: 600, y: 250, w: 200, c: 'gris' }, { id: 'api', r: 'API', x: 140, y: 250, w: 140, c: 'azul' }, { id: 'six', r: '6 categorías', x: 370, y: 250, w: 250 },
      { id: 'dev', q: 'informatica', x: 115, t: 'Desarrolladora' }, { id: 'srv', o: 'servidor', x: 320, t: 'datos.gob.es' }, { id: 'e1', q: 'funcionario', x: 490, t: 'Estado' }, { id: 'e2', q: 'funcionaria', x: 610, t: 'CCAA' }, { id: 'e3', q: 'persona4', x: 730, t: 'Local' },
      { id: 'c1', e: '🗺️', x: 80, y: 340, s: 70 }, { id: 'c2', e: '🌍', x: 200, y: 340, s: 70 }, { id: 'c3', e: '🌦️', x: 320, y: 340, s: 70 }, { id: 'c4', e: '📊', x: 440, y: 340, s: 70 }, { id: 'c5', e: '🏢', x: 560, y: 340, s: 70 }, { id: 'c6', e: '🚍', x: 680, y: 340, s: 70 },
    ]),
    cadena: V.pasos([
      { id: 'dir', e: '🇪🇺', t: 'Directiva (UE) 2016/2102', s: 'marco europeo' }, { id: 'rd', e: '📜', t: 'RD 1112/2018', s: 'la transpone y obliga', c: 'verde' },
      { id: 'une', e: '📐', t: 'UNE-EN 301549', s: 'norma técnica: se presume conforme' }, { id: 'wcag', e: '🌐', t: 'WCAG 2.1 · A y AA', s: 'criterios del contenido web', c: 'amb' },
    ], { titulo: 'Quién y cómo' }),
    fuera: V.tarjetas([
      { id: 'ofi', e: '📄', t: 'Ofimática antigua', s: 'salvo tarea activa' }, { id: 'vid', e: '🎬', t: 'Vídeo anterior' }, { id: 'dir', e: '🔴', t: 'Directos' },
      { id: 'map', e: '🗺️', t: 'Mapas en línea', s: 'con info accesible' }, { id: 'ter', e: '🤝', t: 'De terceros', s: 'ajenos del todo' }, { id: 'int', e: '🔒', t: 'Intranet antigua', s: 'antes 23-9-2019' },
      { id: 'pat', e: '🏺', t: 'Patrimonio', s: 'si no se puede' }, { id: 'arc', e: '🗄️', t: 'Archivos', s: 'sin uso ni edición' }, { id: 'rtv', e: '📻', t: 'Radio y TV públicas', s: 'multimedia' },
    ], { titulo: 'Se quedan fuera' }),
    niveles: V.escalera([
      { id: 'a', e: '🥉', g: '30', t: 'A: mínimo' }, { id: 'aa', e: '🥈', g: '+20', t: 'AA: la referencia', c: 'verde' }, { id: 'aaa', e: '🥇', g: '+28', t: 'AAA: no general', c: 'gris' },
    ], { titulo: 'Se van sumando' }),
    wai: V.tarjetas([
      { id: 'wcag', g: 'WCAG', t: 'contenido web' }, { id: 'atag', g: 'ATAG', t: 'herramientas de autor', c: 'verde' },
      { id: 'uaag', g: 'UAAG', t: 'navegadores y reproductores', c: 'amb' }, { id: 'aria', g: 'ARIA', t: 'aplicaciones interactivas', s: 'aria-live · aria-expanded', c: 'gris' },
    ], { titulo: 'Familia WAI' }),
    nielsen: V.tarjetas([
      { id: 'n1', t: '👀 Ver el estado' }, { id: 'n2', t: '🗣️ Lenguaje real' }, { id: 'n3', t: '↩️ Control y libertad' }, { id: 'n4', t: '🧱 Consistencia' }, { id: 'n5', t: '🚧 Prevenir errores' },
      { id: 'n6', t: '🔎 Reconocer, no recordar' }, { id: 'n7', t: '⚡ Atajos' }, { id: 'n8', t: '🧹 Minimalismo' }, { id: 'n9', t: '🩹 Salir del error' }, { id: 'n10', t: '🛟 Ayuda' },
    ], { cols: 2, titulo: 'Nielsen: 10' }),
    ley: V.tarjetas([
      { id: 'a4', g: 'art. 4', t: 'Modalidades' }, { id: 'a5', g: 'art. 5', t: 'Abiertos y API', c: 'verde' }, { id: 'a6', g: 'art. 6', t: 'Sin exclusivas' },
      { id: 'a7', g: 'art. 7', t: 'Gratis', c: 'verde' }, { id: 'a8', g: 'art. 8', t: 'Condiciones' }, { id: 'a9', g: 'art. 9', t: 'Licencias abiertas' },
      { id: 'a10', g: 'art. 10', t: '20 días', c: 'amb' }, { id: 'a10b', g: '10 bis', t: 'Unidad', c: 'amb' },
    ], { titulo: 'Ley 37/2007' }),
    formatos: V.tarjetas([
      { id: 'csv', g: 'CSV', t: 'tablas simples' }, { id: 'json', g: 'JSON', t: 'APIs, ligero' }, { id: 'xml', g: 'XML', t: 'se puede validar' },
      { id: 'rdf', g: 'RDF', t: 'datos enlazados', c: 'verde' }, { id: 'geo', g: 'GeoJSON', t: 'mapas', c: 'amb' }, { id: 'pdf', g: 'PDF', t: 'público, no siempre reutilizable', c: 'ko' },
    ], { titulo: 'Formatos' }),
    estrellas: V.escalera([
      { id: 's1', e: '⭐', g: '1', t: 'en la web, licencia abierta' }, { id: 's2', e: '⭐', g: '2', t: 'legible por máquina' }, { id: 's3', e: '⭐', g: '3', t: 'formato no propietario' },
      { id: 's4', e: '⭐', g: '4', t: 'usa URI', c: 'verde' }, { id: 's5', e: '⭐', g: '5', t: 'enlaza otros datos', c: 'verde' },
    ], { titulo: 'Cinco estrellas' }),
  };
});
