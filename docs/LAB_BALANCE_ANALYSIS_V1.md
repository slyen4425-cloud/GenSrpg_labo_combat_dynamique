# Équilibrage des créatures en temps réel — v1 (20 décembre 2026)

## But
Dire, pendant qu'on édite une créature, si elle est au-dessus ou en dessous de la moyenne des créatures **déjà créées dans le même univers**. Lecture seule : l'outil ne modifie jamais une créature ni une compétence.

## Base de comparaison (jamais figée)
- Monster Invoke : les créatures du bestiaire publié (Showcase), sans la créature éditée.
- Autre univers : toutes les créatures de la base de cet univers, sans la créature éditée.
- La base est recalculée à chaque changement de la bibliothèque. Si tous les monstres d'un univers sont plus forts, la moyenne monte et la cible suit : 100 = rare moyen de cet univers, 110 mythique, 120 légendaire (modifiable).
- Minimum 3 créatures terminées (au moins une capacité équipée) ; en dessous, aucun indice n'est affiché.
- Les règles d'énergie et le registre de stats lus sont ceux de l'univers ouvert.
- Stats (21 décembre 2026) : **toutes** les stats du registre comptent, stats personnalisées comprises (ex. « Ki » qui donne du mana), par leurs effets génériques par point, jamais par leur nom, comme le combat : dégâts par canal, réduction de dégâts, réduction de charge et de recharge, tous dégâts infligés, énergie max, énergie par tour, soins prodigués, vitesse de déplacement. Les PV restent ceux de la fiche (`combat.maxHp`). Un nouvel effet par point ajouté au registre doit être ajouté au même endroit (`statRulesV1`) avec son test (§ 38). Limite : un plus grand maximum d'énergie ne vaut presque rien quand le combat démarre presque vide (la barre se remplit rarement en 60 s) ; il pèse surtout avec le départ barre pleine.
- Réglage d'univers « Commencer chaque combat avec la ressource au maximum » (`metadata.combatResourceV1.startFull`) : la simulation démarre la barre pleine (maximum augmenté par les stats). La base de référence de l'énergie reste celle de l'univers, pour qu'un surplus de mana venu d'une stat se voie comme une valeur en plus.

## Domaine et fichiers
- `src/core/balance/capture-balance-evaluator-v1.js` : domaine « Balance Analysis », pur, sans DOM. Simulation simplifiée (pas de 100 ms) en duel (1 contre 1) et en équipe (2 actifs + 2 réserves), sur 15/30/60 s, convertie en PV-équivalents, puis comparée à la moyenne de l'univers (moyenne des créatures ramenées à l'équivalent rare, sans les 10 % extrêmes).
- `data/capture/capture-balance-config.v1.json` : cibles, tolérance, poids des 6 critères, hypothèses et coefficients.
- `src/ui/capture-creature-balance-panel-v1.js` : panneau d'affichage (Demo UI), bloc 10 de l'onglet Créature + pastille flottante.
- Réglages d'univers (cibles, marge, poids) : `metadata.balanceSettingsV1` de la base Combat, enregistrés avec l'univers.

## Critères
Puissance offensive 30 %, Résistance/PV/soins 25 %, Contrôle 15 %, Énergie et recharges 15 %, Mobilité/esquive/blocage 10 %, Synergies 5 % (équipe seulement).

## Alertes statiques
Indépendantes de la simulation : Défense portée à 100 % de réduction, statut nuisible qui aide l'adversaire, coût d'énergie supérieur ou égal au maximum (maximum de la créature, stats comprises), longue immunité, KO volontaire.

## Limites
Ce n'est pas le moteur de combat : pas de placement, de contact visuel, de collision de projectiles ni d'adversaire qui riposte ; la petite IA joue moins bien les créatures à combos. L'indice est un repère de conception, à confirmer en combat.

## Nouvelle mécanique
Toute nouvelle mécanique (effet ou statut) doit recevoir sa règle de valeur dans l'évaluateur, ses coefficients dans la config et un test : voir [LAB_CHARTE.md § 38](LAB_CHARTE.md). Sans cela, elle est ignorée et notée « Effet non évalué » / « Statut non évalué », ce qui fausse l'indice.
