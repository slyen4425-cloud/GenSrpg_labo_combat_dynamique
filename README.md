# Accès direct aux visuels officiels

**[🐾 Bibliothèque complète des créatures — visuels et animations](https://github.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/tree/global-assets/assets/library/capture/creatures)**

La branche `global-assets` est l'unique bibliothèque visuelle officielle. `main` porte le moteur, ses tests et les données de gameplay ; `data/capture/showcase` contient des transferts et archives d'auteur, pas un deuxième catalogue visuel. Voir [la charte de la bibliothèque](https://github.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/blob/global-assets/GLOBAL_ASSET_LIBRARY.md).

---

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
