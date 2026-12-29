DIBUJOS(V => ({
  entrevista: V.teatro('oficina', [
    { id: 'emp', q: 'persona', x: 170, t: 'Empresa' }, { id: 'marta', q: 'persona2', x: 500, t: 'Marta' }, { id: 'bebe', e: '👶', x: 340, y: 500, s: 80 },
    { id: 'ju', q: 'juez', x: 690, t: 'Juez' }, { id: 'req', r: '✅ Requisitos', x: 590, y: 110, c: 'verde' },
    { id: 'dir', r: 'Directa: art. 8', x: 210, y: 110, c: 'ko' }, { id: 'pru', r: 'Prueba la empresa', x: 210, y: 205, c: 'azul' }, { id: 'pen', r: 'En penal, no', x: 600, y: 205, c: 'gris' },
    { id: 'b1', b: 'Espero un bebé', x: 500, y: 345 }, { id: 'b2', b: 'Descartada', x: 170, y: 345 }, { id: 'b3', b: '¡Demuéstralo!', x: 170, y: 345 },
  ]),
  ley: V.teatro('calle', [
    { id: 'ed', o: 'edificio', x: 670, z: .9 }, { id: 'jef', q: 'persona', x: 140, t: 'La tienda' }, { id: 'dep', q: 'persona2', x: 440, t: 'Dependienta' },
    { id: 'c14', r: 'art. 14 CE', x: 150, y: 100 }, { id: 'c92', r: 'art. 9.2 CE', x: 430, y: 100 },
    { id: 'der', r: 'Derechos: todas', x: 190, y: 200, c: 'verde' }, { id: 'obl', r: 'Obliga en España', x: 590, y: 200, c: 'azul' },
    { id: 'org', r: 'Orgánicas: DA 1, 2 y 3', x: 400, y: 295, c: 'gris' }, { id: 'b1', b: 'Sin curso', x: 140, y: 345 },
  ]),
  figuras: V.tarjetas([
    { id: 'di', e: '👉', g: '6.1', t: 'Directa', s: 'trato peor' }, { id: 'ind', e: '📏', g: '6.2', t: 'Indirecta', s: 'regla neutra' },
    { id: 'ase', e: '🚫', g: '7.1', t: 'Acoso sexual', s: 'naturaleza sexual' }, { id: 'asx', e: '😠', g: '7.2', t: 'Acoso por sexo', s: 'por ser de un sexo' },
  ], { titulo: 'Cuatro figuras' }),
  bomberos: V.teatro('calle', [
    { id: 'alc', q: 'presidente', x: 130, t: 'Ayuntamiento' }, { id: 'sara', q: 'persona2', x: 700, t: 'Sara' },
    { id: 'alt', r: '📏 1,80 m', x: 170, y: 100, c: 'ko' }, { id: 'pru', r: 'Prueba física igual', x: 590, y: 100, c: 'verde' },
    { id: 'neu', r: 'Parece neutra', x: 190, y: 205 }, { id: 'ind', r: 'Indirecta: 6.2', x: 590, y: 205, c: 'azul' },
    { id: 'b1', b: '¡Mide 1,80!', x: 130, y: 345 }, { id: 'b2', b: '¿Y la prueba?', x: 520, y: 345 },
  ]),
  acoso: V.teatro('oficina', [
    { id: 'os', q: 'persona4', x: 150, t: 'Óscar' }, { id: 'lu', q: 'persona3', x: 620, t: 'Lucía' },
    { id: 'sexo', r: 'Por sexo: 7.2', x: 200, y: 100, c: 'ko' }, { id: 'ent', r: 'Degrada el entorno', x: 590, y: 100 },
    { id: 'sex', r: 'Sexual: 7.1', x: 200, y: 200, c: 'azul' }, { id: 'ord', r: 'La orden: 6.3', x: 600, y: 200, c: 'gris' },
    { id: 'cha', r: 'Chantaje: 7.4', x: 390, y: 290, c: 'verde' }, { id: 'solo', r: 'Demanda la acosada', x: 390, y: 290, c: 'amb' },
    { id: 'b1', b: 'No vales para mandar', x: 180, y: 345 },
  ]),
  tutela: V.pasos([
    { id: 't1', e: '🤰', t: 'Trato por embarazo', s: 'art. 8' }, { id: 't2', e: '⚖️', t: 'Reclama al juez', s: 'art. 12' },
    { id: 't3', e: '😡', t: 'Represalia', s: 'art. 9' }, { id: 't4', e: '🔍', t: '¿Quién prueba?', s: 'art. 13' }, { id: 't5', e: '✅', t: 'Nulo e indemnizado', s: 'art. 10', c: 'verde' },
  ], { titulo: 'El caso de Marta' }),
  juicio: V.teatro('sala', [
    { id: 'marta', q: 'persona2', x: 130, t: 'Marta' }, { id: 'ju', q: 'juez', x: 400, t: 'Juez' }, { id: 'emp', q: 'persona', x: 670, t: 'Empresa' },
    { id: 'pref', r: 'Art. 53.2 CE', x: 170, y: 100 }, { id: 'aun', r: 'Aun sin contrato', x: 190, y: 200, c: 'verde' },
    { id: 'pru', r: 'Prueba la empresa', x: 600, y: 100, c: 'azul' }, { id: 'nulo', r: 'Nulo y se repara', x: 600, y: 200, c: 'ko' },
    { id: 'pen', r: '❌ En lo penal', x: 400, y: 295, c: 'gris' }, { id: 'b1', b: '¡Reclamo!', x: 130, y: 345 }, { id: 'b2', b: 'No hubo nada', x: 670, y: 345 },
  ]),
  hacienda: V.teatro('oficina', [
    { id: 'pap', o: 'papel', x: 400, y: 530 }, { id: 'hac', q: 'funcionario', x: 150, t: 'Hacienda' }, { id: 'igu', q: 'funcionaria', x: 650, t: 'Igualdad' },
    { id: 'tra', r: 'Transversal: 15', x: 200, y: 100, c: 'verde' }, { id: 'npa', r: 'N · P · A', x: 610, y: 100 },
    { id: 'imp', r: 'Impacto: art. 19', x: 200, y: 205, c: 'azul' }, { id: 'cm', r: 'Va al Consejo', x: 610, y: 205, c: 'gris' },
    { id: 'b1', b: '¡Es cosa tuya!', x: 150, y: 345 }, { id: 'b2', b: 'Es de todos', x: 650, y: 345 },
  ]),
  politicas: V.tarjetas([
    { id: 'p16', e: '🪑', t: 'Nombrar', s: 'art. 16' }, { id: 'p17', e: '🗺️', t: 'Plan Estratégico', s: 'art. 17' }, { id: 'p18', e: '📨', t: 'Informe a Cortes', s: 'art. 18' },
    { id: 'p19', e: '⚖️', t: 'Impacto de género', s: 'art. 19', c: 'verde' }, { id: 'p20', e: '📊', t: 'Datos por sexo', s: 'art. 20', c: 'verde' }, { id: 'p22', e: '🏘️', t: 'Planes municipales', s: 'art. 22', c: 'amb' },
  ], { titulo: 'Título II' }),
  curso: V.teatro('datos', [
    { id: 'cons', q: 'funcionaria', x: 130, t: 'Consejería' }, { id: 'al1', q: 'informatica', x: 520, t: 'Alumna' }, { id: 'al2', q: 'persona3', x: 680, t: 'Alumna' },
    { id: 'pos', r: 'Positiva: art. 11', x: 200, y: 100, c: 'verde' }, { id: 'diez', r: '10 % del sector', x: 600, y: 100 }, { id: 'cua', r: '40 % de plazas', x: 600, y: 100, c: 'verde' },
    { id: 'raz', r: 'Razonable', x: 200, y: 200, c: 'azul' }, { id: 'pro', r: 'Proporcionada', x: 590, y: 200, c: 'azul' },
    { id: 'tmp', r: 'Mientras dure', x: 390, y: 295 }, { id: 'b1', b: 'Plazas reservadas', x: 170, y: 345 },
  ]),
  tienda: V.teatro('calle', [
    { id: 'cas', o: 'casa', x: 400, z: .9 }, { id: 'inm', q: 'persona', x: 140, t: 'Inmobiliaria' }, { id: 'cli', q: 'persona2', x: 660, t: 'Clienta' },
    { id: 'a70', r: 'Art. 70', x: 150, y: 100 }, { id: 'sal', r: 'Salvo por salud', x: 590, y: 100, c: 'verde' },
    { id: 'seg', r: 'Seguro sin sexo', x: 200, y: 200, c: 'azul' }, { id: 'anu', r: 'Publicidad ilícita', x: 600, y: 200, c: 'ko' },
    { id: 'med', r: 'Medios: 36 y 39', x: 400, y: 295 }, { id: 'b1', b: '¿Embarazada?', x: 150, y: 345 }, { id: 'b2', b: '¡Eso no!', x: 660, y: 345 },
  ]),
  puertas: V.red([
    { id: 'pl', x: 140, y: 180, e: '👥', t: '50 o más', w: 220 }, { id: 'cv', x: 400, y: 180, e: '📜', t: 'Convenio', w: 220 }, { id: 'san', x: 660, y: 180, e: '🔨', t: 'Sanción', w: 220 },
    { id: 'plan', x: 400, y: 500, e: '📋', t: 'Obligatorio', c: 'verde', w: 230, h: 150 }, { id: 'vol', x: 130, y: 500, e: '🤝', t: 'Si no, libre', c: 'gris', w: 220 },
  ], [{ id: 'e1', a: 'pl', b: 'plan', flecha: true }, { id: 'e2', a: 'cv', b: 'plan', flecha: true }, { id: 'e3', a: 'san', b: 'plan', flecha: true }], { titulo: 'Plan de igualdad' }),
  comite: V.teatro('oficina', [
    { id: 'mes', o: 'mesa', x: 400, w: 250 }, { id: 'pap', o: 'papel', x: 400, y: 500 }, { id: 'emp', q: 'persona', x: 130, t: 'Empresa' }, { id: 'rep', q: 'obrera', x: 670, t: 'Plantilla' },
    { id: 'dia', r: 'Diagnóstico', x: 180, y: 100, c: 'azul' }, { id: 'mat', r: 'Nueve materias', x: 600, y: 100 },
    { id: 'vig', r: 'Máximo 4 años', x: 200, y: 200, c: 'ko' }, { id: 'reg', r: 'Al registro', x: 600, y: 200, c: 'verde' },
    { id: 'dist', r: '🏅 Distintivo', x: 400, y: 295 }, { id: 'b1', b: 'Negociamos', x: 670, y: 345 }, { id: 'b2', b: 'Somos 50', x: 130, y: 345 },
  ]),
  opos: V.linea([
    { id: 'o1', f: 'Art. 55', t: 'Convocatoria: impacto' }, { id: 'o2', f: 'Art. 53', t: 'Tribunal equilibrado' }, { id: 'o3', f: 'Art. 61.1', t: 'Temario con igualdad' },
    { id: 'o4', f: 'Art. 61.2', t: 'Cursos para todo el personal' }, { id: 'o5', f: 'Art. 57', t: 'Méritos: cuenta conciliar', c: 'verde' },
  ], { titulo: 'Oposición en la AGE' }),
  barras: V.barras([{ id: 'min', v: .4, g: '40 %', t: 'Mínimo', c: 'verde' }, { id: 'max', v: .6, g: '60 %', t: 'Máximo' }], { titulo: 'Cada sexo' }),
  tribunal: V.teatro('sala', [
    { id: 'm1', q: 'jueza', x: 90 }, { id: 'm2', q: 'medica', x: 245 }, { id: 'm3', q: 'funcionaria', x: 400 }, { id: 'h1', q: 'funcionario', x: 555 }, { id: 'h2', q: 'mayor', x: 710 },
    { id: 'muj', r: '3 mujeres: 60 %', x: 200, y: 110, c: 'verde' }, { id: 'hom', r: '2 hombres: 40 %', x: 600, y: 110, c: 'azul' },
    { id: 'ok', r: '✅ Cumple', x: 400, y: 205 }, { id: 'mit', r: 'No exige el 50 %', x: 300, y: 300, c: 'gris' }, { id: 'b1', b: '¿Y la mitad?', x: 690, y: 345 },
  ]),
  organos: V.caja({ id: 'tit', t: 'Quién es quién' }, [
    { id: 'com', g: '76', t: 'Comisión', s: 'coordina' }, { id: 'uni', g: '77', t: 'Unidades', s: 'en cada ministerio' },
    { id: 'con', g: '78', t: 'Consejo', s: 'participa y asesora' }, { id: 'aut', g: '40', t: 'Autoridad', s: 'Ley 15/2022', c: 'amb' },
  ]),
  portero: V.teatro('noche', [
    { id: 'pue', o: 'puerta', x: 60, z: .9 }, { id: 'por', q: 'policia', x: 170, t: 'Portero' }, { id: 'cli', q: 'persona4', x: 370, t: 'Cliente' },
    { id: 'pad', q: 'persona', x: 580, t: 'Padre' }, { id: 'hij', q: 'alumno', x: 710, z: .7, t: 'Hijo' },
    { id: 'err', r: 'Por error', x: 230, y: 110 }, { id: 'aso', r: 'Por asociación', x: 610, y: 110, c: 'verde' },
    { id: 'indi', r: 'Indicios: art. 30', x: 210, y: 205, c: 'azul' }, { id: 'aut', r: 'Autoridad: art. 40', x: 590, y: 205 },
    { id: 'res', r: 'Sin residencia: también', x: 400, y: 295, c: 'gris' }, { id: 'b1', b: 'Tú no pasas', x: 170, y: 345 }, { id: 'b2', b: '¿Y mi ascenso?', x: 580, y: 345 },
  ]),
}));
