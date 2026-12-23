> **RÈGLE BLOQUANTE — décision auteur du 13 décembre 2026.** [Charte centrale, règle 0 bis / PR #834](https://github.com/slyen4425-cloud/Zombicide-40k/pull/834) : tout nouveau média officiel Monster Capture destiné au jeu doit être déposé d'abord dans les Releases du Hub `slyen4425-cloud/Zombicide-40k`, pack versionné inférieur à 2 Gio avec manifeste (provenance, chemins, tailles, SHA-256). Aucun nouveau binaire de distribution dans Git ordinaire, y compris global-assets ; seuls code, catalogues et références. Sources privées et archives auteur protégées, anciens médias actifs conservés. Le propriétaire métier transmet au publisher ; vérifier labo, PWA réelle, cache, CI et même manifeste Windows/Android avant livraison. Si échec, corriger le transport, jamais un dépôt Git de secours ni service payant. Le pilote de transport est publié, le raccord PWA reste à certifier.

# Laboratoire Combat Dynamique — Charte permanente de développement

## Site médias `gensrpg-media` (23 décembre 2026)

Les médias Capture publiés (créatures, effets, décors de combat) sont servis par un second site, `https://slyen4425-cloud.github.io/gensrpg-media/`, et non plus par le site du Hub. La source ne change pas : Releases et branche `global-assets`, aucun binaire ajouté dans Git.

Pour ce labo :
- un média nouveau ou modifié n'est en jeu qu'après la republication de `gensrpg-media`, **avant** la PR du Hub ;
- un site Pages est limité à 1 Go (la construction du site médias s'arrête à 900 Mio) ;
- dans `global-visual-library.js`, les médias venus d'une Release (`release-vN`) pointent vers le site médias : leur ancienne adresse sur le site du Hub n'existe plus ;

La procédure complète, et quoi faire quand le site est plein, sont dans la [charte du Hub, règle 0 quater](https://github.com/slyen4425-cloud/Zombicide-40k/blob/main/docs/GENSRPG_CHARTE.md), qui fait foi.


## RÈGLE 0 — CRITIQUE : une bibliothèque canonique et aucune publication complète dupliquée (5 novembre 2026)

**Règle bloquante commune GenSRPG, Combat et Exploration, appliquée dans chaque dépôt par son propre propriétaire.**

1. **Une bibliothèque canonique par site** : interdit de recopier intégralement les sprites, atlas, musiques, données et bibliothèques Combat/Capture dans plusieurs prévisualisations. Les publications historiques peuvent conserver leurs URL ou des redirections documentées, mais sans recopier le même arbre lourd. Aucun ZIP auteur dans un site public sans consommation prouvée.
2. **Budget et inventaire** : chaque site GitHub Pages publie un rapport automatique en octets par catégorie, chemins dupliqués, SHA source, asset count et URL de test. **900 Mio non compressés maximum** tant qu'un changement de budget motivé, explicite et testé n'a pas été validé. Ne jamais contourner par timeout/retry.
3. **Publication depuis une seule source (décision auteur du 7 novembre 2026)** : `main` devient l'unique source officielle des règles, contrats ET de l'éditeur du Labo Combat. Le site GitHub Pages doit utiliser `main` `/ (root)` comme source de publication. `gh-pages` est un ancien support de livraison, conservé en sauvegarde historique, mais il ne reçoit plus de développement ou de correction fonctionnelle indépendante. Tant que la configuration Pages n'est pas réellement passée à `main` et son déploiement HTTPS vérifié, le statut du site reste **NON VALIDÉ**. Ne jamais fusionner aveuglément les historiques divergents ni dupliquer le moteur ou la bibliothèque.
4. **Aucune suppression** d'assets auteur, sources, sauvegardes, branches, historiques ou fichiers de médias pour faire passer une publication. Le nettoyage porte sur la **copie temporaire du build** uniquement, après inventaire des imports/URLs effectifs, tests PC/mobile et preuve de compatibilité.
5. **Gate de sortie** : CI exacte, tests navigateur de l'éditeur, vérification des anciens liens et de la source chargée, checkpoint et preuve du SHA servi en HTTPS. La validation d'une PR seule n'est pas une publication ; NON GREEN si n'importe quel maillon échoue.

Cette règle prévaut sur les workflows de copie historiques et ne permet pas au Combat de modifier directement les sources d'Exploration ni de GenSRPG.



## Règle d’ergonomie des éditeurs (décision auteur du 23 décembre 2026)

**Toute nouvelle option d’éditeur va dans un volet replié, à côté des options du même sujet. Jamais de gros bloc ouvert au milieu de l’écran.**

- Volet fermé à l’ouverture de la page (carte `.card` avec `.card-title`, ou `<details>` sans `open`).
- Champs compacts, dans le style existant ; une case à cocher reste petite, son texte à côté.
- Un choix parmi plusieurs comportements = une liste déroulante, pas un nouveau bloc.
- Vérifier le rendu sur téléphone paysage et sur PC avant de livrer.

Cette charte est la référence obligatoire avant chaque travail sur le dépôt `GenSrpg_labo_combat_dynamique`.

Elle est inspirée de la charte permanente de GenSrpG, mais adaptée à un laboratoire autonome.

Objectif : empêcher les régressions, l'empilement de rustines, les doubles sources de vérité, les dépendances cachées à GenSrpG et la création d'un prototype impossible à intégrer proprement plus tard.

## 1. Indépendance absolue vis-à-vis de GenSrpG

Le laboratoire est un projet autonome.

Interdictions par défaut :

- aucun import depuis `Zombicide-40k` ;
- aucune dépendance runtime à GenSrpG ;
- aucune lecture directe de ses sauvegardes, variables globales, DOM ou assets ;
- aucun copier-coller d'un moteur historique comme fondation implicite ;
- aucune modification de `Zombicide-40k` depuis ce chantier.

Une future intégration devra passer par un adaptateur documenté et ne sera engagée qu'après validation explicite.

## 2. Responsabilités séparées

Le laboratoire est découpé en domaines distincts :

1. Event Contract — événements génériques de combat visuel ;
2. Animation Core — transformations et séquences d'animation ;
3. FX Core — flashes, particules, projectiles, ombres et caméra ;
4. Render Adapter — application des résultats visuels au renderer ;
5. Creature Profile — paramètres de morphologie et presets ;
6. Demo UI — interface de test uniquement ;
7. Asset Input — chargement et validation des images de test ;
8. Combat Rules Lab — distance, énergie et résolution des interactions de compétences pour les prototypes de gameplay.

Un domaine ne prend jamais silencieusement l'autorité d'un autre.

## 3. Une responsabilité critique = un propriétaire unique

Une seule autorité active est permise pour chaque responsabilité :

- séquencement d'une animation : Animation Core ;
- timing d'une animation : Animation Core ;
- effets visuels : FX Core ;
- mouvement de caméra : FX Core ;
- état visuel courant d'une créature : Animation State ;
- profil morphologique : Creature Profile ;
- lecture du fichier image : Asset Input ;
- affichage DOM/Canvas/WebGL : Render Adapter ;
- boutons, curseurs et prévisualisation : Demo UI ;
- contrat `attack/hit/ko/idle/etc.` : Event Contract ;
- définition d'une compétence : Skill Contract ;
- définition d'une commande tactique : Combat Command Contract ;
- progression/interruption temporelle de l'action active : Combat Runtime ;
- distance et énergie de combat : Combat Rules Lab ;
- roster actif/réserve et persistance des membres : Roster Session ;
- résultat `hit/blocked/reflected/immune/countered` : Combat Rules Lab.

Si deux modules pensent posséder la même responsabilité, le développement s'arrête jusqu'à clarification.

## 4. Le moteur ne dépend pas de l'interface

La Demo UI peut déclencher des événements et afficher des résultats.

Elle ne doit pas contenir la logique autoritaire des animations.

Interdit :

- calculer une trajectoire d'attaque dans un gestionnaire de bouton ;
- coder les timings principaux dans le HTML ;
- faire dépendre le Core d'un sélecteur DOM spécifique ;
- utiliser l'UI comme source de vérité de l'état d'animation.

Le Core doit pouvoir être testé sans interface graphique.

## 5. Contrat d'événements générique

Le laboratoire doit raisonner en événements génériques, par exemple :

- `idle`;
- `enter`;
- `attack`;
- `hit`;
- `dodge`;
- `ko`;
- `recover`;
- `skill`;
- `projectile`.

Le système ne doit pas connaître les règles de combat de GenSrpG pour les animer.

Un événement reçoit un snapshot visuel et produit une séquence visuelle.

## 6. Une image unique doit rester le cas minimal supporté

Le moteur doit fonctionner avec une seule image de créature.

Toute amélioration future — plusieurs poses, sprite sheet, squelette 2D, calques séparés — doit être additive.

Une créature disposant uniquement d'un PNG valide ne doit jamais devenir incompatible avec le moteur de base.

## 7. Profils pilotés par les données

Les différences de morphologie et de mouvement doivent être décrites autant que possible par des données.

Exemples de profils :

- humanoïde ;
- quadrupède ;
- volant ;
- flottant ;
- massif ;
- serpentin.

Les paramètres tels que amplitude idle, inclinaison, compression, vitesse d'avance, hauteur de flottement ou recul doivent provenir de profils/configurations plutôt que de branches de code dispersées.

## 8. Aucune valeur visuelle importante dispersée en nombres magiques

Les durées, amplitudes, distances, intensités, courbes et limites doivent être centralisées dans des presets ou configurations explicites.

Une valeur par défaut peut exister, mais elle doit être identifiable et surchargeable.

## 9. Une source de vérité unique

Exemples :

- animation active : Animation State ;
- profil actif : Creature Profile ;
- asset chargé : Asset Input state ;
- séquence d'effets : FX Core ;
- paramètres utilisateur de test : Demo UI state transmis explicitement au Core.

Le renderer affiche l'état ; il ne devient pas une deuxième source de vérité.

## 10. Pas de pollution globale

Interdits par défaut :

- variables métier arbitraires sur `window` ;
- `MutationObserver` sur tout le document ;
- listeners globaux bloquants ;
- `stopImmediatePropagation` comme mécanisme d'autorité ;
- `setInterval` permanent sans propriétaire ;
- retries destinés à reprendre une fonction écrasée ;
- monkey-patch global ;
- scan général du DOM ;
- auto-install implicite d'un module complexe.

Tout composant montable doit pouvoir libérer proprement listeners, timers et ressources.

## 11. Pas de rustine pour masquer une régression

En cas de bug :

1. reproduire ;
2. identifier le premier changement responsable ;
3. revenir au dernier checkpoint GREEN si nécessaire ;
4. corriger la cause démontrée ;
5. préférer un correctif soustractif ;
6. ajouter un test reproduisant la régression.

Interdit : ajouter une seconde boucle, un second listener ou un second système pour compenser un premier système défaillant.

## 12. Pas de big-bang

Les évolutions se font par petits lots vérifiables :

documenter -> contrat -> test -> implémentation minimale -> test réel -> checkpoint GREEN -> lot suivant.

Une fonctionnalité complexe est découpée en jalons indépendamment validables.

## 13. Découpage physique obligatoire du code

Structure cible :

```
src/
  contracts/
  core/
    animation/
    fx/
    profiles/
  adapters/
    renderer/
  ui/
  assets/
tests/
docs/
examples/
```

Un fichier ne doit pas devenir simultanément moteur, UI, renderer et stockage.

Si un fichier grossit au point de posséder plusieurs responsabilités, il doit être découpé avant de poursuivre l'empilement fonctionnel.

## 14. Découpage des assets et portabilité

Trois périmètres d'assets doivent rester explicitement séparés.

Structure cible :

```
assets/
  test/
    creatures/
    arenas/
    effects/
  library/
    core/
      audio/
    capture/
      icons/
      sprites/
      fx/
```

Règles permanentes :

- `assets/test/` reste réservé aux ressources de test du laboratoire et ne devient jamais silencieusement une bibliothèque GenSrpG officielle ;
- la bibliothèque `assets/library/core/audio/` est conçue comme une banque sonore commune, portable vers le dépôt principal GenSrpG et réutilisable par tous les modes qui en ont besoin ;
- les sons communs ne doivent dépendre ni d'un monde, ni du mode Capture, ni d'un chemin propre au dépôt laboratoire ;
- les références futures doivent utiliser des identifiants stables (`assetId`) plutôt que des URL GitHub ou des chemins de dépôt codés dans le gameplay ;
- provenance, auteur et licence doivent rester transportables avec les sons ;
- les assets visuels créés dans ce chantier (`icons`, `sprites`, `fx`) restent dédiés au mode Capture pour l'instant ;
- aucun autre mode ne doit consommer automatiquement ces visuels sans décision explicite ultérieure ;
- une éventuelle généralisation future des visuels fera l'objet d'un lot documenté séparé ;
- le dépôt ne doit jamais dépendre d'un chemin situé dans `Zombicide-40k`.

En cas de contradiction avec une documentation asset plus ancienne, la présente règle de charte prime : **audio commun multi-modes ; visuels Capture uniquement tant qu'aucune décision explicite ne change ce périmètre**.

## 15. Travail toujours sur une base connue

Avant tout chantier fonctionnel (décision auteur du 7 novembre 2026) :

1. relever le SHA exact de `main` et créer un checkpoint de départ réversible ;
2. déclarer la modification et les domaines protégés dans `docs/LAB_CURRENT_WORK.md` ;
3. travailler **sur un seul Labo Combat : `main`**, avec un petit commit cohérent et un test RED / non-régression ciblé ; aucune branche `gh-pages` de développement ;
4. vérifier la CI sur le SHA exact, le navigateur réel et le site HTTPS publié à partir du même `main` avant de déclarer GREEN ;
5. si une régression apparaît, revenir au dernier état sain par `git revert` (jamais de `push --force` ou suppression d'assets), puis corriger sa cause racine ;
6. pour un chantier risqué, une branche `work/*` **temporaire** reste autorisée pour préparer les tests, mais ne constitue jamais une seconde version ou publication du laboratoire : le résultat revient sur `main` uniquement.

Cette règle explicite remplace l'ancienne interdiction du travail direct sur `main` ; le checkpoint, les preuves CI et la protection des données restent obligatoires.

## 16. Checkpoint obligatoire au début et à la fin

Format de départ :

`checkpoint/lab-start-<chantier>-YYYY-MM-DD`

Format GREEN :

`checkpoint/lab-<chantier>-green-YYYY-MM-DD`

Un checkpoint GREEN signifie que les tests exigés pour le jalon sont verts et que le comportement ciblé est validé au niveau prévu.

Un checkpoint ne doit jamais être créé rétroactivement sur un état modifié en le présentant comme la base d'origine.

## 17. Périmètre déclaré avant codage

Avant chaque lot, `LAB_CURRENT_WORK.md` doit indiquer :

- objectif ;
- propriétaire concerné ;
- branche ;
- checkpoint de départ ;
- SHA de base ;
- fichiers autorisés ;
- fonctions ou domaines protégés ;
- tests prévus ;
- risques ;
- critère de fin.

Si le périmètre déborde, le lot est arrêté et recadré.

## 18. Tests du vrai chemin

Un test ne doit pas contourner le raccord qu'il prétend vérifier.

Exemple pour une attaque :

`event attack -> profile -> animation plan -> renderer adapter -> état final`

Le test ne doit pas injecter directement l'état final attendu dans le renderer.

## 19. Tests sentinelles permanents

La CI devra progressivement couvrir au minimum :

- chargement d'une image unique ;
- idle ;
- attack ;
- hit ;
- dodge ;
- ko ;
- changement de profil ;
- interruption/annulation propre ;
- retour à idle ;
- absence de fuite de timers/listeners ;
- fonctionnement sans dépendance GenSrpG ;
- fonctionnement mobile/tactile de la démo.

## 20. Fonction stable = fonction protégée

Lorsqu'un contrat ou comportement est déclaré stable, ses invariants sont documentés et testés.

Toute modification future doit déclarer explicitement qu'elle touche ce contrat et repasser ses sentinelles.

## 21. Diagnostic avant modification

Lorsqu'une nouvelle animation ou couche visuelle casse une fonction existante, vérifier d'abord :

- ordre des couches ;
- transform CSS ou matrice du renderer ;
- origine de transformation ;
- `z-index` ;
- `pointer-events` ;
- timers restants ;
- animation non annulée ;
- état visuel non restauré ;
- listener ou promesse toujours actifs ;
- concurrence entre deux séquences.

Ne pas réécrire un autre domaine tant que sa faute n'est pas démontrée.

## 22. Performance mesurée, pas supposée

Les optimisations doivent partir d'une mesure reproductible.

Priorité :

- animation fluide sur smartphone ;
- nombre de reflows limité ;
- pas de boucle permanente inutile ;
- pas de recréation massive du DOM à chaque frame ;
- utilisation appropriée de `requestAnimationFrame` ;
- annulation propre des animations ;
- charge proportionnelle au nombre d'acteurs visibles.

Une optimisation qui change le comportement doit disposer de tests de non-régression.

## 23. Accessibilité aux appareils modestes

Le prototype doit prévoir un mode d'effets réduit.

Les animations essentielles à la compréhension du combat doivent rester lisibles sans particules lourdes, blur coûteux ou caméra complexe.

## 24. Portabilité future

Le Core ne doit dépendre ni du nom GenSrpG, ni d'un monde Capture, ni d'une structure de sauvegarde historique.

Une future intégration devra pouvoir suivre un modèle de type :

`GenSrpG/Capture -> Adapter -> Dynamic Combat Lab Core -> Render Adapter`

Le Core doit rester utilisable indépendamment.

Les ressources transportables suivent la règle du §14 : banque audio commune multi-modes, visuels limités à Capture tant qu'une décision explicite n'élargit pas leur portée.

## 25. Pas d'intégration à GenSrpG sans décision explicite

Même si une API semble prête, aucune modification de `Zombicide-40k`, aucun submodule, package, copier-coller ou raccord runtime ne doit être effectué sans validation explicite de Sylvain.

Le laboratoire doit d'abord démontrer sa valeur seul.

## 26. Publication et jalons

Avant de considérer un jalon comme GREEN :

1. tests unitaires requis ;
2. test du vrai chemin ;
3. revue des fichiers modifiés ;
4. vérification d'absence de dépendance GenSrpG ;
5. vérification mobile lorsque l'UI est concernée ;
6. documentation mise à jour ;
7. checkpoint GREEN créé sur le SHA exact.

Une CI rouge bloque un jalon GREEN.

## 27. Critère de fin d'un chantier

Un chantier est terminé uniquement si :

- le propriétaire cible est unique ;
- aucune autorité concurrente n'a été ajoutée ;
- les tests prévus sont verts ;
- le vrai raccord est testé ;
- la documentation est à jour ;
- le comportement ciblé est vérifiable ;
- le checkpoint GREEN existe.

## 28. Point de reprise unique

Lors d'un changement de fil ou d'une reprise de travail, commencer obligatoirement par lire :

1. `docs/LAB_CHARTE.md` ;
2. `docs/LAB_ROADMAP.md` ;
3. `docs/LAB_CURRENT_WORK.md` ;
4. `docs/LAB_ARCHITECTURE.md` ;
5. le checkpoint et le SHA indiqués dans `LAB_CURRENT_WORK.md`.

Ne jamais repartir uniquement d'un résumé de conversation ou de mémoire.

GitHub est la source de vérité de l'état du laboratoire.

## 29. Règle finale

Quand deux solutions sont possibles, choisir celle qui :

- réduit les effets globaux ;
- garde une seule source de vérité ;
- sépare les responsabilités ;
- facilite les tests ;
- facilite le rollback ;
- fonctionne avec une image unique ;
- reste indépendante de GenSrpG ;
- rend une future intégration possible sans dette cachée.

Cette charte prime sur la solution la plus rapide.


## 30. Séparation Combat Rules / moteur visuel

Le laboratoire peut héberger un prototype de règles de combat à condition de préserver une frontière stricte.

Chaîne autorisée :

`Combat Data -> Combat Rules -> résolution sémantique -> adaptateur de présentation -> Animation / FX -> Renderer`

Interdictions :

- Animation Core ne modifie jamais énergie, portée, distance ou résultat d'une compétence ;
- FX Core ne décide jamais d'un hit, blocage, renvoi, immunité ou contre ;
- Demo UI ne recalcule jamais les coûts ou la portée à la place de Combat Rules ;
- Combat Rules n'importe jamais Animation Core, FX Core, renderer, UI ou assets ;
- une valeur de gameplay réglable provient d'un contrat ou d'une donnée explicite, pas d'un nombre magique dans l'UI.

L'état courant du combat appartient à un propriétaire unique : Combat Session / Combat State.


## 31. Roster de combat

Lorsqu'un prototype manipule plusieurs créatures par équipe :

- le roster actif/réserve possède un propriétaire unique : `Roster Session` ;
- l'UI ne remplace jamais directement les stats d'un fighter ;
- Rappel/Invocation passent par une résolution sémantique de commande puis par le Roster Session ;
- les snapshots PV/énergie d'un membre rappelé sont persistés par le Roster Session ;
- le Combat Session continue de ne connaître que les slots actuellement engagés ;
- le contrôleur visuel ne décide que quel asset/profil afficher pour le slot reçu.

Chaîne autorisée :

`Command Runtime -> command-complete -> Roster Session -> Combat Session slot -> Visual Controller`


## 32. Accès GitHub depuis ChatGPT — vérification obligatoire avant refus

Dans les fils de travail GenSrpG / Laboratoire où le connecteur GitHub est disponible, l'assistant doit considérer GitHub comme accessible jusqu'à preuve contraire.

Procédure obligatoire avant d'affirmer qu'un dépôt ou une branche est inaccessible :

1. chercher les outils GitHub disponibles via `functions.exec` / `ALL_TOOLS` ;
2. rechercher en priorité les outils dont le nom commence par `mcp__GitHub__` ;
3. tenter réellement une lecture du dépôt ou de la branche demandée ;
4. si l'opération échoue, rapporter l'outil utilisé et l'erreur exacte ;
5. ne jamais demander un ZIP, une manipulation GitHub manuelle ou prétendre que GitHub est indisponible sans cette tentative préalable.

Cette règle ne remplace pas les règles de sécurité des branches : l'accès technique au dépôt n'autorise pas à modifier `main` sans validation prévue par la présente charte.


## 33. Intégration durable des presets créatures et capacités exportés par l’éditeur

Cette procédure est obligatoire pour toute future créature ou capacité préparée dans l’éditeur puis fournie pour intégration à la vitrine Capture.

### 33.1. L’export de l’éditeur est la donnée de référence

Pour une créature, le fichier de transfert exporté par l’éditeur est la source de vérité de sa configuration :

- `draft` ;
- `statValues` ;
- `loadout` ;
- identité ;
- niveau ;
- éléments et résistances ;
- profil de mouvement ;
- scale et positionnement ;
- assets face / dos / icône ;
- sockets et coordonnées face / dos ;
- audio ;
- capacités liées.

Pour une capacité, l’export de l’éditeur est également la source de vérité de sa définition, de ses effets, de sa présentation et de ses paramètres configurés.

L’intégration ne doit pas « améliorer », deviner, inverser, recalculer ou remplacer silencieusement une valeur fournie par l’export. Toute correction volontaire des données elles-mêmes doit être justifiée par un retour utilisateur explicite ou par un contrat démontrant que l’export est invalide.

### 33.2. Une seule autorité active

Les fiches configurées actives restent possédées par les propriétaires existants :

- `configuredCreatures` pour les créatures ;
- `configuredSkills` pour les capacités.

Il est interdit de créer une seconde fiche parallèle, un mock concurrent, un fallback ou une copie spéciale destinée uniquement à la vitrine.

Une créature ou capacité existante est remplacée par son identifiant stable. Elle ne doit jamais être dupliquée sous un autre enregistrement pour contourner un conflit.

### 33.3. Préserver toute la configuration, y compris ce qui n’est pas encore actif en combat

Le preset doit conserver intégralement la configuration enregistrée.

En particulier :

- les quatre slots de loadout peuvent rester configurés même si la progression n’en active qu’une partie au niveau courant ;
- une capacité dont le niveau requis est supérieur au niveau actuel reste enregistrée dans le loadout ;
- le filtrage de progression appartient au chemin runtime et ne doit jamais effacer ou réécrire le preset sauvegardé ;
- les sockets non utilisés par une capacité précise restent conservés ;
- les paramètres visuels et audio non utilisés dans un test donné restent conservés.

### 33.4. Sockets : coordonnées exactes, aucune compensation UI

Les coordonnées `front` et `back` d’un socket doivent être conservées exactement telles qu’exportées.

Le renderer / éditeur doit afficher le point correspondant au socket actuellement sélectionné et à la vue demandée.

Interdits :

- inverser `front` / `back` pour compenser un affichage incorrect ;
- déplacer un socket dans les données pour masquer une erreur de renderer ;
- afficher arbitrairement le dernier socket d’une fiche ;
- introduire une règle spéciale fondée sur le nom de la créature.

Si un socket paraît faux alors que la donnée source est correcte, le chemin d’affichage doit être diagnostiqué avant toute modification de la donnée.

### 33.5. Rechargement complet après import ou remplacement

Lorsqu’un preset remplace une fiche déjà présente, notamment une fiche statique de démarrage, l’éditeur doit recharger la fiche complète depuis son propriétaire actif.

Le rechargement doit couvrir au minimum :

- identité ;
- stats ;
- résistances ;
- visuels ;
- profil ;
- scale ;
- sockets ;
- audio ;
- loadout.

Un rafraîchissement partiel des seules stats ou du seul sélecteur est insuffisant.

### 33.6. Le test Combat doit utiliser la vraie fiche configurée

Lorsqu’une option de test correspond à une créature configurée, le raccord doit être explicite par identifiant stable et le test Combat doit consommer la fiche réelle depuis `configuredCreatures`.

Le mock de preview historique n’est autorisé que pour une créature qui ne possède pas encore de vraie fiche configurée.

Il ne doit jamais reprendre autorité sur une créature vitrine existante.

Aucune détection par nom de créature n’est autorisée.

### 33.7. Capacités liées et loadout

Les identifiants de capacités d’un preset doivent être résolus depuis `configuredSkills`.

L’intégration ne doit pas recréer localement une seconde version d’une capacité déjà présente.

Lorsqu’une capacité exportée est ajoutée ou remplacée :

- elle conserve son identifiant stable ;
- elle est ajoutée / remplacée dans `configuredSkills` ;
- les créatures qui la référencent continuent de la référencer par cet identifiant ;
- aucune duplication de capacité n’est créée pour satisfaire un preset particulier.

### 33.8. Procédure de vérification obligatoire

Avant de déclarer l’intégration technique GREEN :

1. auditer les identifiants créature / capacité et les collisions éventuelles ;
2. vérifier la disponibilité des assets et capacités référencés ;
3. écrire un test RED reproduisant le raccord à créer ou la régression constatée ;
4. intégrer par les propriétaires existants, sans nouvelle autorité ;
5. tester les valeurs importantes du preset : ID, sockets, profil, scale, stats, résistances, loadout et capacités liées ;
6. tester le rechargement réel dans l’éditeur après import / remplacement ;
7. tester le chemin Combat utilisant la vraie fiche configurée lorsqu’elle existe ;
8. exécuter la CI complète ;
9. publier une preview dédiée lorsque l’UI est concernée ;
10. obtenir une validation smartphone utilisateur avant de déclarer GREEN utilisateur.

Cette procédure est la référence pour les futures créatures et capacités de vitrine Capture, notamment celles créées par Sylvain dans l’éditeur puis transmises pour intégration.


### 33.9. Les sélecteurs de l’éditeur doivent lire le propriétaire actif

Cette règle complète les sections 33.2, 33.5 et 33.7 après la régression constatée lors de l’intégration d’une capacité exportée.

Lorsqu’une bibliothèque active existe dans l’éditeur :

- le sélecteur des créatures modifiables doit être dérivé de `configuredCreatures` ;
- le sélecteur des capacités modifiables doit être dérivé de `configuredSkills` ;
- sélectionner une entrée doit recharger la fiche complète depuis ce même propriétaire actif.

Un catalogue legacy, un catalogue natif de démarrage, un template de migration ou une liste statique peut servir à **initialiser** ou **migrer** une fiche, mais il ne doit jamais rester la source du sélecteur de modification une fois la fiche présente dans le propriétaire actif.

En particulier, après un import ou un remplacement par ID stable :

- le sélecteur doit être rafraîchi depuis le propriétaire actif ;
- la sélection doit restituer la version remplacée, pas le template historique portant le même ID ;
- une capacité native/laboratoire présente dans `configuredSkills` doit rester visible même si elle n’existe pas dans un catalogue legacy ;
- aucun merge avec un ancien template ne doit intervenir lors d’un simple changement de sélection.

Interdits :

- remplir le sélecteur actif directement depuis un catalogue legacy alors que `configuredSkills` ou `configuredCreatures` existe ;
- recharger une fiche depuis une autre source que celle qui possède réellement son état actif ;
- masquer une capacité active parce qu’elle n’existe pas dans une liste historique ;
- réintroduire silencieusement une ancienne version d’une fiche après remplacement ;
- maintenir deux chemins de lecture concurrents pour la même fiche selon qu’elle vient d’un preset, d’un catalogue natif ou d’un import utilisateur.

### 33.10. Sentinelles obligatoires après remplacement d’une fiche

Pour toute future intégration d’une créature ou capacité exportée qui remplace un ID existant, les tests doivent vérifier au minimum :

1. l’ID existe une seule fois dans le propriétaire actif ;
2. le sélecteur de l’éditeur expose cet ID depuis le propriétaire actif ;
3. sélectionner cet ID recharge exactement la fiche active complète ;
4. les valeurs spécifiques apportées par l’export remplacent bien les anciennes valeurs portant le même ID ;
5. une autre fiche native connue du même sélecteur reste accessible afin de détecter une liste devenue partielle ;
6. un aller-retour `fiche active -> champs éditeur -> draft normalisé` ne réintroduit pas l’ancien template ni ne perd les champs représentés ;
7. après import/remplacement, le sélecteur est rafraîchi avant toute validation UI.

Si un test montre que les données sont correctes dans le propriétaire actif mais fausses dans l’éditeur, la correction doit viser le chemin de **lecture/rechargement UI**, et non modifier les données pour compenser l’affichage.


### 33.11. Une mise à jour de capacité ne modifie jamais le loadout par effet de bord

Une capacité déjà existante peut être modifiée dans l’éditeur sans que ses références d’équipement soient recréées ou déplacées.

En particulier, modifier seulement des métadonnées ou paramètres de capacité comme :

- `requiredLevel` ;
- coût d’énergie ;
- cooldown ;
- timings ;
- dégâts / effets ;
- présentation ;
- audio ;
- limite d’utilisations ;

ne doit jamais :

- retirer la capacité de `configuredSkills` ;
- changer son identifiant stable ;
- supprimer son ID d’un loadout de créature ;
- l’auto-équiper dans un autre slot ;
- déplacer silencieusement la capacité vers un autre slot.

La logique d’auto-placement d’une capacité nouvellement créée peut exister pour l’UX de création, mais elle est interdite dans le chemin `update`.

Après une mise à jour réussie :

1. la fiche sauvegardée doit rester sélectionnée dans la bibliothèque active ;
2. l’éditeur doit recharger la fiche active depuis `configuredSkills` ;
3. les sélections de loadout déjà présentes doivent être conservées par ID stable ;
4. la progression ne fait que décider si une capacité configurée est actuellement active en combat ; elle ne supprime jamais la configuration planifiée.

Si le type de slot `standard / ultimate` est modifié explicitement par l’utilisateur, le loadout peut devenir incohérent et demander une correction explicite ; aucune migration automatique silencieuse n’est autorisée.

## 34. Validation réelle obligatoire des assets — aucun placeholder ne peut être déclaré GREEN

Cette règle est permanente et s'applique à tout asset visuel, audio ou média produit, importé, découpé, renommé, catalogué ou raccordé dans le laboratoire.

Un asset n'est jamais considéré comme « créé », « intégré », « stocké », « prêt », « terminé » ou GREEN uniquement parce que :

- un chemin existe dans GitHub ;
- un fichier portant le bon nom existe ;
- un `assetId` existe dans un catalogue ;
- un test vérifie seulement l'existence du fichier ou de la référence ;
- le renderer affiche quelque chose ;
- une séquence technique possède le bon nombre de frames ;
- la CI passe sans vérifier le contenu réel du média.

### 34.1. Définition obligatoire d'un asset réellement livré

Pour être déclaré réellement livré, un asset doit satisfaire cumulativement les contrôles suivants :

1. **Fichier réel** — le média binaire ou textuel final existe physiquement dans le dépôt cible attendu ;
2. **Contenu réel** — le contenu du fichier a été inspecté et correspond au visuel / son / média attendu, pas à un placeholder, une forme de test, un symbole, un fichier vide ou un substitut provisoire ;
3. **Nom et chemin** — le nom, l'extension et le chemin correspondent au contrat d'asset prévu ;
4. **Catalogue unique** — l'`assetId` canonique pointe vers ce fichier réel depuis le catalogue autoritaire, sans second catalogue concurrent ;
5. **Raccord runtime** — le vrai chemin de présentation consomme cet `assetId` et résout bien vers ce fichier ;
6. **Preview réelle** — lorsque l'asset est visible dans l'UI, une preview dédiée permet de vérifier le rendu réel sans fallback masqué ;
7. **Traçabilité Git** — le rapport final fournit le SHA du commit contenant réellement les médias livrés et le nombre exact de fichiers concernés.

Si l'un de ces contrôles manque, l'état doit être annoncé explicitement comme **PARTIEL**, **PROVISOIRE**, **PLACEHOLDER** ou **NON VÉRIFIÉ**. Il est interdit d'utiliser le mot GREEN pour faire croire que le livrable artistique ou média final est présent.

### 34.2. Placeholders et assets provisoires

Un placeholder est autorisé uniquement s'il est nécessaire à un jalon technique et s'il est déclaré comme tel dans :

- son nom ou son metadata quand c'est pertinent ;
- `LAB_CURRENT_WORK.md` ;
- le rapport utilisateur.

Un placeholder ne doit jamais :

- porter silencieusement le statut d'asset final ;
- remplacer un asset final sans mention explicite ;
- être renommé pour donner l'impression qu'il est définitif ;
- rester dans le catalogue final sans statut provisoire documenté ;
- servir de preuve qu'une planche ou un sprite final a réellement été intégré.

### 34.3. Vérification du contenu, pas seulement de la structure

Les tests structurels restent nécessaires mais ne suffisent pas.

Exemples de validations insuffisantes prises seules :

- `8 fichiers existent` ;
- `la séquence contient 8 frames` ;
- `l'URL répond 200` ;
- `l'assetId est résolu` ;
- `le DOM affiche une image`.

Pour les médias visuels, au moins une vérification du contenu réel doit être faite avant GREEN : inspection directe, comparaison avec la source validée, vérification de l'atlas / spritesheet, ou autre contrôle démontrant que le média attendu est réellement celui stocké.

Pour les médias audio, l'équivalent s'applique : le fichier doit être réellement présent, lisible et correspondre au son attendu, pas seulement exister sous un nom correct.

### 34.4. Rapport obligatoire après intégration d'assets

Tout rapport annonçant une intégration d'assets doit préciser au minimum :

- la source utilisée ;
- le nombre exact d'assets logiques ;
- le nombre exact de fichiers physiques ajoutés / remplacés ;
- les formats ;
- le chemin canonique ;
- le ou les `assetId` concernés ;
- le SHA Git exact ;
- le statut de vérification du contenu réel ;
- le lien de preview lorsque l'asset est visible en jeu.

Il est interdit de résumer ce rapport par « assets intégrés » si seule la structure technique a été raccordée.

### 34.5. Source générée dans ChatGPT vs dépôt GitHub

Le fait qu'une image, spritesheet, icône, son ou autre média ait été généré ou affiché dans une conversation ChatGPT ne signifie pas qu'il est stocké dans GitHub.

Ces états doivent rester distingués :

- **créé dans la conversation** ;
- **exporté / récupéré comme fichier** ;
- **découpé / transformé** ;
- **commité dans GitHub** ;
- **catalogué** ;
- **raccordé au runtime** ;
- **vérifié en preview**.

Aucune étape ne doit être déduite automatiquement de la précédente.

### 34.6. Interdiction de faux achèvement

Si un outil empêche la récupération du média source, si les octets ne sont pas accessibles, si la source originale n'est pas retrouvée ou si le contenu ne peut pas être inspecté, il faut le dire explicitement.

Dans ce cas, l'assistant doit :

1. arrêter la déclaration d'achèvement ;
2. conserver les tests et le diagnostic déjà réalisés ;
3. ne pas remplacer le média par une approximation non demandée ;
4. ne pas masquer le problème par un fallback ;
5. demander ou rechercher la source originale nécessaire ;
6. reprendre l'intégration seulement quand le livrable réel est disponible.

Cette section prime sur toute ancienne procédure qui considérerait l'existence d'un chemin, d'un catalogue ou d'un test structurel comme preuve suffisante qu'un asset final a été réellement livré.

## 35. Ergonomie de référence — aucun identifiant existant à taper (17 octobre 2026)

**Règle obligatoire pour tout nouveau contrôle d'auteur GenSrpG :** lorsqu'une valeur représente une référence vers un **élément, statistique, statut, marqueur, effet ou média existant**, l'éditeur présente un choix avec des noms lisibles depuis **le propriétaire de registre/catalogue actuel**. Il ne demande **jamais** à l'auteur de retaper le slug, `assetId`, canal de dégâts, ID de statistique ou ID de statut.

- Les choix intègrent les valeurs natives, importées, et celles ajoutées pendant la session via le registre existant. Les menus sont rafraîchis lors des changements de ce registre ; **aucune liste de choix dupliquée ou codée en dur** qui exclurait les futurs ajouts.
- Création d'une **nouvelle définition** : demander le nom libre à l'auteur, générer automatiquement un ID stable distinct de son libellé, et conserver l'ID à l'édition. La saisie libre d'un nom, d'une description ou d'une valeur numérique n'est pas une saisie de référence.
- Import d'une référence historique absente du catalogue actif : préserver visiblement la valeur comme **« référence conservée/manquante »**, sans la remplacer ni l'effacer silencieusement.
- Les relations multi-valeurs demandent un choix multiple ergonomique ou plusieurs menus explicites, **pas** une liste d'IDs séparés par des virgules à saisir. Préserver les données de l'auteur.
- Toujours tester la sélection et le rechargement en navigateur réel, notamment Android paysage ; une sentinelle qui renseigne artificiellement un ID technique sans passer par le menu ne suffit pas.

Toute UI d'édition encore équipée d'une référence texte historique doit être migrée par lots contrôlés, en respectant l'unique owner des registres concernés, **sans** multiplier les autorités ni modifier la mécanique du combat.


## 36. Charte artistique Capture — priorité de l'Atelier des animations (mise à jour du 20 novembre 2026)

**Point d'entrée obligatoire pour fabriquer toute animation de créature :** [🚩 Atelier de fabrication des animations](../00_ATELIER_ANIMATIONS_LIRE_EN_PREMIER.md), puis [index des standards](../atelier-animations/README.md) et **fiche exacte du standard et de la séquence choisie** (morphologie + action + vue). Lire également la [charte visuelle détaillée](LAB_CAPTURE_CHARTE_MODELES_ANIMATIONS_ICONES_V1.md).

### 36.1. Priorité contractuelle — aucune longueur universelle en frames

Lorsqu'une nouvelle animation est demandée **« avec le modèle / standard / preset X »**, les caractéristiques de la **séquence validée effectivement choisie dans l'Atelier** prévalent sur les chiffres, gabarits, exemples et anciennes recettes génériques (5, 6, 7, 8, 12, 16, 20 frames, etc.) écrits dans la charte ou ailleurs. Il n'existe **aucun nombre fixe par défaut** applicable à toutes les créatures ou à toutes les actions.

**Reproduire exactement, pour la séquence correspondante :**
- le **nombre de frames** (si le modèle choisi en comporte 6, produire **6 frames, pas 8, 12, 16 ou 20**) ;
- leur **ordre**, la succession réelle des appuis, poses-clés, impacts et transitions, sans allonger, compléter artificiellement, répéter ou supprimer des frames ;
- la **vue et l'orientation** (FACE adversaire et DOS joueur sont deux références indépendantes), la direction des mouvements et leur amplitude relative ;
- la **cadence, la boucle, la pause sur une frame ou le maintien final** quand la référence les définit ; ces propriétés ne doivent pas être copiées aveuglément vers le runtime si la compétence a un contrat temporel distinct.

Ne pas confondre deux séquences d'un même standard : le **déplacement** ne fixe pas le nombre d'images de l'**attaque**, et le **FACE** ne fixe pas celui du **DOS**. Par exemple, avec le standard **Cheval/Raiiven**, les quatre références sont : galop DOS **7**, attaque DOS **5**, galop FACE **6**, attaque FACE **5**. Le standard **Gorille/Gorice** contient quant à lui quatre références de **12** frames (déplacement FACE/DOS et charge FACE/DOS) ; la disponibilité officielle de ce second standard dépend de sa fusion dans l'index canonique.

Une variante comportant davantage ou moins de poses est possible **uniquement comme choix explicite de l'auteur**, identifié et validé comme nouvelle référence/variante de production. Elle ne peut jamais résulter d'une mise aux normes automatique vers « 12 frames » ou « 16–20 frames ». Si la référence n'est pas disponible, qu'aucune séquence ne correspond ou qu'un manifeste est contradictoire : **ne pas inventer de nombre**, retrouver la source et signaler le blocage. Sans standard sélectionné, définir le découpage avec l'auteur avant production.

### 36.2. Ce que les standards ne remplacent PAS

Le standard fixe la **chorégraphie**, jamais l'identité visuelle d'une créature. Les fichiers maîtres approuvés de la nouvelle créature (FACE et DOS) restent l'unique référence de son apparence, de sa silhouette, de sa palette et de son anatomie ; ne pas recolorer Raiiven/Gorice et l'appeler une nouvelle créature. Respecter les contraintes de qualité : transparence réelle, canevas approprié, marges de sécurité, ancrage, continuité anatomique, interdiction des rotations de vue non voulues, comparaison frame par frame, planches de revue et **vraie preview animée** avant approbation explicite.

Les copies historiques peuvent présenter des écarts techniques connus (frame 01 d'une ancienne animation non certifiée pixel-identique au maître, marges anciennes insuffisantes). Leur conservation **comme références de mouvement** ne dispense pas une **nouvelle production** de satisfaire les exigences de qualité actuelles ; ne jamais altérer ni présenter les originaux comme corrigés.

L'Atelier est un **catalogue documentaire de standards**, pas un nouveau moteur, une nouvelle bibliothèque d'assets ou un deuxième catalogue runtime. Les médias et identifiants canoniques restent chez leur propriétaire existant. Aucune intégration PWA/combat automatique. Préserver les originaux et archives.

### 36.3. Contrôles de sortie obligatoires

Avant de déclarer une animation terminée, vérifier le standard et la séquence exacts (chemin, action, vue, manifeste et statut), le compte réel de frames et leur **ordre pose par pose**, les rythmes de lecture et de fin, l'absence de coupure et la fidélité aux maîtres. Produire des previews FACE/DOS correspondant aux vues demandées, demander l'approbation artistique et appliquer la section 34 (contrôle du **vrai média**, pas seulement du frameCount).

La présente section remplace **uniquement** les anciennes valeurs *génériques* sur le nombre de frames et la recette de mouvement. Elle ne modifie ni l'autorité de l'Animation Core, ni les règles de combat, ni les protections d'assets, ni les gates CI/GREEN.

## 37. Livraison coordonnée multi-branches et reprise inter-fils (26 octobre 2026)

La procédure opérationnelle obligatoire est [LAB_DELIVERY_WORKFLOW_V1.md](LAB_DELIVERY_WORKFLOW_V1.md). Elle complète les §§ 14–18, 26–28, 32 et 34 sans affaiblir les contrôles GREEN.

- `gh-pages` est la version exécutée du laboratoire ; `global-assets` est le propriétaire du catalogue et des médias ; `work/<lot>` est la branche temporaire. Ne jamais confondre `main` avec l'éditeur publié.
- Une demande utilisateur est un **lot de livraison de bout en bout**, même si plusieurs branches doivent être mises à jour.
- Pour un média : source réelle, fichiers, manifeste, catalogue canonique sur `global-assets`, résolution dans l'éditeur `gh-pages`, test navigateur du sélecteur et preview sont **tous obligatoires** avant de déclarer le raccordement terminé.
- Avant toute publication, relire les SHAs distants pour éviter d'écraser les travaux d'autres fils ; tenir `LAB_CURRENT_WORK.md` à jour pour une reprise indépendante de la conversation.
- Ne pas demander à l'utilisateur de répéter des dépôts déjà accessibles ni publier un rapport d'achèvement sur la seule présence de fichiers.
- Toute CI rouge reste rouge : un test ciblé réussi ne permet pas d'annoncer GREEN à la place de la suite requise.

## 38. Toute nouvelle mécanique reçoit sa règle d'équilibrage (21 décembre 2026)

**Règle bloquante.** L'indicateur d'équilibrage de l'éditeur (voir [LAB_BALANCE_ANALYSIS_V1.md](LAB_BALANCE_ANALYSIS_V1.md)) simule les effets et statuts des compétences et les convertit en PV-équivalents. Un type qu'il ne connaît pas est **ignoré** (compté 0) et seulement signalé « Effet non évalué : … » ou « Statut non évalué : … » : l'indice de la créature devient faux sans que rien ne casse.

Donc, à chaque création d'une nouvelle mécanique (nouveau `kind` d'effet de compétence ou de statut, par exemple « Confusion », nouveau déclencheur, nouvelle condition) dans le moteur Combat (`src/core/combat/`, notamment `status-effect-runtime-v1.js`, `action-resolver.js`) ou dans l'éditeur, le même lot doit aussi :

1. **Ajouter sa règle de valeur** dans l'évaluateur `src/core/balance/capture-balance-evaluator-v1.js` :
   - nouveau statut → un `case` dans `applyStatus()` (le `default` écrit « Statut non évalué ») ;
   - nouvel effet → un `case` dans `applyEffect()` (le `default` écrit « Effet non évalué ») ;
   - la valeur va dans le bon critère (offensive, résistance, contrôle, énergie, mobilité, synergies) et suit le comportement réel du moteur (durée, cumul `stacking`/`maxStacks`, cible, cible alliée ou ennemie).
2. **Mettre les coefficients dans les données**, pas en dur : `data/capture/capture-balance-config.v1.json` (même principe que la § 7 de cette charte et la § 24 de la charte centrale).
3. **Ajouter un test** dans `tests/unit/capture-balance-evaluator-v1.test.mjs` qui prouve, sur une créature utilisant la mécanique : (a) qu'aucune note « non évalué » n'est produite pour ce type ; (b) que la mécanique change bien la valeur dans le critère attendu (créature avec / sans la mécanique).
4. **Mettre à jour** [LAB_BALANCE_ANALYSIS_V1.md](LAB_BALANCE_ANALYSIS_V1.md) si la mécanique ajoute une hypothèse ou une limite, et ajouter une alerte statique si un réglage de la mécanique peut être abusif (ex. durée de contrôle excessive).

Une mécanique livrée sans sa règle d'équilibrage n'est **pas terminée** (§ 27). Si la valeur est encore incertaine, livrer une première estimation prudente, documentée et testée, jamais l'absence de règle.
