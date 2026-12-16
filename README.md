> **RÈGLE BLOQUANTE — décision auteur du 13 décembre 2026.** [Charte centrale, règle 0 bis / PR #834](https://github.com/slyen4425-cloud/Zombicide-40k/pull/834) : tout nouveau média officiel Monster Capture destiné au jeu doit être déposé d'abord dans les Releases du Hub `slyen4425-cloud/Zombicide-40k`, pack versionné inférieur à 2 Gio avec manifeste (provenance, chemins, tailles, SHA-256). Aucun nouveau binaire de distribution dans Git ordinaire, y compris global-assets ; seuls code, catalogues et références. Sources privées et archives auteur protégées, anciens médias actifs conservés. Le propriétaire métier transmet au publisher ; vérifier labo, PWA réelle, cache, CI et même manifeste Windows/Android avant livraison. Si échec, corriger le transport, jamais un dépôt Git de secours ni service payant. Le pilote de transport est publié, le raccord PWA reste à certifier.

**[Bibliothèque complète des créatures — catalogue historique et visuels officiels](https://github.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/tree/global-assets/assets/library/capture/creatures)**

Les nouveaux médias de distribution suivent exclusivement la règle Releases ci-dessus. `main` porte le moteur et les données de gameplay.

> # 🚩 [ATELIER DE FABRICATION DES ANIMATIONS — ENTRÉE OFFICIELLE](00_ATELIER_ANIMATIONS_LIRE_EN_PREMIER.md)
>
> **Standards : [🐎 CHEVAL](atelier-animations/styles/cheval/README.md) (Raiiven) · [🦍 GORILLE](atelier-animations/styles/gorille/README.md) (Gorice).** [🪶 VOLATILE](atelier-animations/styles/volatile/README.md) (Poule). Références officielles copiées ; prototypes historiques inchangés.

# GenSrpG — Laboratoire combat dynamique

Prototype autonome destiné à expérimenter un moteur de combat visuel dynamique à partir d'une image unique par créature.

## Statut

Laboratoire indépendant. Ce dépôt n'est pas lié techniquement au dépôt GenSrpG/Zombicide-40k.

## Objectif initial

Valider un système capable de produire des animations simples et lisibles pour des créatures créées par les joueurs :

- idle ;
- attaque ;
- impact/dégâts ;
- esquive ;
- KO ;
- entrée en combat ;
- effets visuels et mouvements de caméra légers.

Le moteur doit fonctionner avec une seule image PNG et rester extensible vers des créatures disposant de plusieurs poses ou sprites.

## Principe d'architecture

Le moteur de combat logique et le moteur d'animation doivent rester découplés. Le laboratoire se concentre d'abord sur la couche animation/FX et sur des événements génériques (`attack`, `hit`, `ko`, etc.).

Voir `docs/` pour la charte, la roadmap, l'architecture et l'état du chantier.
