# Histoire de France

L'histoire de France comme un roman, un siècle par chapitre, avec trois familles inventées et les vrais personnages. Site statique, fonctionne hors ligne.

- `index.html`, `style.css`, `app.js`, `carte.js` : l'appli
- `data/` : textes, figures, familles, dirigeants, drapeaux (générés, ne pas modifier à la main)
- `carte/` : relief, côtes, fleuves, frontières anciennes
- `atelier/` : les textes d'origine. `cd atelier && python3 build.py` régénère `data/`
- `sw.js` : hors ligne. Ajouter tout nouveau fichier à la liste et augmenter `VERSION`

## Sources de la carte
Natural Earth (domaine public), Terrain Tiles (Mapzen, AWS), frontières anciennes : [historical-basemaps](https://github.com/aourednik/historical-basemaps) d'A. Ourednik, GPL-3.0.
