> **RÈGLE BLOQUANTE — décision auteur du 13 décembre 2026.** [Charte centrale, règle 0 bis / PR #834](https://github.com/slyen4425-cloud/Zombicide-40k/pull/834) : tout nouveau média officiel Monster Capture destiné au jeu doit être déposé d'abord dans les Releases du Hub `slyen4425-cloud/Zombicide-40k`, pack versionné inférieur à 2 Gio avec manifeste (provenance, chemins, tailles, SHA-256). Aucun nouveau binaire de distribution dans Git ordinaire, y compris global-assets ; seuls code, catalogues et références. Sources privées et archives auteur protégées, anciens médias actifs conservés. Le propriétaire métier transmet au publisher ; vérifier labo, PWA réelle, cache, CI et même manifeste Windows/Android avant livraison. Si échec, corriger le transport, jamais un dépôt Git de secours ni service payant. Le pilote de transport est publié, le raccord PWA reste à certifier.

# 🚩🚩🚩 ATELIER DE FABRICATION DES ANIMATIONS — COMMENCER ICI 🚩🚩🚩

**GenSRPG / Monster Capture — point d'entrée permanent pour les animations image par image.**

➡️ **[Ouvrir l'atelier de production](atelier-animations/README.md)**  
➡️ **[Premier standard : CHEVAL](atelier-animations/styles/cheval/README.md)**  
➡️ **[Planches de référence Raiiven](atelier-animations/styles/cheval/references/raiiven/README.md)**  
➡️ **[Deuxième standard : GORILLE](atelier-animations/styles/gorille/README.md)**  
➡️ **[Planches de référence Gorice](atelier-animations/styles/gorille/references/gorice/README.md)**

➡️ **[Standard VOLATILE — marche au sol](atelier-animations/styles/volatile/README.md)**  
➡️ **[Poule — planches, PNG et animations](atelier-animations/styles/volatile/references/poule/README.md)**

➡️ **[Standard TORTUE — Carglasse](atelier-animations/styles/tortue/README.md)**  
➡️ **[Standard HUMANOÏDE — Lupacier](atelier-animations/styles/humanoide/README.md)**

## Ce qu'est cet espace

C'est la **chaîne de référence pour fabriquer et valider les animations des créatures**, par morphologie/style de locomotion (cheval et gorille comme premiers standards). Les références approuvées servent à décrire des trajectoires et poses, **pas à remplacer la silhouette d'une nouvelle créature**.

- Références Raiiven : 4 strips PNG exacts (galop/attaque FACE et DOS), 2 maîtres PNG, 4 manifestes officiels. **Aucun redessin.**
- Références Gorice : 4 atlas WebP exacts de 12 frames (déplacement et charge, FACE et DOS) et leurs vrais aperçus animés. **Aucun redessin.**
- Références Poule : 46 PNG exacts du ZIP validé, huit atlas et previews, manifeste et planche générale.
- Aucune nouvelle bibliothèque runtime, aucun assetId, aucune modification du Labo Combat, des compétences ou de la PWA.
- Les prototypes historiques du Loup volcanique (notamment [PR #36](https://github.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/pull/36)) sont **conservés comme archives** : ils ne sont plus la recette par défaut.
- Pas de nettoyage destructif : seuls l'index et la procédure de fabrication sont clarifiés.

**Pour reprendre ce chantier lors d'une prochaine session : chercher « 🚩 ATELIER ANIMATIONS » ou `00_ATELIER_ANIMATIONS_LIRE_EN_PREMIER.md`.**

## Règle de validation

Comparer au modèle approuvé, vérifier chaque frame, les pattes, les vues, l'ancrage, les boucles et une vraie preview. Toute nouvelle animation attend la validation artistique de l'auteur avant son raccord.
