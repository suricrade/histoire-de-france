// Les images. Elles sont fabriquées à l'avance et rangées dans images/ :
// l-frene (un lieu), l-lyon-nuit (le même la nuit), s-1d-0 (un moment, à partir de telle page).
const Images = (() => {
  let liste = {};
  const noms = {frene: 'La ferme du Frêne', maison: 'Dans la maison', lyon: 'Une rue de Lugdunum', atelier: 'L’atelier des Faber', bains: 'Les bains', villa: 'La villa des Taurus', rome: 'Les rues de Rome', palais: 'Le palais d’Auguste', forum: 'Le forum de Rome', autel: 'L’autel des Trois Gaules', quais: 'Les quais de la Saône', vienna: 'Vienna', massilia: 'Massilia', jerusalem: 'Jérusalem', changan: 'Chang’an, en Chine', camp: 'Le camp de Vetera', nazareth: 'Nazareth', bethleem: 'Bethléem', foret: 'Au-delà du Rhin', tuilerie: 'La terre rouge', palatin: 'Le palais des empereurs', nola: 'Nola', golfe: 'La baie de Naples', champ: 'Un champ de bataille', autun: 'Augustodunum', londres: 'Londinium', langres: 'Au pays de Langres', cachette: 'La cachette', pompei: 'Pompéi', jardins: 'Les jardins de Lucullus', ephese: 'Éphèse', potiers: 'Les potiers du Tarn', mer: 'Au bord de la mer'};
  // Points à toucher : écrits dans atelier/decors.txt, un texte par chose visible
  let points = {};
  const url = n => `images/${n}.webp?v=${liste[n]}`, balise = (n, sombre) => `<img src="${url(n)}" alt="" class="${sombre ? 'sombre' : ''}">`;
  const dedans = k => k === 'maison' || k === 'atelier' || k === 'bains';
  // L'image d'un lieu. Si l'heure ne colle pas, on assombrit le jour, et on ne montre jamais une nuit en plein jour.
  const lieu = (k, nuit, visite) => liste[`l-${k}-nuit`] && (nuit || visite && !liste['l-' + k]) ? balise(`l-${k}-nuit`) : liste['l-' + k] ? balise('l-' + k, nuit && !dedans(k)) : '';
  const moment = (s, p, nuit) => { for (let i = p; i >= 0; i--) if (liste[`s-${s.id}-${i}`]) return balise(`s-${s.id}-${i}`); return lieu(s.d, nuit); };
  return {noms, point: k => points[k], moment, lieu, visitable: k => !!(points[k] && lieu(k, false, true)), charge: (l, p) => { liste = l; points = p; }, toutes: () => Object.keys(liste).map(url)};
})();
