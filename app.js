{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/^— /, '—\u00a0').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const POV = {P:'Ceux du Frêne',M:'Les Faber',R:'Les Taurus',D:'Le pouvoir',W:'Ailleurs dans le monde'};
const FAM = {P:['Ceux du Frêne','La famille pauvre : des paysans.'],M:['Les Faber','La famille moyenne : des artisans.'],R:['Les Taurus','La famille riche : de grands propriétaires.']};
const NIV = {O:'Or',A:'Argent',B:'Bronze'};
// Ce qu'on a le droit de savoir d'une figure pendant l'histoire
const ROLE = {auguste:'Maître de Rome',livie:'Femme d’Auguste',tibere:'Général romain, fils de Livie',germanicus:'Jeune prince romain, neveu de Tibère',jesus:'Un enfant de Nazareth',marie:'Mère de Yeshoua',licinus:'Ancien percepteur des Gaules',archelaus:'Prince de Judée',antipas:'Prince de Galilée',agrippine1:'Femme de Germanicus, petite-fille d’Auguste',ovide:'Poète à la mode',varus:'Gouverneur romain',arminius:'Prince germain, officier de Rome',wangmang:'Ministre en Chine',caligula:'Fils de Germanicus',sacrovir:'Noble gaulois, de la ville d’Augustodunum',florus:'Noble gaulois du peuple des Trévires',silius:'Général romain sur le Rhin',sejan:'Chef de la garde de l’empereur',pilate:'Gouverneur romain de Judée',madeleine:'Amie et disciple de Yeshoua',claude:'Prince boiteux et savant, né à Lugdunum',messaline:'Troisième femme de Claude',agrippine2:'Fille de Germanicus, mère de Néron',neron:'Fils d’Agrippine',seneque:'Philosophe et conseiller',burrus:'Chef de la garde, né en Gaule du sud',boudicca:'Reine en Bretagne',zenodore:'Sculpteur de statues géantes',pierre:'Pêcheur, ami de Yeshoua',paul:'Voyageur, il a répandu la foi chrétienne',vindex:'Gouverneur de Gaule, né gaulois',verginius:'Général romain sur le Rhin',galba:'Vieux gouverneur en Espagne',othon:'Riche Romain, ancien ami de Néron',vitellius:'Général des armées du Rhin',valens:'Officier de Vitellius',mariccus:'Paysan du peuple des Boïens',classicus:'Noble gaulois du peuple des Trévires',sabinus:'Noble gaulois du pays de Langres',eponine:'Femme de Sabinus',vespasien:'Général romain en Orient',titus:'Fils aîné de Vespasien',domitien:'Second fils de Vespasien',agricola:'Général né en Gaule du sud',nerva:'Vieux sénateur prudent',trajan:'Général né en Espagne',martial:'Poète moqueur',juvenal:'Poète en colère',epictete:'Philosophe, ancien esclave',plutarque:'Écrivain grec',plinejeune:'Neveu de Pline l’Ancien',rufus:'Riche Gaulois de Saintes, prêtre de l’autel',asiaticus:'Sénateur gaulois, né à Vienna',civilis:'Chef batave, ancien soldat de Rome',plineancien:'Savant et amiral',flavius:'Historien juif',tacite:'Historien',ganying:'Envoyé de la Chine vers l’ouest'};
const NOM = {jesus:'Yeshoua',marie:'Maryam'};
const THEMES = ['Manger','Maison','Corps','Amour','Travail','Argent','Croire','Fêtes','Pouvoir','Guerre','Monde'];
const LIEUX_LIBRES = ['frene','maison','lyon','atelier','bains','villa'];
const ic = (d, x = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${x}>${d}</svg>`;
const IC = {
  accueil: ic('<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>'), lire: ic('<path d="M12 6c-2-2-5-2-9-2v15c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zm0 0v15"/>'),
  carte: ic('<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>'), gens: ic('<circle cx="9" cy="8" r="4"/><path d="M2 21c0-5 3-7 7-7s7 2 7 7M16 4a4 4 0 0 1 0 8M18 14c3 1 4 3 4 7"/>'),
  reperes: ic('<path d="M5 22V3M5 4h14l-3 4.500 3 4.500H5"/>'), croix: ic('<path d="M5 5l14 14M19 5 5 19"/>'), jouer: ic('<path d="M8 5v14l11-7z"/>'), pause: ic('<path d="M8 5v14M16 5v14"/>'),
  haut: ic('<path d="m5 15 7-7 7 7"/>'), bas: ic('<path d="m5 9 7 7 7-7"/>'), son: ic('<path d="M4 9v6h4l5 4V5L8 9zM16 9c1.5 2 1.5 4 0 6M18.5 6.5c3 3.5 3 7.5 0 11"/>'), muet: ic('<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>')};
const CROIX = '<svg viewBox="0 0 26 34" aria-hidden="true"><path d="M10 0h6v9h9v6h-9v19h-6V15H1V9h9z"/></svg>';
const medaille = n => { const c = {O:['#f2c12e','#a87400'],A:['#c9d0d8','#6c7682'],B:['#cf8650','#7c4218'],P:['#5b8a1c','#38590c'],M:['#1768ac','#0c3f6b'],R:['#7d2a8a','#4c1356']}[n];
  return `<svg class="medaille" viewBox="0 0 42 42" aria-hidden="true"><path d="M12 1h7l4 13h-8zM30 1h-7l-4 13h8z" fill="#d0141f"/><circle cx="21" cy="26" r="15" fill="${c[1]}"/><circle cx="21" cy="25" r="14" fill="${c[0]}"/><path d="m21 16 2.700 5.800 6.300.800-4.600 4.400 1.200 6.200L21 30.100l-5.600 3.100 1.200-6.200-4.600-4.400 6.300-.8z" fill="${c[1]}"/></svg>`.replace(/(\d)00\b/g, '$1'); };
const lettre = (n, f) => `<svg class="medaille" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="20" fill="${{P:'#4a7212',M:'#155f9e',R:'#742480'}[f]}"/><text x="21" y="29" text-anchor="middle" fill="#fff" font-family="Big Shoulders Display,Impact" font-weight="900" font-size="24">${esc(n[0])}</text></svg>`;

// Drapeaux
// Années
const anA = (a, ap) => a == null ? '?' : (ap ? 'vers ' : '') + (a < 0 ? `${-Math.floor(a)} av. J.-C.` : Math.floor(a));
const age = (b, an) => Math.max(0, an - Math.trunc(b) - (b < 0 && an > 0 ? 1 : 0));
const deA = p => `${anA(p.b, p.ba)} – ${p.d == null ? '' : anA(p.d, p.da)}`;
const plur = (n, m) => `${n} ${m}${n > 1 ? 's' : ''}`;

// Sauvegarde
const CLE = 'histoire-fr-2';
// Le prologue porte l'année -5 : il se lit avant l'an 1. E.rev : l'année passée qu'on est en train de relire (null : on est à sa place)
const PRO = -5;
const VIDE = () => ({an: PRO, rev: null, av: {}, ouvert: 0, lus: {}, pg: {}, vues: {}, libre: false, tout: false, score: null, quiz: null, taille: 18, anL: PRO, ts: 0, qz: {}, qs: {}, son: true, copie: null, entier: false});
let E = VIDE();
try { Object.assign(E, JSON.parse(localStorage.getItem(CLE) || '{}')); if (!E.ouvert) { E.an = PRO; E.rev = null; } } catch {}
const sauve = () => { E.ts = Date.now(); try { localStorage.setItem(CLE, JSON.stringify(E)); } catch {} };

let AV, F, L, CH, ROIS, DRAP, CRED, FR, FI, PORT = {}, MOTS, PE, CI, A, G, QZ, QA, par = {}, fic = {}, mom = {}, vue = 'menu', page = null, carteAn, grande, libre = false;
const j = async n => { const r = await fetch('data/' + n + '.json'); if (!r.ok) throw Error(n); return r.json(); };
const anN = () => libre ? E.anL : E.rev ?? E.an, DER = () => A[A.length - 1].a;
// Une entrée raconte une année (a = b) ou un passage de plusieurs années (de a à b)
const rang = an => { let i = A.length - 1; while (i > 0 && A[i].a > an) i--; return i; }, entree = an => A[rang(an)], annee = () => entree(anN());
const anT = a => a < 0 ? `${-a} av. J.-C.` : 'An ' + a;
const dureeA = a => a.a < 0 ? 'Prologue' : a.b > a.a ? `Années ${a.a} à ${a.b}` : `An ${a.a}`, desA = a => a.a < 0 ? 'du prologue' : a.b > a.a ? `des années ${a.a} à ${a.b}` : `de l’an ${a.a}`, auxA = a => a.a < 0 ? 'au prologue' : a.b > a.a ? `aux années ${a.a} à ${a.b}` : `à l’an ${a.a}`;
const lusTous = a => a.s.every(s => E.lus[s.id]), dixFaits = () => A.filter(a => a.a > 0 && a.a <= 10).every(lusTous) || E.an > 10;
// En mode libre, on ne va que là où on a déjà vécu, sauf si on a demandé à tout voir
const borne = () => { if (E.tout) return DER(); const i = rang(E.an); return A[lusTous(A[i]) ? i : Math.max(0, i - 1)].a; };

async function demarre() {
  let rec, ims, dec; [AV, F, L, CH, ROIS, DRAP, CRED, FR, FI, rec, ims, PORT, MOTS, dec] = await Promise.all(['avant','figures','lieux','chapitres','dirigeants','drapeaux','credits','frise','fiches','recit-01','images','portraits','mots','decors'].map(j)); Images.charge(ims, dec);
  setTimeout(async () => { for (const u of Images.toutes()) await fetch(u).catch(() => {}); }, 4000); // gardées pour la lecture hors ligne
  G = rec.gens; A = rec.ans; CI = Object.fromEntries(rec.cites.map(c => [c.id, c])); QZ = rec.quiz; QA = rec.quizans; PE = rec.persos;
  for (const p of [...F, ...G]) par[p.id] = p; for (const f of FI) fic[f.id] = f;
  for (const a of A) for (const s of a.s) mom[s.id] = {...s, an: a.a};
  const courts = {lucius:'Lucius',lucius2:'Petit Lucius',taurus:'Taurus',vitalis:'Vitalis',severus:'Severus',taurina:'Taurina',victor:'Victor',cintullus:'Cintullus',secundina:'Secundina',lucius3:'Le jeune Lucius',jesus:'Yeshoua',marie:'Maryam'}; for (const k in courts) par[k].court = courts[k];
  document.documentElement.style.setProperty('--taille', E.taille + 'px');
  Carte.charger(L).catch(() => { $('note').textContent = 'La carte n’a pas pu se charger. Vérifie ta connexion et relance l’appli.'; });
  $('barre').innerHTML = [['annee','L’année','lire'],['carte','Carte','carte'],['gens','Proches','gens'],['carnet','Carnet','reperes']].map(([k, n, i]) => `<button data-v="${k}">${IC[i]}${n}</button>`).join('');
  $('fermer').innerHTML = $('lieu-x').innerHTML = $('lire-x').innerHTML = $('jeu-x').innerHTML = IC.croix; Son.regle(E.son); bs(); $('r-fichier').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) choisitCopie(f); }); $('jouer').innerHTML = IC.jouer;
  addEventListener('click', clics); aller('menu'); setTimeout(precharge, 9000);
}
async function precharge() { // garde les tuiles de la carte pour lire sans réseau
  if (navigator.connection?.saveData || !('caches' in window) || !navigator.serviceWorker?.controller) return;
  try { const c = await caches.open('histoire-tuiles'); for (const [z, x0, y0, x1, y1] of Carte.niveaux()) for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const u = `carte/t/${z}/${x}_${y}.webp`; if (!await c.match(u)) await c.add(u); } } catch {}
}

// Navigation : le menu sait tout, l'histoire ne sait que ce que tu as vécu
const HIST = ['annee','carte','gens','carnet'];
let dOu = 'menu', tx = '';
function aller(v) {
  if (v === 'page' && vue !== 'page') { dOu = vue; $('p-sortir').textContent = vue === 'annee' && mp === 'avant' ? 'Retour à l’histoire' : 'Retour au menu'; }
  stop(); vue = v; document.querySelectorAll('.vue').forEach(e => e.hidden = e.id !== 'v-' + v);
  const h = HIST.includes(v); $('barre').hidden = !h; document.body.classList.toggle('en-histoire', h);
  document.querySelectorAll('#barre button').forEach(b => b.dataset.v === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if ($('fiche').open) $('fiche').close(); if (v !== 'annee' && v !== 'carte') $('v-' + v).scrollTop = 0;
  ({menu, annee: hub, carte: ouvreCarte, gens, carnet, page: pages}[v] || (() => {}))();
}

// Menu
function menu() {
  libre = false; const ici = entree(E.an), fini = E.an === DER() && lusTous(ici), dix = dixFaits();
  $('ou').textContent = !E.ouvert ? 'Trois familles, deux mille ans. Tout commence avec une naissance, et personne ne te dira la suite.' : E.rev != null ? `Tu es retourné ${auxA(annee())}. Ton histoire t’attend ${auxA(ici)}.` : fini ? 'Tu as vécu tout le premier siècle.' : `Tu en es ${auxA(ici)}. ${plur(ici.s.filter(s => !E.lus[s.id]).length, 'moment')} à vivre.`;
  $('reprendre').textContent = E.ouvert ? 'Reprendre l’histoire' : 'Commencer l’histoire';
  $('m-libre').classList.toggle('ferme', !E.libre); $('m-libre').innerHTML = `<b>Mode libre</b><small>${E.libre ? E.tout ? 'Voyage dans les années que tu veux' : 'Voyage dans les années que tu as vécues' : 'Fermé. Vis les dix premières années et réussis le quiz.'}</small>`;
  $('m-quiz').innerHTML = `<b>Le grand quiz</b><small>${E.score != null ? `Ton meilleur score : ${E.score} sur ${QZ.length}` : dix ? 'Sur les dix premières années. Il est prêt' : 'S’ouvre à la fin de l’an 10'}</small>`; $('m-quiz').classList.toggle('ferme', !dix && !E.libre);
  $('liste-chapitres').innerHTML = CH.map(c => `<li class="${c.n === 1 ? 'pret' : ''}"><b>${c.n}</b><span><strong>${esc(c.t)}</strong><small>${esc(c.s)}</small></span><small>${c.n === 1 ? 'Prologue, puis années 1 à 100' : 'À venir'}</small></li>`).join('');
}

// Le passage d'une année à l'autre
let tp = 0;
function passage(a) {
  const x = entree(a), d = $('passage'); clearTimeout(tp); d.hidden = false; d.className = 'compte'; const nes = G.filter(g => vuR(g.id, a).length && !finDe(g, a) && g.b < a && age(g.b, a) < 20);
  const fin = () => { d.className = 'pret'; d.innerHTML = `<div><strong${x.b > x.a || a < 0 ? ' class="plage"' : ''}>${dureeA(x)}</strong><p>${esc(x.x.replace(/[{[]\w+:([^}\]]*)[}\]]/g, '$1').replace(/¤\d+:([^¤]*)¤/g, '$1').replace(/\*/g, ''))}</p>${nes.length ? `<p class="ages">${nes.slice(0, 8).map(g => `${esc(g.court || g.n)}, ${plur(age(g.b, a), 'an')}`).join(' · ')}</p>` : ''}<button class="gros" id="entrer">${a < 0 ? 'Commencer' : x.b > x.a ? 'Vivre ces années' : `Vivre l’an ${a}`}</button></div>`; $('entrer').focus(); };
  if (a < 0 || matchMedia('(prefers-reduced-motion:reduce)').matches) return fin();
  const s = a === 1 ? ['Cinq ans passent', 'Les moissons', 'Les enfants grandissent'] : x.b > x.a ? ['Les hivers passent', 'Les moissons', 'Les enfants grandissent'] : ['L’hiver passe', 'Le printemps', 'L’été', 'L’automne']; let i = 0; const pas = () => { if (i === s.length) return fin(); d.innerHTML = `<div><em>${s[i++]}</em></div>`; tp = setTimeout(pas, 750); }; pas();
}
function suivante() { if (E.rev != null) return; const n = A[rang(E.an) + 1]; if (!n) return; E.an = n.a; E.ouvert = 1; sauve(); aller('annee'); passage(E.an); }

// Revenir à une année déjà passée, sans rien perdre : tout s'affiche comme on le savait à ce moment-là
const limite = () => libre ? borne() : E.an;
function vaAn(a) { a = entree(a).a; if (libre) E.anL = a; else E.rev = a === E.an ? null : a; sauve(); if ($('fiche').open) $('fiche').close(); aller('annee'); $('v-annee').scrollTop = 0; }
function annees() { const fin = limite(), ici = annee().a; ouvre(`<h2>Changer d’année</h2><p>${libre ? 'Va où tu veux.' : `Ta progression ne bouge pas : ton histoire en est ${auxA(entree(E.an))}.`}</p><ul class="gens simple">${A.filter(a => a.a <= fin).map(a => { const n = a.s.filter(s => !E.lus[s.id]).length; return `<li><button data-an="${a.a}" ${a.a === ici ? 'aria-current="true"' : ''}><span><strong>${dureeA(a)}</strong><small>${a.a < 0 ? 'La naissance de Jésus, 5 av. J.-C. ' : ''}${n === 0 ? 'Tout vécu' : n === a.s.length ? `${plur(n, 'moment')} à découvrir` : `Encore ${plur(n, 'moment')} à vivre`}${a.a === ici ? '. Tu es ici' : ''}</small></span></button></li>`; }).join('')}</ul>`); }

// L'année : une carte, des moments, des lieux
function hub() {
  const a = annee(), lu = s => libre ? false : !!E.lus[s.id], reste = a.s.filter(s => !E.lus[s.id]).length;
  $('an-hub').textContent = dureeA(a); $('intro').innerHTML = riche(a.x); $('temps-libre').hidden = limite() === A[0].a; $('an-moins').disabled = a === A[0]; $('an-plus').disabled = a.a >= limite(); const loin = !libre && E.rev != null, neuf = !libre && !loin && E.an > 0 && !A[0].s.some(s => E.lus[s.id]);
  $('retour-an').hidden = !loin && !neuf; $('retour-an').innerHTML = loin ? `<p>Tu es revenu ${auxA(a)}. Ta progression ne bouge pas.</p><button class="plein" data-an="${E.an}">Revenir ${auxA(entree(E.an))}</button>` : neuf ? `<p><b>Nouveau : le prologue.</b> La naissance de Jésus, et ce que vivent nos trois familles au même moment, cinq ans avant l’an 1.</p><button class="plein" data-an="${A[0].a}">Lire le prologue</button>` : '';
  $('va-avant').hidden = a.a > 0;
  $('moments').innerHTML = a.s.map(s => `<li><button data-s="${s.id}" class="${lu(s) ? 'lu' : ''}" style="--c:var(--${s.v})"><i>${Images.moment(s, 0, nuit(s)) || IC.lire}</i><span><small>${esc(POV[s.v])}</small><strong>${esc(s.t)}</strong><small class="ou">${esc(s.q)}, ${esc(Carte.lieu(s.l)?.n || L.find(l => l.id === s.l).n)}</small></span><b>${lu(s) ? 'Vécu' : E.pg[s.id] && !libre ? 'En cours' : (s.k && !E.entier ? s.mk : s.m) + ' min'}</b></button></li>`).join('');
  const tot = c => { const n = a.s.reduce((t, s) => t + (c && s.k ? s.mk : s.m), 0); return n < 60 ? n + ' min' : `${Math.floor(n / 60)} h ${String(n % 60).padStart(2, '0')}`; };
  $('longueur').hidden = !a.s.some(s => s.k); $('longueur').innerHTML = [[0, 'Version courte', 1], [1, 'Scènes entières', 0]].map(([v, t, c]) => `<button data-long="${v}" aria-pressed="${!!v === E.entier}"><b>${t}</b><small>${tot(c)}</small></button>`).join('');
  const lx = [...new Set([...LIEUX_LIBRES, ...a.s.filter(s => libre || E.lus[s.id] || s.d !== 'tuilerie').map(s => s.d)])].filter(Images.visitable);
  $('lieux').innerHTML = lx.map(k => `<button data-lieu="${k}">${Images.lieu(k, false, true)}<b>${esc(Images.noms[k])}</b></button>`).join('');
  const nq = QA.filter(q => q.a === a.a).length, fq_ = E.qs[a.a], der = a.a === DER(), pasCopie = !reste && (E.copie?.n || 0) < Object.keys(E.lus).length;
  $('fin-annee').innerHTML = libre || loin && reste ? `<button class="plein large" data-qa="${a.a}">Quiz ${desA(a)}</button>` : reste ? der ? '' : `<button class="plein large" id="suite-an">Laisser passer ${a.b > a.a ? 'ces années' : 'l’année'}</button><p class="petit">Il te reste ${plur(reste, 'moment')} à vivre. Si tu passes, tu pourras revenir les lire plus tard.</p>`
    : `<h3>Le quiz ${desA(a)}</h3><p>${fq_ == null ? `${nq} questions sur ce que tu viens de lire.` : `Ton meilleur score : ${fq_} sur ${nq}.`}</p><button class="${fq_ == null ? 'plein' : 'clair'} large" data-qa="${a.a}">${fq_ == null ? 'Commencer le quiz' : 'Refaire le quiz'}</button>${loin ? `<button class="${fq_ == null ? 'clair' : 'plein'} large" data-an="${E.an}">Revenir ${auxA(entree(E.an))}</button>` : der ? '<h3>Fin du premier siècle</h3><p>Tu viens de traverser cent ans. Le deuxième siècle n’est pas encore écrit.</p>' : `<button class="${fq_ == null ? 'clair' : 'plein'} large" id="suite-an">Passer ${auxA(A[rang(a.a) + 1])}</button>`}${a.a === 10 ? '<button class="lien" id="va-quiz">Le grand quiz des dix premières années</button>' : ''}${pasCopie ? '<button class="lien" id="an-garde">Garder une copie de ta progression</button>' : ''}`;
  carteAn ||= new Carte.Vue($('mini'), {marge: [34, 30, 78, 30], pin: p => p.length === 1 ? lire(p[0].id) : ouvre(`<h2>${esc(Carte.lieu(p[0].l).n)}</h2><ul class="moments">${p.map(q => $('moments').querySelector(`[data-s="${q.id}"]`).parentNode.outerHTML).join('')}</ul>`)});
  carteAn.t = a.a + .5; carteAn.pins = a.s.map(s => ({id: s.id, l: s.l, im: (Images.moment(s, 0, nuit(s)).match(/src="([^"]+)/) || [])[1], v: s.v, lu: lu(s)})); requestAnimationFrame(() => { carteAn.taille(); if (carteAn.pour !== a.a) { carteAn.pour = a.a; cadre('lyon', 0); } });
}
const cadre = (z, ms) => { document.querySelectorAll('#zones button').forEach(b => b.setAttribute('aria-pressed', b.dataset.z === z)); z === 'lyon' ? carteAn.cadre(4.68, 45.73, 4.93, 45.93, ms) : z === 'gaule' ? carteAn.cadre(-4, 41, 14, 53, ms) : carteAn.cadre(-8, 12, 114, 58, ms); };
const nuit = s => /soir|nuit/i.test(s.q);

// Lecture page par page
let M = null, pg = 0, ret = 'annee';
// Deux longueurs : la version courte (s.k), ou la scène entière (s.x). Les deux racontent la même chose.
const version = (id, entier) => { const s = mom[id]; return entier || !s.k ? s : {...s, x: s.k, n: s.nk, lx: s.lk, bref: true}; };
const riche = s => esc(s).replace(/\{(\w+):([^}]*)\}/g, (_, i, t) => `<span role="button" tabindex="0" class="nom ${(CI[i] || par[i]).niv || 'fam f' + par[i].fam}" data-p="${i}">${t}</span>`).replace(/\[(\w+):([^\]]*)\]/g, (_, i, t) => `<span role="button" tabindex="0" class="mot" data-f="${i}">${t}</span>`).replace(/¤(\d+):([^¤]*)¤/g, (_, i, t) => `<span role="button" tabindex="0" class="lex" data-x="${i}">${t}</span>`).replace(/\*([^*]+)\*/g, '<i>$1</i>');
const ouEst = i => { const l = L.find(l => l.id === i); return l.auj === l.n ? '' : `<p>${/inventé/.test(l.auj) ? 'Lieu inventé : ' + esc(l.auj.replace(/ \(.*/, '')) : 'Aujourd’hui : ' + esc(l.auj)}</p>`; };
function lire(id, entier = E.entier) {
  M = version(id, entier); pg = libre || E.lus[id] ? 0 : Math.min(E.pg[id] || 0, M.x.length - 1); if ($('fiche').open) $('fiche').close(); $('lecture').hidden = false;
  $('decor').innerHTML = ''; $('voir').hidden = !Images.visitable(M.d); $('lecture').style.setProperty('--c', `var(--${M.v})`); feuille();
}
function feuille() {
  const n = M.x.length, fin = pg === n, T = $('page'), im = Images.moment(M, Math.min(pg, n - 1), nuit(M)), dec = $('decor');
  if (dec.innerHTML !== im) dec.innerHTML = im; dec.classList.toggle('vide', !im);
  $('points').innerHTML = [...Array(n + 1)].map((_, i) => `<i class="${i <= pg ? 'on' : ''}"></i>`).join('');
  T.innerHTML = fin ? finMoment() : (pg ? '' : `<header><small>${esc(POV[M.v])}</small><h2>${esc(M.t)}</h2><p>${entree(M.an).b > M.an ? '' : `${anT(M.an)}${M.an < 0 ? ', ' : '. '}`}${esc(M.q)}, ${esc(L.find(l => l.id === M.l).n)}</p>${ouEst(M.l)}</header>`) + M.x[pg].map(p => `<p>${riche(p)}</p>`).join('');
  fin ? Son.stop() : Son.moment(M, nuit(M));
  T.scrollTop = 0; T.classList.remove('entre'); void T.offsetWidth; T.classList.add('entre');
  $('avant').disabled = !pg; const s = prochain(); $('apres').textContent = !fin ? 'Suite' : s ? 'Moment suivant' : 'Retour à l’année';
  if (!libre) { E.pg[M.id] = Math.min(pg, n - 1); if (fin && !E.lus[M.id]) E.lus[M.id] = Date.now(); }
  if (fin) for (const m of M.x.flat().join(' ').matchAll(/\[(\w+):/g)) E.vues[m[1]] = 1; sauve();
}
const prochain = () => { const l = annee().s, i = l.findIndex(s => s.id === M.id); return libre || E.rev != null && l.every(s => E.lus[s.id]) ? l[i + 1] : [...l.slice(i + 1), ...l.slice(0, i)].find(s => !E.lus[s.id]); };
function finMoment() {
  const li = l => `<ul class="gens">${l.map(([i, t]) => { const p = CI[i] || par[i]; return `<li><button data-p="${i}">${tete(p)}<span><strong>${esc(NOM[i] || p.n)}</strong><small>${esc(t)}</small></span></button></li>`; }).join('')}</ul>`, v = [...M.r.filter(r => !par[r[0]].fam), ...M.n.map(i => [i, CI[i].ro])], f = M.r.filter(r => par[r[0]].fam), mo = alpha(motsDe(M));
  return `<div class="vrai"><strong>Ce qui est vrai</strong>${riche(M.vrai)}</div>${M.bref ? `<button class="clair large" data-entier="${M.id}">Lire la scène entière (${mom[M.id].m} min)</button>` : ''}${v.length ? `<h3>À retenir</h3><p class="petit">Ils ont vraiment existé.</p>${li(v)}` : ''}${f.length ? `<h3>Dans l’histoire</h3><p class="petit">Personnages inventés. Rien à apprendre, c’est pour suivre.</p>${li(f)}` : ''}${mo.length ? `<h3>Mots de ce moment</h3><p class="petit">Ils sont rangés dans ton lexique, dans le Carnet.</p><div class="mots-moment">${mo.map(i => `<button data-x="${i}">${esc(MOTS[i][0])}</button>`).join('')}</div>` : ''}`;
}
function ferme() { Son.stop(); $('lecture').hidden = true; M = null; if (vue === 'annee') hub(); }

// Un lieu à explorer
function visite(k) {
  if (!Images.visitable(k)) return; const P = Images.point(k); Son.lieu(k, M && nuit(M));
  $('lieu').hidden = false; $('lieu-nom').textContent = Images.noms[k]; const d = $('lieu-dessin'); d.innerHTML = `<div>${Images.lieu(k, false, true)}${P.map(([x, y, t], i) => `<button data-ob="${k}-${i}" style="left:${x}%;top:${y}%"><i></i><b>${esc(t)}</b></button>`).join('')}</div>`; $('lieu-liste').innerHTML = P.map((p, i) => `<button data-ob="${k}-${i}">${esc(p[2])}</button>`).join('');
  requestAnimationFrame(() => { d.scrollLeft = (d.scrollWidth - d.clientWidth) / 2; });
}

// Ce que tu sais des gens, à cet instant de l'histoire
function vuR(id, an) { const r = []; for (const a of A) { if (a.a > an) break; for (const s of a.s) if (a.a < an || libre || E.lus[s.id]) for (const [i, t] of s.r) if (i === id) r.push([a.a, t]); } return r; }
// Le dernier moment d'une période où l'histoire parle de quelqu'un : c'est lui qui dit s'il est mort, disparu ou revenu
const parle = (p, e) => e.s.filter(s => s.r.some(r => r[0] === p.id)).pop(), su = s => !!s && (libre || !!E.lus[s.id]);
const passe = (p, an, t) => { // est-ce que le lecteur sait déjà ce qui est arrivé à la date t ?
  const e = entree(an); if (Math.floor(t) > e.b) return false; if (Math.floor(t) >= e.a) return su(parle(p, e));
  return !p.fam || Math.floor(t) < e.a - 15 || A.some(x => x.b >= Math.floor(t) && x.a <= e.a && x.s.some(s => s.r.some(r => r[0] === p.id) && (x.a < e.a || su(s)))); };
const finDe = (p, an) => p.d != null && passe(p, an, p.d) ? 'mort' : p.dis && passe(p, an, p.dis) && !(p.ret && passe(p, an, p.ret)) ? 'disparu' : '';
// une image qui ne vient pas laisse place à la médaille
addEventListener('error', e => { const i = e.target; if (!i.dataset || i.dataset.secours === undefined) return; const n = +i.dataset.essai || 0; if (n < 3) { i.dataset.essai = n + 1; const u = i.getAttribute('src').split('?')[0]; return setTimeout(() => { i.src = u + '?r=' + (n + 1); }, 400 * (n + 1)); } if (i.dataset.secours === 'x') i.closest('figure').remove(); else i.outerHTML = medaille(i.dataset.secours || 'B'); }, true);
const visage = p => PORT[p.id] ? `<img class="medaille photo" src="${esc(PORT[p.id].f)}" data-secours="${p.niv || ''}" alt="" loading="lazy" style="${p.niv ? `--m:${{O:'#dba400',A:'#929ca8',B:'#b4682f'}[p.niv]}` : ''}">` : '';
const tableau = p => { const o = PORT[p.id]; return o ? `<figure class="portrait"><button data-img="${esc(o.f)}" aria-label="Agrandir"><img src="${esc(o.f)}" data-secours="x" alt="Portrait"></button><figcaption>${o.i ? '<b>Visage imaginé bien plus tard.</b> ' : ''}${esc(o.s)}</figcaption></figure>` : ''; };
const tete = p => ((libre || !PORT[p.id]?.m) && visage(p)) || (p.fam ? lettre(p.court || p.n, p.fam) : p.niv ? medaille(p.niv) : `<svg class="medaille" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="20" fill="#38323b"/><text x="21" y="29" text-anchor="middle" fill="#fff" font-family="Big Shoulders Display,Impact" font-weight="900" font-size="24">${esc((NOM[p.id] || p.n)[0])}</text></svg>`);
const etat = (p, an) => { const f = finDe(p, an), a = p.ba ? 'environ ' : ''; return f === 'mort' ? `${ELLES.includes(p.id) ? 'Morte' : 'Mort'} à ${a}${plur(age(p.b, Math.floor(p.d)), 'an')}` : f === 'disparu' ? (ELLES.includes(p.id) ? 'Disparue' : 'Disparu') : `${a}${plur(age(p.b, an), 'an')}`; };
let reels = false;
function gens() {
  const an = anN(), l = G.filter(p => vuR(p.id, an).length), nommes = new Set(A.filter(a => a.a <= an).flatMap(a => a.s.filter(s => a.a < an || libre || E.lus[s.id]).flatMap(s => s.c))), h = [...Object.keys(ROLE).map(i => par[i]).filter(p => nommes.has(p.id) || vuR(p.id, an).length), ...Object.values(CI).filter(c => nommes.has(c.id))];
  const li = p => `<li><button data-p="${p.id}" class="${!p.ro && finDe(p, an) === 'mort' ? 'mt' : ''}">${tete(p)}<span><strong>${esc(NOM[p.id] || p.n)}</strong><small>${esc(p.ro || ROLE[p.id])}</small></span></button></li>`;
  const maries = p => an < 0 ? !['vindulos','nertomara','lucius','prisca','taurus','vitalis'].includes(p.id) : (p.id !== 'vindulos' && p.id !== 'nertomara') || vuR('nertomara', an).some(r => /^Mariée/.test(r[1]));
  const fam = Object.keys(FAM).filter(f => l.some(p => p.fam === f)).map(f => ({f, titre: FAM[f][0], texte: FAM[f][1], gens: l.filter(p => p.fam === f).map(p => ({id: p.id, pere: pereDe(p), mere: p.mere, co: p.co && maries(p) ? p.co : '', fin: finDe(p, an), html: `${tete(p)}<b>${esc(p.court || p.n)}</b><small>${etat(p, an)}</small>`}))}));
  $('g-familles').setAttribute('aria-pressed', !reels); $('g-reels').setAttribute('aria-pressed', reels); $('proches').hidden = reels || !fam.length; $('v-reels').hidden = !reels && !!fam.length;
  $('g-aide').textContent = reels ? 'Tous ceux que l’histoire a déjà nommés.' : 'Inventés. Touche quelqu’un pour voir sa vie.';
  $('v-reels').innerHTML = !reels && !fam.length || !h.length ? '<p>Tu ne connais encore personne. Vis un premier moment, et les gens que tu croises arriveront ici.</p>' : 'OAB'.split('').map(n => [n, h.filter(p => p.niv === n)]).filter(x => x[1].length).map(([n, l]) => `<h3 class="rang ${n}">${RANGS[n][0]}</h3><p class="petit">${RANGS[n][1]}</p><ul class="gens">${l.map(li).join('')}</ul>`).join('');
  if (!reels && fam.length) Arbre.montre($('proches'), fam);
}
// La fiche d'un personnage inventé, telle qu'elle est à cet instant de l'histoire
const LIGNES = [['nom', 'Son nom'], ['allure', 'À quoi il ressemble', 'À quoi elle ressemble'], ['corps', 'Son corps'], ['habits', 'Ses habits'], ['caractere', 'Son caractère'], ['aime', 'Ce qu’il aime', 'Ce qu’elle aime'], ['craint', 'Ce qu’il craint', 'Ce qu’elle craint'], ['journee', 'Une journée']];
const ELLES = ['divixta','litugena','nertomara','suadugena','prisca','cassia','vitalis','taurina','secunda','ahta','samogna','banona','vinda','divica','priscilla','salome','lalla','juliasevera','secundina','livie','marie','madeleine','agrippine1','agrippine2','messaline','boudicca','eponine'];
const pereDe = p => p.ps && !libre && !E.lus[p.ps] ? '' : p.pere;
const qui = (p, an) => Object.assign({}, ...(PE[p.id] || []).filter(e => e.m === 'avant' ? an < 0 : !e.m || mom[e.m].an < an || mom[e.m].an === an && (libre || E.lus[e.m])));
const portraitEcrit = (p, an) => { const q = qui(p, an), e = +ELLES.includes(p.id); return `<p><b>Métier :</b> ${esc(q.metier)}.</p><dl class="perso">${LIGNES.filter(l => q[l[0]]).map(l => `<dt>${l[1 + (e && l[2] ? 1 : 0)]}</dt><dd>${esc(q[l[0]])}.</dd>`).join('')}</dl><div class="vrai"><strong>À l’époque</strong>${esc(q.epoque)}.</div>`; };
function ouvre(h) { $('fiche-corps').innerHTML = h; const d = $('fiche'); if (!d.open) { d.showModal(); d.focus({preventScroll: true}); } d.scrollTop = 0; }
function ficheVecue(p) {
  const an = M && !libre ? M.an : anN(), r = vuR(p.id, an), li = (n, l, tot = pg + 1) => (l = l.filter(x => x && (vuR(x.id, an).length || M && M.x.slice(0, tot).some(g => g.some(t => t.includes(`{${x.id}:`)))))).length ? `<div class="parente"><b>${n}</b><div class="liens">${l.map(x => `<button data-p="${x.id}">${esc(x.n)}</button>`).join('')}</div></div>` : '', loc = !finDe(p, an) && p.p ? p.p.filter(s => s[0] <= quandDe(p)).pop() : null;
  ouvre(`<div class="haut">${tete(p)}<span>${p.fam ? 'Personnage inventé. ' + FAM[p.fam][0] : `Personnage en ${METAL[p.niv]}. A vraiment existé`}</span></div><h2>${esc(NOM[p.id] || p.n)}</h2>${!libre && PORT[p.id]?.m ? "" : tableau(p) || (p.fam ? "" : '<p class="petit">Pas de portrait fiable pour cette personne.</p>')}<p class="etat">${etat(p, an)}</p>${p.fam ? li('Parents', [par[pereDe(p)], par[p.mere]], 99) + li('En couple avec', an < 0 && ['vitalis','taurus'].includes(p.id) || (p.id === 'vindulos' || p.id === 'nertomara') && !vuR('nertomara', an).some(r => /^Mariée/.test(r[1])) ? [] : [par[p.co]], 99) + li('Enfants', G.filter(e => pereDe(e) === p.id || e.mere === p.id)) + portraitEcrit(p, an) : ''}<p>${p.fam ? '' : esc(ROLE[p.id] || 'Tu n’as pas encore croisé cette personne dans l’histoire.')}${loc ? `${p.fam ? '' : '. '}${p.fam ? 'Vit' : 'Se trouve'} à cet endroit : ${esc(Carte.lieu(loc[1]).n)}` : ''}${p.fam && !loc ? '' : '.'}</p>`
    + (r.length ? `<h3>Son histoire jusqu’ici</h3><ul class="resume">${r.map(([a, t]) => `<li><time>${entree(a).b > a ? `${a}-${entree(a).b}` : anT(a)}</time><span>${esc(t)}</span></li>`).join('')}</ul>` : ''));
}
const METAL = {O:'or',A:'argent',B:'bronze'}, RANGS = {O:['Or','Presque tout le monde les connaît encore aujourd’hui.'],A:['Argent','Connus de ceux qui aiment l’histoire.'],B:['Bronze','Presque oubliés, mais bien réels.']};
// Une vraie personne nommée en passant, sans rien dire de la suite
function ficheCite(c) { ouvre(`<div class="haut">${tete(c)}<span>Personnage en ${METAL[c.niv]}. A vraiment existé</span></div><h2>${esc(c.n)}</h2>${(libre || !PORT[c.id]?.m) && tableau(c) || '<p class="petit">Pas de portrait fiable pour cette personne.</p>'}<p class="etat">${esc(c.da)}</p><p><b>${esc(c.ro)}.</b></p><p class="long">${esc(c.t)}</p>`); }
function ficheMenu(p) {
  ouvre(`<div class="haut">${medaille(p.niv)}<span>Figure ${NIV[p.niv].toLowerCase()}${p.fr ? ', liée à la France' : ', reste du monde'}</span></div><h2>${esc(p.n)}</h2>${tableau(p)}<p class="etat">${deA(p)}</p><p>${esc(p.role)}.</p>${p.vie ? `<p>${esc(p.vie)}</p>` : '<p class="petit">Sa fiche complète s’écrira avec son siècle.</p>'}${p.mort ? `<p><b>Fin de vie :</b> ${esc(p.mort)}.</p>` : ''}`
    + (p.p ? `<h3>Son parcours</h3><ul class="resume">${p.p.map(s => { const l = L.find(l => l.id === s[1]); return `<li><time>${anA(s[0])}</time><span>${esc(l.n)}${l.auj !== l.n ? ` <small>(${esc(l.auj)})</small>` : ''}</span></li>`; }).join('')}</ul>` : ''));
}
function ficheMot(i) { const m = MOTS[i]; (E.mots ||= {})[i] = 1; sauve(); ouvre(`<div class="haut"><span class="theme">Un mot à connaître</span></div><h2>${esc(m[0])}</h2><p class="long">${esc(m[1])}</p>`); }
// Une chose vue dans un décor : son texte à elle, puis la fiche plus générale si elle existe
function ficheObjet(o) { const [k, i] = o.split('-'), p = Images.point(k)[+i]; ouvre(`<div class="haut"><span class="theme">${esc(Images.noms[k])}</span></div><h2>${esc(p[2])}</h2><p class="long">${riche(p[3])}</p>${p[4] ? `<button class="loin" data-f="${p[4]}">Pour aller plus loin : ${esc(fic[p[4]].t)}</button>` : ''}`); }
function ficheVie(id) { const f = fic[id]; if (!f) return; E.vues[id] = 1; sauve(); ouvre(`<div class="haut"><span class="theme">${esc(f.th)}</span></div><h2>${esc(f.t)}</h2><p class="long">${riche(f.x)}</p>`); }

// Lexique : tous les mots difficiles des moments déjà vécus, rangés tout seuls. Dans le menu, tous les mots.
const motsDe = s => [...s.lx];
const alpha = l => l.sort((a, b) => MOTS[a][0].localeCompare(MOTS[b][0], 'fr'));
const motsVus = () => alpha([...new Set([...A.flatMap(a => a.s).filter(s => libre || E.lus[s.id]).flatMap(motsDe), ...Object.keys(E.mots || {}).map(Number).filter(i => MOTS[i])])]);
const motsTous = () => alpha([...new Set([...A.flatMap(a => a.s).flatMap(motsDe), ...FI.flatMap(f => [...f.x.matchAll(/¤(\d+):/g)].map(m => +m[1]))])]);
let lq = '';
function lexique(boite, l, vide) {
  boite.innerHTML = l.length ? `<input type="search" placeholder="Chercher un mot" aria-label="Chercher un mot" value="${esc(lq)}"><div></div>` : `<p>${vide}</p>`; if (!l.length) return;
  const [champ, liste] = boite.children, montre = () => { const q = plat(lq.trim()), r = l.filter(i => !q || plat(MOTS[i][0]).includes(q)); let c = '', h = `<p class="petit">${plur(r.length, 'mot')}</p>`; for (const i of r) { const k = plat(MOTS[i][0])[0].toUpperCase(); if (k !== c) { h += `${c ? '</dl>' : ''}<h3 class="lettre">${k}</h3><dl class="lexique">`; c = k; } h += `<dt>${esc(MOTS[i][0])}</dt><dd>${esc(MOTS[i][1])}</dd>`; } liste.innerHTML = r.length ? h + '</dl>' : '<p>Aucun mot trouvé.</p>'; };
  champ.addEventListener('input', () => { lq = champ.value; montre(); }); montre();
}

// Carnet
let th = '', cv = 'mots';
function carnet() {
  const lm = motsVus(); document.querySelectorAll('#c-choix button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cv === cv)); $('c-mots').hidden = cv !== 'mots'; $('c-fiches').hidden = cv !== 'fiches'; $('c-quiz').hidden = cv !== 'quiz'; if (cv === 'quiz') carnetQuiz(); lq = '';
  lexique($('c-mots'), lm, 'Rien pour l’instant. Les mots difficiles de chaque moment que tu finis viennent se ranger ici tout seuls.');
  const l = FI.filter(f => libre || E.vues[f.id]); $('c-compte').textContent = `${plur(l.length, 'fiche')} sur ${FI.length}. Tu les trouves en lisant et en visitant les lieux.`;
  $('themes').innerHTML = THEMES.map(t => { const n = l.filter(f => f.th === t).length; return n ? `<button data-th="${t}" aria-pressed="${th === t}">${t} ${n}</button>` : ''; }).join('');
  $('fiches').innerHTML = l.filter(f => !th || f.th === th).map(f => `<li><button data-f="${f.id}"><span><strong>${esc(f.t)}</strong><small>${esc(f.th)}</small></span></button></li>`).join('') || '<li>Rien pour l’instant. Touche un mot souligné pendant la lecture.</li>';
}

// Grande carte, à la date où tu en es
let joue = 0, tl = 0;
const tempsCarte = () => { const a = annee(); if (libre) return tl ? a.a + tl : a.a + .98; return a.s.every(s => E.lus[s.id]) ? a.b + .98 : a.a + .02; };
// En mode Histoire, chacun est là où le dernier moment lu l'a laissé : personne ne prend d'avance sur le récit
const quandDe = p => { const a = annee(); if (libre || lusTous(a)) return tempsCarte(); const l = a.s.filter(s => E.lus[s.id]), t = Math.max(a.a + .02, p.b + .01, ...l.filter(s => s.r.some(r => r[0] === p.id)).map(s => s.j)); return p.d != null && t >= p.d && !finDe(p, anN()) ? p.d - .01 : t; };
function ouvreCarte() {
  const neuf = !grande; grande ||= new Carte.Vue($('grande'), {clic: (g, l) => { if (g.length === 1) return fiche(g[0].id); const x = Carte.lieu(l); ouvre(`<h2>${esc(x.n)}</h2><p class="petit">${esc(/inventé/.test(x.auj) ? 'Lieu inventé, ' + x.auj.replace(/ \(.*/, '') : x.auj)}. ${plur(g.length, 'personne')} ici.</p><ul class="gens">${g.map(p => `<li><button data-p="${p.id}">${tete(p)}<span><strong>${esc(NOM[p.id] || p.n)}</strong><small>${etat(p, anN())}${ROLE[p.id] || p.fam ? '. ' + esc(!p.fam ? ROLE[p.id] : anN() < 0 ? qui(p, -5).metier : p.role) : ''}</small></span></button></li>`).join('')}</ul>`); }, marge: [20, 0, 20, 0]});
  peuple(); $('jouer').hidden = !libre; requestAnimationFrame(() => { grande.taille(); if (neuf) grande.cadre(-5.5, 42, 9, 51.3, 0); });
}
function peuple() { const t = tempsCarte(), an = anN(); grande.t = libre ? t : Math.max(t, ...annee().s.filter(s => E.lus[s.id]).map(s => s.j)); grande.quand = quandDe; grande.anime = !!joue; $('an-carte').textContent = libre && annee().a > 0 ? 'An ' + an : dureeA(annee()); $('an-carte').className = !libre && annee().b > annee().a ? 'plage' : ''; $('note').textContent = libre ? 'Touche lecture pour voir passer les années.' : 'Ceux que tu as déjà rencontrés, et où ils sont.';
  grande.gens = [...G.filter(p => vuR(p.id, an).length && !finDe(p, an)), ...F.filter(f => f.ch === 1 && f.b <= quandDe(f) && (libre || vuR(f.id, an).length) && (f.d == null || f.d > t && (libre || !finDe(f, an)) || f.id === 'varus' && !finDe(f, an)))]; grande.redraw(); }
function stop() { if (joue) { cancelAnimationFrame(joue); joue = 0; tl = 0; $('jouer').innerHTML = IC.jouer; } }
function lance() { if (joue) { stop(); return peuple(); } const fin = E.tout || borne() === DER() ? A[A.length - 1].b : entree(borne()).b; if (E.anL >= entree(fin).a) E.anL = A[0].a; let a = E.anL, p = performance.now(); $('jouer').innerHTML = IC.pause; const pas = t => { a += (t - p) / (a > 11 ? 900 : 2600); p = t; if (a >= 0 && a < 1) a = 1;  if (a >= fin + .98) { E.anL = entree(fin).a; stop(); return peuple(); } E.anL = Math.floor(a); tl = a - entree(a).a || .001; peuple(); joue = requestAnimationFrame(pas); }; joue = requestAnimationFrame(pas); }

// Pages du menu : ici, on dit tout
let mp = 'frise', fq = '', fn = '', fz = '', fs_ = 1, types = new Set(['e','r']);
const plat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const rom = n => ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'][n - 1];
const puce = (at, v, t, on, c) => `<button data-${at}="${v}" aria-pressed="${on}"${c ? ` style="--c:${c}"` : ''}>${t}</button>`;
function pages() {
  $('p-titre').textContent = {avant:'Avant Jésus',frise:'La grande frise',figures:'Personnages historiques',rois:'Qui a dirigé la France',drapeaux:'Les drapeaux',lexique:'Le lexique',quiz:'Le grand quiz',reglages:'Réglages'}[mp]; const P = $('p-corps'); $('p-titre').hidden = false;
  $('p-alerte').hidden = !['frise','figures','rois','drapeaux'].includes(mp);
  if (mp === 'frise') {
    const l = [...FR.map(e => ({a: e.a, k: 'e', t: e.t})), ...ROIS.filter(r => r.a > 0 || r.n === 'Auguste').map(r => ({a: Math.max(1, r.a), k: 'r', t: r.n, s: r.g, id: r.id})), ...F.filter(f => f.b > 0).map(f => ({a: Math.floor(f.b), k: 'n', t: f.n, id: f.id, niv: f.niv, ba: f.ba}))].filter(x => types.has(x.k)).sort((a, b) => a.a - b.a);
    P.innerHTML = `<div class="scroll puces">${puce('ty', 'e', 'Événements', types.has('e'), '#d0141f')}${puce('ty', 'r', 'Dirigeants', types.has('r'), '#dba400')}${puce('ty', 'n', 'Naissances', types.has('n'), '#3f8fd6')}</div><div class="scroll siecles">${CH.map(c => `<button data-sa="${c.n}" aria-label="${c.n === 1 ? 'Premier' : c.n + 'e'} siècle">${rom(c.n)}</button>`).join('')}</div>` + CH.map(c => { const x = l.filter(x => Math.floor((x.a - 1) / 100) + 1 === c.n); return `<section id="si-${c.n}" class="siecle"><h3>${rom(c.n)}<sup>${c.n === 1 ? 'er' : 'e'}</sup> siècle</h3><p>${esc(c.t)}</p><ol>${x.map(x => `<li class="t-${x.k}"><time>${x.ba ? 'v. ' : ''}${x.a}</time><span>${x.id && par[x.id] ? `<button data-pm="${x.id}">${esc(x.t)}</button>` : esc(x.t)}${x.k === 'n' ? '<small> naissance</small>' : x.k === 'r' ? '<small> arrive au pouvoir</small>' : ''}</span></li>`).join('')}</ol></section>`; }).join('');
  }
  if (mp === 'figures') { P.innerHTML = `<input type="search" id="cherche" placeholder="Chercher un nom" aria-label="Chercher un nom" value="${esc(fq)}"><div class="scroll puces">${['O','A','B'].map(k => puce('fn', k, NIV[k], fn === k, {O:'#dba400',A:'#929ca8',B:'#b4682f'}[k])).join('')}${puce('fz', '1', 'France', fz === '1')}${puce('fz', '0', 'Monde', fz === '0')}</div><div class="scroll siecles"><button data-fs="0" aria-pressed="${!fs_}">Tous</button>${CH.map(c => `<button data-fs="${c.n}" aria-pressed="${fs_ === c.n}">${rom(c.n)}</button>`).join('')}</div><div id="res"></div>`; $('cherche').addEventListener('input', e => { fq = e.target.value; resultats(); }); resultats(); }
  if (mp === 'rois') { let g = '', h = '<div class="rois">'; for (const r of ROIS) { if (r.g !== g) { h += (g ? '</ul>' : '') + `<h3>${esc(r.g)}</h3><ul>`; g = r.g; } h += `<li><time>${r.a}${r.b ? ' – ' + r.b : ' – …'}</time>${r.id ? `<button data-pm="${r.id}">${esc(r.n)}</button>` : `<span>${esc(r.n)}</span>`}</li>`; } P.innerHTML = h + '</ul></div>'; }
  if (mp === 'drapeaux') P.innerHTML = DRAP.map(d => `<div class="drap">${d.f ? `<button data-img="drapeaux/${d.f}" aria-label="Agrandir"><img src="drapeaux/${d.f}" alt="${esc(d.n)}"></button>` : '<div class="sans">Aucun connu</div>'}<div><h3>${esc(d.n)}</h3><b>${esc(d.q)}</b> <span class="fiable">${esc(d.v)}</span><p>${esc(d.t)}</p></div>${d.i ? `<figure><button data-img="drapeaux/${d.i}" aria-label="Agrandir"><img src="drapeaux/${d.i}" alt="${esc(d.l)}"></button><figcaption>${esc(d.l)}</figcaption></figure>` : ''}</div>`).join('') + `<h3>D’où viennent les images</h3><ul class="credits">${CRED.map(c => `<li>${esc(c)}</li>`).join('')}</ul>`;
  if (mp === 'avant') avant(P);
  if (mp === 'lexique') { lq = ''; lexique(P, motsTous(), ''); }
  if (mp === 'quiz') quiz();
  if (mp === 'reglages') P.innerHTML = `<h3>Ta progression</h3><p>${E.copie ? `Dernière copie : le ${new Date(E.copie.le).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long'})}.` : 'Elle n’existe que dans ce téléphone. Garde une copie dans Fichiers, ou envoie-la-toi.'}</p><div class="regl"><button id="r-garde"><b>Garder une copie</b><br>Crée un petit fichier avec tout ce que tu as vécu.</button><button id="r-remettre"><b>Remettre une copie</b><br>Après un changement de téléphone, par exemple.</button></div><h3>Lecture</h3><div class="regl"><button id="r-son"><b>Sons d’ambiance</b> : ${E.son ? 'oui' : 'non'}. Touche pour changer.</button><button id="r-taille"><b>Taille du texte</b> : ${E.taille}. Touche pour changer.</button>${E.libre ? '' : '<button id="r-libre"><b>Ouvrir le mode libre tout de suite</b><br>Sans passer le quiz. Ça raconte la suite.</button>'}<button id="r-zero"><b>Recommencer depuis le début</b><br>Efface tout ce que tu as vécu.</button></div><h3>D’où viennent les informations</h3><p>Les trois familles sont inventées. Le reste s’appuie surtout sur Suétone, Tacite, Dion Cassius, Flavius Josèphe, Strabon, César, Pline, les Évangiles et l’archéologie. À la fin de chaque moment, « Ce qui est vrai » sépare l’attesté, la légende et l’inventé. Une erreur de détail reste possible.</p><p>Les images des lieux et des scènes sont imaginées, pas des documents d’époque.</p><p>Carte : relief Terrain Tiles (Mapzen, AWS), côtes et fleuves Natural Earth, frontières historical-basemaps (A. Ourednik, GPL-3). Les forêts et les champs sont imaginés, et les limites des provinces sont approximatives.</p>`;
}
// Avant Jésus : de longs textes facultatifs, qui ne racontent rien de la suite
function avant(P) {
  const i = AV.findIndex(t => t.id === tx), t = AV[i]; $('p-titre').hidden = !!t; if (t) $('p-sortir').textContent = dOu === 'annee' ? 'Retour à l’histoire' : 'Retour au menu';
  const li = l => `<ul class="gens simple avant">${l.map(t => `<li><button data-tx="${t.id}"${t.f ? ` style="--c:var(--${t.f})" class="af"` : ''}><span><small>${esc(t.f ? FAM[t.f][1] : t.q)}</small><strong>${esc(t.t)}</strong><small>${esc(t.f ? 'D’où ils viennent' : t.a)}</small></span><b>${E.av[t.id] ? 'Lu' : t.m + ' min'}</b></button></li>`).join('')}</ul>`;
  if (!t) { P.innerHTML = `<p>Tout ce qui s’est passé ici avant que notre histoire commence, des premiers humains à la naissance de Jésus. Ce n’est pas obligatoire : tu peux lire dans l’ordre, picorer, ou garder ça pour plus tard. Rien ne dévoile la suite.</p><h3>La France d’avant</h3>${li(AV.filter(t => !t.f))}<h3>Les trois familles, et leurs origines</h3>${li(AV.filter(t => t.f))}`; return; }
  const s = AV[i + 1]; P.innerHTML = `<button class="lien" id="tx-liste">Tous les textes</button><article class="long-texte"${t.f ? ` style="--c:var(--${t.f})"` : ''}><header><small>${esc(t.f ? t.q : t.q)}</small><h2>${esc(t.t)}</h2><p>${esc(t.a)}</p></header>${t.x.map(l => l.startsWith('## ') ? `<h3>${esc(l.slice(3))}</h3>` : `<p>${riche(l)}</p>`).join('')}<div class="vrai"><strong>Ce qui est vrai</strong>${riche(t.vrai)}</div></article>${s ? `<button class="plein large" data-tx="${s.id}">Suite : ${esc(s.t)}</button>` : '<button class="plein large" id="tx-liste">Tous les textes</button>'}`;
  E.av[t.id] = 1; sauve();
}
function resultats() { const q = plat(fq.trim()), l = F.filter(p => (!q || plat(p.n).includes(q)) && (!fn || p.niv === fn) && (!fz || String(p.fr) === fz) && (q || !fs_ || p.ch === fs_)).sort((a, b) => a.ch - b.ch || 'OAB'.indexOf(a.niv) - 'OAB'.indexOf(b.niv) || a.b - b.b);
  $('res').innerHTML = `<p class="petit">${plur(l.length, 'figure')}</p><ul class="gens">${l.map(p => `<li><button data-pm="${p.id}">${visage(p) || medaille(p.niv)}<span><strong>${esc(p.n)}</strong><small>${deA(p)}. ${esc(p.role)}</small></span></button></li>`).join('')}</ul>` + (l.length ? '' : '<p>Aucun nom avec ces filtres.</p>'); }

// Le quiz de chaque année, et les questions qui reviennent quelques jours plus tard
const JOUR = 864e5, DELAIS = [0, 1, 3, 8, 21, 60], brasse = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [l[i], l[k]] = [l[k], l[i]]; } return l; };
const anVecu = a => libre || lusTous(entree(a));
const aRevoir = () => QA.filter(q => E.qz[q.i] && E.qz[q.i][1] <= Date.now());
let J = null;
function lanceQuiz(liste, titre, an) { if (!liste.length) return; if ($('fiche').open) $('fiche').close(); Son.stop(); J = {file: [...liste], n: liste.length, titre, an, bon: 0, pts: 0, max: liste.reduce((t, q) => t + (q.t === 'I' ? 4 : q.t === 'C' ? 5 : 0), 0), rate: [], fait: new Set(), k: 0}; $('jeu').hidden = false; question(); }
function fermeJeu() { $('jeu').hidden = true; J = null; if (vue === 'annee') hub(); if (vue === 'carnet') carnet(); }
function question() {
  const q = J.file[J.k]; if (!q) return finJeu(); J.q = q; J.dit = null; J.ordre = []; J.vus = 1; J.buzz = false;
  J.ch = q.t === 'V' ? [['Vrai', q.v], ['Faux', !q.v]] : brasse(q.r.map((r, i) => [r, q.t === 'C' ? i < 5 : i === 0, i]));
  if (q.t === 'O' && J.ch.every((c, i) => c[2] === i)) J.ch.reverse();
  dessineJeu(); $('jeu-corps').scrollTop = 0;
}
function dessineJeu() {
  const q = J.q, rep = J.dit !== null, encore = J.fait.has(q.i) && !rep;
  $('jeu-titre').textContent = J.titre; $('jeu-points').innerHTML = [...Array(J.n)].map((_, i) => `<i class="${i < J.fait.size ? 'on' : ''}"></i>`).join('');
  const bouton = (c, k) => { const p = J.ordre.indexOf(k), cl = q.t === 'C' ? !c[1] && rep ? 'faux' : p >= 0 || rep ? 'bon' : '' : q.t === 'O' ? rep ? c[2] === p ? 'bon' : 'faux' : p >= 0 ? 'pris' : '' : rep ? c[1] ? 'bon' : J.dit === k ? 'faux' : 'reste' : ''; return `<button data-jr="${k}" class="${cl}" ${rep || q.t === 'C' && p >= 0 ? 'disabled' : ''}>${q.t === 'O' ? `<b>${rep ? c[2] + 1 : p >= 0 ? p + 1 : ''}</b>` : ''}<span>${esc(c[0])}</span></button>`; };
  const juste = rep && J.juste, sol = rep && q.t === 'O' ? [...J.ch.keys()].sort((a, b) => J.ch[a][2] - J.ch[b][2]) : [...J.ch.keys()];
  $('jeu-corps').innerHTML = `${encore ? '<p class="petit">On la refait, pour la retenir.</p>' : q.t === 'V' ? '<p class="petit">Vrai ou faux ?</p>' : q.t === 'O' ? '<p class="petit">Touche-les dans l’ordre, du premier au dernier.</p>' : q.t === 'I' ? '<p class="petit">Finale. Plus tu réponds tôt, plus tu gagnes de points.</p>' : q.t === 'C' ? '<p class="petit">Finale. Touche les cinq bonnes réponses, une par une. Si tu touches l’intrus, c’est perdu.</p>' : ''}${q.p ? `<img class="jeu-image" src="${esc(PORT[q.p].f)}" alt="Portrait à reconnaître">` : ''}<h2>${esc(q.q).replace(/\S+-(?:t-)?(?:il|elle|on|ils|elles|ce)(?=\s|$)/g, '<span class="uni">$&</span>')}</h2>${q.t === 'I' ? `<ol class="indices">${q.ind.slice(0, rep ? 4 : J.vus).map(t => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}${q.t === 'I' && !J.buzz ? `<div class="buzz"><button class="plein large" id="j-buzz">Je sais (${plur(5 - J.vus, 'point')})</button>${J.vus < 4 ? '<button class="clair large" id="j-indice">Indice suivant</button>' : ''}</div>` : `<div class="jeu-choix ${q.t === 'V' ? 'vf' : ''}">${sol.map(k => bouton(J.ch[k], k)).join('')}</div>`}${rep ? `<div class="jeu-dit ${juste ? 'oui' : 'non'}" role="status"><strong>${juste ? 'Oui.' : 'Non.'}</strong> ${esc(q.e)}</div>` : ''}`;
  $('jeu-suite').hidden = !rep; if (rep) { $('jeu-suite').textContent = J.k + 1 < J.file.length ? 'Suite' : 'Voir le résultat'; $('jeu-corps').querySelector('.jeu-dit').scrollIntoView({block: 'nearest'}); $('jeu-suite').focus({preventScroll: true}); }
}
function reponds(k) {
  if (!J || J.dit !== null) return; const q = J.q;
  if (q.t === 'O') { const p = J.ordre.indexOf(k); if (p >= 0) J.ordre.splice(p); else J.ordre.push(k); if (J.ordre.length < 4) return dessineJeu(); J.juste = J.ordre.every((c, i) => J.ch[c][2] === i); }
  else if (q.t === 'C') { if (J.ordre.includes(k)) return; J.juste = J.ch[k][1]; if (J.juste) { J.ordre.push(k); if (J.ordre.length < 5) return dessineJeu(); } }
  else J.juste = J.ch[k][1];
  J.dit = k;
  if (!J.fait.has(q.i)) { // seul le premier essai compte
    J.fait.add(q.i); const b = E.qz[q.i]?.[0]; const n = J.juste ? Math.min(5, b == null ? 2 : b + 1) : 1; E.qz[q.i] = [n, Date.now() + DELAIS[n] * JOUR]; if (J.juste) J.bon++; else J.rate.push(q); if (q.t === 'I' && J.juste) J.pts += 5 - J.vus; if (q.t === 'C') J.pts += J.ordre.length;
    if (J.an && J.fait.size === J.n) E.qs[J.an] = Math.max(E.qs[J.an] || 0, J.bon); sauve();
  }
  if (!J.juste) J.file.push(q); dessineJeu();
}
function finJeu() {
  const p = J.bon / J.n; J.q = null; $('jeu-points').innerHTML = [...Array(J.n)].map(() => '<i class="on"></i>').join('');
  $('jeu-corps').innerHTML = `<p class="jeu-score">${J.bon}<small> sur ${J.n}</small></p><h2>${p === 1 ? 'Tout juste.' : p >= .7 ? 'Tu as bien suivi.' : p >= .4 ? 'La moitié est rentrée.' : 'C’est normal, ça vient en répétant.'}</h2>${J.max ? `<p>En finale, tu as gagné <b>${plur(J.pts, 'point')}</b> sur ${J.max}.</p>` : ''}${J.rate.length ? `<p>${J.rate.length > 1 ? `Ces ${J.rate.length} questions reviendront` : 'Cette question reviendra'} demain dans ton Carnet, à « Réviser ».</p><ul class="gens simple">${J.rate.map(q => `<li><button data-s="${q.m}"><span><strong>${esc(q.p ? `Reconnaître ${q.r[0]}` : q.t === 'I' ? `Trouver ${q.r[0]}` : q.q)}</strong><small>Relire « ${esc(mom[q.m].t)} »</small></span></button></li>`).join('')}</ul>` : '<p>Quelques questions reviendront dans ton Carnet dans les prochains jours, pour ne pas les oublier.</p>'}`;
  $('jeu-suite').hidden = false; $('jeu-suite').textContent = 'Terminer'; $('jeu-corps').scrollTop = 0;
}
function carnetQuiz() {
  const r = aRevoir(), l = A.filter(a => anVecu(a.a));
  $('c-quiz').innerHTML = `<h3>Réviser</h3>${r.length ? `<p>${plur(r.length, 'question')} à revoir aujourd’hui.</p><button class="plein large" id="q-revoir">Réviser maintenant</button>` : `<p>${Object.keys(E.qz).length ? 'Rien à revoir aujourd’hui. Les questions reviennent toutes seules, de plus en plus espacées.' : 'Quand tu auras fait un quiz, ses questions reviendront ici quelques jours plus tard. C’est comme ça qu’on retient.'}</p>`}<h3>Les quiz des années</h3>${l.length ? `<ul class="gens simple">${l.map(a => { const n = QA.filter(q => q.a === a.a).length; return `<li><button data-qa="${a.a}"><span><strong>${dureeA(a)}</strong><small>${E.qs[a.a] != null ? `Meilleur score : ${E.qs[a.a]} sur ${n}` : `${n} questions, pas encore fait`}</small></span></button></li>`; }).join('')}</ul>` : '<p>Le quiz d’une année s’ouvre quand tu as vécu tous ses moments.</p>'}`;
}
const quizAn = a => lanceQuiz(QA.filter(q => q.a === a), `Quiz ${desA(entree(a))}`, a);

// Garder sa progression dans un fichier, et la remettre
async function garde() {
  const f = new File([JSON.stringify({appli: 'histoire-de-france', v: 1, le: Date.now(), E})], `histoire-de-france-an-${E.an < 0 ? 'prologue' : E.an}.txt`, {type: 'text/plain'});
  try { if (navigator.canShare?.({files: [f]})) await navigator.share({files: [f]}); else { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); } }
  catch (e) { if (e.name !== 'AbortError') ouvre('<h2>Ça n’a pas marché</h2><p>Ta progression n’a pas bougé. Réessaie dans un instant.</p>'); return; }
  E.copie = {le: Date.now(), n: Object.keys(E.lus).length}; sauve(); if (vue === 'page') pages(); if (vue === 'annee') hub();
}
function lisCopie(t) { // ne garde que ce qu'on connaît, avec le bon type
  const d = JSON.parse(t), e = d.E; if (d.appli !== 'histoire-de-france' || !e || typeof e !== 'object') throw 0; const n = VIDE(), obj = (o, ok, val) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => ok(k) && val(v))), num = Number.isFinite;
  n.an = entree(Math.max(PRO, Math.floor(+e.an) || 1)).a; n.av = obj(e.av, k => AV.some(t => t.id === k), v => v === 1); n.rev = num(e.rev) && e.rev < n.an ? entree(Math.max(PRO, e.rev)).a : null; n.tout = e.tout === true; n.ouvert = e.ouvert ? 1 : 0; if (!n.ouvert) n.an = PRO; n.anL = entree(Math.max(PRO, Math.floor(+e.anL) || 1)).a; n.libre = e.libre === true; n.son = e.son !== false; n.entier = e.entier === true; n.score = num(e.score) ? e.score : null; if ([16, 18, 20, 22].includes(e.taille)) n.taille = e.taille;
  n.lus = obj(e.lus, k => mom[k], num); n.pg = obj(e.pg, k => mom[k], v => num(v) && v >= 0); n.vues = obj(e.vues, k => fic[k], v => v === 1); n.mots = obj(e.mots, k => MOTS[k], v => v === 1); const ids = new Set(QA.map(q => q.i)); n.qz = obj(e.qz, k => ids.has(k), v => Array.isArray(v) && v.length === 2 && v.every(num) && DELAIS[v[0]] != null); n.qs = obj(e.qs, k => A.some(a => a.a === +k), num); n.quiz = e.quiz && typeof e.quiz === 'object' ? obj(e.quiz, k => QZ[k], v => [0, 1, 2, 3].includes(v)) : null; return {E: n, le: num(d.le) ? d.le : 0};
}
let copie = null;
async function choisitCopie(f) {
  try { copie = lisCopie(await f.text()); } catch { copie = null; return ouvre('<h2>Ce n’est pas une sauvegarde</h2><p>Choisis le fichier dont le nom commence par « histoire-de-france-an ». Ta progression n’a pas bougé.</p>'); }
  const m = Object.keys(copie.E.lus).length, ici = Object.keys(E.lus).length;
  ouvre(`<h2>Remettre cette sauvegarde ?</h2><p>Elle date du ${new Date(copie.le).toLocaleDateString('fr-FR', {day: 'numeric', month: 'long', year: 'numeric'})}. Tu en étais ${auxA(entree(copie.E.an))}, avec ${plur(m, 'moment')} ${m > 1 ? 'vécus' : 'vécu'}.</p><p>Elle remplace ce qu’il y a ici : ${dureeA(annee()).toLowerCase()}, ${plur(ici, 'moment')} ${ici > 1 ? 'vécus' : 'vécu'}.</p><button class="plein large" id="r-remet">Oui, la remettre</button>`);
}
function remet() { if (!copie) return; E = copie.E; copie = null; E.copie = {le: Date.now(), n: Object.keys(E.lus).length}; libre = false; document.documentElement.style.setProperty('--taille', E.taille + 'px'); Son.regle(E.son); bs(); sauve(); if (carteAn) carteAn.pour = 0; $('fiche').close(); aller('menu'); }
const bs = () => { $('son').innerHTML = E.son ? IC.son : IC.muet; $('son').setAttribute('aria-label', E.son ? 'Couper le son' : 'Mettre le son'); };

const mele = (q, n) => q.r.map((r, i) => ({r, ok: !i, k: ((n + 3) * (i + 7) * 37) % 101})).sort((a, b) => a.k - b.k);
function quiz() {
  const q = E.quiz ||= {}, n = Object.keys(q).length, bon = Object.entries(q).filter(([i, r]) => mele(QZ[i], +i)[r].ok).length, min = 8;
  $('p-corps').innerHTML = `<p>${QZ.length} questions. Il en faut ${min} justes pour ouvrir le mode libre.</p>` + QZ.map((x, i) => { const r = q[i], m = mele(x, i); return `<div class="q" data-q="${i}"><p>${esc(x.q)}</p>${m.map((o, k) => `<button data-o="${k}" ${r != null ? 'disabled' : ''} class="${r != null ? o.ok ? 'bon' : r === k ? 'faux' : '' : ''}">${esc(o.r)}</button>`).join('')}${r != null ? `<em><b>${m[r].ok ? 'Bonne réponse.' : 'Raté.'}</b> ${esc(x.e)}</em>` : ''}</div>`; }).join('') + (n === QZ.length ? `<div class="vrai"><strong>${bon} sur ${QZ.length}</strong>${bon >= min ? 'Le mode libre est ouvert.' : 'Pas encore. Relis ton carnet et recommence.'}</div><button class="plein large" id="${bon >= min ? 'q-libre' : 'q-zero'}">${bon >= min ? 'Entrer dans le mode libre' : 'Recommencer le quiz'}</button>` : '');
  if (n === QZ.length) { E.score = Math.max(E.score || 0, bon); if (bon >= min) E.libre = true; } sauve();
}
function fiche(id) { if (CI[id] && !(par[id] && (vue === 'page' && mp !== 'avant' || vue === 'menu'))) return ficheCite(CI[id]); const p = par[id]; if (p) (vue === 'page' && mp !== 'avant' || vue === 'menu' ? ficheMenu : ficheVecue)(p); }
const confirme = (b, t, f) => { if (b.dataset.sur) return f(); b.dataset.sur = 1; b.innerHTML = `<b>${t}</b>`; };

function clics(e) {
  const b = e.target.closest('button,[role=button]'); if (b && b.dataset.jr) return reponds(+b.dataset.jr); if (b && b.dataset.long) { E.entier = b.dataset.long === '1'; sauve(); return hub(); } if (b && b.dataset.entier) { const id = b.dataset.entier; M = version(id, true); pg = 0; return feuille(); } if (b && b.dataset.s && !$('jeu').hidden) { $('jeu').hidden = true; J = null; } if (!b) { if (e.target === $('fiche')) $('fiche').close(); if (e.target.closest('#decor') && Images.visitable(M.d)) visite(M.d); return; } const d = b.dataset, i = b.id;
  if (d.v) return aller(d.v); if (d.an) return vaAn(+d.an); if (d.tx) { tx = d.tx; pages(); $('v-page').scrollTop = 0; return; } if (d.img) return ouvre(`<img class="grand" src="${d.img}" alt="">`); if (d.s) return lire(d.s); if (d.g) { reels = d.g === 'reels'; return gens(); } if (d.x) return ficheMot(d.x); if (d.ob) return ficheObjet(d.ob); if (d.f) return ficheVie(d.f); if (d.p) return fiche(d.p); if (d.pm) return ficheMenu(par[d.pm]); if (d.lieu) return visite(d.lieu);
  if (d.z) return cadre(d.z); if (d.th) { th = th === d.th ? '' : d.th; return carnet(); } if (d.cv) { cv = d.cv; return carnet(); } if (d.qa) return quizAn(+d.qa);
  if (d.mp) { if (b.classList.contains('ferme')) return ouvre('<h2>Pas encore</h2><p>Le quiz s’ouvre quand tu as vécu tous les moments de l’an 10.</p>'); mp = d.mp; tx = ''; return aller('page'); }
  if (d.ty) { types.has(d.ty) ? types.delete(d.ty) : types.add(d.ty); return pages(); } if (d.sa) return $('si-' + d.sa).scrollIntoView({block: 'start'});
  if (d.fn) { fn = fn === d.fn ? '' : d.fn; return pages(); } if (d.fz) { fz = fz === d.fz ? '' : d.fz; return pages(); } if (d.fs) { fs_ = +d.fs; return pages(); }
  if (d.o) { E.quiz[b.closest('.q').dataset.q] = +d.o; const y = $('v-page').scrollTop; quiz(); $('v-page').scrollTop = y; return; }
  ({fermer: () => $('fiche').close(), 'lieu-x': () => { $('lieu').hidden = true; M && pg < M.x.length ? Son.moment(M, nuit(M)) : Son.stop(); }, 'lire-x': ferme,
    reprendre: () => { libre = false; const n = !E.ouvert; if (n) { E.ouvert = 1; sauve(); navigator.storage?.persist?.().catch(() => {}); } aller('annee'); if (n) passage(A[0].a); },
    'm-libre': () => { if (!E.libre) return ouvre('<h2>Le mode libre est fermé</h2><p>Dans ce mode, tu te promènes d’une année à l’autre comme tu veux. Il s’ouvre quand tu as vécu l’histoire et réussi le quiz, pour que rien ne te soit raconté d’avance.</p>'); libre = true; if (E.anL > borne()) E.anL = borne(); aller('annee'); },
    entrer: () => { $('passage').hidden = true; }, sortir: () => aller('menu'), 'p-sortir': () => aller(mp === 'avant' && dOu === 'annee' ? 'annee' : 'menu'),
    'jeu-x': fermeJeu, 'j-buzz': () => { J.buzz = true; dessineJeu(); }, 'j-indice': () => { J.vus++; dessineJeu(); }, 'jeu-suite': () => { if (!J.q) return fermeJeu(); J.k++; question(); }, 'q-revoir': () => lanceQuiz(brasse(aRevoir()).slice(0, 12), 'Réviser'),
    son: () => { E.son = !E.son; Son.regle(E.son); bs(); sauve(); }, 'r-son': () => { E.son = !E.son; Son.regle(E.son); bs(); sauve(); pages(); }, 'r-garde': garde, 'an-garde': garde, 'r-remettre': () => $('r-fichier').click(), 'r-remet': remet,
    'suite-an': () => annee().s.every(s => E.lus[s.id]) ? suivante() : confirme(b, 'Tu es sûr ? Touche encore.', suivante),
    'va-quiz': () => { mp = 'quiz'; aller('page'); }, 'q-zero': () => { E.quiz = null; pages(); $('v-page').scrollTop = 0; }, 'q-libre': () => { libre = true; if (E.anL > borne()) E.anL = borne(); aller('annee'); },
    avant: () => { if (pg) { pg--; feuille(); } }, apres: () => { if (pg < M.x.length) { pg++; return feuille(); } const s = prochain(); s ? lire(s.id) : ferme(); }, voir: () => visite(M.d),
    'an-moins': () => vaAn(A[Math.max(0, rang(anN()) - 1)].a), 'an-plus': () => vaAn(A[Math.min(rang(limite()), rang(anN()) + 1)].a), 'an-liste': annees, 'va-avant': () => { mp = 'avant'; tx = ''; aller('page'); }, 'tx-liste': () => { tx = ''; pages(); $('v-page').scrollTop = 0; }, jouer: lance,
    'z-plus': () => grande.vole(grande.x, grande.y, grande.k * 2.2, 300), 'z-moins': () => grande.vole(grande.x, grande.y, grande.k / 2.2, 300), 'z-lyon': () => grande.cadre(4.68, 45.73, 4.93, 45.93), 'z-france': () => grande.cadre(-5.5, 42, 9, 51.3), 'z-monde': () => grande.cadre(-25, -5, 125, 62),
    'r-taille': () => { E.taille = {16:18,18:20,20:22,22:16}[E.taille]; document.documentElement.style.setProperty('--taille', E.taille + 'px'); sauve(); pages(); },
    'r-libre': () => confirme(b, 'Ça va te raconter la suite. Touche encore pour ouvrir.', () => { E.libre = E.tout = true; sauve(); aller('menu'); }),
    'r-zero': () => confirme(b, 'Tu es sûr ? Touche encore pour tout effacer.', () => { E = Object.assign(VIDE(), {taille: E.taille}); sauve(); if (carteAn) carteAn.pour = 0; aller('menu'); })
  }[i] || (() => {}))();
}
// Sur iPhone, l'appli installée ne peut pas toujours dessiner jusqu'en bas de l'écran : on s'arrête à la partie visible,
// et la bande qui reste dessous (de la couleur de la barre) remplace la marge de sécurité.
const haut = () => { const st = document.documentElement.style, vide = navigator.standalone && innerWidth < innerHeight ? screen.height - innerHeight : 0; st.setProperty('--h', innerHeight + 'px'); vide > 20 ? st.setProperty('--sb', '0px') : st.removeProperty('--sb'); if (navigator.standalone) st.setProperty('--sat', 'calc(env(safe-area-inset-top,0px) + 8px)'); };
haut(); addEventListener('resize', haut); addEventListener('pageshow', haut); document.addEventListener('visibilitychange', () => setTimeout(haut, 300));
addEventListener('pagehide', sauve);
addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches?.('[role=button]')) e.target.click(); });
demarre().catch(e => { console.error(e); $('ou').textContent = 'Le chargement a échoué. Vérifie ta connexion et relance l’appli.'; });
}
