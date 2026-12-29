// Dibujos del tema 58.
DIBUJOS(V => {
  const q = (id, q, x, t, o = {}) => ({ id, q, x, t, ...o });
  const o = (id, o, x, t, p = {}) => ({ id, o, x, t, ...p });
  const r = (id, r, x, y, w, c) => ({ id, r, x, y, w, c });
  const b = (id, b, x, w, y = 345) => ({ id, b, x, y, w });
  const e = (id, e, x, y, s, t) => ({ id, e, x, y, s, t });
  const T = V.teatro;
  return {
    hueco: T('datos', [r('df', 'df: 92 GiB', 560, 165, 300), r('du', 'du: 60 GiB', 560, 255, 300, 'verde'), r('hue', '¿32 GiB?', 190, 165, 260, 'ko'),
      q('tu', 'alumno', 80, 'Tú'), q('ana', 'informatica', 250, 'Ana'), o('sv', 'servidor', 640, 'Servidor'), b('du1', '¿Dónde están?', 110, 280)]),
    coche: T('calle', [r('des', 'estado deseado', 200, 165, 330, 'verde'), r('rea', 'estado real', 610, 165, 300), r('dsv', 'desviación', 400, 265, 260, 'ko'),
      e('car', '🚗', 260, 590, 170), o('lib', 'papel', 540, 'Libro'), q('ana', 'informatica', 90, 'Ana'), b('rev', 'Reviso antes', 110, 220)]),
    base: T('oficina', [r('fw', 'dentro del aparato', 600, 165, 330, 'verde'), r('sb', 'software de base', 220, 165, 340),
      q('so', 'presidente', 70, 'Sistema'), q('drv', 'obrera', 225, 'Controlador'), q('bib', 'mayor', 400, 'Biblioteca'), q('srv', 'funcionario', 565, 'Servicio'), e('imp', '🖨️', 712, 590, 120, 'Firmware')]),
    tipos: V.tarjetas([
      { id: 'pre', e: '🛡️', t: 'Preventivo', s: 'antes del fallo' }, { id: 'prd', e: '📈', t: 'Predictivo', s: 'tendencias', c: 'verde' },
      { id: 'cor', e: '🔧', t: 'Correctivo', s: 'ya falla', c: 'amb' }, { id: 'evo', e: '🌱', t: 'Evolutivo', s: 'necesidad nueva', c: 'gris' },
    ], { titulo: 'Según la finalidad' }),
    deriva: T('sala', [r('der', 'deriva', 400, 165, 260, 'ko'), r('r1', 'otro puerto', 250, 310, 200), r('r2', 'paquete extra', 470, 310, 200), r('r3', 'cuenta nueva', 690, 310, 200),
      o('s1', 'servidor', 250, 'Uno', { z: .7 }), o('s2', 'servidor', 470, 'Dos', { z: .7 }), o('s3', 'servidor', 690, 'Tres', { z: .7 }), q('ana', 'informatica', 65, 'Ana')]),
    idem: V.codigo([
      { id: 'a', x: 'echo "Port 2222" >> demo.conf' }, { id: 'a2', x: '  2 veces  ->  2 líneas', c: 'ko' }, { id: 'h', x: ' ' },
      { id: 'b', x: 'grep -qxF "Port 2222" demo.conf ||' }, { id: 'b1', x: '  echo "Port 2222" >> demo.conf' }, { id: 'b2', x: '  2 veces  ->  1 línea', c: 'verde' },
    ], { titulo: '¿Idempotente?' }),
    cambio: V.tarjetas([
      { id: 'alc', e: '🎯', t: 'Alcance' }, { id: 'rie', e: '⚠️', t: 'Riesgo', c: 'amb' }, { id: 'ven', e: '🕑', t: 'Ventana' },
      { id: 'pru', e: '🧪', t: 'Prueba' }, { id: 'exi', e: '✅', t: 'Criterio de éxito', c: 'verde' }, { id: 'rv', e: '↩️', t: 'Reversión', c: 'ko' },
    ], { titulo: 'Antes de tocar' }),
    sudo: T('oficina', [r('lin', 'ana ALL=(ALL:ALL) ALL', 400, 165, 470, 'claro'), r('min', 'mínimo privilegio', 190, 255, 340, 'verde'), r('fic', '/etc/sudoers', 570, 255, 280),
      o('pap', 'papel', 540, 'sudoers'), q('ana', 'informatica', 90, 'Ana'), q('vi', 'policia', 385, 'visudo'), q('root', 'rey', 700, 'root'), b('pid', '¿Me dejas?', 90, 170), b('rev', 'Reviso la sintaxis', 385, 290)]),
    uac: T('oficina', [r('adm', 'administradora', 200, 165, 320), r('cad', 'cada elevación', 570, 165, 320, 'verde'), r('tok', 'token de acceso', 400, 255, 340, 'claro'),
      o('pc', 'portatil', 300, 'Instalar'), q('ana', 'informatica', 110, 'Ana'), q('uac', 'policia', 560, 'UAC'), b('con', '¿Confirmas?', 560, 260)]),
    cuenta: T('sala', [r('g', '-g grupo principal', 205, 165, 370), r('d', '-d carpeta', 605, 165, 340), r('s', '-s intérprete', 160, 255, 280), r('gg', '-G grupos extra', 640, 255, 290, 'verde'),
      r('p', '-p cifrada', 140, 345, 240, 'gris'), r('nom', 'pepe, al final', 650, 345, 250, 'claro'), q('pepe', 'persona4', 400, 'Pepe'), e('car', '🪪', 560, 560, 90)]),
    servicios: T('sala', [r('req', 'Requires= fuerte', 400, 165, 360, 'ko'), r('wan', 'Wants= débil', 400, 255, 300), r('aft', 'After= orden', 400, 345, 200, 'gris'),
      q('web', 'persona', 150, 'Web'), q('bd', 'mayor', 650, 'Base de datos'), b('no', 'Entonces no arranco', 150, 340), b('si', 'Arranco igual', 150, 280)]),
    servicios2: V.tarjetas([
      { id: 'sta', e: '▶️', t: 'start', s: 'ahora' }, { id: 'ena', e: '🔁', t: 'enable', s: 'próximos arranques', c: 'verde' },
      { id: 'now', e: '⚡', t: 'enable --now', s: 'las dos', c: 'amb' }, { id: 'rel', e: '📄', t: 'daemon-reload', s: 'al cambiar unidad', c: 'gris' },
    ], { titulo: 'systemctl' }),
    cron: V.tarjetas([
      { id: 'mi', g: '1.º', t: 'minuto', s: '0 a 59' }, { id: 'ho', g: '2.º', t: 'hora', s: '0 a 23' }, { id: 'dm', g: '3.º', t: 'día del mes', s: '1 a 31', c: 'amb' },
      { id: 'me', g: '4.º', t: 'mes', s: '1 a 12' }, { id: 'ds', g: '5.º', t: 'día semana', s: '0 = domingo', c: 'amb' }, { id: 'or', g: '6.º', t: 'la orden', c: 'verde' },
    ], { titulo: 'crontab' }),
    entorno: T('noche', [r('rut', 'rutas absolutas', 400, 165, 340, 'verde'), r('min', 'entorno mínimo', 400, 255, 340),
      o('pc', 'portatil', 300, 'Script'), q('tu', 'alumno', 110, 'Tú'), q('cr', 'mayor', 620, 'cron'), b('ok', 'A mano va', 110, 200), b('ko', '¡No lo encuentro!', 620, 300)]),
    paquetes: T('calle', [r('upd', 'update: índices', 230, 165, 330), r('upg', 'upgrade: instala', 590, 165, 340, 'verde'), r('dnf', 'Red Hat: dnf', 230, 255, 280, 'gris'), r('fir', 'firma: origen e integridad', 580, 255, 400, 'claro'),
      o('rep', 'edificio', 690, 'Repositorio'), q('ana', 'informatica', 100, 'Ana'), o('ind', 'papel', 550, null), o('paq', 'sobre', 550, null, { y: 460 })]),
    apt: V.tabla(['Orden', 'Qué hace'], [
      { id: 'u', c: ['apt update', 'renueva índices'] }, { id: 'g', c: ['apt upgrade', 'instala, no elimina'] }, { id: 'f', c: ['apt full-upgrade', 'puede eliminar'] },
      { id: 'r', c: ['apt remove', 'quita el programa'] }, { id: 'p', c: ['apt purge', 'y su configuración'] },
    ], { titulo: 'En Debian' }),
    fases: V.pasos([
      { id: 'ide', t: 'Identificar', s: 'quién está afectado' }, { id: 'pri', t: 'Priorizar', s: 'qué riesgo pesa más' }, { id: 'adq', t: 'Adquirir y probar', s: 'origen fiable' },
      { id: 'des', t: 'Desplegar', s: 'limitar el impacto' }, { id: 'ver', t: 'Verificar', s: 'instalado y funcionando' },
    ], { titulo: 'Gestión de parches' }),
    prioridad: T('datos', [r('med', 'media, ya explotada', 230, 165, 390, 'ko'), r('gra', 'grave, aislado', 620, 165, 320, 'gris'), r('pri', '¡primero!', 250, 265, 230, 'verde'),
      o('mu', 'muro', 495, null), q('hk', 'hacker', 70, 'Atacante'), o('pub', 'servidor', 310, 'Público'), o('ais', 'servidor', 680, 'Aislado')]),
    anillos: T('oficina', [r('par', 'parche', 100, 255, 170, 'verde'), r('stop', 'parar y revertir', 560, 165, 340, 'ko'),
      q('lab', 'informatica', 100, 'Laboratorio'), q('can', 'persona3', 300, 'Canario'), q('lot', 'funcionario', 500, 'Lotes'), q('pob', 'persona2', 700, 'Población'), b('fal', '¡Falla la app!', 300, 250)]),
    kernel: T('oficina', [r('ins', 'instalado: el nuevo', 560, 165, 400, 'verde'), r('uso', 'en uso: el anterior', 560, 255, 400, 'ko'), r('rei', 'falta reiniciar', 175, 165, 290),
      q('ana', 'informatica', 110, 'Ana'), o('sv', 'servidor', 400, 'Servidor'), b('un', 'uname -r', 120, 190)]),
    wsus: T('calle', [r('wu', 'Windows Update', 600, 165, 340), r('apr', 'aprueba y reparte', 300, 255, 360, 'verde'),
      o('ms', 'edificio', 690, 'Microsoft'), o('ws', 'servidor', 410, 'WSUS'), q('eq', 'persona2', 90, 'Equipos'), o('so', 'sobre', 560, null, { y: 520 })]),
    journal: V.codigo([
      { id: 'u', x: 'journalctl -u nginx -n 50' }, { id: 'b', x: 'journalctl -b      # este arranque' }, { id: 'b1', x: 'journalctl -b -1   # el anterior' },
      { id: 'k', x: 'journalctl -k      # el núcleo' }, { id: 'f', x: 'journalctl -f      # en vivo' }, { id: 'au', x: 'auditctl -w /etc/passwd -p wa', c: 'amb' },
    ], { titulo: 'Leer el pasado' }),
    sev: V.capas([
      { id: 's0', n: 0, t: 'Emergency', c: 'ko' }, { id: 's1', n: 1, t: 'Alert', c: 'ko' }, { id: 's2', n: 2, t: 'Critical', c: 'ko' }, { id: 's3', n: 3, t: 'Error', c: 'amb' },
      { id: 's4', n: 4, t: 'Warning', c: 'amb' }, { id: 's5', n: 5, t: 'Notice' }, { id: 's6', n: 6, t: 'Informational' }, { id: 's7', n: 7, t: 'Debug', c: 'gris' },
    ], { titulo: 'Severidad syslog' }),
    registros: V.tarjetas([
      { id: 'rot', e: '🔄', t: 'Rotar', s: 'no llenar el disco' }, { id: 'ret', e: '🗄️', t: 'Retener', s: 'guardar la evidencia', c: 'verde' },
      { id: 'utc', e: '🌍', t: 'UTC', s: 'misma referencia', c: 'amb' }, { id: 'eid', e: '🪪', t: 'ID de evento', s: 'con su proveedor', c: 'gris' },
    ], { titulo: 'Un registro útil' }),
    inodos: V.tarjetas([
      { id: 'blo', e: '📦', g: 'df -h', t: 'bloques', s: 'el espacio' }, { id: 'ino', e: '🗂️', g: 'df -i', t: 'inodos', s: 'fichas de ficheros', c: 'verde' },
      { id: 'duu', e: '📁', g: 'du -sh', t: 'una carpeta', c: 'gris' }, { id: 'lso', e: '👻', g: 'lsof +L1', t: 'borrados abiertos', c: 'amb' },
    ], { titulo: 'Disco en Linux' }),
    cuidados: V.tarjetas([
      { id: 'tri', e: '✂️', t: 'fstrim', s: 'avisa de espacio libre' }, { id: 'sma', e: '🩺', t: 'SMART', s: 'no lo predice todo', c: 'amb' },
      { id: 'jou', e: '📓', t: 'journaling', s: 'no es una copia', c: 'gris' }, { id: 'cop', e: '💾', t: 'Copias', s: 'siempre', c: 'verde' },
    ], { titulo: 'Sin fiarse' }),
    llenado: V.grande([
      { id: 'dat', g: '70 de 100 GiB', t: 'crece 0,5 al día' }, { id: 'al', g: '40 días', t: 'hasta el 90 %' }, { id: 'full', g: '60 días', t: 'hasta llenarse' },
    ], { titulo: 'Predecir el llenado' }),
    chk: V.tabla(['Orden', 'Qué hace'], [
      { id: 'n', c: ['chkdsk', 'solo informa'] }, { id: 'f', c: ['chkdsk /f', 'errores lógicos'] }, { id: 'r', c: ['chkdsk /r', '/f y sectores'] },
      { id: 's', c: ['chkdsk /scan', 'NTFS en uso'] }, { id: 'fs', c: ['fsck (Linux)', 'sin montar en escritura'] },
    ], { titulo: 'Reparar ficheros' }),
    arranque: V.pasos([
      { id: 'fw', t: 'Firmware' }, { id: 'car', t: 'Cargador', s: 'GRUB 2' }, { id: 'nu', t: 'Núcleo e initramfs', s: 'monta la raíz' },
      { id: 'pp', t: 'Primer proceso', s: 'systemd' }, { id: 'us', t: 'Espacio de usuario' },
    ], { titulo: 'Cinco etapas' }),
    targets: V.tabla(['Nivel', 'Target'], [
      { id: 'n0', c: ['0 apagar', 'poweroff'] }, { id: 'n1', c: ['1 monousuario', 'rescue'] }, { id: 'n3', c: ['3 texto', 'multi-user'] },
      { id: 'n5', c: ['5 gráfico', 'graphical'] }, { id: 'n6', c: ['6 reiniciar', 'reboot'] },
    ], { titulo: 'Niveles y targets' }),
    nucleo: T('sala', [r('nue', 'núcleo nuevo: falla', 590, 165, 370, 'ko'), r('ant', 'núcleo anterior', 590, 255, 340, 'verde'), r('men', 'menú del cargador', 190, 165, 340),
      o('sv', 'servidor', 530, 'Servidor'), q('ana', 'informatica', 110, 'Ana'), b('el', 'Arranco el anterior', 140, 340)]),
    winre: T('oficina', [r('wr', 'WinRE', 190, 165, 240, 'verde'), r('bl', 'BitLocker', 600, 165, 270), r('men', 'lo menos invasivo', 200, 255, 360, 'claro'),
      o('pu', 'puerta', 520, 'Volumen cifrado'), q('ana', 'informatica', 130, 'Ana'), e('ll', '🔑', 220, 520, 90), b('cl', '¿Y la clave?', 130, 220)]),
    diag: V.pasos([
      { id: 'sin', t: 'Síntoma' }, { id: 'evi', t: 'Evidencia' }, { id: 'hip', t: 'Una hipótesis' },
      { id: 'inv', t: 'Lo menos invasivo' }, { id: 'val', t: 'Validar' }, { id: 'doc', t: 'Documentar' },
    ], { titulo: 'Diagnosticar' }),
    reinicio: T('sala', [r('vol', 'estado volátil', 600, 165, 320, 'ko'), r('uno', 'un cambio cada vez', 220, 165, 380, 'verde'),
      o('sv', 'servidor', 520, 'Servidor'), q('tu', 'alumno', 110, 'Tú'), q('ana', 'informatica', 270, 'Ana'), b('rei', '¡Reinicio!', 110, 190), b('esp', 'Guarda pruebas', 270, 250, 250)]),
    dism: T('oficina', [r('p1', '1.º DISM repara', 210, 165, 340), r('p2', '2.º SFC copia', 600, 165, 320, 'verde'),
      o('al', 'edificio', 390, 'Almacén'), q('di', 'obrera', 150, 'DISM'), q('sf', 'funcionario', 690, 'SFC'), o('so', 'sobre', 420, null, { y: 520 })]),
    disco: T('datos', [r('df', 'df: 92 GiB', 190, 165, 300), r('du', 'du: 60 GiB', 610, 165, 300, 'verde'), r('res', '92 − 60 = 32 GiB', 400, 255, 380, 'ko'), r('ok', '32 GiB de vuelta', 375, 345, 290, 'verde'),
      o('pa', 'papel', 470, 'borrado'), q('ana', 'informatica', 110, 'Ana'), q('se', 'obrera', 650, 'Servicio'), b('ls', 'lsof +L1', 130, 180), b('ab', 'Aún lo tengo', 650, 250)]),
    // --- Escenas de los retos ---
    crep: T('oficina', [r('dan', 'instalación dañada', 570, 165, 390, 'ko'), r('rep', 'reparar', 200, 165, 240, 'verde'), r('act', 'actualizar: otra revisión', 560, 255, 420, 'gris'),
      o('pc', 'portatil', 420, 'Programa'), q('ana', 'informatica', 170, 'Ana')]),
    cos: T('sala', [r('os', 'cat /etc/os-release', 560, 165, 420, 'verde'), r('un', 'uname -r: núcleo', 560, 255, 360, 'gris'),
      o('sv', 'servidor', 520, 'Servidor'), q('ana', 'informatica', 150, 'Ana'), b('pr', '¿Qué distribución?', 170, 340)]),
    csec: T('oficina', [r('si', 'ficheros y procedimientos', 215, 165, 390, 'verde'), r('no', 'claves en claro: no', 610, 165, 340, 'ko'),
      o('rep', 'edificio', 600, 'Repositorio'), o('pa', 'papel', 250, null), q('ana', 'informatica', 110, 'Ana'), e('ll', '🔑', 250, 420, 90)]),
    cwin: T('oficina', [r('sid', 'Windows: SID', 560, 165, 330, 'verde'), r('uid', 'Linux: UID y GID', 210, 165, 340, 'gris'),
      o('pc', 'portatil', 500, 'Windows'), q('ana', 'informatica', 110, 'Ana'), q('pepe', 'persona4', 690, 'Pepe'), e('id', '🪪', 585, 420, 80)]),
    ccron: T('noche', [r('ln', '30 2 * * 0', 400, 165, 320), r('dom', 'domingo, 02:30', 400, 255, 340, 'verde'),
      o('sv', 'servidor', 620, 'Servidor'), q('cr', 'mayor', 140, 'cron'), o('so', 'sobre', 260, null, { y: 520 })]),
    cunidad: T('sala', [r('uni', 'unidad cambiada', 210, 165, 340), r('rel', 'daemon-reload', 590, 255, 320, 'verde'),
      q('ana', 'informatica', 110, 'Ana'), q('sd', 'presidente', 650, 'systemd'), o('pa', 'papel', 240, null)]),
    crpm: T('oficina', [r('v', 'rpm -V', 400, 165, 240, 'verde'), r('inf', 'informa, no repara', 400, 255, 370),
      o('pa', 'papel', 310, 'Instalado'), o('ba', 'papel', 500, 'Base local'), q('ana', 'informatica', 110, 'Ana'), e('lu', '🔍', 690, 500, 100)]),
    crecarga: T('sala', [r('dis', 'disco: código nuevo', 220, 165, 380, 'verde'), r('pro', 'proceso: el viejo', 610, 165, 350, 'ko'), r('acc', 'recargar o reiniciar', 400, 265, 400),
      o('pa', 'papel', 240, 'Disco'), q('ana', 'informatica', 90, 'Ana'), q('se', 'obrera', 600, 'Proceso')]),
    cexc: T('oficina', [r('rie', 'riesgo', 200, 165, 220, 'ko'), r('res', 'responsable', 560, 165, 280), r('fec', 'fecha de revisión', 400, 265, 360, 'verde'),
      o('pa', 'papel', 390, 'Excepción'), q('ana', 'informatica', 130, 'Ana'), q('je', 'presidente', 660, 'Responsable')]),
    pri: V.grande([{ id: 'fo', g: 'facility × 8', t: 'más la severidad' }, { id: 'ej', g: '4 × 8 + 2', t: 'facility 4, severidad 2' }, { id: 'res', g: '34', t: 'PRI' }], { titulo: 'El número PRI' }),
    lleno: V.pasos([
      { id: 'l1', t: 'Qué volumen y qué falta' }, { id: 'l2', t: 'Comparar df con du' }, { id: 'l3', t: 'Buscar al responsable' }, { id: 'l4', t: 'Aplicar la política y validar' }, { id: 'l5', t: 'Alerta previa' },
    ], { titulo: 'Disco lleno' }),
    cdiff: V.codigo([
      { id: 'a', x: 'diff a.txt b.txt    # distintos' }, { id: 'a1', x: '  sale con 1', c: 'amb' }, { id: 'h', x: ' ' },
      { id: 'b', x: 'diff a.txt a.txt    # iguales' }, { id: 'b1', x: '  sale con 0', c: 'verde' },
    ], { titulo: 'Códigos de salida' }),
    cse: T('datos', [r('den', 'permission denied', 600, 165, 360, 'ko'), r('res', 'restorecon', 190, 165, 280, 'verde'), r('ctx', 'contextos de ficheros', 230, 265, 420, 'claro'),
      o('pa', 'papel', 540, 'Fichero'), q('ana', 'informatica', 100, 'Ana'), q('se', 'policia', 380, 'SELinux'), q('web', 'persona', 690, 'Servicio')]),
  };
});
