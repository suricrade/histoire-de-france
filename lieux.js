// Les images. Elles sont fabriquées à l'avance et rangées dans images/ :
// l-frene (un lieu), l-lyon-nuit (le même la nuit), s-1d-0 (un moment, à partir de telle page).
const Images = (() => {
  let liste = {};
  const noms = {frene: 'La ferme du Frêne', maison: 'Dans la maison', lyon: 'Une rue de Lugdunum', atelier: 'L’atelier des Faber', bains: 'Les bains', villa: 'La villa des Taurus', rome: 'Les rues de Rome', palais: 'Le palais d’Auguste', forum: 'Le forum de Rome', autel: 'L’autel des Trois Gaules', quais: 'Les quais de la Saône', vienna: 'Vienna', massilia: 'Massilia', jerusalem: 'Jérusalem', changan: 'Chang’an, en Chine', camp: 'Le camp de Vetera', nazareth: 'Nazareth', foret: 'Au-delà du Rhin', tuilerie: 'La terre rouge'};
  // Points à toucher, en pourcentage de l'image
  const points = {
    frene: [[50, 20, 'L’arbre', 'source'], [84, 36, 'La maison', 'maison'], [18, 47, 'Le grenier', 'manger'], [34, 78, 'Les cochons', 'porc'], [73, 77, 'L’eau', 'source'], [48, 62, 'Le banc du vieux', 'druide'], [14, 85, 'Les bêtes', 'chien'], [67, 60, 'Cheveux et habits', 'cheveux'], [92, 62, 'Être belle ici', 'beaute']],
    maison: [[51, 68, 'Le chaudron', 'manger'], [30, 63, 'Les paillasses', 'dormir'], [21, 34, 'Les jambons', 'porc'], [72, 38, 'Les bêtes', 'chien'], [76, 62, 'Le métier à tisser', 'cheveux'], [50, 88, 'La veillée', 'veillee'], [20, 73, 'À table', 'table'], [40, 54, 'La nuit à sept', 'intimite']],
    lyon: [[22, 63, 'Le comptoir', 'cuisine'], [30, 53, 'S’habiller', 'cheveux'], [64, 34, 'Vivre en étage', 'incendie'], [50, 85, 'La rue', 'routes'], [66, 56, 'Le mulet', 'chien'], [83, 70, 'Aller à l’eau', 'fontaine'], [8, 86, 'L’amphore', 'prix'], [92, 45, 'La maison d’en face', 'citoyen']],
    atelier: [[81, 78, 'Le creuset', 'bronze'], [73, 51, 'Les brûlures', 'medecin'], [92, 20, 'Le maître', 'citoyen'], [13, 45, 'Les lampes', 'lampe'], [42, 66, 'Les broches', 'cheveux'], [58, 44, 'La place de Philon', 'esclave'], [21, 25, 'La rue', 'prix']],
    nazareth: [[52, 74, 'La citerne', 'fontaine'], [80, 60, 'La maison', 'nazareth2'], [41, 36, 'La grotte', 'nazareth'], [68, 72, 'Un artisan', 'tekton'], [41, 85, 'Les enfants', 'enfants'], [77, 37, 'Le four', 'table'], [85, 78, 'L’âne', 'chien'], [61, 63, 'La prière', 'juifs']],
    villa: [[46, 75, 'Le bassin', 'villa'], [56, 55, 'Vitalis', 'beaute2'], [70, 60, 'Hilarus', 'ergastule'], [47, 60, 'La servante', 'esclave'], [25, 30, 'Les tuiles', 'tuile'], [86, 42, 'La salle à manger', 'banquet'], [15, 54, 'Le sol tiède', 'chauffage'], [55, 13, 'Les champs', 'impot']],
    autel: [[50, 60, 'L’autel', 'autel'], [12, 88, 'Les délégués', 'citoyen'], [30, 40, 'La colonne', 'auguste2'], [16, 48, 'La fête, en bas', 'danse'], [88, 52, 'Les anciens dieux', 'source']],
    palais: [[45, 65, 'Le lit', 'auguste'], [23, 73, 'Les tuniques', 'cheveux'], [86, 74, 'Les rouleaux', 'auguste2'], [75, 63, 'La lampe', 'lampe'], [53, 93, 'Le sol', 'chauffage']],
    rome: [[75, 71, 'Le comptoir', 'cuisine'], [54, 36, 'Les étages', 'incendie'], [28, 55, 'Le porteur', 'prix'], [19, 72, 'Être belle ici', 'beaute2'], [47, 88, 'L’eau', 'fontaine'], [38, 40, 'La ville géante', 'rome']],
    bains: [[48, 87, 'Le bassin', 'bains'], [56, 56, 'Presque nus', 'bains2'], [14, 61, 'Le racloir', 'hygiene'], [79, 62, 'Les corps', 'taille'], [88, 35, 'Les habits', 'cheveux'], [22, 75, 'La chaleur', 'chauffage'], [4, 70, 'Les huiles', 'maquillage']]
  };
  const url = n => `images/${n}.webp?v=${liste[n]}`, balise = (n, sombre) => `<img src="${url(n)}" alt="" class="${sombre ? 'sombre' : ''}">`;
  const dedans = k => k === 'maison' || k === 'atelier' || k === 'bains';
  // L'image d'un lieu. Si l'heure ne colle pas, on assombrit le jour, et on ne montre jamais une nuit en plein jour.
  const lieu = (k, nuit, visite) => liste[`l-${k}-nuit`] && (nuit || visite && !liste['l-' + k]) ? balise(`l-${k}-nuit`) : liste['l-' + k] ? balise('l-' + k, nuit && !dedans(k)) : '';
  const moment = (s, p, nuit) => { for (let i = p; i >= 0; i--) if (liste[`s-${s.id}-${i}`]) return balise(`s-${s.id}-${i}`); return lieu(s.d, nuit); };
  return {noms, points, moment, lieu, visitable: k => !!(points[k] && lieu(k, false, true)), charge: l => { liste = l; }, toutes: () => Object.keys(liste).map(url)};
})();
