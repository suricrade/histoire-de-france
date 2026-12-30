// Les sons d'ambiance. Chaque fichier de sons/ est une boucle : il dure un peu plus que son tour,
// pour qu'on n'entende jamais la couture. Rien ne se télécharge tant que le son est coupé.
const Son = (() => {
  // nom : [durée d'un tour en secondes, volume]
  const TOUR = {feu: [15.7926, .5], pluie: [21.9093, .45], orage: [17.907, .6], riviere: [22.4254, .4], nuit: [20.0738, .35], oiseaux: [22.334, .4], mer: [21.4277, .45], vent: [14.588, .4], marteau: [14.5, .3], foule: [19.873, .35], gouttes: [22.4254, .4]};
  const LIEU = {frene: ['oiseaux', 'nuit'], maison: ['feu', 'feu'], lyon: ['foule', 'nuit'], atelier: ['marteau', 'feu'], bains: ['gouttes', 'gouttes'], villa: ['oiseaux', 'nuit'], rome: ['foule', 'nuit'], palais: ['oiseaux', 'nuit'], forum: ['foule', 'foule'], autel: ['foule', 'nuit'], quais: ['riviere', 'riviere'], vienna: ['riviere', 'riviere'], massilia: ['mer', 'mer'], jerusalem: ['foule', 'nuit'], changan: ['vent', 'vent'], camp: ['pluie', 'pluie'], nazareth: ['vent', 'nuit'], bethleem: ['vent', 'nuit'], foret: ['orage', 'orage'], tuilerie: ['nuit', 'nuit'], palatin: ['gouttes', 'nuit'], nola: ['oiseaux', 'nuit'], golfe: ['mer', 'mer'], champ: ['vent', 'vent'], autun: ['foule', 'nuit'], londres: ['foule', 'nuit'], langres: ['vent', 'nuit'], cachette: ['gouttes', 'gouttes'], pompei: ['foule', 'nuit'], jardins: ['oiseaux', 'nuit'], ephese: ['foule', 'nuit'], potiers: ['feu', 'feu'], mer: ['mer', 'mer']};
  // Quand le moment dit autre chose que son lieu
  const MOMENT = {'1b': 'feu', '1e': 'oiseaux', '1f': 'riviere', '2a': 'feu', '2c': 'riviere', '2d': 'mer', '3a': 'feu', '3e': 'vent', '5a': 'feu', '5c': 'pluie', '5d': 'riviere', '5e': 'pluie', '6a': 'vent', '6e': 'riviere', '7d': 'foule', '8c': 'feu', '8d': 'pluie', '9b': 'vent', '9d': 'vent', '10a': 'vent', '10b': 'foule', '10d': 'nuit'};
  let ctx, en = null, veut = null, actif = true, prets = false; const lus = {};
  const charge = n => lus[n] ||= fetch(`sons/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, ko) => ctx.decodeAudioData(b, ok, ko))).catch(() => { delete lus[n]; return null; });
  const eteint = v => { if (!v) return; const t = ctx.currentTime; v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value, t); v.g.gain.linearRampToValueAtTime(0, t + 1.2); v.s.stop(t + 1.3); };
  // À appeler depuis un toucher : sans ça, l'iPhone refuse de jouer
  async function joue(n) {
    veut = n; if (!actif || !n || !TOUR[n]) { eteint(en); en = null; return; }
    try {
      if (!ctx) { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      if (ctx.state !== 'running') ctx.resume(); if (en?.n === n) return;
      const b = await charge(n); if (!b || veut !== n || !actif || en?.n === n) return; eteint(en);
      const s = ctx.createBufferSource(), g = ctx.createGain(), [tour, vol] = TOUR[n]; s.buffer = b; s.loop = true; s.loopStart = .5; s.loopEnd = .5 + tour;
      g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(vol, ctx.currentTime + 1.8); s.connect(g).connect(ctx.destination); s.start(0, .5); en = {n, s, g};
      if (!prets) { prets = true; setTimeout(() => Object.keys(TOUR).forEach(k => fetch(`sons/${k}.mp3`).catch(() => {})), 4000); } // les garder pour le hors ligne
    } catch {}
  }
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : en && ctx.resume(); });
  return {joue, lieu: (k, nuit) => joue(LIEU[k]?.[+!!nuit] || null), moment: (s, nuit) => joue(MOMENT[s.id] || LIEU[s.d]?.[+!!nuit] || null), stop: () => joue(null), regle: v => { const n = veut; actif = v; if (v) joue(n); else { eteint(en); en = null; } }, etat: () => en?.n || null, noms: Object.keys(TOUR)};
})();
