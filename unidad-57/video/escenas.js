// Dibujos del tema 57.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Modelo en V: desarrollo a la izquierda, pruebas a la derecha
  const uve = () => {
    const c = (id, x, y, t, col) => G(id, R(x, y, 290, 88, col, 14) + T(x + 145, y + 44, t, 270, 80, { s: 34, c: 'n' }));
    const l = (id, x1, x2, y) => G(id, `<path class="hilo" d="M${x1} ${y} H${x2}"/>`);
    return T(400, 40, 'Modelo en V', 700, 46, { s: 38, c: 'n' })
      + l('l1', 304, 496, 134) + l('l2', 334, 466, 264) + l('l3', 364, 436, 394) + l('l4', 394, 406, 524)
      + c('req', 14, 90, 'Requisitos', '') + c('ac', 496, 90, 'Aceptación', 'verde')
      + c('ds', 44, 220, 'Diseño del sistema', '') + c('sis', 466, 220, 'Del sistema', 'verde')
      + c('dm', 74, 350, 'Diseño de módulos', '') + c('int', 436, 350, 'Integración', 'verde')
      + c('cod', 104, 480, 'Codificación', '') + c('uni', 406, 480, 'Unitarias', 'verde');
  };

  return {
    uve,
    // --- Teatro ---
    fiesta: V.teatro('oficina', [
      { id: 'pct', r: '100 %', x: 230, y: 190, c: 'verde' },
      { id: 'dev', q: 'informatica', x: 150, t: 'Programadora' }, { id: 'pc', o: 'portatil', x: 320 }, { id: 'usr', q: 'persona3', x: 650, t: 'Usuaria' },
      { id: 'bug', e: '🐞', x: 480, y: 560, s: 90 },
      { id: 'b1', b: '¡Todo probado!', x: 150, y: 345 }, { id: 'b2', b: '¡Pues falla!', x: 650, y: 345 },
    ]),
    otan: V.teatro('sala', [
      { id: 'cri', r: 'crisis del software', x: 230, y: 180, c: 'ko' }, { id: 'an', r: '1968 · OTAN', x: 600, y: 180 }, { id: 'met', r: 'con método', x: 640, y: 295, c: 'verde' },
      { id: 'j1', q: 'funcionario', x: 110 }, { id: 'pc', o: 'portatil', x: 250 }, { id: 'j2', q: 'funcionaria', x: 390 }, { id: 'j3', q: 'mayor', x: 640 },
      { id: 'b1', b: 'Tarde y caro', x: 110, y: 345 }, { id: 'b2', b: '¡Y falla!', x: 390, y: 345 },
    ]),
    obra: V.teatro('campo', [
      { id: 'fam', q: 'persona2', x: 100, t: 'Familia' }, { id: 'ob', q: 'obrera', x: 270 }, { id: 'ca', o: 'casa', x: 590, z: 1.3 },
      { id: 'pl', o: 'papel', x: 400, y: 560 }, { id: 'go', e: '💧', x: 650, y: 420, s: 70 },
      { id: 'b1', b: 'Queremos casa', x: 110, y: 345 },
    ]),
    sisop: V.teatro('oficina', [
      { id: 'ent', r: 'cambió el entorno', x: 560, y: 190 },
      { id: 'usr', q: 'persona', x: 170, t: 'Usuario' }, { id: 'app', o: 'portatil', x: 340, t: 'App de citas' }, { id: 'so', e: '💿', x: 640, y: 540, s: 110, t: 'Sistema nuevo' },
      { id: 'b1', b: 'Ya no abre', x: 170, y: 345 },
    ]),
    banco: V.teatro('oficina', [
      { id: 'ent', r: 'cambió el entorno', x: 560, y: 190 },
      { id: 'usr', q: 'informatica', x: 170, t: 'Programadora' }, { id: 'app', o: 'portatil', x: 350, t: 'Tu código' }, { id: 'so', e: '🏦', x: 640, y: 540, s: 120, t: 'API del banco' },
    ]),
    cascada: V.teatro('oficina', [
      { id: 'an', r: 'Royce · 1970', x: 190, y: 180 }, { id: 'fa', r: 'una tras otra', x: 600, y: 180, c: 'gris' },
      { id: 'd1', q: 'funcionario', x: 110, t: 'Requisitos' }, { id: 'd2', q: 'informatica', x: 390, t: 'Programa' }, { id: 'cli', q: 'persona4', x: 680, t: 'Cliente' },
      { id: 'doc', o: 'papel', x: 210, y: 520 },
      { id: 'b1', b: '¡No era esto!', x: 680, y: 345 },
    ]),
    incr: V.teatro('sala', [
      { id: 'coc', q: 'persona3', x: 90, t: 'Cocina' },
      { id: 'p1', e: '🍝', x: 235, y: 530, t: 'Registro' }, { id: 'p2', e: '🥗', x: 385, y: 530, t: 'Informes' }, { id: 'p3', e: '🍰', x: 565, y: 530, t: 'Estadísticas' },
      { id: 'cli', q: 'persona', x: 720, t: 'Cliente' },
      { id: 'inc', r: 'incremental', x: 400, y: 190, c: 'verde' },
    ]),
    proto: V.teatro('oficina', [
      { id: 't1', r: 'exploratorio', x: 180, y: 180 }, { id: 't2', r: 'desechable', x: 410, y: 295, c: 'gris' }, { id: 't3', r: 'evolutivo', x: 640, y: 180, c: 'verde' },
      { id: 'cli', q: 'persona3', x: 160, t: 'Clienta' }, { id: 'mv', o: 'movil', x: 380, z: 1.2, t: 'Prototipo' }, { id: 'dev', q: 'funcionario', x: 600 },
      { id: 'b1', b: 'No sé explicarlo', x: 160, y: 345, w: 300 }, { id: 'b2', b: '¡Así sí!', x: 160, y: 345 },
    ]),
    firma: V.teatro('sala', [
      { id: 'an', r: '2001', x: 180, y: 180 }, { id: 'n17', r: '17 firmantes', x: 560, y: 180, c: 'verde' }, { id: 'val', r: '4 valores', x: 220, y: 295, c: 'gris' }, { id: 'pri', r: '12 principios', x: 570, y: 295, c: 'gris' },
      { id: 'm1', q: 'mayor', x: 110 }, { id: 'm2', q: 'persona2', x: 240 }, { id: 'me', o: 'mesa', x: 420, w: 130 }, { id: 'doc', o: 'papel', x: 420, y: 510 }, { id: 'm3', q: 'persona', x: 660 },
    ]),
    cambio: V.teatro('oficina', [
      { id: 'av', r: 'ya muy avanzado', x: 400, y: 190, c: 'gris' },
      { id: 'cli', q: 'persona4', x: 130, t: 'Cliente' }, { id: 'dev', q: 'informatica', x: 610, t: 'Equipo' },
      { id: 'doc', o: 'papel', x: 230, y: 520 },
      { id: 'b1', b: 'Cambiad esto', x: 130, y: 345 }, { id: 'b2', b: '¡Bienvenido!', x: 610, y: 345 },
    ]),
    scrum: V.teatro('oficina', [
      { id: 'n10', r: '10 o menos', x: 400, y: 170, c: 'gris' }, { id: 'que', r: 'el qué', x: 130, y: 295 }, { id: 'como', r: 'el proceso', x: 400, y: 295 }, { id: 'hac', r: 'lo crean', x: 670, y: 295, c: 'verde' },
      { id: 'po', q: 'persona3', x: 130, t: 'Product Owner' }, { id: 'sm', q: 'funcionario', x: 400, t: 'Scrum Master' }, { id: 'dv', q: 'informatica', x: 670, t: 'Developers' },
    ]),
    jefe: V.teatro('oficina', [
      { id: 'aut', r: 'autogestión', x: 500, y: 190, c: 'verde' },
      { id: 'dir', q: 'persona4', x: 130, t: 'Directivo' }, { id: 'sm', q: 'funcionario', x: 390, t: 'Scrum Master' }, { id: 'dv', q: 'informatica', x: 660, t: 'Developers' },
      { id: 'b1', b: 'Que reparta él', x: 130, y: 345 }, { id: 'b2', b: 'Nos organizamos', x: 640, y: 345, w: 300 },
    ]),
    review: V.teatro('sala', [
      { id: 'rv', r: 'Review: producto', x: 210, y: 180, c: 'verde' }, { id: 'rt', r: 'Retro: cómo', x: 620, y: 180 },
      { id: 'dv', q: 'informatica', x: 100, t: 'Developers' }, { id: 'app', o: 'portatil', x: 260 }, { id: 'sh', q: 'mayor', x: 420, t: 'Stakeholder' }, { id: 'po', q: 'persona3', x: 680, t: 'Owner' },
      { id: 'b1', b: 'Cambiad esto', x: 420, y: 345 }, { id: 'b2', b: 'Vamos lentos', x: 110, y: 345 },
    ]),
    pareja: V.teatro('oficina', [
      { id: 'xp', r: 'XP · 1999', x: 650, y: 300, c: 'gris' }, { id: 'ro', r: 'rojo', x: 150, y: 180, c: 'ko' }, { id: 've', r: 'verde', x: 360, y: 180, c: 'verde' }, { id: 're', r: 'refactorizar', x: 620, y: 180, c: 'azul' },
      { id: 'dr', q: 'funcionario', x: 130, t: 'Driver' }, { id: 'me', o: 'mesa', x: 300, w: 120 }, { id: 'pc', o: 'portatil', x: 300, y: 512 }, { id: 'nav', q: 'informatica', x: 470, t: 'Navigator' },
    ]),
    coche: V.teatro('calle', [
      { id: 'u', r: '1 unitarias', x: 200, y: 180 }, { id: 'i', r: '2 integración', x: 590, y: 180 }, { id: 's', r: '3 sistema', x: 200, y: 270 }, { id: 'a', r: '4 aceptación', x: 590, y: 270, c: 'verde' },
      { id: 'me', q: 'obrera', x: 100, t: 'Mecánica' }, { id: 'pz', e: '⚙️', x: 230, y: 590, s: 80 }, { id: 'car', e: '🚗', x: 430, y: 600, s: 190 }, { id: 'du', q: 'persona', x: 690, t: 'Dueño' },
      { id: 'b1', b: '¡Me vale!', x: 690, y: 370 },
    ]),
    cajas: V.teatro('oficina', [
      { id: 'r1', r: 'mira el código', x: 210, y: 180 }, { id: 'r2', r: 'entra y sale', x: 590, y: 180, c: 'gris' },
      { id: 'bl', q: 'informatica', x: 140, t: 'Caja blanca' }, { id: 'cod', o: 'papel', x: 290, y: 520, t: 'código' }, { id: 'ng', q: 'persona3', x: 530, t: 'Caja negra' }, { id: 'mv', o: 'movil', x: 680, y: 560 },
    ]),
    regre: V.teatro('oficina', [
      { id: 'rg', r: 'repetir pruebas', x: 400, y: 190, c: 'verde' },
      { id: 'dev', q: 'informatica', x: 150, t: 'Programadora' }, { id: 'mod', e: '🔧', x: 320, y: 560, s: 90, t: 'Pagos' }, { id: 'otro', e: '🧾', x: 490, y: 560, s: 90, t: 'Recibos' }, { id: 'usr', q: 'persona', x: 670 },
      { id: 'b1', b: 'Arreglé pagos', x: 150, y: 345 }, { id: 'b2', b: '¿Y los recibos?', x: 660, y: 345, w: 290 },
    ]),
    tren: V.teatro('campo', [
      { id: 'sin', r: 'sin conexión', x: 520, y: 190, c: 'ko' }, { id: 'tod', r: 'copia completa', x: 190, y: 190, c: 'verde' },
      { id: 'al', q: 'alumno', x: 130, t: 'Tú' }, { id: 'pc', o: 'portatil', x: 300 }, { id: 'mu', o: 'muro', x: 500 }, { id: 'sv', o: 'servidor', x: 690, t: 'Servidor' },
      { id: 'b1', b: 'Guardo igual', x: 130, y: 345 },
    ]),
    remoto: V.teatro('oficina', [
      { id: 'ab', r: 'ahead 1 · behind 1', x: 580, y: 180 }, { id: 'rc', r: 'rechazado', x: 180, y: 180, c: 'ko' },
      { id: 'ana', q: 'persona2', x: 110, t: 'Ana' }, { id: 'srv', o: 'servidor', x: 400, t: 'origin' }, { id: 'lu', q: 'persona', x: 690, t: 'Luis' },
      { id: 's1', o: 'sobre', x: 200, y: 520 }, { id: 's2', o: 'sobre', x: 600, y: 520 },
      { id: 'b1', b: '¡Subido!', x: 110, y: 345 }, { id: 'b2', b: '¿Y ahora?', x: 690, y: 345 },
    ]),
    pr: V.teatro('oficina', [
      { id: 'prq', r: 'pull request', x: 210, y: 180 }, { id: 'ok', r: 'CI en verde', x: 600, y: 180, c: 'verde' },
      { id: 'dev', q: 'informatica', x: 120, t: 'Autora' }, { id: 'mn', e: '🔒', x: 400, y: 450, s: 90, t: 'main protegida' }, { id: 'rv', q: 'funcionaria', x: 690, t: 'Revisora' },
      { id: 'doc', o: 'papel', x: 210, y: 560 },
      { id: 'b1', b: 'Lo propongo', x: 120, y: 345 }, { id: 'b2', b: 'La reviso', x: 690, y: 345 },
    ]),
    boton: V.teatro('oficina', [
      { id: 'ent', r: 'entrega continua', x: 220, y: 180 }, { id: 'des', r: 'despliegue continuo', x: 590, y: 295, c: 'verde' },
      { id: 'res', q: 'persona4', x: 130, t: 'Responsable' }, { id: 'paq', e: '📦', x: 310, y: 560, s: 100, t: 'Paquete' }, { id: 'sv', o: 'servidor', x: 680, t: 'Producción' },
      { id: 'b1', b: 'Ahora sí', x: 130, y: 345 },
    ]),
    sla: V.teatro('sala', [
      { id: 'sli', r: 'SLI: se mide', x: 600, y: 180, c: 'azul' }, { id: 'slo', r: 'SLO: la meta', x: 600, y: 295 }, { id: 'sla', r: 'SLA: acuerdo', x: 200, y: 180, c: 'verde' },
      { id: 'cli', q: 'persona3', x: 130, t: 'Cliente' }, { id: 'doc', o: 'papel', x: 290, y: 540 }, { id: 'eq', q: 'funcionario', x: 450, t: 'Equipo' },
      { id: 'b1', b: '¿Y si fallas?', x: 130, y: 345 },
    ]),
    gen: V.teatro('oficina', [
      { id: 'fu', r: 'fuente de verdad', x: 250, y: 190, c: 'verde' },
      { id: 'd1', q: 'funcionario', x: 90 }, { id: 'con', o: 'papel', x: 240, y: 540, z: 1.2, t: 'api.yaml' }, { id: 'fl', e: '➡️', x: 370, y: 510, s: 70 }, { id: 'cli', e: '📄', x: 500, y: 540, s: 100, t: 'cliente' }, { id: 'd2', q: 'informatica', x: 690 },
      { id: 'b1', b: 'Lo edito a mano', x: 660, y: 345, w: 280 }, { id: 'b2', b: '¡Se perderá!', x: 90, y: 345 },
    ]),
    // --- Esquemas ---
    fases: V.pasos([
      { id: 'an', e: '🔎', t: 'Análisis' }, { id: 'di', e: '📐', t: 'Diseño' }, { id: 'im', e: '💻', t: 'Implementación' },
      { id: 'pr', e: '🧪', t: 'Pruebas' }, { id: 'de', e: '🚚', t: 'Despliegue' }, { id: 'ma', e: '🔧', t: 'Mantenimiento', c: 'verde' },
    ]),
    mant: V.tarjetas([
      { id: 'cor', e: '🐞', t: 'Correctivo', s: 'un fallo' }, { id: 'ada', e: '🌍', t: 'Adaptativo', s: 'cambio externo' },
      { id: 'per', e: '✨', t: 'Perfectivo', s: 'una mejora' }, { id: 'pre', e: '🛡️', t: 'Preventivo', s: 'riesgo futuro', c: 'verde' },
    ], { titulo: '¿Qué lo dispara?', cols: 2 }),
    iso: V.barras([{ id: 'v11', v: .889, g: '8', t: 'edición 2011' }, { id: 'v23', v: 1, g: '9', t: 'edición 2023', c: 'verde' }], { titulo: 'ISO/IEC 25010' }),
    espiral: V.tarjetas([
      { id: 'o', g: 'O', t: 'Objetivos' }, { id: 'r', g: 'R', t: 'Riesgos', c: 'ko' },
      { id: 'p', g: 'P', t: 'Planificar' }, { id: 'i', g: 'I', t: 'Ingeniería' },
    ], { titulo: 'Espiral · Boehm 1986', cols: 2 }),
    rr: V.tarjetas([
      { id: 'rup', g: '4 · 9', t: 'RUP', s: 'fases y disciplinas' }, { id: 'rad', g: '60–90', t: 'RAD', s: 'días', c: 'verde' },
    ], { cols: 2 }),
    metrica: V.arbol({ id: 'raiz', t: 'Métrica v3' }, [
      { id: 'psi', t: 'PSI', c: 'amb', l: [{ id: 'p1', t: 'planificar' }] },
      { id: 'dsi', t: 'DSI', c: 'verde', l: [{ id: 'd1', t: 'desarrollar' }] },
      { id: 'msi', t: 'MSI', c: 'gris', l: [{ id: 'm1', t: 'mantener' }] },
    ]),
    inter: V.tarjetas([
      { id: 'ges', e: '🗂️', t: 'Gestión de proyectos' }, { id: 'seg', e: '🔐', t: 'Seguridad' },
      { id: 'cal', e: '✅', t: 'Aseguramiento de la calidad' }, { id: 'cfg', e: '⚙️', t: 'Gestión de la configuración' },
    ], { titulo: 'Cuatro interfaces', cols: 2 }),
    dsi: V.pasos([
      { id: 'evs', t: 'EVS · viabilidad' }, { id: 'asi', t: 'ASI · análisis' }, { id: 'dis', t: 'DSI · diseño' },
      { id: 'csi', t: 'CSI · construcción', c: 'amb' }, { id: 'ias', t: 'IAS · implantación', c: 'verde' },
    ], { titulo: 'Dentro del DSI' }),
    dsip: V.columnas([
      { id: 'csi', t: 'CSI', c: 'amb', l: [{ id: 'u', t: 'unitarias' }, { id: 'i', t: 'integración' }, { id: 's', t: 'del sistema' }] },
      { id: 'ias', t: 'IAS', c: 'verde', l: [{ id: 'im', t: 'implantación' }, { id: 'ac', t: 'aceptación' }] },
    ], { titulo: 'Las pruebas' }),
    valores: V.tabla(['Más valor', 'que'], [
      { id: 'v1', c: ['Individuos e interacciones', 'procesos y herramientas'] },
      { id: 'v2', c: ['Software funcionando', 'documentación extensiva'] },
      { id: 'v3', c: ['Colaboración con el cliente', 'negociación del contrato'] },
      { id: 'v4', c: ['Respuesta ante el cambio', 'seguir un plan'] },
    ], { titulo: 'Manifiesto Ágil' }),
    artef: V.tarjetas([
      { id: 'pb', t: '📋 Product Backlog', s: 'Product Goal' }, { id: 'sb', t: '🎯 Sprint Backlog', s: 'Sprint Goal' },
      { id: 'inc', t: '📦 Incremento', s: 'Definition of Done', c: 'verde' },
    ], { titulo: 'Tres artefactos', cols: 1 }),
    eventos: V.tabla(['Evento', 'Máximo en 1 mes'], [
      { id: 'pl', c: ['Planning', '8 horas'] }, { id: 'da', c: ['Daily', '15 min'] },
      { id: 're', c: ['Review', '4 horas'] }, { id: 'rt', c: ['Retrospective', '3 horas'] },
    ], { titulo: 'Dentro del Sprint' }),
    velo: V.barras([
      { id: 's1', v: .889, g: '16', t: 'Sprint 1' }, { id: 's2', v: 1, g: '18', t: 'Sprint 2' }, { id: 's3', v: .778, g: '14', t: 'Sprint 3' },
      { id: 'med', v: .889, g: '16', t: 'media', c: 'verde' },
    ], { titulo: 'Velocidad' }),
    cinco: V.grande([{ id: 'pen', g: '80', t: 'puntos pendientes' }, { id: 'res', g: '80 / 16 = 5', t: 'Sprints' }]),
    tablero: V.columnas([
      { id: 'h', t: 'Por hacer', c: 'gris', l: [{ id: 'd', t: 'Tarea D' }] },
      { id: 'p', t: 'En curso', c: 'amb', l: [{ id: 'b', t: 'Tarea B' }, { id: 'c', t: 'Tarea C' }, { id: 'wip', t: 'límite WIP', c: 'ko' }] },
      { id: 'ok', t: 'Hecho', c: 'verde', l: [{ id: 'a', t: 'Tarea A' }] },
    ], { titulo: 'Kanban' }),
    lead: V.linea([
      { id: 'd1', f: 'Día 1', t: 'se pide' }, { id: 'd3', f: 'Día 3', t: 'se empieza' }, { id: 'd5', f: 'Día 5', t: 'se entrega' },
      { id: 'lt', f: '4 días', t: 'lead time', c: 'verde' }, { id: 'ct', f: '2 días', t: 'cycle time', c: 'amb' },
    ]),
    lead2: V.linea([
      { id: 'd1', f: 'Día 10', t: 'se pide' }, { id: 'd3', f: 'Día 14', t: 'se empieza' }, { id: 'd5', f: 'Día 17', t: 'se entrega' },
      { id: 'lt', f: '7 días', t: 'lead time', c: 'verde' }, { id: 'ct', f: '3 días', t: 'cycle time', c: 'amb' },
    ]),
    crystal: V.tarjetas([
      { id: 'cl', g: '6', t: 'Clear', c: 'claro' }, { id: 'ye', g: '20', t: 'Yellow', c: 'amb' },
      { id: 'or', g: '50', t: 'Orange', c: 'amb' }, { id: 're', g: '100', t: 'Red', c: 'ko' },
    ], { titulo: 'Crystal: personas', cols: 2 }),
    estdin: V.columnas([
      { id: 'es', t: 'Estáticas', c: 'amb', l: [{ id: 'e1', t: 'sin ejecutar' }, { id: 'e2', t: 'revisiones' }, { id: 'e3', t: 'SAST' }] },
      { id: 'di', t: 'Dinámicas', c: 'verde', l: [{ id: 'd1', t: 'ejecutando' }, { id: 'd2', t: 'rendimiento' }, { id: 'd3', t: 'DAST' }] },
    ]),
    edades: V.tarjetas([
      { id: 'p1', g: '10', t: 'no vale', c: 'ko' }, { id: 'p2', g: '40', t: 'vale', c: 'verde' }, { id: 'p3', g: '80', t: 'no vale', c: 'ko' },
      { id: 'l1', g: '17', t: 'no vale', c: 'ko' }, { id: 'l2', g: '18', t: 'vale', c: 'verde' }, { id: 'l3', g: '65', t: 'vale', c: 'verde' }, { id: 'l4', g: '66', t: 'no vale', c: 'ko' },
    ], { titulo: 'Edad: de 18 a 65', cols: 3 }),
    herr: V.tarjetas([
      { id: 'ju', t: 'JUnit', s: 'unitarias' }, { id: 'mo', t: 'Mockito', s: 'dobles' },
      { id: 'se', t: 'Selenium', s: 'navegador' }, { id: 'jm', t: 'JMeter', s: 'carga y estrés', c: 'amb' },
      { id: 'cu', t: 'Cucumber', s: 'BDD' }, { id: 'so', t: 'SonarQube', s: 'calidad del código' },
    ], { titulo: 'Cada herramienta', cols: 2 }),
    gherkin: V.codigo([
      { id: 'g1', x: 'Dado que he iniciado sesión' }, { id: 'g2', x: 'Cuando adjunto un PDF' }, { id: 'g3', x: 'Entonces recibo un registro', c: 'verde' },
    ], { titulo: 'BDD en Gherkin' }),
    cvs: V.columnas([
      { id: 'cen', t: 'Centralizado', c: 'amb', l: [{ id: 'c1', t: 'SVN, CVS' }, { id: 'c2', t: 'historial en el servidor' }] },
      { id: 'dis', t: 'Distribuido', c: 'verde', l: [{ id: 'g1', t: 'Git, Mercurial' }, { id: 'g2', t: 'historial en cada copia' }] },
    ]),
    zonas: V.red([
      { id: 'wt', x: 140, y: 190, w: 230, e: '✏️', t: 'Árbol' }, { id: 'ix', x: 660, y: 190, w: 230, e: '🧺', t: 'Índice', c: 'amb' },
      { id: 'lo', x: 660, y: 500, w: 230, e: '🗄️', t: 'Local', c: 'verde' }, { id: 'rm', x: 140, y: 500, w: 230, e: '☁️', t: 'Remoto', c: 'gris' },
    ], [{ id: 'add', a: 'wt', b: 'ix', t: 'add', flecha: true }, { id: 'com', a: 'ix', b: 'lo', t: 'commit', flecha: true }, { id: 'pus', a: 'lo', b: 'rm', t: 'push', flecha: true }], { titulo: 'Las zonas de Git' }),
    objetos: V.tarjetas([
      { id: 'bl', e: '📄', t: 'blob', s: 'contenido' }, { id: 'tr', e: '📁', t: 'tree', s: 'directorio' },
      { id: 'co', e: '📸', t: 'commit', s: 'instantánea' }, { id: 'tg', e: '🏷️', t: 'tag', s: 'versión' },
    ], { titulo: 'Cuatro objetos', cols: 2 }),
    rama: V.red([
      { id: 'c1', x: 130, y: 480, t: 'commit 1', c: 'gris' }, { id: 'c2', x: 400, y: 480, t: 'commit 2', c: 'gris' }, { id: 'c3', x: 670, y: 480, t: 'commit 3' },
      { id: 'main', x: 670, y: 310, t: 'main', c: 'verde' }, { id: 'head', x: 670, y: 150, t: 'HEAD', c: 'amb' },
    ], [{ id: 'e1', a: 'c2', b: 'c1', flecha: true }, { id: 'e2', a: 'c3', b: 'c2', flecha: true }, { id: 'em', a: 'main', b: 'c3', flecha: true }, { id: 'eh', a: 'head', b: 'main', flecha: true }]),
    fusion: V.red([
      { id: 'base', x: 110, y: 340, w: 170, t: 'base', c: 'gris' }, { id: 'mn', x: 400, y: 180, w: 180, t: 'main', c: 'verde' }, { id: 'of', x: 400, y: 500, w: 180, t: 'oferta', c: 'amb' }, { id: 'mg', x: 690, y: 340, w: 190, t: 'fusión' },
      { id: 'dos', x: 690, y: 500, w: 200, t: '2 padres', c: 'claro' },
    ], [{ id: 'e1', a: 'base', b: 'mn' }, { id: 'e2', a: 'base', b: 'of' }, { id: 'e3', a: 'mn', b: 'mg', flecha: true }, { id: 'e4', a: 'of', b: 'mg', flecha: true }], { titulo: 'git merge' }),
    ff: V.red([
      { id: 'c1', x: 140, y: 400, t: 'commit 1', c: 'gris' }, { id: 'c2', x: 400, y: 400, t: 'commit 2', c: 'amb' }, { id: 'c3', x: 660, y: 400, t: 'commit 3', c: 'amb' },
      { id: 'ma', x: 140, y: 230, t: 'main' }, { id: 'mb', x: 660, y: 230, t: 'main', c: 'verde' },
    ], [{ id: 'e1', a: 'c1', b: 'c2' }, { id: 'e2', a: 'c2', b: 'c3' }], { titulo: 'Fast-forward' }),
    conf: V.codigo([
      { id: 'h', x: '<<<<<<< HEAD', c: 'amb' }, { id: 'm', x: 'precio_iva = 14' }, { id: 's', x: '=======', c: 'amb' }, { id: 'o', x: 'oferta = 5' }, { id: 'f', x: '>>>>>>> oferta', c: 'amb' },
    ], { titulo: 'app.py en conflicto' }),
    reb: V.red([
      { id: 'c1', x: 110, y: 360, w: 160, t: 'C1', c: 'gris' }, { id: 'c2', x: 360, y: 360, w: 160, t: 'C2 main', c: 'verde' },
      { id: 'f1', x: 360, y: 180, w: 190, t: 'F1 171be20', c: 'amb' }, { id: 'f2', x: 650, y: 360, w: 210, t: 'F1 de1560c' },
    ], [{ id: 'e1', a: 'c1', b: 'c2' }, { id: 'e2', a: 'c1', b: 'f1' }, { id: 'e3', a: 'c2', b: 'f2', flecha: true }], { titulo: 'git rebase main' }),
    mas: V.tarjetas([
      { id: 're', t: 'git restore', s: 'descarta cambios' }, { id: 'st', t: 'git stash', s: 'los aparta' },
      { id: 'ch', t: 'git cherry-pick', s: 'copia un commit', c: 'amb' }, { id: 'lg', t: 'git log', s: 'historial' },
      { id: 'df', t: 'git diff', s: 'diferencias' }, { id: 'tg', t: 'git tag', s: 'etiquetas' },
    ], { cols: 2 }),
    ordenes: V.tarjetas([
      { id: 'cl', e: '🐑', t: 'clone', s: 'copia el repositorio' }, { id: 'fe', e: '👀', t: 'fetch', s: 'baja, sin integrar' },
      { id: 'pl', e: '⬇️', t: 'pull', s: 'baja e integra', c: 'amb' }, { id: 'ps', e: '⬆️', t: 'push', s: 'publica', c: 'verde' },
    ], { titulo: 'Con el remoto', cols: 2 }),
    fich: V.tarjetas([
      { id: 'rd', e: '📘', t: 'README.md', s: 'presenta y arranca' }, { id: 'ig', e: '🙈', t: '.gitignore', s: 'no seguir' },
      { id: 'li', e: '⚖️', t: 'LICENSE', s: 'licencia' }, { id: 'co', e: '🧐', t: 'CODEOWNERS', s: 'quién revisa' },
    ], { cols: 2 }),
    camino: V.pasos([
      { id: 'is', e: '📝', t: 'Issue' }, { id: 'ra', e: '🌿', t: 'Rama y commits' }, { id: 'pr', e: '🙋', t: 'Pull o merge request' },
      { id: 'ci', e: '🔍', t: 'Revisión y CI' }, { id: 'me', e: '🔗', t: 'Merge' }, { id: 'rl', e: '🎁', t: 'Release', c: 'verde' },
    ]),
    flujos: V.columnas([
      { id: 'gf', t: 'GitFlow', c: 'amb', l: [{ id: 'g1', t: 'main y develop' }, { id: 'g2', t: 'feature, release, hotfix' }] },
      { id: 'gh', t: 'GitHub Flow', c: 'azul', l: [{ id: 'h1', t: 'main desplegable' }, { id: 'h2', t: 'rama corta y PR' }] },
      { id: 'tb', t: 'Trunk', c: 'verde', l: [{ id: 't1', t: 'integrar a diario' }, { id: 't2', t: 'feature flags' }] },
    ]),
    semver: V.tarjetas([
      { id: 'pa', g: '1.7.5', t: 'corrige', s: 'parche' }, { id: 'mn', g: '1.8.0', t: 'añade', s: 'menor', c: 'verde' }, { id: 'my', g: '2.0.0', t: 'rompe', s: 'mayor', c: 'ko' },
    ], { titulo: 'Partes de 1.7.4', cols: 1 }),
    semver2: V.tarjetas([
      { id: 'pa', g: '3.2.1', t: 'corrige', s: 'parche' }, { id: 'mn', g: '3.3.0', t: 'añade', s: 'menor', c: 'verde' }, { id: 'my', g: '4.0.0', t: 'rompe', s: 'mayor', c: 'ko' },
    ], { titulo: 'Partes de 3.2.0', cols: 1 }),
    pipe: V.pasos([
      { id: 'co', e: '🧱', t: 'Compila' }, { id: 'pr', e: '🧪', t: 'Prueba' }, { id: 'an', e: '🔎', t: 'Analiza' }, { id: 'ar', e: '📦', t: 'Genera el artefacto', c: 'verde' },
    ], { titulo: 'Pipeline' }),
    tools: V.tarjetas([
      { id: 'je', t: 'Jenkins', s: 'Jenkinsfile' }, { id: 'gh', t: 'GitHub Actions', s: '.github/workflows' },
      { id: 'gl', t: 'GitLab CI', s: '.gitlab-ci.yml' }, { id: 'do', t: 'Docker', s: 'contenedores' },
      { id: 'te', t: 'Terraform', s: 'infraestructura', c: 'verde' }, { id: 'an', t: 'Ansible', s: 'playbooks', c: 'verde' },
    ], { cols: 2 }),
    minutos: V.grande([{ id: 'tot', g: '43.200', t: 'min en 30 días' }, { id: 'res', g: '43,2', t: 'min de caída (99,9 %)' }]),
    docs: V.tarjetas([
      { id: 'ref', e: '💬', t: 'Referencia', s: 'qué hace' }, { id: 'api', e: '📜', t: 'OpenAPI', s: 'qué admite' },
      { id: 'adr', e: '🤔', t: 'ADR', s: 'por qué', c: 'verde' }, { id: 'not', e: '🗞️', t: 'Notas de versión', s: 'qué cambia' },
    ], { titulo: 'Documentar como código', cols: 2 }),
  };
});
