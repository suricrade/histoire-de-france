# Les images

Fabriquées à l'avance (générateur Z-Image Turbo, connecteur « Huggingface MCP »), jamais dans l'appli. Quota gratuit : environ 7 par jour, il revient 24 h après la première image du jour.

Format : 1344 x 768. `python3 images.py source.png nom` puis `python3 batir.py`, et augmenter VERSION dans `sw.js`.
- `l-frene` : un lieu de jour. `l-frene-nuit` : la nuit. Un lieu n'est visitable que s'il a une image et des points dans `lieux.js`.
- `s-1d-0` : le moment 1d à partir de la page 0. `s-1d-2` prend le relais à la page 2.

## Contrôle avant publication (chaque image, en grand)
- Rien de moderne : gouttière, vitre, cheminée, tabouret de bar, lanterne, serrure, boucle de ceinture trop neuve, inscription.
- L'image dit la même chose que le texte : saison, heure, météo, nombre de gens, âge, objets. La maison du Frêne n'a ni fenêtre ni cheminée.
- Mains, visages, armes et animaux corrects. Un seul bouclier par soldat.
- Pas de nudité. Intimité et violence : suggérées.
- Décrire ce qu'on veut voir, pas ce qu'on refuse : le générateur dessine souvent ce qu'on lui interdit.

Début de chaque description : `Cinematic film still from a historical drama, 35mm, natural light.`

## Ordre
Règle : un lieu réel = son image à lui. Jamais Rome à la place de Marseille, ni Lyon à la place de Vienne.
Déjà faits : frene, maison, lyon (jour et nuit), atelier, nazareth, villa, autel, palais, rome, bains. Ratés à refaire : quais (cochon vivant dans le feu, robes modernes : montrer plutôt la barque, Nertomara et la rivière au soir, la fête au loin), forum (le générateur copie la Rome d'aujourd'hui et son monument de 1900 : décrire une place sans dire « Roman Forum »). Lampes : le générateur leur met un verre, montrer un pied de lampe nu.

1. Les lieux de l'histoire (ans 1 à 10), clé `d` des moments : palais (la maison simple d'Auguste sur le Palatin), rome (rue populaire, immeubles), autel (Condate : deux colonnes, victoires, procession), quais (Saône, soir), forum, bains, massilia (vieux port grec), jerusalem (le Temple d'Hérode, blanc et or), changan (terre battue, bois, dynastie Han), vienna (quai du Rhône, temple), camp (Vetera : bois, terre, pluie, tentes de cuir), foret, tuilerie.
2. Les lieux à visiter pour sentir l'époque : le marché, la taverne, la boulangerie, le forum de Lugdunum, les latrines publiques, l'école sous le portique, l'appartement en étage, le port aux amphores, le potier, la route et ses voyageurs, le champ à la moisson, la source sacrée, la nécropole au bord de la route, l'étable, le chantier d'aqueduc.
3. An 1, une image par moment, puis une par page. Ensuite an 2, an 3...

## Personnages (an 1 ; vieillir d'année en année), à recopier mot pour mot
- Cintugnatos : lean tall Gaulish farmer aged 31, long drooping straw-coloured moustache, shaved chin, shoulder-length straw hair, gaunt weathered face, brown and ochre checked wool tunic, grey wool trousers
- Litugena : Gaulish woman aged 28, dark auburn hair in two long braids, freckles, tired grey eyes, moss green wool dress pinned at the shoulders
- Carantos : stooped Gaulish old man aged 58, long white hair, huge white moustache, grey-blue wool cloak
- Divixta : Gaulish woman aged 53, grey hair under a rust-coloured headscarf, strong nose, dark brown wool dress
- Vindulos : handsome Gaulish man aged 19, very light blond hair, thin blond moustache, blue checked wool tunic
- Bellicus : Gaulish boy aged 9, messy straw hair, thin face, yellow-ochre wool tunic
- Matugenos : Gaulish toddler aged 2, blond curls, undyed wool tunic
- Nertomara : tall broad-shouldered Gaulish woman aged 20, muscular arms, thick chestnut braid, faded blue wool dress
- Lucius : Roman craftsman aged 22, short black hair, clean-shaven, burn scars on the left forearm, leather apron over an undyed tunic
- Prisca : young Roman woman aged 20, dark brown hair pinned in a bun, olive skin, terracotta red wool dress
- Philon : Greek man aged 36, curly black hair, short black beard, dark grey tunic
- Taurus : Gallo-Roman notable aged 36, short brown hair, clean-shaven fleshy face, white wool toga
- Vitalis : noblewoman aged 22, pale, light brown hair in an Augustan nodus hairstyle, dark green dress and cream mantle
- Severus : boy aged 3, brown fringe, white tunic
- Hilarus : thin man aged 30, cropped reddish hair, plain grey tunic
- Auguste : slight man aged 62, short grey-blond hair combed forward, joined eyebrows, clear light eyes, several layered tunics
- Livie : elegant woman aged 58, grey hair in a nodus hairstyle, plain cream stola
- Yeshoua : boy aged 5, dark curly hair, undyed wool tunic. Yosef : bearded man aged 35, stone dust on his hands. Maryam : woman aged about 20, dark hair under a plain blue-grey veil
