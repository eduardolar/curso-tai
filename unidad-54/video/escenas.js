// Dibujos del tema 54.
DIBUJOS(V => {
  const { R, T, G } = V;
  const tu = (x = 80) => ({ id: 'tu', q: 'alumno', x, t: 'Tú' });
  // Modelo de caja con box-sizing: border-box
  const caja = (w, rel, bor, con, mar) => () => G('tot', R(150, 12, 500, 76, 'gris') + T(400, 50, 'width: ' + w + ' px', 480, 66, { s: 44, c: 'n' }))
    + G('bor', R(40, 110, 720, 450, 'amb') + T(400, 142, 'borde ' + bor + ' + ' + bor, 600, 50, { s: 38, c: 'n' }))
    + G('rel', R(90, 176, 620, 360, 'verde') + T(400, 214, 'relleno ' + rel + ' + ' + rel, 500, 50, { s: 38, c: 'n' }))
    + G('con', R(160, 256, 480, 250, 'claro') + T(400, 350, 'contenido', 440, 60, { s: 40 }) + T(400, 430, con + ' px', 440, 100, { s: 90, c: 'gordo', f: 'Lit' }))
    + (mar ? G('mar', T(400, 600, 'y el margen, por fuera', 700, 46, { s: 34, c: 'suave' })) : '');

  return {
    // --- Teatro ---
    fallo: V.teatro('oficina', [
      { id: 'con', r: 'response.json()', x: 210, y: 170, w: 360 }, { id: 'r502', r: '502', x: 480, y: 170, w: 130, c: 'ko' },
      tu(), { id: 'pc', o: 'portatil', x: 240 }, { id: 'gira', e: '⏳', x: 240, y: 465, s: 90 },
      { id: 'px', q: 'policia', x: 480, t: 'Proxy' }, { id: 'app', o: 'servidor', x: 715, t: 'Aplicación' }, { id: 'zz', e: '💤', x: 715, y: 330, s: 80 },
      { id: 'so', o: 'sobre', x: 365, y: 420 }, { id: 'html', b: 'Toma HTML', x: 480, y: 345 },
    ]),
    cocina: V.teatro('sala', [
      { id: 'fe', r: 'front-end', x: 120, y: 170 }, { id: 'be', r: 'back-end', x: 420, y: 170 }, { id: 'sec', r: 'sin secretos', x: 140, y: 270, w: 260, c: 'ko' },
      { id: 'bd', r: 'base de datos', x: 660, y: 270, w: 270, c: 'verde' },
      tu(), { id: 'coc', q: 'persona3', x: 420, t: 'Cocina' }, { id: 'des', o: 'edificio', x: 690, t: 'Despensa' },
      { id: 'so', o: 'sobre', x: 205, y: 500 },
    ]),
    nif: V.teatro('oficina', [
      { id: 'lim', r: '9 caracteres', x: 250, y: 190, w: 280 }, { id: 'mal', r: '3 caracteres', x: 570, y: 190, w: 280, c: 'ko' },
      tu(), { id: 'pc', o: 'portatil', x: 240 }, { id: 'sv', q: 'funcionaria', x: 660, t: 'Servidor' },
      { id: 'off', b: 'Sin scripts', x: 80, y: 345 }, { id: 'so', o: 'sobre', x: 390, y: 520 }, { id: 'no', b: '¡Rechazado!', x: 660, y: 345 },
    ]),
    paginas: V.teatro('oficina', [
      { id: 'spa', r: 'SPA', x: 190, y: 190, w: 160 }, { id: 'mpa', r: 'MPA', x: 570, y: 190, w: 160, c: 'verde' },
      tu(), { id: 'pc', o: 'portatil', x: 240 }, { id: 'vis', e: '🔄', x: 240, y: 455, s: 90 },
      { id: 'd1', o: 'papel', x: 450, t: 'Doc 1' }, { id: 'd2', o: 'papel', x: 580, t: 'Doc 2' }, { id: 'd3', o: 'papel', x: 710, t: 'Doc 3' },
    ]),
    render: V.teatro('sala', [
      { id: 'csr', r: 'CSR', x: 90, y: 170, w: 140 }, { id: 'ssr', r: 'SSR', x: 420, y: 170, w: 140 }, { id: 'ssg', r: 'SSG', x: 690, y: 170, w: 140 },
      { id: 'spa', r: 'SPA', x: 120, y: 270, w: 150, c: 'verde' }, { id: 'hib', r: 'hidratación', x: 420, y: 270, w: 260, c: 'verde' },
      tu(), { id: 'sv', q: 'obrera', x: 420, t: 'Servidor' }, { id: 'fr', e: '📦', x: 690, y: 590, s: 150, t: 'Ya hecho' },
      { id: 'so', o: 'sobre', x: 300, y: 500 },
    ]),
    boton: V.teatro('oficina', [
      { id: 'viva', r: 'norma viva', x: 150, y: 170, w: 240 }, { id: 'sem', r: 'qué es', x: 650, y: 170, w: 180, c: 'verde' },
      tu(), { id: 'kb', e: '⌨️', x: 205, y: 590, s: 80 },
      { id: 'div', q: 'persona4', x: 390, t: 'un div', txt: 'div' }, { id: 'bt', q: 'persona3', x: 630, t: 'un button', txt: 'OK' },
      { id: 'no', b: '¿Teclado?', x: 390, y: 345 }, { id: 'si', b: '¡Presente!', x: 630, y: 345 },
    ]),
    envio: V.teatro('oficina', [
      { id: 'lab', r: 'label for', x: 140, y: 170, w: 210, c: 'gris' }, { id: 'idd', r: 'id: en la página', x: 190, y: 270, w: 340 },
      { id: 'nom', r: 'name: viaja', x: 590, y: 170, w: 300, c: 'verde' },
      tu(), { id: 'sv', q: 'funcionaria', x: 660, t: 'Servidor' },
      { id: 'so', o: 'sobre', x: 220, y: 500 }, { id: 'q', b: '¿Qué dato es?', x: 660, y: 345 },
    ]),
    duelo: V.teatro('sala', [
      { id: 'n1', r: '0-0-1', x: 310, y: 230, w: 150, c: 'gris' }, { id: 'n2', r: '0-1-0', x: 500, y: 230, w: 150 }, { id: 'n3', r: '1-0-0', x: 690, y: 230, w: 150, c: 'verde' },
      { id: 'par', e: '📄', x: 100, y: 590, s: 130, t: 'Párrafo' },
      { id: 'pe', q: 'persona3', x: 310, t: 'etiqueta', txt: 'p' }, { id: 'cl', q: 'persona2', x: 500, t: 'clase', txt: '.' }, { id: 'idm', q: 'rey', x: 690, t: 'id', txt: '#' },
      { id: 'w2', e: '🏆', x: 500, y: 322, s: 68 }, { id: 'w3', e: '🏆', x: 690, y: 322, s: 68 },
    ]),
    viaje: V.teatro('sala', [
      { id: 'cap', r: 'captura →', x: 190, y: 165, w: 250, c: 'gris' }, { id: 'bur', r: '← burbujeo', x: 600, y: 165, w: 270, c: 'verde' },
      { id: 'doc', q: 'mayor', x: 110, t: 'document' }, { id: 'ul', q: 'funcionario', x: 330, t: 'ul' }, { id: 'li', q: 'persona3', x: 530, t: 'li' }, { id: 'li2', q: 'persona2', x: 700, t: 'li nuevo' },
      { id: 'so', o: 'sobre', x: 110, y: 252 }, { id: 'man', b: 'Yo escucho', x: 330, y: 345 },
    ]),
    carga: V.teatro('oficina', [
      { id: 'mod', r: 'module: difiere', x: 190, y: 170, w: 330, c: 'gris' }, { id: 'def', r: 'defer: en orden', x: 580, y: 170, w: 340, c: 'verde' }, { id: 'asy', r: 'async: al llegar', x: 580, y: 280, w: 340 },
      { id: 'lec', q: 'funcionaria', x: 90, t: 'Lee HTML' }, { id: 'sc', o: 'papel', x: 265, t: 'script' },
      { id: 'jq', o: 'papel', x: 420, t: 'jquery.js' }, { id: 'ap', o: 'papel', x: 570, t: 'app.js' }, { id: 'est', e: '📊', x: 720, y: 590, s: 90 },
      { id: 'stop', b: '¡Me paro!', x: 90, y: 345 },
    ]),
    procesos: V.teatro('sala', [
      { id: 'cgi', r: 'CGI: proceso nuevo', x: 280, y: 190, w: 370, c: 'ko' }, { id: 'fast', r: 'FastCGI', x: 680, y: 190, w: 190, c: 'verde' },
      { id: 'pet', o: 'sobre', x: 80, y: 500 }, { id: 'p1', q: 'persona', x: 220, t: 'uno' }, { id: 'p2', q: 'persona2', x: 340, t: 'otro' }, { id: 'p3', q: 'persona4', x: 460, t: 'y otro' },
      { id: 'fijo', q: 'obrera', x: 680, t: 'Se queda' },
    ]),
    sesion: V.teatro('oficina', [
      { id: 'sec', r: 'Secure', x: 130, y: 160, w: 190 }, { id: 'hto', r: 'HttpOnly', x: 390, y: 160, w: 230 }, { id: 'sam', r: 'SameSite', x: 660, y: 160, w: 230 },
      { id: 'sid', r: 'sid=a1b2c3', x: 270, y: 260, w: 270, c: 'verde' },
      tu(100), { id: 'sv', q: 'funcionario', x: 570, t: 'Servidor' }, { id: 'dat', e: '💾', x: 715, y: 590, s: 90, t: 'Datos' },
      { id: 'olv', b: '¿Quién eres?', x: 570, y: 345 }, { id: 'ck', e: '🍪', x: 240, y: 540, s: 100 },
    ]),
    balanza: V.teatro('oficina', [
      { id: 'alm', r: 'almacén compartido', x: 250, y: 170, w: 420, c: 'verde' }, { id: 'mem', r: 'tu sesión', x: 440, y: 270, w: 200 },
      tu(), { id: 'lb', q: 'policia', x: 300, t: 'Balanceador' }, { id: 's1', o: 'servidor', x: 500, t: 'Instancia 1' }, { id: 's2', o: 'servidor', x: 710, t: 'Instancia 2' },
      { id: 'so', o: 'sobre', x: 185, y: 450, z: .65 }, { id: 'q', r: '¿Quién eres?', x: 682, y: 300, w: 225, c: 'ko' },
    ]),
    pwa: V.teatro('calle', [
      { id: 'sin', r: 'sin conexión', x: 160, y: 170, w: 280, c: 'ko' }, { id: 'seg', r: 'HTTPS', x: 510, y: 260, w: 170, c: 'verde' },
      tu(), { id: 'mov', o: 'movil', x: 200 }, { id: 'man', o: 'papel', x: 312, t: 'Manifiesto' }, { id: 'sw', q: 'obrera', x: 520, t: 'Service worker' },
      { id: 'cac', e: '📦', x: 710, y: 590, s: 120, t: 'Caché' }, { id: 'err', b: '¡Error!', x: 80, y: 345 }, { id: 'ok', e: '✅', x: 80, y: 340, s: 80 },
    ]),
    estricto: V.teatro('oficina', [
      { id: 'mal', r: '<p> sin cerrar', x: 400, y: 200, w: 340, c: 'ko' },
      { id: 'ht', q: 'persona3', x: 140, t: 'HTML' }, { id: 'xm', q: 'policia', x: 660, t: 'XML' }, { id: 'doc', o: 'papel', x: 400, y: 520 },
      { id: 'pasa', b: 'Pasa, pasa', x: 140, y: 345 }, { id: 'alto', b: '¡Alto, error!', x: 660, y: 345 },
    ]),
    firmas: V.teatro('oficina', [
      { id: 'u1', r: 'una URI', x: 200, y: 180, w: 230 }, { id: 'u2', r: 'otra URI', x: 600, y: 180, w: 230, c: 'verde' },
      { id: 'f1', q: 'funcionaria', x: 200, t: 'doc:firma' }, { id: 'f2', q: 'informatica', x: 600, t: 'sig:firma' },
      { id: 'b1', b: '¡Firma!', x: 200, y: 345 }, { id: 'b2', b: '¡Firma!', x: 600, y: 345 },
    ]),
    aduana: V.teatro('sala', [
      { id: 'und', r: 'undefined', x: 130, y: 170, w: 230, c: 'ko' }, { id: 'com', r: 'comentarios', x: 400, y: 170, w: 270, c: 'ko' }, { id: 'nul', r: 'null', x: 660, y: 170, w: 140, c: 'verde' },
      tu(), { id: 'an', q: 'policia', x: 660, t: 'Analizador' }, { id: 'so', o: 'sobre', x: 220, y: 500 },
      { id: 'no', b: '¡Eso no entra!', x: 660, y: 345 },
    ]),
    // --- Esquemas ---
    estat: V.columnas([
      { id: 'es', t: 'Estática', l: [{ id: 'es1', t: 'ficheros ya hechos' }, { id: 'es2', t: 'puede llevar JavaScript' }] },
      { id: 'di', t: 'Dinámica', c: 'verde', l: [{ id: 'di1', t: 'responde según la petición' }, { id: 'di2', t: 'identidad, estado, datos' }] },
    ]),
    donde: V.tabla(['', 'Nace en'], [
      { id: 'r1', c: ['SSR', 'el servidor'] }, { id: 'r2', c: ['CSR', 'el navegador'] }, { id: 'r3', c: ['SSG', 'la construcción'] }, { id: 'r4', c: ['Híbrido', 'servidor y cliente'] },
    ], { titulo: '¿Dónde nace el HTML?' }),
    pagina: V.capas([
      { id: 'dt', t: '<!doctype html>', c: 'gris' }, { id: 'he', t: 'header', s: 'cabecera' }, { id: 'nv', t: 'nav', s: 'navegación' }, { id: 'ma', t: 'main', s: 'lo principal', c: 'verde' },
      { id: 'ar', t: 'article', s: 'pieza independiente', c: 'claro' }, { id: 'as', t: 'aside', s: 'tangencial', c: 'claro' }, { id: 'fo', t: 'footer', s: 'pie' },
    ]),
    controles: V.tarjetas([
      { id: 'chk', e: '☑️', t: 'checkbox', s: 'varias' }, { id: 'rad', e: '🔘', t: 'radio', s: 'una' }, { id: 'sel', e: '🔽', t: 'select', s: 'una, sin multiple' },
      { id: 'lan', e: '🗣️', t: 'lang', s: 'idioma' }, { id: 'alt', e: '🖼️', t: 'alt', s: 'texto de la imagen' }, { id: 'trk', e: '🎬', t: 'track', s: 'subtítulos' },
    ], { titulo: 'Controles y extras' }),
    caja: caja(300, 20, 5, 250, true),
    caja2: caja(250, 10, 5, 220),
    caja3: caja(400, 30, 4, 332),
    estilos: V.tarjetas([
      { id: 'fle', g: 'Flex', t: 'un eje' }, { id: 'gri', g: 'Grid', t: 'dos dimensiones' }, { id: 'med', g: '@media', t: 'mira la pantalla' },
      { id: 'non', g: 'none', t: 'sin caja', c: 'gris' }, { id: 'sas', g: 'Sass', t: 'compila a CSS', c: 'amb' }, { id: 'boo', g: '🧱', t: 'Bootstrap: piezas', c: 'amb' },
    ]),
    js: V.tarjetas([
      { id: 'tri', g: '===', t: 'no convierte', c: 'verde' }, { id: 'dos', g: '==', t: 'convierte', c: 'amb' }, { id: 'con', g: 'const', t: 'no reasigna' },
      { id: 'und', g: '❔', t: 'undefined', s: 'sin valor' }, { id: 'nod', g: 'Node', t: 'sin document' }, { id: 'aj', g: 'fetch', t: 'sin recargar' },
    ], { titulo: 'JavaScript' }),
    frenos: V.columnas([
      { id: 'pd', t: 'preventDefault', l: [{ id: 'pd1', t: 'cancela la acción' }] },
      { id: 'sp', t: 'stopPropagation', c: 'verde', l: [{ id: 'sp1', t: 'para el viaje' }] },
    ]),
    codigo: V.codigo([
      { id: 'l1', x: "console.log('A');" }, { id: 'l2', x: "setTimeout(() => console.log('C'), 0);" },
      { id: 'l3', x: "Promise.resolve()" }, { id: 'l4', x: "  .then(() => console.log('B'));" }, { id: 'l5', x: "console.log('D');" },
    ]),
    emt: V.pasos([
      { id: 'e', e: 'E', t: 'Ejecución', s: 'salen A y D' }, { id: 'm', e: 'M', t: 'Microtareas', s: 'sale B', c: 'verde' }, { id: 't', e: 'T', t: 'Tarea', s: 'sale C', c: 'amb' },
    ], { titulo: 'El bucle de eventos' }),
    ciclo: V.pasos([
      { id: 'enr', t: 'Enrutador', s: 'ruta y método' }, { id: 'tra', t: 'Transversales', s: 'autentican, registran' }, { id: 'man', t: 'Manejador', s: 'valida la entrada' },
      { id: 'log', t: 'Lógica y datos', s: 'aplica las reglas', c: 'verde' }, { id: 'res', t: 'Respuesta', s: 'HTML o datos', c: 'amb' },
    ]),
    mvc: V.columnas([
      { id: 'mvc', t: 'MVC', l: [{ id: 'mod', t: 'Modelo: datos y reglas' }, { id: 'vis', t: 'Vista: presenta' }, { id: 'ctr', t: 'Controlador: coordina' }] },
      { id: 'cap', t: '3 capas', c: 'verde', l: [{ id: 'pre', t: 'presentación' }, { id: 'neg', t: 'negocio' }, { id: 'per', t: 'datos' }] },
    ]),
    marcos: V.tarjetas([
      { id: 'jav', g: 'Java', t: 'Servlet y Spring Boot' }, { id: 'net', g: 'C#', t: 'ASP.NET Core' }, { id: 'php', g: '$', t: 'PHP' },
      { id: 'py', g: 'Python', t: 'Django y Flask' }, { id: 'js', g: 'JS', t: 'Node.js' }, { id: 'rb', g: 'Ruby', t: 'Rails' },
    ], { titulo: 'En el servidor' }),
    tecnicas: V.tarjetas([
      { id: 'ada', e: '🪗', t: 'adaptable', s: 'se reorganiza' }, { id: 'ado', e: '🗂️', t: 'adaptativo', s: 'variantes' },
      { id: 'mej', e: '➕', t: 'mejora progresiva', s: 'suma funciones' }, { id: 'deg', e: '🪂', t: 'degradación elegante', s: 'falla sin romper' },
    ]),
    tres: V.tarjetas([
      { id: 'nat', e: '📱', t: 'Nativa', s: 'un código por plataforma' }, { id: 'pw', e: '🌐', t: 'PWA', s: 'desde el navegador' },
      { id: 'hib', e: '📦', t: 'Híbrida', s: 'web en contenedor nativo', c: 'verde' }, { id: 'wc', e: '♿', t: 'WCAG 2.2', s: '4 principios', c: 'amb' },
    ]),
    valido: V.columnas([
      { id: 'bf', t: 'Bien formado', l: [{ id: 'b1', t: 'una sola raíz' }, { id: 'b2', t: 'etiquetas cerradas' }, { id: 'b3', t: 'comillas y mayúsculas' }] },
      { id: 'va', t: 'Válido', c: 'verde', l: [{ id: 'v1', t: 'cumple una DTD' }, { id: 'v2', t: 'o un esquema XSD' }] },
    ]),
    signos: V.tabla(['Signo', 'Veces'], [
      { id: 's0', c: ['nada', 'una'] }, { id: 's1', c: ['?', 'cero o una'] }, { id: 's2', c: ['*', 'cero o más'] }, { id: 's3', c: ['+', 'una o más'] },
    ], { titulo: 'En una DTD' }),
    lectura: V.columnas([
      { id: 'dom', t: 'DOM', l: [{ id: 'do1', t: 'árbol entero' }, { id: 'do2', t: 'más memoria' }] },
      { id: 'sax', t: 'SAX', c: 'verde', l: [{ id: 'sa1', t: 'te avisa' }, { id: 'sa2', t: 'poca memoria' }] },
      { id: 'stx', t: 'StAX', c: 'amb', l: [{ id: 'st1', t: 'tú pides' }, { id: 'st2', t: 'poca memoria' }] },
    ]),
    familia: V.tarjetas([
      { id: 'xp', g: 'XPath', t: 'selecciona' }, { id: 'xs', g: 'XSLT', t: 'transforma', c: 'verde' }, { id: 'xq', g: 'XQuery', t: 'consulta' },
      { id: 'xh', g: 'XHTML', t: 'HTML estricto', c: 'amb' }, { id: 'svg', g: 'SVG', t: 'vectores', c: 'amb' }, { id: 'rss', g: 'RSS', t: 'y Atom: noticias', c: 'amb' },
    ], { titulo: 'La familia XML' }),
    motores: V.tabla(['', 'Dibuja', 'JavaScript'], [
      { id: 'chr', c: ['Chrome · Edge', 'Blink', 'V8'] }, { id: 'fir', c: ['Firefox', 'Gecko', 'SpiderMonkey'] }, { id: 'saf', c: ['Safari', 'WebKit', 'JavaScriptCore'] },
    ], { titulo: 'Dos motores' }),
    almacenes: V.tarjetas([
      { id: 'coo', e: '🍪', t: 'Cookies', s: 'viajan al servidor', c: 'verde' }, { id: 'loc', e: '🏠', t: 'localStorage', s: 'persiste' }, { id: 'ses', e: '🗂️', t: 'sessionStorage', s: 'la pestaña' },
      { id: 'idb', e: '🗄️', t: 'IndexedDB', s: 'estructurados' }, { id: 'cst', e: '📦', t: 'Cache Storage', s: 'peticiones' },
    ]),
  };
});
