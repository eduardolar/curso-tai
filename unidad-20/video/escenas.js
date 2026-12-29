DIBUJOS(V => ({
  casas: V.teatro('calle', [
    { id: 'ivan', q: 'persona', x: 90, t: 'Iván, su ex' }, { id: 'nerea', q: 'persona2', x: 260, t: 'Nerea' },
    { id: 'paula', q: 'persona3', x: 540, t: 'Paula' }, { id: 'hugo', q: 'alumno', x: 700, t: 'Hugo, hermano' },
    { id: 'r1', r: 'Nunca convivieron', x: 190, y: 100, w: 340 }, { id: 'r2', r: 'Mismo techo', x: 620, y: 100, c: 'azul' },
    { id: 'si', r: '✅ Entra', x: 190, y: 190, c: 'verde' }, { id: 'no', r: '❌ No entra', x: 620, y: 190, c: 'ko' },
    { id: 'b1', b: '¡Te vas a enterar!', x: 90, y: 345 }, { id: 'b2', b: '¡Quita!', x: 700, y: 345 },
  ]),
  ambito: V.teatro('sala', [
    { id: 'ivan', q: 'persona', x: 100, t: 'Iván' }, { id: 'nerea', q: 'persona2', x: 400, t: 'Nerea' }, { id: 'nino', q: 'alumno', x: 650, z: .7, t: 'Sobrino, 10' },
    { id: 'quien', r: 'Pareja o expareja', x: 200, y: 95, w: 350 }, { id: 'conv', r: 'Aun sin convivir', x: 600, y: 95, c: 'verde', w: 340 },
    { id: 'poder', r: 'Discriminación y poder', x: 260, y: 185, c: 'azul', w: 420 }, { id: 'vic', r: 'Vicaria', x: 650, y: 185, c: 'ko' },
    { id: 'b1', b: 'Para que sufras', x: 110, y: 345 }, { id: 'b2', b: '¡A él no!', x: 400, y: 345 },
  ]),
  actos: V.tarjetas([
    { id: 'fis', e: '✊', t: 'Física' }, { id: 'psi', e: '🧠', t: 'Psicológica' }, { id: 'sex', e: '🚫', t: 'Libertad sexual' },
    { id: 'ame', e: '⚠️', t: 'Amenazas' }, { id: 'coa', e: '🔗', t: 'Coacciones' }, { id: 'pri', e: '🔒', t: 'Privar de libertad' },
  ], { titulo: 'Artículo 1.3' }),
  prevenir: V.columnas([
    { id: 'edu', t: 'Escuela', c: 'verde', l: [{ id: 'e1', t: 'Arts. 4 a 9' }, { id: 'e2', t: 'Escolarizar ya' }] },
    { id: 'pub', t: 'Publicidad', c: 'azul', l: [{ id: 'p1', t: 'Arts. 10 a 14' }, { id: 'p2', t: 'Vejatoria: ilícita' }] },
    { id: 'san', t: 'Sanidad', c: 'amb', l: [{ id: 's1', t: 'Arts. 15 y 16' }, { id: 's2', t: 'Detección precoz' }] },
  ], { titulo: 'Título I' }),
  plazos: V.teatro('oficina', [
    { id: 'del', q: 'funcionaria', x: 130, t: 'Delegación' }, { id: 'doc', o: 'papel', x: 260, y: 530 }, { id: 'cor', q: 'diputado', x: 440, t: 'Cortes' }, { id: 'med', q: 'medica', x: 680, t: 'Sanidad' },
    { id: 'plan', r: 'Plan Estatal', x: 210, y: 95, c: 'azul' }, { id: 'm1', r: 'Comisión: 1 mes', x: 210, y: 185, c: 'verde', w: 330 },
    { id: 'm2', r: 'Comisión: 1 año', x: 620, y: 185, w: 320 }, { id: 'b1', b: 'Informe anual', x: 130, y: 345 },
  ]),
  abogado: V.teatro('calle', [
    { id: 'nerea', q: 'persona2', x: 100, t: 'Nerea' }, { id: 'abo', q: 'jueza', x: 290, t: 'Abogada' }, { id: 'pol', q: 'policia', x: 520, t: 'Comisaría' }, { id: 'puerta', o: 'puerta', x: 700, z: .9 },
    { id: 'gratis', r: 'Gratis', x: 130, y: 95, c: 'verde' }, { id: 'antes', r: 'Antes de denunciar', x: 480, y: 95, w: 360 },
    { id: 'h24', r: '24 horas', x: 130, y: 185, c: 'azul' }, { id: 'ese', r: 'Servicios esenciales', x: 480, y: 185, c: 'azul', w: 380 },
    { id: 'b1', b: '¿Denuncio?', x: 110, y: 345 }, { id: 'b2', b: 'Te explico', x: 290, y: 345 },
  ]),
  atencion: V.tarjetas([
    { id: 'a1', e: '🕐', t: 'Atención permanente' }, { id: 'a2', e: '🚨', t: 'Actuación urgente' },
    { id: 'a3', e: '🎯', t: 'Especialización' }, { id: 'a4', e: '🤝', t: 'Varias profesiones' },
  ], { titulo: 'Autonomías y municipios' }),
  acredita: V.teatro('oficina', [
    { id: 'nerea', q: 'persona2', x: 90, t: 'Nerea' }, { id: 'jue', q: 'jueza', x: 290, t: 'Juzgado' }, { id: 'fis', q: 'juez', x: 490, t: 'Fiscal' }, { id: 'soc', q: 'medica', x: 690, t: 'Servicios' },
    { id: 'sen', r: 'Sentencia u orden', x: 230, y: 185, c: 'verde', w: 340 }, { id: 'inf', r: 'Informe', x: 590, y: 185, c: 'azul' },
    { id: 'firme', r: '❌ Exigir sentencia firme', x: 400, y: 95, c: 'ko', w: 480 },
    { id: 'b1', b: '¿Y cómo lo pruebo?', x: 100, y: 345 }, { id: 'b2', b: 'Lo certificamos', x: 690, y: 345 },
  ]),
  ayuda: V.barras([
    { id: 'b6', v: .25, g: '6', t: 'General', c: 'gris' }, { id: 'b12', v: .5, g: '12', t: 'Discapacidad', c: 'azul' },
    { id: 'b18', v: .75, g: '18', t: 'Cargas', c: 'amb' }, { id: 'b24', v: 1, g: '24', t: 'Las dos', c: 'verde' },
  ], { titulo: 'Meses de subsidio' }),
  requisitos: V.teatro('oficina', [
    { id: 'nerea', q: 'persona2', x: 130, t: 'Nerea' }, { id: 'sepe', q: 'funcionario', x: 500, t: 'Administración' }, { id: 'din', e: '💶', x: 380, y: 520, s: 80 }, { id: 'piso', o: 'casa', x: 690, z: .8 },
    { id: 'smi', r: 'Hasta 75 % del SMI', x: 220, y: 95, w: 380 }, { id: 'dif', r: 'Difícil encontrar empleo', x: 250, y: 185, c: 'azul', w: 450 },
    { id: 'viv', r: 'Vivienda: prioridad', x: 610, y: 95, c: 'verde', w: 350 }, { id: 'rep', r: 'Reparación', x: 650, y: 185, c: 'verde' },
    { id: 'b1', b: '¿Me toca?', x: 130, y: 345 }, { id: 'b2', b: 'Un solo pago', x: 500, y: 345 },
  ]),
  empresa: V.teatro('oficina', [
    { id: 'puerta', o: 'puerta', x: 710, z: .9 }, { id: 'mesa', o: 'mesa', x: 500, w: 130, z: .8 },
    { id: 'nerea', q: 'persona2', x: 110, t: 'Nerea' }, { id: 'jefe', q: 'persona4', x: 340, t: 'Empresa' },
    { id: 'jor', r: 'Reducir jornada', x: 180, y: 95, w: 310 }, { id: 'cen', r: 'Cambiar de centro', x: 580, y: 95, c: 'azul', w: 340 },
    { id: 'sus', r: 'Suspender: 6 a 18 meses', x: 240, y: 185, c: 'verde', w: 440 }, { id: 'paro', r: 'Con paro', x: 650, y: 185, c: 'verde' },
    { id: 'b1', b: 'Necesito parar', x: 110, y: 345 }, { id: 'b2', b: 'Te guardo el puesto', x: 370, y: 345 },
  ]),
  funcionaria: V.teatro('oficina', [
    { id: 'car', q: 'funcionaria', x: 120, t: 'Carmen' }, { id: 'jefa', q: 'diputada', x: 370, t: 'Su jefa' }, { id: 'edi', o: 'edificio', x: 670, z: .8, t: 'Otro destino' },
    { id: 'ter', r: '1/3 o menos: sueldo entero', x: 250, y: 95, w: 470 }, { id: 'exc', r: 'Sin tiempo mínimo', x: 190, y: 185, c: 'verde', w: 350 },
    { id: 'vac', r: 'Traslado forzoso', x: 610, y: 185, c: 'azul', w: 330 }, { id: 'dos', r: '2 meses íntegros', x: 620, y: 275, c: 'verde', w: 320 },
    { id: 'b1', b: 'Excedencia, por favor', x: 140, y: 345 }, { id: 'b2', b: 'Concedida', x: 370, y: 345 },
  ]),
  comparar: V.columnas([
    { id: 'tr', t: 'Trabajadora', c: 'azul', l: [{ id: 't1', t: 'Estatuto' }, { id: 't2', t: 'Suspende' }, { id: 't3', t: 'Puede extinguir' }] },
    { id: 'fu', t: 'Funcionaria', c: 'verde', l: [{ id: 'f1', t: 'TREBEP' }, { id: 'f2', t: 'Excedencia' }, { id: 'f3', t: 'Traslado' }] },
  ], { titulo: 'Cada una, su ley' }),
  organos: V.teatro('sala', [
    { id: 'del', q: 'funcionaria', x: 130, t: 'Delegación' }, { id: 'obs', q: 'informatica', x: 390, t: 'Observatorio' }, { id: 'gob', q: 'presidente', x: 660, t: 'Gobierno' },
    { id: 'doc', o: 'papel', x: 500, y: 520 },
    { id: 'dir', r: 'Dirige', x: 130, y: 95, c: 'verde' }, { id: 'mac', r: 'Macroencuesta', x: 160, y: 185, w: 300 },
    { id: 'col', r: 'Colegiado', x: 430, y: 95, c: 'azul' }, { id: 'ase', r: 'Asesora y evalúa', x: 500, y: 185, c: 'azul', w: 330 },
    { id: 'b1', b: '¡Vamos!', x: 130, y: 345 }, { id: 'b2', b: 'Aquí tienes', x: 390, y: 345 },
  ]),
  informes: V.tabla(['Informe', 'Lo hace', 'Lo recibe'], [
    { id: 'i1', c: ['Plan', 'Delegación', 'Cortes'] }, { id: 'i2', c: ['Violencia', 'Observatorio', 'Gobierno y CCAA'] }, { id: 'i3', c: ['Sanidad', 'Comisión sanitaria', 'Observatorio y Pleno'] },
  ]),
  penal: V.columnas([
    { id: 'hoy', t: 'Pareja o ex', c: 'verde', l: [{ id: 'h1', t: '6 meses a 1 año' }, { id: 'h2', t: 'o 31 a 80 días' }, { id: 'h3', t: 'Sin armas' }] },
    { id: 'otr', t: 'Otro familiar', c: 'gris', l: [{ id: 'o1', t: '3 meses a 1 año' }] },
  ], { titulo: 'Maltrato sin lesión' }),
  reglas: V.tarjetas([
    { id: 'r1', g: '1.ª', t: 'No acercarse', c: 'verde' }, { id: 'r4', g: '4.ª', t: 'No ir a un lugar', c: 'verde' }, { id: 'r6', g: '6.ª', t: 'Programas', c: 'verde' },
    { id: 'viejo', g: '1, 2, 5', t: 'Texto de 2004', c: 'gris' },
  ], { titulo: 'Si se suspende la pena' }),
  seccion: V.teatro('sala', [
    { id: 'nerea', q: 'persona2', x: 110, t: 'Nerea' }, { id: 'jue', q: 'jueza', x: 390, t: 'La Sección' }, { id: 'ivan', q: 'persona', x: 690, t: 'Iván' }, { id: 'mesa', o: 'mesa', x: 390, w: 170, z: .8 },
    { id: 'penal', r: 'Lo penal', x: 190, y: 95, c: 'ko' }, { id: 'civil', r: 'Y lo civil', x: 610, y: 95, c: 'azul' },
    { id: 'lo', r: 'Desde la LO 1/2025', x: 400, y: 185, w: 370 }, { id: 'med', r: '❌ Mediación', x: 400, y: 185, c: 'ko' },
    { id: 'b1', b: '¿Mediamos?', x: 680, y: 345 }, { id: 'b2', b: 'Ni hablar', x: 390, y: 345 },
  ]),
  civil: V.pasos([
    { id: 'c1', e: '👪', t: 'Materia de familia' }, { id: 'c2', e: '🙋‍♀️', t: 'Una parte es víctima' }, { id: 'c3', e: '🚷', t: 'La otra, imputada' }, { id: 'c4', e: '🛡️', t: 'Causa penal u orden', c: 'verde' },
  ], { titulo: 'Los cuatro a la vez' }),
  domicilio: V.teatro('campo', [
    { id: 'casa', o: 'casa', x: 130, z: .9, t: 'Zaragoza' }, { id: 'nerea', q: 'persona2', x: 300, t: 'Nerea' }, { id: 'ivan', q: 'persona', x: 540, t: 'Iván' }, { id: 'sol', e: '🏖️', x: 690, y: 560, s: 110, t: 'Málaga' },
    { id: 'dom', r: 'Decide su domicilio', x: 220, y: 95, c: 'verde', w: 380 }, { id: 'urg', r: 'Urgencias: sí', x: 620, y: 185, c: 'azul' },
    { id: 'b1', b: '¿Dónde se juzga?', x: 300, y: 345 },
  ]),
  orden: V.pasos([
    { id: 'o1', e: '📝', t: 'Solicitud' }, { id: 'o2', e: '⏱️', t: 'Audiencia: máx. 72 h' }, { id: 'o3', e: '⚖️', t: 'Auto del juez' },
    { id: 'o4', e: '🏠', t: 'Civiles: 30 días', c: 'verde' }, { id: 'o5', e: '➕', t: 'Con demanda: 30 más', c: 'amb' },
  ], { titulo: 'Orden de protección' }),
  alejar: V.teatro('noche', [
    { id: 'muro', o: 'muro', x: 60, z: .7 },
    { id: 'ivan', q: 'persona', x: 330, t: 'Iván' }, { id: 'jue', q: 'jueza', x: 500, t: 'Juez' }, { id: 'nerea', q: 'persona2', x: 660, t: 'Nerea' },
    { id: 'dom', r: 'Fuera de casa', x: 150, y: 95, w: 270 }, { id: 'arm', r: 'Sin armas', x: 400, y: 95, w: 200, c: 'ko' }, { id: 'com', r: 'Ni mensajes', x: 650, y: 95, w: 250, c: 'azul' },
    { id: 'ace', r: 'No te acerques', x: 200, y: 185, c: 'verde', w: 300 }, { id: 'auto', r: 'Auto motivado', x: 560, y: 185, c: 'azul' },
    { id: 'b1', b: '¡Atrás!', x: 500, y: 345 }, { id: 'b2', b: 'Tengo que irme', x: 330, y: 345 },
  ]),
  daca: V.letras([
    { id: 'd', g: 'D', t: 'Domicilio' }, { id: 'a', g: 'A', t: 'Armas' }, { id: 'c', g: 'C', t: 'Comunicar' }, { id: 'a2', g: 'A', t: 'Acercarse' },
  ], { titulo: 'El truco' }),
}));
