// Dibujos del tema 52.
DIBUJOS(V => ({
  // --- Teatro ---
  instalar: V.teatro('oficina', [
    { id: 'spec', r: 'una especificación', x: 400, y: 130, w: 420 }, { id: 'prod', r: 'un producto', x: 660, y: 300, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'co', q: 'funcionario', x: 320, t: 'Compañero' }, { id: 'sv', o: 'servidor', x: 660, t: 'Servidor' },
    { id: 'pide', b: '¡Instala Jakarta EE!', x: 320, y: 345, w: 340 }, { id: 'duda', e: '❓', x: 100, y: 345, s: 90 },
  ]),
  norma: V.teatro('sala', [
    { id: 'tit', r: 'Jakarta EE: la norma', x: 400, y: 110, w: 440 }, { id: 'doc', o: 'papel', x: 400, y: 213 }, { id: 'base', r: 'sobre Java SE', x: 400, y: 312, c: 'verde' },
    { id: 'gf', q: 'obrera', x: 100, t: 'GlassFish' }, { id: 'ol', q: 'funcionario', x: 300, t: 'Open Liberty' }, { id: 'wf', q: 'informatica', x: 500, t: 'WildFly' }, { id: 'pa', q: 'funcionaria', x: 700, t: 'Payara' },
  ]),
  mudanza: V.teatro('calle', [
    { id: 'nueve', r: 'Jakarta EE 9', x: 400, y: 110, c: 'amb' }, { id: 'vx', r: 'javax.*', x: 180, y: 280, c: 'gris' }, { id: 'jk', r: 'jakarta.*', x: 620, y: 280, c: 'verde' },
    { id: 'ora', o: 'edificio', x: 110, t: 'Oracle' }, { id: 'ecl', o: 'edificio', x: 690, color: '#9fd3a8', t: 'Eclipse' },
    { id: 'inf', q: 'informatica', x: 280 }, { id: 'caja', e: '📦', x: 365, y: 585, s: 70 },
  ]),
  kits: V.teatro('oficina', [
    { id: 'jdk', r: 'JDK · SDK', x: 200, y: 150, c: 'verde' }, { id: 'jre', r: 'JRE · runtime', x: 600, y: 150 },
    { id: 'comp', r: 'con compilador', x: 200, y: 270, c: 'claro' }, { id: 'solo', r: 'solo ejecutar', x: 600, y: 270, c: 'claro' },
    { id: 'dev', q: 'informatica', x: 180, t: 'Desarrolla' }, { id: 'sv', o: 'servidor', x: 620, t: 'Producción' },
  ]),
  limpia: V.teatro('sala', [
    { id: 'rus', r: 'using', x: 190, y: 200, c: 'verde' }, { id: 'rgc', r: 'cuando él decide', x: 580, y: 200, w: 340 },
    { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'fic', e: '📁', x: 225, y: 500, s: 90, t: 'fichero' },
    { id: 'p1', o: 'papel', x: 390 }, { id: 'p2', o: 'papel', x: 480 }, { id: 'gc', q: 'obrera', x: 690, t: 'GC' },
  ]),
  contenedor: V.teatro('oficina', [
    { id: 'ioc', r: 'inversión de control', x: 400, y: 120, w: 440 }, { id: 'web', r: 'web: servlets', x: 200, y: 245, c: 'claro' }, { id: 'ejb', r: 'beans: transacciones', x: 580, y: 245, w: 400, c: 'verde' },
    { id: 'cm', q: 'persona', x: 140, t: 'Componente' }, { id: 'cont', q: 'obrera', x: 620, t: 'Contenedor' },
    { id: 'dep', e: '⚙️', x: 540, y: 520, s: 80 }, { id: 'b1', b: 'Necesito esto', x: 140, y: 345 }, { id: 'b2', b: 'Ya te lo creo', x: 620, y: 345 },
  ]),
  ventanilla: V.teatro('oficina', [
    { id: 'ciclo', r: 'init → service → destroy', x: 400, y: 90, w: 500, c: 'gris' }, { id: 'campo', r: 'campo: nombre', x: 400, y: 250, w: 340, c: 'claro' }, { id: 'mal', r: '¡se pisan!', x: 400, y: 170, c: 'ko' },
    { id: 'sv', q: 'funcionaria', x: 400, t: 'Servlet' }, { id: 'u1', q: 'persona', x: 110, t: 'Usuario 1' }, { id: 'u2', q: 'persona2', x: 690, t: 'Usuaria 2' },
    { id: 'n1', r: 'dato 1', x: 110, y: 340, w: 150 }, { id: 'n2', r: 'dato 2', x: 690, y: 340, w: 150, c: 'verde' },
  ]),
  beans: V.teatro('sala', [
    { id: 'mdb', r: 'message-driven: mensajes', x: 400, y: 110, w: 500, c: 'gris' },
    { id: 'rl', r: 'sin memoria', x: 130, y: 280, c: 'claro' }, { id: 'rf', r: 'recuerda', x: 400, y: 220, c: 'verde' }, { id: 'rs', r: 'uno por app', x: 670, y: 280 },
    { id: 'a', q: 'funcionario', x: 130, t: 'stateless' }, { id: 'b', q: 'funcionaria', x: 400, t: 'stateful' }, { id: 'c', q: 'rey', x: 670, t: 'singleton' },
    { id: 'car', e: '🛒', x: 400, y: 345, s: 80 },
  ]),
  buzon: V.teatro('calle', [
    { id: 'cola', r: 'cola: uno solo', x: 400, y: 140, w: 360 }, { id: 'tema', r: 'tema: copia a cada uno', x: 400, y: 250, w: 450, c: 'verde' },
    { id: 'em', q: 'funcionaria', x: 80, t: 'Emisor' }, { id: 'c1', q: 'persona', x: 350, t: 'Lector 1' }, { id: 'c2', q: 'persona2', x: 510, t: 'Lector 2' }, { id: 'c3', q: 'persona3', x: 670, t: 'Lector 3' },
    { id: 's1', o: 'sobre', x: 130, y: 480 }, { id: 's2', o: 'sobre', x: 130, y: 480 }, { id: 's3', o: 'sobre', x: 130, y: 480 },
  ]),
  jndi: V.teatro('oficina', [
    { id: 'fuera', r: 'clave fuera del código', x: 400, y: 120, w: 450, c: 'verde' }, { id: 'ds', r: 'DataSource', x: 140, y: 280 }, { id: 'nom', r: 'nombre → recurso', x: 500, y: 250, w: 370, c: 'claro' },
    { id: 'adm', q: 'funcionario', x: 110, t: 'Administrador' }, { id: 'app', q: 'informatica', x: 390, t: 'Aplicación' }, { id: 'bd', o: 'servidor', x: 690, t: 'Base de datos' },
    { id: 'ag', e: '📒', x: 505, y: 500, s: 90, t: 'JNDI' },
  ]),
  publicar: V.teatro('calle', [
    { id: 'fd', r: 'framework-dependent', x: 400, y: 120, w: 450, c: 'gris' }, { id: 'sc', r: 'self-contained', x: 400, y: 230, w: 340, c: 'verde' }, { id: 'mas', r: 'ocupa más', x: 400, y: 340 },
    { id: 'dev', q: 'informatica', x: 110, t: 'Equipo' }, { id: 'sv', o: 'servidor', x: 690, t: 'Servidor' },
    { id: 'mal', e: '🧳', x: 230, y: 570, s: 100 },
  ]),
  canal: V.teatro('calle', [
    { id: 'mw', r: 'middleware', x: 400, y: 120 }, { id: 'r1', r: 'UseRouting', x: 250, y: 230, w: 270, c: 'claro' }, { id: 'r2', r: 'UseAuthentication', x: 420, y: 320, w: 370 }, { id: 'r3', r: 'UseAuthorization', x: 600, y: 230, w: 350, c: 'verde' },
    { id: 'g1', q: 'funcionario', x: 260, txt: '1', t: 'Ruta' }, { id: 'g2', q: 'policia', x: 430, txt: '2', t: '¿Quién?' }, { id: 'g3', q: 'jueza', x: 600, txt: '3', t: '¿Puede?' },
    { id: 'pet', o: 'sobre', x: 80, y: 470, z: .8 },
  ]),
  cautiva: V.teatro('sala', [
    { id: 'no', r: 'rechazada', x: 620, y: 200, c: 'ko' }, { id: 'cau', r: 'dependencia cautiva', x: 320, y: 110, w: 420, c: 'amb' },
    { id: 'si', q: 'rey', x: 175, z: 1.2, t: 'singleton' }, { id: 'sco', q: 'persona3', x: 470, z: .85, t: 'scoped' }, { id: 'val', q: 'policia', x: 680, t: 'Validación' },
  ]),
  orm: V.teatro('oficina', [
    { id: 'cla', r: 'clase → tabla', x: 400, y: 120, w: 320 }, { id: 'ro', r: 'objeto', x: 130, y: 280, c: 'claro' }, { id: 'rf', r: 'fila', x: 670, y: 280, c: 'verde' },
    { id: 'obj', q: 'informatica', x: 130, t: 'Programa' }, { id: 'tr', q: 'funcionaria', x: 400, t: 'ORM' }, { id: 'bd', o: 'servidor', x: 670, t: 'Base de datos' },
    { id: 'so', o: 'sobre', x: 215, y: 490 },
  ]),
  merge: V.teatro('sala', [
    { id: 'sep', r: 'sigue separado', x: 210, y: 220, w: 320, c: 'gris' }, { id: 'ges', r: 'gestionada', x: 590, y: 220, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' }, { id: 'ctx', q: 'funcionario', x: 710, t: 'Contexto' },
    { id: 'p1', o: 'papel', x: 250, y: 520, z: 1.3 }, { id: 'p2', o: 'papel', x: 560, y: 520, z: 1.3 }, { id: 'lla', b: 'merge(obj)', x: 90, y: 345 },
  ]),
  flush: V.teatro('calle', [
    { id: 'fl', r: 'flush: enviado', x: 210, y: 140, w: 310 }, { id: 'rev', r: 'aún reversible', x: 610, y: 250, w: 320, c: 'ko' }, { id: 'com', r: 'commit: confirmado', x: 590, y: 140, w: 370, c: 'verde' },
    { id: 'cx', q: 'funcionaria', x: 130, t: 'Contexto' }, { id: 'bd', o: 'servidor', x: 660, t: 'Base de datos' },
    { id: 'so', o: 'sobre', x: 240, y: 480 },
  ]),
  nmas: V.teatro('oficina', [
    { id: 'u', r: '1 consulta: pedidos', x: 400, y: 130, w: 420, c: 'verde' }, { id: 'n', r: '+ 1 por cada pedido', x: 400, y: 240, w: 420 }, { id: 'nom', r: 'problema N+1', x: 400, y: 340, c: 'ko' },
    { id: 'lis', q: 'funcionario', x: 110, t: 'Listado' }, { id: 'bd', o: 'servidor', x: 690, t: 'Base de datos' },
    { id: 's1', o: 'sobre', x: 190, y: 420 }, { id: 's2', o: 'sobre', x: 190, y: 480 }, { id: 's3', o: 'sobre', x: 190, y: 540 },
  ]),
  nmas2: V.teatro('oficina', [
    { id: 'ped', r: '20 pedidos', x: 400, y: 120, c: 'claro' }, { id: 'u', r: '1 consulta', x: 210, y: 250, c: 'verde' }, { id: 'n', r: '+ 20 más', x: 590, y: 250, w: 310 }, { id: 'tot', r: '= 21', x: 400, y: 350, c: 'ko' },
    { id: 'lis', q: 'funcionario', x: 130, t: 'Listado' }, { id: 'bd', o: 'servidor', x: 670, t: 'Base de datos' },
  ]),
  puerta: V.teatro('oficina', [
    { id: 'boton', r: 'botón oculto no basta', x: 400, y: 120, w: 450, c: 'ko' }, { id: 'au', r: 'autenticar', x: 180, y: 240, c: 'claro' }, { id: 'az', r: 'autorizar', x: 580, y: 240, c: 'verde' },
    { id: 'adm', o: 'puerta', x: 690, t: 'Admin' }, { id: 'us', q: 'persona3', x: 120, t: 'Usuaria' }, { id: 'pol', q: 'policia', x: 420, t: 'Servidor' },
    { id: 'q1', b: '¿Quién eres?', x: 420, y: 345 }, { id: 'q2', b: '¿Puedes hacerlo?', x: 420, y: 345 },
  ]),
  jwt: V.teatro('sala', [
    { id: 'fir', r: 'firmado: no se altera', x: 210, y: 140, w: 390, c: 'verde' }, { id: 'cif', r: 'no está cifrado', x: 610, y: 140, w: 340, c: 'ko' }, { id: 'dni', r: 'DNI a la vista', x: 400, y: 290, w: 320 },
    { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'cur', q: 'persona4', x: 690, t: 'Curioso' },
    { id: 'tk', o: 'papel', x: 260, y: 520, z: 1.6 }, { id: 'leo', b: '¡Lo leo!', x: 690, y: 345 },
  ]),
  cors: V.teatro('calle', [
    { id: 'no', r: 'no autentica ni cifra', x: 400, y: 130, w: 450, c: 'ko' }, { id: 'si', r: 'qué orígenes leen', x: 400, y: 260, w: 390, c: 'verde' },
    { id: 'nav', o: 'portatil', x: 130, z: 1.3, t: 'Navegador' }, { id: 'pol', q: 'policia', x: 400, t: 'CORS' }, { id: 'sv', o: 'servidor', x: 690, t: 'API' },
    { id: 'so', o: 'sobre', x: 610, y: 450 },
  ]),
  nodos: V.teatro('datos', [
    { id: 'loc', r: 'la sesión es local', x: 400, y: 120, w: 390, c: 'ko' }, { id: 'fix', r: 'fuera o replicada', x: 400, y: 230, w: 390, c: 'verde' }, { id: 'key', r: 'claves, nombre y esquema', x: 400, y: 340, w: 480 },
    { id: 'n1', o: 'servidor', x: 140, t: 'Nodo 1' }, { id: 'n2', o: 'servidor', x: 660, t: 'Nodo 2' },
    { id: 'us', q: 'persona2', x: 300, t: 'Usuaria' }, { id: 'ses', e: '🎫', x: 90, y: 345, s: 80 }, { id: 'eh', b: '¿Y mi sesión?', x: 500, y: 345 },
  ]),
  // --- Esquemas ---
  camino: V.columnas([
    { id: 'java', t: 'Java', c: 'amb', l: [{ id: 'j1', t: 'código .java' }, { id: 'j2', t: 'compilador' }, { id: 'j3', t: 'bytecode' }, { id: 'j4', t: 'JVM + JIT' }, { id: 'j5', t: 'código nativo' }] },
    { id: 'net', t: '.NET', c: 'verde', l: [{ id: 'n1', t: 'código C#' }, { id: 'n2', t: 'compilador' }, { id: 'n3', t: 'CIL' }, { id: 'n4', t: 'CLR + JIT' }, { id: 'n5', t: 'código nativo' }] },
  ]),
  siglas: V.tarjetas([
    { id: 'clr', g: 'CLR', t: 'el motor' }, { id: 'cil', g: 'CIL', t: 'intermedio' }, { id: 'bcl', g: 'BCL', t: 'biblioteca base' },
    { id: 'cts', g: 'CTS', t: 'sistema de tipos', c: 'amb' }, { id: 'cls', g: 'CLS', t: 'entre lenguajes', c: 'amb' },
    { id: 'asm', e: '📦', t: 'assembly: despliega', c: 'verde' }, { id: 'ns', e: '🏷️', t: 'namespace: nombra', c: 'gris' },
  ], { titulo: 'Las siglas' }),
  capas: V.capas([
    { id: 'cli', t: 'Cliente', c: 'gris' }, { id: 'web', t: 'Web', s: 'HTTP y validar' }, { id: 'neg', t: 'Negocio', s: 'reglas', c: 'verde' }, { id: 'per', t: 'Persistencia', s: 'objetos a datos', c: 'amb' }, { id: 'sis', t: 'Sistemas', s: 'bases y colas', c: 'gris' },
  ], { titulo: 'Las capas' }),
  perfiles: V.columnas([
    { id: 'core', t: 'Core', c: 'verde', l: [{ id: 'c1', t: 'CDI Lite' }, { id: 'c2', t: 'REST' }, { id: 'c3', t: 'JSON' }] },
    { id: 'webp', t: 'Web', l: [{ id: 'w1', t: 'Core +' }, { id: 'w2', t: 'Servlet y Faces' }, { id: 'w3', t: 'Persistence' }] },
    { id: 'plat', t: 'Platform', c: 'amb', l: [{ id: 'p1', t: 'Web +' }, { id: 'p2', t: 'Messaging' }, { id: 'p3', t: 'Enterprise Beans' }] },
  ], { titulo: 'Tres perfiles' }),
  paquetes: V.tarjetas([
    { id: 'jar', g: 'JAR', t: 'clases y recursos' }, { id: 'war', g: 'WAR', t: 'aplicación web', c: 'verde' }, { id: 'ear', g: 'EAR', t: 'WAR y JAR juntos', c: 'amb' },
    { id: 'lib', e: '📚', t: 'WEB-INF/lib: bibliotecas', c: 'claro' },
  ], { titulo: 'Empaquetar' }),
  netfw: V.columnas([
    { id: 'mod', t: '.NET moderno', c: 'verde', l: [{ id: 'm1', t: 'código abierto' }, { id: 'm2', t: 'varios sistemas' }, { id: 'm3', t: 'sin «Core» desde la 5' }] },
    { id: 'fw', t: '.NET Framework', c: 'gris', l: [{ id: 'f1', t: 'el original' }, { id: 'f2', t: 'Windows' }, { id: 'f3', t: 'mantenimiento' }] },
  ]),
  vidas: V.tarjetas([
    { id: 'tra', e: '🥤', t: 'transient', s: 'nuevo cada vez' }, { id: 'sco', e: '🍽️', t: 'scoped', s: 'uno por petición', c: 'verde' }, { id: 'sin', e: '🗿', t: 'singleton', s: 'uno por aplicación', c: 'amb' },
  ], { cols: 3, titulo: 'Duración del servicio' }),
  equiv: V.tabla(['', 'Jakarta', '.NET'], [
    { id: 'orm', c: ['ORM', 'Persistence', 'EF Core'] }, { id: 'ses', c: ['Contexto', 'EntityManager', 'DbContext'] }, { id: 'con', c: ['Consultas', 'JPQL', 'LINQ'] },
    { id: 'gua', c: ['Guardar', 'flush + commit', 'SaveChanges'] }, { id: 'baj', c: ['Por debajo', 'JDBC', 'ADO.NET'] },
  ], { titulo: 'Equivalencias' }),
  estados: V.red([
    { id: 'new', x: 140, y: 190, t: 'new', c: 'gris' }, { id: 'man', x: 400, y: 340, t: 'managed', c: 'verde' }, { id: 'det', x: 660, y: 190, t: 'detached', c: 'amb' }, { id: 'rem', x: 400, y: 540, t: 'removed', c: 'ko' },
  ], [
    { id: 'per', a: 'new', b: 'man', t: 'persist', flecha: true }, { id: 'sep', a: 'man', b: 'det', t: 'se separa', flecha: true }, { id: 'del', a: 'man', b: 'rem', t: 'remove', flecha: true },
  ], { titulo: 'Estados de una entidad' }),
  llaves: V.tarjetas([
    { id: 'oauth', e: '🤝', t: 'OAuth 2.0', s: 'delega acceso' }, { id: 'oidc', e: '🪪', t: 'OpenID Connect', s: 'añade identidad', c: 'verde' },
  ], { titulo: 'Identidad' }),
  pantallas: V.tabla(['', 'Java', '.NET'], [
    { id: 'ser', c: ['En servidor', 'Faces, JSP', 'Razor'] }, { id: 'comp', c: ['Componentes', 'Faces u otros', 'Blazor'] }, { id: 'api', c: ['API HTTP', 'Jakarta REST', 'Minimal APIs'] },
    { id: 'tr', c: ['Tiempo real', 'WebSocket', 'SignalR'] }, { id: 'mov', c: ['Móvil', 'externas', 'MAUI'] },
  ], { titulo: 'Interfaces web y API' }),
  escritorio: V.tarjetas([
    { id: 'sw', g: 'Swing', t: 'de Java SE' }, { id: 'fx', g: 'JavaFX', t: 'fuera del JDK desde 11' }, { id: 'jsp', g: 'JSP', t: 'se compila en servlet' },
    { id: 'wpf', g: 'WPF', t: 'XAML y MVVM', c: 'verde' }, { id: 'wf', g: 'Forms', t: 'controles y eventos', c: 'verde' }, { id: 'maui', g: 'MAUI', t: 'móvil y escritorio', c: 'verde' },
  ], { titulo: 'Pantallas' }),
  suma: V.grande([
    { id: 'uno', g: '1', t: 'por la cola' }, { id: 'cuatro', g: '4', t: 'por el tema' }, { id: 'cinco', g: '5', t: 'en total' },
  ]),
}));
