# Les images

Fabriquées à l'avance (générateur Z-Image Turbo, connecteur « Huggingface MCP »), jamais dans l'appli. Quota gratuit : environ 7 par jour, il revient 24 h après la première image du jour.

Format : 1344 x 768. `python3 images.py source.png nom` puis `python3 batir.py`, et augmenter VERSION dans `sw.js`.
- `l-frene` : un lieu de jour. `l-frene-nuit` : la nuit. Un lieu n'est visitable que s'il a une image et des points dans `decors.txt` (voir « Décors » dans REGLES.md). Une image de lieu refaite = ses points à replacer, avec `voir_points.py`.
- `s-1d-0` : le moment 1d à partir de la page 0. `s-1d-2` prend le relais à la page 2.

## Contrôle avant publication (chaque image, en grand)
- Rien de moderne : gouttière, vitre, cheminée, tabouret de bar, lanterne, serrure, boucle de ceinture trop neuve, inscription.
- L'image dit la même chose que le texte : saison, heure, météo, nombre de gens, âge, objets. La maison du Frêne n'a ni fenêtre ni cheminée.
- Mains, visages, armes et animaux corrects. Un seul bouclier par soldat.
- Pas de nudité. Intimité et violence : suggérées.
- Zoomer sur le fond et sur le sol : on y a trouvé une maison moderne, un pont, une trace de pneu (« cart ruts » donne des pneus : écrire « smooth mud »).
- Décrire ce qu'on veut voir, pas ce qu'on refuse : le générateur dessine souvent ce qu'on lui interdit.

Début de chaque description : `Cinematic film still from a historical drama, 35mm, natural light.`

## Ordre
Règle : un lieu réel = son image à lui. Jamais Rome à la place de Marseille, ni Lyon à la place de Vienne.
Déjà faits : frene, maison, lyon (jour et nuit), atelier, nazareth, villa, autel, palais, rome, bains, quais, et le moment s-1a-0 (la ferme en mars, frêne nu). Raté à refaire : forum (le générateur copie la Rome d'aujourd'hui et son monument de 1900 : décrire une place sans dire « Roman Forum »). Lampes : le générateur leur met un verre, montrer un pied de lampe nu.

1. Les lieux de l'histoire (ans 1 à 10), clé `d` des moments : palais (la maison simple d'Auguste sur le Palatin), rome (rue populaire, immeubles), autel (Condate : deux colonnes, victoires, procession), quais (Saône, soir), forum, bains, massilia (vieux port grec), jerusalem (le Temple d'Hérode, blanc et or), changan (terre battue, bois, dynastie Han), vienna (quai du Rhône, temple), camp (Vetera : bois, terre, pluie, tentes de cuir), foret, tuilerie.
2. Les lieux à visiter pour sentir l'époque : le marché, la taverne, la boulangerie, le forum de Lugdunum, les latrines publiques, l'école sous le portique, l'appartement en étage, le port aux amphores, le potier, la route et ses voyageurs, le champ à la moisson, la source sacrée, la nécropole au bord de la route, l'étable, le chantier d'aqueduc.
3. An 1, une image par moment, puis une par page. Ensuite an 2, an 3...

## Descriptions prêtes, dans cet ordre (relues sur le texte des moments)
Chacune commence par la phrase de début habituelle. Une image réussie : retirer sa ligne d'ici.
- `l-frene` (l'arbre actuel a des feuilles de chêne. 3 essais ratés le 29 décembre : le générateur ne sait pas dessiner les feuilles du frêne. Reprendre la description de `s-1a-0`, qui marche bien, en plein été et de TRÈS loin, pour qu'on ne distingue plus les feuilles. À tenter une fois, pas en premier) : same farmyard as `s-1a-0`, seen from far away across the field in summer, the ash tree a tall light airy dome of foliage, rough split-log bench against the trunk, low thatched farmhouse on the right, granary on four posts on the left, round fieldstone well in front of the house.
- `s-1a-0`, description qui a marché (déjà en ligne) : one gigantic old ash tree, completely bare in winter, bare grey twigs curving upwards at the tips ; steep thatched roof coming down low, thin haze of smoke seeping through the thatch ; granary raised high on four posts ; well with a low round wall of rough fieldstones.
- `l-massilia` (1 essai raté : village grec d'aujourd'hui, balcons, voiliers, voile en triangle) : A busy ancient Roman era trading harbour in a narrow rocky inlet, bright noon sun, turquoise water. Along a quay of huge squared limestone blocks, three big round-hulled ancient Roman merchant ships of dark tarred wood, each with a high curved swan-neck stern and one thick mast with a broad rectangular square sail furled on a horizontal yard. Rows of clay amphorae on the quay, dockworkers in short undyed wool tunics carrying amphorae on their shoulders, wicker baskets of fish. Behind the quay a dense ancient city of low stone and mud-plaster buildings with small dark openings and terracotta tile roofs, long stone warehouses with arches, city wall with square towers, and a painted Greek temple with columns on the hill. Dry white limestone hills with pines.
- `l-changan` : Capital of Han dynasty China, autumn morning. A very wide straight avenue of beaten earth, high walls of rammed yellow earth, a wooden gate tower with dark red pillars and grey tile roofs, a covered horse chariot with one large parasol, clerks in long dark robes with small black caps carrying bundles of bamboo slips tied with string, peasants in short hemp jackets, ginkgo trees turning yellow. (Aucune écriture, pas de lanternes rouges, pas de pagode.)
- `l-vienna` : A quay on a wide grey river in Roman Gaul, October, thin rain and fog. Barges loaded with clay amphorae, porters in hooded wool cloaks, wet stone steps, green hills behind, terracotta roofs, and a Roman temple with Corinthian columns above the houses. An old woman sells chestnuts from a basket.
- `l-jerusalem` : Jerusalem in the first century, spring morning, seen from a rocky hillside opposite the city. The immense Temple built by Herod: a vast rectangular platform with huge pale stone retaining walls, long colonnaded porticoes around the edge, in the centre a tall white marble sanctuary with a flat roof and gold plates shining, a column of smoke rising in front of it. Dense flat-roofed stone houses. In the foreground a dusty path with Jewish pilgrims seen from behind, wool tunics, mantles, headscarves, donkeys. (Pas de coupole.)
- `l-camp` : A huge Roman legionary camp built entirely of timber on the bank of a wide grey river, cold November light, mud and drizzle. A straight muddy street between long wooden barracks, a rampart of earth and logs with a wooden gate tower, rows of leather tents, soldiers in mail shirts and hobnailed boots carrying firewood, a mule. Across the water, an endless dark forest.
- `l-foret` : A dense old forest in northern Germany in September under heavy rain and wind. A narrow muddy track between a wooded slope and a marsh, broken branches, an overturned wooden cart, abandoned oval shields in the mud, mist between the trunks. Nobody in sight. Dark green and grey.
- `l-tuilerie-nuit` : A Roman tile works in a forest clearing at night after a storm, an almost full moon coming out of the clouds. Wet red clay pit with a collapsed side, a fallen oak with its roots in the air, long rows of flat red roof tiles drying under a low wooden shed, a brick kiln glowing orange, one torch stuck in the ground, three thin workers in ragged tunics seen from behind.
- `l-forum` : A crowded paved square of an ancient imperial capital in summer, year 9 AD, all buildings intact and new. White marble temples with painted pediments and wide steps, a long two-storey arcaded basilica, bronze statues on plinths, a speaker's platform. Two groups of men in white togas stand apart, one small and one large. Hot light, dust. (Ne pas écrire « Roman Forum ».)

### Lieux des ans 11 à 100, encore sans image (après ceux du dessus, dans cet ordre)
- `l-bethleem` (à faire EN PREMIER : c'est la première image de l'histoire) : The lower part of a poor stone village house in Judea at night, two thousand years ago, half carved into pale limestone. One small clay oil lamp glowing in a niche of the rock wall. A heavy feeding trough cut from a single block of stone, filled with straw and a folded brown wool cloak. A grey donkey and two goats resting on clean straw, stone steps going up to a wooden door. Warm lamplight, deep shadows. Nobody in sight.
- `l-champ` : A wide barley field in Roman Gaul in summer after an ancient battle, trampled ears, broken hunting spears and wooden pitchforks on the ground, a round wicker basket, a dark line of trees and a low hill behind, thin smoke far away. Nobody in sight.
- `l-palatin` : A long corridor in the palace of the Roman emperors, tall marble columns, painted red and black walls, mosaic floor, a heavy curtain across a balcony moving in the wind, an oil lamp on a bronze stand. Nobody in sight.
- `l-pompei` : A narrow paved street of Pompeii in the first century, all buildings intact and lived in, raised stepping stones, painted shop fronts with a masonry food counter, red painted letters avoided, people in short tunics seen from behind, a tall green mountain covered with vines behind the roofs.
- `l-cachette` : A small underground room dug in earth and stone, a ladder coming down from a trapdoor, one oil lamp, a low bed with wool blankets, a few papyrus rolls, a small wooden toy. Nobody in sight.
- `l-golfe` : A calm bay near Naples on a clear starry night in the first century, a small elegant Roman galley with oars, a villa with columns on the shore, torches on the beach. Clear sky.
- `l-londres` : A small brand-new Roman trading town of wood and clay houses on the bank of a wide grey river, straight muddy street, boats, barrels, stormy light. No walls around the town.
- `l-jardins` : A magnificent terraced garden on a hill in first-century Rome, plane trees in rows, marble statues, long water basins, autumn light, the city roofs far below.
- `l-ephese` : A street of silversmith workshops in the Greek city of Ephesus in the first century, colonnade, small silver temple models on stalls, a huge open-air theatre on the hillside behind.
- `l-potiers` : A first-century potters' village by a river in a green valley of southern Gaul, a very large brick kiln with smoke, wooden racks full of shiny red bowls, people with clay on their hands.
- `l-mer` : A wide empty beach with dunes seen from above, calm sea, a few wooden Roman boats pulled up on the sand, pale morning light. No modern objects, no people in front.
- `l-autun` : A rich Roman city in Gaul, a wide paved street with colonnades, a school portico with students in tunics seen from behind, a stone gate with two arches, green hills.
- `l-nola` : A simple bedroom in a Roman country villa in Campania, a low bed, a bronze mirror on a small table, shutters half open on fig trees in August light. Nobody in sight.
- `l-langres` : A high windy plateau in eastern Gaul, a burnt country villa with blackened walls and fallen tiles, grey sky, bare trees.
Chaque nouvelle image demande ses 8 points dans `decors.txt`, et la version nuit seulement si un moment se passe la nuit.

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
