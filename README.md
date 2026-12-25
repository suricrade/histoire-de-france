# Histoire de France

L'histoire de France comme un roman, année par année, avec trois familles inventées et les vrais personnages. Site statique, fonctionne hors ligne.

- `index.html`, `style.css`, `app.js`, `carte.js`, `lieux.js` (lieux illustrés) : l'appli
- `data/` : textes, fiches, figures, frise, dirigeants, drapeaux (générés, ne pas modifier à la main)
- `carte/` : relief en tuiles (`carte/t/`), côtes, fleuves, frontières anciennes
- `atelier/` : les textes d'origine. `cd atelier && python3 batir.py` régénère `data/`. Règles d'écriture dans `atelier/REGLES.md`, première version du récit dans `atelier/ancien/`
- `sw.js` : hors ligne. Ajouter tout nouveau fichier à la liste et augmenter `VERSION`

## Sources de la carte
Natural Earth (domaine public), Terrain Tiles (Mapzen, AWS), frontières anciennes : [historical-basemaps](https://github.com/aourednik/historical-basemaps) d'A. Ourednik, GPL-3.0.

Portraits des figures : `portraits/` (vraies œuvres, Wikimedia Commons), légendes faites par `atelier/portraits.py`. Les images à écarter vont dans `atelier/portraits-refuses.txt`.
