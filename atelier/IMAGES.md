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
- Décrire ce qu'on veut voir, pas ce qu'on refuse : le générateur dessine souvent ce qu'on lui interdit.

Début de chaque description : `Cinematic film still from a historical drama, 35mm, natural light.`

## Ordre
Règle : un lieu réel = son image à lui. Jamais Rome à la place de Marseille, ni Lyon à la place de Vienne.
Déjà faits : frene, maison, lyon (jour et nuit), atelier, nazareth, villa, autel, palais, rome, bains. Ratés à refaire : quais (cochon vivant dans le feu, robes modernes : montrer plutôt la barque, Nertomara et la rivière au soir, la fête au loin), forum (le générateur copie la Rome d'aujourd'hui et son monument de 1900 : décrire une place sans dire « Roman Forum »). Lampes : le générateur leur met un verre, montrer un pied de lampe nu.

1. Les lieux de l'histoire (ans 1 à 10), clé `d` des moments : palais (la maison simple d'Auguste sur le Palatin), rome (rue populaire, immeubles), autel (Condate : deux colonnes, victoires, procession), quais (Saône, soir), forum, bains, massilia (vieux port grec), jerusalem (le Temple d'Hérode, blanc et or), changan (terre battue, bois, dynastie Han), vienna (quai du Rhône, temple), camp (Vetera : bois, terre, pluie, tentes de cuir), foret, tuilerie.
2. Les lieux à visiter pour sentir l'époque : le marché, la taverne, la boulangerie, le forum de Lugdunum, les latrines publiques, l'école sous le portique, l'appartement en étage, le port aux amphores, le potier, la route et ses voyageurs, le champ à la moisson, la source sacrée, la nécropole au bord de la route, l'étable, le chantier d'aqueduc.
3. An 1, une image par moment, puis une par page. Ensuite an 2, an 3...

## Descriptions prêtes, dans cet ordre (relues sur le texte des moments)
Chacune commence par la phrase de début habituelle. Une image réussie : retirer sa ligne d'ici.
- `l-frene` (À REFAIRE EN PREMIER : l'arbre actuel a des feuilles de chêne. Garder l'ancienne image si l'arbre n'est pas clairement un frêne) : A poor Gaulish farmyard in early spring, overcast sky. In the centre stands one enormous ancient European ash tree (Fraxinus excelsior): very thick pale grey trunk with deep vertical ridges, tall ascending branches, airy light canopy of feathery pinnate leaves made of many small narrow pointed leaflets. A simple wooden bench against the trunk. On the right a low rectangular farmhouse with walls of dried earth and timber posts, one dark doorway, a steep thatched roof coming down low, thin smoke seeping through the thatch. On the left a small wooden granary with a thatched roof raised on four posts, with a ladder. Two small dark hairy pigs and three brown hens in the mud, a round stone well, a woven wicker fence in the foreground, a field and a forest behind.
- `s-1a-0` (le moment 1a est en mars : le frêne n'a pas encore de feuilles, le champ est labouré, il y a de la boue) : same farmyard as `l-frene`, but in early March: the enormous ash tree is completely bare, grey branches with small black buds, ploughed brown field, mud, cold pale light.
- `l-quais` (il lit l'an 1) : Dusk in August on a wide calm river in ancient Gaul. In the foreground a simple flat-bottomed wooden ferry boat is moored on a grassy muddy bank; a tall broad-shouldered Gaulish woman aged 20, muscular arms, thick chestnut braid, faded blue wool dress, stands in the boat holding a long wooden pole. On the bank a handsome Gaulish man aged 19, very light blond hair, thin blond moustache, blue checked wool tunic, looks at her. Willow trees, reeds. Far away on the opposite hill, small distant bonfires of a festival glow orange under a deep blue and pink sky, reflected in the water.
- `l-massilia` : The harbour of an ancient Greek colony on the Mediterranean, August, bright noon sun. A narrow natural inlet with turquoise water between dry limestone hills with pines. Wooden Roman merchant ships with one square sail and a curved stern, rowing boats, stone quay with rows of clay amphorae, dockworkers in short undyed tunics unloading baskets of fish. Behind, small white houses with terracotta tile roofs climb the hill, and a Greek temple with columns stands on top.
- `l-changan` : Capital of Han dynasty China, autumn morning. A very wide straight avenue of beaten earth, high walls of rammed yellow earth, a wooden gate tower with dark red pillars and grey tile roofs, a covered horse chariot with one large parasol, clerks in long dark robes with small black caps carrying bundles of bamboo slips tied with string, peasants in short hemp jackets, ginkgo trees turning yellow. (Aucune écriture, pas de lanternes rouges, pas de pagode.)
- `l-vienna` : A quay on a wide grey river in Roman Gaul, October, thin rain and fog. Barges loaded with clay amphorae, porters in hooded wool cloaks, wet stone steps, green hills behind, terracotta roofs, and a Roman temple with Corinthian columns above the houses. An old woman sells chestnuts from a basket.
- `l-jerusalem` : Jerusalem in the first century, spring morning, seen from a rocky hillside opposite the city. The immense Temple built by Herod: a vast rectangular platform with huge pale stone retaining walls, long colonnaded porticoes around the edge, in the centre a tall white marble sanctuary with a flat roof and gold plates shining, a column of smoke rising in front of it. Dense flat-roofed stone houses. In the foreground a dusty path with Jewish pilgrims seen from behind, wool tunics, mantles, headscarves, donkeys. (Pas de coupole.)
- `l-camp` : A huge Roman legionary camp built entirely of timber on the bank of a wide grey river, cold November light, mud and drizzle. A straight muddy street between long wooden barracks, a rampart of earth and logs with a wooden gate tower, rows of leather tents, soldiers in mail shirts and hobnailed boots carrying firewood, a mule. Across the water, an endless dark forest.
- `l-foret` : A dense old forest in northern Germany in September under heavy rain and wind. A narrow muddy track between a wooded slope and a marsh, broken branches, an overturned wooden cart, abandoned oval shields in the mud, mist between the trunks. Nobody in sight. Dark green and grey.
- `l-tuilerie-nuit` : A Roman tile works in a forest clearing at night after a storm, an almost full moon coming out of the clouds. Wet red clay pit with a collapsed side, a fallen oak with its roots in the air, long rows of flat red roof tiles drying under a low wooden shed, a brick kiln glowing orange, one torch stuck in the ground, three thin workers in ragged tunics seen from behind.
- `l-forum` : A crowded paved square of an ancient imperial capital in summer, year 9 AD, all buildings intact and new. White marble temples with painted pediments and wide steps, a long two-storey arcaded basilica, bronze statues on plinths, a speaker's platform. Two groups of men in white togas stand apart, one small and one large. Hot light, dust. (Ne pas écrire « Roman Forum ».)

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
