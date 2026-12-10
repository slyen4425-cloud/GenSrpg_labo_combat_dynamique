# Carglasse — référence Tortue

[Archive auteur unique : 8 WebP](../../../../../data/capture/showcase/Carglasse_Animations_WebP_renommees.zip). Les huit WebP approuvés et déposés par l'auteur restent dans cette archive sans duplication. Le manifeste désigne leurs empreintes exactes, tailles et durées. FACE = opponent, DOS = player. La bibliothèque est une référence de création, jamais un deuxième catalogue runtime.

- Mouvement et idle : 36 poses par vue, boucle.
- Attaque : 36 poses par vue, à jouer une fois dans le moteur.
- KO : 7 poses FACE, 8 DOS, dernière pose à maintenir jusqu'à réanimation ou remplacement (runtime à implémenter).

`python3 atelier-animations/styles/tortue/references/carglasse/extract_frames.py --output /chemin/vide` extrait les huit WebP et toutes les poses PNG RGBA avec leurs timings exacts. Le son de mouvement est commun aux deux vues, les deux attaques ont leurs sons distincts dans le dépôt audio privé. Raccord moteur à tester séparément.
