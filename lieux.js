// Les images. Elles sont fabriquées à l'avance et rangées dans images/ :
// l-frene (un lieu), l-lyon-nuit (le même la nuit), s-1d-0 (un moment, à partir de telle page).
const Images = (() => {
  let liste = {};
  const noms = {frene: 'La ferme du Frêne', maison: 'Dans la maison', lyon: 'Une rue de Lugdunum', atelier: 'L’atelier des Faber', bains: 'Les bains', villa: 'La villa des Taurus', rome: 'Les rues de Rome', palais: 'Le palais d’Auguste', forum: 'Le forum de Rome', autel: 'L’autel des Trois Gaules', quais: 'Les quais de la Saône', vienna: 'Vienna', massilia: 'Massilia', jerusalem: 'Jérusalem', changan: 'Chang’an, en Chine', camp: 'Le camp de Vetera', nazareth: 'Nazareth', foret: 'Au-delà du Rhin', tuilerie: 'La terre rouge'};
  // Points à toucher, en pourcentage de l'image
  const points = {
    frene: [[50, 20, 'L’arbre', 'source'], [84, 36, 'La maison', 'maison'], [18, 47, 'Le grenier', 'manger'], [34, 78, 'Les cochons', 'porc'], [73, 77, 'L’eau', 'source'], [48, 62, 'Le banc du vieux', 'druide'], [14, 85, 'Les bêtes', 'chien'], [67, 60, 'Cheveux et habits', 'cheveux'], [92, 62, 'Être belle ici', 'beaute']],
    maison: [[51, 68, 'Le chaudron', 'manger'], [30, 63, 'Les paillasses', 'dormir'], [21, 34, 'Les jambons', 'porc'], [72, 38, 'Les bêtes', 'chien'], [76, 62, 'Le métier à tisser', 'cheveux'], [50, 88, 'La veillée', 'veillee'], [20, 73, 'À table', 'table'], [40, 54, 'La nuit à sept', 'intimite']],
    lyon: [[13, 55, 'Le comptoir', 'cuisine'], [61, 64, 'S’habiller', 'cheveux'], [55, 46, 'La lampe', 'lampe'], [80, 25, 'Vivre en étage', 'incendie'], [35, 78, 'La rue', 'routes'], [68, 38, 'La porte', 'bronze']]
  };
  const url = n => `images/${n}.webp?v=${liste[n]}`, balise = (n, sombre) => `<img src="${url(n)}" alt="" class="${sombre ? 'sombre' : ''}">`;
  const dedans = k => k === 'maison' || k === 'atelier' || k === 'bains';
  // L'image d'un lieu. Si l'heure ne colle pas, on assombrit le jour, et on ne montre jamais une nuit en plein jour.
  const lieu = (k, nuit, visite) => liste[`l-${k}-nuit`] && (nuit || visite && !liste['l-' + k]) ? balise(`l-${k}-nuit`) : liste['l-' + k] ? balise('l-' + k, nuit && !dedans(k)) : '';
  const moment = (s, p, nuit) => { for (let i = p; i >= 0; i--) if (liste[`s-${s.id}-${i}`]) return balise(`s-${s.id}-${i}`); return lieu(s.d, nuit); };
  return {noms, points, moment, lieu, visitable: k => !!(points[k] && lieu(k, false, true)), charge: l => { liste = l; }, toutes: () => Object.keys(liste).map(url)};
})();
