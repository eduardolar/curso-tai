DIBUJOS(V => ({
  lucia: V.teatro('oficina', [
    { id: 'luc', q: 'persona3', x: 130, t: 'Lucía' }, { id: 'mesa', o: 'mesa', x: 300, w: 150 }, { id: 'pc', o: 'portatil', x: 300, y: 512, z: .8 },
    { id: 'jefe', q: 'funcionario', x: 490, t: 'Su jefe' }, { id: 'fc', q: 'funcionaria', x: 680, t: 'De carrera' },
    { id: 'anos', r: '5 años', x: 200, y: 140 }, { id: 'mia', r: '¿Ya es suya?', x: 580, y: 140, c: 'azul' }, { id: 'no', r: '❌ Nunca sola', x: 390, y: 235, c: 'ko' },
    { id: 'b1', b: '¡Mi plaza!', x: 130, y: 345 }, { id: 'b2', b: 'No tan rápido', x: 490, y: 345 }, { id: 'b3', b: 'Aprobé', x: 680, y: 345 },
  ]),
  puertas: V.teatro('calle', [
    { id: 'p1', o: 'puerta', x: 215, t: 'Directo' }, { id: 'p2', o: 'puerta', x: 465, t: 'Si su ley lo dice' }, { id: 'p3', o: 'puerta', x: 715, t: 'Supletorio' },
    { id: 'a1', q: 'funcionaria', x: 90 }, { id: 'a2', q: 'policia', ropa: '#5b6b3a', x: 340 }, { id: 'a3', q: 'persona', x: 590 },
    { id: 'n1', r: 'art. 2', x: 165, y: 150, c: 'verde' }, { id: 'n2', r: 'art. 4', x: 415, y: 150 }, { id: 'n3', r: 'art. 2.5', x: 665, y: 150, c: 'azul' },
    { id: 'b1', b: '¡Paso!', x: 90, y: 345 }, { id: 'b2', b: '¿Puedo?', x: 340, y: 345 }, { id: 'b3', b: '¿Y yo?', x: 590, y: 345 },
  ]),
  excl: V.tarjetas([
    { id: 'ea', e: '🏛️', t: 'a Cortes y asambleas' }, { id: 'eb', e: '🏢', t: 'b Otros órganos' }, { id: 'ec', e: '⚖️', t: 'c Justicia' }, { id: 'ed', e: '🎖️', t: 'd Militares' },
    { id: 'ee', e: '🚓', t: 'e Policías' }, { id: 'ef', e: '🧾', t: 'f Arancel' }, { id: 'eg', e: '🕵️', t: 'g CNI' }, { id: 'eh', e: '🏦', t: 'h Banco de España' },
  ], { titulo: 'Artículo 4', cols: 2 }),
  dentro: V.teatro('calle', [
    { id: 'doc', q: 'persona2', x: 100, t: 'Docente' }, { id: 'med', q: 'medica', x: 280, t: 'Sanidad' },
    { id: 'car', q: 'persona', ropa: '#f2c21b', x: 560, t: 'Correos' }, { id: 'sob', o: 'sobre', x: 690, y: 540 },
    { id: 'r1', r: 'Dentro: art. 2.3', x: 200, y: 160, c: 'verde' }, { id: 'r2', r: 'art. 5', x: 600, y: 160, c: 'azul' }, { id: 'r3', r: 'TREBEP supletorio', x: 600, y: 250 },
    { id: 'b1', b: 'Entro', x: 100, y: 345 }, { id: 'b2', b: 'Y yo', x: 280, y: 345 }, { id: 'b3', b: '¡Carta!', x: 560, y: 345 },
  ]),
  empleado: V.teatro('oficina', [
    { id: 'vol', q: 'persona', x: 130, t: 'Voluntario' }, { id: 'emp', q: 'funcionaria', x: 420, t: 'Empleada' }, { id: 'veci', q: 'mayor', x: 680, t: 'La gente' },
    { id: 'eur', e: '💶', x: 280, y: 470, s: 80 },
    { id: 'r1', r: 'Retribuidas', x: 200, y: 140, c: 'verde' }, { id: 'r2', r: 'Interés general', x: 600, y: 140, c: 'azul' }, { id: 'r3', r: 'En la Administración', x: 400, y: 235 },
    { id: 'b1', b: 'Yo, gratis', x: 130, y: 345 }, { id: 'b2', b: 'Yo cobro', x: 420, y: 345 },
  ]),
  clases: V.red([
    { id: 'vin', x: 400, y: 150, w: 320, e: '🤝', t: '¿Cómo entra?' },
    { id: 'con', x: 100, y: 330, w: 170, e: '📝', t: 'Contrato' }, { id: 'nom', x: 490, y: 330, w: 260, e: '📜', t: 'Nombramiento' },
    { id: 'lab', x: 100, y: 540, w: 170, e: '👷', t: 'Laboral', c: 'amb' }, { id: 'car', x: 300, y: 540, w: 170, e: '🏛️', t: 'Carrera', c: 'verde' },
    { id: 'int', x: 495, y: 540, w: 170, e: '⏳', t: 'Interino', c: 'verde' }, { id: 'eve', x: 690, y: 540, w: 170, e: '🤫', t: 'Eventual', c: 'verde' },
  ], [{ id: 'x1', a: 'vin', b: 'con' }, { id: 'x2', a: 'vin', b: 'nom' }, { id: 'x3', a: 'con', b: 'lab' }, { id: 'x4', a: 'nom', b: 'car' }, { id: 'x5', a: 'nom', b: 'int' }, { id: 'x6', a: 'nom', b: 'eve' }], { titulo: 'Artículo 8.2' }),
  cile: V.letras([
    { id: 'c', g: 'C', t: 'Carrera' }, { id: 'i', g: 'I', t: 'Interino' }, { id: 'l', g: 'L', t: 'Laboral' }, { id: 'e', g: 'E', t: 'Eventual' },
  ], { titulo: 'Las cuatro clases' }),
  snat: V.pasos([
    { id: 's', e: 'S', t: 'Superar el proceso' }, { id: 'n', e: 'N', t: 'Nombramiento', s: 'Se publica en el Diario Oficial' },
    { id: 'a', e: 'A', t: 'Acatamiento', s: 'Constitución y resto del ordenamiento' }, { id: 't', e: 'T', t: 'Toma de posesión', c: 'verde' },
  ], { titulo: 'Artículo 62.1' }),
  potestad: V.teatro('oficina', [
    { id: 'inf', q: 'informatica', x: 110, t: 'Informática' }, { id: 'pc', o: 'portatil', x: 245, y: 545 },
    { id: 'fun', q: 'funcionaria', x: 450, t: 'Funcionaria' }, { id: 'sanc', o: 'papel', sello: true, x: 560, y: 520 }, { id: 'ciu', q: 'persona4', x: 700, t: 'Multado' },
    { id: 'r1', r: 'art. 9.2', x: 400, y: 140 }, { id: 'r2', r: 'Potestad pública', x: 540, y: 235, c: 'verde' }, { id: 'r3', r: 'Tarea técnica', x: 180, y: 235, c: 'azul' },
    { id: 'b1', b: 'Instalado', x: 110, y: 345 }, { id: 'b2', b: 'Sancionado', x: 450, y: 345 }, { id: 'b3', b: '¡Ay!', x: 700, y: 345 },
  ]),
  traslado: V.teatro('calle', [
    { id: 'e1', o: 'edificio', x: 110, t: 'Puesto A' }, { id: 'e2', o: 'edificio', x: 690, color: '#e0b48a', t: 'Puesto B' },
    { id: 'fun', q: 'funcionario', x: 270, t: 'Carrera' },
    { id: 'r1', r: 'Condición: protegida', x: 400, y: 140, c: 'verde' }, { id: 'r2', r: 'Puesto: puede cambiar', x: 400, y: 235 },
    { id: 'b1', b: '¿Me echan?', x: 270, y: 345 }, { id: 'b2', b: 'Sigo dentro', x: 530, y: 345 },
  ]),
  pierde: V.tarjetas([
    { id: 'm1', e: '👋', t: 'Renuncia' }, { id: 'm2', e: '🛂', t: 'Pérdida de nacionalidad' }, { id: 'm3', e: '🧓', t: 'Jubilación total' },
    { id: 'm4', e: '🚪', t: 'Separación del servicio firme' }, { id: 'm5', e: '🚫', t: 'Inhabilitación firme' }, { id: 'sus', e: '⏸️', t: 'Suspensión: no', c: 'ko' },
  ], { titulo: 'Artículo 63', cols: 2 }),
  vspe: V.tarjetas([
    { id: 'v', g: '3 años', t: 'Vacante', c: 'verde' }, { id: 's', g: 'Lo justo', t: 'Sustitución', c: 'azul' },
    { id: 'p', g: '3 + 12 m.', t: 'Programa', c: 'amb' }, { id: 'e', g: '9 en 18', t: 'Exceso (meses)', c: 'gris' },
  ], { titulo: 'Artículo 10.1', cols: 2 }),
  vacante: V.linea([
    { id: 'l1', f: 'Entra', t: 'Hay que cubrir la plaza' }, { id: 'l2', f: '3 años', t: 'Fin de la interinidad', c: 'ko' },
    { id: 'l3', f: 'Desierto', t: 'Se puede nombrar otro interino', c: 'amb' }, { id: 'l4', f: 'Excepción', t: 'Convocatoria publicada y resuelta a tiempo', c: 'verde' },
    { id: 'l5', f: 'Cese', t: 'Sin compensación' },
  ], { titulo: 'Artículo 10.4' }),
  relevo: V.teatro('oficina', [
    { id: 'pu', o: 'puerta', x: 90 }, { id: 'int', q: 'persona3', x: 320, t: 'Interina' }, { id: 'mesa', o: 'mesa', x: 450, w: 120 },
    { id: 'fc', q: 'funcionaria', x: 690, t: 'De carrera' },
    { id: 'r1', r: 'Cese de oficio', x: 210, y: 140, c: 'ko' }, { id: 'r2', r: 'Sin compensación', x: 590, y: 140, c: 'azul' },
    { id: 'r3', r: '20 días por año', x: 210, y: 235 }, { id: 'r4', r: 'Máx. 12 mensualidades', x: 590, y: 325, c: 'verde' },
    { id: 'b1', b: 'Vengo yo', x: 690, y: 345 }, { id: 'b2', b: '¿Ya?', x: 320, y: 345 },
  ]),
  contrato: V.teatro('oficina', [
    { id: 'adm', q: 'funcionario', x: 110, t: 'Administración' }, { id: 'pap', o: 'papel', x: 250, y: 520 }, { id: 'tra', q: 'obrera', x: 430, t: 'Laboral' },
    { id: 'bebe', e: '👶', x: 540, y: 560, s: 90 }, { id: 'pad', q: 'persona', x: 690, t: 'Padre laboral' },
    { id: 'r1', r: 'Fijo', x: 140, y: 140, c: 'verde' }, { id: 'r2', r: 'Indefinido', x: 400, y: 140 }, { id: 'r3', r: 'Temporal', x: 660, y: 140, c: 'azul' },
    { id: 'r4', r: 'Por escrito', x: 250, y: 235, c: 'gris' }, { id: 'r5', r: 'Permisos: TREBEP', x: 600, y: 235 },
    { id: 'b1', b: 'Firma aquí', x: 110, y: 345 }, { id: 'b2', b: 'Hecho', x: 430, y: 345 }, { id: 'b3', b: '¡Soy padre!', x: 690, y: 345 },
  ]),
  gabinete: V.teatro('oficina', [
    { id: 'pu', o: 'puerta', x: 710 }, { id: 'min', q: 'presidente', x: 160, t: 'Ministro' }, { id: 'ase', q: 'diputada', x: 370, t: 'Asesora' },
    { id: 'r1', r: 'Confianza', x: 200, y: 140, c: 'verde' }, { id: 'r2', r: 'Cesa con él', x: 570, y: 140, c: 'ko' }, { id: 'r3', r: 'No es mérito', x: 400, y: 235, c: 'azul' },
    { id: 'b1', b: 'Te quiero aquí', x: 160, y: 345 }, { id: 'b2', b: 'Me voy', x: 370, y: 345 },
  ]),
  dirige: V.teatro('sala', [
    { id: 'c1', q: 'persona4', x: 90 }, { id: 'c2', q: 'persona2', x: 200 }, { id: 'dir', q: 'persona3', x: 400, t: 'Directiva' }, { id: 'jur', q: 'mayor', x: 690, t: 'Quien evalúa' },
    { id: 'r1', r: 'Mérito y capacidad', x: 200, y: 140, c: 'verde' }, { id: 'r2', r: 'Idoneidad', x: 600, y: 140, c: 'azul' },
    { id: 'r3', r: 'Publicidad y concurrencia', x: 230, y: 235 }, { id: 'r4', r: 'Resultados', x: 640, y: 235, c: 'verde' },
    { id: 'r5', r: 'Alta dirección', x: 400, y: 325, c: 'gris', w: 260 },
    { id: 'b1', b: 'Yo dirijo', x: 400, y: 345 }, { id: 'b2', b: '¿Y los objetivos?', x: 640, y: 345 },
  ]),
  trio: V.tabla(['', 'Interino', 'Eventual', 'Directivo'], [
    { id: 'f1', c: ['Hace', 'Lo de un funcionario', 'Confianza', 'Dirigir'] }, { id: 'f2', c: ['Entra', 'Proceso público', 'Libre', 'Mérito e idoneidad'] },
    { id: 'f3', c: ['Ojo', 'Nunca de carrera', 'No es mérito', 'No se negocia'] },
  ], { titulo: 'No los mezcles' }),
}));
