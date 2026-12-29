DIBUJOS(V => ({
  aprobada: V.teatro('oficina', [
    { id: 'pue', o: 'puerta', x: 725, z: .9 }, { id: 'sara', q: 'persona2', x: 90, t: 'Sara' }, { id: 'jefa', q: 'funcionaria', x: 530, t: 'Administración' },
    { id: 'doc', o: 'papel', x: 420, y: 595, z: .8 },
    { id: 'ap', r: 'Aprobada', x: 130, y: 110, c: 'verde' }, { id: 'nom', r: 'Nombrada', x: 390, y: 110, c: 'azul' }, { id: 'aca', r: 'Acata', x: 610, y: 110, c: 'azul' },
    { id: 'pos', r: '¿Toma posesión?', x: 400, y: 215 }, { id: 'b1', b: '¡Ya está!', x: 100, y: 345 }, { id: 'b2', b: 'Aún no', x: 530, y: 345 },
  ]),
  cuatro: V.tarjetas([
    { id: 'acc', e: '🚪', t: 'Acceso', s: 'art. 61' }, { id: 'pro', e: '🪜', t: 'Promoción interna', s: 'art. 18', c: 'verde' },
    { id: 'prv', e: '🪑', t: 'Provisión', s: 'arts. 78 a 80', c: 'amb' }, { id: 'hor', e: '📶', t: 'Carrera horizontal', s: 'art. 17', c: 'gris' },
  ], { titulo: 'Cuatro operaciones' }),
  ejes: V.tabla(['', 'Vertical ↑', 'Horizontal →'], [
    { id: 'car', c: ['Carrera', 'Puesto más alto', 'Sube escalón'] }, { id: 'pin', c: ['Promoción interna', 'Subgrupo superior', 'Mismo Subgrupo'] },
  ], { titulo: 'Sube o no sube' }),
  pitiag: V.letras([
    { id: 'p', g: 'P', t: 'Publicidad' }, { id: 'i', g: 'I', t: 'Imparcialidad' }, { id: 't', g: 'T', t: 'Transparencia' },
    { id: 'in', g: 'I', t: 'Independencia' }, { id: 'a', g: 'A', t: 'Adecuación' }, { id: 'g', g: 'G', t: 'aGilidad' },
  ], { titulo: 'Artículo 55.2' }),
  nacion: V.teatro('campo', [
    { id: 'pue', o: 'puerta', x: 725, z: .9 }, { id: 'esp', q: 'persona', x: 70, t: 'Español' }, { id: 'ue', q: 'persona2', x: 180, t: 'De la UE' },
    { id: 'fam', q: 'persona3', x: 315, t: 'Familia' }, { id: 'res', q: 'persona4', x: 440, t: 'Residente' },
    { id: 'pp', r: '🔒 Poder público', x: 620, y: 100, c: 'ko' }, { id: 'ley', r: 'Solo por ley', x: 200, y: 100, c: 'azul' },
    { id: 'fun', r: 'Funcionario', x: 180, y: 210, c: 'verde' }, { id: 'lab', r: 'Laboral', x: 450, y: 210 },
    { id: 'b1', b: '¿Paso?', x: 180, y: 345 }, { id: 'b2', b: '¿Y yo?', x: 440, y: 345 },
  ]),
  karim: V.teatro('calle', [
    { id: 'ka', q: 'persona4', x: 230, t: 'Karim' }, { id: 'po', q: 'persona2', x: 380, t: 'Portuguesa' }, { id: 'an', e: '💍', x: 305, y: 330, s: 90 },
    { id: 'pu', o: 'puerta', x: 680 }, { id: 'se', r: 'Sin separación', x: 305, y: 190, c: 'azul' },
  ]),
  hans: V.teatro('calle', [
    { id: 'pue', o: 'puerta', x: 725, z: .9 }, { id: 'mam', q: 'persona2', cp: '#d9a441', x: 110, t: 'Madre alemana' }, { id: 'hans', q: 'persona', x: 310, t: 'Hans, 23' },
    { id: 'por', q: 'policia', x: 540, t: 'Portero' },
    { id: 'd21', r: 'Menor de 21', x: 200, y: 110, c: 'verde' }, { id: 'dep', r: 'o dependiente', x: 510, y: 110, c: 'verde' }, { id: 'sep', r: 'Sin separación', x: 400, y: 215, c: 'azul' },
    { id: 'b1', b: '¿Puedo?', x: 290, y: 345 }, { id: 'b2', b: 'No', x: 540, y: 345 },
  ]),
  ncedt: V.letras([
    { id: 'n', g: 'N', t: 'Nacionalidad' }, { id: 'c', g: 'C', t: 'Capacidad' }, { id: 'e', g: 'E', t: 'Edad' },
    { id: 'd', g: 'D', t: 'No separado' }, { id: 'tt', g: 'T', t: 'Titulación' },
  ], { titulo: 'Artículo 56.1' }),
  cupo: V.grande([
    { id: 'siete', g: '7 %', t: 'mínimo de las vacantes' }, { id: 'dos1', g: '2 %', t: 'intelectual, de las ofertadas' }, { id: 'dos2', g: '2 %', t: 'meta: efectivos totales' },
  ], { titulo: 'Discapacidad' }),
  sistemas: V.columnas([
    { id: 'op', t: 'Oposición', c: 'verde', l: [{ id: 'o1', t: 'Pruebas' }, { id: 'o2', t: 'Ordinario' }] },
    { id: 'co', t: 'Conc.-opos.', c: 'verde', l: [{ id: 'm1', t: 'Pruebas y méritos' }, { id: 'm2', t: 'Ordinario' }, { id: 'm3', t: 'Méritos no deciden solos' }] },
    { id: 'cc', t: 'Concurso', c: 'amb', l: [{ id: 'c1', t: 'Solo méritos' }, { id: 'c2', t: 'Excepcional' }, { id: 'c3', t: 'Solo por ley' }] },
  ], { titulo: 'Sistemas' }),
  tribunal: V.teatro('sala', [
    { id: 'fun', q: 'funcionaria', x: 100, t: 'De carrera' }, { id: 'pol', q: 'diputado', x: 300, t: 'Político' },
    { id: 'int', q: 'persona3', x: 480, t: 'Interina' }, { id: 'eve', q: 'persona4', x: 660, t: 'Eventual' },
    { id: 'pie', r: 'PIE: fuera', x: 480, y: 110, c: 'ko' }, { id: 'ind', r: 'A título individual', x: 220, y: 215, c: 'azul' },
    { id: 'col', r: 'Colegiado', x: 130, y: 110, c: 'verde' }, { id: 'par', r: 'Paridad', x: 620, y: 215, c: 'verde' },
    { id: 'b1', b: '¡Yo juzgo!', x: 300, y: 345 }, { id: 'b2', b: 'Adelante', x: 100, y: 345 },
  ]),
  camino: V.pasos([
    { id: 'k1', t: 'Superar el proceso' }, { id: 'k2', t: 'Nombramiento publicado' }, { id: 'k3', t: 'Acatamiento' }, { id: 'k4', t: 'Toma de posesión en plazo', c: 'verde' },
  ], { titulo: 'Artículo 62' }),
  grupos: V.escalera([
    { id: 'c2', g: 'C2', t: 'ESO', c: 'gris' }, { id: 'c1', g: 'C1', t: 'Bachiller o Técnico', c: 'gris' }, { id: 'gb', g: 'B', t: 'Técnico Superior', c: 'amb' },
    { id: 'a2', g: 'A2', t: 'Grado', c: 'verde' }, { id: 'a1', g: 'A1', t: 'Grado', c: 'verde' },
  ], { titulo: 'Grupos, art. 76' }),
  carrera: V.teatro('oficina', [
    { id: 'm1', o: 'mesa', x: 170, w: 170 }, { id: 'm2', o: 'mesa', x: 440, w: 170 }, { id: 'rosa', q: 'informatica', x: 170, t: 'Rosa' },
    { id: 'ev', q: 'jueza', x: 690, t: 'Evalúa' },
    { id: 'hor', r: 'Sube escalón', x: 170, y: 110, c: 'azul' }, { id: 'ver', r: 'Puesto más alto', x: 570, y: 110, c: 'verde' },
    { id: 'eva', r: 'Desempeño', x: 600, y: 215 }, { id: 'pl', e: '💶', x: 290, y: 450, s: 80 },
    { id: 'b1', b: '¡Bien hecho!', x: 670, y: 345 }, { id: 'b2', b: 'Mismo sitio', x: 170, y: 345 },
  ]),
  promo: V.teatro('calle', [
    { id: 'pue', o: 'puerta', x: 600 }, { id: 'luis', q: 'persona', txt: 'C2', x: 90, t: 'Luis' }, { id: 'por', q: 'funcionaria', x: 390, t: 'Portera' },
    { id: 'cu', r: 'Cuerpo C1', x: 640, y: 110, c: 'azul' }, { id: 'tit', r: '🎓 Título', x: 130, y: 110, c: 'verde' },
    { id: 'an', r: '2 años', x: 340, y: 110, c: 'verde' }, { id: 'pr', r: '📝 Pruebas', x: 250, y: 215, c: 'verde' },
    { id: 'b1', b: '¡Subo!', x: 90, y: 345 }, { id: 'b2', b: '¿Cumples?', x: 390, y: 345 },
  ]),
  causas: V.letras([
    { id: 're', g: 'RE', t: 'Renuncia' }, { id: 'na', g: 'NA', t: 'Nacionalidad' }, { id: 'ju', g: 'JU', t: 'Jubilación' },
    { id: 's', g: 'S', t: 'Separación' }, { id: 'ih', g: 'I', t: 'Inhabilitación' },
  ], { titulo: 'Artículo 63' }),
  renuncia: V.teatro('oficina', [
    { id: 'pue', o: 'puerta', x: 725, z: .9 }, { id: 'ivan', q: 'funcionario', x: 90, t: 'Iván' }, { id: 'jefa', q: 'funcionaria', x: 450, t: 'Administración' },
    { id: 'doc', o: 'papel', x: 320, y: 595, z: .8 }, { id: 'exp', e: '📁', x: 325, y: 430, s: 90, t: 'Expediente' },
    { id: 'esc', r: 'Por escrito', x: 140, y: 110, c: 'azul' }, { id: 'ace', r: 'Aceptada', x: 410, y: 110, c: 'verde' }, { id: 'vol', r: 'Puede volver a opositar', x: 450, y: 215, c: 'verde' },
    { id: 'b1', b: '¡Me voy!', x: 100, y: 345 }, { id: 'b2', b: 'No puedo', x: 450, y: 345 },
  ]),
  rehab: V.teatro('sala', [
    { id: 'ele', q: 'persona2', x: 100, t: 'Jubilada' }, { id: 'con', q: 'persona4', x: 390, t: 'Inhabilitado' }, { id: 'gob', q: 'presidente', x: 640, t: 'Gobierno' },
    { id: 'si', r: 'Se concede', x: 160, y: 110, c: 'verde' }, { id: 'exc', r: 'Excepcional', x: 440, y: 110 },
    { id: 'sil', r: 'Silencio = no', x: 655, y: 215, c: 'ko' }, { id: 'sep', r: 'Separado: no prevista', x: 240, y: 215, c: 'ko' },
    { id: 'b1', b: '¡Vuelvo!', x: 100, y: 345 }, { id: 'b2', b: '¿Y yo?', x: 390, y: 345 }, { id: 'b3', b: '...', x: 640, y: 345 },
  ]),
  jubila: V.teatro('calle', [
    { id: 'may', q: 'mayor', x: 120, t: 'Funcionario' }, { id: 'tar', e: '🎂', x: 270, y: 560, s: 110 }, { id: 'jefa', q: 'funcionaria', x: 600, t: 'Administración' },
    { id: 'e65', r: '65 años', x: 130, y: 110, c: 'azul' }, { id: 'of', r: 'De oficio', x: 390, y: 110 }, { id: 'e70', r: 'Tope: 70', x: 650, y: 110, c: 'verde' },
    { id: 'mot', r: 'Respuesta motivada', x: 550, y: 215, c: 'verde' }, { id: 'b1', b: '¡Un poco más!', x: 130, y: 345 }, { id: 'b2', b: 'Lo estudio', x: 600, y: 345 },
  ]),
}));
