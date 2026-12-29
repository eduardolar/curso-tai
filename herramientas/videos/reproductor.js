// Reproductor de los vídeos del curso: un audio, dibujos por órdenes y preguntas que lo paran.
(() => {
const $ = s => document.querySelector(s), au = $('audio'), K = 'tai:v1:video:' + document.body.dataset.tema + ':';
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(K + k)) ?? d; } catch { return d; } };
const guardar = (k, v) => { try { localStorage.setItem(K + k, JSON.stringify(v)); } catch {} };
const mezcla = l => { l = [...l]; for (let i = l.length; i > 1;) { const j = Math.random() * i-- | 0; [l[i], l[j]] = [l[j], l[i]]; } return l; };
// El modo claro u oscuro elegido en el curso vale también aquí
try { const m = /claro|oscuro/.exec(localStorage.getItem('tai:v1:tema') || ''); if (m) document.documentElement.dataset.tema = m[0]; } catch {}
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const NOM = { P: 'Profesora', A: 'Alumno' };
let D, f, hechas, espera = null, iEv, cola, pos, finEn, parar = true, subs = leer('subs2', true), vel = leer('vel', 1), ultimo = 0;

function abrir(x, tocar) {
  au.pause(); espera = null; f = x; D = VIDEOS[x]; hechas = {}; espera = null; iEv = -2; cola = null; finEn = Infinity;
  D.pregs = D.seg.map((s, i) => ({ s, i })).filter(o => o.s.k === 'preg').map(({ s, i }, n) => ({ ...s, n, exp: D.seg[i + 1], cap: D.caps.findLastIndex(c => c[0] <= s.i) }));
  document.querySelectorAll('.modo').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === x));
  au.src = x + '.mp3'; au.playbackRate = vel; $('#panel').hidden = true; $('#cine').dataset.f = x;
  $('#gente').innerHTML = `<g class="per" data-v="P">${MUNECOS.muneco('profesora')}</g>` + (x === 'b' ? `<g class="per" data-v="A">${MUNECOS.muneco('alumno')}</g>` : ''); $('#parar').hidden = x !== 'a'; $('.m').hidden = !D.pregs.length; $('.barra').hidden = $('#atras').hidden = $('#adelante').hidden = x === 'c'; $('aside').hidden = x === 'c';
  $('#caps').replaceChildren(...D.caps.map(([t, n], i) => { const li = el('li'), b = el('button', '', n); b.onclick = () => { portada(false); ir(t, true); seguia = false; $('#ajustes').close(); }; li.append(b); return li; }));
  $('#texto').replaceChildren(...D.seg.map(s => { const p = el('p'), q = el('b', '', NOM[s.v] + ': '); if (x === 'b') p.append(q); p.append(s.subs.map(u => u[1]).join(' ')); return p; }));
  $('.p-titulo').textContent = $('h1').textContent; $('.p-formato').textContent = $(`.modo[data-f="${x}"]`).textContent; portada(x !== 'c');
  const g = x === 'c' ? 0 : leer('pos:' + x, 0); $('#sigue').hidden = true;
  if (x === 'c') return menuRetos();
  const ini = g > 5 && g < D.dur - 8 ? g : 0; $('#sigue').hidden = !ini;
  ir(ini, tocar);
}
// La portada de «Primera vez» y «Repaso»: mientras está, el botón de reproducir es el grande del centro
function portada(on) {
  const b = $('#play'), foco = document.activeElement === b;
  $('#portada').hidden = !on; $('.cine').classList.toggle('inicio', on);
  if (on) $('.p-ver').append(b); else $('.centro').insertBefore(b, $('#adelante'));
  if (foco) b.focus();
}
const poner = t => { if (au.readyState) au.currentTime = t; else au.addEventListener('loadedmetadata', () => { au.currentTime = t; }, { once: true }); };
function ir(t, tocar) { espera = null; icono(); $('#panel').hidden = true; ultimo = t; poner(t); pintar(t); if (tocar) au.play(); }

function pintar(t) {
  let n = -1; while (n + 1 < D.ev.length && D.ev[n + 1][0] <= t + .02) n++;
  if (n !== iEv) {
    iEv = n; let a = n; while (a >= 0 && D.ev[a][1] !== '@') a--;
    const e = D.ev[a];
    if (e && e[2] !== 'final') {
      const sv = $('svg.esc'), cl = a + '';
      if (sv.dataset.n !== f + cl) { sv.dataset.n = f + cl; sv.innerHTML = ESCENAS[e[2]](e[3]); sv.getBoundingClientRect(); }
      const ve = new Set(e[3] === 'todo' ? ESCENAS[e[2]].todo : []); let luz = [], cls = {}, sitio = {};
      // En los retos cada pregunta empieza con el dibujo limpio
      const desde = f === 'c' ? D.pregs.filter(p => p.i <= t).at(-1)?.i ?? 0 : 0;
      for (const [q, c, x] of D.ev.slice(a + 1, n + 1)) {
        if (q < desde) continue;
        if (c === '+') x.split(',').forEach(i => ve.add(i)); else if (c === '-') x.split(',').forEach(i => ve.delete(i)); else if (c === '>') { const [ids, d] = x.split(':'), [X, Y] = d.split(','); ids.split(',').forEach(i => sitio[i] = [+X, Y === undefined ? null : +Y, q]); } else if (c === '*') luz = x ? x.split(',') : [];
        else { const [ids, k] = x.split(':'); ids.split(',').forEach(i => cls[i] = k); }
      }
      const jun = ESCENAS[e[2]].junto || {};
      // El bocadillo va con quien habla: si el muñeco se ha movido, lo sigue
      const mus = [...sv.querySelectorAll('[data-x]')].filter(g => ve.has(g.dataset.id) && g.querySelector('.mu')), ya = g => sitio[g.dataset.id]?.[0] ?? +g.dataset.x;
      sv.querySelectorAll('[data-boc]').forEach(g => {
        const x = +g.dataset.x, i = g.dataset.id; if (sitio[i] || !g.dataset.boc && mus.some(m => Math.abs(ya(m) - x) <= 110)) return;
        const m = g.dataset.boc ? mus.find(m => m.dataset.id === g.dataset.boc) : mus.filter(m => Math.abs(m.dataset.x - x) <= 110).sort((p, q) => Math.abs(p.dataset.x - x) - Math.abs(q.dataset.x - x))[0];
        if (m) { const s = sitio[m.dataset.id]; sitio[i] = [Math.max(90, Math.min(710, g.dataset.boc ? ya(m) : x + ya(m) - m.dataset.x)), s?.[1] == null ? null : +g.dataset.y + s[1] - m.dataset.y, s?.[2] ?? -9]; }
      });
      sv.classList.toggle('foco', luz.length > 0);
      sv.querySelectorAll('[data-id]').forEach(g => { const i = g.dataset.id; g.setAttribute('class', [(ve.has(i) || ve.has(jun[i]) || luz.includes(i)) && 'v', luz.includes(i) && 'luz', cls[i]].filter(Boolean).join(' '));
        const s = sitio[i]; if (g.dataset.x) { g.style.translate = s ? `${s[0] - g.dataset.x}px ${s[1] == null ? 0 : s[1] - g.dataset.y}px` : ''; const r = s ? 1400 - (t - s[2]) * 1000 : 0; if (r > 0 && !au.paused) { g.classList.add('anda'); clearTimeout(g._a); g._a = setTimeout(() => g.classList.remove('anda'), r); } } });
      // La cámara se acerca un poco a lo que se nombra
      const z = luz.length === 1 && [...sv.querySelectorAll('[data-id]')].find(g => g.dataset.id === luz[0]); let o = '50% 50%';
      if (z) { const b = z.getBBox(); o = `${Math.round(Math.max(0, Math.min(800, b.x + b.width / 2)) / 8)}% ${Math.round(Math.max(0, Math.min(640, b.y + b.height / 2)) / 6.4)}%`; }
      sv.style.transformOrigin = o; sv.style.scale = z ? '1.07' : '';
    }
  }
  const s = D.seg.findLast(s => s.i <= t + .02);
  palabras(s, t); gente(s, t);
  const c = D.caps.findLastIndex(c => c[0] <= t + .02); $('#cap').textContent = D.caps[c]?.[1] || '';
  document.querySelectorAll('#caps button').forEach((b, i) => i === c ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  const b = $('#pos'); if (document.activeElement !== b || !b.matches(':active')) b.value = t; b.max = D.dur;
  b.setAttribute('aria-valuetext', $('#cap').textContent);
  const r = Object.values(hechas); $('.m').textContent = f === 'c' && cola ? `Reto ${Math.min(pos + 1, cola.length)} de ${cola.length}` : r.length ? `Aciertos: ${r.filter(Boolean).length} de ${r.length}` : '';
}

// Palabras grandes de tres en tres, con la que suena iluminada
let gr = '';
function palabras(s, t) {
  const c = $('#pal'); if (!subs || !s?.pal) { if (gr) { gr = ''; c.textContent = ''; } return; }
  s.gr ||= s.pal.reduce((a, w) => { const u = a.at(-1); if (!u || u.length === 3 || /[.,:;?!…»]$/.test(u.at(-1)[1]) || u.reduce((n, z) => n + z[1].length, 0) + w[1].length > 19) a.push([w]); else u.push(w); return a; }, []);
  const g = s.gr.findLast(g => g[0][0] <= t + .06) || s.gr[0], k = t > s.f + 1.2 && !espera ? '' : s.i + '|' + g[0][0];
  if (gr !== k) { gr = k; c.replaceChildren(...(k ? g.flatMap(w => { const e = el('span', '', w[1]); e._t = w[0]; return [e, ' ']; }) : [])); }
  let y; c.querySelectorAll('span').forEach(e => { if (e._t <= t + .06) y = e; }); c.querySelectorAll('span').forEach(e => e.classList.toggle('y', e === y));
}
// Los presentadores: hablan con la voz, señalan, piensan, celebran y se mueven
let reac = ['', 0], ultEv = -1;
function gente(s, t) {
  const cap = D.caps.findLastIndex(c => c[0] <= t + .02), habla = !au.paused && s && t <= s.f + .05 ? s.v : '', ev = D.ev[iEv], ahora = performance.now();
  $('.esce').style.setProperty('--h', [222, 172, 268, 28, 340, 196, 96, 245, 12][(cap + 9) % 9]);
  if (iEv !== ultEv) { if (iEv === ultEv + 1 && !au.paused && ev?.[1] === '+') pop(); ultEv = iEv; }
  document.querySelectorAll('.per').forEach(g => {
    const v = g.dataset.v, yo = habla === v, x = f === 'b' ? (v === 'P' ? 120 : 480) : [110, 480, 300][(cap + 3) % 3], nc = D.caps[cap];
    let a = ahora < reac[1] ? reac[0] : espera ? 'piensa' : yo ? (ev && t - ev[0] < 1.3 && '+*>='.includes(ev[1]) ? (x > 300 ? 'senala2' : 'senala') : ['', 'abre', '', 'gesto'][Math.floor(t / 1.9) % 4]) : habla ? ['', 'asiente'][Math.floor(t / 2.6) % 2] : '';
    if (f !== 'b' && nc && t - nc[0] < 1.2 && cap > 0 && !au.paused) a += ' anda';
    const c = `per ${a} ${yo ? 'habla' : ''}`; if (g._c !== c) g.setAttribute('class', g._c = c);
    if (g._x !== x) g.style.translate = `${g._x = x}px 170px`;
    g.querySelector('.bo').style.scale = yo ? `1 ${(.15 + (+D.boca?.[Math.floor(t / .08)] || 0) * .16).toFixed(2)}` : '';
  });
}
function pop() { try { ctx ||= new AudioContext(); const o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime; o.frequency.setValueAtTime(420, n); o.frequency.exponentialRampToValueAtTime(860, n + .07); g.gain.setValueAtTime(.022, n); g.gain.exponentialRampToValueAtTime(.0005, n + .11); o.connect(g).connect(ctx.destination); o.start(); o.stop(n + .12); } catch {} }

function pregunta(p) {
  const P = $('#panel'); P.className = 'panel ' + p.forma; P.hidden = false; P._p = p.n;
  const h = el('h2', '', p.x), o = el('div', 'ops'), r = el('p', 'res'), v = el('button', 'b', 'Ver la respuesta'); r.setAttribute('role', 'status');
  const bs = (p.forma === 'caza' ? p.ops : mezcla(p.ops)).map(x => { const b = el('button', 'op', x[0]); b.onclick = () => toca(b, x); b._x = x; return b; });
  if (p.forma !== 'test') r.textContent = p.forma === 'caza' ? 'Toca el trozo que es falso' : '';
  let k = 0, fallo = false;
  function toca(b, x) {
    if (p.forma === 'orden') {
      if (x !== p.ops[k]) { fallo = true; b.classList.add('malo'); r.className = 'res ko'; r.textContent = 'Ese todavía no'; setTimeout(() => b.classList.remove('malo'), 700); return; }
      k++; b.disabled = true; b.classList.add('bien'); b.textContent = `${k}. ${x[0]}`; r.className = 'res'; r.textContent = '';
      if (k === p.ops.length) acaba(!fallo); return;
    }
    if (!x[1]) b.classList.add('malo'); acaba(x[1]);
  }
  function acaba(ok) {
    hechas[p.n] = ok; const m = leer('fallos:' + f, []).filter(n => n !== p.n); if (!ok) m.push(p.n); guardar('fallos:' + f, m);
    bs.forEach(b => { b.disabled = true; if (b._x[1]) b.classList.add('bien'); }); v.remove();
    r.className = 'res ' + (ok ? 'ok' : 'ko'); r.textContent = ok ? (p.forma === 'caza' ? '✓ ¡Cazado!' : '✓ ¡Bien!') : p.forma === 'caza' ? '✗ Lo falso es lo tachado' : p.forma === 'orden' ? '✗ Casi: mira el orden' : '✗ Fíjate en la que está en verde';
    reac = [ok ? 'celebra' : 'triste', performance.now() + 1900]; pitido(ok); const yo = espera; setTimeout(() => { if (espera === yo && yo) seguir(); }, 900); pintar(au.currentTime);
  }
  v.onclick = () => acaba(false);
  o.append(...bs); P.replaceChildren(h, o, r, v);
}
function seguir() { const p = espera; espera = null; if (p.exp?.dib) $('#panel').hidden = true; ultimo = p.f + .55; poner(p.f + .55); au.play(); }
let ctx; function pitido(ok) { try { ctx ||= new AudioContext(); const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = ok ? 880 : 240; g.gain.setValueAtTime(.08, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .25); o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .25); } catch {} }

const s0 = t => D.seg.findLast(s => s.i <= t + .02);
function paso() {
  if (au.paused || espera) { if (D && s0(au.currentTime)) gente(s0(au.currentTime), au.currentTime); return; }
  const t = au.currentTime, P = $('#panel');
  const act = D.pregs.find(p => t >= p.i && t < p.f + .5);
  if (act && !(act.n in hechas) && (parar || f === 'c') && P._p !== act.n) { pregunta(act); }
  const p = D.pregs.find(p => ultimo < p.f + .3 && t >= p.f + .3 && t < p.f + 3 && !(p.n in hechas));
  if (p && (parar || f === 'c')) { espera = p; au.pause(); icono(); if (P.hidden || P._p !== p.n) pregunta(p); }
  else if (!P.hidden) { const q = D.pregs[P._p]; if (q && (t < q.i - .1 || t > (q.exp?.f ?? q.f) + .3)) P.hidden = true; }
  if (P.hidden) P._p = -1;
  ultimo = t; pintar(t);
  if (t > finEn) { finEn = Infinity; au.pause(); pos++; reto(); }
  if (f !== 'c' && (t | 0) % 3 === 0) guardar('pos:' + f, t);
}
(function bucle() { paso(); requestAnimationFrame(bucle); })(); au.addEventListener('timeupdate', paso);

function menuRetos() {
  $('#pal').textContent = gr = '';
  const P = $('#panel'), m = leer('fallos:c', []).filter(n => D.pregs[n]); cola = null; pintar(0);
  P.className = 'panel menu'; P.hidden = false; P._p = -1;
  const a = el('button', 'b fuerte', `Todos los retos (${D.pregs.length})`); a.onclick = () => lanza(D.pregs);
  const b = el('button', 'b', `Los que fallaste (${m.length})`); b.onclick = () => lanza(m.map(n => D.pregs[n])); b.hidden = !m.length;
  const d = el('div', 'fila'); d.append(a, b); P.replaceChildren(el('h2', '', $('h1').textContent), d);
}
function lanza(l) { cola = mezcla(l); pos = 0; hechas = {}; espera = null; reto(); }
function reto() {
  if (pos >= cola.length) return final();
  const p = cola[pos]; $('#panel')._p = -1; finEn = p.exp.f + .45; ultimo = p.i; iEv = -2; poner(p.i); pregunta(p); au.play(); 
}
function final() {
  setTimeout(() => mus.pause(), 100);
  const P = $('#panel'), v = Object.values(hechas), mal = D.pregs.filter(p => hechas[p.n] === false); espera = null;
  P.className = 'panel fin'; P.hidden = false; P._p = -1; const h = [];
  if (D.pregs.length) h.push(el('div', 'nota', `${v.filter(Boolean).length} de ${f === 'c' ? cola.length : D.pregs.length}`));
  h.push(el('h2', '', mal.length ? 'Para repasar' : v.length ? '¡Todo bien!' : 'Terminado'));
  if (mal.length && f === 'c') { const b = el('button', 'b', `Repetir los ${mal.length} que fallaste`); b.onclick = () => lanza(mal); h.push(b); }
  else if (mal.length) { const u = el('ul'); [...new Set(mal.map(p => p.cap))].forEach(c => { const li = el('li'), b = el('button', 'b', '↻ ' + D.caps[c][1]); b.onclick = () => { D.pregs.filter(p => p.cap === c).forEach(p => delete hechas[p.n]); ir(D.caps[c][0], true); }; li.append(b); u.append(li); }); h.push(u); }
  const d = el('div', 'fila'), o = el('button', 'b', 'Empezar otra vez'), t = el('a', 'b', 'Ir al test del tema'); t.href = '../index.html';
  o.onclick = () => f === 'c' ? menuRetos() : (hechas = {}, ir(0, true)); d.append(o, t); h.push(d); P.replaceChildren(...h);
  guardar('pos:' + f, 0);
}
au.addEventListener('ended', final);
// En la app: la pantalla no se apaga mientras suena o espera respuesta, y al salir se calla todo
const pantalla = () => { try { window.Pantalla?.postMessage(!au.paused || espera ? '1' : '0'); } catch {} };
['play', 'pause', 'ended'].forEach(e => au.addEventListener(e, () => setTimeout(pantalla, 60)));
window.addEventListener('tai-pausa', () => { seguia = false; au.pause(); setTimeout(() => mus.pause(), 100); });
const icono = () => { $('#play').textContent = espera ? 'Te toca' : au.paused ? '▶ Ver' : '❚❚ Pausa'; }; au.addEventListener('play', icono); au.addEventListener('pause', icono);
// Música de fondo: acompaña mientras suena la voz y mientras piensas la respuesta; se calla en pausa y al final
const mus = new Audio('../../herramientas/videos/musica.mp3'); mus.loop = true; let conMus = leer('musica', true);
const musica = () => { conMus && !au.ended && (!au.paused || espera) ? mus.play().catch(() => {}) : mus.pause(); };
['play', 'pause', 'ended'].forEach(e => au.addEventListener(e, () => setTimeout(musica, 60)));
$('#mus').onclick = () => { conMus = !conMus; guardar('musica', conMus); $('#mus').setAttribute('aria-pressed', conMus); musica(); };
$('#mus').setAttribute('aria-pressed', conMus);
function alternar() {
  if (f === 'c' && !cola) return lanza(D.pregs);
  if (espera) return $('#panel .op:not(:disabled)')?.focus();
  if (au.ended) { hechas = {}; return ir(0, true); }
  au.paused ? au.play() : au.pause();
}
$('#play').onclick = alternar;
$('#atras').onclick = () => { portada(false); ir(Math.max(0, au.currentTime - 10), !au.paused); };
$('#adelante').onclick = () => { portada(false); ir(Math.min(D.dur - .5, au.currentTime + 10), !au.paused); };
au.addEventListener('play', () => { if (!$('#portada').hidden) portada(false); });
$('#sigue').onclick = () => { $('#sigue').hidden = true; ir(0, true); };
$('#pos').oninput = e => { portada(false); ir(+e.target.value, !au.paused); };
// Ajustes: al abrirlos se para el vídeo y al cerrarlos sigue donde estaba
const aj = $('#ajustes'); var seguia = false;
$('#abre').onclick = () => { seguia = !au.paused; au.pause(); aj.showModal(); };
$('#cierra').onclick = () => aj.close();
aj.onclick = e => { if (e.target === aj) aj.close(); };
aj.onclose = () => { if (seguia && au.paused && !espera) au.play(); seguia = false; };
function velocidad() { const t = String(vel).replace('.', ',') + '×'; $('#vel').textContent = t; $('#vel').setAttribute('aria-label', 'Velocidad ' + t); }
const B = (id, on) => $(id).setAttribute('aria-pressed', on);
$('#subs').onclick = () => { subs = !subs; guardar('subs2', subs); B('#subs', subs); pintar(au.currentTime); };
$('#parar').onclick = () => { parar = !parar; B('#parar', parar); if (!parar && espera) { const p = espera; seguir(); if (!p.exp?.dib) $('#panel').hidden = true; } };
$('#vel').onclick = () => { const l = [1, 1.25, 1.5, .85]; vel = l[(l.indexOf(vel) + 1) % 4]; au.defaultPlaybackRate = au.playbackRate = vel; guardar('vel', vel); velocidad(); };
document.addEventListener('keydown', e => { if (e.key === ' ' && !aj.open && !e.target.closest('button,a,summary,input')) { e.preventDefault(); alternar(); } });
document.querySelectorAll('.modo').forEach(b => b.onclick = () => { history.replaceState(0, '', '#' + b.dataset.f); abrir(b.dataset.f); });
B('#subs', subs); velocidad(); au.defaultPlaybackRate = vel;
Promise.all(['600 20px Plex', '700 20px Lit', '20px Mono'].map(x => document.fonts.load(x))).then(() => { iEv = -2; $('svg.esc').dataset.n = ''; pintar(au.currentTime); document.body.dataset.listo = 1; }).catch(() => {});
abrir({ '#b': 'b', '#c': 'c' }[location.hash] || 'a');
})();
