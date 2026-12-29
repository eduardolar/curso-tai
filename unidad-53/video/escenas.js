// Dibujos del tema 53.
DIBUJOS(V => ({
  // --- Teatro ---
  pago: V.teatro('sala', [
    { id: 'clave', r: 'clave de idempotencia', x: 400, y: 170, w: 420, c: 'verde' }, { id: 'cobro', r: '¿Cobrado?', x: 400, y: 180 }, { id: 'dos', r: '¿Dos cobros?', x: 400, y: 280, c: 'ko' }, { id: 'ok', r: 'un solo cobro', x: 400, y: 270, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', q: 'funcionaria', x: 700, t: 'Servidor' },
    { id: 'b1', b: '¡Pagar!', x: 110, y: 345 }, { id: 'duda', e: '❓', x: 200, y: 400, s: 80 }, { id: 'mem', e: '🗒️', x: 610, y: 430, s: 80 },
    { id: 'so', o: 'sobre', x: 200, y: 520 }, { id: 'perd', e: '💨', x: 420, y: 530, s: 90 },
  ]),
  resto: V.teatro('sala', [
    { id: 'cli', r: 'cliente', x: 110, y: 170 }, { id: 'srv', r: 'servidor', x: 390, y: 170 }, { id: 'dat', r: 'datos', x: 690, y: 170, c: 'verde' }, { id: 'con', r: 'contrato', x: 250, y: 255, c: 'claro' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'cam', q: 'persona4', x: 390, t: 'Camarero' }, { id: 'coc', q: 'persona3', x: 700, t: 'Cocina' },
    { id: 'carta', o: 'papel', x: 240, y: 470, t: 'Carta' }, { id: 'p', b: 'Una tortilla', x: 120, y: 345 }, { id: 'plato', e: '🍳', x: 610, y: 500, s: 80 },
  ]),
  grande: V.teatro('oficina', [
    { id: 'cli', r: 'cliente', x: 640, y: 150 }, { id: 'ser', r: 'servidor', x: 220, y: 150, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'pc', o: 'portatil', x: 240, t: 'Portátil' }, { id: 'sv', o: 'servidor', x: 660, z: 1.35, t: 'Servidor enorme' },
    { id: 'pide', b: '¡Pásame el fichero!', x: 640, y: 310, w: 290 }, { id: 'so', o: 'sobre', x: 520, y: 500 },
  ]),
  unpc: V.teatro('oficina', [
    { id: 'p', r: 'presentación', x: 570, y: 170, w: 300 }, { id: 'n', r: 'negocio', x: 570, y: 260, w: 300, c: 'amb' }, { id: 'd', r: 'datos', x: 570, y: 350, w: 300, c: 'verde' },
    { id: 'res', r: '3 capas · 1 nivel', x: 220, y: 230, w: 340, c: 'claro' },
    { id: 'yo', q: 'alumno', x: 160, t: 'Tú' }, { id: 'pc', o: 'portatil', x: 570, z: 1.7, t: 'Un solo PC' },
  ]),
  puestos: V.teatro('oficina', [
    { id: 'reg', r: 'reglas en cada puesto', x: 220, y: 170, w: 420 }, { id: 'lig', r: 'ligero: solo presenta', x: 220, y: 270, w: 420, c: 'verde' }, { id: 'n300', r: '300 puestos', x: 640, y: 170, c: 'ko' },
    { id: 'f1', q: 'funcionaria', x: 70, t: 'Puesto' }, { id: 'f2', q: 'funcionario', x: 180, t: 'Puesto' }, { id: 'f3', q: 'persona2', x: 290, t: 'Puesto' },
    { id: 'apps', o: 'servidor', x: 500, t: 'Aplicación' }, { id: 'db', o: 'servidor', x: 710, t: 'SGBD' },
    { id: 's1', o: 'sobre', x: 340, y: 420 }, { id: 's2', o: 'sobre', x: 340, y: 480 },
  ]),
  ruta: V.teatro('oficina', [
    { id: 'cache', r: 'caché', x: 460, y: 170, c: 'verde' }, { id: 'logs', r: 'logs y métricas', x: 180, y: 170, c: 'gris' }, { id: 'perm', r: 'permisos', x: 460, y: 270 },
    { id: 'yo', q: 'alumno', x: 80, t: 'Tú' }, { id: 'bal', q: 'policia', x: 270, t: 'Balanceador' }, { id: 'app', q: 'informatica', x: 460, t: 'Aplicación' }, { id: 'db', o: 'servidor', x: 700, t: 'SGBD' },
    { id: 'so', o: 'sobre', x: 140, y: 420 },
  ]),
  balan: V.teatro('sala', [
    { id: 'token', r: 'token firmado', x: 160, y: 170, c: 'claro' }, { id: 'alm', r: 'almacén compartido', x: 590, y: 170, w: 400, c: 'verde' }, { id: 'sin', r: 'sin estado', x: 200, y: 270 },
    { id: 'yo', q: 'alumno', x: 75, t: 'Tú' }, { id: 'bal', q: 'policia', x: 270, t: 'Balanceador' }, { id: 'a', q: 'funcionaria', x: 500, t: 'Nodo A' }, { id: 'b', q: 'funcionario', x: 700, t: 'Nodo B' },
    { id: 'ses', b: 'Tu sesión, aquí', x: 500, y: 345 }, { id: 'q', b: '¿Y tú quién eres?', x: 690, y: 345, w: 200 },
    { id: 'so', o: 'sobre', x: 170, y: 420, z: .75 },
  ]),
  perdido: V.teatro('calle', [
    { id: 'w1', r: '1 s', x: 90, y: 170, w: 110 }, { id: 'w2', r: '2 s', x: 240, y: 170, w: 110 }, { id: 'w3', r: '4 s', x: 390, y: 170, w: 110 }, { id: 'w4', r: '8 s', x: 540, y: 170, w: 110 }, { id: 'w5', r: '16 s', x: 690, y: 170, w: 110 },
    { id: 'azar', r: 'y un poco de azar', x: 400, y: 280, w: 340, c: 'claro' }, { id: 'hecho', r: '¡Ejecutado!', x: 660, y: 270, c: 'verde' }, { id: 'perd', r: 'respuesta perdida', x: 320, y: 270, w: 350, c: 'ko' },
    { id: 'yo', q: 'alumno', x: 80, t: 'Tú' }, { id: 'sv', o: 'servidor', x: 700, t: 'Servidor' },
    { id: 'esp', e: '⏳', x: 80, y: 355, s: 80 }, { id: 'so', o: 'sobre', x: 190, y: 500 },
  ]),
  avisos: V.teatro('sala', [
    { id: 'pub', r: 'publicar / suscribir', x: 560, y: 170, w: 400 }, { id: 'coro', r: 'coreografía', x: 560, y: 260, w: 300, c: 'verde' },
    { id: 'reg', q: 'funcionaria', x: 100, t: 'Registro' }, { id: 'fac', q: 'persona', x: 470, t: 'Facturación' }, { id: 'avi', q: 'persona2', x: 690, t: 'Avisos' },
    { id: 'ev', b: '¡Solicitud registrada!', x: 140, y: 345, w: 340 }, { id: 's1', o: 'sobre', x: 180, y: 430 }, { id: 's2', o: 'sobre', x: 180, y: 520 },
  ]),
  comando: V.teatro('sala', [
    { id: 'cmd', r: 'comando', x: 400, y: 170, c: 'verde' },
    { id: 'por', q: 'persona4', x: 130, t: 'Portal' }, { id: 'reg', q: 'funcionaria', x: 660, t: 'Registro' },
    { id: 'pide', b: 'Registrar solicitud', x: 170, y: 345, w: 310 }, { id: 'nie', b: 'Puedo negarme', x: 640, y: 345 }, { id: 'so', o: 'sobre', x: 240, y: 500 },
  ]),
  orquesta: V.teatro('sala', [
    { id: 'orq', r: 'orquestación', x: 180, y: 170, w: 300 }, { id: 'ev', r: 'eventos y trazas', x: 580, y: 170, w: 340, c: 'verde' },
    { id: 'dir', q: 'mayor', x: 120, t: 'Coordinador' }, { id: 'a', q: 'informatica', x: 390, t: 'Pagos' }, { id: 'b', q: 'persona2', x: 540, t: 'Avisos' }, { id: 'c', q: 'funcionario', x: 690, t: 'Archivo' },
    { id: 'd1', b: 'Ahora tú', x: 140, y: 345 },
  ]),
  api: V.teatro('calle', [
    { id: 'uri', r: '/expedientes/42', x: 400, y: 170, w: 380 }, { id: 'rep', r: 'JSON: su estado', x: 400, y: 270, w: 340, c: 'claro' }, { id: 'fiel', r: 'Fielding, 2000', x: 400, y: 370, w: 320, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', q: 'funcionaria', x: 700, t: 'Servidor' }, { id: 'so', o: 'sobre', x: 190, y: 520 },
  ]),
  borra: V.teatro('oficina', [
    { id: 'fin', r: 'ya no existe', x: 370, y: 270, c: 'verde' }, { id: 'r1', r: '204', x: 610, y: 170, w: 140, c: 'verde' }, { id: 'r2', r: '404', x: 720, y: 280, w: 130, c: 'ko' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', q: 'funcionaria', x: 660, t: 'Servidor' }, { id: 'doc', o: 'papel', x: 380, y: 500, t: 'Expediente 42' },
    { id: 'b1', b: 'DELETE', x: 110, y: 345 }, { id: 'b2', b: 'DELETE, otra vez', x: 190, y: 250 },
  ]),
  permiso: V.teatro('oficina', [
    { id: 'c401', r: '401', x: 190, y: 170, w: 140, c: 'gris' }, { id: 'c403', r: '403', x: 450, y: 170, w: 140, c: 'ko' }, { id: 'sab', r: 'sé quién eres', x: 190, y: 255, c: 'claro' },
    { id: 'yo', q: 'alumno', x: 110, t: 'Tú' }, { id: 'api', q: 'policia', x: 450, t: 'API' }, { id: 'doc', o: 'papel', x: 660, y: 520, t: 'Expediente' },
    { id: 'soy', b: 'Soy yo', x: 120, y: 345 }, { id: 'no', b: 'Ese no es tuyo', x: 450, y: 345 },
  ]),
  soap: V.teatro('oficina', [
    { id: 'env', r: 'Envelope', x: 400, y: 170, w: 260, c: 'azul' }, { id: 'head', r: 'Header opcional', x: 210, y: 260, w: 340, c: 'claro' }, { id: 'body', r: 'Body obligatorio', x: 590, y: 260, w: 340 }, { id: 'fault', r: 'Fault: el error', x: 590, y: 345, w: 300, c: 'ko' }, { id: 'must', r: 'mustUnderstand', x: 210, y: 345, w: 340 },
    { id: 'men', q: 'persona', x: 90, t: 'Emisor' }, { id: 'int', q: 'funcionario', x: 400, t: 'Intermediario' }, { id: 'des', q: 'funcionaria', x: 700, t: 'Destino' },
    { id: 'so', o: 'sobre', x: 230, y: 560, z: 1.2 },
  ]),
  aviso: V.teatro('calle', [
    { id: 'hook', r: 'webhook: llama a tu URL', x: 400, y: 170, w: 420, c: 'claro' }, { id: 'firma', r: 'firma y duplicados', x: 400, y: 270, w: 380, c: 'ko' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', q: 'persona3', x: 700, t: 'Proveedor' },
    { id: 'b1', b: '¡Novedad!', x: 690, y: 345 }, { id: 's1', o: 'sobre', x: 600, y: 450 },
  ]),
  campos: V.teatro('oficina', [
    { id: 'gq', r: 'GraphQL', x: 400, y: 170, w: 240, c: 'verde' }, { id: 'n3', r: '3 campos', x: 400, y: 270, w: 220, c: 'claro' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'sv', q: 'funcionaria', x: 690, t: 'Servidor' },
    { id: 'pido', b: 'Solo estos tres', x: 120, y: 345 }, { id: 'tocho', o: 'papel', x: 540, y: 500, z: 1.4 }, { id: 'so', o: 'sobre', x: 510, y: 530 },
  ]),
  frontera: V.teatro('calle', [
    { id: 'ns', r: 'norte-sur', x: 170, y: 170 }, { id: 'eo', r: 'este-oeste', x: 600, y: 170, c: 'verde' }, { id: 'mtls', r: 'malla: mTLS', x: 600, y: 270, w: 300, c: 'claro' }, { id: 'neg', r: 'autorizar: el negocio', x: 215, y: 270, w: 370, c: 'ko' },
    { id: 'yo', q: 'alumno', x: 75, t: 'Tú' }, { id: 'gw', q: 'policia', x: 280, t: 'Puerta de enlace' }, { id: 's1', q: 'informatica', x: 520, t: 'Servicio' }, { id: 's2', q: 'funcionaria', x: 700, t: 'Servicio' },
    { id: 'so', o: 'sobre', x: 160, y: 500 },
  ]),
  // --- Esquemas ---
  capas: V.capas([
    { id: 'pre', t: 'Presentación', s: 'usuario' }, { id: 'apl', t: 'Aplicación', s: 'casos de uso', c: 'amb' }, { id: 'dom', t: 'Dominio', s: 'reglas', c: 'amb' }, { id: 'per', t: 'Datos', s: 'persistencia', c: 'verde' },
  ], { titulo: 'Capas típicas' }),
  despl: V.tabla(['Niveles', 'Riesgo'], [
    { id: 'u', c: ['Uno', 'un solo fallo'] }, { id: 'do', c: ['Dos', 'reglas dispersas'] }, { id: 'tr', c: ['Tres', 'más que vigilar'] }, { id: 'ene', c: ['N', 'latencia y fallos parciales'] },
  ], { titulo: 'Cómo se despliega' }),
  viaje: V.pasos([
    { id: 'v1', t: 'Navegador envía' }, { id: 'v2', t: 'Balanceador elige' }, { id: 'v3', t: 'Aplicación valida' }, { id: 'v4', t: 'Caché: ¿hay copia?' }, { id: 'v5', t: 'SGBD consulta' }, { id: 'v6', t: 'Vuelta y registro' },
  ], { titulo: 'Expediente 42' }),
  grupo: V.tarjetas([
    { id: 'g20', g: '20', t: 'conexiones' }, { id: 't02', g: '0,2 s', t: 'por consulta' }, { id: 'c100', g: '100/s', t: 'caben', c: 'verde' }, { id: 'l300', g: '300/s', t: 'llegan', c: 'amb' }, { id: 's200', g: '200/s', t: 'a la cola', c: 'ko' }, { id: 'q2000', g: '2.000', t: 'en 10 s', c: 'ko' },
  ], { titulo: 'Grupo de conexiones', cols: 2 }),
  grupo2: V.tarjetas([
    { id: 'g10', g: '10', t: 'conexiones' }, { id: 't05', g: '0,5 s', t: 'por consulta' }, { id: 'l50', g: '50/s', t: 'llegan', c: 'amb' }, { id: 'c20', g: '20/s', t: 'caben', c: 'verde' }, { id: 's30', g: '30/s', t: 'sobran', c: 'ko' },
  ], { titulo: 'Otro grupo', cols: 2 }),
  grupo3: V.tarjetas([
    { id: 'g8', g: '8', t: 'conexiones' }, { id: 't04', g: '0,4 s', t: 'por consulta' }, { id: 'u', g: '2,5/s', t: 'cada conexión', c: 'claro' }, { id: 'c20', g: '20/s', t: 'en total', c: 'verde' },
  ], { titulo: 'Echa la cuenta' }),
  escala: V.columnas([
    { id: 'ver', t: 'Vertical', l: [{ id: 'v1', t: 'más CPU y memoria' }, { id: 'v2', t: 'tiene techo' }, { id: 'v3', t: 'sigue un solo punto de fallo' }] },
    { id: 'hor', t: 'Horizontal', c: 'verde', l: [{ id: 'h1', t: 'más instancias' }, { id: 'h2', t: 'balanceo' }, { id: 'h3', t: 'estado compartido' }] },
  ], { titulo: 'Crecer' }),
  patrones: V.tarjetas([
    { id: 'esp', e: '⏱️', t: 'Tiempo de espera' }, { id: 'corta', e: '🔌', t: 'Cortacircuitos' }, { id: 'comp', e: '🚢', t: 'Compartimentos' }, { id: 'degr', e: '🪫', t: 'Degradación', s: 'respuesta parcial' }, { id: 'dren', e: '🚰', t: 'Drenaje' }, { id: 'saga', e: '↩️', t: 'Saga', s: 'compensa' },
  ], { titulo: 'Contra los fallos' }),
  modos: V.tabla(['Modo', 'Qué pasa'], [
    { id: 'sin', c: ['Síncrono', 'esperas respuesta'] }, { id: 'col', c: ['Cola', 'lo trata uno'] }, { id: 'pub', c: ['Publicar', 'lo reciben varios'] }, { id: 'web', c: ['Webhook', 'llaman a tu URL'] },
  ], { titulo: 'Hablar entre piezas' }),
  entrega: V.tarjetas([
    { id: 'max', g: '0 o 1', t: 'como máximo una', s: 'puede perder' }, { id: 'min', g: '1 o más', t: 'al menos una', s: 'puede duplicar', c: 'amb' }, { id: 'exa', g: '1', t: 'exactamente una', s: 'con alcance definido', c: 'verde' }, { id: 'dlq', e: '🗑️', t: 'no procesables', c: 'gris' },
  ], { titulo: 'La entrega' }),
  micro: V.columnas([
    { id: 'mono', t: 'Monolito', c: 'gris', l: [{ id: 'm1', t: 'una sola unidad' }, { id: 'm2', t: 'una base común' }] },
    { id: 'soa', t: 'SOA', l: [{ id: 's1', t: 'servicios con contrato' }, { id: 's2', t: 'ESB opcional' }] },
    { id: 'mic', t: 'Micro', c: 'verde', l: [{ id: 'u1', t: 'despliegue propio' }, { id: 'u2', t: 'datos propios' }] },
  ], { titulo: 'Tres formas' }),
  restr: V.tarjetas([
    { id: 'r1', e: '🤝', t: 'Cliente/servidor' }, { id: 'r2', e: '🧠', t: 'Sin estado' }, { id: 'r3', e: '📦', t: 'Caché' }, { id: 'r4', e: '🔌', t: 'Interfaz uniforme' }, { id: 'r5', e: '🧅', t: 'En capas' }, { id: 'r6', e: '📜', t: 'Código bajo demanda', s: 'opcional', c: 'gris' },
  ], { titulo: 'Seis restricciones' }),
  verbos: V.tabla(['Verbo', 'Seguro', 'Idempotente'], [
    { id: 'get', c: ['GET', 'sí', 'sí'] }, { id: 'post', c: ['POST', 'no', 'no'] }, { id: 'put', c: ['PUT', 'no', 'sí'] }, { id: 'patch', c: ['PATCH', 'no', 'no'] }, { id: 'del', c: ['DELETE', 'no', 'sí'] },
  ], { titulo: 'Los verbos' }),
  exitos: V.tarjetas([
    { id: 'c200', g: '200', t: 'aquí tienes', c: 'verde' }, { id: 'c201', g: '201', t: 'creado', s: 'Location', c: 'verde' }, { id: 'c202', g: '202', t: 'luego lo hago', c: 'amb' }, { id: 'c204', g: '204', t: 'hecho, sin cuerpo', c: 'verde' },
  ], { titulo: 'Los 2xx' }),
  errores: V.tarjetas([
    { id: 'c400', g: '400', t: 'no la puedo procesar' }, { id: 'c404', g: '404', t: 'no lo encuentro' }, { id: 'c406', g: '406', t: 'Accept sin opción' }, { id: 'c415', g: '415', t: 'Content-Type no admitido' }, { id: 'c422', g: '422', t: 'entiendo, no proceso' }, { id: 'c429', g: '429', t: 'vas muy deprisa', c: 'amb' }, { id: 'c503', g: '503', t: 'no disponible', c: 'ko' },
  ], { titulo: 'Cuando falla', cols: 2 }),
  segur: V.tarjetas([
    { id: 'tls', e: '🔒', t: 'TLS', s: 'el canal' }, { id: 'aut', e: '🪪', t: 'Autenticar', s: 'quién eres' }, { id: 'auz', e: '🚦', t: 'Autorizar', s: 'qué puedes' }, { id: 'key', e: '🔑', t: 'Clave de API', s: 'qué aplicación' }, { id: 'oau', e: '🎫', t: 'OAuth 2.0', s: 'permiso con alcance' }, { id: 'cors', e: '🌐', t: 'CORS', s: 'no autentica', c: 'ko' },
  ], { titulo: 'Seguridad de una API' }),
  wsdl: V.capas([
    { id: 'typ', t: 'types', s: 'datos' }, { id: 'itf', t: 'interface', s: 'operaciones' }, { id: 'bin', t: 'binding', s: 'protocolo y formato', c: 'amb' }, { id: 'srv', t: 'service', s: 'agrupa', c: 'verde' }, { id: 'end', t: 'endpoint', s: 'dirección', c: 'verde' },
  ], { titulo: 'WSDL 2.0' }),
  ws: V.tarjetas([
    { id: 'sec', e: '🔏', t: 'WS-Security', s: 'firma y cifra' }, { id: 'adr', e: '📮', t: 'WS-Addressing', s: 'dirección y acción' }, { id: 'rel', e: '📬', t: 'WS-ReliableMessaging', s: 'entrega fiable' }, { id: 'udd', e: '📒', t: 'UDDI 3.0.2', s: 'registro', c: 'verde' },
  ], { titulo: 'La familia' }),
  formatos: V.barras([
    { id: 'json', v: .564, g: '66', t: 'bytes en JSON', c: 'verde' }, { id: 'xml', v: 1, g: '117', t: 'bytes en XML', c: 'amb' },
  ], { titulo: 'El mismo expediente' }),
  otras: V.tarjetas([
    { id: 'grpc', e: '⚡', t: 'gRPC', s: 'interno y tipado' }, { id: 'gql', e: '🎯', t: 'GraphQL', s: 'eliges campos' }, { id: 'wsk', e: '↔️', t: 'WebSocket', s: 'dos sentidos' }, { id: 'sse', e: '📡', t: 'SSE', s: 'del servidor' }, { id: 'hook', e: '🔔', t: 'Webhook', s: 'te llaman' }, { id: 'asy', e: '📨', t: 'AsyncAPI', s: 'describe eventos' },
  ], { titulo: 'Otras interfaces' }),
  elegir: V.tabla(['Si hay', 'Implica'], [
    { id: 'ses', c: ['Sesión local', 'afinidad o fuera'] }, { id: 'col', c: ['Cola', 'consistencia eventual'] }, { id: 'cac', c: ['Caché', 'caducidad'] }, { id: 'red', c: ['Red', 'tiempo de espera'] }, { id: 'rei', c: ['Reintento', 'idempotencia'] }, { id: 'mic', c: ['Micro', 'observabilidad'] },
  ], { titulo: 'Consecuencias' }),
}));
