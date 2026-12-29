// Dibujos del tema 34.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Los doce capítulos del RD 4/2010
  const CAPS = [['I', 'Generales', '1–3'], ['II', 'Principios', '4–7'], ['III', 'Organizativa', '8–9'], ['IV', 'Semántica', '10'], ['V', 'Técnica', '11'], ['VI', 'Servicios comunes', '12'], ['VII', 'Comunicaciones', '13–15'], ['VIII', 'Reutilización', '16–17'], ['IX', 'Firma', '18–20'], ['X', 'Conservación', '21–24'], ['XI', 'Conformidad', '25–28'], ['XII', 'Actualización', '29']];
  const mapa = () => T(400, 30, 'RD 4/2010 · 12 capítulos', 700, 46, { s: 36, c: 'n' }) + CAPS.map(([n, t, a], i) => { const x = 14 + (i % 3) * 262, y = 66 + Math.floor(i / 3) * 140;
    return G('k' + (i + 1), R(x, y, 248, 128, i === 1 || i === 4 ? 'verde' : i === 9 ? 'amb' : '', 12) + T(x + 124, y + 30, n, 220, 44, { s: 36, c: 'gordo', f: 'Lit' }) + T(x + 124, y + 72, t, 232, 40, { s: 28, c: 'n' }) + T(x + 124, y + 108, 'art. ' + a, 220, 34, { s: 26, c: 'suave' })); }).join('');

  return {
    mapa,
    // --- Teatro ---
    cable: V.teatro('oficina', [
      { id: 'red', r: 'Misma red', x: 400, y: 150, c: 'verde' }, { id: 'llega', r: 'El dato llega', x: 400, y: 240, c: 'gris' },
      { id: 'dt', r: 'Técnica ✔', x: 140, y: 150, c: 'verde' }, { id: 'ds', r: 'Semántica ✘', x: 680, w: 244, y: 150, c: 'ko' }, { id: 'ds2', r: 'Semántica ✔', x: 680, w: 244, y: 150, c: 'verde' }, { id: 'dor', r: 'Organizativa', x: 300, y: 340, c: 'azul' },
      { id: 'a', q: 'funcionaria', x: 110, t: 'Ayuntamiento' }, { id: 'b', q: 'funcionario', x: 690, t: 'Ministerio' },
      { id: 'so', o: 'sobre', x: 265, y: 470, z: 1.3 }, { id: 'que', b: '¿Y esto qué es?', x: 620, y: 345 }, { id: 'ya', b: '¡Ahora sí!', x: 620, y: 345 },
    ]),
    gemelos: V.teatro('calle', [
      { id: 'dia', r: '8 de enero de 2010', x: 400, y: 100, c: 'gris' },
      { id: 'r4', r: 'RD 4/2010', x: 160, y: 200, c: 'verde' }, { id: 'r3', r: 'RD 3/2010', x: 440, y: 200 }, { id: 'r311', r: 'RD 311/2022', x: 660, y: 290, c: 'azul' },
      { id: 'ref', r: 'RD 203/2021', x: 160, y: 290 },
      { id: 'eni', q: 'persona', x: 160, txt: 'ENI', t: 'Interoperabilidad' }, { id: 'ens', q: 'persona4', x: 440, txt: 'ENS', t: 'Seguridad' }, { id: 'nue', q: 'alumno', x: 680, txt: 'ENS', t: 'El de ahora' },
    ]),
    puerta: V.teatro('calle', [
      { id: 'art', r: 'art. 1.2', x: 130, y: 130, c: 'gris' }, { id: 'no', r: 'Sin discriminar', x: 500, y: 130, c: 'verde' },
      { id: 'pu', o: 'puerta', x: 420, t: 'Trámite' }, { id: 'fu', q: 'funcionario', x: 620, t: 'La sede' }, { id: 'ciu', q: 'persona2', x: 100, t: 'Ciudadana' },
      { id: 'solo', b: 'Solo con mi navegador', x: 620, y: 345, w: 330 }, { id: 'mio', b: 'Yo uso otro', x: 160, y: 345 },
    ]),
    obra: V.teatro('oficina', [
      { id: 'ini', r: 'Desde el diseño', x: 215, y: 150, c: 'verde' }, { id: 'fin', r: 'Hasta conservar', x: 590, y: 150, c: 'gris' }, { id: 'int', r: 'Cualidad integral', x: 400, y: 250 },
      { id: 'inf', q: 'informatica', x: 100, t: 'Diseña' }, { id: 'pc', o: 'portatil', x: 260, y: 600 }, { id: 'ob', q: 'obrera', x: 480, t: 'Despliega' }, { id: 'ar', q: 'mayor', x: 690, t: 'Conserva' },
      { id: 'luego', b: 'Ya lo conectaré', x: 160, y: 345 },
    ]),
    comparten: V.teatro('campo', [
      { id: 'multi', r: 'Multilateral', x: 400, y: 120, c: 'verde' }, { id: 'com', r: 'Una plataforma común', x: 400, y: 220 },
      { id: 'c1', q: 'persona', x: 80, t: 'Una' }, { id: 'c2', q: 'persona3', x: 220, t: 'Otra' }, { id: 'sv', o: 'servidor', x: 520, t: 'Común' }, { id: 'c3', q: 'diputada', x: 700, t: 'Tercera' },
      { id: 'yo', b: '¡Yo hago el mío!', x: 110, y: 345 }, { id: 'va', b: '¡Compartimos!', x: 660, y: 345 },
    ]),
    servicio: V.teatro('oficina', [
      { id: 'cond', r: 'Publica condiciones', x: 230, y: 150, c: 'verde' }, { id: 'red', r: 'Red común', x: 620, y: 150 }, { id: 'nodo', r: 'Nodo', x: 420, y: 250, w: 150, c: 'azul' },
      { id: 'da', q: 'funcionaria', x: 110, t: 'Ofrece' }, { id: 'pap', o: 'papel', x: 245, y: 500, z: 1.2 }, { id: 'mid', q: 'informatica', x: 420, t: 'Gestiona' }, { id: 'pi', q: 'diputado', x: 690, t: 'Consulta' },
      { id: 'ped', b: '¿Puedo consultar?', x: 620, y: 345 }, { id: 'ok', b: 'Lee las condiciones', x: 180, y: 345, w: 300 },
    ]),
    peaje: V.teatro('calle', [
      { id: 'pub', r: 'a) Público y asequible', x: 200, w: 370, y: 130, c: 'verde' }, { id: 'pat', r: 'b) Sin pagar patente', x: 600, w: 360, y: 130, c: 'verde' }, { id: 'no', r: 'No es abierto', x: 400, y: 240, c: 'ko' },
      { id: 'yo', q: 'alumno', x: 90, t: 'Quiere usarlo' }, { id: 'fmt', o: 'papel', x: 330, y: 500, z: 1.4, t: 'Formato' }, { id: 'du', q: 'presidente', x: 660, t: 'Titular' },
      { id: 'gr', b: 'Se descarga gratis', x: 160, y: 345, w: 300 }, { id: 'paga', b: 'Para usarlo, ¡paga!', x: 620, y: 345, w: 300 },
    ]),
    hora: V.teatro('oficina', [
      { id: 'hof', r: 'Hora oficial', x: 560, y: 130, c: 'verde' }, { id: 'mal', r: 'Plazos en el aire', x: 200, y: 130, c: 'ko' },
      { id: 'reg', q: 'funcionaria', x: 120, t: 'Registro' }, { id: 'pc', o: 'servidor', x: 280, t: 'Sistema' }, { id: 'ma', q: 'policia', ropa: '#1f3a68', x: 660, t: 'Obs. Armada' },
      { id: 'rl', e: '🕰️', x: 420, y: 420, s: 110 }, { id: 'hh', b: '¿Qué hora es?', x: 160, y: 345 }, { id: 'toma', b: 'La oficial', x: 640, y: 345 },
    ]),
    cesion: V.teatro('oficina', [
      { id: 'gr', r: 'Sin pagar', x: 180, y: 130, c: 'verde' }, { id: 'sc', r: 'Sin convenio', x: 540, y: 130, c: 'verde' }, { id: 'res', r: 'Sin soporte obligado', x: 400, y: 235, c: 'gris' },
      { id: 'app', o: 'portatil', x: 250, y: 520 },
      { id: 'dip', q: 'diputada', x: 120, t: 'Diputación' }, { id: 'ay', q: 'mayor', x: 680, t: 'Ayuntamiento' },
      { id: 'toma', b: 'Toma, tal cual', x: 160, y: 345 }, { id: 'arr', b: '¿Y si falla?', x: 640, y: 345 },
    ]),
    firma: V.teatro('sala', [
      { id: 'marco', r: 'Política marco: AGE', x: 210, y: 130, c: 'verde' }, { id: 'sg', r: 'Autoriza: SGAD', x: 610, y: 130 }, { id: 'val', r: 'Según su firma', x: 400, y: 245, c: 'azul' },
      { id: 'org', q: 'funcionario', x: 100, t: 'Organismo' }, { id: 'jf', q: 'jueza', x: 320, t: 'SGAD' }, { id: 'rec', q: 'persona3', x: 670, t: 'Recibe' }, { id: 'doc', o: 'papel', x: 200, y: 500, z: 1.2 },
      { id: 'otra', b: 'Quiero otra', x: 110, y: 345 }, { id: 'just', b: 'Justifícalo', x: 320, y: 345 },
    ]),
    escaner: V.teatro('oficina', [
      { id: 'ppp', r: '200 ppp mínimo', x: 610, w: 300, y: 130, c: 'verde' }, { id: 'fiel', r: 'Imagen fiel e íntegra', x: 205, w: 360, y: 130 }, { id: 'meta', r: 'Metadatos', x: 400, y: 240, c: 'azul' },
      { id: 'yo', q: 'alumno', x: 90, t: 'Escanea' }, { id: 'hoja', o: 'papel', x: 240, y: 500, z: 1.4, t: 'Papel' }, { id: 'pc', o: 'portatil', x: 480, y: 530 }, { id: 'ar', q: 'profesora', x: 690, t: 'Archivo' },
      { id: 'ya', b: '¡Ya está!', x: 100, y: 345 }, { id: 'aun', b: 'No tan deprisa', x: 660, y: 345 },
    ]),
    // --- Esquemas ---
    dims: V.columnas([
      { id: 'org', t: 'Organizativa', l: [{ id: 'o1', t: 'Colaborar' }, { id: 'o2', t: 'arts. 8 y 9' }] },
      { id: 'sem', t: 'Semántica', c: 'amb', l: [{ id: 's1', t: 'Entender el dato' }, { id: 's2', t: 'art. 10' }] },
      { id: 'tec', t: 'Técnica', c: 'verde', l: [{ id: 't1', t: 'Conectar' }, { id: 't2', t: 'art. 11' }] },
    ]),
    inventarios: V.red([
      { id: 'pro', x: 200, y: 130, e: '📋', t: 'Procedimientos y servicios', w: 330, h: 150 }, { id: 'sia', x: 600, y: 130, t: 'SIA', c: 'verde', w: 240, h: 120 },
      { id: 'ofi', x: 200, y: 400, e: '🏢', t: 'Órganos y oficinas', w: 330, h: 150 }, { id: 'dir', x: 600, y: 400, t: 'DIR3', c: 'amb', w: 240, h: 120 },
      { id: 'cod', x: 600, y: 560, t: 'código único', c: 'gris', w: 270, h: 80 },
    ], [{ id: 'l1', a: 'pro', b: 'sia', flecha: true }, { id: 'l2', a: 'ofi', b: 'dir', flecha: true }]),
    modelos: V.tarjetas([
      { id: 'com', e: '🧩', t: 'Modelos comunes', g: 'preferente' },
      { id: 'mat', e: '📌', t: 'Modelos de cada materia', g: 'obligatorio', c: 'amb' },
      { id: 'cis', e: '📚', t: 'Centro de Interoperabilidad Semántica', c: 'verde' },
      { id: 'est', e: '📊', t: 'Ley 12/1989', s: 'Estadística', c: 'gris' },
    ], { titulo: 'Activos semánticos' }),
    estandares: V.pasos([
      { id: 'e1', e: '🔓', t: 'Estándar abierto', s: 'como mínimo', c: 'verde' },
      { id: 'e2', e: '👥', t: 'Uso generalizado', s: 'complemento' },
      { id: 'e3', e: '⚠️', t: 'No abierto en exclusiva', s: 'solo si no hay abierto', c: 'amb' },
    ], { titulo: 'art. 11' }),
    lidifival: V.letras([
      { id: 'li', g: 'LI', t: 'Licencias · 16' }, { id: 'di', g: 'DI', t: 'Directorio · 17' }, { id: 'fi', g: 'FI', t: 'Firma · 18' },
      { id: 'x19', g: '19', t: 'Suprimido' }, { id: 'vl', g: 'VAL', t: 'Validación · 20' },
    ], { titulo: 'LI-DI-FI-VAL' }),
    ciclo: V.pasos([
      { id: 'p1', e: '🏷️', t: 'Nace', s: 'identificador y metadatos' },
      { id: 'p2', e: '🗂️', t: 'Se ordena', s: 'índice electrónico firmado' },
      { id: 'p3', e: '🔎', t: 'Se consulta', s: 'completo y en línea' },
      { id: 'p4', e: '🏛️', t: 'Se conserva', s: 'repositorios', c: 'verde' },
      { id: 'p5', e: '🗑️', t: 'Se elimina', s: 'si toca, con registro', c: 'amb' },
    ], { titulo: 'art. 21' }),
    conforme: V.tarjetas([
      { id: 'c25', g: '25', t: 'Sedes y registros' }, { id: 'c26', g: '26', t: 'Ciclo de vida' },
      { id: 'c27', g: '27', t: 'Control: cada órgano' }, { id: 'c28', g: '28', t: 'Declaración en la sede', c: 'verde' },
      { id: 'c29', g: '29', t: 'Actualización permanente', c: 'amb' },
    ], { titulo: 'Arts. 25 a 29' }),
    nti: V.tarjetas([
      { id: 'n1', e: '📄', t: 'Documentos y archivo' }, { id: 'n2', e: '🖨️', t: 'Digitalizar y copiar' }, { id: 'n3', e: '✍️', t: 'Firma' },
      { id: 'n4', e: '🔁', t: 'Datos' }, { id: 'n5', e: '🌐', t: 'Estándares y redes' }, { id: 'n6', e: '♻️', t: 'Reutilizar y registros' },
    ], { titulo: '23 normas técnicas' }),
  };
});
