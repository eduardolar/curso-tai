// Dibujos del tema 38.
DIBUJOS(V => {
  const { R, T, G } = V;
  // Software por capas, con las herramientas de desarrollo aparte
  const capa = (id, y, t, s, c) => G(id, R(14, y, 540, 150, c, 12) + T(284, y + 55, t, 520, 70, { s: 44, c: 'n' }) + T(284, y + 112, s, 520, 44, { s: 30, c: 'suave' }));
  const capas = () => T(400, 40, 'El software, por capas', 760, 60, { s: 40, c: 'n' })
    + capa('app', 100, 'Aplicaciones', 'texto, navegador, correo', '') + capa('so', 265, 'Sistema operativo', 'el intermediario', 'verde') + capa('fw', 430, 'Firmware', 'en el propio dispositivo', 'amb')
    + G('dev', R(578, 100, 208, 480, 'gris', 12) + T(682, 260, '🛠️', 190, 90, { s: 70 }) + T(682, 380, 'Desarrollo', 190, 60, { s: 36, c: 'n' }) + T(682, 450, 'crea los demás', 190, 80, { s: 30, c: 'suave' }));

  return {
    capas,
    // --- Teatro ---
    descarga: V.teatro('sala', [
      { id: 'mb', r: '900 MB', x: 170, y: 120, w: 220 }, { id: 'mbps', r: '200 Mbps', x: 590, y: 120, w: 240, c: 'amb' },
      { id: 'div', r: '200 ÷ 8', x: 590, y: 200, w: 200, c: 'gris' }, { id: 'mbs', r: '25 MB/s', x: 590, y: 280, w: 220, c: 'verde' },
      { id: 'res', r: '36 segundos', x: 250, y: 240, w: 300, c: 'verde' },
      { id: 'c50', r: '400 ÷ 8 = 50 MB/s', x: 400, y: 150, w: 420, c: 'gris' }, { id: 'c10', r: '500 ÷ 50 = 10 s', x: 400, y: 250, w: 380, c: 'verde' },
      { id: 'sv', o: 'servidor', x: 710, t: 'Internet' }, { id: 'yo', q: 'alumno', x: 100, t: 'Tú' }, { id: 'pc', o: 'portatil', x: 280, y: 590 },
      { id: 'paq', o: 'sobre', x: 620, y: 500 }, { id: 'duda', b: '¿4,5 segundos?', x: 140, y: 345, w: 280 },
    ]),
    expediente: V.teatro('oficina', [
      { id: 'dat', r: 'dato: 1024', x: 400, y: 90, w: 260, c: 'gris' }, { id: 'inf', r: 'información: pendiente', x: 400, y: 170, w: 460 }, { id: 'con', r: 'conocimiento: revisarlo', x: 400, y: 250, w: 480, c: 'verde' },
      { id: 'sc', r: 'sin contexto', x: 400, y: 170, w: 320, c: 'gris' }, { id: 'tur', b: '¡Más gente al turno!', x: 630, y: 345, w: 320 },
      { id: 'fu', q: 'funcionaria', x: 130, t: 'Tramitadora' }, { id: 'je', q: 'persona3', x: 670, t: 'Jefa' },
      { id: 'pap', o: 'papel', x: 250, y: 500, z: 1.2 }, { id: 'q', b: '¿1024 qué?', x: 140, y: 345 }, { id: 'b', b: '+3 meses parado', x: 640, y: 345, w: 290 },
    ]),
    hsp: V.teatro('oficina', [
      { id: 'h', r: 'Hardware: se toca', x: 400, y: 80, w: 400 }, { id: 's', r: 'Software: se ejecuta', x: 400, y: 160, w: 440, c: 'verde' }, { id: 'p', r: 'Peopleware: personas', x: 400, y: 240, w: 450, c: 'amb' },
      { id: 'us', q: 'persona', x: 65, t: 'Usuario' }, { id: 'tec', q: 'informatica', x: 180, t: 'Técnica' },
      { id: 'ap', e: '📄', x: 300, y: 520, s: 80, t: 'Aplicación' }, { id: 'os', e: '⚙️', x: 425, y: 520, s: 80, t: 'SO' }, { id: 'dr', e: '🔤', x: 560, y: 520, s: 80, t: 'Controlador' }, { id: 'im', e: '🖨️', x: 715, y: 520, s: 110, t: 'Impresora' },
      { id: 'nom', o: 'papel', x: 190, y: 380 },
    ]),
    inventores: V.teatro('sala', [
      { id: 'rj', r: '1804: telar', x: 130, y: 230, w: 230 }, { id: 'rb', r: '1837: Analítica', x: 290, y: 120, w: 310, c: 'verde' }, { id: 'ra', r: '1843: algoritmo', x: 500, y: 230, w: 310, c: 'amb' }, { id: 'rh', r: '1890: censo', x: 650, y: 120, w: 260, c: 'gris' },
      { id: 'tj', o: 'papel', x: 190, y: 570 }, { id: 'ja', q: 'mayor', x: 100, t: 'Jacquard' }, { id: 'ba', q: 'persona4', x: 300, t: 'Babbage' }, { id: 'ad', q: 'persona2', x: 500, t: 'Ada Lovelace', pelo: 'largo' }, { id: 'ho', q: 'persona', x: 690, t: 'Hollerith' },
      
    ]),
    valvulas: V.teatro('datos', [
      { id: 'g1', r: '1ª tubos', x: 190, y: 80, w: 230, c: 'ko' }, { id: 'g2', r: '2ª transistores', x: 560, y: 80, w: 330 }, { id: 'g3', r: '3ª circuitos', x: 190, y: 150, w: 300, c: 'amb' }, { id: 'g4', r: '4ª chips', x: 560, y: 150, w: 230, c: 'verde' }, { id: 'g5', r: '5ª IA', x: 400, y: 230, w: 180, c: 'gris' },
      { id: 'big', o: 'servidor', x: 300, z: 1.4, t: 'ENIAC' }, { id: 'op', q: 'persona4', x: 90, t: 'Operario' }, { id: 'ofi', q: 'persona2', x: 560, t: 'En casa' }, { id: 'pc', o: 'portatil', x: 700, y: 590 },
      { id: 'fu', e: '🔥', x: 300, y: 300, s: 90 }, { id: 'ch', e: '🔲', x: 700, y: 420, s: 80, t: 'Chip' },
    ]),
    cocina: V.teatro('sala', [
      { id: 'vn', r: 'Von Neumann', x: 400, y: 80, w: 320 }, { id: 'bus', r: 'Buses: pasillos', x: 400, y: 150, w: 340, c: 'gris' }, { id: 'hv', r: 'Harvard: dos memorias', x: 500, y: 240, w: 440, c: 'amb' },
      { id: 'mem', o: 'edificio', x: 110, t: 'Memoria' }, { id: 'es', o: 'puerta', x: 700, t: 'Entrada/salida' }, { id: 'm2', e: '🗄️', x: 540, y: 520, s: 110, t: 'Otra memoria' },
      { id: 'rec', o: 'papel', x: 180, y: 540 }, { id: 'cpu', q: 'persona3', x: 340, t: 'CPU', pelo: 'mono' }, 
    ]),
    traductor: V.teatro('sala', [
      { id: 'asm', r: 'ensamblador: MOV, ADD', x: 400, y: 80, w: 480, c: 'gris' }, { id: 'jvm', r: 'bytecode → JVM', x: 400, y: 150, w: 340, c: 'amb' }, { id: 'ct', r: 'entero, antes', x: 190, y: 240, w: 290 }, { id: 'it', r: 'sobre la marcha', x: 590, y: 240, w: 320, c: 'verde' },
      { id: 'cod', o: 'papel', x: 80, y: 570 }, { id: 'co', q: 'persona', x: 180, t: 'Compilador' }, { id: 'in', q: 'persona2', x: 520, t: 'Intérprete' }, { id: 'maq', o: 'servidor', x: 715, t: 'Máquina' },
       { id: 'b1', b: 'Todo de golpe', x: 190, y: 345 }, { id: 'b2', b: 'Línea y ejecuto', x: 520, y: 345, w: 270 },
    ]),
    tienda: V.teatro('calle', [
      { id: 'lib', r: '4 libertades', x: 400, y: 80, w: 300 }, { id: 'cod', r: 'código abierto', x: 400, y: 150, w: 330, c: 'verde' }, { id: 'eu', r: '30 €', x: 130, y: 240, w: 150, c: 'amb' }, { id: 'cl', r: 'copyleft: GPL', x: 450, y: 240, w: 290, c: 'gris' },
      { id: 'prop', r: 'propietario: cerrado', x: 400, y: 80, w: 410, c: 'ko' }, { id: 'fre', r: 'freeware: gratis y cerrado', x: 400, y: 160, w: 500 }, { id: 'sh', r: 'shareware: de prueba', x: 400, y: 240, w: 410, c: 'amb' },
      { id: 've', q: 'funcionaria', x: 120, t: 'Vende' }, { id: 'cli', q: 'persona', x: 660, t: 'Compra' },
      { id: 'cd', e: '💿', x: 240, y: 520, s: 100 }, { id: 'b', b: '¡Libre no es gratis!', x: 600, y: 345, w: 340 },
    ]),
    disco: V.teatro('oficina', [
      { id: 'mis', r: 'los mismos bytes', x: 400, y: 80, w: 380, c: 'verde' }, { id: 'si', r: 'GB: de 1.000', x: 610, y: 150, w: 300 }, { id: 'iec', r: 'GiB: de 1.024', x: 190, y: 150, w: 300, c: 'amb' }, { id: 'r500', r: '500 GB', x: 610, y: 240, w: 220 }, { id: 'r465', r: '465,66 GiB', x: 190, y: 240, w: 290, c: 'amb' },
      { id: 'hd', e: '💽', x: 540, y: 500, s: 150 }, { id: 'co', q: 'persona3', x: 120, t: 'Cliente' }, { id: 'fab', q: 'persona4', x: 670, t: 'Fabricante' },
       { id: 'b', b: '¿Me falta disco?', x: 150, y: 345, w: 290 },
    ]),
    nube: V.teatro('calle', [
      { id: 'ri', r: 'IaaS: vacía', x: 135, y: 80, w: 250 }, { id: 'rp', r: 'PaaS: equipado', x: 400, y: 160, w: 300, c: 'amb' }, { id: 'rs', r: 'SaaS: hotel', x: 660, y: 80, w: 250, c: 'verde' },
      { id: 'ca', o: 'casa', x: 130, z: 1.1 }, { id: 'ed', o: 'edificio', x: 400, z: .9 }, { id: 'ho', e: '🏨', x: 670, y: 500, s: 170 },
      { id: 'yo', q: 'alumno', x: 70, t: 'Tú' }, { id: 'pr', q: 'obrera', x: 280, t: 'Proveedor' }, { id: 'b', b: 'Solo la uso', x: 520, y: 330 },
    ]),
    ciudad: V.teatro('calle', [
      { id: 'cont', r: 'contenedor: comparte núcleo', x: 400, y: 80, w: 560, c: 'gris' }, { id: 'v1', r: 'volumen · velocidad · variedad', x: 400, y: 150, w: 600 }, { id: 'v2', r: 'veracidad · valor', x: 400, y: 220, w: 370 },
      { id: 'iot', r: 'IoT', x: 90, y: 300, w: 130, c: 'amb' }, { id: 'hip', r: 'hipervisor', x: 660, y: 280, w: 250, c: 'verde' },
      { id: 'sv', o: 'servidor', x: 660, z: 1.1, t: 'Máquinas virtuales' }, { id: 'sen', e: '🚦', x: 110, y: 500, s: 110, t: 'Sensor' }, { id: 've', q: 'funcionaria', x: 280, t: 'Ayuntamiento' },
      { id: 'nb', e: '☁️', x: 440, y: 340, s: 110, t: 'Nube' }, { id: 'paq', o: 'sobre', x: 180, y: 450 },
    ]),
    // --- Esquemas ---
    linea: V.linea([
      { id: 'aba', f: '3000 a. C.', t: 'Ábaco', c: 'gris' }, { id: 'pas', f: '1642', t: 'Pascalina: suma y resta' }, { id: 'lei', f: '1673', t: 'Leibniz: × y ÷' },
      { id: 'jac', f: '1804', t: 'Telar de Jacquard', c: 'amb' }, { id: 'bab', f: '1837', t: 'Babbage: diseña', c: 'verde' }, { id: 'ada', f: '1843', t: 'Lovelace: programa', c: 'verde' },
      { id: 'hol', f: '1890', t: 'Hollerith: censo' }, { id: 'tur', f: '1936', t: 'Turing: modelo teórico', c: 'amb' },
    ], { titulo: 'Quién hizo qué' }),
    trica: V.letras([
      { id: 't', g: 'T', t: 'Tubos' }, { id: 'r', g: 'R', t: 'Transistores' }, { id: 'i', g: 'I', t: 'Integrados' },
      { id: 'c', g: 'C', t: 'Chips' }, { id: 'a', g: 'A', t: 'Artificial' },
    ], { titulo: 'TRICA' }),
    so6: V.tarjetas([
      { id: 'proc', e: '⚙️', t: 'Procesos' }, { id: 'mem', e: '🧠', t: 'Memoria' }, { id: 'arch', e: '📁', t: 'Archivos' },
      { id: 'disp', e: '🖨️', t: 'Dispositivos', c: 'verde' }, { id: 'usu', e: '🔐', t: 'Usuarios y seguridad', c: 'verde' }, { id: 'int', e: '🖱️', t: 'Interfaz', c: 'verde' },
    ], { titulo: 'Seis funciones' }),
    unidades: V.tarjetas([
      { id: 'bit', g: '0 · 1', t: 'bit' }, { id: 'nib', g: '4 bits', t: 'nibble' }, { id: 'byt', g: '8 bits', t: 'byte', c: 'verde' }, { id: 'val', g: '256', t: 'valores de un byte', c: 'amb' },
    ], { titulo: 'Capacidad' }),
    multiplos: V.columnas([
      { id: 'si', t: 'SI: × 1.000', l: [{ id: 'kb', t: 'KB' }, { id: 'mbm', t: 'MB' }, { id: 'gb', t: 'GB' }, { id: 'tb', t: 'TB' }, { id: 'pb', t: 'PB' }, { id: 'eb', t: 'EB' }, { id: 'zb', t: 'ZB' }, { id: 'yb', t: 'YB' }] },
      { id: 'iec', t: 'IEC: × 1.024', c: 'amb', l: [{ id: 'kib', t: 'KiB' }, { id: 'mib', t: 'MiB' }, { id: 'gib', t: 'GiB' }, { id: 'tib', t: 'TiB' }] },
    ], { titulo: 'Los múltiplos' }),
    equipos: V.tarjetas([
      { id: 'sup', e: '🌦️', t: 'Superordenador' }, { id: 'main', e: '🏦', t: 'Mainframe' }, { id: 'serv', e: '🗄️', t: 'Servidor' },
      { id: 'est', e: '📐', t: 'Estación de trabajo' }, { id: 'per', e: '💻', t: 'PC', c: 'verde' }, { id: 'tab', e: '📱', t: 'Tablet y móvil', c: 'verde' },
      { id: 'emb', e: '🏧', t: 'Embebido', c: 'amb' }, { id: 'lig', e: '🪶', t: 'Cliente ligero', c: 'amb' },
    ], { titulo: 'Cada uno, a lo suyo' }),
  };
});
