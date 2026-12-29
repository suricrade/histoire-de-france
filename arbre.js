// L'arbre des familles : une grande feuille qu'on déplace, qu'on agrandit et qu'on réduit.
// familles : [{f, titre, texte, gens:[{id, pere, mere, co, html, fin}]}] ; seuls les gens déjà rencontrés sont donnés.
const Arbre = (() => {
  const W = 128, H = 132, COUPLE = 74, ECART = 22, ETAGE = 74, MARGE = 26, TETE = 92, GENS = ['Enfants', 'Parents', 'Grands-parents', 'Arrière-grands-parents', 'Les plus anciens', 'Encore plus anciens'];
  let cadre, feuille, blocs = {}, taille, x = 0, y = 0, z = 1, vu = '', cible = 'P';

  function famille({f, titre, texte, gens}) {
    const par = Object.fromEntries(gens.map(p => [p.id, p])), mis = new Set(), cartes = [], traits = [], mots = [];
    const lie = p => par[p.co] || par[p.pere] || par[p.mere] || gens.some(e => e.pere === p.id || e.mere === p.id);
    const unite = p => { mis.add(p.id); const c = par[p.co] && !mis.has(p.co) ? par[p.co] : null; if (c) mis.add(c.id);
      const e = gens.filter(q => !mis.has(q.id) && [q.pere, q.mere].some(i => i === p.id || c && i === c.id)).map(unite), lc = c ? 2 * W + COUPLE : W, le = e.reduce((s, u) => s + u.l, 0) + ECART * Math.max(0, e.length - 1);
      return {p, c, e, lc, le, l: Math.max(lc, le), h: 1 + Math.max(0, ...e.map(u => u.h))}; };
    // on part des plus anciens ; quelqu'un entré par mariage se range à côté de son conjoint
    const debut = gens.filter(p => lie(p) && !par[p.pere] && !par[p.mere] && !(par[p.co] && (par[par[p.co].pere] || par[par[p.co].mere])));
    const racines = debut.map(p => mis.has(p.id) ? null : unite(p)).filter(Boolean), seuls = gens.filter(p => !mis.has(p.id));
    const etages = Math.max(0, ...racines.map(u => u.h)), larg = racines.reduce((s, u) => s + u.l, 0) + ECART * Math.max(0, racines.length - 1), ls = seuls.length * (W + ECART) - ECART;
    const l = Math.max(larg, ls, 2 * W + COUPLE) + 2 * MARGE, pas = H + ETAGE, haut = n => TETE + 34 + n * pas;
    const pose = (u, gx, n) => { const m = gx + u.l / 2, t = haut(n), xp = m - u.lc / 2; cartes.push([u.p, xp, t]); if (u.c) { cartes.push([u.c, xp + W + COUPLE, t]); traits.push(`M${xp + W} ${t + H / 2}h${COUPLE}`); mots.push([m, t + H / 2]); }
      if (!u.e.length) return xp + W / 2; const bus = t + H + ETAGE / 2 - 12; let cx = m - u.le / 2; const tetes = u.e.map(e => { const a = pose(e, cx, n + 1); cx += e.l + ECART; return a; });
      traits.push(`M${m} ${t + (u.c ? H / 2 : H)}V${bus}M${Math.min(m, ...tetes)} ${bus}H${Math.max(m, ...tetes)}` + tetes.map(a => `M${a} ${bus}V${haut(n + 1)}`).join('')); return xp + W / 2; };
    let gx = (l - larg) / 2; racines.forEach(u => { pose(u, gx, 0); gx += u.l + ECART; });
    let bas = etages ? haut(etages - 1) + H : TETE; const ys = bas + 62;
    if (seuls.length) { seuls.forEach((p, i) => cartes.push([p, (l - ls) / 2 + i * (W + ECART), ys])); bas = ys + H; }
    const bandes = etages > 1 ? Array.from({length: etages}, (_, n) => `<p class="a-gen" style="top:${n ? haut(n) - ETAGE + 1 : haut(n) - 29}px">${GENS[etages - 1 - n]}</p>`).join('') : '';
    return {f, l, h: bas + MARGE, html: `<h3>${titre}</h3><p class="a-texte">${texte}</p>${bandes}<svg width="${l}" height="${bas}" aria-hidden="true"><path d="${traits.join('')}"/></svg>${mots.map(m => `<span class="a-lien" style="left:${m[0]}px;top:${m[1]}px">mariés</span>`).join('')}${seuls.length ? `<p class="a-autour" style="top:${ys - 34}px">Près d’eux, mais pas de la famille</p>` : ''}${cartes.map(([p, a, b]) => `<button data-p="${p.id}" class="a-pers ${p.fin || ''}" style="left:${a}px;top:${b}px">${p.html}</button>`).join('')}`};
  }
  const hauteur = () => cadre.clientHeight - 60; // la barre de boutons occupe le bas
  const applique = () => { const w = cadre.clientWidth, h = hauteur(), L = taille[0] * z, T = taille[1] * z, tient = (v, c, t) => t <= c ? (c - t) / 2 : Math.min(c * .3, Math.max(c * .7 - t, v));
    x = tient(x, w, L); y = tient(y, h, T); feuille.style.transform = `translate(${x}px,${y}px) scale(${z})`; };
  const mini = () => Math.min(cadre.clientWidth / taille[0], hauteur() / taille[1], 1) * .94;
  function zoome(k, cx = cadre.clientWidth / 2, cy = hauteur() / 2) { const n = Math.min(2.2, Math.max(mini(), z * k)); x = cx - (cx - x) * n / z; y = cy - (cy - y) * n / z; z = n; applique(); }
  const doux = f => { feuille.classList.add('doux'); f(); setTimeout(() => feuille.classList.remove('doux'), 350); };
  function va(f) { cible = f; const b = blocs[f] || {x: 0, y: 0, l: taille[0], h: taille[1]}, w = cadre.clientWidth, h = hauteur(); z = f === 'tout' ? mini() : Math.min((w - 16) / b.l, (h - 16) / b.h, 1.3); x = (w - b.l * z) / 2 - b.x * z; y = Math.max(8, (h - b.h * z) / 2) - b.y * z; applique(); }
  function gestes() {
    const P = new Map(); let bouge = 0, av;
    const pos = e => { const r = cadre.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, etat = () => { const v = [...P.values()], [a, b] = v; return b ? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1])] : a ? [a[0], a[1], 0] : null; };
    cadre.addEventListener('pointerdown', e => { if (e.target.closest('.a-outils')) return; if (!P.size) bouge = 0; P.set(e.pointerId, pos(e)); av = etat(); });
    cadre.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, pos(e)); const n = etat(); bouge += Math.hypot(n[0] - av[0], n[1] - av[1]) + Math.abs(n[2] - av[2]);
      if (bouge > 8) { try { cadre.setPointerCapture(e.pointerId); } catch {} x += n[0] - av[0]; y += n[1] - av[1]; if (n[2] && av[2]) zoome(n[2] / av[2], n[0], n[1]); else applique(); } av = n; });
    const fin = e => { P.delete(e.pointerId); av = etat(); }; ['pointerup', 'pointercancel'].forEach(t => cadre.addEventListener(t, fin)); cadre.addEventListener('pointerleave', e => { if (bouge <= 8) fin(e); });
    cadre.addEventListener('click', e => { if (bouge > 8 && !e.target.closest('.a-outils')) { e.stopPropagation(); e.preventDefault(); } bouge = 0; }, true);
    cadre.addEventListener('wheel', e => { e.preventDefault(); const [a, b] = pos(e); zoome(Math.exp(-e.deltaY * .0016), a, b); }, {passive: false});
    // au clavier, la feuille suit la personne choisie
    cadre.addEventListener('focusin', e => { cadre.scrollTo(0, 0); const b = e.target; if (!b.matches('.a-pers:focus-visible')) return; const c = blocs[b.parentNode.dataset.f]; x = cadre.clientWidth / 2 - (c.x + b.offsetLeft + W / 2) * z; y = hauteur() / 2 - (c.y + b.offsetTop + H / 2) * z; applique(); });
    cadre.addEventListener('click', e => { const b = e.target.closest('.a-outils button'); if (b) doux(() => b.dataset.va ? va(b.dataset.va) : zoome(+b.dataset.zoom)); });
    new ResizeObserver(() => { if (cadre.clientWidth && taille) va(cible); }).observe(cadre);
  }
  return {montre(el, familles) {
    const cle = JSON.stringify(familles); if (el === cadre && cle === vu && el.contains(feuille)) return applique(); vu = cle; cadre = el;
    const F = familles.map(famille), large = innerWidth > innerHeight * 1.2; let cx = 0, cy = 0; const max = Math.max(...F.map(b => b.l)); blocs = {};
    F.forEach(b => { blocs[b.f] = b; b.x = large ? cx : (max - b.l) / 2; b.y = large ? 0 : cy; cx += b.l + 40; cy += b.h + 40; }); taille = large ? [cx - 40, Math.max(...F.map(b => b.h))] : [max, cy - 40];
    el.innerHTML = `<div class="a-feuille" style="width:${taille[0]}px;height:${taille[1]}px">${F.map(b => `<section data-f="${b.f}" style="--c:var(--${b.f});left:${b.x}px;top:${b.y}px;width:${b.l}px;height:${b.h}px">${b.html}</section>`).join('')}</div><div class="a-outils"><div>${familles.length > 1 ? '<button data-va="tout">Tout</button>' : ''}${familles.map(b => `<button data-va="${b.f}" style="--c:var(--${b.f})">${b.titre.replace(/^(Ceux du|Les) /, '')}</button>`).join('')}</div><button data-zoom="1.4" aria-label="Agrandir">+</button><button data-zoom=".7" aria-label="Réduire">−</button></div>`;
    feuille = el.firstChild; if (!el.dataset.pret) { el.dataset.pret = 1; gestes(); }
    if (!blocs[cible] && cible !== 'tout') cible = F[0].f; if (el.clientWidth) va(cible);
  }};
})();
