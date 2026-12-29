// Dibujos del tema 60.
DIBUJOS(V => ({
  // --- Correo ---
  carta: V.teatro('calle', [
    { id: 'rec', r: 'Received', x: 410, y: 140, c: 'gris' }, { id: 'pu1', r: '587 o 465', x: 140, y: 240 }, { id: 'pu2', r: 'puerto 25', x: 410, y: 240 }, { id: 'sv', r: 'Sieve', x: 620, y: 240, c: 'verde' },
    { id: 'bz', e: '📫', x: 730, y: 575, s: 70 },
    { id: 'yo', q: 'alumno', x: 60, t: 'Tú' }, { id: 'msa', q: 'funcionaria', x: 200, t: 'MSA' }, { id: 'mta', q: 'funcionario', x: 340, t: 'MTA' }, { id: 'mt2', q: 'obrera', x: 480, t: 'MTA' }, { id: 'mda', q: 'persona', x: 620, t: 'MDA' },
    { id: 'so', o: 'sobre', x: 130, y: 350, z: .9 },
  ]),
  mx: V.teatro('datos', [
    { id: 'r1', r: 'MX 10', x: 410, y: 320, w: 130, c: 'verde' }, { id: 'r2', r: 'MX 20', x: 565, y: 320, w: 130 }, { id: 'r3', r: 'MX 20', x: 720, y: 320, w: 130 },
    { id: 'nulo', r: 'MX 0 «.» : no recibo', x: 560, y: 230, w: 370, c: 'amb' },
    { id: 'alias', r: 'nunca CNAME', x: 600, y: 150, c: 'ko' },
    { id: 's1', o: 'servidor', x: 410, z: .9, t: 'correo1' }, { id: 's2', o: 'servidor', x: 565, z: .9, t: 'correo2' }, { id: 's3', o: 'servidor', x: 720, z: .9, t: 'correo3' },
    { id: 'ko', e: '💥', x: 410, y: 500, s: 100 },
    { id: 'mta', q: 'funcionario', x: 75, t: 'MTA' }, { id: 'dns', q: 'funcionaria', x: 225, t: 'DNS' },
    { id: 'so', o: 'sobre', x: 312, y: 500, z: .6 },
    { id: 'b1', b: '¿Sus MX?', x: 90, y: 340 }, { id: 'b2', b: 'Tres', x: 225, y: 250 },
  ]),
  puertas: V.teatro('calle', [
    { id: 'abre', r: 'open relay', x: 400, y: 150, c: 'ko' }, { id: 'loc', r: 'ana@organismo.example', x: 270, y: 250, w: 420, c: 'verde' }, { id: 'aut', r: 'autentícate', x: 660, y: 250, w: 250 },
    { id: 'p25', o: 'puerta', x: 225, t: 'Puerto 25' }, { id: 'p587', o: 'puerta', x: 565, t: 'Puerto 587' },
    { id: 'ext', q: 'funcionario', x: 70, t: 'Otro' }, { id: 'hk', q: 'hacker', x: 70, t: 'Extraño' }, { id: 'srv', q: 'policia', x: 395, t: 'Servidor' }, { id: 'yo', q: 'alumno', x: 725, t: 'Tú' },
    { id: 'so', o: 'sobre', x: 150, y: 500, z: .7 },
  ]),
  smtp: V.teatro('sala', [
    { id: 'cli', q: 'informatica', x: 130, t: 'Cliente' }, { id: 'srv', q: 'funcionario', x: 635, t: 'Servidor' },
    { id: 'so', o: 'sobre', x: 230, y: 500 },
    { id: 'ehlo', b: 'EHLO', x: 150, y: 345, de: 'cli' }, { id: 'from', b: 'MAIL FROM', x: 150, y: 345, de: 'cli' }, { id: 'rcpt', b: 'RCPT TO', x: 150, y: 345, de: 'cli' }, { id: 'data', b: 'DATA', x: 150, y: 345, de: 'cli' },
    { id: 'c354', b: '354: envía', x: 650, y: 345, de: 'srv' }, { id: 'ok', b: '250: me encargo', x: 625, y: 345, w: 290, de: 'srv' },
  ]),
  codigos: V.tarjetas([
    { id: 'c2', g: '2yz', t: 'Éxito', s: '250: sigue', c: 'verde' }, { id: 'c3', g: '3yz', t: 'Faltan datos', s: '354: envíalos' },
    { id: 'c4', g: '4yz', t: 'Temporal', s: '451: reintenta', c: 'amb' }, { id: 'c5', g: '5yz', t: 'Permanente', s: '550: no insistas', c: 'ko' },
  ], { titulo: 'La primera cifra' }),
  sobrecab: V.columnas([
    { id: 'so', t: 'Sobre', c: 'amb', l: [{ id: 'mf', t: 'MAIL FROM: errores' }, { id: 'rt', t: 'RCPT TO: entrega' }, { id: 'oc', t: 'aquí va la copia oculta' }] },
    { id: 'ca', t: 'Cabeceras', c: 'claro', l: [{ id: 'fr', t: 'From' }, { id: 'to', t: 'To' }, { id: 'cc', t: 'Cc' }] },
  ]),
  cola: V.teatro('oficina', [
    { id: 't30', r: 'cada 30 min o más', x: 210, y: 140, w: 360 }, { id: 'dias', r: '4 o 5 días o más', x: 590, y: 140, w: 350 }, { id: 'dsn', r: 'MAIL FROM:<>', x: 400, y: 240, w: 310, c: 'gris' },
    { id: 'mta', q: 'funcionaria', x: 90, t: 'Tu MTA' }, { id: 'rem', q: 'persona4', x: 710, t: 'Remoto' },
    { id: 'so1', o: 'sobre', x: 230, y: 600 }, { id: 'so2', o: 'sobre', x: 340, y: 600 }, { id: 'so3', o: 'sobre', x: 450, y: 600 },
    { id: 'no', b: '451: luego', x: 690, y: 345 }, { id: 'av', o: 'papel', x: 230, y: 480 },
  ]),
  base64: V.barras([
    { id: 'pdf', v: .75, g: '12', t: 'PDF, MiB', c: 'verde' }, { id: 'lim', v: .9375, g: '15', t: 'Límite', c: 'gris' }, { id: 'b64', v: 1, g: '16', t: 'En Base64', c: 'ko' },
  ], { titulo: 'El adjunto engorda' }),
  mime: V.arbol({ id: 'raiz', t: 'Mensaje MIME' }, [
    { id: 'mix', t: 'mixed', c: 'amb', l: [{ id: 'm1', t: 'texto' }, { id: 'm2', t: '+ PDF' }] },
    { id: 'alt', t: 'alternative', c: 'verde', l: [{ id: 'a1', t: 'en texto' }, { id: 'a2', t: 'o en HTML' }] },
    { id: 'b', t: 'Base64', c: 'ko', l: [{ id: 'b1', t: 'codifica' }, { id: 'b2', t: 'no cifra' }] },
  ]),
  formatos: V.columnas([
    { id: 'mb', t: 'mbox', c: 'gris', l: [{ id: 'mb1', t: 'muchos mensajes en un fichero' }, { id: 'mb2', t: 'exige bloqueo' }] },
    { id: 'md', t: 'Maildir', c: 'verde', l: [{ id: 'md1', t: 'un fichero por mensaje' }, { id: 'md2', t: 'tmp · new · cur' }] },
  ]),
  buzon: V.teatro('oficina', [
    { id: 'pop', r: 'POP3: una lista', x: 200, y: 140, w: 330, c: 'gris' }, { id: 'imap', r: 'IMAP: en el servidor', x: 600, y: 140, w: 370, c: 'verde' }, { id: 'leido', r: '✔ leído', x: 690, y: 320, w: 180, c: 'verde' },
    { id: 'srv', o: 'servidor', x: 690, t: 'Buzón' },
    { id: 'mo', o: 'movil', x: 250 }, { id: 'pc', o: 'portatil', x: 400 },
    { id: 'yo', q: 'alumno', x: 90, t: 'Tú' },
    { id: 'so', o: 'sobre', x: 565, y: 500 },
  ]),
  popimap: V.columnas([
    { id: 'p', t: 'POP3', c: 'gris', l: [{ id: 'p1', t: 'DELE: solo marca' }, { id: 'p2', t: 'QUIT: confirma' }, { id: 'p3', t: 'número y UIDL' }] },
    { id: 'i', t: 'IMAP', c: 'verde', l: [{ id: 'i1', t: '\\Deleted: marca' }, { id: 'i2', t: 'EXPUNGE: elimina' }, { id: 'i3', t: 'UID con UIDVALIDITY' }] },
  ]),
  puertos: V.tarjetas([
    { id: 'p25', g: '25', t: 'entre servidores', c: 'gris' }, { id: 'p587', g: '587', t: 'envío', s: 'STARTTLS', c: 'amb' }, { id: 'p465', g: '465', t: 'envío', s: 'TLS implícito', c: 'verde' },
    { id: 'pop', g: '110 · 995', t: 'POP3', s: 'en 995, TLS' }, { id: 'imap', g: '143 · 993', t: 'IMAP', s: 'en 993, TLS' }, { id: 'stls', g: 'STLS', t: 'en POP3', s: 'eleva a TLS', c: 'amb' },
  ], { titulo: 'Puertos del correo' }),
  cifrado: V.teatro('calle', [
    { id: 'extremo', r: 'S/MIME u OpenPGP', x: 400, y: 140, w: 370, c: 'verde' }, { id: 't1', r: 'TLS', x: 190, y: 250, w: 130 }, { id: 't2', r: 'TLS', x: 560, y: 250, w: 130 }, { id: 'claro', r: 'en claro', x: 375, y: 320, w: 200, c: 'ko' },
    { id: 'yo', q: 'alumno', x: 75, t: 'Tú' }, { id: 'mta', q: 'funcionario', x: 375, t: 'MTA' }, { id: 'ana', q: 'persona2', x: 715, t: 'Ana' },
    { id: 'so', o: 'sobre', x: 165, y: 500 },
  ]),
  sello: V.teatro('sala', [
    { id: 'from', r: 'From: organismo.example', x: 400, y: 130, w: 440 }, { id: 'spf', r: 'SPF: la IP y el sobre', x: 205, y: 230, w: 380, c: 'gris' }, { id: 'dkim', r: 'DKIM: firma d=', x: 610, y: 230, w: 330, c: 'gris' },
    { id: 'spf2', r: 'rebotes.proveedor.example', x: 205, y: 320, w: 390, c: 'claro' }, { id: 'dkim2', r: 'd=proveedor.example', x: 610, y: 320, w: 340, c: 'claro' },
    { id: 'dkim3', r: 'd=organismo.example', x: 610, y: 320, w: 340, c: 'verde' },
    { id: 'pro', q: 'funcionario', x: 80, t: 'Proveedor' }, { id: 'rec', q: 'policia', x: 560, t: 'Receptor' },
    { id: 'so', o: 'sobre', x: 180, y: 500 },
    { id: 'mal', e: '❌', x: 690, y: 500, s: 90 }, { id: 'bien', e: '✅', x: 690, y: 500, s: 90 },
  ]),
  reenvio: V.teatro('sala', [
    { id: 'from', r: 'From: organismo.example', x: 400, y: 130, w: 440 }, { id: 'sfail', r: 'SPF: fail', x: 205, y: 230, w: 240, c: 'ko' }, { id: 'dkim', r: 'd=organismo.example ✔', x: 600, y: 230, w: 360, c: 'verde' },
    { id: 'ree', q: 'persona4', x: 80, t: 'Reenviador' }, { id: 'rec', q: 'policia', x: 560, t: 'Receptor' },
    { id: 'so', o: 'sobre', x: 180, y: 500 },
    { id: 'bien', e: '✅', x: 690, y: 500, s: 90 },
  ]),
  filtro: V.teatro('oficina', [
    { id: 'grey', r: 'greylisting: 4yz', x: 205, y: 140, w: 350 }, { id: 'ens', r: 'ENS: mp.s.1', x: 600, y: 140, w: 290, c: 'verde' }, { id: 'lim', r: 'límite por usuario', x: 205, y: 240, w: 350, c: 'gris' },
    { id: 'spam', q: 'hacker', x: 80, t: 'Nuevo' }, { id: 'fil', q: 'policia', x: 420, t: 'Filtro' }, { id: 'leg', q: 'funcionaria', x: 710, t: 'Buzón' },
    { id: 'so', o: 'sobre', x: 180, y: 500 },
    { id: 'luego', b: 'Vuelve luego', x: 420, y: 345 },
  ]),
  // --- Contenedores y Kubernetes ---
  cocina: V.teatro('sala', [
    { id: 'ri', r: 'imagen', x: 340, y: 340, w: 190 }, { id: 'rc', r: 'contenedor', x: 570, y: 340, w: 230, c: 'verde' }, { id: 'nuc', r: 'mismo núcleo', x: 480, y: 160, w: 290, c: 'gris' }, { id: 'vol', r: 'volumen', x: 180, y: 240, w: 200, c: 'amb' },
    { id: 'mesa', o: 'mesa', x: 480, w: 320 },
    { id: 'coc', q: 'persona3', x: 100, t: 'Docker' },
    { id: 'rec', e: '📜', x: 340, y: 512, s: 100 }, { id: 'pl1', e: '🍲', x: 485, y: 512, s: 90 }, { id: 'pl2', e: '🍲', x: 645, y: 512, s: 100 },
    { id: 'caja', e: '🗄️', x: 750, y: 590, s: 66 },
  ]),
  etiquetas: V.tarjetas([
    { id: 'ns', e: '👀', t: 'Espacios de nombres', s: 'qué ve cada uno' }, { id: 'cg', e: '⚖️', t: 'cgroups', s: 'cuánta CPU y memoria' },
    { id: 'tag', e: '🏷️', t: 'Etiqueta', s: 'se puede mover', c: 'amb' }, { id: 'dig', e: '🔒', t: 'Digest', s: 'fija el contenido', c: 'verde' },
  ], { titulo: 'Aislar y nombrar' }),
  dockerfile: V.codigo([
    { id: 'from', x: 'FROM base-minima:1.0' }, { id: 'copy', x: 'COPY avisos /app/avisos' }, { id: 'exp', x: 'EXPOSE 8080' },
    { id: 'ent', x: 'ENTRYPOINT ["/app/avisos"]' }, { id: 'cmd', x: 'CMD ["--modo", "normal"]' },
    { id: 'run', x: 'docker run -p 8080:80 imagen', c: 'amb' }, { id: 'down', x: 'docker compose down   # deja volúmenes', c: 'verde' },
  ]),
  k8s: V.red([
    { id: 'etcd', x: 130, y: 140, e: '🗃️', t: 'etcd', w: 220 }, { id: 'api', x: 400, y: 140, e: '🚪', t: 'apiserver', w: 220, c: 'amb' }, { id: 'sch', x: 670, y: 140, e: '🧭', t: 'scheduler', w: 220 },
    { id: 'ctl', x: 400, y: 320, e: '🔁', t: 'controladores', w: 240 },
    { id: 'kl', x: 130, y: 520, e: '👷', t: 'kubelet', w: 220, c: 'verde' }, { id: 'cri', x: 400, y: 520, e: '📦', t: 'containerd', w: 220, c: 'verde' }, { id: 'kp', x: 670, y: 520, e: '🔀', t: 'kube-proxy', w: 220, c: 'verde' },
  ], [
    { id: 'l1', a: 'api', b: 'etcd' }, { id: 'l2', a: 'api', b: 'sch' }, { id: 'l3', a: 'api', b: 'ctl' },
  ]),
  replicas: V.teatro('oficina', [
    { id: 'q3', r: 'quiero 3 réplicas', x: 200, y: 150, w: 350 }, { id: 'ds', r: 'DaemonSet: 1 por nodo', x: 590, y: 150, w: 380, c: 'gris' }, { id: 'st', r: 'StatefulSet: identidad', x: 590, y: 250, w: 380, c: 'gris' },
    { id: 'ctl', q: 'funcionario', x: 100, t: 'Deployment' },
    { id: 'p1', q: 'obrera', x: 290, t: 'Pod' }, { id: 'p2', q: 'obrera', x: 430, t: 'Pod' }, { id: 'p3', q: 'obrera', x: 570, t: 'Pod' }, { id: 'p4', q: 'obrera', x: 720, t: 'Pod' },
    { id: 'falta', b: '¡Falta uno!', x: 100, y: 345 },
  ]),
  sondas: V.teatro('oficina', [
    { id: 'liv', r: 'liveness: reinicia', x: 200, y: 130, w: 360, c: 'ko' }, { id: 'rea', r: 'readiness: sin tráfico', x: 590, y: 130, w: 390 }, { id: 'sta', r: 'startup: espera', x: 200, y: 230, w: 330, c: 'gris' }, { id: 'sec', r: 'Secret en etcd', x: 600, y: 230, w: 300, c: 'gris' },
    { id: 'bd', o: 'servidor', x: 700, t: 'Base de datos' },
    { id: 'son', q: 'funcionaria', x: 130, t: 'Sonda' }, { id: 'pod', q: 'obrera', x: 390, t: 'Pod' },
    { id: 'ko', e: '💥', x: 700, y: 500, s: 100 },
    { id: 'ok', b: '¿Estás vivo?', x: 140, y: 345 },
  ]),
  cuentas: V.grande([
    { id: 'hpa', g: '6', t: 'réplicas: 4 × 90 / 60' }, { id: 'rol', g: '3 y 5', t: 'mínimo disponibles y máximo total' },
  ], { titulo: 'Dos cuentas' }),
  diag: V.pasos([
    { id: 'get', t: 'get', s: 'el estado' }, { id: 'des', t: 'describe', s: 'condiciones y eventos' }, { id: 'log', t: 'logs --previous', s: 'la instancia que murió' }, { id: 'exe', t: 'exec', s: 'comprobar dentro' },
  ], { titulo: 'Diagnosticar en orden' }),
  // --- Microservicios y nube ---
  micro: V.teatro('calle', [
    { id: 'idem', r: 'idempotente', x: 610, y: 150, w: 270, c: 'verde' }, { id: 'saga', r: 'saga: compensar', x: 220, y: 150, w: 330 }, { id: 'cc', r: 'cortacircuitos', x: 400, y: 250, w: 300, c: 'gris' },
    { id: 'ped', q: 'funcionario', x: 100, t: 'Pedidos' }, { id: 'cob', q: 'funcionaria', x: 690, t: 'Cobros' },
    { id: 'so', o: 'sobre', x: 215, y: 500 }, { id: 'so2', o: 'sobre', x: 330, y: 500 },
    { id: 'b', b: 'Ya está cobrado', x: 660, y: 345, w: 290 },
  ]),
  viaje: V.teatro('calle', [
    { id: 'saga', r: 'saga: compensar', x: 400, y: 150, w: 330, c: 'verde' },
    { id: 'yo', q: 'alumno', x: 110, t: 'Tú' },
    { id: 'hot', e: '🏨', x: 370, y: 580, s: 170, t: 'Hotel' }, { id: 'avi', e: '✈️', x: 640, y: 560, s: 150, t: 'Vuelo' },
    { id: 'ko', r: 'falla', x: 640, y: 330, w: 150, c: 'ko' }, { id: 'x', r: 'reserva cancelada', x: 370, y: 330, w: 340, c: 'gris' },
  ]),
  canario: V.barras([
    { id: 'v1', v: .95, g: '95 %', t: 'versión vieja', c: 'gris' }, { id: 'v2', v: .05, g: '5 %', t: 'canario', c: 'amb' },
  ], { titulo: 'Desviar poco a poco' }),
  nist: V.tarjetas([
    { id: 'auto', e: '🙋', t: 'Autoservicio' }, { id: 'red', e: '🌐', t: 'Acceso por red' }, { id: 'agr', e: '🧺', t: 'Recursos agrupados' },
    { id: 'ela', e: '🎈', t: 'Elasticidad' }, { id: 'med', e: '📏', t: 'Servicio medido' }, { id: 'n', g: '5-3-4', c: 'amb' },
  ], { titulo: 'La nube según NIST' }),
  nube: V.tabla(['', 'IaaS', 'PaaS', 'SaaS'], [
    { id: 'hw', c: ['Hardware', 'proveedor', 'proveedor', 'proveedor'] }, { id: 'so', c: ['Sistema', 'tú', 'proveedor', 'proveedor'] },
    { id: 'cod', c: ['Código', 'tú', 'tú', 'proveedor'] }, { id: 'dat', c: ['Datos y usuarios', 'tú', 'tú', 'tú'] },
  ], { titulo: 'Quién mantiene qué' }),
  despliegue: V.tarjetas([
    { id: 'pri', e: '🏠', t: 'Privada', s: 'una sola organización' }, { id: 'pub', e: '🏙️', t: 'Pública', s: 'público general' },
    { id: 'hib', e: '🔗', t: 'Híbrida', s: 'integradas', c: 'verde' }, { id: 'com', e: '🤝', t: 'Comunitaria', s: 'necesidades comunes', c: 'amb' },
  ], { titulo: 'Para quién es' }),
  escala: V.teatro('datos', [
    { id: 'ver', r: 'vertical', x: 180, y: 150, w: 220, c: 'gris' }, { id: 'hor', r: 'horizontal', x: 590, y: 150, w: 250, c: 'verde' }, { id: 'zona', r: 'una sola zona', x: 590, y: 250, w: 290, c: 'ko' },
    { id: 'gr', o: 'servidor', x: 250, z: 1.2 }, { id: 's1', o: 'servidor', x: 455, z: .8 }, { id: 's2', o: 'servidor', x: 590, z: .8 }, { id: 's3', o: 'servidor', x: 725, z: .8 },
    { id: 'yo', q: 'alumno', x: 75, t: 'Tú' },
    { id: 'rayo', e: '💥', x: 590, y: 520, s: 120 },
  ]),
  sla: V.grande([
    { id: 'mes', g: '43.200', t: 'minutos en 30 días' }, { id: 'n3', g: '43,2 min', t: 'de caída con 99,9 %' },
  ], { titulo: 'El margen del SLA' }),
  salida: V.teatro('calle', [
    { id: 'est', r: 'salida pactada antes', x: 400, y: 140, w: 390, c: 'verde' }, { id: 'al', r: 'alerta: no frena', x: 210, y: 240, w: 330 }, { id: 'nub', r: 'op.nub.1', x: 620, y: 240, w: 220, c: 'gris' },
    { id: 'ed', o: 'edificio', x: 680, t: 'Proveedor' },
    { id: 'yo', q: 'alumno', x: 110, t: 'Tú' },
    { id: 'caja', e: '📦', x: 520, y: 590, s: 100 },
    { id: 'no', b: 'No puedo exportar', x: 190, y: 345, w: 320 },
  ]),
}));
