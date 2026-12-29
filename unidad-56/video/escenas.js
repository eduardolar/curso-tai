// Dibujos del tema 56.
DIBUJOS(V => {
  return {
    // --- Teatro ---
    gancho: V.teatro('oficina', [
      { id: 'me', o: 'mesa', x: 400, w: 190 }, { id: 'pc', o: 'portatil', x: 400, y: 512 },
      { id: 'ge', q: 'funcionaria', x: 140, t: 'Gestora' }, { id: 'cu', q: 'persona4', x: 720, m: 1 },
      { id: 'cif', r: 'disco cifrado', x: 200, y: 180, c: 'verde' }, { id: 'abi', r: 'sesión abierta', x: 600, y: 180, c: 'ko' },
      { id: 'dud', e: '❓', x: 400, y: 320, s: 90 }, { id: 'blo', r: 'bloquear pantalla', x: 400, y: 290, c: 'verde' },
    ]),
    pide: V.teatro('oficina', [
      { id: 'ciu', q: 'persona', x: 130, t: 'Ciudadano' }, { id: 'func', o: 'portatil', x: 300, y: 560 },
      { id: 'q1', b: '¿Otra vez?', x: 130, y: 345 },
      { id: 'p1', r: 'mismos datos', x: 420, y: 160, w: 260, c: 'claro' }, { id: 'p2', r: 'mismos datos', x: 500, y: 260, w: 260, c: 'claro' }, { id: 'p3', r: 'mismos datos', x: 580, y: 360, w: 260, c: 'claro' },
      { id: 'ok', r: 'usabilidad', x: 180, y: 250, c: 'verde' },
    ]),
    rampa: V.teatro('calle', [
      { id: 'sede', o: 'edificio', x: 690, z: 1.1, t: 'Sede' },
      { id: 'may', q: 'mayor', x: 130 }, { id: 'mal', e: '🧳', x: 225, y: 600, s: 80 },
      { id: 'mad', q: 'persona2', x: 290 }, { id: 'ma', e: '🛒', x: 432, y: 600, s: 80 },
      { id: 'ori', r: 'desde el origen', x: 400, y: 170, c: 'verde' }, { id: 'apo', r: 'con productos de apoyo', x: 400, y: 280, w: 420 },
    ]),
    ajuste: V.teatro('oficina', [
      { id: 'per', q: 'persona3', x: 170 }, { id: 'fun', q: 'funcionaria', x: 600, t: 'Administración' },
      { id: 'pide', b: 'Necesito letra grande', x: 190, y: 345, w: 330 },
      { id: 'aj', r: 'ajuste razonable', x: 420, y: 170, c: 'verde' },
    ]),
    borra: V.teatro('oficina', [
      { id: 'me', o: 'mesa', x: 500, w: 260 }, { id: 'pc', o: 'portatil', x: 450, y: 512 },
      { id: 'us', q: 'funcionario', x: 150 }, { id: 'exp', o: 'papel', x: 580, y: 512 },
      { id: 'boom', e: '💥', x: 580, y: 420, s: 100 }, { id: 'des', r: '↩️ Deshacer', x: 400, y: 220, c: 'verde' },
    ]),
    lector: V.teatro('sala', [
      { id: 'cie', q: 'persona2', x: 150 }, { id: 'lec', e: '🔊', x: 270, y: 500, s: 90 },
      { id: 'btn', r: 'botón Filtrar', x: 620, y: 500, w: 260, c: 'gris' },
      { id: 'nfev', r: 'nombre · función · estado · valor', x: 400, y: 150, w: 720 }, { id: 'foco', r: 'Tab: en orden', x: 600, y: 270, c: 'verde' },
      { id: 'res', b: '24 expedientes', x: 210, y: 345, de: 'cie' }, { id: 'dice', r: 'polite: espera', x: 210, y: 250, c: 'verde' },
    ]),
    prueba: V.teatro('oficina', [
      { id: 'fac', q: 'profesora', x: 90, t: 'Facilita' }, { id: 'u1', q: 'persona', x: 420, t: 'Usuario' }, { id: 'u2', q: 'persona2', x: 650, t: 'Usuaria' },
      { id: 'tar', r: 'tareas reales', x: 540, y: 190 }, { id: 'nada', b: 'No doy pistas', x: 110, y: 345 },
    ]),
    robo: V.teatro('noche', [
      { id: 'pc', o: 'portatil', x: 300, y: 560, t: 'Apagado' }, { id: 'lad', q: 'hacker', x: 740, m: 1 },
      { id: 'cif', r: 'disco cifrado', x: 300, y: 260, c: 'verde' }, { id: 'bl', r: 'BitLocker · TPM', x: 300, y: 160, w: 320 },
    ]),
    copia: V.teatro('datos', [
      { id: 'srv', o: 'servidor', x: 690, t: 'Nube' }, { id: 'pc', o: 'portatil', x: 150, y: 560 }, { id: 'arch', o: 'papel', x: 150, y: 420 },
      { id: 'nube', r: 'sincroniza', x: 495, y: 500, w: 220, c: 'gris' }, { id: 'hk', q: 'hacker', x: 760, m: 1 },
      { id: 'cand', e: '🔒', x: 690, y: 320, s: 90 }, { id: 'bak', r: 'copia aparte', x: 430, y: 170, c: 'verde' },
    ]),
    csrf: V.teatro('datos', [
      { id: 'vic', q: 'persona2', x: 110, t: 'Usuaria' }, { id: 'srv', o: 'servidor', x: 690, t: 'Servicio' }, { id: 'hk', q: 'hacker', x: 390, t: 'Atacante' },
      { id: 'ses', r: '🍪 sesión', x: 130, y: 250, c: 'claro' }, { id: 'trampa', b: 'Pincha aquí', x: 390, y: 345 },
      { id: 'so', o: 'sobre', x: 200, y: 500, z: 1.1 }, { id: 'tok', r: 'token anti-CSRF', x: 560, y: 160, c: 'verde' }, { id: 'ho', r: 'HttpOnly · Secure', x: 560, y: 255, w: 340 }, { id: 'sam', r: 'SameSite y origen', x: 560, y: 255, w: 340 },
    ]),
    expediente: V.teatro('oficina', [
      { id: 'ges', q: 'funcionario', x: 130, t: 'Gestor' }, { id: 'srv', o: 'servidor', x: 700, t: 'Servidor' }, { id: 'pol', q: 'policia', x: 560 },
      { id: 'e403', r: '403 prohibido', x: 560, y: 170, w: 280, c: 'ko' },
      { id: 'e42', r: 'exp. 1842', x: 280, y: 160, w: 210, c: 'verde' }, { id: 'e43', r: 'exp. 1843', x: 300, y: 260, w: 210, c: 'ko' },
    ]),
    reto: V.teatro('sala', [
      { id: 'cie', q: 'persona3', x: 130 }, { id: 'pol', q: 'policia', x: 600, t: 'Control' },
      { id: 'cap', r: '🧩 reto visual', x: 390, y: 250, c: 'ko' }, { id: 'eq', r: '🔊 otra vía', x: 390, y: 170, c: 'verde' },
      { id: 'avi', r: '⏱️ avisa y alarga', x: 365, y: 335, w: 330 },
    ]),
    quiosco: V.teatro('calle', [
      { id: 'pie', o: 'podio', x: 580, w: 90, h: 235 }, { id: 'pc', o: 'portatil', x: 580, y: 260, z: 1.3 }, { id: 'sil', e: '🧑‍🦽', x: 180, y: 600, s: 170 },
      { id: 'mal', r: 'no llega', x: 340, y: 280, w: 220, c: 'ko' },
    ]),
    carrera: V.teatro('oficina', [
      { id: 'u1', q: 'persona', x: 220 }, { id: 'u2', q: 'persona2', x: 620 },
      { id: 'a', r: '⏱️ un rato', x: 420, y: 180, w: 260, c: 'verde' }, { id: 'b', r: '⏱️ el doble', x: 620, y: 290, w: 260, c: 'ko' },
    ]),
    edr: V.teatro('oficina', [
      { id: 'me', o: 'mesa', x: 300, w: 240 }, { id: 'pc', o: 'portatil', x: 300, y: 512 }, { id: 'bic', e: '🐛', x: 300, y: 380, s: 90 },
      { id: 'inf', q: 'informatica', x: 720, m: 1, t: 'EDR' },
    ]),
    muros: V.teatro('datos', [
      { id: 'm1', o: 'muro', x: 420, z: .9 }, { id: 'm2', o: 'muro', x: 660, z: .9 }, { id: 'hk', q: 'hacker', x: 90 },
      { id: 'r1', r: 'varias capas', x: 540, y: 220, c: 'verde' },
    ]),
    salir: V.teatro('oficina', [
      { id: 'us', q: 'persona2', x: 600, m: 1 }, { id: 'srv', o: 'servidor', x: 700, t: 'Servidor' }, { id: 'ck', r: '🍪 sesión', x: 520, y: 300, c: 'claro' },
      { id: 'inv', r: 'invalidada', x: 520, y: 200, c: 'verde' },
    ]),
    // --- Esquemas ---
    art2: V.tarjetas([
      { id: 'k', g: '2.k', t: 'Accesibilidad universal' }, { id: 'l', g: '2.l', t: 'Diseño universal' }, { id: 'm', g: '2.m', t: 'Ajuste razonable', c: 'verde' },
    ], { cols: 3, titulo: 'Artículo 2' }),
    clausulas: V.tarjetas([
      { id: 'c4', g: '4', t: 'Necesidades', c: 'verde' }, { id: 'c9', g: '9', t: 'Web' }, { id: 'c10', g: '10', t: 'Documentos' },
    ], { cols: 3, titulo: 'Cláusulas' }),
    susnota: V.grande([
      { id: 'su', g: '28', t: 'suma' }, { id: 'mu', g: '× 2,5', t: 'se multiplica' }, { id: 'no', g: '70', t: 'puntos SUS' },
    ]),
    rpohoy: V.grande([
      { id: 'd1', g: '1 día', t: 'entre copias' }, { id: 'h2', g: '2 h', t: 'RPO' }, { id: 'no', g: '❌', t: 'no cumple' },
    ]),
    sbom: V.tarjetas([
      { id: 'sp', g: 'SPDX', t: 'formato' }, { id: 'cy', g: 'CycloneDX', t: 'formato' }, { id: 'no', e: '🔎', t: 'SAST y DAST: pruebas', c: 'gris' },
    ], { cols: 3, titulo: 'SBOM' }),
    miradas: V.tarjetas([
      { id: 'acc', e: '♿', t: 'Accesibilidad', s: 'barreras' }, { id: 'du', e: '🌍', t: 'Diseño universal', s: 'desde el origen' },
      { id: 'usa', e: '🎯', t: 'Usabilidad', s: 'lograr el objetivo' }, { id: 'seg', e: '🔒', t: 'Seguridad', s: 'proteger' },
    ], { titulo: 'Cuatro miradas' }),
    siete: V.tarjetas([
      { id: 'u', g: 'U', t: 'Uso equitativo' }, { id: 'f', g: 'F', t: 'Flexibilidad' }, { id: 's', g: 'S', t: 'Sencillez' }, { id: 'i', g: 'I', t: 'Información perceptible' },
      { id: 't', g: 'T', t: 'Tolerancia al error' }, { id: 'b', g: 'B', t: 'Bajo esfuerzo' }, { id: 'e', g: 'E', t: 'Espacio y tamaño' },
    ], { cols: 3, titulo: 'UFSITBE' }),
    ley: V.capas([
      { id: 'a22', n: '22', t: 'Derecho' }, { id: 'a5', n: '5', t: 'Ámbito: telecomunicaciones' },
      { id: 'a23', n: '23', t: 'Condiciones básicas' }, { id: 'a24', n: '24', t: 'Plazos por reglamento', c: 'verde' },
    ], { titulo: 'Artículos LGDPD' }),
    norma: V.tarjetas([
      { id: 'web', e: '🌐', t: 'Web', s: 'cláusula 9' }, { id: 'equ', e: '🖥️', t: 'Equipos' },
      { id: 'doc', e: '📄', t: 'Documentos y soporte' }, { id: 'v3', g: 'V3.2.1', t: 'armonizada', c: 'verde' }, { id: 'v4', g: 'V4.1.1', t: '2026', c: 'gris' },
    ], { cols: 3, titulo: 'EN 301 549' }),
    usab: V.tarjetas([
      { id: 'efe', e: '✅', t: 'Efectividad', s: 'sale bien' }, { id: 'efi', e: '⏱️', t: 'Eficiencia', s: 'tiempo y esfuerzo' }, { id: 'sat', e: '🙂', t: 'Satisfacción', s: 'cómo se siente' },
    ], { cols: 3, titulo: 'ISO 9241-11' }),
    calculo: V.tarjetas([
      { id: 'tot', g: '30', t: 'lo intentan' }, { id: 'bien', g: '21', t: 'bien' }, { id: 'ef', g: '70 %', t: '21 / 30', c: 'verde' },
      { id: 'seg', g: '2520 s', t: 'entre las 21' }, { id: 'ei', g: '120 s', t: 'cada una', c: 'verde' },
    ], { cols: 3, titulo: 'Una prueba' }),
    otra: V.tarjetas([
      { id: 'tot', g: '40', t: 'lo intentan' }, { id: 'bien', g: '30', t: 'bien' }, { id: 'ef', g: '75 %', t: '30 / 40', c: 'verde' },
    ], { cols: 3, titulo: 'Otra tanda' }),
    ciclo: V.pasos([
      { id: 'c1', t: 'Entender el contexto' }, { id: 'c2', t: 'Fijar requisitos' }, { id: 'c3', t: 'Proponer soluciones' }, { id: 'c4', t: 'Evaluar y repetir', c: 'verde' },
    ], { titulo: 'ISO 9241-210' }),
    tecnicas: V.tabla(['Técnica', 'Qué hace'], [
      { id: 'her', c: ['Heurística', 'especialistas'] }, { id: 'rec', c: ['Recorrido', 'aprendizaje'] },
      { id: 'ab', c: ['Prueba A/B', 'compara dos'] }, { id: 'sus', c: ['SUS', '10 ítems'] }, { id: 'por', c: ['Puntos SUS', '0 a 100'], k: 'amb' },
    ], { titulo: 'Para evaluar' }),
    puesto: V.capas([
      { id: 'p1', n: '👤', t: 'Permisos, bloqueo, MFA' }, { id: 'p2', n: '💻', t: 'Cifrado, parches, EDR', c: 'verde' },
      { id: 'p3', n: '🗂️', t: 'DLP y copia', c: 'amb' }, { id: 'p4', n: '📡', t: 'MDM: borrado remoto', c: 'gris' },
    ], { titulo: 'El puesto' }),
    rpo: V.columnas([
      { id: 'rpo', t: 'RPO', c: 'amb', l: [{ id: 'r1', t: '¿cuánto pierdo?' }] },
      { id: 'rto', t: 'RTO', c: 'verde', l: [{ id: 'r2', t: '¿cuánto tardo?' }] },
      { id: 'n3', t: '3-2-1', c: 'gris', l: [{ id: 'r3', t: '3 copias, 2 soportes, 1 fuera' }] },
    ], { titulo: 'Copias' }),
    ciclovida: V.linea([
      { id: 'f1', f: '1', t: 'Requisitos' }, { id: 'f2', f: '2', t: 'Diseño' }, { id: 'f3', f: '3', t: 'Construcción' }, { id: 'f4', f: '4', t: 'Verificación' },
      { id: 'f5', f: '5', t: 'Despliegue' }, { id: 'f6', f: '6', t: 'Operación' }, { id: 'f7', f: '7', t: 'Retirada', c: 'gris' },
    ], { titulo: 'Ciclo seguro' }),
    ssdf: V.letras([
      { id: 'po', g: 'PO', t: 'Organización' }, { id: 'ps', g: 'PS', t: 'Proteger' }, { id: 'pw', g: 'PW', t: 'Producir' }, { id: 'rv', g: 'RV', t: 'Responder' },
    ], { titulo: 'SSDF 1.1' }),
    stride: V.letras([
      { id: 's', g: 'S', t: 'Suplantar' }, { id: 't', g: 'T', t: 'Manipular' }, { id: 'r', g: 'R', t: 'Repudiar' },
      { id: 'i', g: 'I', t: 'Divulgar' }, { id: 'd', g: 'D', t: 'Denegar' }, { id: 'e', g: 'E', t: 'Elevar' },
    ], { titulo: 'STRIDE' }),
    owasp: V.columnas([
      { id: 'top', t: 'Top 10', l: [{ id: 'a1', t: 'A01 acceso roto' }, { id: 'a5', t: 'A05 inyección' }] },
      { id: 'asvs', t: 'ASVS', c: 'verde', l: [{ id: 'niv', t: 'L1 · L2 · L3' }] },
    ], { titulo: 'OWASP' }),
    sql: V.codigo([
      { id: 'l1', x: "WHERE unidad = '  TEXTO  '" }, { id: 'l2', x: "x' OR '1'='1", c: 'ko' },
      { id: 'l3', x: "WHERE unidad = 'x' OR '1'='1'" }, { id: 'res', x: '→ Ana, Luis y Marta', c: 'amb' },
      { id: 'par', x: 'WHERE unidad = ?', c: 'verde' }, { id: 'val', x: 'validar en el servidor' },
    ], { titulo: 'Inyección SQL' }),
    xss: V.codigo([
      { id: 'x1', x: '<script>alert(1)</script>', c: 'ko' }, { id: 'x2', x: '&lt;script&gt;alert(1)&lt;/script&gt;', c: 'verde' }, { id: 'x3', x: '→ se lee, no se ejecuta' },
    ], { titulo: 'XSS' }),
    pruebas: V.tabla(['Técnica', 'Qué mira'], [
      { id: 'sast', c: ['SAST', 'el código'] }, { id: 'dast', c: ['DAST', 'desde fuera'] }, { id: 'iast', c: ['IAST', 'por dentro'] },
      { id: 'sca', c: ['SCA', 'dependencias'] }, { id: 'fuz', c: ['Fuzzing', 'entradas raras'] }, { id: 'sbom', c: ['SBOM', 'inventario'], k: 'amb' },
    ], { titulo: 'Pruebas' }),
  };
});
