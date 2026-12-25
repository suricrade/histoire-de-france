{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const POV = {P:['Les pauvres','Ceux du Frêne'],M:['Les moyens','Les Faber'],R:['Les riches','Les Taurus'],D:['Le pouvoir','Dirigeants'],W:['Ailleurs','Le reste du monde']};
const FAM = {P:['Ceux du Frêne','Famille pauvre : des paysans, au nord de Lyon.'],M:['Les Faber','Famille moyenne : des artisans du bronze, à Lyon.'],R:['Les Taurus','Famille riche : de grands propriétaires gaulois devenus romains.']};
const NIV = {O:'Or',A:'Argent',B:'Bronze'};
const REGNES = [[-27,'auguste'],[14.63,'tibere'],[37.21,'caligula'],[41.07,'claude'],[54.78,'neron'],[68.45,'galba'],[69.04,'othon'],[69.29,'vitellius'],[69.97,'vespasien'],[79.48,'titus'],[81.7,'domitien'],[96.71,'nerva'],[98.07,'trajan']];
const ic = (d, x = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${x}>${d}</svg>`;
const IC = {
  accueil: ic('<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>'), lire: ic('<path d="M12 6c-2-2-5-2-9-2v15c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zm0 0v15"/>'),
  carte: ic('<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'), gens: ic('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-5 3-7 7-7s7 2 7 7M16 4a4 4 0 0 1 0 8M18 14c3 1 4 3 4 7"/>'),
  reperes: ic('<path d="M5 22V3M5 4h14l-3 4.500 3 4.500H5"/>'), croix: ic('<path d="M5 5l14 14M19 5 5 19"/>'), jouer: ic('<path d="M8 5v14l11-7z"/>'), pause: ic('<path d="M8 5v14M16 5v14"/>'),
  haut: ic('<path d="m5 15 7-7 7 7"/>'), bas: ic('<path d="m5 9 7 7 7-7"/>')};
const CROIX = '<svg viewBox="0 0 26 34" aria-hidden="true"><path d="M10 0h6v9h9v6h-9v19h-6V15H1V9h9z"/></svg>';
const medaille = n => { const c = {O:['#f2c12e','#a87400'],A:['#c9d0d8','#6c7682'],B:['#cf8650','#7c4218'],P:['#a8621a','#6b3a08'],M:['#1768ac','#0c3f6b'],R:['#7d2a8a','#4c1356']}[n];
  return `<svg class="medaille" viewBox="0 0 42 42" aria-hidden="true"><path d="M12 1h7l4 13h-8zM30 1h-7l-4 13h8z" fill="#d0141f"/><circle cx="21" cy="26" r="15" fill="${c[1]}"/><circle cx="21" cy="25" r="14" fill="${c[0]}"/><path d="m21 16 2.700 5.800 6.300.800-4.600 4.400 1.200 6.200L21 30.100l-5.600 3.100 1.200-6.200-4.600-4.400 6.300-.8z" fill="${c[1]}"/></svg>`.replace(/(\d)00\b/g, '$1'); };
const lettre = (n, f) => `<svg class="medaille" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="20" fill="${{P:'#8f5410',M:'#155f9e',R:'#742480'}[f]}"/><text x="21" y="29" text-anchor="middle" fill="#fff" font-family="Big Shoulders Display,Impact" font-weight="900" font-size="24">${esc(n[0])}</text></svg>`;

// Drapeaux
const lis = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#f2c12e" d="M0-14c4 5 5 9 2 14h3c-1-5 3-9 7-7 4 3 1 8-3 7 1 3-2 5-5 3H3c0 3 1 6 3 9l-6 4-6-4c2-3 3-6 3-9h-1c-3 2-6 0-5-3-4 1-7-4-3-7 4-2 8 2 7 7h3c-3-5-2-9 2-14z"/>`;
const bandes = (a, b, c) => `<path fill="${a}" d="M0 0h50v100H0z"/><path fill="${b}" d="M50 0h50v100H50z"/><path fill="${c}" d="M100 0h50v100h-50z"/>`;
const drapeau = k => { const f = {
  vexillum: '<path d="M10 14h130" stroke="#8a5a20" stroke-width="6"/><path d="M75 0v14" stroke="#8a5a20" stroke-width="6"/><path fill="#a5121c" d="M20 16h110v66l-10 8-12-8-12 8-11-8-10 8-10-8-11 8-12-8-12 8-10-8-10 8z"/><path fill="none" stroke="#f2c12e" stroke-width="3" d="M27 23h96v52H27z"/><text x="75" y="60" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="27" fill="#f2c12e">SPQR</text>',
  none: '<path fill="none" stroke="#8886" stroke-width="3" stroke-dasharray="8 7" d="M3 3h144v94H3z"/><text x="75" y="64" text-anchor="middle" font-size="42" font-family="Georgia,serif" fill="#888">?</text>',
  oriflamme: '<path fill="#c31a1f" d="M0 8h95l55 14-42 10 42 17-42 13 42 17-55 13H0z"/><path fill="none" stroke="#f2c12e" stroke-width="3" d="M4 12v76"/>',
  lis: '<path fill="#17479e" d="M0 0h150v100H0z"/>' + [0,1,2,3,4].flatMap(r => [0,1,2,3,4,5].map(c => lis(c * 30 + (r % 2 ? 15 : 0), 6 + r * 23, .72))).join(''),
  lis3: '<path fill="#17479e" d="M0 0h150v100H0z"/>' + lis(48, 32, 1.7) + lis(102, 32, 1.7) + lis(75, 72, 1.7),
  blanc: '<path fill="#fff" stroke="#999" d="M.5.5h149v99H.5z"/>', rbb: bandes('#d3202e','#fff','#17336b'), bbr: bandes('#0b2a63','#fff','#d3202e'), bbrc: bandes('#1f50b5','#fff','#ec2f3d'),
  fl: bandes('#0b2a63','#fff','#d3202e') + '<path fill="#d3202e" d="M71 16h8v12h12v7H79v13h17v7H79v29h-8V55H54v-7h17V35H59v-7h12z"/>'}[k];
  return `<svg viewBox="0 0 150 100" role="img" aria-label="Drapeau">${f}</svg>`; };

// Années
const an = a => a == null ? '' : a < 0 ? `${-Math.trunc(a)} av. J.-C.` : `an ${Math.floor(a)}`;
const anA = (a, ap) => a == null ? '?' : (ap ? 'vers ' : '') + (a < 0 ? `${-Math.trunc(a)} av. J.-C.` : Math.floor(a));
const age = (b, t) => Math.max(0, Math.floor(t) - Math.trunc(b) - (b < 0 && t > 0 ? 1 : 0) - (b > 0 && (t % 1) < (b % 1) ? 1 : 0));
const deA = p => `${anA(p.b, p.ba)} – ${p.d == null ? '' : anA(p.d, p.da)}`;

// État sauvegardé
const CLE = 'histoire-fr-1';
let E = {pos: '1-1', frac: 0, max: 0, an: 1, tout: false, taille: 18, quiz: {}, final: null, plie: false, ts: 0};
const lu = () => E.tout ? 101 : E.max;
let ref = null, tsave = 0, prete = false;
try { Object.assign(E, JSON.parse(localStorage.getItem(CLE) || '{}')); } catch {}
const sauve = () => { E.ts = Date.now(); try { localStorage.setItem(CLE, JSON.stringify(E)); } catch {}
  clearTimeout(tsave); if (ref && prete) tsave = setTimeout(() => ref.set({etat: JSON.stringify(E), ts: E.ts}).catch(() => {}), 4000); };

let F, M, L, CH, ROIS, DRAP, EV, TXT, SC, Q, par = {}, mini, grande, vue = 'accueil', pov = null, gensQ = '', gensF = 'vivants', gensN = '', gensZ = '', onglet = 'figures', rep = 'rois', joue = 0;
const j = async n => { const r = await fetch('data/' + n + '.json'); if (!r.ok) throw Error(n); return r.json(); };

async function demarre() {
  [F, M, L, CH, ROIS, DRAP, EV, TXT] = await Promise.all(['figures','membres','lieux','chapitres','dirigeants','drapeaux','evenements','chapitre-01'].map(j));
  for (const p of [...F, ...M]) par[p.id] = p;
  const courts = {taurus:'Taurus',taurus2:'Taurus le Jeune',lucius:'Lucius',lucius2:'Lucius le Jeune',quintus:'Quintus',severus:'Severus',titusf:'Titus Faber',florens:'Florens',luciusj:'Lucius Taurus',taurina:'Taurina',severa:'Severa',vitalis:'Vitalis',marcus:'Marcus',gaius:'Gaius',luciusp:'Petit Lucius',rufus:'Rufus',jesus:'Jésus',plineancien:'Pline l\'Ancien'};
  for (const k in courts) par[k].court = courts[k];
  SC = TXT.filter(x => x.k === 'scene'); Q = TXT.filter(x => x.k === 'quiz');
  Carte.charger(L).catch(() => { $('evenement').textContent = 'La carte n’a pas pu se charger en entier. Recharge la page.'; });
  $('barre').innerHTML = [['accueil','Accueil'],['lire','Lire'],['carte','Carte'],['gens','Persos'],['reperes','Repères']].map(([k, n]) => `<button data-v="${k}">${IC[k]}${n}</button>`).join('');
  $('fermer').innerHTML = IC.croix; $('jouer').innerHTML = IC.jouer;
  recit(); filtres(); frise(); accueil(); couches();
  addEventListener('click', clics);
  const h = location.hash.slice(1); aller(['accueil','lire','carte','gens','reperes'].includes(h) ? h : 'accueil');
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h !== vue && $('v-' + h)) aller(h); });
  synchro();
}
async function synchro() {
  try {
    const u = await window.claude?.use?.('user'), db = await window.claude?.use?.('db'); if (!u || !db) return;
    const r = db.doc('data/users/' + await u.id() + '/lecture'), s = await r.get(); ref = r;
    if (s.exists) { const d = s.data(); if (d.ts > E.ts) { const x = JSON.parse(d.etat); const m = Math.max(E.max, x.max); Object.assign(E, x, {max: m}); try { localStorage.setItem(CLE, JSON.stringify(E)); } catch {} recit(); accueil(); frise(); if (vue === 'lire') replace(); else dessineVue(); } }
    else if (s.metadata?.fromCache) return;
    prete = true;
  } catch {}
}

function aller(v) {
  vue = v; document.querySelectorAll('.vue').forEach(e => e.hidden = e.id !== 'v-' + v);
  document.querySelectorAll('#barre button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (location.hash.slice(1) !== v) try { history.replaceState(null, '', '#' + v); } catch {}
  if (v !== 'carte') stop(); if ($('fiche').open) $('fiche').close();
  dessineVue();
}
function dessineVue() {
  if (vue === 'accueil') accueil();
  if (vue === 'lire') { mini ||= new Carte.Vue($('mini'), {marge: [70, 20, 24, 20], clic: clicCarte}); $('scene-carte').classList.toggle('plie', E.plie); $('replier').innerHTML = E.plie ? IC.bas : IC.haut; replace(); }
  if (vue === 'carte') ouvreCarte();
  if (vue === 'gens') gens();
  if (vue === 'reperes') reperes();
}

// Accueil
function accueil() {
  const s = SC.find(s => s.id === E.pos) || SC[0], n = SC.indexOf(s);
  $('reprendre').textContent = E.max ? 'Reprendre la lecture' : 'Commencer la lecture';
  $('ou-jen-suis').textContent = E.max ? `Tu en es à l'an ${Math.floor(s.an)} : ${s.t}. ${Math.round(n / SC.length * 100)} % du chapitre 1.` : 'De la naissance de Jésus à aujourd’hui, avec trois familles qui traversent les siècles.';
  $('liste-chapitres').innerHTML = CH.map(c => `<li><button data-ch="${c.n}" class="${c.pret ? 'pret' : ''}" ${c.pret ? '' : 'disabled'}><b>${c.n}</b><span><strong>${esc(c.t)}</strong><small>${esc(c.s)}</small></span><small>${c.pret ? 'Lire' : 'À venir'}</small></button></li>`).join('');
}

// Récit
const riche = s => esc(s).replace(/\{(\w+):([^}]*)\}/g, (_, i, t) => `<button class="nom ${par[i]?.niv || ''}" data-p="${i}">${t}</button>`).replace(/\*([^*]+)\*/g, '<i>$1</i>');
const carteMort = p => { const a = age(p.b, p.d); return `<button class="mort" data-p="${p.id}">${CROIX}<b>${esc(p.n)}</b><small>${p.da || p.ba ? 'environ ' : ''}${a} an${a > 1 ? 's' : ''}, ${an(p.d)}. ${esc(p.mort)}${p.fam ? '. ' + esc(FAM[p.fam][0]) : `. Figure ${NIV[p.niv].toLowerCase()}`}</small></button>`; };
function recit() {
  document.documentElement.style.setProperty('--taille', E.taille + 'px');
  let prec = 1, h = '', part = 0;
  for (const x of TXT) {
    if (x.k === 'quiz') continue;
    if (x.k === 'part') { if (part && !pov) h += quizHTML(part); part = x.part; h += `<div class="partie"><h2>${esc(x.t)}</h2><p>Années ${esc(x.an)}</p></div>`; continue; }
    if (pov && x.v !== pov) continue;
    const saut = Math.floor(x.an) - Math.floor(prec), tous = [...M, ...F.filter(f => f.ch === 1)];
    if (saut > 1) h += `<p class="passe">${saut} ans passent</p>`;
    const l = L.find(l => l.id === x.lieu);
    h += `<section class="scene" id="s-${x.id}" data-s="${x.id}" style="--c:var(--${x.v})"><header><div class="qui">${esc(POV[x.v][1])}<span>An ${Math.floor(x.an)}, ${esc(l.n)}${l.auj !== l.n ? ` (${esc(l.auj)})` : ''}</span></div><h3>${esc(x.t)}</h3>${x.m.length ? `<div class="presents">${x.m.map(i => `<button data-p="${i}">${esc(par[i].court || par[i].n)}</button>`).join('')}</div>` : ''}</header>${x.x.map(p => `<p>${riche(p)}</p>`).join('')}${x.vrai ? `<div class="vrai"><strong>Ce qui est vrai</strong>${riche(x.vrai)}</div>` : ''}`;
    const morts = tous.filter(p => p.d > prec && p.d <= x.an).sort((a, b) => a.d - b.d), nes = tous.filter(p => p.b > prec && p.b <= x.an);
    if (nes.length) h += `<div class="naiss"><strong>${nes.length > 1 ? 'Naissances' : 'Naissance'} :</strong> ${nes.map(p => `<button class="nom ${p.niv || ''}" data-p="${p.id}">${esc(p.n)}</button> (${Math.floor(p.b)})`).join(', ')}</div>`;
    h += morts.map(carteMort).join('') + '</section>'; prec = x.an;
  }
  if (!pov) h += quizHTML(part) + `<div class="partie"><h2>Fin du premier siècle</h2><p>Le grand quiz t'attend dans Repères.</p></div>`;
  $('recit').innerHTML = h;
}
const mele = (q, n) => q.r.map((r, i) => ({r, ok: !i, k: ((n + 3) * (i + 7) * 37) % 101})).sort((a, b) => a.k - b.k);
function question(q, n, rep) {
  return `<div class="q" data-q="${n}"><p>${esc(q.q)}</p>${mele(q, n).map((o, i) => `<button data-o="${i}" ${rep != null ? 'disabled' : ''} class="${rep != null ? o.ok ? 'bon' : rep === i ? 'faux' : '' : ''}">${esc(o.r)}</button>`).join('')}${rep != null ? `<em><b>${mele(q, n)[rep].ok ? 'Bonne réponse.' : 'Raté.'}</b> ${esc(q.e)}</em>` : ''}</div>`;
}
const quizHTML = p => `<div class="quiz"><h3>Quiz : ${esc(TXT.find(x => x.k === 'part' && x.part === p).t)}</h3>${Q.map((q, n) => q.part === p ? question(q, n, E.quiz[n]) : '').join('')}</div>`;

function filtres() { $('filtres').innerHTML = `<button data-pov="" aria-pressed="${!pov}">Tout</button>` + Object.entries(POV).map(([k, v]) => `<button data-pov="${k}" style="--c:var(--${k})" aria-pressed="${pov === k}">${v[0]}</button>`).join(''); }
function frise() { $('frise').querySelectorAll('u').forEach(e => e.remove()); $('frise').insertAdjacentHTML('afterbegin', SC.map(s => `<u style="left:${s.an - 1}%;--c:var(--${s.v})"></u>`).join('')); }

let ici = null, vivant = 1, ta = 0, muet = 0;
function replace() { // remet la lecture où elle était
  let s = $('s-' + E.pos); if (!s) { const i = SC.findIndex(x => x.id === E.pos); s = $('recit').querySelector('.scene'); for (const x of SC.slice(0, i + 1)) s = $('s-' + x.id) || s; }
  const T = $('texte'); muet = 1; const premier = E.pos === '1-1' && !E.frac;
  T.scrollTop = premier ? 0 : s.offsetTop - T.offsetTop + (s.dataset.s === E.pos ? E.frac * s.offsetHeight : 0) - 10; ici = null; muet = 0; suit(true);
}
function suit(force) {
  if (vue !== 'lire' || muet) return;
  const T = $('texte'), y = T.scrollTop + T.offsetTop + T.clientHeight * .3; let s = null;
  for (const e of $('recit').querySelectorAll('.scene')) { if (e.offsetTop <= y || !s) s = e; else break; }
  if (!s) return;
  const x = SC.find(x => x.id === s.dataset.s); E.frac = Math.max(0, Math.min(1, (T.scrollTop + T.offsetTop - s.offsetTop) / s.offsetHeight));
  if (E.frac > .55) E.max = Math.max(E.max, x.an); else E.max = Math.max(E.max, x.an - .01);
  E.pos = x.id; E.an = x.an;
  if (ici !== x.id || force) { const avant = ici; ici = x.id; scene(x, !avant || force); }
  clearTimeout(suit.t); suit.t = setTimeout(sauve, 500);
}
const regne = t => par[REGNES.filter(r => r[0] <= t).pop()[1]];
const visibles = (t, x) => [...M.filter(m => apparu(m) <= Math.max(t, 1.6)), ...F.filter(f => f.ch === 1 && (x.f.includes(f.id) || f.niv === 'O' || f.fr))];
function scene(x, sec) {
  const l = L.find(l => l.id === x.lieu), r = regne(x.an);
  $('lieu-lire').textContent = l.n + (l.auj !== l.n ? ', ' + l.auj : '');
  $('regne').innerHTML = drapeau('vexillum') + `<span>${esc(r.n)}</span>`; $('regne').dataset.p = r.id;
  $('frise-ici').style.left = (x.an - 1) + '%'; $('frise-lu').style.width = Math.min(100, Math.max(0, lu() - 1)) + '%'; $('frise').setAttribute('aria-valuenow', Math.floor(x.an));
  mini.gens = visibles(x.an, x); mini.lieu = x.lieu; mini.versLieu(x.lieu, {rome:2.6,jerusalem:3.4,nazareth:6,tomis:2.6,londinium:5,pompei:13,misene:14,nola:14,capri:14,frene:34,taureau:34,condate:30}[x.lieu] || 9, sec ? 0 : 1600);
  // les années défilent jusqu'à la date de la scène
  cancelAnimationFrame(ta); const a = vivant, b = x.an, t0 = performance.now(), d = sec || matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : Math.min(2200, 500 + Math.abs(b - a) * 160);
  const pas = t => { const u = Math.max(0, Math.min(1, (t - t0) / d)); vivant = u === 1 ? b : a + (b - a) * u; $('an-lire').textContent = 'An ' + Math.floor(vivant + .001); mini.t = vivant; mini.redraw(); if (u < 1) ta = requestAnimationFrame(pas); }; pas(t0); ta = requestAnimationFrame(pas);
}
function versAn(a) { const l = [...$('recit').querySelectorAll('.scene')].map(e => SC.find(s => s.id === e.dataset.s)); const s = l.reduce((m, s) => Math.abs(s.an - a) < Math.abs(m.an - a) ? s : m); E.pos = s.id; E.frac = 0; const e = $('s-' + s.id); $('texte').scrollTop = e.offsetTop - $('texte').offsetTop + 8; }
$('texte').addEventListener('scroll', () => { if (!suit.r) suit.r = requestAnimationFrame(() => { suit.r = 0; suit(); }); }, {passive: true});
{ let b = 0; const f = $('frise'), g = e => { const r = f.getBoundingClientRect(); versAn(1 + (e.clientX - r.left) / r.width * 100); };
  f.addEventListener('pointerdown', e => { b = 1; f.setPointerCapture(e.pointerId); g(e); }); f.addEventListener('pointermove', e => b && g(e)); f.addEventListener('pointerup', () => b = 0); f.addEventListener('pointercancel', () => b = 0);
  f.addEventListener('keydown', e => { const d = {ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key]; if (!d) return; e.preventDefault(); const i = SC.findIndex(s => s.id === E.pos) + d; if (SC[i]) { E.pos = SC[i].id; replace(); } }); }

// Grande carte
let montre = new Set(['P','M','R','O','A','B']), anC = null;
function couches() { $('couches').innerHTML = [['P','Frêne','#c4813a'],['M','Faber','#3f8fd6'],['R','Taurus','#a94fb8'],['O','Or','#dba400'],['A','Argent','#929ca8'],['B','Bronze','#b4682f']].map(([k, n, c]) => `<button data-c="${k}" style="--c:${c}" aria-pressed="${montre.has(k)}">${n}</button>`).join(''); }
function ouvreCarte() {
  const neuf = !grande; grande ||= new Carte.Vue($('grande'), {clic: clicCarte, marge: [56, 0, 120, 0]});
  const m = Math.max(1, Math.floor(lu())); $('annee').max = Math.min(100, m); if (anC == null || anC > m) anC = Math.min(100, Math.floor(E.an)); $('annee').value = anC;
  annee(anC); requestAnimationFrame(() => { grande.taille(); if (neuf) grande.cadre(-5.5, 42, 9, 51.3, 0); });
}
function annee(a) {
  anC = Math.max(1, Math.min(+$('annee').max, a)); $('an-carte').textContent = 'An ' + Math.floor(anC);
  grande.t = Math.min(anC + (Number.isInteger(anC) ? .99 : 0), lu() || 1); grande.gens = [...M.filter(m => apparu(m) <= Math.max(anC + 1, 1.6)), ...F.filter(f => f.ch === 1)].filter(p => montre.has(p.fam || p.niv)); grande.redraw();
  const e = EV.filter(e => e.a <= Math.floor(anC)).pop(); $('evenement').textContent = (e.a === Math.floor(anC) ? '' : `Depuis l'an ${e.a} : `) + e.t + (+$('annee').max < 100 ? '' : '');
}
function stop() { if (joue) { cancelAnimationFrame(joue); joue = 0; $('jouer').innerHTML = IC.jouer; } }
function lance() { if (joue) return stop(); let a = anC >= +$('annee').max ? 1 : Math.floor(anC), p = performance.now(); $('jouer').innerHTML = IC.pause;
  const pas = t => { a += (t - p) / 1100; p = t; if (a >= +$('annee').max) { annee(+$('annee').max); $('annee').value = anC; return stop(); } annee(a + 1e-6); $('annee').value = Math.floor(a); joue = requestAnimationFrame(pas); }; joue = requestAnimationFrame(pas); }
$('annee').addEventListener('input', e => { stop(); annee(+e.target.value); });
function clicCarte(g, lieu) { if (g.length === 1) return fiche(g[0].id); const l = Carte.lieu(lieu); ouvre(`<h2>${esc(l.n)}</h2><p class="petit">${esc(l.auj)}. ${g.length} personnes ici.</p><ul class="gens">${g.map(ligne).join('')}</ul>`); }

// Personnages
const apparu = m => m.pere || m.mere ? m.b : (SC.find(s => s.m.includes(m.id))?.an ?? 999);
const connu = p => E.tout || (p.ch === 1 || p.fam) && p.b <= Math.max(1, lu());
const mort = p => p.d != null && p.d <= lu();
const ligne = p => { const c = connu(p); return `<li><button data-p="${p.id}" class="${c ? '' : 'cache'}">${p.fam ? lettre(p.n, p.fam) : medaille(p.niv)}<span><strong>${esc(p.n)}</strong><small>${c ? `${mort(p) || E.tout ? deA(p) : `né${p.fam ? '(e)' : ' '} ${anA(p.b, p.ba)}`.replace('né  ', 'naissance : ').replace('né(e)', 'naissance :')}, ${esc(p.role[0].toLowerCase() + p.role.slice(1))}` : p.ch > 1 ? `Chapitre ${p.ch}` : 'Pas encore né dans ton histoire'}</small></span></button></li>`; };
function gens() {
  $('titre-gens').textContent = {figures:'Figures historiques',familles:'Les trois familles',deces:'Journal des décès'}[onglet];
  document.querySelectorAll('#onglets-gens button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === onglet)); const G = $('gens');
  if (onglet === 'figures') {
    G.innerHTML = `<input type="search" id="cherche" placeholder="Chercher un nom" aria-label="Chercher un nom" value="${esc(gensQ)}"><div class="scroll puces">${[['vivants',`Vivants en l'an ${Math.floor(E.an)}`],['apparus','Déjà apparus'],['tous','Tous']].map(([k, n]) => `<button data-gf="${k}" aria-pressed="${gensF === k}">${n}</button>`).join('')}</div><div class="scroll puces">${[['O','Or'],['A','Argent'],['B','Bronze']].map(([k, n]) => `<button data-gn="${k}" style="--c:${{O:'#dba400',A:'#929ca8',B:'#b4682f'}[k]}" aria-pressed="${gensN === k}">${n}</button>`).join('')}${[['1','France'],['0','Monde']].map(([k, n]) => `<button data-gz="${k}" aria-pressed="${gensZ === k}">${n}</button>`).join('')}</div><div id="res"></div>`;
    $('cherche').addEventListener('input', e => { gensQ = e.target.value; resultats(); }); resultats();
  } else if (onglet === 'familles') G.innerHTML = Object.keys(FAM).map(arbre).join('');
  else { const d = [...M, ...F.filter(f => f.ch === 1)].filter(p => p.d > 1 && mort(p)).sort((a, b) => b.d - a.d);
    G.innerHTML = d.length ? `<p class="compte">${d.length} morts depuis l'an 1. Le plus récent en premier.</p>` + d.map(carteMort).join('') : '<p>Personne n’est encore mort dans ton histoire. Ça ne va pas durer.</p>'; }
}
const plat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function resultats() {
  const q = plat(gensQ.trim()), l = F.filter(p => (!q || plat(p.n).includes(q)) && (!gensN || p.niv === gensN) && (!gensZ || String(p.fr) === gensZ) && (q && gensF === 'vivants' && false || (gensF === 'tous' ? true : gensF === 'apparus' ? connu(p) && (p.ch === 1 || E.tout) : p.ch === 1 && p.b <= E.an && (p.d == null || p.d > E.an))));
  l.sort((a, b) => gensF === 'tous' ? a.ch - b.ch || a.b - b.b : 'OAB'.indexOf(a.niv) - 'OAB'.indexOf(b.niv) || a.b - b.b);
  $('res').innerHTML = `<p class="compte">${l.length} figure${l.length > 1 ? 's' : ''}</p><ul class="gens">${l.map(ligne).join('')}</ul>` + (l.length ? '' : '<p>Aucun nom avec ces filtres. Essaie « Tous ».</p>');
}
function arbre(f) {
  const vus = M.filter(m => m.fam === f && apparu(m) <= Math.max(1.6, lu()) && m.b <= Math.max(1.6, lu())), venu = m => !m.pere && !m.mere && vus.some(x => x.co === m.id && (x.pere || x.mere));
  const pers = m => `<button class="pers ${mort(m) ? 'mt' : ''}" data-p="${m.id}"><b>${esc(m.court || m.n)}</b><small>${mort(m) ? '✝ ' + deA(m) : age(m.b, Math.max(1, Math.min(100.9, lu()))) + ' ans'}</small></button>`;
  const noeud = m => { const co = m.co && par[m.co], cv = co && vus.includes(co) && age(co.b, lu() || 1) > 14 && age(m.b, lu() || 1) > 14 ? co : null, en = vus.filter(e => e.pere === m.id || e.mere === m.id); return `<li><div class="couple">${pers(m)}${cv ? '+ ' + pers(cv) : ''}</div>${en.length ? `<ul>${en.map(noeud).join('')}</ul>` : ''}</li>`; };
  const rac = vus.filter(m => !m.pere && !m.mere && !venu(m) && !(m.co && M.indexOf(par[m.co]) < M.indexOf(m) && vus.includes(par[m.co])));
  return `<div class="arbre" style="--c:var(--${f})"><h3>${FAM[f][0]}</h3><p>${FAM[f][1]}</p><ul>${rac.map(noeud).join('')}</ul></div>`;
}
function ouvre(h) { $('fiche-corps').innerHTML = h; const d = $('fiche'); if (!d.open) d.showModal(); d.scrollTop = 0; }
function fiche(id) {
  const p = par[id]; if (!p) return; const t = Math.max(1, lu()), c = connu(p), m = mort(p);
  let h = `<div class="haut">${p.fam ? lettre(p.n, p.fam) : medaille(p.niv)}<span>${p.fam ? esc(FAM[p.fam][0]) + ', personnage inventé' : `Figure ${NIV[p.niv].toLowerCase()}${p.fr ? ', liée à la France' : ', reste du monde'}`}</span></div><h2>${esc(p.n)}</h2>`;
  if (!c) return ouvre(h + `<p>${p.ch > 1 ? `Tu croiseras cette personne au chapitre ${p.ch}. Sa fiche s'ouvrira à ce moment-là.` : 'Cette personne n’est pas encore apparue dans ton histoire.'}</p>`);
  h += `<p>${esc(p.role)}</p><p class="etat">${m ? `✝ Décès à ${p.ba || p.da ? 'environ ' : ''}${age(p.b, p.d)} ans, ${an(p.d)}. ${esc(p.mort)}.` : p.ch > 1 ? deA(p) : `En vie, ${p.ba ? 'environ ' : ''}${age(p.b, t)} ans.`}</p>`;
  if (p.note) h += `<p>${esc(p.note)}</p>`;
  if (p.vie) h += `<details ${m || E.tout ? 'open' : ''}><summary>${m ? 'Sa vie' : 'Lire toute sa vie (raconte la suite)'}</summary>${esc(p.vie)}</details>`;
  if (p.fam) { const li = (n, l) => (l = l.filter(x => x && x.b <= t)).length ? `<div><b>${n}</b><div class="liens">${l.map(x => `<button data-p="${x.id}">${esc(x.n)}</button>`).join('')}</div></div>` : ''; h += li('Parents', [par[p.pere], par[p.mere]].filter(x => x && (x.id !== 'taurus2' || t > 74.4))) + li('En couple avec', [par[p.co]].filter(x => x && age(x.b, t) > 14 && age(p.b, t) > 14 && apparu(x) <= t && apparu(p) <= t)) + li('Enfants', M.filter(e => (e.pere === id || e.mere === id) && (id !== 'taurus2' || e.id !== 'andecamulos' || t > 74.4))); }
  if (p.p) { const v = p.p.filter(s => s[0] <= t); h += `<h3 style="margin-top:18px;font-size:24px">Son parcours</h3><ul class="parcours">${v.map(s => { const l = L.find(l => l.id === s[1]); return `<li><time>${anA(s[0])}</time><span>${esc(l.n)}${l.auj !== l.n ? ` <small>(${esc(l.auj)})</small>` : ''}</span></li>`; }).join('')}</ul>${!m || p.d > 1 ? `<button class="plein" data-suivre="${id}">Voir sur la carte</button>` : ''}`; }
  ouvre(h);
}
function suivre(id) { const p = par[id]; montre.add(p.fam || p.niv); couches(); aller('carte'); const t = Math.min(lu() || 1, p.d ? p.d - .02 : 999, Math.max(E.an, p.b)); anC = Math.max(1, Math.floor(t)); $('annee').value = anC; annee(anC); const s = p.p.filter(s => s[0] <= t).pop() || p.p[0]; requestAnimationFrame(() => requestAnimationFrame(() => grande.versLieu(s[1], 12))); }

// Repères
let gq = null;
function reperes() {
  $('titre-rep').textContent = {rois:'Qui a dirigé la France',drapeaux:'Les drapeaux',quiz:'Le grand quiz',reglages:'Réglages'}[rep];
  document.querySelectorAll('#onglets-rep button').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === rep)); const R = $('reperes'), t = Math.max(1, lu());
  if (rep === 'rois') { const r0 = regne(Math.min(t, E.an)).id; let g = '', h = '<p class="petit">Tous les chefs, de l\'an 1 à aujourd\'hui. Les noms gris arrivent plus tard dans ton histoire.</p><div class="rois">';
    for (const r of ROIS) { if (r.g !== g) { h += (g ? '</ul>' : '') + `<h3>${esc(r.g)}</h3><ul>`; g = r.g; } const vu = r.a <= t, i = r.id && r.id === r0; h += `<li class="${i ? 'ici' : vu ? '' : 'futur'}"><time>${r.a < 0 ? r.a : r.a}${r.b ? ' – ' + r.b : ' – …'}</time>${r.id && par[r.id].b <= t ? `<button data-p="${r.id}">${esc(r.n)}</button>` : `<span>${esc(r.n)}</span>`}</li>`; }
    R.innerHTML = h + '</ul></div>'; }
  if (rep === 'drapeaux') R.innerHTML = DRAP.map(d => { const v = E.tout || d.a <= t; return `<div class="drap ${v ? '' : 'futur'}">${drapeau(d.k)}<div><h3>${v ? esc(d.n) : 'À découvrir'}</h3><b>${d.a < 0 ? 'Depuis 27 av. J.-C.' : 'Vers ' + d.a}</b>${v ? `<p>${esc(d.t)}</p>` : ''}</div></div>`; }).join('');
  if (rep === 'quiz') { const f = Object.keys(E.quiz).length, b = Object.entries(E.quiz).filter(([n, r]) => mele(Q[n], +n)[r]?.ok).length;
    if (gq) { const fait = Object.keys(gq.r).length, bon = gq.l.filter(n => gq.r[n] != null && mele(Q[n], n)[gq.r[n]].ok).length; R.innerHTML = `<p class="etat"><b>${bon} bonne${bon > 1 ? 's' : ''} sur ${fait}</b>, ${20 - fait} question${20 - fait > 1 ? 's' : ''} restante${20 - fait > 1 ? 's' : ''}.</p>` + gq.l.map(n => question(Q[n], n, gq.r[n])).join('') + (fait === 20 ? '<p><button class="plein" data-gq>Recommencer avec 20 autres</button></p>' : ''); }
    else R.innerHTML = `<p>Vingt questions tirées au hasard dans tout le siècle. Mieux vaut avoir fini le chapitre.</p><p>Dans les quiz de lecture : <b>${b} bonnes réponses sur ${f}</b>.${E.final != null ? ` Meilleur score au grand quiz : <b>${E.final} sur 20</b>.` : ''}</p><button class="plein" data-gq>Lancer le grand quiz</button>`; }
  if (rep === 'reglages') R.innerHTML = `<div class="regl"><button data-tout aria-pressed="${E.tout}"><b>Tout débloquer</b><br>${E.tout ? 'Activé : tout le siècle est visible, morts comprises.' : 'Montre tout le siècle sur la carte et dans les fiches. Ça raconte la suite.'}</button><button data-taille><b>Taille du texte</b> : ${E.taille} px. Touche pour changer.</button><button data-zero><b>Recommencer depuis l'an 1</b><br>Efface la lecture et les quiz.</button></div><claude-share></claude-share><h3 style="margin:24px 0 6px;font-size:24px">D'où viennent les informations</h3><p>Les trois familles sont inventées. Les figures historiques, les dates et les événements viennent surtout de Tacite, Suétone, Dion Cassius, Flavius Josèphe et de l'archéologie. À la fin de chaque scène, l'encadré « Ce qui est vrai » fait le tri. Une erreur de détail reste possible : vérifie avant de citer.</p><p>Carte : côtes et fleuves Natural Earth, relief Terrain Tiles (Mapzen, AWS), frontières anciennes historical-basemaps (A. Ourednik, GPL-3). Les limites des provinces sont approximatives.</p>`;
}

function clics(e) {
  const b = e.target.closest('button'); if (!b) { if (e.target === $('fiche')) $('fiche').close(); return; } const d = b.dataset;
  if (d.v) return aller(d.v); if (b.id === 'fermer') return $('fiche').close(); if (d.suivre) return suivre(d.suivre); if (d.p) return fiche(d.p);
  if (b.id === 'reprendre' || d.ch) return aller('lire');
  if (b.id === 'replier') { E.plie = !E.plie; $('scene-carte').classList.toggle('plie', E.plie); b.innerHTML = E.plie ? IC.bas : IC.haut; return sauve(); }
  if ('pov' in d) { pov = d.pov || null; recit(); filtres(); return replace(); }
  if (d.c) { montre.has(d.c) ? montre.delete(d.c) : montre.add(d.c); couches(); return annee(anC); }
  if (b.id === 'jouer') return lance(); if (b.id === 'z-plus') return grande.vole(grande.x, grande.y, grande.k * 2, 300); if (b.id === 'z-moins') return grande.vole(grande.x, grande.y, grande.k / 2, 300);
  if (b.id === 'z-france') return grande.cadre(-5.5, 42, 9, 51.3); if (b.id === 'z-monde') return grande.cadre(-25, -5, 125, 62);
  if (d.g) { onglet = d.g; return gens(); } if (d.gf) { gensF = d.gf; return gens(); } if (d.gn) { gensN = gensN === d.gn ? '' : d.gn; return gens(); } if (d.gz) { gensZ = gensZ === d.gz ? '' : d.gz; return gens(); }
  if (d.r) { rep = d.r; return reperes(); }
  if (d.o) { const q = b.closest('.q'), n = +q.dataset.q; if (vue === 'reperes') { gq.r[n] = +d.o; const y = $('v-reperes').scrollTop; if (Object.keys(gq.r).length === 20) { E.final = Math.max(E.final || 0, gq.l.filter(n => mele(Q[n], n)[gq.r[n]].ok).length); sauve(); } reperes(); $('v-reperes').scrollTop = y; } else { E.quiz[n] = +d.o; q.outerHTML = question(Q[n], n, +d.o); sauve(); } return; }
  if ('gq' in d) { gq = {l: Q.map((_, n) => n).sort(() => Math.random() - .5).slice(0, 20), r: {}}; reperes(); $('v-reperes').scrollTop = 0; return; }
  if ('tout' in d) { E.tout = !E.tout; anC = null; sauve(); return reperes(); }
  if ('taille' in d) { E.taille = {16:18,18:20,20:22,22:16}[E.taille]; document.documentElement.style.setProperty('--taille', E.taille + 'px'); sauve(); return reperes(); }
  if ('zero' in d) { if (!d.sur) { d.sur = 1; b.innerHTML = '<b>Tu es sûr ? Touche encore pour tout effacer.</b>'; return; } Object.assign(E, {pos:'1-1',frac:0,max:0,an:1,quiz:{},final:null,tout:false}); gq = null; anC = null; vivant = 1; recit(); sauve(); return aller('accueil'); }
}
addEventListener('pagehide', sauve);
demarre().catch(e => { console.error(e); $('ou-jen-suis').textContent = 'Le chargement a échoué. Vérifie ta connexion et recharge la page.'; });
}
