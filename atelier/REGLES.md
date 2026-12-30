# Règles d'écriture (demandes de l'auteur du projet)
## À relire en premier avant d'écrire une suite (demande du 29 décembre)
Le niveau à tenir est celui de l'an 1. L'auteur du projet veut un travail intelligent, bien renseigné, une belle narration, et être surpris.

**Époques denses**
- Quand il se passe mille choses, on ralentit et on raconte en détail, par les familles, pas par des résumés. Repères : fin de Rome et premiers rois francs (vers 400-511), peste noire et guerre de Cent Ans (1337-1453), guerres de Religion (1562-1598), Louis XIV, Révolution et Napoléon (1789-1815), 1914-1945.
- « Un siècle = une semaine » est une moyenne : les siècles calmes prêtent leur place aux siècles pleins. Dans ces époques, on peut avancer mois par mois.
- Un grand événement se vit depuis au moins deux familles qui n'en voient pas la même chose (celle qui en profite, celle qui le paie). La grande date arrive comme elle arrivait aux gens : en retard, déformée, ou en plein visage.

**Surprendre, en restant réel**
- Ce qui arrivait vraiment aux gens de l'époque arrive aux familles : procès, dette, enlèvement, vocation, exil, héritage, métier perdu, fortune, conversion, amour interdit, erreur judiciaire. Partir d'un cas réel documenté, et dire dans « Ce qui est vrai » de quoi on s'est inspiré.
- Une surprise se prépare : au moins deux détails posés avant, qu'on ne remarque pas sur le moment et qui deviennent évidents après. Jamais un hasard qui arrange l'auteur.
- Varier : une surprise peut être heureuse, drôle ou minuscule. La fréquence des malheurs reste celle de l'époque.
- Un objet, une phrase ou un secret peut traverser les siècles et changer de sens d'une famille à l'autre.

**Croiser de vraies personnes**
- Les familles ont de vrais liens avec des gens réels, comme le grand-père de Taurus avec César : servir, soigner, vendre, héberger, plaider, se battre à côté, devoir de l'argent, être trahi.
- Contrôle pour chaque lien : la personne réelle était-elle là, à cette date ? Son rang permet-il cette rencontre ? Ce qu'elle dit et fait est-il compatible avec ce qu'on sait d'elle ? Le lien ne change jamais l'histoire connue : les familles n'inventent rien de célèbre et ne sauvent personne de célèbre.
- Peu de grands liens, mais qui durent et ont des conséquences sur plusieurs générations. Préférer souvent un personnage d'argent ou de bronze à une star. « Ce qui est vrai » dit toujours que le lien est inventé.

**Avant d'écrire chaque période**
1. Se documenter : sources de l'époque, travaux d'historiens, cas de gens ordinaires. Noter ce qui est sûr, discuté, inconnu.
2. Contexte : prix, droit, religion, langue, météo, guerre, maladies, ce que chaque famille peut savoir ou non.
3. Plan des trois familles : ce que chacun veut, ce qu'il risque, qui il croise de réel, la surprise et ses indices, où en sont les fils laissés ouverts.
4. Chercher la première idée évidente, et se demander s'il y en a une meilleure.
5. Écrire, puis faire la relecture obligatoire plus bas.

## Pas de flashback (demande du 30 décembre)
- Tout se raconte au présent, dans l'ordre. Jamais une scène du passé vécue comme si on y était : ça perd le lecteur.
- Le contexte, les rappels en une ou deux phrases et les vieux qui reparlent d'autrefois (César, la guerre) sont au contraire très appréciés, tant qu'on reste avec eux aujourd'hui.
- Un événement important oublié s'ajoute à sa place, à sa date. On peut revenir à une année passée dans l'appli.
- Quand quelqu'un de célèbre porte un nom d'époque (Yeshoua, Maryam), dire tout de suite et clairement qui c'est.

## Prologue et « Avant Jésus »
- `recit-01-0.txt` : le prologue, entrée `=-5`, identifiants `0a` à `0h`. Il se lit avant l'an 1.
- `avant.txt` : longs textes facultatifs, hors de l'histoire (`@id|période|titre|accroche`, ou `@id|P, M ou R|période|titre|accroche` pour une famille ; `## ` pour un intertitre). Rien n'y dévoile la suite.
- Dans `persos-01.txt` et `corps-01.txt`, le moment `avant` décrit quelqu'un pendant le prologue seulement.

## Règles générales
- **Objectif de lecture : un siècle = une semaine, tout jusqu'à 2027 en une vingtaine de semaines, en lisant beaucoup chaque jour.** Lecteur mesuré : 9 600 mots (l'an 1) en 5 heures, fiches comprises, soit environ 2 000 mots par heure. Un siècle doit donc tenir en 30 000 à 40 000 mots, version courte comprise. Les années importantes sont racontées en détail, les autres en passages plus courts, mais aucune famille ne disparaît entre deux.
- Chaque moment (sauf l'an 1) a une version courte dans `courts.txt` : même histoire, 130 à 260 mots, affichée par défaut. Si le récit entier change, la version courte change aussi, et inversement.
- Le quiz de chaque année finit par une « finale » du niveau des jeux télé : des « Qui suis-je ? » à quatre indices (I) et un intrus à éviter (C). Tout doit pouvoir se savoir grâce à l'appli.
- Un chapitre = un siècle, raconté année par année, plein de vie quotidienne : manger, dormir, se laver, se soigner, se rencontrer, s'aimer, jouer, travailler, croire.
- Le mode Histoire ne dévoile jamais la suite. Le menu, lui, dit tout.
- Pas de drame obligatoire. Les malheurs arrivent à la fréquence où ils arrivaient à l'époque : des années calmes, heureuses ou banales sont bienvenues, et une époque sans drame n'en a pas.
- Rien n'est adouci, mais rien n'est ajouté pour choquer. Surprendre, oui ; accabler, non.
- Les légendes et le surnaturel sont permis. « Ce qui est vrai » dit ce qui est attesté, légendaire ou inventé.
- Trois familles, trois classes, une lignée continue jusqu'en 2027. Elles se croisent et bougent de façon crédible.
- Faire réfléchir aux inégalités et aux systèmes politiques par les situations, sans donner la leçon.
- Un passé non rattrapé se retrouve en résumé sur la fiche de chaque personnage (lignes `R:`).
- Tout doit être dit dans l'appli : un mot obscur a sa fiche dans `fiches.txt`.
- Drapeaux et images historiques : jamais redessinés. On prend la vraie image (Wikimedia Commons), avec auteur et licence dans `credits.txt`, et on dit si c'est une pièce authentique, exact ou une reconstitution. Rien de connu = pas d'image.

## Dates et petits événements
- Date connue : exacte, et vérifiée avant publication. L'âge se recalcule à chaque scène. Il n'y a pas d'an 0 : un homme né en 42 av. J.-C. a 42 ans fin de l'an 1, et 41 ans avant son anniversaire.
- Seule la période est connue : on place l'événement où on veut dans cette période, et « Ce qui est vrai » le dit. Dans les listes, on écrit « vers ».
- Les petits événements peu connus se vivent dans le récit, à chaque année si possible : une loi, un procès, une mode, une catastrophe locale, une invention, une rumeur. Ils ne vont pas dans la grande frise, réservée aux dates à connaître.
- Jamais d'annonce de l'avenir dans le récit, l'introduction d'une année, « Ce qui est vrai » ou une fiche.
- La carte du mode Histoire ne montre que les gens déjà rencontrés.

## Clarté (retour de lecture de l'an 1)
- Or, argent, bronze = gens réels, rien d'autre. Les familles sont verte, bleue et violette, et partout signalées comme inventées. Un lieu inventé est en pointillés sur la carte.
- On garde les mots justes, mais chaque mot difficile a une définition très simple dans `mots.txt` : il se souligne tout seul la première fois qu'il apparaît dans un moment.
- Chaque personnage inventé a sa fiche dans `persos-01.txt` (métier, physique, habits, goûts, journée, et ce qui est vrai des gens comme lui). Elle change avec les moments vécus.
- Quand un nom célèbre passe (César...), dire qui l'a vraiment vu, qui en a seulement entendu parler, et comment la nouvelle arrive.
- L'auteur du projet lit l'histoire comme un lecteur : ne jamais lui raconter la suite dans un message.
- Ne jamais lancer un détail sans rien derrière. Un trait de caractère se montre : qui le dit, depuis quand, à cause de quoi. Un geste de métier se raconte étape par étape. Une règle ou une coutume vient avec sa raison. Un personnage est présenté avant qu'on parle de lui. Mieux vaut trois détails racontés que dix alignés. Modèle : l'an 1 réécrit.
- Arbres (`arbre.js`) : une ligne par génération, le couple relié par « mariés », les enfants descendent du milieu du couple. Ceux qui vivent là sans être de la famille sont rangés à part.
- Le sens et l'origine de chaque prénom sont dans `noms-01.txt` et s'affichent sur la fiche. Un Gaulois non citoyen n'a qu'un nom, un citoyen romain en a trois, une Romaine porte celui de son père.
- Chaque vraie personne nommée est écrite en or, argent ou bronze, partout et à chaque fois (automatique). Quelqu'un de réel nommé en passant va dans `cites-01.txt`, sans date de mort ni suite si l'histoire n'y est pas encore. Or : connu de presque tous aujourd'hui. Argent : connu des amateurs. Bronze : presque oublié.

## Incarner (retour sur l'an 1)
- Ce n'est pas la belle vie : peur de l'impôt, de la dette, de la faim, de l'accouchement, du maître. Chaque scène dit ce que quelqu'un veut, et ce qu'il risque. On pleure, on désire, on a honte, et on le voit.
- Un dialogue doit sonner vrai : on répond à ce qu'on vous dit. Pas de devinette, pas de bon mot gratuit, pas de blague qui revient (comme le nez sur la pièce).
- Un objet inconnu se décrit avant de servir : ce que c'est, sa taille, où est le dessin.
- Le désir et la séduction font partie de la vie, entre adultes, dits clairement et sans scène pornographique. Le corps de chacun est décrit une fois dans l'histoire et en détail dans `corps-01.txt` (pour un enfant : taille et santé seulement).

## Le sale de l'histoire
- Torture, exécutions, massacres : dits franchement, avec le nom, la méthode et ce que ça fait à un corps, quand c'est attesté. Un supplice douteux ou inventé plus tard est signalé dans « Ce qui est vrai ».
- Mineurs : les faits sont dits (mariages de filles à douze ans, enfants esclaves abusés, puissants accusés), du côté de la victime, avec l'âge et les conséquences, et nommés pour ce que c'est. Jamais de scène sexuelle, de désir ni de description du corps d'un mineur.

## Lexique
- Chaque mot un peu difficile du récit a sa ligne dans `mots.txt` : `formes|titre|définition`, en une ou deux phrases qu'un enfant de dix ans comprend. Ajouter à la fin, ne jamais changer l'ordre.
- `batir.py` note les mots de chaque moment (`lx`). Dès qu'un moment est vécu, ses mots se rangent dans le Carnet. Le menu montre tous les mots.

## Relecture obligatoire de chaque nouvelle année
1. Pertinence et sens : chaque phrase dit-elle quelque chose, comprend-on qui, où, pourquoi ? Pas de phrase qui sonne bien et ne veut rien dire.
2. Faits : âges recalculés, dates, distances, quelle rive de la Saône, sources dans « Ce qui est vrai », et rien qui annonce la suite.
3. Réécrire à partir des critiques, puis recommencer les deux relectures jusqu'à ne plus rien trouver.
- Environ mille mots par moment, comme l'an 1. Les scènes de politique ou de monde peuvent être un peu plus courtes.

## Quiz (quiz-ans.txt et quiz-01.txt)
- Au moins 10 questions par année, sur ce qui a été lu, jamais sur la suite.
- Une bonne question demande pourquoi, ce que ça change, ou comment on le sait. Éviter « quel jour », « combien », « quel nom ».
- Quatre réponses crédibles. La bonne ne doit pas être la plus longue plus d'une fois sur trois.
- L'explication apprend quelque chose de plus que la réponse.
- De temps en temps, une question sur les sources : qui raconte, qui n'a pas pu raconter, ce qui est inventé.
- Ne pas changer l'ordre dans une année déjà en ligne : ajouter à la fin (les révisions du lecteur en dépendent).

## Sons
- Boucles faites par sons.py. Aucun bruit moderne, aucune langue reconnaissable. Une ambiance par lieu dans son.js, avec des exceptions par moment.

## Décors
- `decors.txt` : un point = une chose qu'on VOIT à cet endroit de l'image. Regarder l'image avec les points dessinés dessus avant de livrer.
- Le texte parle de cette chose, dans cet endroit. Jamais une fiche générale réutilisée : elle va en « Pour aller plus loin ».
- Comparer avec le récit : couleurs des murs, objets, âges, nombre de poissons. Si l'image et l'histoire ne disent pas pareil, corriger l'un des deux.
- `ou.txt` dit de quel endroit parle chaque fiche. `batir.py` refuse de construire l'appli si une fiche s'ouvre au mauvais endroit, si un point est collé à un autre, si un texte est trop court ou si une fiche n'est ouverte par rien.

## Format des passages (depuis l'an 11)
- `=12-13|intro` raconte plusieurs années. Chaque moment y dit son année dans `quand` (« En l'an 26 »). L'identifiant commence par une année du passage (`60a`).
- Une seule version par moment après l'an 10 (300 à 700 mots). Pas de `courts.txt`.
- Quiz : 6 questions au moins par entrée, la bonne réponse n'est pas toujours la plus longue.
- `~Nom` : ce nom ne s'ouvre pas (autre personne du même nom, ou lien qui raconterait la suite).
- `gens-01.txt` : `père@moment` cache le lien jusqu'à ce moment. `5.7-10.4` : disparu, puis revenu.
- Une mort s'affiche quand on a lu le dernier moment de l'entrée où un `R:` parle de la personne. Toute mort d'un personnage inventé doit donc avoir son `R:`.
- Les personnages passent les uns aux autres des phrases et des objets (la rivière, la moitié de pièce, la tablette, le sifflement). Relire l'an 100 avant d'écrire l'an 101.
## La carte (depuis le 30 décembre)
- `batir.py` calcule la date de chaque moment d'après `quand`, et ajoute au trajet des personnes présentes (lignes `R:`) une étape au lieu du moment, puis le retour. Une personne citée dans un `R:` mais absente de la scène va dans `absents.txt`.
- En mode Histoire, chacun reste là où le dernier moment lu l'a laissé : la carte ne prend jamais d'avance sur le récit.
- `empires.py` (besoin de shapely) fabrique `carte/rome.json` : frontières de Rome en 1, 6, 9, 40, 43, 46, 49 et 78. À compléter pour les siècles suivants.
- Une ville peut changer de nom ou disparaître : `AUTREFOIS` et `FIN` dans `carte.js`.
