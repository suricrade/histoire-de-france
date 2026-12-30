// Carte en canvas : relief peint, fleuves, empires, personnes qui se déplacent.
// Toutes les coordonnées sont en Mercator, monde = 4096 unités de large.
const Carte = (() => {
  const W = 4096, COUL = {P:'#5b8a1c',M:'#1768ac',R:'#7d2a8a',O:'#dba400',A:'#929ca8',B:'#b4682f'}, COUL2 = {P:'#5b8a1c',M:'#1768ac',R:'#7d2a8a',D:'#b70f19',W:'#0a6a5e'};
  const xy = (lon, lat) => [(lon + 180) / 360 * W, (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * W];
  const EMPIRES = {'Roman Empire':['Empire romain','#d0141f'],'Parthian Empire':['Empire parthe','#7a3d96'],'Suren Kingdom':['Royaume de Suren','#a56bb8'],'Han':['Chine des Han','#e08a00'],'Xiongnu':['Xiongnu','#6d7f3a'],'Southern Xiongnu':['Xiongnu du Sud','#6d7f3a'],'Yueban':['Yueban','#8b9a55'],'Kushan Empire':['Empire kouchan','#0f8a7a'],'Saka Kingdom':['Royaumes sakas','#b2542c'],'Satavahanihara':['Satavahana','#c23b7a'],'Hindu kingdoms':['Royaumes indiens','#cf6f8f'],'Armenia':['Arménie','#3f8f4f'],'Dacia':['Dacie','#4a6fb5'],'Bosporian Kingdom':['Bosphore','#2f8fa8'],'Odrysian Kingdom':['Thrace','#8a6a3a'],'Mauretania':['Maurétanie','#a8842c'],'Meroe':['Koush (Méroé)','#8c5a2b'],'Axum':['Aksoum','#5b8c2b'],'Nabatean Kingdom':['Nabatéens','#c79a2b'],'Judea':['Judée','#4b57b0'],'Koguryo':['Koguryo','#3b7fb0'],'Himyarite Kingdom':['Himyar','#a0672f'],'Hadramaut':['Hadramaout','#c08a4f'],'Teotihuacan':['Teotihuacan','#b0452b'],'Maya chiefdoms and states':['Mayas','#2f8a5a'],'Moche':['Moche','#a84f2f'],'Nazca':['Nazca','#c0713f'],'Yayoi':['Yayoi','#c04f6f']};
  // Limites approximatives des provinces de Gaule
  const PROV = [[[.9,42.8],[.9,43.5],[1.6,44],[2.9,43.9],[3.6,44.1],[4.3,44.6],[4.7,45.3],[4.95,45.72],[5.6,45.65],[5.8,46.1],[6.15,46.25],[6.9,46.4],[7,45.9],[6.9,45.1],[6.9,44.4],[7.4,43.75]],[[-2.1,47.25],[-.5,47.35],[.7,47.4],[1.9,47.9],[2.9,47.4],[3.1,46.9],[4,46.2],[4.1,45.6],[4.4,45.25],[4.7,45.3]],[[1.2,49.95],[1.6,49.4],[2.6,49.1],[3.5,48.75],[4.6,48.4],[5,47.9],[5.3,47.4],[5.1,46.7],[4.9,46.1],[4.95,45.72]]].map(l => l.map(p => xy(...p)));
  const REGIONS = [['Lyonnaise',.6,48.15],['Aquitaine',.4,45.2],['Belgique',4.4,49.75],['Narbonnaise',4.6,43.95]].map(([n,a,b]) => [n, ...xy(a,b)]);
  const PAYS = [['Germanie',10.5,51.3],['Bretagne',-1.6,52.7],['Hispanie',-4,40.2],['Italie',12.2,43.3],['Alpes',7.9,46.15],['Pyrénées',.5,42.7]].map(([n,a,b]) => [n, ...xy(a,b)]);
  const EAUX = [['Océan',-5.6,46],['Mer Méditerranée',5.2,42.1],['Rhône',4.72,44.75],['Saône',5.02,46.55],['Seine',1.1,49.32],['Loire',.2,47.35],['Garonne',.25,44.35],['Rhin',7.72,48.7]].map(([n,a,b]) => [n, ...xy(a,b)]);
  const src = {}, attente = new Set();
  const img = (n, box) => { const i = new Image(); i.onload = () => { src[n] = {i, box}; reveil(); }; i.src = 'carte/' + n + '.jpg'; };
  const reveil = () => attente.forEach(m => m.redraw());
  let lieux = {}, lance = false, niv = [];
  const DEBUT = {teutoburg: 9.3, londinium:47, camulodunum:43}, FIN = {pompei: 79.85}, AUTREFOIS = {colonia: [50, 'Ara Ubiorum']};
  const nomA = (l, t) => { const a = AUTREFOIS[l.id]; return a && t < a[0] ? a[1] : l.n; };
  // Tuiles de relief : chaque niveau couvre une zone, on charge seulement ce qui est à l'écran
  const tuiles = new Map(), boite = ([z, x0, y0, x1, y1]) => { const u = 8192 / 2 ** z; return [x0 * u, y0 * u, (x1 - x0) * u, (y1 - y0) * u]; };
  const tuile = (z, x, y) => { const n = z + '/' + x + '_' + y; let i = tuiles.get(n); if (i) { tuiles.delete(n); tuiles.set(n, i); return i; } i = new Image(); i.onload = reveil; i.src = 'carte/t/' + n + '.webp'; tuiles.set(n, i); if (tuiles.size > 110) tuiles.delete(tuiles.keys().next().value); return i; };
  const contient = (b, x, y) => x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3];
  const kmax = (x, y) => { const z = Math.max(0, ...niv.filter(n => contient(boite(n), x, y)).map(n => n[0])); return z > 11 ? 115 : z > 10 ? 70 : z > 9 ? 40 : z > 8 ? 22 : z > 6 ? 6.5 : 1.8; };
  const vignettes = {}, vignette = u => { if (u && !vignettes[u]) { const i = vignettes[u] = new Image(); i.onload = reveil; i.src = u; } return vignettes[u]; };
  async function charger(L) {
    if (lance) return; lance = true;
    for (const l of L) lieux[l.id] = {...l, p: xy(l.lon, l.lat)};
    img('relief-monde', [0,256,4096,2816]);
    const j = async u => { const r = await fetch(u); if (!r.ok) throw Error(u); return r.json(); };
    niv = await j('carte/tuiles.json');
    const t = await j('carte/terre.json');
    for (const k of ['world','europe','riversW','riversE','riversF','lakes']) if (t[k]) src[k] = new Path2D(t[k]);
    reveil();
    src.monde = []; const rome = await j('carte/rome.json'), change = new Set(rome.map(e => e.n)); // l'Empire romain et ses voisins absorbés changent de forme en cours de siècle
    for (const [an, f] of [[1,'0001'],[70,'0100']]) {
      const l = await j('carte/monde-' + f + '.json');
      src.monde.push({an, l: l.filter(e => !change.has(e.n)).map(e => ({...e, path: new Path2D(e.p), e: EMPIRES[e.n]}))});
    }
    src.rome = rome.map(e => ({...e, path: new Path2D(e.p), e: EMPIRES[e.n]}));
    reveil();
  }
  const place = (p, t, bouge) => { // position d'une personne à l'instant t, avec trajet animé
    let a = p[0], n = null;
    for (const s of p) { if (s[0] <= t) a = s; else { n = s; break; } }
    const A = lieux[a[1]].p;
    if (bouge && n && n[0] - t < .9 && n[0] - a[0] > .05) {
      const d = Math.min(.9, n[0] - a[0]), k = 1 - (n[0] - t) / d, e = k * k * (3 - 2 * k), B = lieux[n[1]].p;
      return {x: A[0] + (B[0] - A[0]) * e, y: A[1] + (B[1] - A[1]) * e, de: A, vers: B, route: k > .02, lieu: a[1]};
    }
    return {x: A[0], y: A[1], lieu: a[1]};
  };
  class Vue {
    constructor(cv, o = {}) {
      this.cv = cv; this.c = cv.getContext('2d'); this.o = o; this.t = 1; this.gens = []; this.lieu = null; this.zones = [];
      [this.x, this.y] = xy(3, 46.6); this.k = 2.4; this.marge = o.marge || [0,0,0,0];
      attente.add(this);
      this.ro = new ResizeObserver(() => this.taille()); this.ro.observe(cv); this.taille(); this.gestes();
    }
    taille() {
      const r = this.cv.getBoundingClientRect(); if (!r.width) return;
      this.dpr = Math.min(devicePixelRatio || 1, 2); this.w = r.width; this.h = r.height;
      this.cv.width = r.width * this.dpr; this.cv.height = r.height * this.dpr; this.redraw();
    }
    redraw() { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; if (this.w && this.cv.offsetParent) this.dessine(); }); }
    borne() { const m = Math.max(this.w / W, this.h / 2700, .16); this.k = Math.min(115, Math.max(m, this.k)); this.x = Math.max(0, Math.min(W, this.x)); this.y = Math.max(300, Math.min(2900, this.y)); }
    cadre(w, s, e, n, ms) { const a = xy(w, n), b = xy(e, s), [mt, mr, mb, ml] = this.marge; this.vole((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.min((this.w - ml - mr) / (b[0] - a[0]), (this.h - mt - mb) / (b[1] - a[1])), ms); }
    vole(x, y, k, ms = 1100) {
      cancelAnimationFrame(this.va); if (!this.w) return;
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) ms = 0;
      const a = [this.x, this.y, this.k], t0 = performance.now(), loin = Math.hypot(x - a[0], y - a[1]) * Math.min(k, a[2]) / this.w;
      const creux = loin > 1.2 ? Math.min(3, Math.log2(loin) + .4) : 0;
      k = Math.min(k, kmax(x, y));
      const pas = t => { let u = ms ? Math.min(1, (t - t0) / ms) : 1; const e = u * u * (3 - 2 * u);
        this.x = a[0] + (x - a[0]) * e; this.y = a[1] + (y - a[1]) * e; this.k = Math.exp(Math.log(a[2]) + (Math.log(k) - Math.log(a[2])) * e) / Math.pow(2, creux * Math.sin(Math.PI * u));
        this.borne(); this.redraw(); if (u < 1) this.va = requestAnimationFrame(pas); };
      this.va = requestAnimationFrame(pas);
    }
    versLieu(id, k = 14, ms) { const l = lieux[id]; if (l) this.vole(...l.p, k, ms); }
    ec(x, y) { const [mt, mr, mb, ml] = this.marge; return [(x - this.x) * this.k + (this.w + ml - mr) / 2, (y - this.y) * this.k + (this.h + mt - mb) / 2]; }
    gestes() {
      const P = new Map(); let avant = null, bouge = 0, tap = 0;
      const etat = () => { const v = [...P.values()]; const x = v.reduce((s, p) => s + p[0], 0) / v.length, y = v.reduce((s, p) => s + p[1], 0) / v.length; return {x, y, d: v.length > 1 ? Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]) : 0}; };
      const pos = e => { const r = this.cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      this.cv.addEventListener('pointerdown', e => { this.cv.setPointerCapture(e.pointerId); if (!P.size) bouge = 0; P.set(e.pointerId, pos(e)); avant = etat(); cancelAnimationFrame(this.va); });
      this.cv.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, pos(e)); const n = etat();
        bouge += Math.hypot(n.x - avant.x, n.y - avant.y) + Math.abs(n.d - avant.d);
        this.x -= (n.x - avant.x) / this.k; this.y -= (n.y - avant.y) / this.k;
        if (avant.d && n.d) this.zoome(n.d / avant.d, n.x, n.y); avant = n; this.borne(); this.redraw(); });
      const fin = e => { if (!P.delete(e.pointerId)) return; avant = P.size ? etat() : null; if (!P.size && this.k > kmax(this.x, this.y) * 1.02) this.vole(this.x, this.y, kmax(this.x, this.y), 500);
        if (e.type === 'pointerup' && !P.size && bouge < 9) { const [x, y] = pos(e), z = this.zones.filter(z => Math.hypot(z.x - x, z.y - y) < z.r + 12).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
          if (z) z.pins ? this.o.pin?.(z.pins) : this.o.clic?.(z.gens, z.lieu); else if (e.timeStamp - tap < 320) { this.zoome(2, x, y); tap = 0; } else tap = e.timeStamp; } };
      this.cv.addEventListener('pointerup', fin); this.cv.addEventListener('pointercancel', fin);
      this.cv.addEventListener('wheel', e => { e.preventDefault(); const [x, y] = pos(e); this.zoome(Math.exp(-e.deltaY * .0016), x, y); }, {passive: false});
    }
    zoome(f, x = this.w / 2, y = this.h / 2) { const a = this.k, M = Math.max(a, kmax(this.x, this.y)); this.k = Math.min(M, this.k * f); this.borne(); const g = this.k / a, [cx, cy] = this.ec(this.x, this.y); this.x += (x - cx) * (1 / a - 1 / this.k); this.y += (y - cy) * (1 / a - 1 / this.k); void g; this.borne(); this.redraw(); }
    mot(t, x, y, f, col, bord, al = 'center') { const c = this.c; c.font = f; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (bord) { c.strokeStyle = bord; c.lineWidth = 3.5; c.strokeText(t, x, y); } c.fillStyle = col; c.fillText(t, x, y); return c.measureText(t).width; }
    dessine() {
      const {c, w, h, k, dpr} = this, [ox, oy] = this.ec(0, 0);
      const monde = () => c.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy), ecran = () => c.setTransform(dpr, 0, 0, dpr, 0, 0);
      ecran(); c.fillStyle = '#26688a'; c.fillRect(0, 0, w, h);
      const vx = -ox / k, vy = -oy / k, vw = w / k, vh = h / k, touche = b => vx < b[0] + b[2] && vx + vw > b[0] && vy < b[1] + b[3] && vy + vh > b[1], dans = b => vx >= b[0] && vx + vw <= b[0] + b[2] && vy >= b[1] && vy + vh <= b[1] + b[3];
      monde(); c.imageSmoothingQuality = 'high';
      const E = [1856,1152,768,576];
      if (src['relief-monde']) c.drawImage(src['relief-monde'].i, ...src['relief-monde'].box);
      const besoin = Math.log2(k * dpr * 16) - .35, vu = niv.filter(n => touche(boite(n))), cible = Math.min(...vu.map(n => n[0]).filter(z => z >= besoin), 99), exclus = [];
      for (const n of vu) { const [z, x0, y0, x1, y1] = n; if (k < 1.1 || (z > cible && cible < 99) || z > besoin + 3.2) continue; if (z > 11 || (z === 11 && x0 > 600)) exclus.push(boite(n));
        const u = 8192 / 2 ** z, e = .35 / k; for (let y = Math.max(y0, Math.floor(vy / u)); y < Math.min(y1, (vy + vh) / u); y++) for (let x = Math.max(x0, Math.floor(vx / u)); x < Math.min(x1, (vx + vw) / u); x++) { const i = tuile(z, x, y); if (i.complete && i.naturalWidth) c.drawImage(i, x * u, y * u, u + e, u + e); } }
      const eur = k > 1.1 && dans(E), fond = src.rome && [...src.monde].reverse().find(m => m.an <= Math.max(1, this.t)), m = fond && {l: [...src.rome.filter(e => e.de <= Math.max(1, this.t) && Math.max(1, this.t) < e.fin), ...fond.l]};
      if (m && this.o.empires !== false) for (const e of m.l) { if (!e.e) continue;
        const f = Math.max(0, Math.min(1, (3.2 - k) / 2)); if (f) { c.globalAlpha = .3 * f; c.fillStyle = e.e[1]; c.fill(e.path); }
        c.globalAlpha = .85; c.strokeStyle = e.e[1]; c.lineWidth = 1.6 / k; if (k < 3.2) c.stroke(e.path); c.globalAlpha = 1; }
      c.lineCap = c.lineJoin = 'round';
      c.save(); if (exclus.length) { const q = new Path2D(); q.rect(vx - 9, vy - 9, vw + 18, vh + 18); for (const b of exclus) q.rect(...b); c.clip(q, 'evenodd'); }
      if (src.lakes && k > .5) { c.fillStyle = '#7fbccd'; c.fill(src.lakes); }
      c.strokeStyle = '#3f8fb0';
      const riv = eur ? src.riversE : src.riversW; if (riv && k > .4) { c.lineWidth = Math.min(3.4, .5 + k * .16) / k; c.stroke(riv); }
      if (k > 5 && src.riversF) { c.lineWidth = Math.min(2, k * .07) / k; c.stroke(src.riversF); }
      c.restore();
      const cote = eur ? src.europe : src.world; if (cote) { c.strokeStyle = '#123b50'; c.lineWidth = (k < 1 ? .6 : 1.1) / k; c.stroke(cote); }
      if (k > 1.8 && k < 26) { c.strokeStyle = '#8e0f18'; c.lineWidth = 1.7 / k; c.setLineDash([7 / k, 5 / k]); for (const l of PROV) { c.beginPath(); l.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); } c.setLineDash([]); }
      ecran();
      const pris = [], libre = (x, y, l, H) => { const r = [x - l / 2 - 3, y - H / 2 - 2, x + l / 2 + 3, y + H / 2 + 2]; if (r[0] < 0 || r[2] > w || r[1] < 0 || r[3] > h || pris.some(p => p[0] < r[2] && p[2] > r[0] && p[1] < r[3] && p[3] > r[1])) return false; pris.push(r); return true; };
      const grille = '800 ', titre = 'px "Big Shoulders Display",Impact,sans-serif', ui = 'px Barlow,Arial,sans-serif';
      this.personnes(pris); this.epingles(pris);
      const large = (t, f) => { c.font = f; return c.measureText(t).width; };
      const lbl = (t, x, y, f, H, col, b) => { const [a, d] = this.ec(x, y); if (a < 0 || d < 0 || a > w || d > h) return; if (libre(a, d, large(t, f), H)) this.mot(t, a, d, f, col, b); };
      if (m && k < 2.4) for (const e of [...m.l].filter(e => e.e && e.a * k * k > 1.1).sort((a, b) => b.a - a.a)) { const s = Math.min(30, 13 + Math.sqrt(e.a) * k * 1.4); if (e.n === 'Roman Empire') { const f = grille + s + titre, l = large(e.e[0], f); for (const q of [[17, 38.2], [30, 38.5], [6, 34], [14, 30], [-22, 41]]) { const [a, d] = this.ec(...xy(...q)); if (libre(a, d, l, s)) { this.mot(e.e[0], a, d, f, '#fff', '#8e0f18'); break; } } } else lbl(e.e[0], ...e.c, grille + s + titre, s, '#fff', '#241d28'); }
      if (this.lieu && lieux[this.lieu]) { const l = lieux[this.lieu], [a, d] = this.ec(...l.p); if (!this.zones.some(z => Math.hypot(z.x - a, z.y - d) < z.r + 8)) { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(a, d, 13, 0, 7); c.stroke(); c.strokeStyle = '#d0141f'; c.lineWidth = 3; c.stroke(); } this.nomLieu(l, a, d, true, pris, libre); }
      const seuil = k < 1 ? 0 : k < 3.4 ? 1 : k < 9 ? 2 : 3;
      for (const l of Object.values(lieux).sort((a, b) => a.r - b.r)) { if (l.r > seuil || l.id === this.lieu || DEBUT[l.id] > this.t || FIN[l.id] < this.t) continue; const [a, d] = this.ec(...l.p); if (a < -30 || d < -30 || a > w + 30 || d > h + 30) continue; this.nomLieu(l, a, d, false, pris, libre); }
      if (k > 1.8 && k < 13) for (const [n, x, y] of REGIONS) lbl(n, x, y, grille + Math.min(30, 13 + k * 2) + titre, 24, '#8e0f18', '#fff9');
      if (k > .9 && k < 8) for (const [n, x, y] of PAYS) lbl(n, x, y, grille + 18 + titre, 18, '#3a2c1c', '#fff8');
      if (k > 2) for (const [n, x, y] of EAUX) lbl(n, x, y, 'italic 600 15' + ui, 15, '#0f4a66', '#ffffffb0');
    }
    nomLieu(l, a, d, fort, pris, libre) {
      const c = this.c, inv = /inventé/.test(l.auj), f = (inv ? 'italic ' : '') + (fort || l.r < 2 ? '700 ' : '600 ') + (fort ? 17 : l.r < 2 ? 15 : 14) + 'px Barlow,Arial,sans-serif'; c.font = f; const nom = nomA(l, this.t), wd = c.measureText(nom).width;
      for (const [dx, dy] of [[0, 21], [0, -21], [wd / 2 + 17, 0], [-wd / 2 - 17, 0], [0, 38], [0, -40]]) if (libre(a + dx, d + dy, wd, 15)) {
        if (!fort) { c.fillStyle = '#fff'; c.strokeStyle = '#141216'; c.lineWidth = 2; c.beginPath(); l.r < 2 ? c.rect(a - 4, d - 4, 8, 8) : c.arc(a, d, inv ? 5 : 3.6, 0, 7); if (inv) c.setLineDash([2.5, 2.5]); if (!this.zones.some(z => Math.hypot(z.x - a, z.y - d) < z.r + 8)) { c.fill(); c.stroke(); } c.setLineDash([]); }
        this.mot(nom, a + dx, d + dy, f, '#141216', '#ffffffe6'); return; }
    }
    epingles(pris) { // les moments à vivre, avec l'image du lieu
      const c = this.c, g = []; if (!this.pins) return;
      for (const p of this.pins) { const [x, y] = this.ec(...lieux[p.l].p); if (x < -30 || y < -30 || x > this.w + 30 || y > this.h + 30) continue; const z = g.find(z => Math.hypot(z.x - x, z.y - y) < 46); if (z) z.p.push(p); else g.push({x, y, p: [p]}); }
      for (const z of g) { const a = z.p.find(p => !p.lu) || z.p[0], r = 24, fini = z.p.every(p => p.lu), n = z.p.filter(p => !p.lu).length, i = vignette(a.im);
        c.fillStyle = '#0006'; c.beginPath(); c.arc(z.x + 1, z.y + 4, r + 4, 0, 7); c.fill(); c.fillStyle = fini ? '#8b858d' : COUL2[a.v]; c.beginPath(); c.arc(z.x, z.y, r + 4, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(z.x, z.y, r + 1, 0, 7); c.fill();
        c.save(); c.beginPath(); c.arc(z.x, z.y, r - 1, 0, 7); c.clip(); if (i && i.complete && i.naturalWidth) { const h = i.naturalHeight; c.drawImage(i, (i.naturalWidth - h) / 2, 0, h, h, z.x - r, z.y - r, r * 2, r * 2); } else { c.fillStyle = COUL2[a.v]; c.fillRect(z.x - r, z.y - r, r * 2, r * 2); } if (fini) { c.fillStyle = '#ffffff90'; c.fillRect(z.x - r, z.y - r, r * 2, r * 2); } c.restore();
        if (n) { c.fillStyle = '#d0141f'; c.beginPath(); c.arc(z.x + 19, z.y - 19, 11, 0, 7); c.fill(); this.mot(n, z.x + 19, z.y - 18, '700 14px Barlow,Arial,sans-serif', '#fff'); }
        pris.push([z.x - r - 5, z.y - r - 9, z.x + r + 9, z.y + r + 5]); this.zones.push({x: z.x, y: z.y, r: r + 2, pins: z.p}); }
    }
    personnes(pris) {
      const c = this.c, t = this.t, G = []; this.zones = [];
      for (const p of this.gens) { const T = this.quand?.(p) ?? t; if (!p.p || p.b > T || (p.d && p.d + .8 < T)) continue; const o = place(p.p, p.d ? Math.min(T, p.d) : T, this.anime); G.push({p, ...o, mort: p.d && p.d <= T}); }
      for (const g of G) if (g.route) { const a = this.ec(...g.de), b = this.ec(g.x, g.y); c.strokeStyle = '#fff'; c.lineWidth = 5; c.setLineDash([]); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); c.strokeStyle = COUL[g.p.fam || g.p.niv]; c.lineWidth = 2.6; c.setLineDash([6, 5]); c.stroke(); c.setLineDash([]); }
      const grp = [];
      for (const g of G) { const [x, y] = this.ec(g.x, g.y); if (x < -40 || y < -40 || x > this.w + 40 || y > this.h + 40) continue; const z = grp.find(z => Math.hypot(z.x - x, z.y - y) < 30); if (z) z.g.push(g); else grp.push({x, y, g: [g]}); }
      const ordre = {O:0,P:1,M:1,R:1,A:2,B:3};
      for (const z of grp) { z.g.sort((a, b) => ordre[a.p.fam || a.p.niv] - ordre[b.p.fam || b.p.niv]);
        const n = z.g.length, r = n > 1 ? Math.min(23, 14 + n * .7) : 13; let a0 = -Math.PI / 2;
        c.fillStyle = '#0005'; c.beginPath(); c.arc(z.x + 1, z.y + 3, r + 2, 0, 7); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(z.x, z.y, r + 2, 0, 7); c.fill();
        for (const g of z.g) { c.fillStyle = COUL[g.p.fam || g.p.niv]; c.beginPath(); c.moveTo(z.x, z.y); c.arc(z.x, z.y, r, a0, a0 += 2 * Math.PI / n); c.fill(); }
        c.fillStyle = '#0d0c0f'; c.beginPath(); c.arc(z.x, z.y, r - 4.5, 0, 7); c.fill();
        const seul = n === 1, mort = z.g.some(g => g.mort);
        this.mot(seul ? (mort ? '✝' : z.g[0].p.n[0]) : n, z.x, z.y + 1, '700 ' + (seul ? 12 : 15) + 'px Barlow,Arial,sans-serif', mort ? '#ff5a64' : '#fff');
        pris.push([z.x - r - 2, z.y - r - 2, z.x + r + 2, z.y + r + 2]);
      }
      for (const z of grp) { const n = z.g.length, r = n > 1 ? Math.min(23, 14 + n * .7) : 13;
        if (n <= 3 && this.o.noms !== false && this.k > .9) z.g.forEach((g, i) => { const nm = g.p.court || g.p.n, f = '700 14px Barlow,Arial,sans-serif'; c.font = f; const wd = c.measureText(nm).width, x = z.x + r + 8, y = z.y + (i - (n - 1) / 2) * 17, R = [x - 2, y - 9, x + wd + 3, y + 9]; if (pris.some(p => p[0] < R[2] && p[2] > R[0] && p[1] < R[3] && p[3] > R[1])) return; pris.push(R); this.mot(nm, x, y, f, '#fff', '#0d0c0f', 'left'); });
        this.zones.push({x: z.x, y: z.y, r, gens: z.g.map(g => g.p), lieu: z.g[0].lieu}); }
    }
  }
  return {charger, Vue, lieu: id => lieux[id], niveaux: () => niv};
})();
