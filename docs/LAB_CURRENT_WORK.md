## 2026-12-07 — Cinq humanoïdes : raccord graphique (WORK / NON GREEN)
- Base global-assets 4f94ba2f89d3388a3f681ef2b67122216df59bfb ; branche existante assets/humanoides-combat-20261207 ; PR #415. Propriétaire Asset Library.
- Périmètre : 15 PNG auteur (10 sprites déjà vérifiés, 5 icônes corrigées), 5 métadonnées, catalogue canonique, test ciblé et adaptation du compteur portrait historique pour les ajouts. Aucun changement de gameplay, autres médias ou PWA.
- Source icônes : commit baa6d9aa57b87b325a1fc38c4a55c65fb90f2906, ZIP auteur, CRC vérifiés, PNG RGBA 512×512 décodés, alpha et marges 24–29 px contrôlés. Aucun redessin ni recompression. Profil biped par défaut.
- Gates : CI sur SHA exact, contrôle de la bibliothèque et validation avant publication. Pas de checkpoint GREEN anticipé.

## 2026-12-02 — Carglasse : découpe source (WORK / NON GREEN)
- Base global-assets 3169aaf8ead839683b40d9a17ce4ad1b8ff8cfb6; checkpoint checkpoint/lab-start-carglasse-decoupe-20261202; branche work/lab-carglasse-decoupe-20261202.
- Propriétaire Asset Library. Défaut reproduit dans les PNG runtime : tiers égaux de la planche 2172×724, face/dos tronqués, fragments voisins dans dos/icône. Source archive auteur main, blob 179ec9f73b9cc593a181a09f15b2f8845279baee; planche examinée réellement.
- Périmètre : trois PNG Carglasse, preview, meta provenance, script et workflow dédiés. Catalogue/IDs, autres assets, gameplay et UI protégés. Découper aux intervalles transparents x=827,1635, garder alpha, 512×512, marge 48, échelle commune face/dos. Risque : extrémités déjà tangentes au bord dans la source originale, aucun redessin.
- Gates : hash archive, découpe, dimensions, alpha, marges, CI complète, inspection des vrais PNG, PR global-assets, pas de publication avant GREEN.

## 2026-11-18 — Veldra : cinq icônes et effets 16f (WORK / NON GREEN)
- Source ZIP auteur dans `global-assets/_incoming`, base `2fa8f2ea`, checkpoint `checkpoint/lab-start-veldra-skill-media-20261118`, travail isolé `work/lab-veldra-skill-media-20261118`.
- Périmètre, propriétaires, fichiers autorisés, protections, tests et risques : `docs/LAB_VELDRA_SKILL_MEDIA_2026_11_18.md`. Pas de second moteur/catalogue, pas de modification des données gameplay.
- Gates : import réel 10 médias, contrôle des octets et frames, catalogue unique, CI sur SHA exact et réelle inspection; checkpoint GREEN puis promotion non forcée `global-assets`. Raccord des capacités sur `main` dans un lot séparé.

## 2026-11-17 — Raccord manquant des animations POURPRE (face adversaire 12f)

- **Constat** : les animations DOS Pourpre (course/attaque 8f) existent et fonctionnent dans la bibliothèque; aucune animation FACE Pourpre dans le catalogue. L'archive auteur approuvée `_incoming/creature_pourpre_face_mouvement_attaque_12f_valide.zip` contient 12 images par animation et ses previews/atlas. **Pourpre n'est pas Violette.**
- **Base unique** : `global-assets@97e793e8e767570a617269d9209137fa3351c046` ; checkpoint START `checkpoint/lab-start-pourpre-face-12f-2026-11-17` ; WORK `work/lab-pourpre-face-12f-2026-11-17`.
- **Propriétaire** : Asset Library `global-assets`, seul catalogue `data/assets/catalog/global-visual-assets.v1.json`.
- **Périmètre** : uniquement `assets/library/capture/creatures/creature_pourpre/animations/{movement,attack}/opponent/**`, deux entrées au catalogue canonique, importeur, tests, documentation et workflow dédiés. Source ZIP conservé.
- **Protégés** : les animations DOS Pourpre déjà validées, les modèles statiques face/dos/icône Pourpre, toute la créature Violette, les autres espèces, compétences, gameplay, UI, GenSrpG, Exploration, `main`.
- **Vérifications** : SHA/CRC des sources, 24 PNG RGBA originaux, modèle maître sur frame 01, sécurité marges, 2 atlas 6144×512 WEBP, 2 previews animées, lecture catalogue via le vrai chemin, test RED→GREEN, CI complète sur SHA, checkpoint GREEN, publication fast-forward sous lease, CI sur la branche canonique.
- **Risque identifié par le manifeste d'origine** : les premières frames fournies diffèrent pixel à pixel du modèle maître. Vérifier et corriger exclusivement les frames nécessaires à l'identité avant publication, sans redessiner le reste ni masquer l'écart.
- **État** : import technique réussi sur work branch, 24 PNG + 2 atlas + previews et 2 IDs ; 349 tests verts, `SOURCE_MASTER_EQUALS_CANONICAL` vérifié, marges 42 px après correction ciblée. Publication finale/CI du SHA exact en gate ; voir `docs/LAB_POURPRE_FACE_ANIMATIONS_12F_2026_11_17.md`.

---

## 2026-11-16 — Raccord bibliothèque : créature POURPRE (dos course + attaque, 8 frames)
- Objectif : importer uniquement les deux archives approuvées dans `assets/library/capture/creatures/creature_pourpre/animations/`. La créature violette est **différente** et son dossier/assetIds ne doivent jamais être modifiés.
- Source : `_incoming/pourpre_course_dos_8f_corrigee.zip` et `_incoming/pourpre_attaque_dos_8f.zip`, SHA vérifiés.
- Base `global-assets@94a273be34b8b7e77c420dd53dc324e1d60f676b`, checkpoint `checkpoint/lab-start-pourpre-dos-animations-2026-11-16`, branche `work/lab-pourpre-dos-animations-2026-11-16`.
- Propriétaire : bibliothèque Capture `global-assets`, catalogue visuel canonique. Périmètre : médias POURPRE dos 8 frames, deux nouvelles entrées au catalogue, tests et scripts dédiés, docs. Protégés : violette, autres créatures, `main`, `gh-pages`, éditeur, moteur, GenSrpg, Exploration.
- Tests : source ZIP SHA/CRC, PNG RGBA 512² (attaque rembordée sans interpolation), marge >= 42 px, atlas WebP pixel-identique, preview 8 vraies frames, ID uniques, test du vrai résolveur catalogue, `npm run ci`, CI SHA exact, checkpoint GREEN, publication FF sans force sous lease.
- État : travail en cours ; voir `docs/LAB_POURPRE_DOS_ANIMATIONS_8F_2026_11_16.md`. Ne pas revendiquer la publication avant le verdict CI et la lecture post-commit de `global-assets`.

---

## 2026-11-09 — Publication des 18 icônes de stats/éléments validées (global-assets)
- START global-assets@bfe94ebccfe53ed1a01f759b343bb8751565302e ; checkpoint `checkpoint/lab-start-ui-icons-18-2026-11-09` ; WORK `work/lab-ui-icons-18-2026-11-09`.
- ZIP auteur déposé `GenSRPG_UI_Icons_V1_2026-11-09_READY.zip`, SHA256 `0f19d0e96898ee954f0d8b774ee5b018a0d976090f6e53baaafeb49126f3c724`.
- Propriétaire unique `global-assets`; 18 WebP runtime, 18 PNG maîtres, +18 références au catalogue central existant, provenance et test. Aucun changement de gameplay ni nouveau registre de stats.
- CI exacte + checkpoint GREEN et publication en fast-forward, puis raccord client `main` (catalogue et cache) à vérifier.
- Détails `docs/LAB_UI_STATS_ICONS_2026_11_09.md`.

---

## 2026-11-09 — Import des 80 icônes futures capacités Monster Capture (2 séries de 40)

- **Demande** : importer les 80 icônes validées, depuis leurs deux ZIP déjà déposés dans la bibliothèque GitHub, vers les médias individuels et le sélecteur officiel des compétences. Ne créer aucune mécanique de compétence ni modifier les fiches auteur.
- **Charte** : une seule source visuelle `global-assets` et son catalogue `data/assets/catalog/global-visual-assets.v1.json`. `main` reste seul propriétaire de l'éditeur, des règles et du site. Ne pas développer l'éditeur sur `gh-pages` ni copier le moteur.
- **BASE** : `global-assets@453a6c6a8a666bbf80008fc1b3be1960dc4072fe`, CI success. START `checkpoint/lab-start-future-skill-icons-80-2026-11-09`. WORK `work/lab-future-skill-icons-80-2026-11-09`.
- **Sources exactes déjà présentes** : `assets/library/capture/icons/skills/Monster_Capture_40_icones_futures_capacites.zip` (14 686 804 octets, SHA256 `2921d374bbe3f782f12115d4200f6c20623b563d4c1af5eb098297b20c3bf110`, Git blob `633f3183db2f04dc77290f878225668608d58059`) et `Monster_Capture_Serie_2_40_icones.zip` (22 762 699 octets, SHA256 `891dea383160d05424f569046e7414baf4a6638740f8dbbab473e55fd4460351`, Git blob `9513b6c08172cb2525c3c5e1994a3776255e2da6`). Deux manifestes attestent chacun de 40 WebP réels 128×128 et des 40 sources PNG 512px.
- **Périmètre** : ajout strict de 80 WebP optimisés dans `assets/library/capture/icons/skills/icon_skill_*.webp`, 80 nouvelles entrées `pack:capture:icon-skill-...-01` au catalogue, manifeste de provenance, importeur reproductible, sentinelle, document de ce lot et journal. Les ZIP déposés restent intacts, aucune seconde copie des sources.
- **Protections** : toutes les 94 icônes déjà enregistrées et tous les autres assets, créatures, compétences, stats, systèmes, données de jeu, `main`, `gh-pages`, Exploration, PWA. Aucun auto-binding des capacités par leur nom.
- **Gates** : vérification ZIP complets et CRC, octets SHA256 et blob Git, exactement 80 WebP 128px distincts, unicité IDs et chemins, catalogue cohérent, CI entière, diff et checkpoint GREEN sur SHA final avant publication fast-forward sécurisée de `global-assets`. Vérification d'affichage dans l'éditeur publié distincte et sans annonce d'essai Android fictif.

---

## 2026-11-04 — Plante carnivore : armure de ronces DOS, masque de pointes 6f (lot médias)
- BASE `global-assets@2fb20599155718940c743a72557eb1d5d6d1ec86`, START `checkpoint/lab-start-thorn-armor-back-overlay-2026-11-04`, WORK `work/lab-thorn-armor-back-overlay-2026-11-04`.
- Source approuvée `_incoming/armure_ronces_plante_carnivore_dos_6f.zip`, 4 597 874 octets, Git blob `0587d83efb6a1a1f18f822e406065afec552a2d5`, SHA256 `d3cdba93cc9102b760a7fd0e0dc49e0b0f0ad9d6d524a10f6940388f7688a276`.
- Un seul nouveau média `pack:capture:sprite-armure-ronces-plante-carnivore-back-01` : 6 PNG RGBA 512², atlas WebP lossless 3072×512, vrai masque transparent de pointes, sans corps de créature, preview 6 poses, maintien de l'image finale pour statut défensif. Cible `assets/library/capture/sprites/skills/armure_ronces_plante_carnivore/back/`.
- Ancienne version FACE `pack:capture:sprite-armure-ronces-plante-carnivore-01` strictement conservée. Aucun auto-binding, aucune modification au gameplay/runtime, modèles ou autres médias.
- TDD sentinelle + import validé GitHub Actions #41852394408 SUCCESS au commit `595ea2c56dbbbb7539a548eb5517a5bc17f4f64c` (6 PNG RGBA, atlas source exact, preview masque, catalogue +1). Première tentative #41852006980 : push non-fast-forward après ajout de docs ; correction cause via rebase, pas de masquage. PR média #237. Attendre CI au SHA final puis checkpoint GREEN, merge global-assets et lot gh-pages pour cache / test navigateur avant déclaration complète.
- Contrat : `docs/LAB_THORN_ARMOR_BACK_OVERLAY_2026-11-04.md`.

---

## 2026-11-04 — Renard doré : animation attaque adversaire (12f) approuvée
- BASE `global-assets@b52d22afe6ff0c635547943c63b0b51aa1553e2f`, START `checkpoint/lab-start-renard-dore-attack-opponent-12f-2026-11-04`, WORK `work/lab-renard-dore-attack-opponent-12f-2026-11-04`. Source unique `global-assets/_incoming/RENARD_MAGIQUE_DORE_ATTAQUE_ADVERSAIRE_12F_VALIDE.zip` : 4 358 878 octets ; SHA256 `7106cbcdbd2d97a985dd496d79549cf999702bfae6b88aa322bea4f03a436c3b` ; Git blob `3355a2f465d03db5a617de284ef1253a602c16ea`. Vue adversaire, ondulation spirituelle, 12 PNG RGBA 512² (marge min 66 px), atlas WebP sans perte 6144×512 et preview WebP exact approuvé SHA256 `bb915db0f4ce66059e96f9bb293639f0d674e179d05a8245f064144157b73f57`.
- Périmètre : créer uniquement `animations/attack/opponent/` du renard doré et une entrée catalogue `pack:capture:creature-renard-magique-dore-attack-opponent-12-v1`, `frameCount=12`, `frameMs=115`, `playbackMode=once`, retour idle. Ne **pas** confondre preview en boucle et attaque jouée une fois, ni modifier maître, vue joueur, attaque joueur existante (ID historique movement/player déjà reclassé en attack), données auteur, FX, moteur ou autres créatures.
- TDD RED `tests/unit/renard-dore-attack-opponent-12f-assets-2026-11-04.test.mjs`, import strict `scripts/import_renard_dore_attack_opponent_12_2026_11_04.py` et workflow isolé, `npm run ci` sur les véritables médias, checkpoint GREEN, PR vers `global-assets`, CI post-fusion. Détails `docs/LAB_RENARD_DORE_ATTACK_OPPONENT_12F_2026-11-04.md` ; lot client `gh-pages` séparé ensuite pour version cache + Chromium. Frame 01 non certifiée pixel identique au maître ; aucune preuve inventée.

---

## 2026-11-04 — Lumilo : reclasser animation joueur 12f de déplacement en attaque (LOT MÉDIA, NON GREEN)
- Retour auteur: le vol ondulant 12f du Renard magique doré (Lumilo) n'est pas utile en déplacement pour ses capacités actuelles ; le ranger dans la bibliothèque **Attaque** pour la vue DOS/joueur, animation adversaire à produire séparément.
- **BASE immuable** : global-assets@4e6aa2cd09ed996fefb60674daeea31e811c1c8a ; START `checkpoint/lab-start-lumilo-attack-reclass-2026-11-04` ; WORK `work/lab-lumilo-attack-reclass-2026-11-04`. Pas d'édition directe sur global-assets, gh-pages, main, GensRPG ou Exploration.
- **Propriétaire unique** : catalogue `data/assets/catalog/global-visual-assets.v1.json` ; garder le seul ID stable `pack:capture:creature-renard-magique-dore-movement-player-12-v1` et les mêmes PNG/WebP, chemin source, hash et timings ; remplacer le rôle `movement` par `attack` sur cet asset, modifier la description et la destination sémantique du manifeste. L'ancien nom technique reste stable et ne constitue pas un second asset.
- **Fichiers autorisés** : catalogue global, manifeste `assets/library/capture/creatures/renard_magique_dore/animations/movement/player/movement.manifest.json`, sentinelles unitaires renard 12f existante + nouvelle classification, présent journal et rapport `docs/LAB_LUMILO_ATTACK_RECLASS_2026_11_04.md`.
- **TDD** : RED quand l'asset reste "movement" ; GREEN lorsque le sélecteur propriétaire de Capture classe l'asset comme attaque et ne le propose plus en déplacement, avec 12 frames inchangées, aucune animation FACE inventée, aucune altération d'autres modèles. CI globale de `global-assets` puis checkpoint GREEN sur SHA exact et PR; second lot client `gh-pages` requis pour invalidation du cache de catalogue et vérification de l'éditeur réel.
- **Protection** : ni auto-affectation à Lumilo ni réécriture de données auteur / sprites, aucune régression sur Charge solaire ; validation Android par l'auteur distincte.

---

## 2026-11-03 — Renard magique doré : déplacement joueur / vol ondulant validé (12 frames)
- BASE `global-assets@d4b106cfab32469421d97b9e952dffb55828567a`, START `checkpoint/lab-start-renard-dore-movement-12f-2026-11-03`, WORK `work/lab-renard-dore-movement-12f-2026-11-03`. La propriété des médias est `global-assets` et son catalogue unique ; ni `main`, ni le moteur, ni les autres créatures ne sont modifiés.
- ZIP exact `_incoming/RENARD_MAGIQUE_DORE_DEPLACEMENT_JOUEUR_12F_VALIDE (1).zip`, 4 840 282 octets, SHA256 `58f2869f7bfde8faea1f339d998eae8d2833a88d3bd89e9ca94e65adb1542d8a`, Git blob `88fe0398f9856580fa63f2aa96a4ed12703904b2`. Douze poses transparentes 512×512, marges ≥77px, atlas WebP horizontal 6144×512 avec alpha/pixels visibles identiques, previews WebP/GIF 12 images, boucle 120 ms/frame. Aucune inversion/retouche du modèle original, cadre 01 non certifié pixel-identique au modèle maître et donc marqué non certifié, sans faux GREEN.
- Contrat et scope `docs/LAB_RENARD_DORE_MOVEMENT_12F_2026-11-03.md` ; importer `scripts/import_renard_dore_movement_player_12_2026_11_03.py`, workflow isolé `import-renard-dore-movement-12f-2026-11-03.yml`, TDD RED `tests/unit/renard-magique-dore-movement-player-12-assets.test.mjs`. Ajouter un seul ID `pack:capture:creature-renard-magique-dore-movement-player-12-v1` au catalogue existant. Aucun équipement automatique : sélection dans l'éditeur existant.
- Critères : validation source intégrale et `npm run ci` après import réel, CI verte au SHA final, checkpoint GREEN, PR vers `global-assets`, contrôle postfusion. Lot client `gh-pages` séparé pour cache et vrai Chromium, puis CI et Pages. Validation Android humaine reste distincte.

---

## 2026-11-03 — Armure de ronces Plante carnivore 6f : masque seul (EN COURS)
- BASE global-assets@dc398a0056e46b267b66cb1f1c753925c86d8517 ; START `checkpoint/lab-start-thorn-armor-overlay-2026-11-03` ; WORK `work/lab-thorn-armor-overlay-2026-11-03`.
- Source artiste : `_incoming/armure_ronces_plante_carnivore_6f.zip` (4 439 017 octets), Git blob `97750b8ab5cb623c6aa8e8aa6bf3b5c3e241249d`, SHA256 `0ec7c6cd52bc8a3677c214bf9d49a8e45f34a6ce7d285179e811313e95ddfcac`.
- Une seule entrée `pack:capture:sprite-armure-ronces-plante-carnivore-01` dans le catalogue global-assets ; source runtime = 6 masques PNG RGBA 512×512 (sans créature), atlas WebP lossless 3072×512, prévisualisation et maintien frame 06. Prévisualisation compositée de référence non utilisée dans le jeu.
- Import terminé sur WORK au commit `6664921736b475f14a0c2354c2bbc5525f09c5ac` : GitHub Actions #41710724207 SUCCESS (source SHA/CRC, 6 PNG alpha, atlas lossless, preview animée, npm run ci). Le CI bot suivant était `action_required` et ne vaut pas GREEN. Gate final : CI 5 jobs au SHA humain, checkpoint GREEN, PR médias #224, puis cache gh-pages PR #225 et vérification sélecteur.
- Protéger les modèles FACE/DOS, tous les assets antérieurs, animations créatures, combat rules, capacités et GensRPG ; pas d'affectation auto.
- Détails : `docs/LAB_THORN_ARMOR_OVERLAY_2026-11-03.md`.

---

## 2026-11-03 — Gorice : déplacement animé 12f joueur + 12f adversaire (médias officiels)
- BASE `global-assets@e1eecf3cd93d388e646f141677aaf5139259157f`, START `checkpoint/lab-start-gorice-movement-24f-assets-2026-11-03`, WORK `work/lab-gorice-movement-24f-assets-2026-11-03`. Lot médias uniquement, pas de modification du runtime ni de `main` ou de `gh-pages` ; contrat détaillé `docs/LAB_GORICE_MOVEMENT_24F_2026-11-03.md`.
- ZIP auteur présent `_incoming/GORICE_DEPLACEMENTS_JOUEUR_ADVERSAIRE_24_FRAMES_VALIDES.zip`, 12 722 008 octets, SHA256 `4eb0515e387ba1bbad8ca193f6faed61029a4ed9a20004bff763f254abfc0948` et Git blob `1db42e0a4339bc6dfa3c5c0306fa251a5c7d68d1`. 24 images RGBA 512×512, marges min 57 px joueur, 43 px adversaire ; atlas 12×512 sans perte (équivalence pixel visible/alpha), GIF/WebP preview 12 images, mouvement bouclé, aucune inversion miroir.
- TDD RED : `tests/unit/gorice-movement-24f-assets-2026-11-03.test.mjs` refuse les deux IDs absents. Import GitHub Actions `import-gorice-movement-24f-2026-11-03.yml` avec script `scripts/import_gorice_movement_24f_2026_11_03.py`; sortie en branche après validation (run `41633169460` = SUCCESS). Le premier passage avait ajouté une séquence littérale `\\n` dans le JSON ; cause corrigée, pas de masquage.
- Fichiers autorisés : nouvelle sous-arborescence `animations/movement/player` + `opponent` de Gorille, 2 nouvelles entrées au catalogue unique, importeur et son workflow, sentinelle, ce journal, rapport. Le reste (attaques Gorice, images maîtres, FX, créatures, règles/éditeur) est protégé.
- Critère : CI `npm run ci` sur SHA documentaire final, checkpoint GREEN exact, PR vers `global-assets`, CI postfusion. Second lot `gh-pages` séparé pour cache + vrai test éditeur. **Frame 01 non certifiée identique au maître** ; validation artistique de la preview ne remplace pas cette preuve ; journaliser sans l'affirmer.

---

## 2026-11-03 — Gorille des glaces, attaque chargée adversaire : source validée et importée (PR #214)
- START global-assets@0042455482b9b1b4f6c9c040a5b4be3293b334f1 ; checkpoint `checkpoint/lab-start-gorille-glaces-charge-opponent-2026-11-03` ; branche `work/lab-gorille-glaces-charge-opponent-2026-11-03`.
- ZIP initial `_incoming/gorille_des_glaces_adversaire_charge_12f.zip` conservé comme source refusée pour défauts de découpe (SHA Git 75ecdfd79c47e748d25a720d40f2bb884bdd847b). Aucune modification des poses artistiques approuvées.
- Source technique corrigée vérifiée : `_incoming/Gorille_Glaces_Adversaire_12F.zip`, Git blob `73dfb24b904103a5278f533bea21b73c19c20ba4`, SHA256 `487b1cc772c4dcf1f4daa541ec99f6c04eaaf88bc8e27d19e6c3db201e2d84ba`.
- Workflow d'import #41558245884 SUCCESS : CRC, SHA, 12 PNG RGBA 512×512, alpha/bords, poses distinctes, atlas lossless 6144×512 identique aux frames, preview 12f, catalogue ID unique. Import commit `81ff592ddb2bb5b40131e1b6529c679d27ec2d4d`.
- Média : `pack:capture:creature-gorille-des-glaces-attack-opponent-12-charge-v1`, `once`, frame 12 maintenue durant charge/canalisation. Test sentinelle `tests/unit/gorille-glaces-charge-opponent-12-assets.test.mjs`.
- Périmètre strict : ajout d'une animation `opponent` uniquement ; l'animation `player`, les modèles runtime, les autres créatures, compétences et le moteur sont protégés. Pas d'auto-affectation.
- Reste : obtenir CI 5 jobs sur SHA final, checkpoint GREEN exact, promouvoir PR #214 vers `global-assets`, actualiser l'unique catalogue consommé par `gh-pages` via révision du cache, vérifier CI/deploy et chemin de chargement public. Ne pas déclarer GREEN/publik avant preuves.

---

## 2026-11-02 — Gorille des glaces : attaque chargee/canalisee joueur 12f
- Source: global-assets:_incoming/gorille_des_glaces_canalisation_corrigee_12f.zip; source SHA256 379afd5861977a636059dd8453e67fb3d622fe78d52830a08f58562f6dba390b; Git blob 5891b83b944b9d7735d118fdc0e90c2367b4a91c.
- BASE global-assets@bef5aaed06bc823ecafc43e2249310cb4c2ccfce; checkpoint/lab-start-gorille-glaces-charge-player-2026-11-02; work/lab-gorille-glaces-charge-player-2026-11-02.
- Périmètre : 12 PNG 512×512, atlas horizontal WebP lossless 6144×512, previews, manifeste, catalogue +1 asset. Hold frame 12; autre bras en retrait. Aucun auto-binding.
- Protégés : runtime, autres créatures, gameplay, compétences, main et gh-pages. Tests source réels + CI obligatoires avant GREEN.

---

## 2026-11-01 — Remplacement officiel du mur de glace arcanique par le modèle brut 2.5D approuvé
- BASE source des médias `global-assets@b724f7fbd0c9229a5874a54809546ab64d576e78` (ZIP auteur déjà dans la branche). START `checkpoint/lab-start-ice-wall-raw-replace-2026-11-01`; WORK `work/lab-ice-wall-raw-replace-2026-11-01`. Aucun changement directement sur `main` ou sur `gh-pages` dans ce lot.
- ZIP exact GitHub : `_incoming/MUR_GLACE_LABO_COMBAT.zip`, 3 431 755 octets, SHA256 `7e47f59f6424a7073f11670ac9424dfec5e2435fd4f1aed1e40acfb8ef9a6ad5`, blob Git `c1812d522112dd2b2882a2ed9ca9c315b20da89a`. Remplacement autorisé des **médias d'une seule variante** `mur_glace_arcanique`, identifiant existant `pack:capture:sprite-mur-glace-arcanique-01`. Deux autres murs protégés, catalogue unique conservé.
- Périmètre fichiers : `scripts/replace_mur_glace_raw_2026_11_01.py`, `.github/workflows/replace-mur-glace-raw-2026-11-01.yml`, `tests/unit/capture-ice-wall-raw-approved-2026-11-01.test.mjs`, `assets/library/capture/sprites/skills/murs_glace/mur_glace_arcanique/**`, `assets/library/capture/sprites/skills/murs_glace/sequence.json`, `data/assets/catalog/global-visual-assets.v1.json`, `docs/LAB_CURRENT_WORK.md`, rapport `docs/LAB_RAW_ICE_WALL_ASSET_REPLACEMENT_2026-11-01.md`. N'écraser aucun PNG d'autre créature ou autre mur.
- Contrôles : 12 PNG RGBA 512², marge alpha >= 42 px pour alpha >=8, WebP lossless 6144 × 512 pixel-identique sur les 12 tuiles, source et Git blob stricts, frame finale mur complet, image persistante après construction (contrat existant); GH Actions importe et commit uniquement dans cette branche ; npm CI puis PR vers `global-assets`; postmerge CI avant promotion officielle.
- Synchronisation distincte du consommateur `gh-pages` après cette PR : augmenter révision cache de `src/assets/global-visual-library.js`, vérifier physique l'arène et la forme du mur, CI/Pages. Pas de nouvelle autorité ni de changement des HP/collisions.

---

## 2026-11-01 — 3 murs de glace invocables (source artiste et animation persistante)
- Dépôt auteur vérifié `global-assets:_incoming/pack_murs_glace_suite_36_frames.zip` (15 386 792 octets, SHA256 `4cf5ac450117c0111079d0cf32caa26acd3d786e5d8d1e022c6d68d197bd03d1`, blob Git `29e729c96d23b2988c985cea94b139e8fc7c8458`).
- Base médias `global-assets@30b5c0ecdf70cb59a38c31e90764ed9da59bbf38` ; checkpoint `checkpoint/lab-start-ice-persistent-walls-assets-2026-11-01`, travail `work/lab-ice-persistent-walls-assets-2026-11-01`; éditeur cible `gh-pages@4e825e466a9943ad43b4663fe0ae253bfb153fe9`.
- 43 fichiers source conservés à l'octet (36 PNG transparents 512x512, 3 GIF animés, 3 manifests, aperçu commun) ; 3 atlas WebP sans perte 6144x512, lus pixel à pixel, prévisualisations et provenance `assets/library/capture/sprites/skills/murs_glace/`. IDs officiels `pack:capture:sprite-mur-glace-01`, `pack:capture:sprite-mur-glace-herisse-01`, `pack:capture:sprite-mur-glace-arcanique-01`, catalogue unique `global-assets`.
- Métadonnées `playbackMode=once`, `holdLastFrame=true`, `persistentFrameIndex=11`. La fin de l'animation reste une barrière complète. Le propriétaire des PV et de la disparition est Combat State/Damage, jamais le sprite.
- TDD RED `tests/unit/capture-persistent-ice-walls-assets-2026-11-01.test.mjs`, import GitHub Actions script versionné `scripts/import_ice_persistent_walls.py`, contrôle complet `npm run ci` vert avant commit médias.
- Après publication médias : synchroniser éditeur gh-pages et cache v48, implémenter la lecture initiale en 12 frames puis maintien du cadre final dans `CombatEntityOverlayV1` (aujourd'hui statique), valider Chromium réellement connecté à la bibliothèque, absence de réinitialisation après impact, suppression à 0 PV et compatibilité anciens murs. Aucune promotion automatique de `main`.
- Statut : médias prêts sur branche de travail; livraison complète en attente de PR global-assets + gh-pages / CI et Pages.

---

## 2026-10-31 — Quatre icônes de glace Monster Capture — lot visuel

- **Demande** : publier Poing de givre, Brouillard givrant, Armure de glace et Barrière de glace, quatre icônes originales déjà générées dans le fil, dans le sélecteur officiel de compétences du labo combat.
- **Gouvernance** : autorité exclusive `global-assets` et catalogue unique `data/assets/catalog/global-visual-assets.v1.json`. Base `b3764c86cbcc3472dcf4dba2bf67c28f7e8d1a17` (CI SUCCESS `41225618676`), checkpoint départ `checkpoint/lab-start-ice-skill-four-icons-2026-10-31`, branche `work/lab-ice-skill-four-icons-2026-10-31`.
- **Sources réelles** : quatre fichiers images PNG 1254×1254 originaux, distincts, dont le quatrième « Barrière de glace » récupéré depuis l'original imagegen de la conversation. Export sans nouvelle génération, masters PNG 512×512 et runtime WebP RGB 128×128 q84 LANCZOS ; SHA256 individuels tracés au manifeste.
- **Portée** : ajouter exclusivement les 4 vrais `assets/library/capture/icons/skills/icon_skill_{poing_de_givre,brouillard_givrant,armure_de_glace,barriere_de_glace}_01.webp`, 4 IDs de catalogue `pack:capture:icon-skill-{poing-de-givre,brouillard-givrant,armure-de-glace,barriere-de-glace}-01`, provenance, sentinelle TDD, documentation et cette déclaration.
- **Protections** : toutes les autres ressources, notamment les sprites de glace déjà en chantier, compétences `configuredSkills`, loadouts et créatures, `main`, `gh-pages`, moteur et éditeur. Pas de double autorité, aucun auto-binding sans ID fiable de capacité ; les 4 icônes sont sélectionnables dans le sélecteur alimenté directement par le catalogue officiel.
- **Protocole** : RED prouvé avant inclusion médias, comparaison octet par octet des vraies images, RIFF/WEBP 128px, SHA256+SHA Git, vérification des 4 IDs uniques et de la résolution catalogue→ressource, CI complète, revue du diff, checkpoint GREEN sur SHA testé, fast-forward protégé de `global-assets` après contrôle de concurrence. Test visuel mobile utilisateur distinct.
- **Correctif sentinelle inter-lots (cause racine)** : la CI du commit d'import `2108bfada5d84659bed07520e375cd6058f13529` a détecté un `assert.equal(cat.assets.length,287)` dans `tests/unit/capture-ice-ground-spike-fog-2026-10-31.test.mjs`, qui interdisait tout nouvel asset légitime. Remplacé sur la branche par un contrôle exact des trois IDs du pack `glace_suite/` et par ses vérifications médias existantes, sans modifier les trois sprites. Ce fichier de test est exceptionnellement ajouté au périmètre du lot pour débloquer les évolutions du catalogue unique, sans masquer de régression.


---

## 2026-10-31 — Glace : zone gelée / pointe de glace / brouillard gelant (lot médias)
- Source ZIP originale déjà déposée par l'auteur : `_incoming/pack_sprites_glace_suite_36_frames.zip` (13 489 375 octets ; SHA256 `33f5dce30a96a52990f53e652b21ec0c840f1ab4917c756d2ccfc01135dc1506`, Git blob `7fdd00d190a9c8fd142b465ba7c1befd39602ae6`).
- Base médias `global-assets@92c4af94aa64eee1a1d3d1179a0eb67b851cacdf`, éditeur référence `gh-pages@73da6929a388892737f3bc1a65cd99a6d70e9fef`, START `checkpoint/lab-start-ice-ground-spike-fog-2026-10-31`, lot `work/lab-ice-ground-spike-fog-2026-10-31`.
- ZIP complet 43 fichiers : 36 PNG RGBA 512x512, 3 GIF 12 frames, 3 manifests, aperçu regroupé. Réutiliser l'importeur de médias GitHub Actions sous `scripts/import_ice_ground_spike_fog.py` (même flux que la Boule de neige), générer 3 vrais atlas WebP horizontaux sans perte (6144x512) et introduire exactement 3 entrées dans le catalogue unique `global-assets`.
- IDs cibles : `pack:capture:sprite-zone-gelee-01` (zone au sol, once + hold), `pack:capture:sprite-pointe-glace-01` (impact, once + hold), `pack:capture:sprite-brouillard-gelant-01` (zone, once + hold). Aucun changement de compétences ou stats, aucune autorité ajoutée.
- TDD RED : `tests/unit/capture-ice-ground-spike-fog-2026-10-31.test.mjs` (source, IDs et média) ; CI source et import ; ensuite publier `global-assets`, invalider la révision cache de l'éditeur `gh-pages`, tester trois sélecteurs et trois atlas WebP réels dans Chromium, CI et Pages GREEN au SHA final.
- Statut initial : en cours, ne pas annoncer GREEN sans preuves.

---

## 2026-10-31 — Boule de neige Glace : 3 sprites 12f (import médias, CI avant publication)
- Source utilisateur vérifiée sur `global-assets` : `_incoming/boule_de_neige_pack_complet_36_frames.zip`, 20 516 596 octets, SHA256 `a00b6b8272fc2dd960088c6814c0c6d193f063608e2183ab8ec94b6bc01d5abb`, blob Git `44b98ca229b569d3a64b63359fdad90f6b02e064`.
- Base médias `global-assets@51112a3143671c4d84aa2863fe4a83c2800ecef9`, base éditeur publiée `gh-pages@fd547799d318ce168a4a7ff00c445db7d6a5160a`, checkpoint START `checkpoint/lab-start-snowball-sprites-2026-10-31`, branche `work/lab-snowball-sprites-2026-10-31`.
- Périmètre : 3 animations `cast`, `projectile`, `impact` de 12 frames transparentes 512×512, 3 atlas WebP horizontaux 6144×512, séquences, previews, provenance et trois `assetId` dans le seul catalogue `data/assets/catalog/global-visual-assets.v1.json`. Aucun pouvoir d'import sur main, aucune capacité ni créature modifiée.
- Protocole : test RED `tests/unit/capture-snowball-sprites-2026-10-31.test.mjs`, vérification ZIP intégral/CRC/hash/36 PNG et 36 WebP, assemblage sans perte des 3 atlas, contrôle de la résolution et aperçu, puis CI obligatoire. Aucun GREEN ni publication sans contrôles complets.
- Livraison à achever : générer les médias physiques via workflow GitHub, PR vers `global-assets`, vérifier accès aux trois URL brutes, inspecter la révision de cache et le sélecteur public `gh-pages`, CI + preview, checkpoint final.

---

## 2026-10-29 — Liane épineuse : rayon 12f validé, extension puis enroulement

- **Demande / origine** : liane végétale épineuse sortant de la créature, se tendant vers la cible puis s'enroulant autour d'elle. Sprite de type rayon/beam ; le choix d'un ennemi dans sa réserve et son remplacement sont des règles de gameplay déjà distinctes et **non modifiées dans ce lot**.
- **Source réelle déposée** : `_incoming/GENSRPG_LIANE_EPINEUSE_RAYON_12F_WEBP.zip`, 5 636 465 octets, SHA256 `59e6ad68defadd3ef9d187665fb345aeb8c11ddeebc24d34124e539677aabec3`, Git blob `f45b36716e92ff779383f91eee10d34c60e96378`. Source vérifiée localement octet-à-octet contre Git (même Git blob), ZIP CRC OK, 20 membres, 12 frames WebP RGBA 512×512 distinctes, strip atlas WebP 6144×512 pixel-identique aux frames, preview WebP 12f, planches PNG et illustration source. `manifest.json` original conservé sans retouche.
- **Base connue** : `global-assets@4b727fe47693dd083c39e500ea66ace8d073e86d`; checkpoint existant `checkpoint/lab-start-liane-epineuse-rayon-2026-10-29` sur le même SHA ; branche `work/lab-liane-epineuse-rayon-2026-10-29` depuis cette base. Une seule autorité d'assets : `data/assets/catalog/global-visual-assets.v1.json` sur `global-assets`.
- **Périmètre** : importer les vrais fichiers originaux dans `assets/library/capture/sprites/skills/liane_epineuse_rayon/`, un `assetId` stable `pack:capture:sprite-liane-epineuse-rayon-01`, classé `travel` pour le sélecteur des visuels de rayon/projection, tags `beam`/`vine`/`nature`, sans prétendre modifier le contrat du moteur. L'animation d'origine joue une fois, durées variables (frames 1–7 150ms, frames 8–11 190ms, frame 12 650ms), phases extension 1–7 et enroulement 8–12. Le catalogue `frameMs` fournit un défaut de 150ms mais le manifeste de séquence documente les timings approuvés individuellement.
- **Fichiers autorisés** : nouveaux fichiers médias et provenance sous la racine cible, unique catalogue canonique, test RED→GREEN des médias réels et IDs, script import ZIP, workflow d'import Github Actions, et présent journal. Retirer l'archive `_incoming` après import sur la branche de travail (l'original reste traçable dans le commit parent Git).
- **Protégés** : tous les autres médias, compétences et créatures sauvegardées, moteur de ciblage/réserve et FX, UI/renderer, `gh-pages`, `main`, GenSrpg et Exploration. Aucune double autorité, aucun fallback/placeholder, aucune auto-affectation d'une capacité. Test mobile réel en jeu par l'auteur séparé.
- **Gates** : test sentinelle RED, source ZIP SHA/Git/CRC, 12 vrais WebP distincts avec alpha, atlas pixel-identique aux frames, preview 12f, SHA des sources, catégorie choisie par le vrai sélecteur, IDs uniques, CI intégrale, diff limité, checkpoint GREEN puis fast-forward sous lease, CI sur SHA canonique.
- **Import réellement vérifié** : RED au commit `648c1976d7d219298ed18b2c2f71a6006d2aacd4` (avant import). Le premier import a révélé que `sha256.json` fourni ne couvre pas l'image PNG source et contient un checksum auto-référentiel non vérifiable ; correction **dans le validateur uniquement**, les médias source n'ont jamais été modifiés. GitHub Actions import `40934578974` **SUCCESS**, commit médias `732b699314daa7da7bc2307e4888d12bb457ad1d`. Contrôles réels réussis : ZIP SHA256/Git Blob/CRC, SHA de tous les fichiers annoncés dans le manifeste, SHA indépendant de l'original non annoncé, 12 WebP transparents 512² distincts, atlas 6144×512 au pixel identique et preview WebP 12 frames, `npm run ci`. **23 fichiers physiques** sous `assets/library/capture/sprites/skills/liane_epineuse_rayon/` (20 membres originaux intacts + 3 fichiers techniques). Catalogue 280→281 entrées, sprites 166→167 ; exactement un ID.
- **Vrai chemin de sélection** : le sélecteur existant `gh-pages/src/ui/capture-editor-human-v2.js` autorise le rôle `travel` si `category:"travel"`, `assetType:"sprite"`, `mediaType:"image"` et `compatibility.uses` contient `editor`. Toutes ces conditions sont remplies par `pack:capture:sprite-liane-epineuse-rayon-01`. La forme `beam` est le rôle visuel prévu par le manifeste ; le fonctionnement de l'extension/enroulement en combat doit être validé par l'auteur depuis son smartphone et les phases/durées ne sont pas imposées au moteur par le catalogue.
- **Fin de lot** : CI finale sur SHA exact de la présente documentation, revue du diff, checkpoint `checkpoint/lab-liane-epineuse-rayon-green-2026-10-29`, puis fast-forward non forcé sous lease de `global-assets` et CI officielle. Aucune auto-affectation aux compétences ni modification des règles de réserve ennemie.

---

## 2026-10-29 — Trois icônes Nature Monster Capture : Spore soporifique, Graine de vie, Ronce

- **But** : intégrer les trois visuels déjà créés et acceptés dans la conversation à la bibliothèque officielle des icônes de compétences, sans régénérer les sources.
- **Propriétaire** : Asset Library `global-assets`. Base `global-assets@2bdc782aa256271f5dc4675a4f6da65faf74073b` (CI success), checkpoint START `checkpoint/lab-start-nature-three-skill-icons-2026-10-29`, branche `work/lab-nature-three-skill-icons-2026-10-29`.
- **Périmètre** : 3 WebP réels 128×128 dans `assets/library/capture/icons/skills/`, 3 nouveaux `assetId` stables `pack:capture:icon-skill-{spore-soporifique,graine-de-vie,ronce}-01` dans le catalogue unique `data/assets/catalog/global-visual-assets.v1.json`, provenance des médias, sentinelle TDD, documentation et ce journal.
- **Fichiers sources** : `floraison_des_spores_rêveuses.png`, `graine_magique_de_renouveau_verdoyant.png`, `fouet_de_lianes_épineuses_lumineuses.png` (tous 1254×1254 RGB originaux). Source livrée 512×512 PNG, runtime WebP 128×128 RGB, previews de vérification 128 et 48 pixels. Archive utilisateur ZIP + provenance SHA256 locales.
- **Intégration** : la bibliothèque `global-assets` reste autoritaire et l'éditeur `gh-pages` la charge déjà pour remplir `data-skill-icon` ; la sélection de chaque icône restera un geste de l'auteur. Aucun auto-binding par nom, aucune mutation des fiches auteur.
- **Protections** : toutes les icônes et FX existants, sprites, créatures, profils, compétences, `main`, `gh-pages`, GenSrpG et Exploration. Aucune seconde autorité ni raccourci runtime.
- **Gates** : TDD RED → données + 3 vrais médias → test sentinelle contenu/dimensions/hash/IDs → CI complète → revue diff → checkpoint GREEN technique → publication fast-forward sécurisée vers `global-assets`. Validation Android visuelle en jeu distincte.

---

## 2026-10-29 — Correctif Nuage de spores V2 : visibilité dans le sélecteur Projectile

- **Anomalie reproduite et cause racine** : l'asset validé `pack:capture:sprite-spores-expansives-projectile-sphere-02` est un FX radial (catégorie `skill` / `centerOnCaster:true` / `travelsToTarget:false`), et ne s'affiche pas dans la liste « Projectile » car il manque le tag `expanding`. L'éditeur LIVE `gh-pages/src/ui/capture-editor-human-v2.js` possède déjà le filtre `role !== "travel" || asset.category === "travel" || (asset.category === "skill" && tags.includes("expanding"))`. **Pas de changement du moteur nécessaire** pour le proposer dans cette liste.
- **Base / propriétaire** : `global-assets@40fb99d22cd89bb451d0af5c6df35df097334d86` ; checkpoint START `checkpoint/lab-start-spores-sphere-projectile-select-2026-10-29` ; branche `work/lab-spores-sphere-projectile-select-2026-10-29`. Autorité unique : `data/assets/catalog/global-visual-assets.v1.json`.
- **Périmètre limité** : enrichir **seulement** l'asset existant avec le tag officiel `expanding`, conserver `category:"skill"`, le même `assetId`, les 12 vrais WebP et leur empreinte, `presentationType:"radial-caster-cloud"`, `centerOnCaster:true` et `travelsToTarget:false` ; rendre son intitulé explicite « Projectile expansif » pour l'éditeur. Ajouter un test sentinelle ciblé qui échoue avant et réussit après. Aucune seconde entrée catalogue, aucun déplacement de fichier ni modification UI ou gameplay.
- **Protections** : toutes les autres ressources, compétences, créatures, configuration auteur, renderer, UI, `gh-pages`, `main`, GenSrpg et Exploration. Respecter la charte, RED → GREEN, CI totale, revue diff, checkpoint GREEN, publication fast-forward non forcé sous lease. Vérification Android distincte.
- **Test RED prouvé** : Actions `40843310415` échec prévu au commit `7121ebbb4e158fe58d037b90eb9dcabe08bebcc5` avec l'assertion `Missing expanding tag hid this FX from Projectile selector` ; la branche de départ était GREEN.
- **Correction racine** : commit `1a90d7131d80499e0609e74835561518f5b7341a` ajoute les seuls tags `expanding` et `projectile` à l'asset existant et clarifie son intitulé `Projectile expansif — Nuage de spores sphérique V2 (Nature / Poison)`. `category:skill` et `non-travel` conservés ; `assetId`, 21 fichiers sources, atlas, previews, cadence et règles immuables. CI `40843393852` **SUCCESS** sur ce SHA.
- **Validation / clôture** : vrai filtre de l'éditeur `captureEditorAssetMatchesRoleV1(asset, "travel")` autorise désormais cet unique asset via `tags.includes("expanding")`. Revue du diff, CI sur le commit final de documentation puis checkpoint `checkpoint/lab-spores-sphere-projectile-select-green-2026-10-29` et publication fast-forward non forcée dans `global-assets` sous lease. Le résultat prouve la sélection de média dans le menu Projectile, **pas** un nouveau comportement moteur de collision. Contrôle visuel mobile utilisateur distinct.

---

## 2026-10-29 — Nuage de spores sphérique V2 : bibliothèque Capture

- **Source auteur approuvée** : `_incoming/GENSRPG_NUAGE_SPORES_SPHERIQUE_AUTOUR_CREATURE_V2_12F_WEBP.zip` (5 632 585 octets), SHA256 `c7929d95dbbd1d456d81db1d3eb941a4fe0e77569448fd509d7cb7bd5073aa79`, blob Git `f9aa7dc0b0668ca3c2d61ef3a65d39ee56960efc`. 18 fichiers originaux, CRC valide, 12 WebP RGBA 512×512 originaux et atlas 6144×512, preview WebP 12 frames, source et planche PNG. L'original ZIP local et le dépôt Git possèdent le même blob SHA.
- **Source de vérité** : branche `global-assets`, catalogue `data/assets/catalog/global-visual-assets.v1.json`. Checkpoint de départ `checkpoint/lab-start-spores-spheriques-v2-2026-10-28`, SHA `4e938b32eb2b1e66ac110a82cd1f550b9c443ddf`, branche `work/lab-spores-spheriques-v2-2026-10-28`. Durant l'upload le canonique a progressé : fusion propre `c184e333bfc723076bcfb8d0b05f8867cd1be121` avec `global-assets@2377f0fd60364b1ed6a03d08ff357736e8d3bcff` préservant les nouvelles ressources tierces et l'archive auteur.
- **Périmètre** : 1 sprite logique `pack:capture:sprite-spores-expansives-projectile-sphere-02`, classe catalogue `skill` (nuage radial, PAS projectile voyageur), `frameCount:12`, 100ms/frame, `once`. Ajouter exactement les octets validés à `assets/library/capture/sprites/skills/spores_spheriques_v2/` ; 1 entrée dans le seul catalogue, manifeste de séquence et provenance, test RED, importeur, workflow GitHub, documentation. Ne pas confondre `presentationType=radial-caster-cloud` et une attaque `travel` ; le rayon, la collision et les règles de gameplay restent propriétaires du moteur existant.
- **Protégés** : les autres sprites/icônes et catalogues, moteurs/UI, `configuredSkills`, `configuredCreatures`, `gh-pages`, `main`, GenSrpg, Exploration. Aucun auto-raccord aux compétences sans export auteur. Pas de deuxième autorité ni de rustine.
- **Gates** : validation octet SHA/CRC, 12 vraies frames transparentes différentes, pixels atlas identiques aux images, preview animée, statut image d'origine préservé, 1 ID unique, test de résolution de catalogue, CI complète sur vrais médias, diff limité, checkpoint GREEN technique et publication fast-forward `global-assets` (lease obligatoire). Test visuel sur smartphone distinct.
- **Import et contrôle matériel** : test RED au commit `b72799c8edce2b4bd855c57169ca44ce24d06c2f`, puis action GitHub import `40839376441` SUCCESS (SHA Git/ZIP, CRC, 12 vrais WebP RGBA, atlas pixel-identique aux frames, preview animée et CI complète). Médias validés sur la branche de travail à partir du commit `bac80c572c96c62904108178b8f72c4fcc491d85`. **21 fichiers physiques** dans le nouveau répertoire (18 fichiers originaux + 3 fichiers de métadonnées/import), **1 asset logique** ; compteur 276→277 ressources, 165→166 sprites. Séquence `radial-caster-cloud`, `centerOnCaster:true`, `travelsToTarget:false`, 100 ms/frame, once. L'éditeur `gh-pages` consomme le catalogue canonique depuis `src/assets/global-visual-library.js`.
- **Clôture et publication** : valider la CI finale sur le dernier SHA, reviewer le diff contre `global-assets@2377f0fd60364b1ed6a03d08ff357736e8d3bcff`, créer `checkpoint/lab-spores-spheriques-v2-green-2026-10-29` sur le SHA de test, publier par fast-forward non forcé sous lease. Publication et validation smartphone distinctes. Le raccord *bibliothèque* ne prouve pas à lui seul que l'éditeur sache transformer ce visuel en projectile de zone radiale ; aucun changement moteur n'est revendiqué.

---

## 2026-10-28 — Défense florale 12f : import canonique unique, sans second lot
- Base `global-assets@4e938b32eb2b1e66ac110a82cd1f550b9c443ddf`, checkpoint `checkpoint/lab-start-fleur-defense-vfx-2026-10-28`, branche `work/lab-fleur-defense-vfx-2026-10-28`.
- Source approuvée : ZIP SHA256 `653c5012f182931b4add1bef4641ab8837e749358236dba6b33d5ed0c70f9169`. Médias importés et testés dans le lot parallèle au run #40773353976, transférés par SHAs Git identiques sur cette unique branche de publication. Pas de double assetId.
- Import matériel : 18 fichiers canoniques dont 12 PNG RGBA 512², atlas WebP 6144×512 et preview animée; ID `pack:capture:sprite-fleur-defense-01` dans l'unique catalogue `global-assets`.
- Changement strictement visuel : aucune capacité nouvelle sur `global-assets`. Spore soporifique est propriétaire du catalogue vitrine `gh-pages` sur PR #128.
- Tests : `tests/unit/capture-fleur-defense-vfx-2026-10-28.test.mjs`, contrôle des SHA source et médias, CI et preview ; statut technique à confirmer sur le SHA final avant checkpoint GREEN et fast-forward.

---

## 2026-10-28 — Sommeil Z : publier l'animation de statut approuvée (12 frames)

- **Source auteur** : `_incoming/GENSRPG_SOMMEIL_Z_12F_WEBP.zip`, 4 413 627 octets ; SHA256 `c54544b0d60519738ffa5bf81b1c5de57e1782d70eb5964fe65ee987449d02c6` ; blob Git `6d6e5d763e55133935726dbf95043ac9f1e1a445`. ZIP approuvé en conversation, 17 entrées/CRC valide, 12 frames WebP RGBA 512×512, atlas WebP 6144×512 et preview WebP 12 frames, planche de contrôle PNG.
- **Propriétaire unique** : catalogue `data/assets/catalog/global-visual-assets.v1.json` de `global-assets`. Source de départ `global-assets@a30333bb6da73c3c452506ad7997c5642536fa38` ; checkpoint de départ `checkpoint/lab-start-sommeil-z-vfx-2026-10-28`, branche `work/lab-sommeil-z-vfx-2026-10-28`. Le dépôt officiel ayant avancé pendant le téléversement, la branche a été réconciliée par un commit de fusion **non destructif** `e6d9279d51eabed6fe53e9ea500bacb10976a05c` sur `global-assets@22d59ab7bd98e90a582ac0b5aa290cd41457e03d`, préservant les commits concurrents et le ZIP original.
- **Objectif** : importer 1 sprite de statut `pack:capture:sprite-sommeil-z-status-01`, catégorie `skill` compatible avec le sélecteur des FX de statut ; animation en boucle 110 ms/frame, overlay au-dessus de la tête et suivi visuel de la créature. Les paramètres souhaités `loopUntil=status-removed` et `anchor=above-head` sont déclarés dans la donnée, sans modifier Stun, les états du jeu, le renderer ou les compétences.
- **Périmètre** : médias dans `assets/library/capture/sprites/skills/sommeil_z/`, catalogue canonique, manifeste de séquence et provenance, test RED, script d'import, workflow CI d'import et journal de chantier ; nettoyage du ZIP reçu après import (source toujours dans l'historique Git).
- **Protégés** : autres sprites et icônes, `configuredSkills`, `configuredCreatures`, UI/Combat Runtime/FX renderer, `gh-pages`, `main`, GenSrpG, Exploration, aucune double autorité, aucune auto-affectation aux compétences.
- **Gates** : octets source et Git SHA, ZIP CRC/chemins, 12 frames RGBA et alpha, 12 frames distinctes, atlas 6144×512 et preview 12f fidèles aux médias validés ; IDs uniques, vrai catalogue et chemin de résolution de l'éditeur, CI complète, revue diff, checkpoint GREEN, fast-forward non forcé vers `global-assets`. Essai mobile utilisateur séparé.
- **Import confirmé** : test sentinelle RED au commit `07f7774a664c9631ee0f62988f4feb1c42652c71` avant import. Action import `40741632025` **SUCCESS** (ZIP original SHA/Git blob/CRC, 12 frames RGBA distinctes, égalité pixels atlas/frames, preview animée, `npm run ci`). Médias importés au commit `37ff5a1db54eeed95a600e9298d6faa0ae90c50b` : 17 fichiers auteurs exacts + 3 fichiers de documentation/manifeste/provenance = **20 fichiers physiques**, 1 seul asset logique. Catalogue 274→275 ressources, sprites 163→164. Le vrai point d'entrée de l'éditeur Capture charge le catalogue global-assets par `GLOBAL_VISUAL_LIBRARY.catalogUrl`, sans créer de seconde bibliothèque.
- **Clôture** : checkpoint attendu `checkpoint/lab-sommeil-z-vfx-green-2026-10-28`, publication du commit final sous fast-forward de global-assets et CI finale sur SHA exact ; contrôle visuel Android séparé. Le moteur/état Stun reste inchangé : l'animation est **disponible dans la bibliothèque**, sans activation automatique d'une couche de Z tant que l'affectation FX de statut n'est pas réglée.

---

## 2026-10-28 — Graine sansue : 2 sprites approuvés (projectile et débuff à maintien final)

- **Source validée** : `_incoming/GRAINE_SANSUE_PROJECTILE_DEBUFF_2x12_WEBP.zip`, 9 566 663 octets, SHA256 `0f32fb77e24f8ad44c166fa78155f159bc2d85bc80f2464310cd65668ed74840`, blob GitHub `14b5778ca3efbe84d6edd03eeddb78aacb2a93d6`. 35 membres, ZIP CRC OK, 24 WebP de frames RGBA 512×512, deux atlas 6144×512 et deux previews animées 12f ; une image de maintien de débuff.
- **Base et provenance** : autorité unique `global-assets@f02cb4cdf806e33ca225ad53274b9fb57e4f4577` ; checkpoint de départ `checkpoint/lab-start-graine-sangsue-vfx-2026-10-28` ; branche `work/lab-graine-sangsue-vfx-2026-10-28`. Le ZIP auteur est déposé sur la branche de travail, et les octets locaux ont le même Git blob SHA que GitHub.
- **Objectif / propriétaire** : bibliothèque visuelle Capture, propriétaire du catalogue unique `data/assets/catalog/global-visual-assets.v1.json`. Deux `assetId` stables `pack:capture:sprite-graine-sangsue-projectile-01` (travel, 72ms, loop) et `pack:capture:sprite-graine-sangsue-debuff-01` (skill/status, 115ms, once + tenue frame 12 dans le manifeste). Destination `assets/library/capture/sprites/skills/graine_sangsue/`. La tenue sur la cible jusqu'à suppression du marqueur relève du runtime/éditeur existant, **pas de la seule importation de média**.
- **Fichiers autorisés** : les nouveaux médias au chemin cible, provenance/manifeste de séquences, la seule entrée de catalogue, test sentinelle, script importer, workflow GitHub Action, docs du lot et ce journal. La source ZIP est retirée du répertoire `_incoming` après import pour ne pas doubler les médias (source conservée dans l'historique Git).
- **Protégés** : sprites et icône préexistants, `configuredSkills`, `configuredCreatures`, UI/renderer, Combat Runtime, `gh-pages`, `main`, GenSrpG, Exploration. Aucune seconde autorité / rustine / auto-affectation de capacité.
- **Tests et gates** : RED par sentinelle manquante, SHA Git/ZIP/CRC + exactitude octet des fichiers, dimensions RGBA/alpha, 24 frames distinctes, atlas et previews exacts, manifeste et maintien final, catégorie et IDs uniques, CI complète sur vrais médias, revue diff, checkpoint GREEN et fast-forward non forcé de `global-assets` sous SHA attendu. Vérification smartphone par l'auteur séparée.
- **Résultat de l'import** : source ZIP byte-identique à la version validée, GitHub Actions import `40696824701` SUCCESS ; commit médias `28f98104ffd401bab25d458826fe7122a33d6ad4`. 35 fichiers auteurs conservés octet pour octet + 3 fichiers de métadonnées ajoutés = **38 fichiers dans la bibliothèque**, dont 24 frames WebP 512², 2 atlas WebP 6144×512, 2 previews animées WebP et 1 image de maintien final identique à la 12e frame débuff. Une entrée par ID, catalogue 272→274 assets, 161→163 sprites. La CI intégrale de l'import a réussi ; validation supplémentaire de la CI sur le journal d'intégration : GitHub Actions `40697238447` SUCCESS au SHA `c0e2c8ba214b43442651f2ea1fa1a37acd609ed4`. La présente clôture est l'unique modification documentaire suivante ; ses tests doivent être revalidés avant le checkpoint GREEN.
- **Clôture prévue** : checkpoint `checkpoint/lab-graine-sangsue-vfx-green-2026-10-28` sur le HEAD final testé, revue comparée avec la base, fast-forward non forcé du seul `global-assets`, vérification présence des médias et CI de publication. Aucun auto-raccord gameplay ; validation visuelle Android distincte.
- **Chemin réel de l'éditeur** : `gh-pages/examples/dom-demo/capture-editor-v2.js` charge `GLOBAL_VISUAL_LIBRARY.catalogUrl` depuis `src/assets/global-visual-library.js`, référencé sur `global-assets`; aucune modification du renderer n'est nécessaire pour sélectionner ces assetIds. La durée de vie du débuff ne devient pas automatiquement gérée par la simple présence de `holdLastFrame` en metadata ; toute configuration doit passer par le runtime/presentateur déjà propriétaire.

---

## 2026-10-28 — Icône Graine sangsue : bibliothèque Capture

- **Demande** : publier l'icône Graine sangsue (écrit aussi « graine sensue » dans l'échange), modèle source déjà généré et approuvé, sans retouche artistique, au format des compétences Monster Capture.
- **Owner unique** : bibliothèque visuelle `global-assets`. Base `global-assets@4b72ab532e79a23ba278bf3213c044d94d400409` ; checkpoint `checkpoint/lab-start-graine-sangsue-icon-2026-10-28` ; branche `work/lab-graine-sangsue-icon-2026-10-28`.
- **Périmètre** : un WebP 128x128 RGB dans `assets/library/capture/icons/skills/icon_skill_graine_sangsue_01.webp` ; une entrée `pack:capture:icon-skill-graine-sangsue-01` dans `data/assets/catalog/global-visual-assets.v1.json` ; provenance SHA, test sentinelle, preview de la vraie icône, documentation de ce lot et ce journal.
- **Source** : image originelle ChatGPT `graine_parasite_enchantée_aux_lianes_dorées.png` 1254x1254, SHA256 `39d8ccd4275b1792d0252454574cd71ae5608c16789b7998076c00e138d95065`. Exports PNG 512x512 et WebP RGB 128x128 LANCZOS, WebP q88. Le WebP source de publication a SHA256 `d7bd38c069960b81b48f84fa7ed4160a24f231af1dbd48a7b1c69ec28d8d7275` ; Git blob `14b471c44f563a77a8b750cf7fdc24dca379bc1a`.
- **Protégés** : icône Sangsue existante, toute autre icône, animations/sprites, capacités/chargements/configurations, UI et moteur, `gh-pages`, `main`, GenSrpG et Exploration. Aucun auto-raccord des capacités par ressemblance de nom, aucun second catalogue.
- **Chaîne cible** : catalogue `global-assets` existant → sélecteur `data-skill-icon` déjà déployé sur `gh-pages` → `presentation.iconAssetId` choisi par l'auteur ; test média/assetId et résolution, pas de modification à la fiche auteur.
- **Critères** : contenu vrai et inspecté, format/dimensions et SHA, catalogue unique cohérent, tests complets, CI Github sur SHA final, diff limité, checkpoint GREEN technique puis fast-forward `global-assets` sous lease. Validation visuelle en jeu mobile séparée.

---

## 2026-10-28 — Feuille tranchante V3 : importer 3 sprites 12f dans la bibliothèque Capture

- Source utilisateur approuvée : `_incoming/FEUILLE_TRANCHANTE_STYLISE_V3_3x12_WEBP.zip` (3762696 octets ; SHA256 `1173442cfae9bacaf1a020b62f304a83644d3cca31553444fccafea08b285674` ; 47 entrées ZIP, 36 WebP RGBA 512x512, trois atlas WebP 6144x512 et previews WebP 12f).
- Propriétaire unique : catalogue d'assets `global-assets`. Base `global-assets@3d951dc040b0a4b8ea5df17e56650ed052420b48` ; START `checkpoint/lab-start-feuille-tranchante-v3-2026-10-28` ; travail `work/lab-feuille-tranchante-v3-2026-10-28`.
- Périmètre : importer en conservant les octets sources, trois IDs `pack:capture:sprite-feuille-tranchante-{cast,projectile,impact}-03`, mettre à jour le seul catalogue `data/assets/catalog/global-visual-assets.v1.json`, test sentinelle assets + script et workflow d'import documentés. Cast/impact une fois ; projectile en boucle ; catégories release/travel/impact.
- Protégés : toute autre ressource, compétence, créature, renderer, UI, `gh-pages`, `main`, GenSrpG et exploration. Les visuels doivent rester sélectionnables dans l'éditeur sans auto-affectation aux compétences. Aucun second catalogue.
- Vérifications : intégrité SHA/ZIP/CRC, 36 frames distinctes avec alpha, tailles/ordre et atlas, IDs uniques, vrais fichiers du catalogue, CI complète et revue du diff, checkpoint GREEN final, publication fast-forward sans écraser des commits tiers. Contrôle Android à faire par l'auteur.
- Validation : test RED initial au SHA `de6e09e436a9f26e7a5d756fe07ae2893d050c40` ; import GitHub Actions `40638822172` SUCCESS, vérification ZIP/CRC/SHA/36 frames alpha/3 atlas et `npm run ci` sur le vrai jeu d'assets. Import commit `89a7c3d4730d2e2e086542f1eba5d024d9a20ca4` : catalogue 268→271 entrées, 158→161 sprites, métadonnées de comptage recalculées depuis les vrais actifs. CI complète du vrai dépôt après import : GitHub Actions `40638978817` SUCCESS sur `c296ea6e5162c4b34dbb027672ba811c1d1ca53b` ; revalidation CI prévue sur la présente clôture. Checkpoint final : `checkpoint/lab-feuille-tranchante-v3-green-2026-10-28`. Publication : branche canonique `global-assets` par fast-forward à partir de la branche de travail, sous lease de son SHA de départ ; éditeur gh-pages consommateur dynamique du catalogue unique. Aucun auto-raccord aux réglages de compétence et aucun changement de moteur.

---

## 2026-10-25 — Ailevent adversaire face : 12f vol + 12f attaque

- Source originale déposée : _incoming/AILEVENT_FACE_2_ANIMATIONS_VALIDEE.zip ; SHA256 dde8c1bab4d8a2b0812e5593a7c268d0b0ae2c4f8ec5e5bccbb9179c4bdabca5 ; blob GitHub 2ecfa7695a5fc3bcdb9163187cd73f914045ef78.
- Précision : le ZIP contient seulement deux planches et les GIF/WebP animés (pas de PNG individuels). Les 24 PNG ont donc été extraits des WebP animés approuvés, **sans prétendre reconstituer les pixels des illustrations sources**.
- Catalogue unique global-assets ; base aad3a3b5fa71edad546f53fb9918b263fb1b2280 ; checkpoint checkpoint/global-assets-before-ailevent-face-2026-10-25 ; work/global-assets-ailevent-face-2026-10-25.
- Deux animations view=opponent ; 24 PNG RGBA 512px, 2 strips WebP, previews GIF/WebP/planche, manifestes. Runtime opponent/player, animations dos, autres créatures, moteur et UI protégés. Aucun auto-raccord de la fiche auteur.
- Gates : SHA ZIP, contrôle 12 frames alpha/marges, CI finale sur vrais médias, revue diff, checkpoint GREEN, fast-forward global-assets ; test mobile distinct.

---

## 2026-10-25 — Ailevent joueur dos (10f vol / 12f attaque, remplacement image joueur)

- Source : _incoming/AILEVENT_DOS_2_ANIMATIONS_PLUS_MODELE_JOUEUR.zip ; SHA256 5a72b3644c8bc99ffe7f00c39f51551398824ca0d2651f9f6d7bea4f4cd25ee8 ; Git blob aa635e35374b685fa6d8bc2e507317e6779f0af7.
- Base : global-assets@6b3162ec087c3e2b46f03cdb7fc905ee7c24e13a ; checkpoint/global-assets-before-ailevent-dos-2026-10-25 ; work/global-assets-ailevent-dos-2026-10-25.
- 22 PNG RGBA 512px, deux atlas WebP, previews d'origine, deux manifestes, source modèle PNG identique à l'image validée, nouveau runtime player WebP. Deux IDs catalogue.
- Protégés : opponent/icon, autres créatures, animations déjà validées, moteurs, UI, données auteur, main, gh-pages. Validation mobile distincte.

---

## 2026-10-25 — Guêpe cybernétique FACE : nage/vol et attaque, 12 frames nettoyées

- Source : \`_incoming/GUEPE_CYBERNETIQUE_FACE_MOUVEMENT_ATTAQUE_12F_NETTOYES.zip\`, taille 11948531, SHA256 082eb38273f46f306fef3076bfac287985a3bc38d057e00c8e5e51a04a48b4fa, Git blob c86cd66adedbed199b73d93c9c909eab4556a24c.
- Owner : catalogue unique global-assets ; base d269ac78012feb9f22f5e30abf2b06ba83877d45 ; checkpoint checkpoint/global-assets-before-guepe-face12-2026-10-25 ; branche work/global-assets-guepe-face12-2026-10-25.
- Portée : deux animations Guêpe cybernétique en vue opponent (3/4 face). 24 PNG RGBA 512×512 réels (octets validés par le manifeste auteur), 2 atlas WebP, 6 aperçus et 3 manifestes. Catalogue +2 IDs de sprites, sans modifier les modèles runtime ni les animations player déjà GREEN.
- Protégés : autres créatures, sprites déjà validés, profils, UI, moteur, données auteur, main, gh-pages et GenSrpG. Aucune auto-affectation d'animation à la fiche.
- Gates : import des vrais fichiers, sentinelle SHA/marges/dimensions/transparence, CI finale, revue diff, checkpoint GREEN et fast-forward global-assets ; essai Android distinct.
- Rapport : docs/LAB_GUEPE_FACE12_2026-10-25.md.

---

## 2026-10-24 — Lot de 5 icônes acides et venimeuses — intégration labo Combat

- **Demande auteur** : publier Crachat acide, Tempête acide, Morsure venimeuse, Croc de venin, Poison corrosif selon le visuel Monster Capture généré, puis les raccorder au sélecteur d'icônes du labo Combat sans modifier les capacités enregistrées.
- **Propriétaire** : bibliothèque unique `global-assets`; base `de162f32ee44e4a615b0df2d00c7df91cd1174a5`, checkpoint `checkpoint/global-assets-before-five-poison-icons-2026-10-24`, branche `work/global-assets-five-poison-icons-2026-10-24`.
- **Source réelle** : `icons_poison_monster_capture_5.zip` dans la conversation, SHA256 `716898c701e6d6f08b779f467d40b9a1bf003ac3703379a039b1fad6822b2600`; 5 PNG 512² + 5 WebP RGB 128², cinq illustrations différenciées et inspectées.
- **Périmètre autorisé** : cinq nouveaux `assets/library/capture/icons/skills/icon_skill_*.webp`, cinq nouvelles entrées catalogue `data/assets/catalog/global-visual-assets.v1.json`, manifeste de provenance, sentinelle, documentation de lot et ce suivi. **Protégés** : toute autre image, moteur, UI, fiches `configuredSkills` et `configuredCreatures`, `main`, `gh-pages`, `Zombicide-40k`, exploration.
- **Raccordement** : l'éditeur `gh-pages` charge déjà à chaud le catalogue `global-assets` ; la sélection `data-skill-icon` consomme les `assetId` dont `assetType:icon` et `compatibility.uses:editor`. On vérifie les 5 médias, ces cinq références dans le catalogue et le chemin UI sans ajout de règle de jeu, sans remplacement de réglage auteur et sans auto-affectation implicite.
- **Gates** : vraies images présentes et cohérentes (SHA256, Git blob, dimensions, RIFF/VP8), cinq IDs uniques, catalogue cohérent, CI GitHub au commit final, revue du diff, checkpoint technique GREEN, publication fast-forward sur `global-assets`. Essai manuel en jeu/mobile distinct.

---

## 2026-10-24 — Guêpe cybernétique PLAYER : vol + attaque (12f nettoyées)

- Source réelle : global-assets/_incoming/GUEPE_CYBERNETIQUE_MOUVEMENT_ATTAQUE_12F_NETTOYES.zip ; 13 036 446 octets ; SHA256 3912ff41f69f0e999ee47abf834030e19f2a991ec30ede72cad26156515f4923 ; Git blob ef16670bf80892dbb550125d4709b5beb23562b1 ; CRC OK. Nettoyage des artefacts lumineux à gauche déjà validé par l'auteur. Aucune nouvelle génération ou retouche.
- Base : global-assets@dd45ec7848aed0aa60136cd064eaa905f4cddd95 (CI 40128651363 SUCCESS) ; checkpoint checkpoint/global-assets-before-guepe-cybernetique-player12-2026-10-24 ; branche work/global-assets-guepe-cybernetique-player12-2026-10-24.
- Owner : bibliothèque visuelle / catalogue unique. Deux IDs pack:capture:creature-guepe-cybernetique-{movement,attack}-player-12-v1 ; view=player (modèle auteur 3/4 dos).
- Import : 24 PNG RGBA 512px conservés octet pour octet, 2 atlas WebP 4608x384, 6 previews GIF/WebP/planche, 2 manifestes et manifeste source de nettoyage (35 médias).
- Protégés : runtime guêpe (player, opponent, icon), autres créatures, moteurs/UI, données auteur, main, gh-pages et dépôt principal. Aucune auto-affectation aux paramètres de créature.
- Gates : vrai contenu/sha/marge/transparence, CI au SHA final, revue diff, checkpoint GREEN, FF global-assets ; essai Android distinct.
- Documentation : docs/LAB_GUEPE_CYBERNETIQUE_PLAYER12_2026-10-24.md.

---

## 2026-10-24 — Crachat acide : intégration de quatre ZIP déposés (chantier en cours)

- Propriétaire : catalogue unique `global-assets` ; branche `work/global-assets-acid-spit-fx-2026-10-24`.
- Base : `global-assets@19d68f29dbd9c36456fdddbd352db20d171056a0`, source de réception `86a7d513092a25952348a8ebdd8fab5f7109518d`, checkpoint `checkpoint/global-assets-before-acid-spit-import-2026-10-24`.
- Périmètre, protections, outils et gates : `docs/LAB_ACID_SPIT_VFX_2026-10-24.md`. 4 ZIP vérifiés intégralement, 80 PNG RGBA originaux 512² et 4 atlas originaux WebP 5120×256 importés au commit `1cabb4b6fd976b539b482195f2254cf5dd189ff9`. CI d'import GitHub `40128186934` SUCCESS (y compris la sentinelle réelle). Catalogue 227→231 et sprites 126→130, quatre IDs source. Publication `global-assets` après test final, checkpoint et fast-forward ; vérification visuelle mobile par l'auteur séparée.

---

## 2026-10-24 — Maraileron FACE/adversaire, nage + attaque (12 frames)

- Source auteur approuvée : _incoming/MARAILERON_FACE_2_ANIMATIONS_NAGE_ATTAQUE.zip ; 10 481 378 octets ; SHA256 96e5c35a577b73bda926dedc29ee4cf16b565e474283e925fc6bc9aa8fc6aa30 ; Git blob 0af1f0ca910817f7a444edb0bc220ea7b682e62b ; CRC OK.
- Base global-assets@2ac2d5ce48bdbfd2c490aec7cd2369b2ba29a8ea ; checkpoint checkpoint/global-assets-before-maraileron-face12-2026-10-24 ; branche work/global-assets-maraileron-face12-2026-10-24.
- Autorité : Asset Library / catalogue unique. Deux IDs pack:capture:creature-maraileron-movement-opponent-12-v1 et pack:capture:creature-maraileron-attack-opponent-12-v1.
- Fichiers : 24 PNG RGBA 512px originaux conservés octet pour octet, 2 atlas WebP 384px/frame, 6 previews originales, 2 manifestes, 2 planches source, README. Poses pixel-identiques aux planches approuvées ; aucune génération ou interpolation nouvelle.
- Protégés : Maraileron PLAYER (6f+12f), runtime et fiche modèle, autres créatures, compétences, moteur, UI, main, gh-pages, GenSrpG et Exploration. Pas d'affectation automatique à un profil auteur.
- Gate : médias réels, CI complète sur commit final, revue diff strict, checkpoint GREEN et fast-forward sous lease global-assets. Validation en jeu sur smartphone séparée.
- Détail docs/LAB_MARAILERON_FACE12_2026-10-24.md.

---

## 2026-10-24 — Venombre : remplacer les deux modèles face/dos (visuels validés)

- **Objet** : remplacer UNIQUEMENT les vues existantes `venombre_opponent.webp` (face) et `venombre_player.webp` (dos), conformément aux deux générations approuvées (dos final avec queue au-dessus de la jambe), style Monster Capture épuré.
- **Propriétaire** : bibliothèque d'assets visuels `global-assets` et `Asset Input`. Branche `work/global-assets-venombre-visual-refresh-2026-10-24`, checkpoint de départ `checkpoint/global-assets-before-venombre-visual-refresh-2026-10-24`, base exacte `40efba68f2d24f1b8fb81876516a52143ae87d2e`.
- **Autorisé** : les 2 médias existants sous `assets/library/capture/creatures/venombre/runtime/`, un document de provenance, cette note de suivi et une sentinelle dédiée. Aucun nouvel ID, aucun nouveau propriétaire d'assets, pas de double catalogue.
- **Protégé** : `venombre_icon.webp`, `venombre.meta.json`, catalogue unique / IDs (trois IDs existants conservés), paramètres de l'auteur, sockets, gameplay, UI, animations des autres créatures, `main`, `gh-pages`, `Zombicide-40k`.
- **Sources** : génération approuvée Venombre face (sans vapeurs), génération approuvée dos corrigé (queue superposée à la jambe). Les images source 1254×1254 RGB sur fond noir sont normalisées en WebP **1024×1024 RGBA transparent** ; inspection de la silhouette et des points d'appui sur fond clair et sombre.
- **Tests prévus** : vrai contenu et dimensions, alpha non trivial, provenance SHA-256 et Git blob, conservation des trois `assetId` et des chemins en catalogue, `venombre.meta.json` inchangé, icône inchangée, tests CI et CI distante. Vérification jeu/tactile par l'auteur distincte.
- **GREEN** : uniquement après médias réels dans la branche, CI réussie, comparaison ciblée, checkpoint sur SHA final et publication fast-forward sur `global-assets` sans écraser des travaux concurrents.

---

## 2026-10-23 — Maraileron, deux animations (ZIP auteur reçu)

- Archive : `_incoming/CREATURE_AQUATIQUE_2_ANIMATIONS_NAGE_ATTAQUE.zip`, 6 196 877 octets, SHA256 `397e5435260bbb48f0c33591c1a2eb15c51942e4857a552e4e38e70ad018ea2a`, Git blob `fdb3d6219db341ad6a16259cbcc85110b7ae26ea` ; 6 frames nage + 12 attaque RGBA 512², validées par l'auteur.
- Identité `maraileron` profil `serpentine`, seule vue `player` concernée. Catalogue global-assets, deux IDs `pack:capture:creature-maraileron-{movement-player-6,attack-player-12}-v1`.
- Base `279fa8a800549739c5e42bbda893cc1db5dbca99` CI 40020043256 SUCCESS, checkpoint `checkpoint/global-assets-before-maraileron-swim-attack-2026-10-23`, branche `work/global-assets-maraileron-swim-attack-2026-10-23`.
- Périmètre: dossier animations Maraileron, catalogue (+2), importer, sentinelle/CI, documentation. Interdit de modifier runtime, fiches auteur, UI, moteur, autres créatures, main, gh-pages et dépôts voisins. Import via GitHub Actions, validation des médias réels et CI SHA final, GREEN et FF seulement ensuite ; test en jeu distinct.
- Rapport : `docs/LAB_MARAILERON_SWIM_ATTACK_2026-10-23.md`.

---

## 2026-10-23 — Icônes Explosion de flammes / Tsunami : lot asset + charte de style

- **Objectif** : finaliser deux icônes reformattées dans l'esprit Monster Capture du laboratoire, publier deux WebP RGB 128×128 et enregistrer la charte visuelle comme source durable pour les créations suivantes.
- **Propriétaire** : Asset Library `global-assets` (aucune autorité sur le gameplay). **Base précise** `70acd71fbe3e5ff385d5afbc89605a7387648f64`, checkpoint de départ `checkpoint/global-assets-before-fire-explosion-tsunami-icons-2026-10-23` ; branche `work/global-assets-fire-explosion-tsunami-icons-2026-10-23`.
- **Périmètre autorisé** : `assets/library/capture/icons/skills/icon_skill_explosion_flammes_01.webp`, `icon_skill_tsunami_01.webp`, catalogue `data/assets/catalog/global-visual-assets.v1.json`, provenance du lot, `docs/LAB_CAPTURE_ICON_STYLE.md`, documentation du lot, sentinelle unitaire et ce journal.
- **Protégés** : tous les autres assets, fiches de capacités/créatures, UI, moteurs, audio, branche `main`, `gh-pages`, dépôt `Zombicide-40k` et exploration. Aucune affectation implicite à une capacité auteur.
- **Source graphique** : deux anciennes illustrations remaniées en paire d'icônes carrées avec cadre doré, export depuis planche image 1774×887 (2 cellules 887px). Recadrage déterministe, Pillow LANCZOS, WebP RGB qualité 20, method 6. Prévisualisation locale à 128px et vérification du contenu effectuées.
- **Tests** : vrais octets RIFF/WEBP VP8, dimensions 128×128, SHA-256 et Git blob, IDs uniques et catalogue cohérent, `npm run ci`, CI Github finale, diff limité à la portée, checkpoint GREEN puis publication fast-forward si le SHA officiel n'a pas changé.
- **Validation** : la validation utilisateur sur téléphone/en jeu est distincte des contrôles techniques ; ne pas annoncer GREEN visuel en jeu sans test réel.

---

## 2026-10-22 — Bouclier spirituel Kitsune : 20 frames importées / CI de publication verte

- **Source approuvée** : `KITSUNE_BOUCLIER_SPIRITUEL_ORBE_20F.zip`, SHA-256 `e546b3f9a9a98360f11cff8bee309bbd7089761ca371a568a3d271d08549a06c`, provenant du dépôt sur `work/global-assets-kitsune-spirit-shield-v1-2026-10-22`. Source planche 1402×1122 ; 20 PNG RGBA 512×512 conservés octet pour octet sans régénération ni redécoupe.
- **Import vérifié** : Actions `39851848846` SUCCESS, commit `2ad71541ca359923b573e1b711ca4c108e8c8b33`, 20 vrais PNG, atlas WebP lossless 7680×384 et manifestes/provenance SHA-256.
- **Publication isolée** : checkpoint départ `checkpoint/global-assets-before-kitsune-spirit-shield-publish-v1-2026-10-22`, basé sur `global-assets@ff9e5070e5c872bafa2912e16542e73e7e068684` pour protéger les nouveaux assets Braisombre et icônes ; branche `work/global-assets-kitsune-spirit-shield-publish-v1-2026-10-22`. Transfert exact des 24 blobs médias + importer/test, ajout d'un unique ID au catalogue global (217 → 218 assets, 118 → 119 sprites).
- **CI sur vrais médias** : run `39852286598` SUCCESS sur `f9a68b5db60abcc9690fad835e7e71c32b75ce3e`. Le présent commit documentaire doit aussi passer la CI avant promotion. Revue du diff obligatoire.
- **ID stable** : `pack:capture:sprite-kitsune-lunaire-spirit-shield-01`, catégorie `skill`, sélectionnable par le catalogue commun de Capture. Animation `once`, 20 frames × 80 ms ; manifeste conserve `hold_last_frame=true` pour durée de barrière, sans garantir le comportement du moteur tant que non testé dans la vraie session.
- **Périmètre protégé** : autres créatures/compétences/audio, `main`, `gh-pages`, `Zombicide-40k`. Pas de changement gameplay ni affectation automatique à une capacité auteur. QA mobile / vraie preview à faire avant d'annoncer la validation visuelle finale.
- **Rapport** : `docs/LAB_KITSUNE_SPIRIT_SHIELD_2026-10-22.md`.

---

## 2026-10-22 — Braisombre DOS, 12 frames Vol et Attaque

- Source auteur réelle : \`_incoming/BRAISOMBRE_DOS_12F_VOL_ATTAQUE_APPROUVE_2026-10-22.zip\` (SHA256 \`e991b4e403cc40bd56a6b87577062aff3bc8fa3745eae95c04ae1e33473ea6a4\`, Git blob \`9db159a1e82ebf1005e0099f2a702e3598ad618b\`). Deux planches approuvées 1448×1086 RGBA, 12 silhouettes chacune.
- Base \`global-assets@3611cc015206f4bb12614d844fcdafd6122b69f3\`, checkpoint départ \`checkpoint/global-assets-start-braisombre-dos12-2026-10-22\`, branche \`work/global-assets-braisombre-dos12-2026-10-22\`.
- Propriétaire : catalogue unique visuel Capture, IDs \`pack:capture:creature-braisombre-movement-dos-12-v1\` et \`pack:capture:creature-braisombre-attack-dos-12-v1\`. Import : 24 PNG RGBA 512px, deux atlases WebP, six previews, deux manifestes et deux sources. Découpe par silhouettes pour préserver les ailes hors cellules.
- Protégés : runtime Braisombre, deux animations FACE, autres créatures, moteurs et UI, \`main\`, \`gh-pages\`, GenSrpG et Exploration.
- Gates : contrôle médias réels, tests source/sha/alpha/frames, CI SHA final, checkpoint GREEN avant fast-forward \`global-assets\`. Le catalogue ne vaut pas affectation automatique ni essai réel en combat.
- Détail : \`docs/LAB_BRAISOMBRE_DOS12_VOL_ATTAQUE_2026-10-22.md\`.

---

## 2026-10-22 — Lot des 5 icônes spirituelles Capture (création et publication)

- **Demande** : déposer les cinq icônes approuvées Onde spirituelle, Flèche spirituelle, Charge spirituelle, Sangsue, Soins spirituels à leur emplacement canonique sur GitHub.
- **Base** : `global-assets@8855ac59541501427fe5c68399df9effe597e5e7` ; checkpoint `checkpoint/global-assets-before-spiritual-skill-icons-v1-2026-10-22` ; branche `work/global-assets-spiritual-skill-icons-v1-2026-10-22`.
- **Propriétaire** : `global-assets` + catalogue unique ; médias réels WebP RGB 128×128 ; cinq `assetId` distincts `pack:capture:icon-skill-*-01`. Aucune attribution automatique à une compétence auteur.
- **Périmètre** : 5 fichiers WebP sous `assets/library/capture/icons/skills/`, catalogue, manifeste, test sentinelle, documentation et présent journal. **Protégés** : autres médias, runtime combat/UI, fiches exportées, `main`, `gh-pages`, GenSrpG principal.
- **Tests** : contrôles originaux PNG 512×512, visuels, hashes des WebP 128×128 et Git blobs ; sentinelle Node + `npm run ci` sur les vrais médias ; CI GitHub requise avant checkpoint GREEN et publication sur `global-assets`.
- **Contrôles techniques vérifiés** : cinq médias binaires réels, empreintes SHA-256 et Git blobs cohérentes ; CI GitHub de la branche après correctif du séparateur Git : run `39803458110` **SUCCESS** sur le commit `4e044b33b230de6ea3ea917ec90923332c5c97aa`. La référence effective de publication est la tête de `global-assets` ; pas d'affectation automatique à une compétence auteur ni de validation en jeu annoncée.

---

## 2026-10-22 — Braisombre FACE, vol et attaque : ZIP GitHub reçu, reprise de publication

- **Décision** : conserver exclusivement le PREMIER vol sélectionné, 12 frames avec queue légèrement mobile ; 12 frames d'attaque de la planche validée. Aucun remplacement des modèles runtime.
- **Pack local réalisé et vérifié** : `BRAISOMBRE_FACE_12_VOL_ATTAQUE_GITHUB_2026-10-22.zip`, 38 entrées, 15 855 834 octets, SHA256 `d17cad61ff2acdd982f13f04ced325dc1c638f2cdcefcc7bf049e924c0d93f13`, CRC OK, 24 PNG RGBA 512×512 distincts, marges alpha >=65 px, 2 atlas WebP, previews GIF/WebP et 2 sources visuelles originales.
- **Base / checkpoint** : `global-assets@d86ffbe55550dff5cdf5f39e0a3ad8d59d0d5ae9` ; départ `checkpoint/global-assets-start-braisombre-face12-publish-2026-10-22` ; branche `work/global-assets-braisombre-face12-publish-2026-10-22`.
- **Périmètre autorisé** : `assets/library/capture/creatures/braisombre/animations/{movement,attack}/face/**`, catalogue global, archive source, importer, CI, tests et docs du lot. **Protections** : runtime Braisombre face/dos/icône, Golem/Loup et autres créatures, moteur, UI, `main`, `Zombicide-40k`.
- **Outillage** : `scripts/import_braisombre_face12.py`, `.github/workflows/import-braisombre-face12.yml`, `scripts/braisombre-face12.test.template.mjs`. Publication sur `global-assets` UNIQUEMENT après ZIP réel dans `_incoming/`, import + CI sur les médias verts, revue du diff et checkpoint GREEN technique. Pas de déclaration de raccord en jeu automatique.
- **Import réel sur branche de publication** : ZIP auteur de 15 855 834 octets, SHA256 d17cad61ff2acdd982f13f04ced325dc1c638f2cdcefcc7bf049e924c0d93f13 reçu sur la branche initiale, blob Git identique transféré sur la branche de publication. GitHub Actions import 39798935527 SUCCESS, médias commit f5dd1690014b2192ce7d1d665c0689ac1362876c. Contrôle : 24 PNG 512² RGBA, 2 atlas, 6 previews, 2 manifestes, 2 sources. Catalogue 210 assets / 116 sprites, IDs uniques. Diff avant publication : ahead 5, behind 0, 45 fichiers uniquement du lot. Pas de modification du runtime, moteur ou des autres créatures. La CI documentaire finale et la publication sur global-assets restent à réaliser ; essai réel en jeu non revendiqué.

---

## 2026-10-22 — Kitsune lunaire : aura / charge / projectile / impact Sakura (ASSETS PUBLIÉS SUR GLOBAL-ASSETS ; CI VERTE)

- **Objet** : découper les quatre planches déjà approuvées (sans régénération), 20 frames 512×512 RGBA chacune, puis construire quatre strips WebP, manifester quatre IDs et rendre les sprites disponibles aux sélecteurs Capture via le catalogue unique.
- **Propriétaire** : Asset Input + bibliothèque `global-assets`. Aucun changement du moteur ou de la fiche creature.
- **Base** : `global-assets@685a8f8f1638393fe5c156d6bb4f4578b0f10067` ; départ `checkpoint/global-assets-start-kitsune-sakura-vfx-2026-10-22` ; branche `work/global-assets-kitsune-sakura-vfx-2026-10-22`.
- **Source originale** : archive exacte `_incoming/KITSUNE_LUNAIRE_SAKURA_FX_4_PLANCHES_20F.zip`, SHA256 `32eb218cb63844791c3d8882c8c803f51ae82162d509e82a1b5bc8c92b2d1d5d`, quatre planches RGBA 2944×2360, 5×4 cases 512px, écart 72px, marge 48px. Recadrage déterministe, sans modification artistique. Les 80 PNG préexistants ont été vérifiés pixel pour pixel identiques au découpage des planches dans le pack source.
- **Autorisé** : `assets/library/capture/sprites/skills/kitsune_lunaire_sakura/**`, 4 entrées supplémentaires du catalogue `data/assets/catalog/global-visual-assets.v1.json`, source `_incoming/`, script `scripts/import_kitsune_lunaire_sakura_vfx.py`, workflow `.github/workflows/import-kitsune-sakura-vfx.yml`, sentinelle `tests/unit/kitsune-lunaire-sakura-vfx.test.mjs`, ce journal.
- **Protégé** : `main`, `gh-pages`, `Zombicide-40k`, toutes autres créatures/compétences, règles de combat, éditeur et fichiers `configuredCreatures`/`configuredSkills`. Ne pas lier automatiquement l'asset à une compétence inexistante.
- **IDs prévus** : `pack:capture:sprite-kitsune-lunaire-{aura,cast,projectile,impact}-01`. Boucle : aura/projectile ; lecture unique : cast/impact. Durées réglables par données 85/70/55/60 ms.
- **QA locale** : script exécuté avec succès sur les vrais médias ; 80 PNG / 4 WebP / 4 IDs sans collision ; contrôle alpha et marges ; vérification des 20 SHA distincts pour chaque séquence. Ce test local ne vaut **pas** CI GitHub ni validation en jeu.
- **Import GitHub réel** : archive reçue puis vérifiée et supprimée après extraction par workflow `39785984524` SUCCESS (GitHub Actions), SHA de commit des médias `485126f2b278d5f014cc1071d12f916629c39814`. **80 PNG physiques + 4 atlases WebP physiques**, quatre manifestes rôles et SHA de provenance ; catalogue passe de 204 assets / 110 sprites à 208 assets / 114 sprites, IDs uniques. Les 92 changements de la branche sont limités aux médias du Kitsune et aux fichiers documentés du lot. Le workflow a exécuté `npm run ci` SUCCESS sur les médias avant de committer. CI GitHub sur le commit documentaire `c6856bcd406fcee841ec3de014903013810b3713` : run `39786466032` SUCCESS ; publication fast-forward sur `global-assets` confirmée au SHA identique ; CI officielle sur la branche `global-assets` run `39786622977` SUCCESS. Aucune validation visuelle en jeu mobile revendiquée ; la sélection via le catalogue n'est pas une affectation automatique à une capacité.
- **Statut** : transfert binaire effectué par l'auteur, médias importés physiquement et catalogue inscrit sur la branche isolée ; publication officielle confirmée. Le code existant sur `gh-pages` dans `src/ui/capture-editor-human-v2.js` charge le catalogue `global-assets` (`hydrateAssetCatalog`, `cache: no-store`) et peuple les menus selon `captureEditorAssetMatchesRoleV1`; les 4 médias possèdent les catégories et `compatibility.uses` nécessaires. Le chargement, le choix et l'animation sur smartphone restent à valider en test manuel ; aucune attribution automatique à une compétence auteur ni une fiche créature n'est effectuée.

---

## 2026-10-21 — Golem moussu DOS 12 frames (PUBLIÉ, GREEN technique ; essai course en jeu à faire)

- **Décision** : publier mouvement + attaque DOS, 12 PNG 512×512 chacune, utilisateur valide l'attaque et autorise l'essai en jeu du mouvement sans le valider définitivement.
- **Base exacte** : `global-assets@73532470b2429222ec10a178146b8f941be7b648` ; checkpoint `checkpoint/global-assets-start-golem-moussu-dos12-2026-10-21` ; branche isolée `work/global-assets-golem-moussu-dos12-2026-10-21`.
- **Source binaire attendue** : `_incoming/GOLEM_MOUSSU_DOS_12_COURSE_ATTAQUE_PREVIEW.zip`, SHA256 `e8045798cfaa6c8b1eb73b09687e8fb4792d8536387de407bf8c89fdc6433155`; 36 fichiers, PNG RGBA, marges >=70 px.
- **Propriétaire** : Asset Input, bibliothèque globale Capture. Zones autorisées : animations `golem_moussu/animations/{movement,attack}/dos/**`, catalogue, scripts/workflow/tests/doc propres au lot.
- **Zones protégées** : vues/runtime officielles, animations FACE, toutes autres créatures, UI/moteur/règles, `main`, `Zombicide-40k`.
- **Procédure** : script `scripts/import_golem_moussu_dos12.py`, workflow `.github/workflows/import-golem-moussu-dos12.yml`; sentinelle installée seulement lorsque le ZIP réel arrive.
- **Contrôles** : archive SHA+CRC, 24 frames distinctes, marges, 2 atlas WebP, 2 assetIds, unicité, CI sur médias, contrôle diff, checkpoint GREEN seulement après réussite.
- **État vérifié le 21 octobre** : archive reçue sur la branche et import GitHub Actions `39665471395` **SUCCESS** ; 24 PNG réels, 2 atlas, 2 manifestes et previews présents dans `animations/{movement,attack}/dos`. Catalogue 201 assets / 108 sprites, 201 IDs uniques. Sentinelle `tests/unit/golem-moussu-dos12-assets.test.mjs` physiquement présente. Le diff de branche est strictement en avance de 7 commits sur `global-assets` (behind 0) ; aucune modification des modèles runtime/face.
- **Validation artistique** : attaque DOS approuvée ; mouvement DOS `approved_for_ingame_trial`, à confirmer seulement par test en jeu.
- **Clôture technique vérifiée** : CI GitHub `39666293475` SUCCESS sur `b2671115d6301b675c31bd6f7634cb6b497e4a75`; comparaison `ahead 8, behind 0`, 42 fichiers modifiés liés au lot, sans changement des modèles runtime/animations face. Fast-forward `global-assets` effectué ; checkpoint `checkpoint/global-assets-golem-moussu-dos12-green-2026-10-21` créé. Le mouvement DOS reste **en test en jeu**, non validé artistiquement ; pas d'affectation automatique à la fiche combat démontrée.
- **Détails** : `docs/LAB_GOLEM_MOUSSU_DOS12_ANIMATIONS_2026-10-21.md`.

---

## 2026-10-21 — Golem moussu FACE 12 frames — BIBLIOTHÈQUE PUBLIÉE / CI VALIDÉE
- Objectif : publier deux séquences de 12 frames (mouvement et attaque, vue adversaire), 512×512 RGBA ; modèles originaux inchangés.
- Source : ZIP déjà déposé dans _incoming/GOLEM_MOUSSU_FACE_12_COURSE_ATTAQUE_GITHUB.zip, empreinte SHA256 ad9f4717721346a99a9c6a5a469a7e1ef81e930353204dc7273fda87e615a42c.
- Import initial : branche work/global-assets-golem-moussu-face12-2026-10-21, Action import 39635452666 et CI réussies.
- Divergence résolue : la branche initiale ne contenait pas la dernière gouvernance AGENTS.md et charte §32 ; médias et catalogue seuls repris sur la version officielle actualisée.
- Base : global-assets@783e461cbbd868f8957928f45f4facd1f8ec8743. Départ : checkpoint/global-assets-start-golem-moussu-face12-publish-2026-10-21. Travail : work/global-assets-golem-moussu-face12-publish-2026-10-21.
- Périmètre : assets/library/capture/creatures/golem_moussu/animations/{movement,attack}/face/**, catalogue global, archive et script source, sentinelle, documents du lot.
- IDs : pack:capture:creature-golem-moussu-movement-face-12-v1 et pack:capture:creature-golem-moussu-attack-face-12-v1.
- Protection : aucune modification aux modèles runtime, aux animations du loup, au moteur, à main, aux autres créatures, à Zombicide-40k.
- Critères : QA visuelle source, vérifications 24 PNG + 2 atlas, CI réelle sur la nouvelle branche et revue diff, checkpoint GREEN seulement si tout passe ; publication global-assets après succès.
- Limite : catalogage dans la bibliothèque ne prouve pas l'affectation automatique de la fiche créature au combat.
- État final technique : CI GitHub 39643949492 SUCCESS sur commit de médias 3b7cc98f12ec20939e0fb317d5bc1aecc62e6c1a. Publication fast-forward sur global-assets confirmée ; checkpoint checkpoint/global-assets-golem-moussu-face12-green-2026-10-21. 34 médias et manifests dans le dossier animations, 199 assets / 106 sprites, IDs uniques. Prochaine phase : sprites dos à partir du modèle officiel ; liaison automatique de la fiche au moteur non démontrée.

---
## 2026-10-21 — Gouvernance assistant : accès et outils (documentation permanente)

- **Demande auteur** : consigner durablement sa règle d'utilisation des accès et outils configurés ; éviter de réclamer manuellement des opérations GitHub sans avoir testé les connecteurs accessibles.
- **Propriétaire** : gouvernance documentaire, aucun changement moteur, média, runtime ou catalogue.
- **Base officielle** : `global-assets@01345ccd13581e7d93b7d975ae679e87ca2e2985`.
- **Checkpoint de départ** : `checkpoint/global-assets-start-assistant-tool-access-2026-10-21`.
- **Branche** : `work/global-assets-assistant-tool-access-2026-10-21`.
- **Fichiers autorisés** : `AGENTS.md`, `docs/LAB_CHARTE.md` (§32), ce journal. Aucun autre fichier.
- **Règle** : lire la charte, découvrir `functions.exec`/`ALL_TOOLS`, vérifier `mcp__GitHub__` et les autres outils adaptés, tester les accès réels avant toute affirmation d'indisponibilité. Ne pas promettre une permission non testée.
- **Gate** : revue diff, `npm run ci` via Actions sur la branche, checkpoint GREEN documentaire, publication fast-forward sur `global-assets` seulement si CI verte.
- **Statut** : documentation permanente créée et contrôlée dans `AGENTS.md` et la charte §32 ; CI du lot documentaire SUCCESS sur `2931b03d7c80fcba197a01527a1e9c03b613b0a0` (run `39637182971`). Publication `global-assets` et checkpoint GREEN après nouvelle CI du commit de clôture.

---

## 2026-10-21 — Loup volcanique DOS 12 frames (publié sur global-assets, validation en jeu à faire)

- **Objectif** : importer course et attaque côté joueur/dos, deux séquences 12 PNG RGBA 512² ; course provisoire pour test en jeu, attaque approuvée.
- **Gouvernance** : propriétaire Asset Input global-assets, base `25310eee861f9b2e8f4e929cb8e50f158eeb09d1` ; checkpoint `checkpoint/global-assets-start-loup-volcanique-dos12-2026-10-21`, branche `work/global-assets-loup-volcanique-dos12-2026-10-21`.
- **Binaires attendus** : `_incoming/LOUP_VOLCANIQUE_DOS_12_COURSE_ATTAQUE_PREVIEW.zip`, SHA256 `bebd0e3735eccc6e33e510b1daf9657682081f7997e4b1304f42b3376c47eafe`, 41 entrées ZIP, 24 PNG uniques et 2 atlas WebP ; marqueurs alpha min 52px.
- **Autorisé** : `assets/library/capture/creatures/loup_volcanique/animations/{movement,attack}/dos/**`, catalogue global, script/workflow import, sentinelles d'intégrité et docs.
- **Protégé** : modèles `runtime/`, animation face GREEN, UI/moteur, `main`, `gh-pages`, `Zombicide-40k`.
- **Procédure** : importer les vrais PNG inchangés, enregistrer 2 assetIds `movement-dos-12-v1` et `attack-dos-12-v1`, tester `npm run ci`, publier seulement après CI verte, checkpoint GREEN sans préjuger du test visuel en jeu.
- **État vérifié** : archive déposée par l'auteur et import automatique terminé avec SUCCESS (`39606938888`). 24 PNG RGBA 512×512, 2 atlas WebP, 2 manifestes et previews présents physiquement en branche. Catalogue : **197 assets, 104 sprites**, IDs sans doublon. Sentinelle permanente ajoutée `tests/unit/volcanic-wolf-dos12-assets.test.mjs`, contrôle des SHA source/frame/atlas, de la transparence et du statut provisoire du cycle de course.
- **Publication contrôlée** : CI médias et sentinelles successives SUCCESS (runs `39606938888`, `39607226980`, `39607271795`, `39607355896`). Diff strictement limité aux assets DOS, catalogue, script/workflow, tests et documentation. Fast-forward `global-assets` effectué sur `b869d733be4299bbcc7cb322b9a5e20827424bf6`, à confirmer par CI sur l'état final avant checkpoint GREEN technique.
- **Essai en jeu** : course `approved_for_ingame_trial`, pas de validation de la course en combat ; aucun changement de moteur ni de fiche créature (pas de raccord automatique affirmé).
- Détails : `docs/LAB_LOUP_VOLCANIQUE_DOS12_ANIMATIONS_2026-10-21.md`.

---

## 2026-10-21 — Loup volcanique : course + attaque face 12 frames (ASSETS PUBLIÉS, GREEN)

- **Source validée** : deux animations face côté adversaire, mouvement/course en boucle et attaque une fois, 12 PNG 512×512 RGBA chacune ; auteur a validé les deux GIF et la planche le 21 octobre 2026.
- **Objectif** : placer uniquement les nouvelles séquences dans `assets/library/capture/creatures/loup_volcanique/animations/{movement,attack}/face/` ; catalogue unique : `data/assets/catalog/global-visual-assets.v1.json`.
- **Propriétaire** : Asset Input / Global Assets, jamais les moteurs de combat ou le runtime.
- **Base vérifiée** : SHA `79d60fc49baa91cba25b129ec0de922ede9c8979` sur `global-assets`, avant ce lot.
- **Checkpoint départ** : `checkpoint/global-assets-start-loup-volcanique-face12-2026-10-21`.
- **Branche isolée** : `work/global-assets-loup-volcanique-face12-2026-10-21`. Pas d'écriture sur `main`, `gh-pages`, `Zombicide-40k` ni sur la branche `global-assets` avant validation.
- **ZIP de transfert à déposer sur la branche isolée** : `_incoming/LOUP_VOLCANIQUE_COURSE_ATTAQUE_FACE_12_FRAMES_GITHUB.zip` SHA-256 `68286ad0546f5a129637b7338e079fe54d6607aa4a5c4b0417bd083bafc40951`.
- **Script propriétaire d'import** : `scripts/import_loup_volcanique_face12.py` ; workflow `.github/workflows/import-loup-volcanique-face12.yml`.
- **Assets à créer uniquement après validation du ZIP** : 12 PNG/course, 12 PNG/attaque, 2 atlases WebP RGBA sprite-strip, 2 GIF previews, 2 manifestes ; ID : `pack:capture:creature-loup-volcanique-movement-face-12-v1` et `pack:capture:creature-loup-volcanique-attack-face-12-v1`.
- **Zones protégées** : `assets/library/capture/creatures/loup_volcanique/runtime/**`, master/portrait/icon, toutes les vues dos/joueur, sprites Scarabacier, Combat Rules, Animation Core, ID existants.
- **Contrôles** : SHA-256 archive/source/images/atlas, CRC, 12 frames distinctes par animation, PNG RGBA 512x512, atlas WebP RIFF, catalogue sans doublons, `npm run ci`, revue réelle des médias, checkpoint GREEN seulement après CI et confirmation du commit.
- **Point de vigilance** : quelques images de course ont du contenu alpha jusqu'au bord droit du carré 512 (marge intérieure minimum 0 px). Ne pas prétendre que l'image originale possède une marge de 40 px ; le cycle a néanmoins été approuvé visuellement.
- **Statut** : ZIP source reçu ; import effectué sur la branche isolée (commit médias `10cd02d6e8ebd505b9bbb783c45dff8f77aa005e`), catalogue étendu de 193 à 195 assets et de 100 à 102 sprites. Deux atlas, 24 PNG, deux GIF et manifests contrôlés. Sentinelle permanente `tests/unit/volcanic-wolf-face12-assets.test.mjs` ajoutée ; note de lot `docs/LAB_LOUP_VOLCANIQUE_FACE12_ANIMATIONS_2026-10-21.md`. **CI du lot validée** : `Laboratory CI` run `39577773069` SUCCESS sur `aec86f6d40256bb422c85ba0e7df85fffb908bf6`. Publication fast-forward réussie sur `global-assets`, checkpoint `checkpoint/global-assets-loup-volcanique-face12-green-2026-10-21`. Catalogue : 195 assets dont 102 sprites. **Aucune assignation automatique à la fiche du loup** : le test en combat reste séparé.

---

## 2026-10-20 — Correction des traces de cadre du projectile Aile d’acier (média uniquement)
- Base canonique `global-assets@a989443b9985b3f444f5ea3b4c26f9c215ae04e4`; checkpoint départ `checkpoint/lab-start-steel-wing-border-clean-2026-10-20`; branche `work/lab-steel-wing-border-clean-2026-10-20`.
- Objectif : retirer uniquement les pixels d’encadrement issus du découpage original du sprite `pack:capture:sprite-steel-wing-projectile-01` sur les 20 PNG 512px et reconstruire l’unique atlas WebP de la même compétence. Ne pas régénérer le dessin ni modifier le timing et l’assetId.
- Propriétaire : médiathèque `global-assets` ; fichiers autorisés : `assets/library/capture/sprites/skills/steel_wing_projectile/**`, `scripts/cleanup_steel_wing_border_v1.py`, workflow de correction isolé, journal et rapport de test. Source originale `assets/library/capture/sprites/source/steel_rust_vfx_20261018/**` interdite d’écriture.
- Protégés : `main`, `gh-pages`, `Zombicide-40k`, moteur de collision, gameplay, autres quatre sprites Acier/Rouille, catalogue/ID des médias et créatures.
- Diagnostic vérifié : traits rectilignes et restes bleus/gris dans les PNG 1/5/10/20 ; contrôle pour les vingt PNG, validateur de centre inchangé, SHA de provenance, vrai atlas et CI. Aperçus avant/après et animation après disponibles pour revue.
- Critère de fin : revue des aperçus, CI et sentinelles vertes, aucun asset tiers touché, validation visuelle utilisateur avant GREEN final ou actualisation du cache public sur `gh-pages`.

## 2026-10-20 — REPRISE : Quatre icônes Acier / réconciliation propre (LOT EN COURS)
- Demande originale : intégrer 4 icônes WebP réelles (Carapace d’acier, Lame d’acier, Tourbillons de rouille, Aile d’acier) et les raccorder aux sélecteurs du labo combat.
- Source approuvée : ZIP ChatGPT utilisateur `icons_acier_labo_combat_webp_128.zip`, SHA-256 `7f89231542fb2fc1933a6b7f5212f837e4f9dc8d0376f9b07e6b2b02263b6fc2`. Import strict déjà réussi sur branche `work/lab-capture-steel-icons-2026-10-18` au SHA `eada059dcf5842b5c1024393505c576c588d7bc4`, inspecté : 4 octets WebP RGB 128x128 distincts, 4 SHA des blobs vrais, provenance et tests.
- Echec précédent : branche `work/lab-steel-icons-reconcile-2026-10-18` au SHA `d1b21262e4ecd5e7c83a9ebcfb5fc2ee4fc12e75` CI rouge par compte statique 186, alors que de nouveaux assets étaient légitimement présents. Ne pas promouvoir cette ancienne branche.
- Base GREEN officielle actualisée : `a94829e4892aa5260d8747de0a9f50c4893f6be0` sur `global-assets`, CI SUCCESS ; checkpoint départ `checkpoint/lab-start-steel-icons-reconcile-2026-10-20` ; branche isolée `work/lab-steel-icons-reconcile-2026-10-20`.
- Propriétaire : Asset Input Capture / `global-assets` ; bibliothèque unique `assets/library/capture/icons/skills/` + `data/assets/catalog/global-visual-assets.v1.json`. Ajouter seulement quatre `assetId` stables, sans écraser aucun autre asset, copie des seuls blobs Git déjà validés.
- Fichiers autorisés : 4 nouveaux WebP, `assets/library/capture/icons/skills/capture_four_steel_icons_2026_10_18.provenance.json`, catalogue unique, `tests/unit/capture-steel-icons-2026-10-18.test.mjs`, correction ciblée `tests/unit/capture-four-shadow-icons-2026-10-18.test.mjs` (conserver minimum 70 plutôt que geler la taille), `docs/LAB_CAPTURE_STEEL_ICONS_2026_10_18.md`, et `docs/LAB_CURRENT_WORK.md`.
- Protégés : moteurs, capacités auteurs, registre des skills, `gh-pages` avant média GREEN, `main`, Zombicide-40k, sprites Acier contemporains, tous autres assets, chemins et tests non concernés.
- Gates : SHA/bytes des vrais WebP, unicité IDs / compteurs, tests sentinelles et `npm run ci` complet, CI GitHub GREEN, promotion fast-forward avec vérification de lease SHA, checkpoint final, puis lot éditeur cache sur branche dédiée et CI/Pages. Preview réelle mobile encore à valider par utilisateur.
- Statut : PARTIEL en cours. Ne pas prétendre que les icônes sont publiées tant que la branche officielle ne les contient pas.

## 2026-10-19 — Scarabacier roll : médias importés et publiés (GREEN technique asset ; preview mobile à faire)

- **Réalisé** : ZIP utilisateur exact `e082f9da7d8eb5604d2e3b2e1177808ae53f9408cb644ec9e4659e0564c631e4` importé, 16 vrais PNG 512×512 RGBA conservés sans réencodage, 1 atlas WebP RGBA 6144×384, 1 manifeste de provenance, 1 nouvel `assetId` canonique `pack:capture:creature-scarabacier-roll-01` ; 187 assets et 98 sprites sans doublon.
- **Publication propriétaire** : `global-assets` promue en fast-forward depuis `675760e54b1e53207ceff4f1be941c4d8826516d` à `73eab786f54196ae68f0c10de66b7ef2a2f6c470` ; source et 18 fichiers médias (16 PNG + atlas + manifeste) vérifiés dans GitHub. Aucun changement `main`, `gh-pages` ni `Zombicide-40k`.
- **Gates** : import GitHub `39231386319` SUCCESS avec `npm run ci` après génération des médias ; CI complète de dernier commit documenté `39231783027` SUCCESS ; 2 anciennes assertions de taille de catalogue devenues minimums append-only, toutes vérifications historiques de médias préservées.
- **Charte** : branche `work/lab-scarabacier-roll-sprite-2026-10-19`, checkpoint départ `checkpoint/lab-start-scarabacier-roll-sprite-2026-10-19` ; checkpoint GREEN final au SHA de clôture après validation CI de cette documentation.
- **Limite fonctionnelle** : le sprite est catalogué, mais non assigné automatiquement à Scarabacier ; l'éditeur propose déjà `Créature > Apparence > Animation de déplacement` (V4). Sélection de l'asset puis preview de roulade sur téléphone = validation utilisateur distincte. Ne pas qualifier gameplay de GREEN avant cet essai.

**Résultat vérifié en branche (2026-10-19)** : 16 fichiers PNG RGBA 512×512 réels + un atlas WebP RGBA 6144×384 + un manifeste committés sur `work/lab-scarabacier-roll-sprite-2026-10-19`. Source ZIP conservée et authentifiée par SHA256, 16 hash distincts, contrôles alpha/PNG/atlas, catalogue unique à 187 assets dont 98 sprites ; run d'import GitHub `39231386319` SUCCESS avec `npm run ci` complet après réparation de deux assertions historiques figées (97/186 devenues minimums append-only). Aucun sprite Scarabacier face/dos/icône modifié. Promotion `global-assets`, checkpoint GREEN technique et validation smartphone restent les étapes distinctes de publication.

**Extension sentinelle motivée (2026-10-19)** : le premier import vérifié est bloqué par une assertion historique figée à 97 sprites / 186 assets dans `tests/unit/capture-steel-rust-vfx-20261018.test.mjs`. Cette assertion ne porte pas sur les 100 frames acier protégées ; remplacement strict des deux égalités par des minimums append-only, sans toucher aux vérifications de médias anciens, avant relance. Ce fichier entre dans le périmètre autorisé du présent lot en tant que réparation de sentinelle rendue nécessaire par l'ajout canonique.

## 2026-10-19 — Scarabacier : 16 frames de boule roulante (import asset isolé)

- **But** : importer pour premier test la vraie animation de déplacement en boule de Scarabacier, 16 PNG RGBA transparents 512×512 générés à partir de la planche 1254×1254, découpée en grille 4×4. Résolution 512 obtenue par redimensionnement, pas native.
- **Dépôt** : `slyen4425-cloud/GenSrpg_labo_combat_dynamique`, propriétaire Asset Input Capture sur `global-assets` ; aucune modification `gh-pages`, `main`, GenSrpG, runtime combat ni règle de déplacement.
- **Base** : `675760e54b1e53207ceff4f1be941c4d8826516d` ; checkpoint de départ `checkpoint/lab-start-scarabacier-roll-sprite-2026-10-19` ; branche `work/lab-scarabacier-roll-sprite-2026-10-19`.
- **Archive physique déposée** : `_incoming/scarabacier_roll_frames_16_ready.zip` (2 583 630 octets), SHA256 `e082f9da7d8eb5604d2e3b2e1177808ae53f9408cb644ec9e4659e0564c631e4`, 16 véritables fichiers PNG RGBA 512×512, CRC OK. Vérification de contenu visuel requise avant GREEN.
- **Fichiers autorisés** : l'archive source sous `_incoming/`, le script d'import et workflow ponctuel, médias et manifeste sous `assets/library/capture/creatures/scarabacier/animations/roll/`, `data/assets/catalog/global-visual-assets.v1.json`, metadata unique Scarabacier (nouvelle référence animation facultative, sans toucher aux vues), test ciblé, doc de lot et ce journal.
- **Identifiant stable proposé** : `pack:capture:creature-scarabacier-roll-01`. Animation loop 16 frames, destinée au futur profil de déplacement, **pas encore déclenchée automatiquement par le runtime** dans ce lot.
- **Protections** : vues player, opponent et icône inchangées ; aucun autre asset, FX, skill, socket ou comportement moteur modifié.
- **Tests** : signature ZIP, SHA256 source, CRC, aucun nom inattendu, 16 vrais PNG RGBA 512, alpha, atlas WebP RGBA, metadata, unicité d'assetId, présence réelle, sentinelles et `npm run ci`. Confirmation de preview mobile séparée.
- **Statut** : archive livrée sur la branche, import en préparation ; ni GREEN ni raccord runtime revendiqués à ce stade.

## Bilan technique — 2026-10-19 — Scarabacier griffe arrière

- **Fait** : nettoyage ciblé de la griffe flottante de la seule vue player/dos, image réelle WebP RGBA 1024×1024, 217104 octets ; SHA256 `2f6475c0b2b26be1fe67aaaa93c2d34bcc319fab2d181aa6e3fabe77d2e505a3`.
- **Référence stable** : `pack:capture:creature-scarabacier-player-01`, chemin catalogue inchangé ; vues adversaire/icône intactes.
- **Branche / base** : `work/lab-scarabacier-claw-2026-10-19` issue de `8e1d09fce0debf5b3a5a6a95c86091a78a38845e`. Checkpoint initial `checkpoint/lab-start-scarabacier-claw-2026-10-19`.
- **Vérification** : source originale identifiée par hash, contrôle réel alpha/dimensions/zone corrigée ; workflow GitHub `39206148362` SUCCESS, test permanent ciblé ajouté, CI finale et publication à vérifier avant checkpoint GREEN.
- **Documentation** : `docs/LAB_SCARABACIER_PLAYER_CLAW_REPAIR_2026_10_19.md`. Preview en jeu côté utilisateur encore à tester.

## 2026-10-19 — Scarabacier : réparation locale de la griffe arrière — LOT CIBLÉ

- **Objectif** : supprimer uniquement un fragment de griffe tronqué et détaché, visible en bas à gauche de la vue joueur/dos. Ne pas changer le personnage ni ses autres vues.
- **Propriétaire** : Asset Input Capture sur `global-assets`, média physique `assets/library/capture/creatures/scarabacier/runtime/scarabacier_player.webp`.
- **Base** : `8e1d09fce0debf5b3a5a6a95c86091a78a38845e` ; checkpoint `checkpoint/lab-start-scarabacier-claw-2026-10-19` ; travail `work/lab-scarabacier-claw-2026-10-19`.
- **Périmètre** : seul média player, workflow déterministe de réparation binaire de ce média, test sentinelle ciblé, `docs/LAB_CURRENT_WORK.md` et note de lot.
- **Protégé** : les vues opponent et icon, tous les identifiants catalogue, autres créatures et FX, règles du combat, `gh-pages`, `main`, GenSrpG.
- **Technique** : correction masquée minimale de la partie flottante, à partir des vrais octets du WebP publié ; signature source SHA256 imposée, sortie WebP RGBA 1024² avec transparence. Contrôles visuels avant/après, test sentinelle géométrique, `npm run ci`.
- **Critère de sortie** : octets corrects dans GitHub, CI verte, publication fast-forward sur `global-assets`, checkpoint GREEN au SHA exact. Preview smartphone distincte.
- **État** : en cours, pas GREEN tant que l'asset n'est pas physiquement commité et revérifié.

## 2026-10-18 — Scarabacier : correction de la vue dos (lot image isolé)

- **Objectif** : remplacer la vue arrière joueur défaillante de Scarabacier (orientation corps/tête et position des pattes), sans modifier face, icône ni mécanique de combat.
- **Owner** : Capture Visual Asset Input, branche `global-assets` ; `main`, `gh-pages`, GenSrpG principal, moteur, capacités, autres assets et catalogue unique protégés.
- **Base** : `65c62b35fc7a984605702d5ccc63481583873049` ; checkpoint `checkpoint/lab-start-scarabacier-player-rear-fix-2026-10-18` ; travail `work/lab-scarabacier-player-rear-fix-2026-10-18`.
- **Fichiers autorisés** : `assets/library/capture/creatures/scarabacier/runtime/scarabacier_player.webp` ; `docs/LAB_SCARABACIER_PLAYER_REAR_FIX_2026-10-18.md` ; ce journal. Aucun nouvel assetId.
- **Source** : planche corrigée générée dans la conversation et vérifiée ; recadrage de la seule vue dos avec canal alpha, WebP 1024×1024, sans face ni icône.
- **Tests attendus** : octets physiques et empreinte Git, dimension/transparence/inspection du média, correspondance catalogue `pack:capture:creature-scarabacier-player-01`, sentinelle Capture trois créatures et CI ; relecture joueur en jeu par l'utilisateur distincte de la CI.
- **Publication** : branche de travail puis `global-assets` uniquement après contrôles ; checkpoint GREEN seulement si tests/CI passent.

## 2026-10-18 — FX acier et rouille (lot 5 séquences de 20 frames)

- **Source** : 5 planches réellement générées en conversation, 1402×1122 RGBA (5×4). Carapace d'acier normale, Carapace d'acier maintien, Impact aile acier, Cast tourbillon de rouille, Projectile aile acier.
- **Autorité** : Asset Input Capture sur `global-assets`; aucun changement du gameplay, créatures, compétences, FX Core, renderer, `gh-pages`, `main` ou GenSrpG.
- **Base** : `f92814097634e0a80b3b8dfc1fbc6631a1a988e1`; checkpoint `checkpoint/lab-start-capture-steel-rust-vfx-2026-10-18`; branche `work/lab-capture-steel-rust-vfx-2026-10-18`.
- **Périmètre** : sources compressées dans `_incoming/capture_steel_rust_vfx_20261018/`, script d'import et workflow dédiés, médias dans `assets/library/capture/sprites/skills/{steel_carapace,steel_wing_impact,rust_whirlwind,steel_wing_projectile}/`, catalogue autoritaire, tests ciblés, doc et ce journal.
- **Sortie** : 100 vrais PNG RGBA 512×512 (agrandissement non natif), 5 atlases WebP 7680×384, manifests/provenance avec hashes source, identifiants stables sans doublons. Carapace maintien = dernier état complet, `holdLastFrame=true`, distinct de la séquence dissipative.
- **Transport** : source PNG originale conservée dans la conversation/ZIP utilisateur. Pour éviter des transferts de ~20–40 Mo, sources WebP RGBA qualité 85 encapsulées et authentifiées SHA-256 avant découpe dans un workflow GitHub déterministe ; il s'agit d'une transformation à perte, explicitement signalée, non d'une résolution native.
- **Tests** : vérifier la réalité des octets, alpha, 100 frames distinctes dans leur séquence, CRC des fichiers, atlas et métadonnées, unicité du catalogue, `npm run ci`, branche stable et validation preview en jeu distincte. Pas de statut GREEN sans vérifications complètes.



## 2026-10-18 — Quatre icônes finales Ombre / Drain de vie — lot isolé

- **Demande validée** : intégration des quatre dernières images utilisateur acceptées, aucune nouvelle génération : Attaque d’ombre, Drain de vie, Voile d’ombre, Malédiction féline.
- **Base** : `5faf0bc4ae2551afe2466d6c0e893f710b27aa27` sur `global-assets` ; checkpoint de départ : `checkpoint/lab-start-capture-shadow-four-icons-2026-10-18` ; branche : `work/lab-capture-shadow-four-icons-2026-10-18`.
- **Autorité** : Asset Input + catalogue Capture sur `global-assets` uniquement. Publication de 4 vraies images WebP 128×128 RGB avec fond encadré (source PNG RGB 1254×1254), redimensionnées via LANCZOS.
- **Attention identité existante** : `pack:capture:icon-skill-drain-de-vie-01` existe déjà. Remplacer son seul média à chemin/ID inchangé et mettre à jour son manifeste historique de provenance et sa sentinelle existante par les nouveaux hash ; **aucun doublon / assetId bis**. Ajouter 3 nouveaux identifiants de compétences.
- **Fichiers autorisés** : `assets/library/capture/icons/skills/icon_skill_{attaque_ombre,drain_de_vie,voile_ombre,malediction_feline}_01.webp` ; manifeste nouveau `capture_four_shadow_icons_2026_10_18.provenance.json`, manifeste historique `capture_eight_skill_icons_v1.provenance.json` (drain seulement), catalogue unique `data/assets/catalog/global-visual-assets.v1.json`, nouveau test sentinelle `tests/unit/capture-four-shadow-icons-2026-10-18.test.mjs`, note `docs/LAB_CAPTURE_FOUR_SHADOW_ICONS_2026_10_18.md`, ce journal.
- **Protégé** : `main`, `gh-pages`, `Zombicide-40k`, gameplay, skill data, les autres médias et domaines FX/règles.
- **Vérifications** : quatre vrais WebP RGB 128×128, checksum source/binaire/git, unique IDs/catalogue, maintien exact des invariants des huit anciennes icônes (sauf mise à jour documentée du seul Drain), `npm run ci`, branche et publication fast-forward, checkpoint GREEN seulement sur CI verte.
- **Validation utilisateur** : les visuels ont été acceptés dans la conversation ; sélection dans l'éditeur / test réel sur smartphone restent des validations séparées non présumées.

## 2026-10-18 — Ombre / Drain de vie : 80 médias réellement importés

- ZIP strictement contrôlés avec SHA-256, 80 PNG RGBA, 4 atlas, 4 assetId uniques. CI et publication officialisées après tests; preview utilisateur encore nécessaire.

# Laboratoire Combat Dynamique — Current Work

## 2026-10-18 — 4 sprites Ombre / Drain de vie — import en cours (NON GREEN)

- **Demande** : Cast Ombre, Impact Ombre, Cast Drain de vie, Impact Drain de vie, 20 PNG RGBA 512×512 chacun, soit 80 frames et 4 atlas WebP.
- **Propriétaire unique** : Asset Input Capture sur `global-assets`, bibliothèque `assets/library/capture/sprites/skills/{shadow_spell,life_drain}/` et catalogue `data/assets/catalog/global-visual-assets.v1.json`.
- **Base exacte GREEN** : `df7422758a0149937763c4ffd187dd8aabc75220` (CI GitHub SUCCESS), checkpoint `checkpoint/lab-start-shadow-life-drain-vfx-2026-10-18`, branche de travail `work/lab-shadow-life-drain-vfx-2026-10-18`.
- **Source réellement créée et inspectée** : 4 PNG RGBA 1402×1122 générés dans la conversation; recadrage grilles 5×4, 80 PNG 512×512 agrandis (résolution non native), 4 atlas WebP 7680×384; 2 archives ZIP distinctes (~12,93 et ~14,02 MiB), SHA-256 connus.
- **Fichiers autorisés** : `_incoming/capture_shadow_spell_vfx_40frames.zip`, `_incoming/capture_life_drain_vfx_40frames.zip`; `scripts/import_shadow_life_drain_vfx.py`; `.github/workflows/import-shadow-life-drain-vfx.yml`; `assets/library/capture/sprites/skills/shadow_spell/` et `assets/library/capture/sprites/skills/life_drain/`; catalogue unique, `tests/unit/capture-shadow-life-drain-assets-v1.test.mjs`, note `docs/LAB_SHADOW_LIFE_DRAIN_VFX_V1.md`, présent journal.
- **Domaines protégés** : `main`, `gh-pages` avant les médias validés, GenSrpG/Zombicide, gameplay, capacités configurées, énergie/dégâts, moteur FX/renderer existants, autres ressources du catalogue.
- **Identifiants prévus** : `pack:capture:sprite-shadow-spell-cast-01`, `pack:capture:sprite-shadow-spell-impact-01`, `pack:capture:sprite-life-drain-cast-01`, `pack:capture:sprite-life-drain-impact-01` ; deux phases release, deux impact, 20 frames chacune, `playbackMode=once`.
- **Tests et risques** : vérification vrais octets et source SHA, ZIP CRC, transparence, noms, dimensions PNG/atlas, séquences et provenance, unicité `assetId`, sentinelle de résolution, `npm run ci`, contrôle global-assets/publication fast-forward, puis cache `gh-pages` et essai réel de preview Android. Ne pas modifier automatiquement le loadout ou les capacités auteur.
- **Statut** : **PARTIEL** tant que les ZIP ne sont pas réellement commitées/importées via GitHub et que la CI n'a pas validé la branche. Un manifeste ou des chemins sans vrais octets ne prouvent pas la livraison.
- **Suite** : deux ZIP identiques à ceux produits dans le chat sont à importer simultanément sous `_incoming/` dans la branche de travail; le workflow extrait seulement si les deux sont présents. Après contrôle CI, publier `global-assets`, puis rafraîchir le cache éditeur `gh-pages` sur un lot isolé.

### Oct 17 — Bouclier lumière: MEDIA BINAIRES IMPORTES; CI et validation UI en attente
- ZIP réel importé avec vérification SHA-256 / dimensions / alpha et 2 atlas WebP. Deux assetId insérés dans le catalogue unique, après contrôle des collisions.
- Compétence, dommages, runtime, main et gh-pages non modifiés. Aucune validation de preview en combat revendiquée tant que le test utilisateur n'est pas fait.

## 2026-10-17 — Bouclier lumière / Cast et Barrière — LOT PARTIEL en cours

- **Demande** : intégrer deux planches utilisateur de 20 images en deux sprites Capture (Cast lumière, Barrière lumière) avec maintien de la dernière frame pour la barrière.
- **Propriétaire** : Asset Input Capture, bibliothèque canonique `global-assets` + catalogue unique `data/assets/catalog/global-visual-assets.v1.json`; ni moteur combat ni éditeur de compétences modifiés dans ce lot.
- **Base GREEN contrôlée** : `a4f8604d339ecc8ab4951d6affa92a6a57f0a698` (CI Laboratory SUCCESS) ; checkpoint de départ : `checkpoint/lab-start-light-shield-sprites-2026-10-17`.
- **Travail** : `work/lab-light-shield-sprites-2026-10-17`, branche isolée ; `main`, `gh-pages`, `Zombicide-40k`, gameplay, autres assets et routines protégés.
- **Fichiers autorisés** : `assets/library/capture/sprites/skills/light_shield/` (40 vrais PNG + deux WebP + manifeste/provenance/README), deux nouvelles entrées `assetId` dans catalogue existant, test dédié, docs, script/workflow d'import.
- **Source locale réellement préparée** : 2 planches PNG RGBA 1402×1122, 5×4, 40 frames exportées en PNG RGBA 512×512 (agrandissement de cellules ~280×280, non native 512), deux atlas 7680×384 ; inspection des 40 frames en aperçu et frame finale barrière.
- **Livrable local** : `bouclier_lumiere_40_frames_github.zip` 13,4 Mo, 45 fichiers. **Pas encore téléchargé/commité dans GitHub.**
- **Protocole GitHub** : déposer uniquement l'archive dans `_incoming/bouclier_lumiere_40_frames_github.zip` sur cette branche ; workflow d'import vérifie des octets réels, extrait, ajoute les deux entrées au catalogue et la sentinelle, lance la CI avant commit.
- **Identifiants prévus** : `pack:capture:sprite-light-shield-cast-01` (release) et `pack:capture:sprite-light-shield-barrier-01` (skill) ; chacun 20 frames ; barrière `once` et `holdLastFrame=true` comme métadonnée ; l'option du runtime éditeur doit être validée sur vraie preview.
- **Risques** : mauvais sprites binaires, PNG alpha, dernier écran incomplet, doublons catalogue, écrasement concurrent de `global-assets`, lecture runtime non validée, résolution native 512 faussement revendiquée.
- **Tests attendus** : ZIP/provenance SHA-256/images RGBA/atlas/dernier écran, tests Node/Catalogue/CI, comparaison vrai chemin éditeur, test smartphone avant GREEN utilisateur.
- **État** : PARTIEL ; aucun checkpoint GREEN ni publication `global-assets` avant livraison binaire réelle et CI vérifiées.

## Chantier 2026-10-17 — 8 icônes épurées Monster Capture — GREEN technique (CI validée)

- **Objet** : livrer les 8 vrais médias approuvés par l'utilisateur : Poison, Toxine, Dard électrique, Fleuraison, Brûlure, Gel, Paralysie, Bulle de feu.
- **Propriétaire unique** : bibliothèque visuelle Capture, branche `global-assets`, `assets/library/capture/icons/skills/` et catalogue `data/assets/catalog/global-visual-assets.v1.json`.
- **SHA de base** : `ed6144ab7a93bd661bb6a60fa47d901eb71fef72`; checkpoint de départ : `checkpoint/lab-start-capture-simple-icons-2026-10-17`.
- **Branche de travail** : `work/lab-capture-simple-icons-2026-10-17`; 1 lot = 1 branche ; `main` et GenSrpG principal protégés.
- **Fichiers autorisés** : 8 WebP 128x128 transparents, 1 manifeste de provenance, le catalogue unique, une sentinelle de test, documentation de ce lot et CURRENT_WORK.
- **Sources** : 8 vrais PNG RGBA simplifiés 1254×1254 générés dans ce fil et contrôlés visuellement à 128/48 px ; export WebP 128x128 optimisé pour UI mobile.
- **Risques** : références de média cassées, ID dupliqué, confusion avec les capacités existantes (ex. Fleuraison énergie), écriture concurrente sur global-assets, binaire absent malgré catalogue.
- **Tests prévus** : inspecter les véritables octets WebP et alpha/dimensions, SHA256 et provenance, comparer rendu 128/48, unicité des 8 `assetId`, cohérence catalogue/chemin, npm run ci, état GitHub final.
- **Critère de sortie** : les 8 octets réels dans GitHub, les 8 entrées du catalogue, CI GREEN ; checkpoint au SHA publié. Présentation réelle dans le jeu à confirmer sur smartphone avant GREEN utilisateur.
- **Statut** : 8 vrais WebP 128×128 transparents, 8 entrées stables dans le catalogue Capture, 1 provenance, sentinelle permanente et documentation Git ; tous les objets Git correspondent aux SHA1 locaux et aux SHA256 déclarés. CI `foundation` SUCCESS sur `1c900a0b62312210e57651fa5d7ceec69fb61d90` (run `39014489224`). Publication propriétaire `global-assets` et checkpoint fin de lot à vérifier lors de la clôture. Validation visuelle manuelle smartphone non revendiquée.

## 2026-10-15 — Intégration du pack Fluide météorite (propriétaire global-assets)

- Le ZIP source validé a été déposé et extrait : 60 PNG RGBA 512×512, trois atlas WebP 7680×384, manifeste et provenance, dans `assets/library/capture/sprites/skills/fluide_meteorite`.
- Travail `work/lab-fluide-meteorite-assets-2026-10-15` commencé depuis `e55fea3b559c348be596d7c16250808a39c315a1`, checkpoint `checkpoint/lab-start-fluide-meteorite-assets-2026-10-15`.
- Autre chantier concurrent `fire_bubble_expansion` sur `global-assets` préservé grâce à fusion fondée sur son dernier SHA vérifié `7b325553c3b5f833cfe6efb7064b28b6aae7f761`.
- Catalogue : trois `assetId` par phase (cast/release, pluie/travel, impact) ; aucune nouvelle règle de combat.
- Sentinelle `tests/unit/capture-fluide-meteorite-assets-v1.test.mjs`.
- Statut : média GitHub confirmé, raccord catalogue à vérifier par CI, et test utilisateur mobile restant pour GREEN utilisateur. Aucun changement `main` ou `Zombicide-40k`.
- Dossier de référence : `docs/LAB_FLUIDE_METEORITE_ASSETS_V1.md`.

Ce fichier est le point de reprise opérationnel du laboratoire.

## État global

Date : 2026-09-25

Phase active : Phase 2B/V9 — Contrôleur adverse linéaire et combat autonome de test.

Le dépôt est autonome et ne possède aucune dépendance à GenSrpG.

## Fondation validée

Dépôt :

`slyen4425-cloud/GenSrpg_labo_combat_dynamique`

Branche stable :

`main`

SHA GREEN de fondation :

`3197388f2b3ee7491be6e6125a015315158cffa2`

Checkpoint GREEN :

`checkpoint/lab-foundation-green-2026-09-24`

CI :

- workflow : `Laboratory CI`
- run : `36043623014`
- conclusion : SUCCESS

## Documents obligatoires de reprise

Lire dans cet ordre :

1. `docs/LAB_CHARTE.md`
2. `docs/LAB_ROADMAP.md`
3. `docs/LAB_CURRENT_WORK.md`
4. `docs/LAB_ARCHITECTURE.md`
5. `docs/LAB_CHECKPOINT_POLICY.md`

Puis vérifier les branches, SHA et CI réels sur GitHub.

## Chantier précédent terminé

Nom :

`mono-image-animation-core`

Checkpoint de départ :

`checkpoint/lab-start-mono-image-animation-core-2026-09-24`

SHA de base :

`3197388f2b3ee7491be6e6125a015315158cffa2`

Branche de travail :

`work/lab-mono-image-animation-core-2026-09-24`

### Résultat

Le laboratoire possède maintenant :

- contrat `CombatVisualEvent` ;
- contrat `VisualActor` ;
- contrat `AnimationPlan` ;
- planner pur V1 ;
- animations planifiées : `idle`, `attack`, `hit`, `ko` ;
- orientation gauche/droite pilotée par l'acteur ;
- profils de données `serpentine` et `drake` ;
- registre de profils ;
- métadonnées Maraileron et Braisombre ;
- format standard des assets de créature ;
- spécification `LAB_CONTRACTS_V1.md` ;
- sentinelles CI renforcées.

Aucune logique DOM, Canvas, gameplay Capture ou dépendance GenSrpG n'est entrée dans le Core.

### SHA validé avant clôture documentaire

`a31d505496f5cb706d5c1ff74389e40f22af1cef`

### CI correspondante

- run : `36047308553`
- conclusion : SUCCESS

## Assets utilisateur reçus

Deux planches de test ont été fournies :

- Maraileron — profil `serpentine` ;
- Braisombre — profil `drake`.

Convention validée :

- vue adversaire : 3/4 face ;
- vue joueur : 3/4 dos ;
- icône : portrait ;
- deux vues recommandées, mais une seule image devra rester suffisante pour une créature utilisateur.

Les chemins cibles sont déjà réservés dans les métadonnées :

`assets/test/creatures/maraileron/maraileron_opponent.png`
`assets/test/creatures/maraileron/maraileron_player.png`
`assets/test/creatures/maraileron/maraileron_icon.png`

`assets/test/creatures/braisombre/braisombre_opponent.png`
`assets/test/creatures/braisombre/braisombre_player.png`
`assets/test/creatures/braisombre/braisombre_icon.png`

Le raccord binaire des PNG est un lot asset séparé : il ne doit pas contaminer le Core.

## Checkpoint GREEN créé

`checkpoint/lab-mono-image-animation-core-green-2026-09-24`

SHA GREEN :

`120d0b2eaa311572867ad2f7955edc14c2ae0786`

CI : SUCCESS

## Chantier courant

Nom :

`dom-renderer-demo-v1`

Objectif :

Créer un premier adaptateur DOM/CSS et une démo autonome permettant de jouer les plans V1 sans déplacer la logique d'animation dans l'UI.

Checkpoint de départ :

`checkpoint/lab-start-dom-renderer-demo-v1-2026-09-24`

SHA de base :

`120d0b2eaa311572867ad2f7955edc14c2ae0786`

Branche de travail :

`work/lab-dom-renderer-demo-v1-2026-09-24`

## Périmètre du prochain chantier

Autorisé :

- adaptateur DOM/CSS ;
- conversion `AnimationPlan -> keyframes` ;
- montage/démontage propre d'un acteur ;
- annulation/restauration ;
- interface de laboratoire minimale ;
- chargement de PNG utilisateur ;
- test visuel Maraileron/Braisombre dès que les assets sont disponibles.

Protégé / hors périmètre :

- dépôt `Zombicide-40k` ;
- intégration GenSrpG ;
- règles de dégâts ;
- tour par tour ;
- sauvegardes ;
- FX avancés ;
- caméra avancée ;
- Canvas/WebGL ;
- framework lourd.

## Tests prévus

- plan -> keyframes ;
- restauration après animation ;
- annulation sans état résiduel ;
- aucun calcul gameplay dans le renderer ;
- aucune dépendance GenSrpG ;
- interface utilisable sur mobile.

## État du chantier DOM renderer V1

Implémentation présente :

- adaptateur pur `AnimationPlan -> DOM timeline` ;
- composition état de base + transformation transitoire ;
- runtime DOM d'acteur à propriétaire unique ;
- annulation/restauration propre ;
- prise en charge explicite de `Animation.finished` / `AbortError` ;
- Asset Input avec validation PNG/WebP/JPEG et révocation Object URL ;
- démo navigateur autonome mobile-first ;
- configuration initiale Maraileron joueur / Braisombre adversaire ;
- contrôles : Idle, Attaque, Hit, KO, Stop ;
- intensité configurable ;
- documentation `LAB_RENDERER_V1.md` ;
- sentinelles de frontières renforcées.

SHA d'implémentation structurelle validé :

`dce3f648875627e116ae66d005691f04572d82fa`

CI :

- run : `36049398880`
- conclusion : SUCCESS

### Incident CI traité

Une première CI rouge a détecté un rejet asynchrone `AbortError` lors de l'annulation d'un idle en boucle.

Cause démontrée : le renderer ne consommait pas `animation.finished` pour les animations infinies.

Correction : l'observation et la résolution de l'annulation appartiennent désormais au renderer pour toutes les animations. Aucun contournement n'a été ajouté dans l'UI ou dans le test.

### Validation restante

Le chantier n'est pas encore GREEN final.

Obligatoire avant clôture :

- test manuel smartphone ;
- validation ergonomique des contrôles ;
- validation visuelle Idle / Attaque / Hit / KO ;
- vérification de l'absence d'état résiduel après Stop ou changement d'animation.

### Assets

Les planches Maraileron et Braisombre sont reçues.

Le découpage/raccord binaire reste un lot asset séparé. La démo actuelle accepte les images depuis l'appareil afin que le renderer reste testable sans couplage asset.

Checkpoint intermédiaire créé :

`checkpoint/lab-dom-renderer-demo-v1-preaudit-green-2026-09-24`

SHA de l'état pré-audit validé :

`cef6bf75919f2fc68e24a47ee02670a6e151ff45`

CI :

- run : `36049457429`
- conclusion : SUCCESS

Branche de prévisualisation :

`preview/lab-dom-renderer-demo-v1-2026-09-24`

Cette prévisualisation reste hors `main` et doit servir au test manuel smartphone avant GREEN final.


## Correction de périmètre — assets de test fournis par l'utilisateur

Le lien de prévisualisation précédent demandait de charger manuellement les images depuis le téléphone.

Ce comportement ne correspond pas au flux validé pour les deux créatures de laboratoire déjà fournies.

Décision :

- Maraileron et Braisombre doivent être découpés depuis les planches fournies ;
- leurs vues `player`, `opponent` et `icon` doivent être préparées comme assets du laboratoire ;
- la démo doit charger automatiquement les assets de laboratoire par défaut ;
- le sélecteur de fichier reste autorisé uniquement comme fonction optionnelle future pour tester une créature utilisateur externe ;
- aucun test utilisateur final du renderer ne doit être demandé tant que ces assets par défaut ne sont pas raccordés.

La prévisualisation actuelle est donc considérée comme **pré-audit technique uniquement**, pas comme version de validation utilisateur.

## Raccord assets runtime par défaut — GREEN technique

Les deux créatures de laboratoire sont désormais présentes directement dans le dépôt et chargées automatiquement par la démo :

- Maraileron côté joueur : `maraileron_player_preview.webp` ;
- Braisombre côté adversaire : `braisombre_opponent_preview.webp`.

L'import utilisateur reste disponible uniquement comme remplacement optionnel.

SHA validé :

`51a7dd14cade5b46b6e44886060e77d4865e47a1`

CI :

- run : `36052841899`
- conclusion : SUCCESS

La validation utilisateur mobile reste nécessaire avant de déclarer le chantier GREEN final.

## Checkpoint assets intégrés

Checkpoint intermédiaire GREEN créé :

`checkpoint/lab-dom-renderer-demo-v1-bundled-assets-green-2026-09-24`

SHA :

`2030deaa09d272d2d954f5cfd8972e779a2c09cc`

CI :

- run : `36052895496`
- conclusion : SUCCESS

La branche de prévisualisation pointe sur ce même SHA.

Le chantier reste en attente de validation utilisateur smartphone avant GREEN final.


## Pack runtime complet — GREEN technique

Le pack runtime léger est désormais complet pour les deux créatures de laboratoire.

Maraileron :

- `runtime/maraileron_player.webp`
- `runtime/maraileron_opponent.webp`
- `runtime/maraileron_icon.webp`

Braisombre :

- `runtime/braisombre_player.webp`
- `runtime/braisombre_opponent.webp`
- `runtime/braisombre_icon.webp`

Caractéristiques runtime :

- vues combat : 320×320 WebP transparent ;
- icônes : 192×192 WebP transparent ;
- les PNG 1024×1024 / 384×384 restent les sources maîtres hors runtime léger.

Les métadonnées `runtimePreview` pointent désormais uniquement vers ce pack `runtime/`.

Les deux anciens fichiers `*_preview.webp` ont été supprimés après bascule afin d'éviter deux sources runtime concurrentes.

SHA validé après nettoyage :

`ad92ca81a41731680ea477b70eb67a92d33162a3`

CI :

- run : `36053453627`
- conclusion : SUCCESS

Checkpoint runtime créé :

`checkpoint/lab-dom-renderer-demo-v1-runtime-pack-green-2026-09-24`

Branche de prévisualisation :

`preview/lab-dom-renderer-demo-v1-2026-09-24`

Ces deux refs doivent pointer sur le SHA final documenté après CI du présent fichier.

Le chantier reste en attente du test utilisateur mobile avant GREEN final.


## Sous-lot actif — idle/scale polish

Base :

`0d435a14c7913718fdb246df4836635f4626eb59`

Checkpoint départ :

`checkpoint/lab-start-idle-scale-polish-2026-09-24`

Objectif :

- rendre la créature joueur plus grande que l'adversaire via les métadonnées de vue ;
- rendre l'idle Maraileron majoritairement vertical ;
- réduire fortement l'amplitude idle Braisombre ;
- ancrer Braisombre plus bas pour stabiliser visuellement les pieds ;
- ne pas modifier le comportement KO dans ce lot.

Propriétaires autorisés :

- metadata créature : échelle de vue + ancrage ;
- Creature Profile : amplitudes/timing idle ;
- VisualActor : contrat d'ancrage ;
- Render Adapter : application de l'ancrage.

Interdits :

- aucune règle spécifique dans le CSS de la démo ;
- aucune animation calculée dans l'UI ;
- aucun second moteur ou fallback concurrent ;
- aucun changement GenSrpG/Zombicide-40k.

Tests :

- joueur > adversaire ;
- idle serpentine vertical dominant ;
- idle drake amplitude réduite ;
- transformOrigin normalisé et appliqué par le renderer ;
- sentinelles existantes intactes.


## Résultat sous-lot idle/scale polish — GREEN technique

Corrections validées :

- créature joueur plus grande que la vue adversaire via `displayScale` des métadonnées ;
- Maraileron : idle majoritairement vertical, dérive latérale et rotation réduites ;
- Braisombre : idle fortement réduit, sans dérive horizontale ;
- Braisombre : respiration légère par déformation autour d'un ancrage bas `50% 88%` afin de stabiliser visuellement les pieds ;
- `VisualActor` possède désormais explicitement `transformOrigin` ;
- le Render Adapter applique seul cet ancrage ;
- les amplitudes de scale idle sont pilotées par le profil, plus par une constante cachée du planner ;
- comportement KO inchangé dans ce lot.

Incident de test rencontré :

- un plan orienté gauche produisait `-0` quand `swayX = 0` ;
- la cause a été corrigée dans le Core par normalisation des transformations dirigées à zéro ;
- aucun contournement UI/CSS/test n'a été ajouté.


Checkpoint GREEN du sous-lot :

`checkpoint/lab-idle-scale-polish-green-2026-09-24`

Branche de prévisualisation :

`preview/lab-dom-renderer-demo-v1-2026-09-24`

SHA fonctionnel avant documentation finale :

`f49ac04b4bff8d9ce8c75e9438027b61249c227f`

CI :

- run : `36055509771`
- conclusion : SUCCESS


## Chantier actif — combat-distance-skills-v1

Base :

`4f6ec4dcdee52dd953c2e07a6b4f97afa6d4f396`

Checkpoint départ :

`checkpoint/lab-start-combat-distance-skills-v1-2026-09-24`

Branche :

`work/lab-combat-distance-skills-v1-2026-09-24`

Objectif :

Construire un petit moteur de test indépendant pour valider les décisions de gameplay suivantes avant toute intégration GenSrpG :

- trois bandes de distance : `short`, `medium`, `long` ;
- déplacement libre entre bandes tant que l'énergie disponible suffit ;
- coût de déplacement configurable par créature et par palier traversé ;
- énergie partagée entre mouvement et capacités ;
- compétences configurables avec catégorie fonctionnelle, forme d'action et élément indépendants ;
- coût énergie, préparation, temps de trajet, récupération et portée configurables ;
- défenses pouvant bloquer/renvoyer une forme d'action (ex. projectile) ;
- immunités pouvant cibler un élément (ex. feu) ;
- contres pouvant cibler une ou plusieurs formes d'action ;
- le moteur de combat décide du résultat ; le moteur visuel ne fait qu'afficher les événements décidés.

Architecture / propriétaires :

- `src/contracts/skill-definition.js` : contrat de compétence ;
- `src/core/combat/distance.js` : bandes et coût de déplacement ;
- `src/core/combat/combat-state.js` : état énergie/distance ;
- `src/core/combat/action-resolver.js` : validation et résolution pure des actions ;
- `data/combat/` : configurations de test modifiables ;
- `src/ui/combat-test-ui.js` : adaptateur UI du prototype, sans autorité de règles ;
- Animation Core / Render Adapter existants : uniquement événements visuels résultants ;
- FX minimal : plan visuel dérivé des événements résolus, rendu par un adaptateur DOM dédié, sans aucune autorité sur les règles.

Périmètre V1 du test :

- Maraileron : coût déplacement 1 énergie/palier ;
- Braisombre : coût déplacement 3 énergie/palier ;
- trois capacités de démonstration minimum :
  - projectile Feu offensif ;
  - défense contre projectile avec possibilité de renvoi ;
  - immunité Feu ;
- déplacement Courte/Moyenne/Longue directement testable sur mobile ;
- journal expliquant coût, refus, blocage, renvoi ou immunité.

Hors périmètre :

- IA de combat ;
- dégâts complets/statistiques finales ;
- sauvegarde GenSrpG ;
- intégration `Zombicide-40k` ;
- réseau ;
- éditeur complet de compétences ;
- FX avancés (particules, caméra, bibliothèque d'effets) ;
- seul un projectile générique minimal piloté par `skill-release` est autorisé dans ce lot pour valider visuellement la chronologie.

Contraintes :

- aucune règle distance/énergie dans le DOM ou le CSS ;
- aucune animation ne décide si une action touche ;
- aucune valeur gameplay importante codée dans un gestionnaire de bouton ;
- une seule autorité de résolution : `action-resolver` ;
- toutes les valeurs de test proviennent de données configurables.

Tests prévus :

- coût de déplacement par nombre de paliers ;
- refus si énergie insuffisante ;
- portée de compétence ;
- séparation catégorie / forme / élément ;
- blocage projectile sans immunité élémentaire ;
- immunité Feu indépendamment de la forme ;
- renvoi projectile ;
- UI sans logique de résolution ;
- vraie chaîne données -> resolver -> UI/adaptateur visuel.


## État technique du chantier combat-distance-skills-v1

Implémentation présente :

- contrat `SkillDefinition` séparant catégorie / forme / élément ;
- Combat State immutable ;
- Combat Session propriétaire unique de l'état courant ;
- bandes de distance `short / medium / long` ;
- coût de déplacement par palier et par créature ;
- énergie commune aux déplacements et capacités ;
- preview de mouvement/capacité sans effet de bord ;
- résolution de portée et énergie ;
- préparation / release / trajet / impact / récupération ;
- préparation propre des réactions ;
- contre pouvant annuler une attaque avant son release ;
- renvoi de projectile ;
- immunité élémentaire ;
- contre par forme d'action ;
- projectile générique minimal dérivé de la timeline résolue ;
- Presenter séparé reliant résolution -> événements visuels ;
- interface mobile avec jauges énergie, distance, déplacement, capacités, réaction et journal ;
- outils d'animation bruts conservés dans un panneau laboratoire séparé.

Données de test :

- Maraileron : 1 énergie par palier, régénération 8/s ;
- Braisombre : 3 énergie par palier, régénération 6/s ;
- Boule de feu : Offensive / Projectile / Feu ;
- Griffe : Offensive / Contact ;
- Bouclier miroir : renvoi Projectile ;
- Immunité feu : immunité Feu ;
- Riposte : contre Contact.

Frontières protégées :

- Combat Rules n'importe aucun moteur animation/FX/renderer/UI ;
- Animation Core ne connaît pas distance, énergie ou résultat de compétence ;
- Demo UI ne calcule pas coût, portée ou résultat ;
- le projectile n'influence jamais la résolution.

Dernier HEAD technique avant documentation de gouvernance :

`138acc941506a021a9f4a7cff5ba03caad71a522`

CI de ce HEAD :

- run : `36060087396`
- conclusion : SUCCESS

Checkpoint pré-audit GREEN technique :

`checkpoint/lab-combat-distance-skills-v1-preaudit-green-2026-09-24`

Branche de prévisualisation :

`preview/lab-combat-distance-skills-v1-2026-09-24`

SHA pré-audit :

`f864f25057c7c850aadb8bf0d8fc0c2f193f214e`

CI :

- run : `36060350286`
- conclusion : SUCCESS

Validation restante avant GREEN final :

- test smartphone de l'interface ;
- validation utilisateur de l'intuitivité des trois distances ;
- validation visuelle Boule de feu -> hit ;
- Boule de feu -> Bouclier miroir -> renvoi ;
- Boule de feu -> Immunité feu ;
- Griffe -> Riposte -> interruption avant release ;
- vérification que les coûts de déplacement sont compréhensibles pour Maraileron et Braisombre.

Le chantier ne doit pas être déclaré GREEN final avant ce retour utilisateur.


## Chantier actif — combat-timing-ui-v2

Base GREEN de reprise :

`8dd435f5f1ed8744b2ee545d4d5e1d724f13e116`

Checkpoint départ :

`checkpoint/lab-start-combat-timing-ui-v2-2026-09-24`

Branche :

`work/lab-combat-timing-ui-v2-2026-09-24`

Retour utilisateur à corriger :

- les deux créatures doivent être en `idle` par défaut et y revenir après toute action ;
- un changement Courte / Moyenne / Longue modifie la distance logique, mais visuellement seul le combattant qui se déplace change de position ;
- augmenter l'écart visuel entre les combattants ;
- supprimer le HUD distance superposé à l'arène ;
- conserver l'arène et les capacités visibles simultanément pour permettre le timing ;
- chaque capacité doit afficher une barre de préparation visible ;
- l'énergie démarre à 0 et se recharge automatiquement par ticks configurables, exemple +1 toutes les 2 secondes ;
- la recharge d'énergie et tous ses paramètres restent configurables ;
- chaque créature possède un modificateur permanent de temps de charge en pourcentage ;
- valeur positive = temps de charge plus long ; valeur négative = temps de charge réduit ;
- des effets temporaires doivent pouvoir ajouter un modificateur de charge pendant une durée, par exemple -20 % pendant 5 secondes ;
- le système doit pouvoir accueillir plus tard un timer de combat configuré sans coupler celui-ci à l'UI.

Architecture / propriétaires V2 :

- `Combat State` : énergie, temps écoulé, progression des ticks et modificateurs temporaires ;
- `Combat Timing` : calcul pur des ticks d'énergie et des temps de préparation effectifs ;
- `Combat Session` : propriétaire unique de l'état courant ;
- `Action Runtime` : horloge d'une capacité en cours, progression de charge, fenêtre de réaction et résolution ;
- `Distance Presenter` : position visuelle individuelle des combattants, sans modifier la règle de distance ;
- `Demo Visual Controller` : idle par défaut et retour à idle ;
- `Combat Test UI` : affichage uniquement, aucune formule gameplay.

Contraintes :

- aucun `setInterval` sans propriétaire et `dispose()` explicite ;
- aucune régénération d'énergie calculée dans l'UI ;
- aucune durée effective calculée dans l'UI ;
- aucun déplacement simultané des deux sprites pour représenter une action d'un seul combattant ;
- aucun CSS basé sur la distance logique qui déplace automatiquement les deux combattants ;
- Animation Core ne devient pas horloge de combat ;
- le runtime de combat ne calcule aucune animation ;
- tous les paramètres restent pilotés par les données.

Tests V2 :

- énergie initiale 0 ;
- tick +1/2000 ms configurable ;
- accumulation déterministe des ticks ;
- modificateur permanent +X/-X % du temps de préparation ;
- modificateur temporaire avec expiration ;
- résolution utilisant le temps de préparation effectif ;
- runtime de charge annulable et nettoyable ;
- seul le combattant ayant bougé reçoit un changement de position visuelle ;
- idle lancé par défaut et restauré après action ;
- interface mobile sans HUD distance superposé ;
- arène + capacités visibles ensemble ;
- barre de charge présente pour chaque capacité.


## État technique — combat-timing-ui-v2

Corrections implémentées :

- les deux créatures démarrent en idle et reviennent en idle après une animation transitoire ;
- le déplacement logique reste Courte / Moyenne / Longue ;
- le Render Adapter de distance déplace uniquement le combattant qui effectue l'action ;
- l'écart visuel initial entre les combattants a été augmenté ;
- le HUD distance superposé à l'arène a été supprimé ;
- l'arène, les jauges, le déplacement et les capacités sont réunis dans un écran combat compact ;
- chaque capacité offensive et chaque réaction possède une barre de charge visible ;
- l'énergie démarre à 0 ;
- données de test : +1 énergie toutes les 2 secondes, réserve maximale 10 ;
- Maraileron : 1 énergie par palier ;
- Braisombre : 3 énergies par palier ;
- Boule de feu coûte 3, Griffe 2, réactions 2 ;
- Combat Runtime propriétaire unique du temps actif, avec timer nettoyé par `dispose()` ;
- les ticks d'énergie sont déterministes et conservent la progression partielle ;
- `chargeTimeModifierPct` est configurable par créature ;
- +X % augmente le temps de préparation, -X % le réduit ;
- les effets temporaires de temps de charge sont pris en charge avec expiration ;
- le calcul de temps effectif appartient à `Combat Timing`, jamais à l'UI ;
- les réactions peuvent maintenant être déclenchées pendant l'action en cours ;
- un contre assez rapide peut toujours interrompre avant release ;
- le Presenter sépare désormais release visuel et résultat final pour suivre le runtime réel.

Réglages de rythme du test :

- Boule de feu : charge 1,8 s + trajet 0,7 s ;
- Griffe : charge 1,2 s ;
- Bouclier miroir : réaction 0,5 s ;
- Immunité feu : réaction 0,3 s ;
- Riposte : réaction 0,4 s.

Ces valeurs sont des données de laboratoire et ne constituent pas des constantes GenSrpG.

Sentinelles ajoutées :

- énergie initiale zéro ;
- tick configurable +1 / 2000 ms ;
- modificateur permanent +X/-X % ;
- modificateur temporaire + expiration ;
- runtime réel + nettoyage timer ;
- contre live avant release ;
- un seul sprite déplacé ;
- idle par défaut ;
- absence de sélecteur HUD distance superposé ;
- arène + capacités dans le même écran ;
- barre de charge sur toutes les capacités.

Dernier HEAD fonctionnel avant clôture documentaire :

`f561f4cd7fc97e10ca79860cf5d47be1e945e3e3`

CI :

- run : `36063415254`
- conclusion : SUCCESS

Checkpoint pré-audit GREEN V2 :

`checkpoint/lab-combat-timing-ui-v2-preaudit-green-2026-09-24`

Branche de prévisualisation V2 :

`preview/lab-combat-timing-ui-v2-2026-09-24`

SHA pré-audit avant synchronisation finale du présent document :

`a987040b38b4e12b8a68e66e9288c910cb639657`

CI :

- run : `36063563535`
- conclusion : SUCCESS

Validation restante :

- test smartphone réel de la compacité de l'écran ;
- vérifier que l'arène reste visible pendant toute décision ;
- vérifier le ressenti du +1 énergie / 2 s ;
- vérifier le déplacement individuel Maraileron puis Braisombre ;
- vérifier les barres de charge offensive et réaction ;
- vérifier Boule de feu / renvoi / immunité ;
- vérifier Griffe / Riposte.

Le chantier reste pré-audit jusqu'au retour utilisateur.


## Sous-lot actif — combat-visibility-chargebar-polish-v2

Base :

`f0cda9e5b68d9f4208e76ee43de435cfe6281f59`

Checkpoint départ :

`checkpoint/lab-start-combat-visibility-chargebar-polish-v2-2026-09-24`

Branche :

`work/lab-combat-visibility-chargebar-polish-v2-2026-09-24`

Objectif :

- éviter que les créatures sortent visuellement de l'arène à longue portée ;
- réduire légèrement leur taille générale à l'écran ;
- permettre au Render Adapter de distance d'ajuster aussi légèrement le scale visuel selon Courte / Moyenne / Longue, sans modifier le scale métier de l'acteur ;
- déplacer les réglages de laboratoire et le choix de la créature à déplacer hors de la zone principale de combat ;
- garder l'interface principale proche du rendu réel joueur ;
- afficher une barre de charge principale sous le nom de la créature qui lance une capacité ;
- cette barre doit suivre exclusivement la progression fournie par Combat Runtime ;
- au clic Boule de feu : barre 0 -> 100 % pendant la préparation, puis disparition/reset au release ;
- même principe pour une réaction de Braisombre.

Propriétaires autorisés :

- `DOM Distance Presenter` : position et scale de scène selon distance ;
- `Demo UI` : emplacement des contrôles de test et affichage de progression ;
- `Demo CSS/HTML` : composition visuelle ;
- `Combat Runtime` reste source unique de progression.

Interdits :

- aucune durée de charge codée en CSS/HTML ;
- aucune seconde barre avec sa propre horloge ;
- aucune modification du calcul de coût/portée ;
- aucun déplacement simultané automatique des deux combattants ;
- aucun changement dans Animation Core pour compenser un problème de layout ;
- aucun changement GenSrpG principal.

Tests :

- long reste dans les bornes visuelles ;
- seul le combattant déplacé change position/scale ;
- scale court > moyen > long de façon légère et déclarative ;
- aucun contrôle de test principal superposé à l'arène ;
- barre de charge principale présente sous chaque nom ;
- barre alimentée par `progress.chargeProgress` / réaction runtime ;
- reset de la barre après release/résolution/reset ;
- CI et sentinelles existantes vertes.

Critère de fin :

pré-audit GREEN technique + test smartphone utilisateur.


## Résultat technique — combat-visibility-chargebar-polish-v2

Corrections présentes :

- taille visuelle générale légèrement réduite ;
- positions de longue portée bornées entre 14 % et 86 % du centre de l'arène ;
- projection visuelle distance centralisée dans `DOM Distance Presenter` ;
- scale de scène : Courte 1,00 / Moyenne 0,96 / Longue 0,90 ;
- seul le combattant qui paie le déplacement change de position et de scale ;
- positions reset : joueur 23 % / adversaire 77 % ;
- sélecteur de créature à déplacer sorti de l'interface principale ;
- reset sorti de l'interface principale ;
- ces contrôles sont regroupés plus bas dans `Réglages du test` ;
- arène, énergie, déplacement et capacités restent dans l'écran principal ;
- nouvelle barre de charge principale sous le nom de Maraileron ;
- nouvelle barre de réaction principale sous le nom de Braisombre ;
- ces barres consomment uniquement `Combat Runtime progress` ;
- aucune horloge CSS ou UI parallèle n'a été créée ;
- la barre Maraileron se remplit pendant la préparation puis se remet à zéro au release ;
- la barre Braisombre reflète la préparation de la réaction ;
- reset/résolution nettoient toutes les barres ;
- Boule de feu réglée à 2000 ms de préparation pour le test demandé.

Tests ajoutés / renforcés :

- long reste dans les bornes de scène ;
- scale court > moyen > long avec amplitude légère ;
- combattant stationnaire conserve position et scale ;
- réglages de test situés après le dock principal ;
- barres principales sous les noms présentes ;
- raccord `progress.chargeProgress` et `progress.reaction.progress` vérifié ;
- CSS n'invente aucune distance partagée ;
- CI complète verte.

HEAD fonctionnel avant documentation finale :

`b91954b10a146007ae862740aea57fc4e9a61eed`

CI :

- run : `36064955000`
- conclusion : SUCCESS

Checkpoint pré-audit GREEN du sous-lot :

`checkpoint/lab-combat-visibility-chargebar-polish-v2-preaudit-green-2026-09-24`

Branche de prévisualisation :

`preview/lab-combat-visibility-chargebar-polish-v2-2026-09-24`

SHA technique documenté :

`8e266cf2f146d3c5d2e63614e4648147e9b21ee6`

CI :

- run : `36065018526`
- conclusion : SUCCESS

Validation restante :

- smartphone : vérifier que les créatures ne sortent plus en Longue ;
- vérifier que la réduction de taille reste légère ;
- vérifier le rendu du scale Courte / Moyenne / Longue ;
- vérifier que les réglages de test plus bas donnent une interface principale crédible ;
- lancer Boule de feu et observer la barre sous Maraileron pendant 2 s puis le projectile ;
- lancer une réaction et observer la barre sous Braisombre.

Le sous-lot reste pré-audit jusqu'au retour utilisateur.


## Sous-lot actif — player-distance-hpbar-polish-v2

Base :

`fefab76a531d07a47d863ce6e6989750f939b869`

Checkpoint départ :

`checkpoint/lab-start-player-distance-hpbar-polish-v2-2026-09-24`

Branche :

`work/lab-player-distance-hpbar-polish-v2-2026-09-24`

Retour utilisateur ciblé :

- le déplacement du joueur doit être sans ambiguïté :
  - vers Courte = rapprochement visuel vers le centre ;
  - vers Longue = éloignement visuel vers l'extérieur ;
- le rapprochement joueur doit aller légèrement plus vers le centre ;
- l'éloignement doit rester assez contenu pour que le bandeau nom / PV / charge ne sorte pas de l'arène ;
- ajouter une barre de PV sous le nom des deux créatures ;
- la barre de PV doit provenir du Combat State et non d'une valeur décorative du HTML.

Choix d'architecture :

- `DOM Distance Presenter` n'infère plus la position depuis la position courante de l'adversaire ;
- il applique un delta signé à partir de la transition sémantique `from -> to` :
  - côté joueur : distance plus courte => x augmente ; distance plus longue => x diminue ;
  - côté adversaire : inverse ;
- la projection reste bornée dans l'arène ;
- le scale visuel continue d'être piloté par la distance cible ;
- `Combat State` devient propriétaire de `hp / maxHp` ;
- Demo UI ne fait qu'afficher le snapshot HP.

Tests prévus :

- joueur Moyenne -> Courte se déplace vers le centre ;
- joueur Moyenne -> Longue se déplace vers l'extérieur ;
- adversaire conserve la convention symétrique ;
- seul le combattant déplacé change de position/scale ;
- bornes de scène respectées ;
- HP initial normalisé depuis les données ;
- HP borné entre 0 et maxHp ;
- barres PV présentes sous le nom ;
- UI alimentée par `state.fighters[id].hp/maxHp` ;
- CI et sentinelles existantes vertes.


## Résultat technique — player-distance-hpbar-polish-v2

Corrections :

- le déplacement visuel n'est plus recalculé relativement à la position de l'autre combattant ;
- il dérive directement de la transition sémantique `from -> to` ;
- joueur Moyenne -> Courte : déplacement vers le centre ;
- joueur Moyenne -> Longue : déplacement vers l'extérieur ;
- adversaire : convention symétrique ;
- pas de déplacement du combattant stationnaire ;
- bornes renforcées : 20 % / 80 % ;
- reset visuel : joueur 28 % / adversaire 72 % ;
- pas visuel : 10 % de largeur d'arène par palier ;
- scale scène conservé : Courte 1,00 / Moyenne 0,96 / Longue 0,90 ;
- `Combat State` porte maintenant `hp / maxHp` ;
- données test : 100 / 100 PV pour les deux créatures ;
- `withFighterHp()` borne les PV entre 0 et maxHp ;
- Runtime inclut HP dans son signal d'état ;
- barre PV ajoutée sous le nom de chaque créature, avant la barre de charge ;
- la barre PV lit uniquement le snapshot `state.fighters[id]` ;
- aucun système de dégâts n'a été inventé dans ce lot.

Tests :

- direction joueur Courte/Longue explicitement protégée ;
- transition deux bandes protégée ;
- symétrie adversaire protégée ;
- bornes de scène protégées ;
- HP initial, max et clamp protégés ;
- barres PV et raccord UI état -> PV protégés ;
- CI complète verte.

HEAD fonctionnel avant documentation finale :

`fcee96f341a869432904d727f25c70447a5445a4`

CI :

- run : `36066616228`
- conclusion : SUCCESS

Checkpoint pré-audit GREEN du sous-lot :

`checkpoint/lab-player-distance-hpbar-polish-v2-preaudit-green-2026-09-24`

Branche de prévisualisation :

`preview/lab-player-distance-hpbar-polish-v2-2026-09-24`

SHA technique documenté avant synchronisation finale :

`b8aacc6b9cfa05bb0397b1d4b71f8f4d72f17f76`

CI :

- run : `36066676259`
- conclusion : SUCCESS

Validation restante :

- smartphone : confirmer que Courte rapproche bien Maraileron vers le centre ;
- confirmer que Longue l'éloigne sans faire sortir son bandeau ;
- vérifier lisibilité Nom -> PV -> Charge ;
- confirmer que la nouvelle marge de scène est suffisante.

Le sous-lot reste pré-audit jusqu'au retour utilisateur.


## Sous-lot actif — distance-z-hp-resolution-v2

Base :

`987bb0f523bed310753763a5f6f67c681396b524`

Checkpoint départ :

`checkpoint/lab-start-distance-z-hp-resolution-v2-2026-09-24`

Branche :

`work/lab-distance-z-hp-resolution-v2-2026-09-24`

Objectif :

1. corriger définitivement la perception Courte/Moyenne/Longue du joueur ;
2. garantir que le joueur passe visuellement devant l'adversaire lorsque leurs silhouettes se chevauchent ;
3. raccorder les dégâts déjà portés par les capacités aux PV du Combat State ;
4. ne démarrer le lot Objets / Rappel / Invocation / Stun qu'après GREEN technique de ces trois corrections.

Diagnostic / choix :

- la distance logique est relative entre les deux combattants ; une projection incrémentale du seul acteur peut dériver si l'autre a déjà bougé ;
- le Render Adapter recalculera donc la position cible du combattant mobile à partir de la position du combattant stationnaire + une séparation explicite par bande ;
- convention visuelle :
  - Courte = séparation minimale ;
  - Moyenne = séparation intermédiaire ;
  - Longue = séparation maximale ;
- le joueur reste à gauche et l'adversaire à droite ;
- `player z-index > opponent z-index` appartient au layout/rendering, pas aux règles de combat ;
- les dégâts sont déjà définis dans `skill.effect.damage` et les événements `hit` existent ; le raccord manquant est la mutation HP dans `Action Resolver` ;
- `resolveSkillCompletion` reste l'unique propriétaire de l'application du résultat sémantique sur le Combat State.

Interdits :

- aucun correctif de direction dans les boutons UI ;
- aucun échange de labels Courte/Longue ;
- aucun calcul de dégâts dans le Presenter ou l'UI ;
- aucune animation utilisée comme source de dégâts ;
- aucun deuxième état HP ;
- aucun ajout Objets/Rappel/Invocation avant CI GREEN de ce lot.

Tests :

- joueur à gauche : Courte plus proche du centre que Moyenne, Moyenne plus proche que Longue ;
- adversaire symétrique ;
- seul le combattant mobile change ;
- relation de séparation réelle Courte < Moyenne < Longue ;
- z-index joueur > adversaire ;
- hit retire `skill.effect.damage` à la cible ;
- reflected retire les dégâts à l'attaquant ;
- blocked / immune / countered ne retirent pas de PV ;
- PV clampés à zéro ;
- preview de compétence ne doit pas muter l'état de session ;
- completion live doit réellement committer les PV dans Combat Session.


## Résultat technique — distance-z-hp-resolution-v2

Corrections validées techniquement :

- la projection incrémentale précédente a été supprimée ;
- position cible calculée depuis le combattant stationnaire ;
- séparations explicites : Courte 0,30 / Moyenne 0,44 / Longue 0,56 ;
- joueur : Courte vers le centre, Longue vers l'extérieur ;
- adversaire : comportement symétrique ;
- un seul combattant bouge visuellement ;
- positions canonisées pour éviter les dérives flottantes ;
- bornes d'arène conservées ;
- joueur `z-index: 4`, adversaire `z-index: 3` ;
- `Action Resolver` applique désormais `skill.effect.damage` aux PV ;
- hit : cible perd les PV ;
- reflected : attaquant perd les PV ;
- blocked / immune / countered : aucun dégât de l'attaque annulée ;
- `Combat Session.completeSkill()` commit les PV lors d'une résolution live ;
- les barres PV existantes reçoivent donc maintenant l'état réellement modifié.

Sentinelles :

- Courte < Moyenne < Longue en séparation réelle ;
- symétrie adversaire ;
- seul le combattant mobile change position/scale ;
- joueur au-dessus de l'adversaire ;
- dégâts hit ;
- dégâts reflected ;
- immunité / contre sans dégâts ;
- clamp PV à zéro ;
- preview sans mutation de session ;
- completion live commit HP.

HEAD fonctionnel avant documentation :

`d87cbe84ceec5bfb3a1f4756e39adf8db56a857b`

CI :

- run : `36067840558`
- conclusion : SUCCESS

Checkpoint pré-audit GREEN :

`checkpoint/lab-distance-z-hp-resolution-v2-preaudit-green-2026-09-24`

Branche de prévisualisation :

`preview/lab-distance-z-hp-resolution-v2-2026-09-24`

SHA technique :

`a02d8560a655b82adaf984eccee4b5d146b2ae02`

CI :

- run : `36067913906`
- conclusion : SUCCESS

Ce lot peut servir de base au chantier suivant Objets / Rappel / Invocation / interruption par Stun.


## Correctif ciblé — distance-anchor-fix — GREEN technique

Base :

`0df6d3bcfc94cf11abf05824a273b91c6287756a`

Checkpoint départ :

`checkpoint/lab-start-distance-anchor-fix-2026-09-25`

Décision :

La projection relative au combattant stationnaire est supprimée pour l'affichage des bandes de distance.

Le Render Adapter possède désormais des ancres explicites par côté et par bande :

- joueur : Longue 18 % / Moyenne 28 % / Courte 42 % ;
- adversaire : Courte 58 % / Moyenne 72 % / Longue 82 % ;
- scale : Courte 1,00 / Moyenne 0,96 / Longue 0,90.

Un déplacement ne modifie toujours que le combattant qui agit.

Cette projection est volontairement indépendante de l'état visuel précédent : cliquer Longue donne toujours l'ancre Longue du joueur, cliquer Courte donne toujours l'ancre Courte.

Tests :

- ordre joueur `Longue < Moyenne < Courte` ;
- ordre adversaire symétrique ;
- combattant stationnaire inchangé ;
- reset Moyenne ;
- sentinelle d'architecture adaptée.

HEAD technique :

`d8bf6d1c30a8e43910ec44c64d8a990fae76480f`

CI :

- run : `36070381590`
- conclusion : SUCCESS


## Chantier actif — combat-commands-evasion-v3

Base GREEN :

`6556827221cd79b9401a27ae2b01ec5cf391b4b4`

Checkpoint départ :

`checkpoint/lab-start-combat-commands-evasion-v3-2026-09-25`

Branche :

`work/lab-combat-commands-evasion-v3-2026-09-25`

Objectifs :

1. verrouiller la règle d'impact :
   - aucun dégât au clic ;
   - aucun dégât pendant la préparation ;
   - aucun dégât au release tant que la cible n'est pas touchée ;
   - dégâts uniquement à `impactAtMs` ;
2. rendre le mode d'approche indépendant de la forme de compétence :
   - `none` ;
   - `ground` ;
   - `aerial` ;
   - `teleport` ;
3. préparer les esquives en fonction de la forme et/ou du mode d'approche ;
4. permettre plus tard à une attaque Stun qui touche avant le release d'interrompre une action en charge ;
5. ajouter ensuite les commandes de combat :
   - Objet ;
   - Rappel ;
   - Invocation ;
   avec coût énergie + préparation + interruption possible.

Architecture :

- `form` décrit ce qui touche : contact / projectile / beam / area / etc. ;
- `approachMode` décrit comment l'action atteint sa cible : none / ground / aerial / teleport ;
- `travelMs` reste l'autorité sur le temps release -> impact ;
- `Combat Runtime` reste l'unique horloge ;
- `Action Resolver` reste l'unique propriétaire des dégâts à l'impact ;
- l'UI ne déduit jamais si une esquive ou interruption réussit.

Exemples :

- Boule de feu = projectile + none ;
- Griffe = contact + ground ;
- Plongeon = contact + aerial ;
- Frappe éclair = contact + teleport.

Règle temporelle :

`préparation -> release -> trajet/approche -> impact -> dégâts -> récupération`

Une esquive doit être prête au plus tard avant `impactAtMs`.

Une attaque qui produit un Stun n'interrompt une charge que si son propre impact arrive avant le release de l'action ciblée.

Tests obligatoires :

- projectile : HP inchangés à release, changés à impact ;
- contact : HP inchangés juste avant impact, changés à impact ;
- approche aerial/teleport normalisée par contrat ;
- aucune confusion entre `form` et `approachMode` ;
- esquive calculée contre forme et/ou approche ;
- aucun calcul de dégâts dans UI/Presenter/FX ;
- avant ajout des commandes Objet/Rappel/Invocation, CI GREEN de ce socle.


## Résultat intermédiaire — impact-evasion-foundation-v3

Socle validé techniquement :

- `SkillDefinition` possède maintenant `approachMode` ;
- valeurs autorisées : none / ground / aerial / teleport ;
- `form` et `approachMode` restent deux axes indépendants ;
- réactions : `evadeForms` et `evadeApproaches` ;
- nouveau résultat sémantique : `evaded` ;
- Boule de feu explicitement `projectile + none` ;
- Griffe explicitement `contact + ground` ;
- prototype `Plongeon aérien` ;
- prototype `Frappe téléportée` ;
- prototype `Esquive` ;
- release et impact exposent le mode d'approche ;
- dégâts live verrouillés à `impactAtMs`.

Sentinelles temporelles :

- projectile : HP inchangés à 1999 ms ;
- release à 2000 ms : HP toujours inchangés ;
- 2699 ms : HP toujours inchangés ;
- impact 2700 ms : dégâts appliqués ;
- contact : HP inchangés juste avant l'impact ;
- contact : dégâts appliqués à l'instant impact ;
- une esquive lente peut réussir contre une approche aérienne longue et échouer contre une téléportation courte.

HEAD technique avant documentation :

`baeb98bacf813b32e92edff7e01da9b55dcefd0e`

CI :

- run : `36070860128`
- conclusion : SUCCESS

Le lot suivant peut maintenant construire Objet / Rappel / Invocation / Stun sur cette chronologie sans modifier l'autorité des dégâts.


## Sous-lot actif — combat-commands-stun-v3

Base :

`f204b6193e1addb46d6787a28b9c5911a8af53ba`

Checkpoint départ :

`checkpoint/lab-start-combat-commands-stun-v3-2026-09-25`

Branche :

`work/lab-combat-commands-stun-v3-2026-09-25`

Objectif :

- ajouter trois commandes de combat séparées des compétences :
  - Objet ;
  - Rappel ;
  - Invocation ;
- chaque commande possède coût énergie, préparation, récupération et interruptibilité configurables ;
- partager le même Combat Runtime de charge que les compétences ;
- permettre à un impact sémantique de type Stun d'interrompre une action encore en préparation ;
- ne jamais interrompre une action déjà release ;
- conserver le Stun de validation dans les outils de test, pas dans l'interface joueur principale.

Propriétaires :

- `CombatCommandDefinition` : contrat des commandes ;
- `Command Resolver` : coût, préparation et résultat de commande ;
- `Combat Session` : commit de l'état ;
- `Combat Runtime` : progression et interruption de la charge ;
- `Action Resolver` : produit `charge-interrupt` uniquement lorsqu'une compétence Stun touche réellement ;
- Demo UI : boutons et lecture de progression uniquement.

Données laboratoire :

- Objet : 1 énergie, 0,7 s de charge, potion test +20 PV ;
- Rappel : 2 énergies, 1,4 s de charge ;
- Invocation : 3 énergies, 2,2 s de charge ;
- Impact étourdissant : projectile, 0,5 s de préparation + 0,35 s de trajet, 5 dégâts, effet Stun.

Invariants :

- l'énergie d'une commande est dépensée au démarrage ;
- l'effet de la commande n'est appliqué qu'à sa completion ;
- toute commande est interruptible pendant sa préparation sauf configuration contraire ;
- un Stun n'existe comme interruption qu'après son propre impact ;
- `interruptActive()` refuse l'interruption si la cible n'est pas l'acteur actif, si l'action n'est pas interruptible ou si le release est déjà atteint ;
- Objet/Rappel/Invocation ne sont jamais modélisés comme de fausses compétences.

Tests exigés :

- contrat des trois commandes ;
- énergie insuffisante ;
- potion soigne uniquement à completion ;
- Rappel/Invocation produisent leurs événements sémantiques ;
- charge commandée via Combat Runtime ;
- interruption avant release ;
- refus après release ;
- `charge-interrupt` émis à l'impact du Stun, pas au start/release ;
- structure CI exige les nouveaux contrats/resolvers/données/tests ;
- UI principale expose Objet/Rappel/Invocation ;
- outil Stun de validation uniquement dans Réglages du test.


## Résultat technique — combat-commands-stun-v3

Implémentation présente :

- contrat `CombatCommandDefinition` séparé du contrat de compétence ;
- types : Item / Rappel / Invocation ;
- `Command Resolver` indépendant de l'UI et du renderer ;
- commandes partageant le Combat Runtime de charge ;
- coût énergie configurable ;
- préparation configurable ;
- récupération configurable ;
- interruptibilité pendant la préparation configurable ;
- Item laboratoire : +20 PV uniquement à completion ;
- Rappel laboratoire : événement sémantique de completion ;
- Invocation laboratoire : événement sémantique avec `summonCreatureId` ;
- boutons Objet / Rappel / Invocation visibles dans l'interface principale ;
- progression de commande raccordée à la barre de charge principale ;
- Stun prototype : 500 ms préparation + 350 ms trajet ;
- `charge-interrupt` produit uniquement à l'impact 850 ms ;
- Runtime refuse l'interruption si le release de la cible est déjà atteint ;
- contrôle `Simuler impact Stun` placé uniquement dans Réglages du test ;
- fichiers V3 rendus obligatoires par la sentinelle de structure.

Frontières conservées :

- UI ne calcule ni coût, ni durée, ni interruption ;
- Command Resolver ne dépend ni de l'animation ni du DOM ;
- Action Resolver décide si un Stun a réellement touché ;
- Combat Runtime décide si l'action active est encore interruptible ;
- Rappel/Invocation ne sont pas de fausses compétences ;
- le vrai changement de roster/asset lors d'un Rappel/Invocation reste hors de ce lot.

Tests ajoutés :

- contrat Item/Rappel/Invocation ;
- coût énergie ;
- soin uniquement à completion ;
- événements Rappel/Invocation ;
- progression runtime d'une commande ;
- interruption avant release ;
- refus après release ;
- Stun : interruption émise exactement à l'impact ;
- résolution sémantique Stun -> interruption de la commande en charge ;
- UI principale commandes / panneau test Stun séparés ;
- absence de valeurs de timing de commande codées dans l'UI.

HEAD fonctionnel avant documentation finale :

`2da10b2960449368d59875aa7c8a242dd69fa9a1`

CI de ce HEAD :

- run : `36072367866`
- conclusion : SUCCESS

Checkpoint GREEN :

`checkpoint/lab-combat-commands-stun-v3-green-2026-09-25`

Branche de prévisualisation :

`preview/lab-combat-commands-stun-v3-2026-09-25`

SHA GREEN avant synchronisation finale du présent document :

`c99f9010df2389dce17f46ac7a713cb97b5902ab`

CI :

- run : `36072510231`
- conclusion : SUCCESS

Checkpoint GREEN prévu :

`checkpoint/lab-player-ui-ko-special-moves-v5-green-2026-09-25`

Branche de prévisualisation :

`preview/lab-player-ui-ko-special-moves-v5-2026-09-25`

SHA technique avant synchronisation finale :

`84220f111c37feb666641e6b65706606896d83e7`

CI :

- run : `36102503071`
- conclusion : SUCCESS

Validation utilisateur restante :

- smartphone : visibilité des trois boutons tactiques ;
- vérifier les coûts et barres de charge ;
- Objet doit soigner uniquement à la fin de sa charge ;
- Rappel/Invocation doivent terminer leur charge et produire le journal ;
- pendant une charge Rappel/Invocation, `Simuler impact Stun` doit l'annuler ;
- après release, la même interruption doit être refusée ;
- confirmer le rythme avant d'engager le vrai roster de réserve.


## Chantier actif — player-ui-roster-v4

Base GREEN :

`6e9227a6b3e24519cba00782d7653cb215b74b63`

Checkpoint départ :

`checkpoint/lab-start-player-ui-roster-v4-2026-09-25`

Branche :

`work/lab-player-ui-roster-v4-2026-09-25`

Objectif utilisateur :

- remplacer la démo laboratoire par une vue de partie propre ;
- ne laisser à l'écran que les contrôles du joueur ;
- regrouper les capacités et actions dans des menus déroulants compacts ;
- retirer Réglages du test, simulateur Stun, contrôles Idle/Hit/KO/import/intensité ;
- créer deux équipes de deux créatures :
  - joueur : Marai + Drakon ;
  - adversaire : Drakon + Marai ;
- afficher la réserve des deux équipes ;
- rendre Rappel / Invocation réellement testables :
  - Rappel range la créature active dans la réserve ;
  - Invocation fait entrer la créature de réserve sélectionnée ;
  - PV / énergie de chaque membre sont conservés entre les changements ;
  - le visuel et le profil changent réellement dans l'arène ;
- conserver coût énergie + charge + interruption des commandes déjà validés.

Architecture / propriétaires :

- `Roster Session` : équipe, membre actif, réserve, snapshots persistants de chaque membre ;
- `Combat Session` : état des deux slots actuellement engagés ;
- `Roster Session` est le seul propriétaire du swap membre <-> slot combat ;
- `Demo Visual Controller` expose uniquement un changement de créature d'un slot ;
- `Combat Test UI` déclenche les commandes et affiche le roster, sans muter directement les stats ;
- `Combat Runtime` conserve l'autorité du timing Rappel/Invocation.

Modèle de scène :

- slots combat fixes : `player` et `opponent` ;
- membres roster uniques :
  - `player-marai`, `player-drakon` ;
  - `opponent-drakon`, `opponent-marai` ;
- les données espèce Maraileron/Braisombre sont clonées vers le slot combat actif au moment de l'invocation ;
- à un Rappel, le snapshot du slot est sauvegardé dans le membre avant de vider le slot ;
- à une Invocation, le snapshot du membre sélectionné devient le nouveau fighter du slot.

UI autorisée :

- arène ;
- bandeaux Nom / PV / Charge ;
- réserve joueur et réserve adversaire ;
- énergie joueur ;
- déplacement Courte/Moyenne/Longue ;
- menu Capacités ;
- menu Objets ;
- menu Équipe (Rappel / Invocation) ;
- statut court de combat.

UI supprimée :

- Réglages du test ;
- simulateur Stun ;
- Outils visuels laboratoire ;
- contrôle manuel de l'adversaire ;
- journal technique détaillé ;
- sélecteur de créature déplacée ;
- boutons Idle/Attaque/Hit/KO/Stop ;
- import fichiers/intensité.

Tests :

- roster 2v2 initial correct ;
- Rappel sauvegarde HP/énergie et vide le slot joueur ;
- Invocation restaure le membre choisi et ses stats ;
- swap visuel utilise la vue player/opponent correcte ;
- adversaire reste non contrôlable depuis l'UI ;
- menus joueur présents ;
- aucun contrôle laboratoire restant dans le HTML ;
- capacités ne sont plus toutes affichées simultanément ;
- commands conservent leur vrai runtime de charge ;
- sentinelles combat/impact/stun existantes restent vertes.

Hors périmètre :

- IA adversaire ;
- choix automatisé de réaction adverse ;
- KO avec remplacement forcé ;
- animations spécifiques de rappel/invocation ;
- roster GenSrpG réel ;
- modification du dépôt Zombicide-40k.

Critère de fin :

CI verte + checkpoint GREEN + preview smartphone permettant de jouer Marai/Drakon contre Drakon/Marai avec Rappel/Invocation réels.


## Résultat technique — player-ui-roster-v4

Implémentation présente :

- vue laboratoire remplacée par une vue de partie propre ;
- aucun Réglages du test / simulateur Stun / Idle-Hit-KO / import / intensité dans l'écran utilisateur ;
- seuls les contrôles joueur restent visibles ;
- menus déroulants :
  - Capacités ;
  - Objets ;
  - Équipe ;
- réserve joueur visible ;
- réserve adverse visible mais non contrôlable ;
- roster 2v2 :
  - joueur : Marai + Drakon ;
  - adversaire : Drakon + Marai ;
- nouveau `Roster Session` propriétaire unique de actif/réserve ;
- slots combat stables : `player` / `opponent` ;
- `Combat Session.replaceFighter()` remplace proprement le fighter d'un slot ;
- chaque membre conserve son snapshot PV/énergie ;
- Rappel sauvegarde le membre actif puis vide le slot visuel joueur ;
- Invocation utilise le membre de réserve sélectionné et remplace réellement :
  - stats du slot ;
  - asset ;
  - profil ;
  - nom affiché ;
- le membre rappelé redevient ensuite disponible en réserve ;
- le joueur peut sélectionner sa réserve via les cartes de réserve ;
- l'adversaire ne possède aucun bouton d'action ;
- coût énergie + charge + interruption des commandes conservés ;
- la fausse cible `reserve-creature-test` a été supprimée : la cible d'invocation appartient maintenant au Roster Session ;
- listener de réserve délégué sur un seul conteneur pour éviter les accumulations lors des rerenders.

Frontières conservées :

- UI ne copie aucune stat de membre ;
- Roster Session ne connaît ni DOM ni animation ;
- Visual Controller change seulement le visuel du slot demandé ;
- Combat Runtime reste l'autorité temporelle Rappel/Invocation ;
- Command Resolver reste propriétaire coût/charge/completion ;
- Combat Session reste propriétaire des fighters actuellement engagés.

Tests ajoutés / réécrits :

- roster initial Marai/Drakon vs Drakon/Marai ;
- un reserve par équipe au départ ;
- Rappel conserve HP/énergie ;
- Invocation sélectionnée remplace le slot joueur ;
- réinvocation d'un membre restaure son snapshot ;
- opérations joueur ne mutent pas l'adversaire ;
- command-complete recall/summon délègue au Roster Session ;
- structure exige core/data/tests roster ;
- aucun contrôle laboratoire restant dans le HTML ;
- trois menus déroulants présents ;
- aucun contrôle direct adversaire ;
- vrai raccord `Roster -> Combat slot -> visuel` protégé ;
- sentinelles Animation / Distance / Impact / Commands existantes conservées.

Dernier HEAD fonctionnel avant documentation de clôture :

`34e80fe3240a4b07c23bd48ebec38bacc9931b9e`

CI de ce HEAD :

- run : `36078895649`
- conclusion : SUCCESS

Checkpoint GREEN V4 :

`checkpoint/lab-player-ui-roster-v4-green-2026-09-25`

Branche de prévisualisation :

`preview/lab-player-ui-roster-v4-2026-09-25`

SHA GREEN avant synchronisation finale du présent document :

`1a18c110614a3631d97f6e42ccf266d69163deb1`

CI :

- run : `36078999667`
- conclusion : SUCCESS

Validation utilisateur restante :

- smartphone : vérifier lisibilité globale sans panneaux laboratoire ;
- ouvrir/fermer les trois menus ;
- vérifier que les capacités ne prennent plus tout l'écran ;
- sélectionner Drakon en réserve ;
- lancer Rappel et attendre la fin de charge ;
- vérifier disparition de Marai ;
- lancer Invocation et attendre la fin de charge ;
- vérifier entrée réelle de Drakon avec son visuel ;
- rappeler Drakon puis réinvoquer Marai ;
- vérifier persistance des PV/énergie ;
- vérifier que la réserve adverse reste seulement informative.


## Chantier actif — player-ui-ko-special-moves-v5

Base GREEN :

`a09ea4d5b60e6bad3881f2b2e83e2ce880a3e648`

Checkpoint départ :

`checkpoint/lab-start-player-ui-ko-special-moves-v5-2026-09-25`

Branche :

`work/lab-player-ui-ko-special-moves-v5-2026-09-25`

Objectifs :

- remplacer le menu déroulant Capacités par des boutons directs, adaptés à un jeu de réflexe ;
- conserver Objets / Équipe compacts si nécessaire, mais ne pas cacher les attaques principales ;
- augmenter légèrement la hauteur de l'arène de combat ;
- lorsqu'un adversaire tombe à 0 PV :
  - sauvegarder son snapshot roster ;
  - passer automatiquement au membre de réserve adverse disponible ;
  - remplacer réellement stats + visuel + nom du slot adversaire ;
  - ne donner aucun contrôle joueur sur ce choix ;
- ajouter deux mouvements visuels spécialisés :
  - `teleport-attack` : disparition -> réapparition sur la cible -> disparition -> retour au point de départ ;
  - `aerial-attack` : montée -> disparition -> piqué sur la cible -> retour ;
- ces mouvements sont déclenchés depuis `approachMode`, sans changer les règles de dégâts ;
- les dégâts restent appliqués uniquement par Combat Rules au timestamp d'impact ;
- l'animation peut finir après l'impact sans retarder artificiellement les dégâts.

Propriétaires :

- UI : composition des boutons uniquement ;
- Roster Session : remplacement automatique après KO ;
- Combat Session : PV et slot engagé ;
- Visual Controller : remplacement asset/profil et lecture du mouvement spécialisé ;
- Animation Core : séquence visuelle teleport/aerial ;
- Combat Runtime / Action Resolver : timing release/impact/dégâts inchangé.

Interdits :

- aucun KO géré uniquement par un if DOM ;
- aucun swap adverse direct dans l'UI sans passer par Roster Session ;
- aucun dégât décidé par la fin de l'animation ;
- aucune duplication d'horloge pour teleport/aerial ;
- aucun déplacement visuel spécial codé dans un bouton ;
- aucun retour des anciens outils laboratoire.

Tests :

- capacités principales visibles sans ouvrir un menu ;
- arène plus haute sur mobile ;
- KO adverse déclenche remplacement automatique par la réserve ;
- snapshot du membre KO conservé ;
- nouveau membre adverse garde son propre snapshot ;
- aucun bouton de réserve adverse ;
- teleport : opacity 1 -> 0 -> réapparition cible -> retour ;
- aerial : montée -> disparition -> piqué -> retour ;
- plans finissent sur état stable ;
- impact/dégâts restent pilotés par Combat Runtime/Resolver ;
- CI complète verte.

Critère de fin :

preview smartphone propre avec boutons directs, arène plus haute, KO adverse remplacé automatiquement, et mouvements Aérien/Téléportation visibles.


## Résultat technique — player-ui-ko-special-moves-v5

Implémentation présente :

- menu déroulant Capacités supprimé ;
- quatre capacités offensives visibles directement pour jeu de réflexe ;
- Objets et Équipe restent en menus secondaires ;
- arène augmentée à `min(54svh, 32rem)` sur grand écran, avec valeurs mobiles relevées ;
- distance conserve trois boutons Courte / Moyenne / Longue ;
- aucun retour des contrôles laboratoire.

KO adverse :

- `Roster Session.replaceKnockedOut()` est propriétaire du remplacement ;
- le membre KO conserve son snapshot PV/énergie ;
- un membre vivant de réserve est choisi automatiquement ;
- le slot `opponent` est remplacé dans Combat Session ;
- la présentation suit réellement `Hit -> KO` ;
- l'UI attend `presentation.finished` avant de remplacer l'asset adverse ;
- si aucun membre vivant ne reste, le roster retourne `team_defeated` et le slot adverse est masqué ;
- aucun contrôle joueur sur la réserve adverse.

Mouvements spéciaux :

- nouveaux événements visuels :
  - `teleport-attack` ;
  - `aerial-attack` ;
- presets dédiés dans chaque profil morphologique ;
- le Visual Controller mesure la géométrie réelle acteur/cible via `getBoundingClientRect()` ;
- il transmet uniquement les offsets visuels + `travelMs` à l'Animation Core ;
- Téléportation :
  - disparition à l'origine ;
  - apparition sur la cible exactement au temps d'impact ;
  - disparition sur cible ;
  - retour origine ;
- Aérien :
  - montée ;
  - disparition/reposition haute ;
  - piqué jusqu'à la cible exactement au temps d'impact ;
  - retour origine ;
- les dégâts restent appliqués exclusivement par Combat Rules à `impactAtMs`.

Sentinelles ajoutées / mises à jour :

- roster KO adverse -> remplacement vivant ;
- deux KO adverses -> `team_defeated` ;
- Hit -> KO expose une promesse réelle de présentation ;
- release teleport/aerial délègue au Visual Controller ;
- plan Téléportation atteint la cible à `travelMs` ;
- plan Aérien atteint la cible à `travelMs` ;
- retour de chaque plan à l'état stable ;
- capacités directes sans menu ;
- deux menus secondaires seulement ;
- arène plus haute ;
- distance toujours trois boutons ;
- géométrie spéciale sans autorité gameplay ;
- CI complète existante conservée.

HEAD technique avant synchronisation finale :

`967ca37e9be5074aed804b51c3cfb963b858b09b`

CI :

- run : `36102462561`
- conclusion : SUCCESS

Validation utilisateur restante :

- smartphone : vérifier que les quatre capacités restent immédiatement accessibles ;
- vérifier que la nouvelle hauteur d'arène améliore la lisibilité ;
- mettre Drakon adverse KO et confirmer l'entrée automatique de Marai adverse ;
- tester Frappe téléportée : disparition -> cible -> retour ;
- tester Plongeon aérien : montée -> disparition -> piqué -> retour ;
- confirmer que les dégâts arrivent au contact visuel, avant la fin du retour.

Le lot est GREEN technique, en attente de validation visuelle smartphone.


## Chantier actif — impact-mobility-ko-ui-v6

Base GREEN :

`c8ca895f64d69d8b6a4bc615e05b26a066a3fd58`

Checkpoint départ :

`checkpoint/lab-start-impact-mobility-ko-ui-v6-2026-09-25`

Branche :

`work/lab-impact-mobility-ko-ui-v6-2026-09-25`

Retour utilisateur ciblé :

- le KO adverse n'entraîne pas encore le remplacement visible attendu ;
- l'attaque aérienne doit monter nettement plus haut, jusqu'à pouvoir sortir temporairement du cadre supérieur avant de piquer ;
- l'arène peut être encore un peu plus haute ;
- les attaques corps à corps doivent utiliser un temps d'approche configurable par compétence ;
- exemples attendus :
  - Griffe : approche relativement lente, environ 1,5 s ;
  - Sprint : approche plus rapide, par exemple 0,9 s ou 0,5 s si configuré ;
- la barre de charge principale doit être plus grande et afficher :
  - nom de l'action en préparation ;
  - temps restant ;
  - progression ;
- aucun timing ne doit être dupliqué dans l'UI.

Architecture / propriétaires :

- `SkillDefinition.travelMs` reste l'autorité gameplay sur release -> impact ;
- `approachMode=ground` doit utiliser ce `travelMs` pour le déplacement visuel jusqu'à la cible ;
- `approachMode=aerial` utilise le même `travelMs` pour montée/reposition/piqué jusqu'à impact ;
- `approachMode=teleport` utilise le même `travelMs` pour disparition/réapparition à impact ;
- l'Animation Core consomme `travelMs`, il ne l'invente pas ;
- les dégâts restent appliqués uniquement par Action Resolver à `impactAtMs` ;
- `Roster Session` reste seul propriétaire du remplacement après KO ;
- le Presenter expose l'achèvement réel Hit/KO, aucune attente magique UI ;
- la Demo UI affiche nom/temps restant à partir des snapshots du Combat Runtime.

Diagnostic obligatoire KO :

- vérifier l'événement `hit` réel et son `hpAfter` ;
- vérifier la détection KO dans le Presenter ;
- vérifier l'attente de la promesse Hit -> KO ;
- vérifier `Roster Session.replaceKnockedOut("opponent")` ;
- vérifier le remplacement Combat Session + asset `opponent` ;
- corriger la première frontière fautive, pas ajouter de fallback concurrent.

Tests :

- Griffe : HP inchangés pendant les 1,5 s d'approche, dégâts à impact ;
- une compétence ground peut choisir 0,5 s / 0,9 s / 1,5 s sans changer le moteur ;
- animation ground atteint la cible à `travelMs` puis revient ;
- aérien monte au-dessus du cadre avant piqué ;
- teleport/aerial/ground utilisent la géométrie réelle cible ;
- KO adverse : Hit -> KO -> remplacement roster -> changement asset ;
- arène augmentée sans masquer le HUD ;
- barre de charge principale plus grande ;
- nom action + temps restant proviennent du Runtime ;
- sentinelles existantes intactes.

Hors périmètre :

- IA adverse complète ;
- nouveau moteur de dégâts ;
- intégration GenSrpG principal ;
- génération/modification d'images.


## Résultat technique — impact-mobility-ko-ui-v6

Corrections implémentées :

### Corps à corps configurable

- nouvel événement visuel `ground-attack` ;
- `approachMode=ground` utilise désormais le vrai `travelMs` de la compétence ;
- Griffe : `travelMs = 1500 ms` ;
- le contact visuel avec la cible se produit exactement à la fin de ces 1,5 s ;
- les dégâts restent appliqués uniquement à cet impact ;
- le retour à la position d'origine est purement visuel ;
- tests avec `travelMs = 500 / 900 / 1500 ms` démontrent que le moteur reste entièrement configurable.

### Aérien

- l'arène est mesurée au moment de l'attaque ;
- le Visual Controller calcule une translation suffisante pour faire sortir l'acteur au-dessus du cadre ;
- l'Animation Core utilise la montée la plus haute entre le preset et cette sortie réelle ;
- montée / disparition / repositionnement haut / piqué / impact / retour ;
- impact toujours aligné sur `travelMs`.

### KO

Cause renforcée :

- l'ancien contrôleur visuel redémarrait un idle après toute animation transitoire, y compris après `ko` ;
- ce comportement annulait visuellement l'état vaincu juste avant le remplacement.

Correction :

- `ko` ne redémarre plus l'idle du membre vaincu ;
- opacity KO finale = 0 ;
- Presenter dérive le KO directement de l'événement `hit` et expose `koActorId` ;
- l'UI ne déclenche le remplacement adverse que pour `koActorId === "opponent"` ;
- Roster Session reste le seul propriétaire du remplacement ;
- vrai test d'intégration ajouté :
  `damage -> hp 0 -> Hit -> KO -> presentation.finished -> replaceKnockedOut -> nouveau fighter opponent`.

### Barre de charge

Combat Runtime expose maintenant :

- `actionName` ;
- `preparationMs` ;
- `remainingPreparationMs` ;
- progression de charge.

UI :

- barre principale agrandie à `0.56rem` ;
- nom de l'action affiché au-dessus ;
- temps restant affiché en secondes ;
- aucune horloge UI, aucun `setInterval`, aucun `Date.now()` de gameplay.

### Surface de combat

- desktop/tablette : `min(59svh, 35rem)` ;
- mobile <= 680 px : `54svh` ;
- petit mobile <= 430 px : `51svh`.

Sentinelles V6 :

- timing ground configurable 0,5 / 0,9 / 1,5 s ;
- Griffe sans dégâts avant impact 2,7 s total (1,2 s charge + 1,5 s approche) ;
- ground atteint la géométrie cible exactement à `travelMs` ;
- aerial peut sortir réellement du cadre ;
- KO ne revient pas à idle ;
- KO actor identity protégée ;
- vrai flux KO/remplacement protégé en intégration ;
- nom action + temps restant fournis par Runtime ;
- barre charge et arène agrandies protégées ;
- frontières Core / UI / Renderer intactes.

CI technique avant documentation :

- run : `36117658014`
- conclusion : SUCCESS

Checkpoint GREEN technique :

`checkpoint/lab-impact-mobility-ko-ui-v6-green-2026-09-25`

Branche de prévisualisation :

`preview/lab-impact-mobility-ko-ui-v6-2026-09-25`

SHA GREEN technique avant synchronisation finale :

`24263541dfd5b73ef53c0a0e4d5b98a322fe64d9`

CI :

- run : `36117767684`
- conclusion : SUCCESS

Validation smartphone restante :

- Griffe doit prendre environ 1,5 s pour parcourir le terrain après la charge ;
- Plongeon aérien doit sortir franchement du haut du cadre avant le piqué ;
- KO adverse doit disparaître puis être remplacé par Marai adverse ;
- nom + compte à rebours de la charge doivent être immédiatement lisibles ;
- confirmer que l'arène plus haute reste confortable avec les boutons.


## Correctif actif — ko-runtime-true-path-v6

Base GREEN :

`a5da1af255ca9ccf5aeda10e402fc2c855337897`

Checkpoint départ :

`checkpoint/lab-start-ko-runtime-true-path-v6-2026-09-25`

Branche :

`work/lab-ko-runtime-true-path-v6-2026-09-25`

Retour utilisateur reproduit :

- les PV adverses atteignent bien 0 dans l'interface réelle ;
- aucune animation KO ne reste visible ;
- aucun remplacement automatique du monstre adverse n'est observé.

Diagnostic démontré :

1. `resolveSkillCompletion()` ne renvoie pas `actionType: "skill"`, alors que `resolveCommandCompletion()` renvoie explicitement `actionType: "command"`;
2. le vrai `Combat Runtime` transmet cette résolution à l'UI ;
3. `Combat Test UI.onResolved()` branche sur `resolution.actionType === "skill"`;
4. une compétence live est donc classée à tort comme une commande, ce qui court-circuite le Presenter Hit -> KO et le raccord roster ;
5. le test d'intégration KO précédent appelait directement le Presenter et ne couvrait pas ce raccord Runtime réel ;
6. indépendamment, le DOM Actor Renderer restaure toujours l'état de base après toute animation terminée, ce qui remet l'opacité KO à 1 même si le plan KO termine à 0.

Objectif :

- réparer le contrat de résolution skill à la source ;
- protéger le vrai chemin `Combat Runtime -> onResolved -> Presenter -> KO -> Roster Session`;
- préserver visuellement l'état terminal KO jusqu'au remplacement du slot ;
- ne toucher ni aux dégâts, ni au timing d'impact, ni au choix du remplaçant.

Propriétaires autorisés :

- Action Resolver : contrat de résolution skill ;
- DOM Actor Renderer / Animation Plan : politique explicite de restauration terminale ;
- tests Runtime/UI/Renderer/KO ;
- documentation de reprise.

Interdits :

- aucun `if hp === 0` ajouté dans les boutons UI ;
- aucun second système de remplacement ;
- aucun timer KO parallèle ;
- aucun changement de dégâts ou de `impactAtMs`;
- aucun changement dans `Zombicide-40k`.

Tests exigés :

- une résolution live skill expose `actionType: "skill"`;
- le Runtime appelle la branche skill réelle à l'impact ;
- HP adverses 0 -> Presenter détecte KO -> Hit -> KO -> roster replacement ;
- un plan KO peut conserver son état final sans restauration automatique à opacity 1 ;
- les animations non terminales continuent de restaurer l'état de base ;
- sentinelles V6 complètes vertes.

Critère de fin :

CI verte + checkpoint GREEN + preview smartphone où Drakon adverse tombe KO puis est remplacé par Marai adverse.


## Résultat technique — ko-runtime-true-path-v6

Causes prouvées et corrigées :

1. `resolveSkillCompletion()` renvoie désormais explicitement :
   - `actionType: "skill"` ;
   - `skillId` ;
   ce qui permet au vrai callback `Combat Runtime -> onResolved` de prendre la branche compétence et de déclencher le Presenter Hit/KO ;

2. le test KO d'intégration ne contourne plus le Runtime :
   - démarrage de la compétence via `Combat Runtime` ;
   - attente jusqu'à `impactAtMs` ;
   - vérification de `actionType === "skill"` ;
   - HP adverse à 0 ;
   - Presenter Hit -> KO ;
   - `Roster Session.replaceKnockedOut("opponent")` ;
   - remplacement réel par Marai adverse ;

3. le contrat `AnimationPlan` possède maintenant une politique explicite `restoreBaseState` ;
   - Hit/Attaque et autres animations transitoires restaurent toujours l'état normal ;
   - KO utilise `restoreBaseState: false` ;
   - le DOM Actor Renderer applique alors réellement le dernier segment du plan au lieu de remettre opacity à 1 ;
   - l'état KO reste donc invisible jusqu'au remplacement du slot.

Sentinelles ajoutées :

- identité skill conservée par une résolution live Runtime ;
- vrai flux Runtime -> Presenter -> KO -> Roster ;
- plan KO déclaré terminal ;
- renderer conserve l'opacité et la transformation terminales du KO ;
- animations transitoires continuent de restaurer l'état de base.

CI du HEAD fonctionnel :

- run : `36119322379`
- conclusion : SUCCESS

Validation smartphone restante :

- réduire Drakon adverse à 0 PV ;
- vérifier disparition visuelle du Drakon ;
- vérifier apparition automatique de Marai adverse ;
- vérifier que le nom, les PV et le visuel correspondent au nouveau membre.


## Chantier actif — hit-impact-feedback-v7

Base GREEN :

`07665e46983a1977de8f39c4525ce4b14a343ea5`

Checkpoint de départ :

`checkpoint/lab-start-hit-impact-feedback-v7-2026-09-25`

Branche de travail :

`work/lab-hit-impact-feedback-v7-2026-09-25`

Retour utilisateur :

- le recul `hit` existe déjà ;
- il manque un feedback visuel immédiat au moment où la créature subit l'impact ;
- objectif demandé : petit clignotement / coloration rouge lisible, en attendant de futurs sprites/FX plus riches.

Objectif :

- ajouter un canal visuel `filter` au contrat `AnimationPlan` ;
- piloter le flash d'impact depuis le profil de créature, pas depuis l'UI ;
- appliquer le flash uniquement pendant l'animation `hit` puis restaurer l'apparence normale ;
- conserver KO, dégâts, timing d'impact, roster et logique de combat inchangés.

Propriétaires autorisés :

- Creature Profile : paramètres du flash `hit` ;
- Animation Core : segment `hit` avec filter ;
- Render Adapter DOM : traduction du canal filter vers Web Animations ;
- tests Animation/Renderer ;
- documentation.

Fichiers autorisés :

- `data/profiles/*.profile.json` ;
- `src/core/animation/animation-plan.js` ;
- `src/core/animation/plan-animation.js` ;
- `src/adapters/renderer/dom-keyframes.js` ;
- `src/adapters/renderer/dom-actor-renderer.js` si restauration du canal nécessaire ;
- tests unitaires correspondants ;
- documentation laboratoire.

Fonctions protégées :

- aucun changement de `Action Resolver` ;
- aucun changement de PV/dégâts ;
- aucun changement de `impactAtMs` ;
- aucun changement du KO/remplacement ;
- aucun changement de `Combat Runtime` ;
- aucun code spécifique GenSrpG/Capture.

Tests prévus :

- le plan `hit` contient un filter d'impact fourni par le profil ;
- le segment de récupération revient à `filter: none` ;
- le DOM timeline expose le filter ;
- le renderer restaure `filter: none` après une animation transitoire ;
- KO terminal reste fonctionnel ;
- CI complète verte.

Risque principal :

- laisser un filtre résiduel après Hit ou KO.

Critère de fin :

- CI verte ;
- checkpoint GREEN ;
- preview smartphone où une créature touchée affiche un flash rouge bref au moment de l'impact puis revient immédiatement à son rendu normal.


## Résultat technique — hit-impact-feedback-v7

Implémentation :

- `AnimationPlan` possède maintenant un canal visuel `filter` neutre et renderer-agnostic ;
- les profils `serpentine` et `drake` configurent le feedback `hit` via :
  - `brightness` ;
  - `saturate` ;
  - `sepia` ;
  - `hueRotateDeg` ;
- le planner `hit` applique ce filter uniquement pendant le recul d'impact ;
- le segment de récupération revient à un filter neutre ;
- le DOM Render Adapter est l'unique propriétaire de la traduction vers CSS ;
- le renderer restaure explicitement `filter: none` après les animations transitoires ;
- le comportement terminal KO reste inchangé et protégé.

Sentinelles ajoutées :

- le planner consomme les paramètres `hit.filter` du profil ;
- la timeline DOM démarre neutre, applique le flash puis revient neutre ;
- le renderer ne laisse aucun filtre résiduel après Hit ;
- le KO terminal conserve toujours son état final.

CI du HEAD fonctionnel :

- run : `36120512640`
- conclusion : SUCCESS

Validation smartphone restante :

- toucher Marai puis Drakon ;
- vérifier un flash rouge bref exactement au moment du recul `hit` ;
- vérifier que la coloration disparaît immédiatement après ;
- vérifier qu'un KO continue à disparaître puis être remplacé normalement.


## Validation utilisateur — hit-impact-feedback-v7

Retour smartphone du 2026-09-25 :

- flash d'impact validé visuellement par Sylvain ;
- KO/remplacement précédemment validé ;
- V7 peut servir de base fonctionnelle au chantier UI suivant.

## Chantier actif — fullscreen-player-ui-v8

Base GREEN :

`b97b161cc8172ece1fa902dcbbe9a840147bd8ea`

Checkpoint de départ :

`checkpoint/lab-start-fullscreen-player-ui-v8-2026-09-25`

Branche de travail :

`work/lab-fullscreen-player-ui-v8-2026-09-25`

Référence ergonomique fournie par Sylvain :

- arène presque plein écran ;
- HUD adverse fixé en haut à droite ;
- HUD joueur fixé en bas à gauche ;
- capacités principales sous forme de grosses touches de jeu directement pressables ;
- nom de capacité conservé pour le moment ;
- future compatibilité icône seule ou icône + nom ;
- boutons Objets / Équipe / déplacement intégrés dans la même UI de combat.

Objectif du lot :

- transformer uniquement la couche joueur de la démo en HUD de combat plein écran ;
- détacher les informations PV/charge des conteneurs mobiles des créatures ;
- garder les créatures et leurs déplacements dans l'arène ;
- intégrer toutes les commandes dans l'arène ;
- conserver le vrai chemin existant des compétences et commandes.

Propriétaire :

- Demo UI pour la structure, les contrôles et la projection visuelle ;
- aucun transfert d'autorité depuis Combat Runtime / Combat Session / Roster Session.

Fichiers autorisés :

- `examples/dom-demo/index.html` ;
- `examples/dom-demo/demo.css` ;
- `src/ui/combat-test-ui.js` uniquement pour projeter noms/états dans le nouveau HUD et conserver les boutons data-driven ;
- `tests/unit/demo-ui-boundary.test.mjs` ;
- documentation laboratoire.

Domaines protégés :

- `src/core/combat/**` ;
- `src/core/animation/**` ;
- `src/core/fx/**` ;
- `src/adapters/renderer/**` ;
- contrats de compétences/commandes ;
- dégâts, portée, coûts, énergie, impact, KO, remplacement roster ;
- dépôt `Zombicide-40k`.

Tests prévus :

- l'arène contient directement le HUD et les commandes joueur ;
- les quatre capacités restent directement visibles et data-driven ;
- Objets / Équipe restent accessibles dans l'arène ;
- les trois commandes de distance restent présentes ;
- PV, énergie et charge restent projetés depuis l'état/runtime ;
- noms actifs joueur/adversaire proviennent du roster, sans duplication métier ;
- aucune logique de résolution n'est ajoutée à l'UI ;
- sentinelles KO/impact/timing inchangées via CI complète.

Risques :

- masquer une commande sur petit écran ;
- gêner les interactions par superposition ;
- faire bouger le HUD avec les créatures ;
- réduire excessivement la zone de combat en portrait.

Critère de fin :

- CI verte ;
- checkpoint GREEN ;
- preview smartphone où l'arène occupe presque tout l'écran et où les capacités se jouent comme des touches directement intégrées au HUD.


## Résultat technique — fullscreen-player-ui-v8

Implémentation candidate :

- l'arène occupe maintenant le viewport du laboratoire ;
- le HUD joueur et le HUD adverse sont fixés aux bords de l'arène et ne suivent plus les déplacements des créatures ;
- les capacités principales restent générées depuis les données de compétences mais sont présentées comme quatre touches de jeu permanentes ;
- le nom reste visible aujourd'hui ; la structure CSS permet une future couche d'icônes sans changer le Runtime ;
- énergie, charge et temps restant continuent de venir du Combat Runtime ;
- Objets, Équipe et les trois distances restent intégrés dans l'arène ;
- les réserves restent visibles sous forme compacte ;
- le nom affiché du combattant actif est projeté depuis le snapshot du Roster Session ;
- aucune règle de portée, coût, dégâts, KO ou remplacement n'a été déplacée vers l'UI.

Revue du diff depuis V7 GREEN :

- `docs/LAB_CURRENT_WORK.md` ;
- `docs/LAB_ROADMAP.md` ;
- `examples/dom-demo/index.html` ;
- `examples/dom-demo/demo.css` ;
- `src/ui/combat-test-ui.js` ;
- `tests/unit/demo-ui-boundary.test.mjs`.

Aucun fichier `src/core/**`, contrat gameplay, FX ou renderer n'a été modifié.

CI du HEAD fonctionnel :

- SHA : `43b02576f799d6ddc20f3bed5b6a1d00b5b4123d` ;
- run : `36121781493` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone V8 obligatoire avant checkpoint GREEN final.

À tester sur smartphone :

1. l'arène remplit pratiquement tout l'écran ;
2. les quatre capacités ressemblent à des touches de jeu et restent immédiatement pressables ;
3. PV joueur/adversaire restent lisibles ;
4. énergie et charge restent lisibles ;
5. Courte / Moyenne / Longue restent accessibles ;
6. Objets et Équipe s'ouvrent sans masquer durablement les capacités ;
7. les créatures restent visibles et leurs attaques/KO/flash d'impact continuent à fonctionner.


## Retour smartphone V8 — compacité des capacités

Validation partielle :

- la direction plein écran est meilleure ;
- le bloc de capacités est encore trop volumineux et mange trop l'arène.

Référence ergonomique confirmée :

- dans la référence fournie, les capacités sont des touches/icônes compactes alignées ;
- le laboratoire conserve temporairement le nom de la capacité dans chaque touche ;
- les métadonnées techniques (forme, élément, charge, trajet) ne doivent plus occuper la surface principale des touches ;
- le dock de commandes doit rester compact et ancré en bas à droite, y compris sur smartphone.

Correction autorisée dans le même lot V8 non encore GREEN :

- CSS de présentation des capacités et du dock ;
- sentinelles UI de compacité ;
- aucune modification du Runtime, des règles, des données de compétence ou des handlers.

Critère visuel supplémentaire :

- quatre capacités immédiatement accessibles avec une empreinte nettement inférieure à la candidate V8 précédente ;
- davantage d'arène visible derrière et autour du dock.


## Correction ergonomique V8 — dock capacités compact

Suite au test smartphone de Sylvain :

- les touches de capacités de la première candidate V8 étaient trop grandes ;
- elles consommaient trop de surface de combat par rapport à la référence fournie.

Correction :

- quatre touches carrées conservées en permanence ;
- disposition sur une seule rangée ;
- nom de la capacité conservé ;
- métadonnées secondaires masquées sur la touche principale ;
- structure prête à recevoir ultérieurement une icône ;
- dock global réduit et maintenu en bas à droite sur mobile ;
- commandes de distance et menus secondaires compactés sans modifier leurs handlers.

Sentinelle ajoutée :

- quatre colonnes obligatoires ;
- touches `aspect-ratio: 1` ;
- métadonnées secondaires non affichées dans la touche ;
- aucun retour en grille 2x2 dans le breakpoint mobile principal.

CI :

- SHA fonctionnel : `c39345ba6c0debf51e7cb61cd84d22efddc2c705` ;
- run : `36122256673` ;
- conclusion : SUCCESS.

Statut :

- V8 toujours en validation smartphone ;
- aucun checkpoint GREEN final tant que la compacité réelle n'est pas validée par Sylvain.


## Retour smartphone V8 — hiérarchie visuelle encore trop dense

Capture smartphone analysée le 2026-09-25.

Constat :

- le problème n'est plus seulement la taille des quatre capacités ;
- trop de blocs sont visibles simultanément ;
- HUD joueur, réserves, statut, énergie, capacités, distances et menus secondaires ont encore tous leur propre surface ;
- le HUD joueur remonte trop haut parce que le dock inférieur reste trop profond ;
- la référence cible utilise au contraire des informations plates aux bords et un dock de commandes très compact.

Correction autorisée dans V8 :

- supprimer le bandeau décoratif `Combat Capture` ;
- compacter les cartes PV joueur/adversaire ;
- masquer complètement l'affichage de charge lorsqu'il est inactif et le faire apparaître uniquement pendant une préparation réelle ;
- rendre les réserves icon-only dans la vue principale ;
- supprimer le titre visuel `Capacités` ;
- placer les quatre capacités et Objets/Équipe sur la même ligne fonctionnelle ;
- garder la distance dans une ligne segmentée très compacte ;
- maintenir joueur bas-gauche et commandes bas-droite sans empilement vertical.

Domaines protégés inchangés :

- aucun Core ;
- aucun Runtime ;
- aucune règle gameplay ;
- aucun calcul de disponibilité, coût, distance ou KO dans le CSS/HTML.


## Correction ergonomique V8 — hiérarchie simplifiée après capture smartphone

Résultat du lot :

- suppression du bandeau décoratif supérieur ;
- cartes joueur/adversaire aplaties ;
- labels `JOUEUR / ADVERSAIRE` masqués pour réduire le bruit visuel ;
- charge et barre de charge masquées quand inactives ;
- barre de charge active conservée à la hauteur V6 validée de `0.56rem` ;
- réserves réduites à des portraits circulaires icon-only ;
- noms de réserve conservés en `title` / `aria-label` ;
- titre visuel `Capacités` supprimé ;
- quatre capacités conservées en touches carrées permanentes ;
- Objets / Équipe placés verticalement à droite des capacités ;
- distance réduite à une ligne segmentée compacte ;
- statut transformé en toast minimal en haut-centre ;
- HUD joueur bas-gauche et dock commandes bas-droite pour éviter l'empilement.

Revue du diff depuis la candidate précédente :

- `docs/LAB_CURRENT_WORK.md` ;
- `examples/dom-demo/index.html` ;
- `examples/dom-demo/demo.css` ;
- `src/ui/combat-test-ui.js` uniquement pour l'accessibilité des portraits de réserve ;
- `tests/unit/demo-ui-boundary.test.mjs`.

Aucun Core, Runtime, contrat gameplay, FX, renderer, dégâts, KO ou roster n'a été modifié.

Sentinelles :

- HUD simplifié sans topbar décorative ;
- charge inactive réellement absente ;
- réserves icon-only ;
- quatre capacités permanentes ;
- Objets / Équipe sur deux lignes verticales adjacentes ;
- ancienne sentinelle V6 de hauteur de charge active préservée.

CI :

- SHA : `a14f2eacb3ca1372c190caa1c49a165f31b540ab` ;
- run : `36123016098` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone toujours requise avant checkpoint GREEN V8 final.


## Sous-lot actif V8 — spatial-reserve-fix

Base technique :

`4381de6b248a3cc3d04dbe8c7adcdd2879721ad3`

Checkpoint de départ :

`checkpoint/lab-start-v8-spatial-reserve-fix-2026-09-25`

Branche :

`work/lab-v8-spatial-reserve-fix-2026-09-25`

Retour smartphone :

- l'UI générale est nettement meilleure ;
- les portraits de créatures disponibles restent partiellement masqués ;
- la projection Courte / Moyenne / Longue manque de profondeur : le Presenter ne pilote actuellement que l'axe horizontal.

Diagnostic :

1. `.reserve` est en `z-index: 11` alors que les cartes de combat sont en `z-index: 12` ; lorsqu'ils se chevauchent, les portraits passent derrière le HUD ;
2. `DomDistancePresenter` ne possède qu'un ancrage X par slot/distance ; aucun ancrage Y n'existe ;
3. les positions verticales sont actuellement figées par CSS (`bottom` joueur / `top` adversaire), donc une transition de distance ne peut pas produire la diagonale demandée.

Objectifs :

- rendre les portraits de réserve visibles au-dessus des cartes sans créer une nouvelle couche UI ;
- faire posséder les ancrages X/Y au `DomDistancePresenter` ;
- joueur :
  - longue = bas-gauche ;
  - moyenne = plus proche du centre et légèrement plus haut ;
  - courte = encore plus proche du centre et plus haut, sans coller la cible ;
- adversaire :
  - longue = haut-droite ;
  - moyenne = plus proche du centre et légèrement plus bas ;
  - courte = encore plus proche du centre et plus bas ;
- conserver l'invariant : seul le combattant qui change la distance bouge visuellement.

Propriétaires autorisés :

- Demo UI/CSS : ordre de couche et présentation des portraits ;
- `DomDistancePresenter` : ancrages visuels X/Y/scale ;
- tests du Presenter et sentinelles UI ;
- documentation.

Fichiers autorisés :

- `examples/dom-demo/demo.css` ;
- `src/adapters/renderer/dom-distance-presenter.js` ;
- `tests/unit/dom-distance-presenter.test.mjs` ;
- `tests/unit/demo-ui-boundary.test.mjs` ;
- documentation.

Domaines protégés :

- Combat State et distance sémantique ;
- coûts de déplacement ;
- Combat Runtime ;
- Action Resolver ;
- Animation Core ;
- dégâts, impact, KO et Roster Session ;
- dépôt `Zombicide-40k`.

Tests prévus :

- portraits de réserve au-dessus des cartes de combat ;
- ancrages joueur ordonnés en X : longue < moyenne < courte ;
- ancrages joueur ordonnés en Y : longue > moyenne > courte ;
- ancrages adversaire miroir en X : longue > moyenne > courte ;
- ancrages adversaire ordonnés en Y : longue < moyenne < courte ;
- déplacement d'un slot ne modifie pas l'autre ;
- reset restaure les ancrages moyens X/Y ;
- CI complète verte.

## Pré-audit futur — IA adverse

Aucun code IA dans ce sous-lot.

Briques déjà disponibles :

- `Combat Runtime.startSkill()` accepte un `actorId` ;
- `Combat Runtime.previewReaction()` et `react()` existent ;
- compétences de réaction de laboratoire déjà présentes :
  - Esquive ;
  - Bouclier miroir ;
  - Immunité feu ;
  - Riposte.

Architecture cible envisagée :

`Combat State/Session snapshot -> Opponent Decision Controller -> preview légale -> Combat Runtime / Session -> Presenter`

Le futur contrôleur IA :

- ne possédera pas une deuxième horloge de combat ;
- ne calculera pas lui-même dégâts, portée ou coûts ;
- choisira uniquement parmi des actions déjà validées par les propriétaires existants ;
- pourra d'abord gérer réactions, déplacements et choix de compétence ;
- devra être testable avec une décision déterministe/injectable avant toute notion de hasard.

Point à traiter dans le futur lot IA :

- le Runtime possède actuellement une seule action active globale, ce qui convient aux réactions via `react()`, mais le HUD de charge devra devenir actor-aware avant d'afficher proprement une charge initiée par l'adversaire.


## Résultat technique — V8 spatial-reserve-fix

Corrections :

- portraits de réserve élevés au-dessus des cartes de combat dans l'ordre des couches ;
- le `DomDistancePresenter` possède désormais des ancrages X/Y explicites en plus du scale ;
- le CSS ne possède plus l'autorité verticale sur les positions de distance ;
- les fighters utilisent un centre d'ancrage `translate(-50%, -50%)` ;
- les transitions animent maintenant `left` et `top`.

Ancrages joueur :

- longue : X 0.16 / Y 0.72 ;
- moyenne : X 0.28 / Y 0.64 ;
- courte : X 0.39 / Y 0.56.

Ancrages adversaire :

- longue : X 0.84 / Y 0.24 ;
- moyenne : X 0.72 / Y 0.32 ;
- courte : X 0.61 / Y 0.40.

Invariant conservé :

- seul le combattant qui change la distance change d'ancrage et de scale.

Sentinelles :

- ordre X/Y joueur ;
- ordre X/Y adversaire ;
- slot stationnaire inchangé ;
- reset moyen X/Y ;
- portraits de réserve au-dessus du HUD ;
- positions verticales détenues par le Presenter.

CI :

- SHA fonctionnel : `10674f96d7e2265fd0017ff9fbeb7c6365c32f13` ;
- run : `36123908044` ;
- conclusion : SUCCESS.

Pré-audit IA :

- le Runtime peut déjà lancer une compétence avec `actorId: "opponent"` ;
- `previewReaction()` / `react()` fournissent le vrai chemin de réaction ;
- les données de réaction nécessaires existent déjà ;
- trois raccords sont à généraliser dans V9 : charge actor-aware, routing Presenter actor/target, KO joueur.

Statut :

- GREEN technique ;
- validation smartphone des portraits et des trois positions requise avant checkpoint GREEN final de ce sous-lot.


## Retour smartphone V8 — perspective d'échelle inversée à corriger

Validation utilisateur :

- trajectoire diagonale joueur validée ;
- comportement adversaire pas encore testable manuellement ;
- défaut identifié : la taille actuelle suit encore l'ancienne logique `short > medium > long`, alors que la perspective écran demandée est l'inverse.

Règle visuelle cible corrigée après clarification utilisateur :

La perspective est celle de la caméra du joueur, donc les deux camps n'utilisent pas la même courbe de scale.

- joueur :
  - `long` = bas-gauche, proche de la caméra joueur = plus gros ;
  - `medium` = intermédiaire ;
  - `short` = plus près du centre et plus loin de la caméra joueur = plus petit ;
- adversaire :
  - `long` = haut-droite, le plus loin de la caméra joueur = plus petit ;
  - `medium` = intermédiaire ;
  - `short` = plus près du centre et donc plus proche de la caméra joueur = plus gros.

Courbes visuelles prévues :

- joueur : `long 1.08 -> medium 0.98 -> short 0.88` ;
- adversaire : `long 0.88 -> medium 0.98 -> short 1.08`.

Correction autorisée :

- `DomDistancePresenter` uniquement pour la projection de scale ;
- tests du Presenter ;
- documentation.

Interdits :

- aucun changement de distance sémantique ;
- aucun changement de coût de mouvement ;
- aucun changement des coordonnées X/Y validées ;
- aucun changement du Combat Runtime ou de l'IA.


## Résultat technique — perspective d'échelle V8 corrigée

Clarification utilisateur appliquée :

La perspective est évaluée depuis la caméra joueur.

Courbe joueur :

- longue : `1.08` ;
- moyenne : `0.98` ;
- courte : `0.88`.

Donc le joueur est plus gros en bas-gauche et rétrécit en allant vers le centre.

Courbe adversaire :

- longue : `0.88` ;
- moyenne : `0.98` ;
- courte : `1.08`.

Donc l'adversaire est petit très loin en haut-droite et grossit lorsqu'il se rapproche du centre / de la caméra joueur.

Implémentation :

- `SCALE_BY_DISTANCE` remplacé par `SCALE_BY_SLOT_AND_DISTANCE` ;
- les ancrages X/Y validés restent inchangés ;
- seul le scale du slot qui se déplace change ;
- aucune règle de distance, coût, runtime ou gameplay modifiée.

Sentinelle ajoutée :

- joueur : `long > medium > short` ;
- adversaire : `long < medium < short` ;
- reset moyen : `0.98` pour les deux.

CI :

- SHA fonctionnel : `55005de38860b17ada66a42b0f3b15c3b36072b7` ;
- run : `36124553487` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone du rendu de perspective toujours requise avant checkpoint GREEN final V8.


## Retour smartphone V8 — portraits de roster mal positionnés

Capture utilisateur analysée :

- positions et échelles de distance validées ;
- les portraits roster sont visibles mais flottent encore sur les coins des cartes PV ;
- l'état initial de charge affiche encore visuellement `Prêt` + une barre vide avant la première action.

Diagnostic :

- les réserves sont positionnées absolument indépendamment des cartes de combattant ;
- leur position peut donc chevaucher une carte dont la hauteur varie ;
- le HTML initial ne déclare pas explicitement `data-active="false"` sur les surfaces de charge.

Correction autorisée :

- rattacher chaque mini-roster à l'en-tête de sa carte de combattant ;
- conserver les mêmes hooks `data-roster-reserve` et le même propriétaire Roster Session ;
- rendre l'état de charge initial explicitement inactif ;
- aucune modification des distances X/Y/scale validées ;
- aucun changement gameplay.


## Résultat technique — portraits roster intégrés au HUD

Correction appliquée :

- les mini-rosters joueur/adversaire ne flottent plus indépendamment dans l'arène ;
- chaque mini-roster est maintenant intégré à l'en-tête de sa carte de combattant ;
- les hooks `data-roster-reserve` sont inchangés : `Roster Session` reste l'unique propriétaire des membres actifs/réserve ;
- les portraits restent circulaires, compacts et accessibles ;
- aucun chevauchement possible avec les barres PV/charge dû à une variation de hauteur de carte ;
- l'état initial de charge est explicitement `data-active="false"`, donc `Prêt` et la barre vide ne sont plus affichés avant une vraie préparation.

Domaines inchangés :

- positions X/Y validées ;
- courbes de scale validées ;
- coûts/distance sémantique ;
- Combat Runtime ;
- KO/roster ;
- IA future.

Sentinelles :

- roster adversaire inclus dans l'en-tête HUD adverse ;
- roster joueur inclus dans l'en-tête HUD joueur ;
- charge initiale inactive ;
- réserve en position statique dans la carte ;
- ancienne sentinelle `z-index 13` supprimée car devenue obsolète.

CI :

- SHA fonctionnel : `a47ef2251637ae393feb9d43adb8581a48a4449e` ;
- run : `36125018103` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone du placement final des portraits toujours requise avant checkpoint GREEN V8 final.


## Correctif V8 — mini-roster adverse masqué

Retour utilisateur :

- mini-roster joueur validé ;
- mini-roster adverse absent.

Cause prouvée :

- après l'intégration des portraits dans les en-têtes HUD, une règle CSS incomplète a créé involontairement le groupe :
  `.reserve--opponent, .reserve__title { display: none; }` ;
- la réserve adverse entière était donc masquée ;
- la réserve joueur n'était pas concernée.

Correction autorisée :

- restaurer une règle commune neutre pour `.reserve--opponent, .reserve--player` ;
- conserver `display: none` uniquement sur `.reserve__title` ;
- ajouter une sentinelle empêchant `.reserve--opponent` d'être masqué.

Aucun autre comportement V8 ne doit changer.


## Résultat technique — roster adverse restauré

Cause corrigée :

- le sélecteur CSS cassé qui masquait `.reserve--opponent` a été remplacé ;
- `.reserve--opponent` et `.reserve--player` utilisent désormais la même règle neutre d'intégration au HUD ;
- seul `.reserve__title` reste masqué ;
- le mini-roster joueur validé n'a pas été modifié ;
- aucune position X/Y, courbe de scale, commande ou règle gameplay n'a changé.

Sentinelle ajoutée :

- la règle `.reserve--opponent` ne peut plus contenir `display: none`.

CI :

- SHA : `c5c28383d6208134992ffd29ca6539006b6b77cb` ;
- run : `36125333292` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone du mini-roster adverse requise avant clôture V8.


## Validation fonctionnelle utilisateur — V8

Validation smartphone reçue le 2026-09-25 :

- HUD plein écran validé ;
- capacités compactes validées ;
- portraits joueur validés ;
- portraits adverses restaurés et validés ;
- positions Courte / Moyenne / Longue validées ;
- perspective d'échelle joueur/adversaire validée.

Décision :

- V8 est déclarée fonctionnellement GREEN ;
- aucune fusion sur `main` ;
- le prochain chantier partira exclusivement du checkpoint GREEN V8.


## Validation utilisateur finale — V8

Retour smartphone du 2026-09-25 :

- interface plein écran validée ;
- capacités compactes validées ;
- hiérarchie visuelle simplifiée validée ;
- distances joueur Courte / Moyenne / Longue validées ;
- perspective d'échelle validée ;
- portraits joueur validés ;
- portraits adverses restaurés puis validés ;
- KO / remplacement / feedback d'impact précédemment validés et protégés.

Conclusion :

V8 est fonctionnellement validé sur smartphone et peut devenir la base GREEN du chantier V9 IA adverse.

Checkpoint GREEN final attendu :

`checkpoint/lab-fullscreen-player-ui-v8-green-2026-09-25`


## Chantier actif — opponent-ai-linear-v9

Base GREEN obligatoire :

`checkpoint/lab-fullscreen-player-ui-v8-green-2026-09-25`

SHA de base :

`1ea7cd4e1ae244ee3dc5912dc91ab47e5d4ee94e`

Checkpoint de départ :

`checkpoint/lab-start-opponent-ai-linear-v9-2026-09-25`

Branche :

`work/lab-opponent-ai-linear-v9-2026-09-25`

Objectif :

- rendre l'adversaire autonome dans la démo réelle ;
- commencer par une politique linéaire/déterministe afin que chaque décision soit reproductible ;
- faire utiliser à l'IA exclusivement les APIs existantes du Combat Session / Combat Runtime ;
- observer réactions, déplacements, charges, attaques, dégâts, KO et remplacement dans le vrai chemin navigateur.

Architecture cible :

`Combat State + policy -> Opponent Decision Controller -> preview existante -> Combat Runtime / Combat Session -> Presenter`

Comportement V9 initial :

1. pendant une compétence joueur, l'IA tente une réaction compatible selon une politique déclarative ;
2. après une action joueur terminée, l'IA obtient une décision ;
3. la politique possède un plan offensif linéaire :
   - compétence cible ;
   - distance préférée ;
4. si la compétence planifiée est légale maintenant, l'IA la lance via `runtime.startSkill()` ;
5. sinon, si la distance est différente et le déplacement légal, l'IA avance d'un seul palier vers la distance préférée ;
6. sinon l'IA attend ;
7. le plan avance seulement après une compétence adverse effectivement lancée ;
8. aucun hasard dans ce premier lot.

Politique de test envisagée :

- réactions :
  - Feu -> Immunité feu ;
  - Projectile -> Bouclier miroir ;
  - contact au sol -> Riposte ;
  - autre contact -> Esquive ;
- cycle offensif :
  - Griffe à courte ;
  - Boule de feu à moyenne ;
  - Plongeon aérien à longue ;
  - Frappe téléportée à moyenne.

Pré-requis techniques inclus :

- progression Runtime actor-aware : `actorId` / `targetId` ;
- progression de réaction actor-aware pour afficher la charge adverse ;
- résolution skill expose `actorId` / `targetId` ;
- Presenter UI route selon les vrais slots de la résolution et non plus selon `player -> opponent` en dur ;
- KO / remplacement générique pour joueur ou adversaire afin qu'une attaque IA puisse réellement mettre le joueur KO.

Propriétaires :

- policy data : configuration IA uniquement ;
- Opponent Decision Controller : choix de l'action adverse ;
- Combat Runtime : seule horloge réelle ;
- Combat Session / Rules : légalité, énergie, distance, dégâts et réactions ;
- Roster Session : remplacement KO ;
- Presenter / Visual Controller : rendu uniquement ;
- Demo UI : déclenchement joueur et projection des décisions déjà prises.

Fichiers autorisés :

- `data/combat/ai/linear-opponent.policy.json` ;
- `src/contracts/opponent-ai-policy.js` ;
- `src/core/combat/opponent-decision-controller.js` ;
- `src/core/combat/combat-runtime.js` ;
- `src/core/combat/action-resolver.js` ;
- `src/ui/combat-test-ui.js` ;
- tests unitaires / intégration correspondants ;
- documentation laboratoire.

Domaines protégés :

- timings d'impact existants ;
- formule de dégâts ;
- Animation Core ;
- FX Core ;
- profils créatures ;
- positions / scales V8 ;
- structure HUD V8 ;
- règles de distance et coûts ;
- `main` ;
- dépôt `Zombicide-40k`.

Interdits :

- aucun `setInterval` IA ;
- aucun `setTimeout` IA servant de seconde horloge gameplay ;
- aucun clic DOM simulé ;
- aucun calcul de dégâts/portée/énergie dans le contrôleur ;
- aucun choix aléatoire dans le premier prototype ;
- aucune action IA si le Runtime possède déjà une action active.

Tests prévus :

- policy normalisée et invalide rejetée ;
- réaction Feu / projectile / contact choisie via `runtime.previewReaction()` ;
- aucune réaction impossible ou trop chère n'est forcée ;
- plan offensif choisit une compétence seulement après `session.previewSkill()` ;
- déplacement IA passe uniquement par `session.move()` ;
- un seul palier est parcouru par décision de mouvement ;
- Runtime progress expose le vrai actorId ;
- HUD charge joueur/adversaire suit l'acteur réel ;
- Presenter reçoit les slots réels pour une attaque adverse ;
- attaque adverse réelle retire les PV joueur uniquement à l'impact ;
- KO joueur -> Hit -> KO -> Roster Session -> remplacement ;
- CI complète verte.

Risques :

- déclencher deux décisions IA pour une seule action joueur ;
- lancer une attaque IA avant la fin visuelle du Hit/KO précédent ;
- laisser l'UI redevenir propriétaire des règles ;
- masquer la charge du mauvais combattant ;
- boucle IA auto-entretenue après sa propre résolution.

Critère de fin :

- CI verte ;
- vrai test navigateur où l'adversaire réagit, se déplace et attaque ;
- dégâts joueur à l'impact ;
- KO/remplacement joueur fonctionnel ;
- validation smartphone ;
- checkpoint GREEN V9.


## Résultat technique candidat — opponent-ai-linear-v9

Implémentation :

- policy adverse déterministe stockée dans `data/combat/ai/linear-opponent.policy.json` ;
- contrat dédié `Opponent AI Policy` ;
- contrôleur `Opponent Decision Controller` séparé de l'UI ;
- aucune horloge IA, aucun clic simulé, aucun calcul parallèle de dégâts/portée/coût ;
- réactions choisies uniquement après `runtime.previewReaction()` ;
- attaques choisies uniquement après `session.previewSkill()` ;
- mouvements choisis uniquement après `session.previewMovement()` puis exécutés par `session.move()` ;
- un mouvement IA ne parcourt qu'un palier par décision ;
- Combat Runtime reste propriétaire de l'unique action active.

Réactions linéaires du prototype :

1. élément Feu -> Immunité feu ;
2. projectile -> Bouclier miroir ;
3. contact au sol -> Riposte ;
4. autre contact -> Esquive.

Cycle offensif du prototype :

1. Griffe à courte ;
2. Boule de feu à moyenne ;
3. Plongeon aérien à longue ;
4. Frappe téléportée à moyenne ;
5. boucle.

Raccord navigateur :

- la charge HUD suit désormais le vrai `actorId` ;
- une réaction adverse utilise également le HUD de charge adverse ;
- release et résolution Presenter utilisent `actorId / targetId` réels ;
- une attaque adverse anime donc le slot adverse vers le joueur ;
- KO/remplacement est générique pour `player` ou `opponent` ;
- après une résolution joueur, l'IA reçoit exactement une décision ;
- après une résolution IA, elle ne s'auto-enchaîne pas ;
- après un déplacement joueur, l'IA reçoit exactement une décision.

Vrai chemin protégé :

`joueur skill -> Runtime -> AI reaction preview/react -> impact -> résolution -> AI decision -> movement -> AI skill -> Runtime -> impact joueur -> Presenter -> KO joueur -> Roster replacement`

Tests V9 :

- validation de policy ;
- décision déplacement/attaque ;
- réaction réelle via Runtime ;
- réaction impossible non forcée ;
- Runtime occupé bloque le tour normal IA ;
- actor/target propagés dans progress et résolution ;
- attaque IA retire les PV joueur uniquement à impact ;
- KO joueur -> Hit -> KO -> remplacement réel par la réserve ;
- UI sans `runtime.react()` direct ni `setInterval`.

CI du HEAD fonctionnel :

- SHA : `cf6c713ea41b2bf649fd3940f91d1828b6aba85b` ;
- run : `36126896334` ;
- conclusion : SUCCESS.

Revue du diff depuis V8 GREEN :

- données policy IA ;
- contrat policy ;
- contrôleur de décision ;
- extension actor-aware minimale de Runtime / résolution ;
- raccord Demo UI ;
- tests unitaires et intégration ;
- documentation.

Aucun changement :

- Animation Core ;
- FX Core ;
- profils créatures ;
- positions / scales V8 ;
- structure HUD V8 ;
- formules de dégâts ;
- coûts de déplacement ;
- `main` ;
- `Zombicide-40k`.

Statut :

- GREEN technique ;
- validation smartphone obligatoire avant checkpoint GREEN V9 final.

Test utilisateur attendu :

1. lancer une compétence joueur et observer une réaction adverse si elle est légale et financée ;
2. après l'action joueur, observer une décision IA ;
3. le premier objectif IA est Griffe à courte : elle se rapproche d'un palier si nécessaire, puis utilisera Griffe lors d'une décision ultérieure ;
4. vérifier la charge adverse ;
5. vérifier que les dégâts joueur arrivent au moment de l'impact adverse ;
6. continuer plusieurs échanges pour observer le cycle Griffe -> Boule de feu -> Plongeon -> Téléportation ;
7. si le joueur tombe à 0 PV, vérifier Hit -> KO -> remplacement automatique par sa réserve.


## Correctif actif V9 — normal-offense-fix

Retour smartphone utilisateur :

- les PV adverses semblent ne jamais diminuer ;
- l'IA déclenche trop souvent des réactions défensives ;
- `Riposte` est perçue comme une capacité inconnue et beaucoup trop rapide ;
- l'adversaire doit d'abord utiliser les capacités offensives normales déjà visibles dans le prototype.

Diagnostic démontré :

La policy V9 candidate couvrait pratiquement chaque capacité joueur :

- Boule de feu -> Immunité feu ;
- Griffe au sol -> Riposte ;
- Plongeon aérien -> Esquive ;
- Frappe téléportée -> Esquive.

Conséquence :

tant que l'adversaire avait assez d'énergie, le joueur pouvait légitimement observer zéro perte de PV adverse malgré des attaques répétées.

Origine de `Riposte` :

- ancien skill de réaction du laboratoire : `data/combat/skills/contact-counter.skill.json` ;
- créé initialement pour tester le système de contre Contact ;
- préparation 400 ms ;
- ce n'est pas une des quatre capacités offensives principales de la démo joueur.

Décision corrective :

- conserver le moteur de réactions comme capacité laboratoire générique ;
- retirer toutes les réactions automatiques de la policy IA active V9 ;
- ne pas supprimer les fichiers de réaction du laboratoire ;
- l'adversaire actif utilise uniquement le cycle offensif normal :
  1. Griffe ;
  2. Boule de feu ;
  3. Plongeon aérien ;
  4. Frappe téléportée ;
- déplacement vers la distance nécessaire inchangé ;
- aucune modification du calcul de dégâts ou du rendu HP tant que leur faute n'est pas démontrée.

Base du correctif :

`a05b872adf44cf4c55a85cbb4c2960141ccb48e0`

Checkpoint départ :

`checkpoint/lab-start-v9-normal-offense-fix-2026-09-25`

Branche :

`work/lab-v9-normal-offense-fix-2026-09-25`

Fichiers autorisés :

- policy IA active ;
- chargement UI des réactions devenues inutiles pour cette policy ;
- tests policy / décision / vrai chemin ;
- documentation.

Tests obligatoires :

- policy active : zéro réaction automatique ;
- Boule de feu joueur à moyenne -> hit réel -> adversaire 100 -> 70 PV ;
- après cette résolution, l'IA prend une décision offensive normale ;
- le moteur de réaction générique reste testable avec une policy dédiée de test ;
- aucun changement aux formules HP/dégâts ;
- CI complète verte.

Critère de sortie :

- preview smartphone où les attaques joueur peuvent réellement enlever des PV ;
- plus aucune `Riposte` automatique dans le combat normal ;
- IA visible utilisant déplacement + quatre capacités offensives ;
- validation utilisateur avant GREEN V9 final.


## Résultat technique — V9 normal-offense-fix

Correction appliquée :

- la policy IA active possède désormais `reactionRules: []` ;
- aucune Riposte, Immunité feu, Esquive ou Bouclier miroir n'est déclenché automatiquement dans le combat normal ;
- les anciens skills de réaction restent disponibles dans le laboratoire pour de futurs profils spécialisés ;
- la démo normale ne charge plus ces skills de réaction ;
- le contrôleur IA conserve son architecture générique et son moteur de réactions testable séparément.

Cycle offensif adverse conservé :

1. Griffe à courte ;
2. Boule de feu à moyenne ;
3. Plongeon aérien à longue ;
4. Frappe téléportée à moyenne.

Preuve dégâts / HP :

- test vrai chemin joueur Boule de feu à moyenne ;
- aucune réaction automatique ;
- outcome : `hit` ;
- PV adversaire : `100 -> 70` ;
- la perte de PV provient toujours de Combat Rules à l'impact ;
- aucun changement n'a été effectué dans les formules de dégâts ni dans `renderHp()`.

Moteur de réaction préservé :

- une policy dédiée de test peut encore activer Immunité feu ;
- Runtime preview/react reste l'autorité ;
- une réaction trop coûteuse reste refusée.

CI du correctif :

- SHA : `cad79a564914e766ec37b5a0b38812b617205897` ;
- run : `36128018910` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique du correctif ;
- V9 reste en attente de validation smartphone ;
- pas de checkpoint GREEN V9 final avant validation utilisateur.


## Invariant confirmé — compétences 100 % configurables

Clarification utilisateur du 2026-09-25 :

GenSrpG doit rester data-driven. Aucun comportement IA, UI ou animation ne doit embarquer des valeurs gameplay cachées qui appartiennent à une compétence.

Doivent être configurables au niveau de la définition de compétence :

- coût énergie ;
- `preparationMs` ;
- `travelMs` ;
- `recoveryMs` ;
- futur `cooldownMs` ;
- dégâts / puissance ;
- distances autorisées ;
- forme / élément / `approachMode` ;
- futurs paramètres de charge, usages limités ou autres contraintes de disponibilité.

Conséquences architecture :

- l'IA lit ces valeurs mais ne les invente pas ;
- l'UI les affiche mais ne les calcule pas ;
- Combat Runtime reste l'unique propriétaire du temps réel ;
- Combat Rules / Session restent propriétaires de la légalité ;
- tout futur cooldown sera ajouté au contrat Skill Definition et à l'état de combat, jamais codé en dur dans l'IA ;
- les profils d'animation ne doivent contenir que des paramètres visuels, pas des règles gameplay.

Pour le correctif IA actuel :

- aucune valeur de cooldown n'est introduite ;
- le futur comportement « attaque rapide ou économie pour une compétence forte » devra s'appuyer uniquement sur les coûts/puissances/timings déclarés dans les skills.


## Sous-lot actif V9 — ground-perspective-approach

Base :

`f7b6bf1fe9a2e5c5ad7106c0feb5abb6300b886e`

Checkpoint départ :

`checkpoint/lab-start-v9-ground-perspective-approach-2026-09-25`

Branche :

`work/lab-v9-ground-perspective-approach-2026-09-25`

Retour utilisateur :

- le déplacement spatial V8 est validé ;
- lorsqu'un adversaire utilise une attaque de contact au sol comme Griffe et se rapproche du joueur, sa taille continue à paraître trop faible / à rétrécir ;
- visuellement, un acteur qui descend vers la caméra joueur doit grossir ;
- un acteur qui remonte vers le fond de l'arène doit rétrécir.

Cause :

- `ground-attack` applique seulement `impactScaleX/Y` fixes depuis le profil ;
- le planner ne connaît pas actuellement la profondeur relative parcourue dans l'arène ;
- aucune modulation de perspective n'est appliquée pendant l'approche.

Objectif :

- ajouter au metadata visuel la hauteur réelle de l'arène ;
- calculer dans Animation Core un multiplicateur de perspective depuis `targetTranslateY / arenaHeight` ;
- garder la force et les limites de cet effet dans le profil visuel, donc entièrement configurables ;
- appliquer ce multiplicateur uniquement à l'approche contact au sol dans ce sous-lot ;
- préserver `travelMs` et l'impact exact.

Configuration visuelle prévue par profil :

- `perspectiveScaleStrength` ;
- `perspectiveScaleMin` ;
- `perspectiveScaleMax`.

Propriétaires autorisés :

- Visual Controller : géométrie réelle / `arenaHeight` ;
- Creature Profile : paramètres de perspective visuelle ;
- Animation Core : composition du scale transitoire ;
- tests spéciaux d'animation ;
- documentation.

Interdits :

- aucun changement aux dégâts ;
- aucun changement à `impactAtMs` ;
- aucun changement aux distances X/Y V8 ;
- aucun changement aux scales de position V8 ;
- aucune logique gameplay dans le profil visuel ;
- aucun changement IA dans ce sous-lot.

Tests prévus :

- approche vers le bas => multiplicateur > 1 ;
- approche vers le haut => multiplicateur < 1 ;
- bornes min/max respectées ;
- durée du segment d'approche reste exactement `travelMs` ;
- retour maison reste scale 1 ;
- CI complète verte.


## Résultat technique — ground-perspective-approach

Implémentation :

- le Visual Controller transmet désormais `arenaHeight` depuis la géométrie réelle de l'arène ;
- `ground-attack` calcule un ratio de profondeur depuis `targetTranslateY / arenaHeight` ;
- le multiplicateur est entièrement piloté par le profil visuel :
  - `perspectiveScaleStrength: 0.8` ;
  - `perspectiveScaleMin: 0.82` ;
  - `perspectiveScaleMax: 1.22` ;
- ces valeurs sont configurables séparément dans chaque profil de créature ;
- mouvement vers le bas / caméra joueur -> scale augmente ;
- mouvement vers le haut / profondeur -> scale diminue ;
- `travelMs` reste strictement inchangé ;
- retour à la position d'origine reste scale 1.

Sentinelles :

- approche caméra > scale d'impact de base ;
- approche profondeur < scale d'impact de base ;
- limites min/max respectées ;
- impact reste à la fin exacte de `travelMs` ;
- géométrie d'arène reste visuelle et ne dépend pas des données gameplay.

CI :

- SHA : `d41cebb5fa4fa057f694b8586b53ecf9d1d6386d` ;
- run : `36129110718` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone requise dans la prochaine preview combinée V9.


## Sous-lot actif V9 — energy-strategy

Base :

`b64c037fecb6e89e3b270850847e1fd5b16661cc`

Checkpoint départ :

`checkpoint/lab-start-v9-energy-strategy-2026-09-25`

Branche :

`work/lab-v9-energy-strategy-2026-09-25`

Retour utilisateur :

- l'IA normale est désormais plus cohérente mais reste trop passive ;
- comportement attendu :
  - attaquer avec une compétence rapide si l'énergie le permet ;
  - sinon pouvoir économiser pour une compétence plus forte ;
- les futurs cooldowns doivent être configurés sur les skills et non codés dans l'IA.

Diagnostic :

- Drakon commence à 0 énergie et recharge 1 énergie toutes les 2 s ;
- son déplacement coûte 3 énergie par palier ;
- l'ancien cycle pouvait donc dépenser toute l'énergie en mouvement avant même une attaque ;
- le contrôleur ne distinguait pas « attaque rapide » et « économie pour attaque forte ».

Objectif :

- ajouter une stratégie énergie data-driven à la policy IA ;
- ne jamais dupliquer les coûts/dégâts/timings des compétences dans la policy ;
- alterner des décisions `quick` / `strong` configurables ;
- `quick` :
  - choisir parmi une liste de skills rapides configurée dans la policy ;
  - utiliser la première compétence légale et finançable à la distance actuelle ;
- `strong` :
  - choisir parmi une liste de skills forts configurée dans la policy ;
  - si la meilleure compétence légale n'est pas finançable, attendre et conserver l'énergie ;
- si un déplacement est nécessaire :
  - calculer le coût réel via `session.previewMovement()` ;
  - ne déplacer que si l'énergie couvre mouvement + coût du skill ciblé ;
- aucune valeur de coût, dommage, temps ou cooldown du skill dans le code IA.

Policy prévue :

- `decisionModes: ["quick", "strong"]` ;
- `quickSkillIds: ["claw", "aerial-dive"]` ;
- `strongSkillIds: ["fireball", "teleport-strike"]`.

Déclenchement temps réel :

- si l'IA répond `saving`, le Demo UI attend une future mise à jour d'état issue du Combat Runtime ;
- quand l'énergie augmente et que Runtime est libre, la décision est réévaluée ;
- aucun `setTimeout` / `setInterval` IA ajouté.

Fichiers autorisés :

- policy IA ;
- contrat policy ;
- Opponent Decision Controller ;
- Demo UI uniquement pour réessayer une décision `saving` sur `onState` ;
- tests unitaires / intégration ;
- documentation.

Domaines protégés :

- Skill Definition existante hors futur cooldown séparé ;
- dégâts ;
- Combat Runtime comme horloge ;
- Animation Core ;
- FX ;
- V8 spatialité ;
- HUD structure ;
- `main` ;
- `Zombicide-40k`.

Tests prévus :

- policy stratégie énergie normalisée ;
- quick utilise un skill rapide abordable ;
- strong attend si énergie insuffisante ;
- strong attaque dès énergie suffisante ;
- déplacement refusé si mouvement + skill non financés ;
- déplacement autorisé si budget complet disponible ;
- mode avance uniquement après un skill effectivement lancé ;
- `saving` peut être réévalué depuis une mise à jour Runtime sans timer IA ;
- CI complète verte.


## Résultat technique — V9 energy-strategy

Policy active :

- `decisionModes: ["quick", "strong"]` ;
- `quickSkillIds: ["claw", "aerial-dive"]` ;
- `strongSkillIds: ["fireball", "teleport-strike"]`.

Règles :

- mode `quick` :
  - cherche d'abord une compétence rapide compatible avec la distance actuelle ;
  - vérifie sa vraie légalité via `session.previewSkill()` ;
  - utilise son vrai `energyCost` depuis `SkillDefinition` ;
- mode `strong` :
  - vise une compétence forte compatible avec la distance actuelle ;
  - si l'énergie est insuffisante, retourne `saving` et ne dépense rien ;
  - le mode ne change pas tant que la compétence forte n'est pas réellement lancée ;
- si aucun skill du mode courant n'est utilisable à la distance actuelle :
  - sélection d'une distance autorisée depuis `skill.allowedDistances` ;
  - coût du déplacement obtenu depuis `session.previewMovement()` ;
  - aucun déplacement si `movementCost + skill.energyCost` n'est pas finançable.

Déclenchement énergie :

- Demo UI conserve uniquement l'état `aiWaitingForEnergy` ;
- une mise à jour `onState` provenant du Combat Runtime peut relancer la décision ;
- garde `aiDecisionInProgress` contre toute ré-entrée ;
- aucun `setTimeout` / `setInterval` ajouté à l'IA.

Preuves :

- quick à moyenne avec 2 énergie -> Plongeon aérien ;
- strong à moyenne avec 2 énergie -> `saving` pour Boule de feu à 3 énergie ;
- après une recharge réelle de 1 énergie -> Boule de feu démarre ;
- déplacement Griffe moyen -> court :
  - énergie 4 -> aucun mouvement, économie ;
  - énergie 5 -> mouvement coût 3, reste 2 pour Griffe ;
- le mode avance uniquement après un skill réellement lancé.

Configurabilité :

- la policy classe les skills comme rapides / forts ;
- les valeurs gameplay restent exclusivement dans les fichiers skill ;
- futur cooldown documenté comme champ de Skill Definition / Combat State, jamais comme valeur IA cachée.

CI :

- SHA fonctionnel : `5daccdb850696e1887b31c02e077905af975fa25` ;
- run : `36129830241` ;
- conclusion : SUCCESS.

Le HEAD documenté `958006ba89c169d7687d754eabca3a05d580b879` conserve la même implémentation fonctionnelle et aligne également la roadmap sur cette architecture.

Statut :

- GREEN technique ;
- validation smartphone requise avant checkpoint GREEN V9 final.


## Sous-lot actif V9 — concurrent-actions-ko-swap

Base technique :

`5332a94188995cd76850de8ee394fba25b227fcc`

Checkpoint de départ :

`checkpoint/lab-start-v9-concurrent-actions-ko-swap-2026-09-25`

Branche :

`work/lab-v9-concurrent-actions-ko-swap-2026-09-25`

Retour utilisateur :

- pendant une attaque adverse, le joueur est actuellement complètement figé ;
- comportement attendu : chaque combattant peut préparer / lancer sa propre action en parallèle si son énergie et les règles le permettent ;
- exemple cible :
  - adversaire commence Griffe ;
  - joueur peut lancer Téléportation pendant cette action ;
  - chaque action garde sa propre timeline ;
  - l'impact qui arrive réellement en premier est résolu en premier ;
- défaut KO séparé :
  - après le KO, l'ancien visuel peut réapparaître brièvement avant que le remplaçant soit affiché.

Diagnostic prouvé :

1. `Combat Runtime` possède un unique enregistrement `active` global ;
2. `canStartAction()` refuse toute nouvelle action tant que cet enregistrement existe ;
3. Demo UI désactive capacités / déplacement / commandes avec `runtime.hasActiveAction`, donc une action adverse bloque le joueur ;
4. `setCreatureFor()` restaure immédiatement l'opacité du renderer lors d'un remplacement alors que le nouvel asset image peut ne pas être encore rendu ; l'ancien bitmap peut donc apparaître brièvement avant le nouveau.

Objectif micro-lot A — actions concurrentes :

- remplacer l'unique action active par une action active maximum par acteur ;
- autoriser joueur et adversaire à agir en parallèle ;
- interdire toujours deux actions simultanées pour le même acteur ;
- conserver une seule horloge Combat Runtime ;
- trier release / impact par leur timestamp absolu afin que l'ordre réel soit déterministe ;
- chaque impact applique les règles sur l'état de combat courant, jamais sur un snapshot ancien ;
- exposer :
  - `hasActiveActionFor(actorId)` ;
  - `activeActionFor(actorId)` ;
  - `activeActions` ;
- conserver `hasActiveAction` comme « au moins une action existe » pour compatibilité ;
- UI joueur ne doit être désactivée que si le joueur lui-même possède une action active ou si une transition KO/roster l'interdit ;
- IA ne doit être bloquée que par sa propre action active.

Règle de dynamique initiale :

- recevoir un simple `hit` ne supprime pas automatiquement l'action concurrente ;
- un effet explicitement interruptif reste propriétaire de l'interruption ;
- un KO annule immédiatement les actions encore actives de ce slot afin qu'aucune action d'un membre mort ne puisse frapper après son remplacement ;
- les actions ciblant un slot KO sont également annulées avant remplacement afin qu'un ancien projectile ne touche pas la créature de réserve qui vient d'entrer.

Objectif micro-lot B — remplacement KO sans flash de l'ancien visuel :

- conserver le slot KO visuellement disparu ;
- masquer l'image avant changement de `src` ;
- ne réafficher l'image qu'une fois le nouvel asset prêt ;
- ne jamais restaurer l'ancien bitmap visible entre KO et nouveau membre ;
- Roster Session reste seul propriétaire du choix du remplaçant.

Propriétaires autorisés :

- Combat Runtime : actions temporelles concurrentes et annulation KO ;
- Combat Session / Action Resolver : inchangés sauf test d'intégration ; ils appliquent déjà les résolutions sur l'état courant ;
- Opponent Decision Controller : lecture actor-local de l'état Runtime ;
- Demo UI : disponibilité actor-local et projection des progressions ;
- Visual Controller / Asset Input : remplacement visuel atomique du slot ;
- Roster Session : inchangé ;
- tests + documentation.

Fichiers autorisés :

- `src/core/combat/combat-runtime.js` ;
- `src/core/combat/opponent-decision-controller.js` ;
- `src/ui/combat-test-ui.js` ;
- `src/ui/demo-app.js` ;
- tests unitaires / intégration correspondants ;
- documentation laboratoire.

Domaines protégés :

- SkillDefinition et données des compétences ;
- coûts / dégâts / portée ;
- positions et scales V8 ;
- Animation Core / FX Core sauf comportement déjà appelé ;
- choix du roster ;
- `main` ;
- dépôt `Zombicide-40k`.

Tests prévus :

- joueur et adversaire peuvent avoir chacun une action active simultanément ;
- une deuxième action du même acteur est refusée ;
- impact le plus tôt est résolu le premier même si son action a commencé plus tard ;
- une action concurrente non touchée par un interrupt reste active après l'impact adverse ;
- un KO annule les actions restantes du slot KO et les actions encore ciblées sur ce slot ;
- UI ne désactive pas les capacités joueur lorsque seule l'action adverse est active ;
- IA n'est pas bloquée par une action joueur si l'adversaire est libre ;
- barres de charge peuvent afficher deux actions simultanément ;
- remplacement KO n'expose jamais l'ancien asset entre disparition et nouvel asset prêt ;
- CI complète verte.

Risques :

- ordre de résolution faux lorsque deux impacts tombent dans le même tick ;
- une progression d'un acteur efface visuellement la barre de charge de l'autre ;
- une ancienne action survit au remplacement roster ;
- collision visuelle entre une animation d'attaque et une animation Hit sur le même acteur : ce point doit rester explicitement observé au test mobile et ne doit pas être masqué par une rustine.

Critère de fin :

- CI verte ;
- vrai test navigateur : attaque adverse en cours + compétence joueur lancée simultanément ;
- impacts réellement ordonnés par le temps ;
- pas de verrou global UI ;
- remplacement KO sans réapparition de l'ancien monstre ;
- validation smartphone avant GREEN final.


## Résultat technique candidat — V9 concurrent-actions-ko-swap

Micro-lot A — concurrence réelle :

- `Combat Runtime` ne possède plus une action globale unique ;
- il conserve au maximum une action active par `actorId` ;
- API ajoutée :
  - `hasActiveActionFor(actorId)` ;
  - `activeActionFor(actorId)` ;
  - `activeActions` ;
- `hasActiveAction` reste disponible et signifie seulement qu'au moins une action existe ;
- une deuxième action du même acteur reste refusée ;
- un autre acteur libre peut démarrer une compétence en parallèle ;
- release et impact sont ordonnés par timestamp absolu dans chaque tick ;
- chaque résolution utilise l'état courant du Combat Session ;
- un KO annule les actions restantes du slot KO et les actions encore ciblées sur ce slot avant remplacement roster.

Raccord IA :

- l'Opponent Decision Controller vérifie uniquement `hasActiveActionFor(policy.actorId)` ;
- une compétence joueur en cours ne bloque donc plus mécaniquement la décision adverse ;
- le moteur de réactions peut cibler explicitement l'action attaquante via `againstActorId`.

Raccord UI :

- les quatre compétences joueur sont verrouillées uniquement lorsque `player` possède lui-même une action active ;
- pendant une Griffe adverse, une compétence joueur légale et financée reste pressable ;
- les deux barres de charge sont projetées indépendamment ;
- la fin d'une action n'efface plus la barre de l'autre acteur ;
- dans ce premier jalon :
  - déplacement ;
  - Objet ;
  - Rappel ;
  - Invocation
  restent globalement verrouillés tant qu'une action existe.

Vrai chemin protégé :

`adversaire Griffe t=0 -> joueur Téléportation t=500 -> Téléportation impact t=1820 -> Griffe reste active -> Griffe impact t=2700`

Résultat test :

- après Téléportation :
  - adversaire 100 -> 76 PV ;
  - joueur encore 100 PV ;
  - Griffe adverse toujours active ;
- après Griffe :
  - joueur 100 -> 82 PV.

Invariant :

- frapper avant l'adversaire ne supprime pas automatiquement son attaque ;
- seule une règle explicitement interruptive ou un KO peut l'annuler.

Micro-lot B — remplacement KO atomique :

Cause du flash ancien visuel :

- changer `img.src` n'efface pas nécessairement immédiatement l'ancien bitmap rendu ;
- le renderer restaurait son état visible avant que le nouvel asset soit prêt.

Correction :

- l'image du slot est masquée avant le changement de source ;
- l'ancien `src` est retiré ;
- un token de chargement protège contre une réponse d'asset obsolète ;
- `assetReady` devient vrai uniquement après le `load` du nouvel asset ou si l'image est déjà réellement disponible en cache ;
- l'image n'est réaffichée que si le slot est visible ET le nouvel asset prêt ;
- Roster Session reste seul propriétaire du membre de remplacement.

Tests sentinelles :

- deux actions de deux acteurs simultanées ;
- deuxième action même acteur refusée ;
- impact plus rapide résolu avant une action commencée plus tôt ;
- action concurrente non interrompue reste active ;
- KO annule les actions survivantes liées au slot ;
- IA actor-local ;
- disponibilité UI skill actor-local ;
- barres de charge actor-local ;
- remplacement visuel ne réaffiche pas l'ancien bitmap ;
- vrai chemin Griffe adverse + Téléportation joueur concurrente.

CI fonctionnelle avant synchronisation docs :

- SHA : `6c2a32dce25359e3c1986eadff65b3e1227ad546` ;
- run : `36131885180` ;
- conclusion : SUCCESS.

Risques explicitement conservés pour test smartphone :

- si un acteur est touché alors que sa propre animation d'attaque est en cours, le renderer mono-canal peut faire entrer en concurrence l'animation Hit et l'animation d'approche ;
- ce point doit être observé visuellement et fera l'objet d'un sous-lot séparé seulement si la régression est réellement constatée.

Statut :

- GREEN technique ;
- validation smartphone obligatoire avant checkpoint GREEN final V9.


## Sous-lot actif V9 — autonomy-mobility-evasion

Base technique :

`c11e2badc050b3a4f6723d6b690cdeda8ee6541b`

Checkpoint de départ :

`checkpoint/lab-start-v9-autonomy-mobility-evasion-2026-09-25`

Branche :

`work/lab-v9-autonomy-mobility-evasion-2026-09-25`

Retour utilisateur :

1. malgré la concurrence des compétences, l'adversaire semble encore attendre une action joueur avant d'attaquer ;
2. une attaque devrait pouvoir rater si, à son impact, la cible est absente de sa position parce qu'elle exécute une mobilité évasive, par exemple Téléportation ou Plongeon aérien.

Diagnostic A — autonomie IA :

- `runtime.start()` émet bien un état initial ;
- mais Demo UI ne rappelle `runOpponentTurn()` depuis `onState` que si `aiWaitingForEnergy === true` ;
- cette variable vaut faux au démarrage ;
- l'IA reçoit donc sa première décision surtout après une résolution ou un déplacement joueur ;
- le Runtime concurrent n'est pas en faute : c'est le raccord de décision qui n'initialise pas l'autonomie adverse.

Objectif A :

- démarrer la prise de décision adverse depuis les mises à jour d'état du Combat Runtime ;
- aucune seconde horloge IA ;
- l'IA agit dès qu'elle est libre et que sa policy / énergie le permettent ;
- si elle doit économiser, elle continue d'attendre les ticks énergie du Runtime ;
- une action joueur ne doit plus être nécessaire pour réveiller l'adversaire ;
- garde anti-réentrée conservée.

Diagnostic B — esquive par mobilité :

- actuellement `Action Resolver` considère une attaque sans réaction explicite comme `hit` ;
- le Runtime connaît pourtant simultanément l'action de la cible et son temps relatif ;
- il manque un contrat gameplay permettant à une compétence de déclarer qu'elle rend son utilisateur hors cible pendant une fenêtre temporelle.

Objectif B :

- ajouter une configuration data-driven à `SkillDefinition` :
  - `evasion.window` : première valeur supportée `travel` ;
  - `evasion.incomingForms` : formes entrantes évitées ;
- aucune valeur d'esquive codée dans l'UI ;
- Téléportation et Plongeon aérien du prototype déclarent une esquive pendant leur trajet ;
- Griffe reste non évasive ;
- Combat Runtime fournit uniquement le contexte de l'action concurrente de la cible ;
- Action Resolver décide `evaded` si, au timestamp exact de l'impact entrant :
  - la cible possède une compétence active ;
  - cette compétence déclare une fenêtre `travel` ;
  - son elapsed est compris entre release et impact ;
  - la forme de l'attaque entrante est listée dans `incomingForms`;
- aucun dégât n'est appliqué dans ce cas.

Règle temporelle initiale :

- préparation de la compétence mobile : cible encore présente, donc pas d'esquive ;
- trajet `release <= elapsed <= impact` : esquive active ;
- après résolution de sa propre action : l'esquive cesse ;
- aucune prolongation implicite pendant le retour purement visuel.

Exemples attendus :

- Griffe arrive pendant le trajet de Téléportation -> `evaded`, 0 dégât ;
- Griffe arrive pendant la préparation de Téléportation -> hit normal ;
- Boule de feu peut également être évitée si `projectile` est déclaré dans `incomingForms`;
- une compétence non configurée n'esquive rien.

Propriétaires autorisés :

- Skill Contract / données skill : définition de la fenêtre d'esquive ;
- Combat Runtime : contexte temporel concurrent seulement ;
- Combat Session / Action Resolver : décision sémantique `evaded` ;
- Opponent Decision Controller / Demo UI : autonomie adverse depuis l'horloge existante ;
- Presenter : réutilisation du résultat `evaded` sans calcul gameplay ;
- tests + documentation.

Fichiers autorisés :

- `src/contracts/skill-definition.js` ;
- `data/combat/skills/*.skill.json` concernés ;
- `src/core/combat/combat-runtime.js` ;
- `src/core/combat/combat-session.js` ;
- `src/core/combat/action-resolver.js` ;
- `src/ui/combat-test-ui.js` ;
- tests unitaires / intégration ;
- documentation.

Domaines protégés :

- Animation Core ;
- FX Core ;
- dégâts de base ;
- énergie / coûts ;
- positions/scales ;
- Roster Session ;
- `main` ;
- `Zombicide-40k`.

Tests prévus :

- IA démarre sans action joueur dès qu'un tick Runtime lui donne assez d'énergie ;
- aucune seconde horloge ou timer IA ;
- joueur et IA restent capables d'agir simultanément ;
- SkillDefinition normalise l'esquive mobilité ;
- compétence sans evasion reste inchangée ;
- impact pendant préparation mobile -> hit ;
- impact pendant trajet mobile -> `evaded`, 0 dégât ;
- impact après fin de l'action mobile -> hit ;
- Téléportation et Plongeon utilisent les données configurées ;
- vrai chemin navigateur : IA autonome + contre-mobilité ;
- CI complète verte.

Risques :

- relancer l'IA trop souvent depuis `onState` ;
- faire de Combat Runtime une seconde autorité de résultat ;
- ambiguïté aux impacts exactement simultanés ;
- une animation Hit pourrait encore visuellement interrompre une mobilité même si le résultat gameplay devient `evaded` : Presenter ne doit jouer Hit que sur `hit`.

Critère de fin :

- l'IA initie seule le combat sans clic joueur ;
- une mobilité configurée peut réellement faire rater une attaque au moment de l'impact ;
- aucune logique d'esquive dans UI/Animation ;
- CI verte ;
- preview smartphone ;
- validation utilisateur avant checkpoint GREEN final.


## Résultat technique candidat — V9 autonomy-mobility-evasion

Autonomie adverse :

- la cause du comportement « l'IA attend que le joueur agisse » était le raccord UI ;
- `onState` ne relançait auparavant l'IA que si `aiWaitingForEnergy` avait déjà été positionné par une décision précédente ;
- au démarrage, cette condition était fausse ;
- désormais toute mise à jour d'état du Combat Runtime peut provoquer une décision adverse si :
  - `opponentAi` existe ;
  - l'adversaire n'a pas déjà une action active ;
  - aucune transition KO n'est en cours ;
  - aucune décision IA n'est déjà en ré-entrée ;
- aucune horloge, `setInterval` ou `setTimeout` IA ajouté ;
- le flag `aiWaitingForEnergy` devenu inutile a été supprimé ;
- avec énergie initiale 0, l'IA peut donc :
  - décider immédiatement d'économiser ;
  - recevoir les ticks énergie du Runtime ;
  - lancer seule une compétence dès qu'elle devient finançable.

Mobilité évasive configurable :

- nouveau champ normalisé `SkillDefinition.evasion` :
  - `window` : `travel` ;
  - `incomingForms` : liste des formes entrantes évitées ;
- compétence sans configuration :
  - `window: null` ;
  - `incomingForms: []` ;
  - aucun changement de comportement ;
- Téléportation et Plongeon aérien du prototype :
  - fenêtre `travel` ;
  - évitent `contact` et `projectile`.

Chaîne d'autorité :

`Skill data -> Runtime concurrent timing context -> Combat Session -> Action Resolver -> semantic outcome evaded -> Presenter`

Le Runtime ne décide pas du résultat :

- il récupère l'action active de la cible ;
- calcule son elapsed au timestamp absolu exact de l'impact entrant ;
- transmet ce contexte à Combat Session.

Action Resolver décide `evaded` uniquement si :

1. l'action de la cible est une compétence ;
2. elle déclare `evasion.window = "travel"` ;
3. la forme entrante est listée ;
4. l'impact entrant tombe entre release et impact de la compétence mobile.

Effet :

- outcome `evaded` ;
- aucun événement `hit` ;
- aucun PV retiré ;
- `evasionApplied` expose l'id de la compétence mobile responsable.

Vrai chemin protégé :

- Griffe adverse à courte : impact t=2700 ;
- Téléportation joueur démarre à t=1450 ;
- release Téléportation t=2650 ;
- impact Téléportation t=2770 ;
- à t=2700 la Griffe arrive pendant le travel Téléportation ;
- résultat Griffe : `evaded` ;
- joueur reste à 100 PV ;
- Téléportation reste active puis impacte à t=2770.

Cas négatifs protégés :

- Téléportation encore en préparation lors de l'impact -> Griffe touche ;
- Téléportation déjà résolue avant l'impact -> Griffe touche ;
- compétence sans `evasion` -> comportement historique inchangé ;
- fenêtre non supportée refusée par le contrat.

CI du vrai chemin après correction du test de portée :

- SHA : `d97643e77b5f82c02529ae676c9eb3b0724c59f4` ;
- run : `36133842247` ;
- conclusion : SUCCESS.

Nettoyage suivant :

- suppression du flag UI obsolète `aiWaitingForEnergy` ;
- aucune modification gameplay associée.

Statut :

- GREEN technique ;
- documentation synchronisée ;
- validation smartphone obligatoire avant checkpoint GREEN final V9.


## Sous-lot actif V9 — projectile-target-evasion-feedback

Base technique :

`a61e96c0e2d691088a7f999cb3c0c6f43a5debda`

Checkpoint de départ :

`checkpoint/lab-start-v9-projectile-target-evasion-feedback-2026-09-25`

Branche :

`work/lab-v9-projectile-target-evasion-feedback-2026-09-25`

Retour utilisateur :

- lorsque la cible exécute une mobilité aérienne, la Boule de feu adverse vise visuellement la créature en l'air ;
- pour la Boule de feu classique du prototype, ce comportement n'est pas souhaité ;
- une future capacité spéciale de projectile suiveur / anti-aérien pourra en revanche exploiter volontairement ce type de ciblage ;
- l'utilisateur a du mal à confirmer visuellement si une esquive enlève réellement 0 PV.

Diagnostic :

1. `dom-skill-fx.js` calcule actuellement la destination du projectile depuis le même anchor animé `[data-demo-motion]` utilisé pour les mouvements transitoires ;
2. une cible en Plongeon / Téléportation déplace donc physiquement cet anchor et la Boule de feu prend cette position transitoire comme destination ;
3. Combat Rules est déjà protégé par test : `outcome = evaded` n'applique aucun dégât ;
4. il manque cependant :
   - un test spécifique projectile réel `Boule de feu -> Téléportation -> evaded -> 0 PV` ;
   - un feedback utilisateur non ambigu indiquant explicitement `0 dégât`.

Objectif A — ciblage projectile classique :

- conserver la source du projectile sur la position visuelle réelle du lanceur ;
- viser la position stable du slot cible, indépendante de son animation transitoire ;
- aucune modification des règles de hit/esquive ;
- préparer le renderer à accepter séparément :
  - `sourceAnchors` visuels/transitoires ;
  - `targetAnchors` stables ;
- ne pas implémenter encore un projectile homing gameplay sans contrat dédié.

Objectif B — lisibilité de l'esquive :

- le résultat `evaded` affiche clairement `Esquive · 0 dégât` ;
- aucun Hit visuel ne doit être joué ;
- aucun PV ne doit changer ;
- ajouter un vrai test d'intégration avec la Boule de feu, pas seulement Griffe.

Propriétaires autorisés :

- FX Renderer : choix géométrique source / cible ;
- Demo UI : wiring des anchors et libellé de résultat ;
- tests ;
- documentation.

Domaines protégés :

- Action Resolver et règle d'esquive déjà validée ;
- Combat Runtime ;
- Animation Core ;
- Roster Session ;
- coûts, dégâts et timings ;
- positions/scales V8 hors point stable utilisé comme cible FX ;
- `main` ;
- dépôt `Zombicide-40k`.

Tests prévus :

- projectile source = anchor animé du lanceur ;
- projectile destination = anchor stable de la cible ;
- cible visuellement déplacée vers le haut n'entraîne plus une destination aérienne pour le projectile classique ;
- Boule de feu à l'impact pendant travel Téléportation -> `evaded` ;
- PV joueur inchangés ;
- statut UI contient explicitement `0 dégât` pour `evaded` ;
- aucune logique de dégâts ajoutée dans FX/UI ;
- CI complète verte.

Critère de fin :

- Boule de feu classique ne vise plus une cible transitoirement en l'air ;
- esquive projectile vérifiable sans ambiguïté par le joueur ;
- CI verte ;
- preview smartphone ;
- validation utilisateur avant checkpoint GREEN final.


## Résultat technique candidat — V9 projectile-target-evasion-feedback

Ciblage projectile :

Cause prouvée :

- le renderer projectile utilisait `[data-demo-motion]` à la fois comme source et comme cible ;
- cet élément subit les transformations transitoires des attaques aériennes / téléportées ;
- une Boule de feu pouvait donc viser visuellement la position haute de la cible.

Correction :

- `createDomSkillFxRenderer()` accepte maintenant :
  - `anchors` : positions visuelles/transitoires utilisées pour la source ;
  - `targetAnchors` : positions stables utilisées pour la destination ;
- Demo UI fournit :
  - source = `[data-demo-motion]` ;
  - destination = `fighterContainers` stables ;
- une Boule de feu classique part donc bien du lanceur visible mais vise la position stable attendue de la cible ;
- aucun calcul de hit/esquive n'a été ajouté au renderer.

Test géométrique :

- cible motion simulée à `top=20` ;
- slot stable cible à `top=120` ;
- le projectile utilise explicitement la destination stable ;
- le test interdit l'ancienne trajectoire aérienne.

Esquive projectile :

Un vrai test d'intégration utilise désormais la Boule de feu elle-même :

- distance moyenne ;
- Boule de feu adverse démarre à t=0 ;
- Téléportation joueur démarre à t=1450 ;
- release Téléportation à t=2650 ;
- impact Boule de feu à t=2700 ;
- impact Téléportation à t=2770 ;
- au moment de l'impact Boule de feu, le joueur est dans `travel` Téléportation ;
- outcome = `evaded` ;
- `evasionApplied = "teleport-strike"` ;
- aucun événement `hit` ;
- PV joueur = 100 avant et après.

Lisibilité :

- le statut UI `evaded` devient explicitement :
  - `Esquive · 0 dégât`
- l'objectif est de rendre le résultat vérifiable sur smartphone sans interpréter uniquement l'animation.

Extension future notée :

- projectile générique actuel = ciblage classique sur slot stable ;
- une capacité future `tracking / homing / anti-air` pourra être ajoutée comme stratégie distincte et configurable ;
- elle ne doit pas devenir le comportement implicite de toutes les compétences projectile.

CI :

- test FX stable target : SUCCESS ;
- test intégration Boule de feu -> Téléportation -> 0 PV : SUCCESS ;
- test feedback UI : SUCCESS ;
- SHA fonctionnel : `f4bb8c6c6a315d3a2fe555ddf96118faa4301a06` ;
- run : `36139675583` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone requise avant checkpoint GREEN final.


## Sous-lot actif V9 — miss-impact-feedback

Base technique :

`6cd66f9688405e697815152ac4abf0070ecd934d`

Checkpoint de départ :

`checkpoint/lab-start-v9-miss-impact-feedback-2026-09-25`

Branche :

`work/lab-v9-miss-impact-feedback-2026-09-25`

Retour utilisateur :

- le résultat d'esquive est désormais cohérent ;
- pour une lecture immédiate en combat, afficher `RATÉ` directement à l'endroit où l'impact aurait dû avoir lieu serait plus clair.

Objectif :

- conserver `Esquive · 0 dégât` dans le statut global ;
- ajouter un feedback FX local `RATÉ` au point d'impact prévu ;
- ce feedback est purement visuel et n'a aucune autorité sur le résultat ;
- il doit apparaître uniquement pour `resolution.outcome === "evaded"`.

Architecture :

`Combat Rules -> semantic outcome evaded -> Combat Resolution Presenter -> FX intent miss -> DOM Skill FX Renderer`

Propriétaires :

- Combat Rules : inchangé, décide toujours `evaded` ;
- Presenter : traduit le résultat sémantique en intention FX `miss` ;
- FX Renderer : positionne et anime le label ;
- Demo CSS : style du label uniquement.

Fichiers autorisés :

- `src/core/fx/skill-fx-plan.js` ;
- `src/adapters/renderer/combat-resolution-presenter.js` ;
- `src/adapters/renderer/dom-skill-fx.js` ;
- `examples/dom-demo/demo.css` ;
- tests FX / Presenter ;
- documentation.

Domaines protégés :

- Combat Runtime ;
- Action Resolver ;
- SkillDefinition ;
- calcul des PV ;
- trajectoire projectile ;
- positions / scales ;
- Roster Session ;
- `main` ;
- `Zombicide-40k`.

Tests prévus :

- outcome `evaded` génère une intention FX `miss` ;
- outcome `hit` ne génère pas ce feedback ;
- renderer place `RATÉ` sur l'anchor cible stable ;
- le label est nettoyé après animation ;
- aucune modification des PV / règles ;
- CI complète verte.

Critère de fin :

- `RATÉ` visible localement à l'impact manqué ;
- statut `Esquive · 0 dégât` conservé ;
- CI verte ;
- preview smartphone ;
- validation utilisateur.


## Résultat technique — V9 miss-impact-feedback

Implémentation :

- nouvel intent FX `miss` produit uniquement lorsque `resolution.outcome === "evaded"` ;
- Combat Resolution Presenter relaie cet intent sans recalculer le résultat ;
- DOM Skill FX Renderer affiche `RATÉ` au centre de l'anchor stable de la cible ;
- animation courte :
  - apparition ;
  - légère montée ;
  - disparition ;
- durée visuelle : 650 ms ;
- statut global `Esquive · 0 dégât` conservé.

Invariants :

- outcome `hit` ne produit aucun `RATÉ` ;
- aucun calcul de PV/dégât dans FX ou CSS ;
- point du label = point d'impact stable ;
- nettoyage du node après animation ;
- compatible avec projectile et attaque de contact puisque le feedback dépend du résultat sémantique, pas de la forme.

Tests :

- `evaded` -> intent `miss` ;
- `hit` -> aucun intent `miss` ;
- Presenter n'appelle aucun Hit visuel pour `evaded` ;
- renderer affiche exactement `RATÉ` au bon anchor ;
- node temporaire supprimé après animation ;
- CSS du feedback protégé comme couche purement visuelle.

CI :

- SHA fonctionnel : `c56954e25ef21b1bcb6d26343d034400aeb96853` ;
- run : `36140647607` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- validation smartphone requise avant checkpoint GREEN final V9.


## Chantier actif — asset-library-architecture

Base technique :

`42bcf128b79477b01811953d96241958e095ab99`

Checkpoint de départ :

`checkpoint/lab-start-asset-library-architecture-2026-09-25`

Branche :

`work/lab-asset-library-architecture-2026-09-25`

Objectif :

- définir une architecture unique et extensible pour les assets créateurs ;
- classer proprement icônes, sprites / FX et sons ;
- préparer une bibliothèque commune GenSrpG réutilisable ;
- permettre plus tard l'ajout d'assets personnels par les créateurs sans créer une seconde logique ;
- préserver le cas minimal d'une image unique et le fonctionnement autonome du laboratoire.

Diagnostic de l'existant :

- `Asset Input` existe déjà dans `src/assets/image-source-manager.js` pour charger et valider des images temporaires ;
- les créatures de test possèdent déjà des fichiers metadata sous `assets/test/creatures/` ;
- il n'existe pas encore de registre générique pour icônes / FX / audio ;
- il n'existe pas encore de contrat de pack ni de binding entre gameplay et assetId ;
- le dossier `assets/test/` est explicitement réservé aux assets du laboratoire et ne doit pas devenir silencieusement la bibliothèque officielle GenSrpG.

Périmètre de ce lot :

DOCUMENTATION / ARCHITECTURE UNIQUEMENT.

Livrables autorisés :

- un document de conception `docs/LAB_ASSET_LIBRARY.md` ;
- synchronisation minimale de `LAB_ROADMAP.md` ;
- synchronisation minimale de `LAB_ARCHITECTURE.md` ;
- précision du rôle de `src/assets/` dans son README ;
- aucune implémentation runtime de bibliothèque ;
- aucun import utilisateur réel ;
- aucun fichier son / sprite ajouté dans ce lot.

Propriétaires définis :

- `Asset Definition` : métadonnées d'un asset ;
- `Asset Catalog` : index des assets disponibles ;
- `Asset Pack` : groupe installable / activable d'assets ;
- `Asset Binding` : références assetId depuis compétences / créatures / commandes ;
- `Asset Input` : validation et chargement du fichier réel ;
- stockage futur créateur : adaptateur séparé, jamais Core combat ;
- Presenter / FX / Audio adapters : consommation d'assetId déjà résolu, aucune autorité gameplay.

Principes obligatoires :

- aucune compétence ne dépend d'un chemin de fichier codé en dur dans l'UI ;
- les skills / créatures référencent des `assetId` stables ;
- un asset officiel et un asset personnel utilisent le même contrat ;
- les scopes `core / pack / project / user` restent distingués ;
- l'auteur, la source et la licence font partie des métadonnées ;
- un pack ne peut jamais remplacer silencieusement un asset d'un autre scope ;
- fallback explicite si un asset optionnel est absent ;
- audio, sprite et icône n'influencent jamais les règles de combat ;
- les futures durées gameplay restent dans SkillDefinition, pas dans un sprite ou un son.

Classification initiale à documenter :

- icon ;
- sprite ;
- fx ;
- sound ;
- portrait ;
- background ;
- ui.

Événements / usages à documenter :

- skill icon ;
- release ;
- travel ;
- impact ;
- hit ;
- miss / evade ;
- block ;
- reflect ;
- immune ;
- heal ;
- buff / debuff ;
- ko ;
- summon ;
- recall ;
- ui ;
- ambience.

Sources futures :

- `core` : bibliothèque commune fournie ;
- `pack` : pack thématique installé ;
- `project` : assets propres à un jeu / monde ;
- `user` : import personnel du créateur.

Tests de ce lot :

- pas de code fonctionnel nouveau, donc CI existante seulement ;
- revue de cohérence documentaire ;
- aucune dépendance à `Zombicide-40k` ;
- aucun chemin de la future bibliothèque présenté comme déjà implémenté ;
- vocabulaire aligné avec la charte et l'architecture existante.

Risques :

- créer un second Asset Input en parallèle ;
- mélanger catalogue, stockage et rendu ;
- lier les compétences à des chemins physiques au lieu d'IDs ;
- rendre obligatoire un asset riche alors que le fallback minimal doit continuer à fonctionner ;
- confondre pack officiel et asset personnel ;
- ignorer provenance / licence des assets proposés aux créateurs.

Critère de fin :

- classification officielle documentée ;
- format conceptuel AssetDefinition documenté ;
- règles de naming documentées ;
- hiérarchie des scopes documentée ;
- modèle AssetPack documenté ;
- modèle AssetBinding documenté ;
- stratégie d'import personnel documentée sans implémentation prématurée ;
- roadmap et architecture synchronisées ;
- CI verte ;
- validation utilisateur avant passage au contrat / code.


## Résultat technique — asset-library-architecture

Livrables terminés :

- nouveau document `docs/LAB_ASSET_LIBRARY.md` ;
- classification officielle initiale :
  - icon ;
  - sprite ;
  - fx ;
  - sound ;
  - portrait ;
  - background ;
  - ui ;
- catégories fonctionnelles et tags documentés ;
- scopes documentés :
  - core ;
  - pack ;
  - project ;
  - user ;
- règle d'identité :
  - `assetId` stable ;
  - indépendant du nom de fichier et du chemin ;
- format conceptuel `AssetDefinition` documenté ;
- modèle conceptuel `AssetPack` documenté ;
- modèle `AssetBinding` documenté ;
- bindings de présentation séparés de `SkillDefinition` gameplay ;
- fallbacks obligatoires documentés ;
- provenance / auteur / licence documentés ;
- flux d'import personnel documenté ;
- séparation `Asset Catalog / Storage Adapter / Asset Input` documentée ;
- expérience future de bibliothèque créateur documentée ;
- catégories audio et niveaux sprite / FX documentés ;
- ordre des prochains lots documenté.

Synchronisation :

- `LAB_ROADMAP.md` contient désormais la Phase 5B — Bibliothèque d'assets créateurs ;
- `LAB_ARCHITECTURE.md` précise la frontière Asset Input / Catalog / Binding / Storage ;
- la structure cible mentionne la future bibliothèque sans prétendre qu'elle existe déjà ;
- `src/assets/README.md` indique clairement que le runtime actuel ne supporte que l'input image et qu'aucun catalogue/audio input n'est encore implémenté.

Revue du diff depuis la base :

- uniquement :
  - documentation ;
  - README du domaine Asset Input ;
- aucun fichier JS fonctionnel modifié ;
- aucun asset média ajouté ;
- aucun changement Combat Rules / Runtime / Animation / FX ;
- aucune dépendance vers `Zombicide-40k`.

CI :

- HEAD architecture : `e697704d1377d8015bd10d52aeb3d7aec317c801` ;
- run : `36142661060` ;
- conclusion : SUCCESS.

Statut :

- architecture GREEN technique ;
- pas encore de checkpoint GREEN final de ce chantier ;
- validation utilisateur requise avant de passer au lot B : contrats `AssetDefinition / AssetPack / AssetBinding`.

## Dernier checkpoint GREEN

`checkpoint/lab-fullscreen-player-ui-v8-green-2026-09-25`

## Règle de reprise

Ne jamais reprendre uniquement depuis un résumé de conversation.

GitHub + ce fichier + les checkpoints sont la source de vérité.


## Chantier actif — asset-library-content

Date : 2026-09-25

Base exacte :

`01206d73bec5a768c14a24c40591e9e952b3f6b8`

Checkpoint de départ :

`checkpoint/lab-start-asset-library-content-2026-09-25`

Branche de travail :

`work/lab-asset-library-content-2026-09-25`

Document de référence :

`docs/LAB_ASSET_LIBRARY.md`

Objectif :

- construire et classer un premier pack réduit de contenu Core GenSrpG ;
- commencer par les capacités du laboratoire : Griffe, Boule de feu, Frappe téléportée, Plongeon aérien ;
- préparer les feedbacks génériques Hit / Miss / Esquive / KO / Invocation / Rappel ;
- ajouter uniquement des médias créés pour GenSrpG, appartenant à Sylvain, explicitement autorisés ou générés pour le projet ;
- maintenir un inventaire documentaire dans `assets/library/core/README.md`.

Périmètre autorisé :

- `assets/library/core/icons/**` ;
- `assets/library/core/sprites/**` ;
- `assets/library/core/fx/**` ;
- `assets/library/core/audio/**` ;
- `assets/library/core/README.md` ;
- `docs/LAB_CURRENT_WORK.md`.

Domaines protégés / interdits :

- aucun fichier gameplay JS ;
- aucun changement Combat Rules / Combat Runtime / SkillDefinition ;
- aucun Asset Catalog runtime ;
- aucun contrat AssetDefinition implémenté dans ce lot ;
- aucun import utilisateur ;
- aucune logique audio moteur ;
- aucun raccord des médias au Presenter / FX / combat ;
- aucun changement dans `assets/test/` ;
- aucune modification de `slyen4425-cloud/Zombicide-40k` ;
- aucun merge sur `main`.

Convention média :

- nommage `<type>_<category>_<theme-ou-element>_<variant>.<ext>` ;
- anglais techniques, minuscules, sans espaces ni accents ;
- transparence pour icônes / sprites / FX lorsque pertinent ;
- inventaire documentaire avec label, futur assetId envisagé, type, catégorie, tags, provenance, licence et usage prévu ;
- le futur assetId reste documentaire et ne constitue pas une API runtime.

Provenance initiale :

- créations originales / générées pour le projet GenSrpG ;
- auteur documentaire : GenSrpG / Sylvain + génération assistée OpenAI lorsque pertinent ;
- statut : project-created, utilisation autorisée pour GenSrpG ;
- aucune ressource extraite d'un jeu commercial ou d'une œuvre tierce.

Tests / contrôle :

- vérifier le diff après chaque lot ;
- confirmer qu'aucun fichier JS gameplay n'a changé ;
- vérifier poids et dimensions des médias ;
- vérifier la lisibilité mobile des visuels ;
- lancer / contrôler la CI disponible ;
- ne jamais déclarer CI SUCCESS en l'absence de run GitHub ;
- documenter les formats réellement ajoutés sans les présenter comme support runtime officiel.

Critère du premier lot :

- structure Core créée uniquement pour les catégories réellement alimentées ;
- inventaire documentaire présent ;
- premier sous-ensemble cohérent de médias ajouté avec provenance/licence ;
- aucun raccord runtime ;
- CI non rouge / état GitHub explicitement rapporté.


## Résultat micro-lot — Capture Cartoon Skill Icons 01

Premier pack visuel Core ajouté.

Branche :

`work/lab-asset-library-content-2026-09-25`

Commit média :

`b5fa589bac92af747b8e13b8f5c54d0d82db383b`

Contenu :

- 30 icônes de compétences en WebP 256×256 ;
- emplacement :
  - `assets/library/core/icons/skills/` ;
- source maître conservée :
  - `assets/library/core/icons/skills/source/icon_skill_capture_cartoon_sheet_source_01.png` ;
- inventaire documentaire :
  - `assets/library/core/README.md`.

Direction graphique validée pour ce lot :

- Capture / cartoon ;
- formes simples et expressives ;
- contraste fort ;
- lecture smartphone ;
- nettement moins RPG réaliste / fantasy classique ;
- cette patte sert de référence de cohérence pour les prochaines icônes de la bibliothèque vitrine.

Exemples présents :

- Griffe ;
- Boule de feu ;
- Souffle de feu ;
- Plongeon aérien ;
- Frappe téléportée ;
- Foudre ;
- Glace ;
- Eau ;
- Tornade ;
- Terre ;
- Bouclier ;
- Soin ;
- Poison ;
- Lumière ;
- Néant ;
- Dash ;
- Météores ;
- Ronces ;
- Cristal ;
- Invocation ;
- Rappel ;
- KO ;
- Sceau ;
- Rayon ;
- Impact rocheux ;
- Charge aquatique ;
- Déluge de feu ;
- Cercle arcanique ;
- Portail ;
- Barrière.

Provenance / statut :

- création originale générée spécifiquement pour GenSrpG avec OpenAI sous direction de Sylvain ;
- aucune ressource de jeu commercial extraite ;
- aucune attribution tierce identifiée ;
- usage prévu : bibliothèque Core commune / créateur.

Important :

- les futurs `assetId` du README sont documentaires uniquement ;
- aucun AssetDefinition runtime ;
- aucun Asset Catalog ;
- aucun binding ;
- aucun raccord Combat Runtime ;
- aucun SkillDefinition modifié ;
- aucun JS gameplay modifié.

Revue diff du commit média depuis son parent :

- 30 fichiers WebP ajoutés ;
- 1 planche source ajoutée ;
- 1 README d'inventaire ajouté ;
- aucun fichier JS ;
- aucun fichier Combat Rules / Runtime / Animation / FX existant modifié ;
- aucun fichier de `Zombicide-40k` touché.

Incident de concurrence Git traité proprement :

- un commit documentaire est arrivé sur la même branche pendant l'envoi ;
- aucun force-push ;
- aucun écrasement ;
- le pack média a été reappliqué au-dessus du HEAD réel via commit fast-forward.


## Sous-lot actif — fireball-sprites-clean-capture

Base :

`ac2628ac55bbae00ba09fdab543461b2f774e182`

Checkpoint de départ :

`checkpoint/lab-start-fireball-sprites-clean-capture-2026-09-25`

Branche :

`work/lab-fireball-sprites-clean-capture-2026-09-25`

Retour utilisateur :

- la planche complète Boule de feu a été fournie de nouveau ;
- le précédent découpage GitHub n'est pas exploitable visuellement : fonds/panneaux de la planche encore visibles ;
- le précédent emplacement `assets/library/core/sprites/...` est désormais contraire à la charte corrigée ;
- les visuels doivent rester dédiés Capture pour l'instant.

Diagnostic :

- les bandes existantes contiennent bien les séquences cast / impact / travel dans quatre directions ;
- elles constituent une matière source utile mais ne sont pas des sprites runtime propres ;
- la charte corrigée impose :
  - audio commun -> `assets/library/core/audio/` ;
  - visuels Capture -> `assets/library/capture/icons|sprites|fx/`.

Objectif :

- refaire le pack Boule de feu avec transparence réellement exploitable ;
- produire des frames individuelles 256×256 ;
- produire aussi des bandes horizontales propres pour lecture atlas ;
- conserver cast, impact et quatre directions de travel ;
- préparer des variantes documentaires optionnelles à partir des frames existantes lorsque possible ;
- conserver une provenance claire ;
- déposer le résultat sous `assets/library/capture/sprites/skills/fireball/` ;
- supprimer les anciennes bandes Boule de feu sous `core/sprites` une fois le remplacement vérifié.

Fichiers autorisés :

- `assets/library/capture/sprites/skills/fireball/**` ;
- anciens `assets/library/core/sprites/skills/fireball/**` uniquement pour remplacement/suppression ;
- documentation d'inventaire associée ;
- script/outillage temporaire de génération si nécessaire, à retirer avant clôture ;
- `docs/LAB_CURRENT_WORK.md`.

Domaines protégés :

- Combat Rules ;
- Combat Runtime ;
- Animation Core ;
- SkillDefinition ;
- damage / energy / timing ;
- UI combat ;
- `main` ;
- dépôt `Zombicide-40k`.

Règles de traitement :

- aucun redessin gameplay ;
- suppression du texte, numéros, cadres et fonds de planche ;
- alpha propre autour de la flamme ;
- taille de frame normalisée 256×256 ;
- noms techniques anglais et stables ;
- trajectoire écran reste responsabilité du Presenter/Renderer ;
- aucun sprite ne décide du timing ni des dégâts.

Tests / vérifications :

- chaque frame est réellement RGBA avec alpha ;
- coins des frames transparents ;
- aucun chiffre / cadre / bande de titre visible ;
- bandes atlas ont exactement `frames × 256` de largeur et 256 px de hauteur ;
- manifest et séquences correspondent aux fichiers ;
- aucun asset Boule de feu visuel final ne reste sous `core` ;
- CI existante reste verte.

Critère de fin :

- pack Capture Boule de feu propre et documenté ;
- anciennes bandes erronées retirées ;
- CI verte ;
- SHA exact communiqué.


## Sous-lot actif — fireball-asset-demo

Base :

`48cc765fc2602dc645589107abc2912d52769eb1`

Checkpoint de départ :

`checkpoint/lab-start-fireball-asset-demo-2026-09-25`

Branche :

`work/lab-fireball-asset-demo-2026-09-25`

Objectif :

- raccorder dans la Demo UI du laboratoire l'icône Capture de Boule de feu et le pack de sprites Boule de feu déjà généré ;
- remplacer uniquement le projectile visuel générique de `fireball` par le sprite/atlas Capture ;
- conserver Combat Rules, dégâts, portée, énergie et timing inchangés ;
- fournir une URL de preview testable sur smartphone.

Propriétaires concernés :

- Demo UI pour l'affichage du bouton de compétence ;
- Render Adapter / FX Renderer pour le rendu du projectile et de l'impact ;
- catalogue visuel Capture comme source d'assets.

Fichiers autorisés :

- `examples/dom-demo/demo.css` ;
- `src/ui/combat-test-ui.js` ;
- `src/adapters/renderer/dom-skill-fx.js` ;
- tests sentinelles associés ;
- `docs/LAB_CURRENT_WORK.md`.

Domaines protégés :

- Combat Rules ;
- Combat Runtime ;
- Action Resolver ;
- SkillDefinition gameplay ;
- valeurs de dégâts / énergie / portée / timing ;
- Roster Session ;
- `main` ;
- dépôt `Zombicide-40k`.

Tests prévus :

- l'icône Boule de feu provient de `assets/library/capture/icons/skills/` ;
- le projectile `fireball` utilise les frames Capture existantes ;
- les autres projectiles gardent le fallback générique ;
- le rendu ne modifie aucun résultat gameplay ;
- CI existante verte ;
- preview smartphone fournie pour validation visuelle.

Critère de fin :

- bouton Boule de feu identifiable par son icône ;
- lancement/trajet/impact visibles avec les sprites Capture ;
- aucun changement des règles de combat ;
- CI verte ;
- lien de test communiqué.


### Ajustement de périmètre avant codage

Le diagnostic du raccord réel montre que l'icône Boule de feu encore disponible dans `core/icons` doit être projetée dans l'espace visuel Capture avant utilisation dans la démo.

Fichiers supplémentaires autorisés pour ce sous-lot :

- `assets/library/capture/icons/skills/icon_skill_fireball_01.webp` ;
- `src/core/fx/skill-fx-plan.js` uniquement pour transporter l'identité visuelle de la compétence jusqu'au FX Renderer, sans règle gameplay ;
- `examples/dom-demo/demo.js` ;
- `examples/dom-demo/demo-assets.js`.

Règles :

- le mapping physique fichier -> assetId reste limité à l'adaptateur de démo ;
- les données gameplay `data/combat/skills/*.json` restent inchangées ;
- l'absence de binding visuel doit conserver le projectile générique existant ;
- aucune horloge ni dégât n'est ajouté côté UI/FX.


### Résultat technique — fireball-asset-demo

Raccord réalisé :

- l'icône Boule de feu est exposée dans `assets/library/capture/icons/skills/icon_skill_fireball_01.webp` ;
- le binding de démo utilise des `assetId` stables `pack:capture:...` séparés des données gameplay ;
- le bouton Boule de feu affiche l'icône Capture ;
- le projectile Boule de feu utilise l'atlas de travel Capture pendant son trajet réel ;
- un impact animé Capture est affiché sur un résultat `hit` ;
- les projectiles sans binding visuel conservent le fallback générique ;
- dégâts, énergie, portée et timings de `fireball.skill.json` sont inchangés ;
- aucun raccord au dépôt principal n'a été effectué.

Validation automatisée du candidat avant synchronisation documentaire :

- work SHA code : `9cb179e5590c76774b8cd15092f95d3684a723da` ;
- CI work : `36163690048` — SUCCESS ;
- preview : `preview/lab-fireball-asset-demo-2026-09-25` ;
- CI preview : `36163744348` — SUCCESS.

Validation utilisateur mobile requise avant checkpoint GREEN final.


## Retour utilisateur — fireball-asset-demo — rendu visuel NON VALIDÉ

Date : 2026-09-25

Retour smartphone de Sylvain :

- le sprite Boule de feu est techniquement raccordé mais le rendu visuel ne donne pas l'effet attendu ;
- la présence de l'asset, la CI verte et les tests automatisés ne constituent pas une validation visuelle ;
- validation smartphone : **ÉCHEC / À REPRENDRE** ;
- aucun checkpoint GREEN final ne doit être créé pour `fireball-asset-demo` tant que Sylvain n'a pas validé le rendu.

Priorité immédiate :

- diagnostic visuel et technique du raccord existant avant toute correction ;
- vérifier découpage des frames, transparence, cadrage, scaling, atlas, background-size/background-position, animation steps, conteneur `.skill-fx`, orientation, trajectoire DOM, source/impact, synchronisation avec `travelMs`, nettoyage du node et éventuelle superposition avec le fallback ;
- corriger la cause démontrée par petit lot, sans second moteur de projectile et sans modifier les règles de combat.

Invariants :

- `SkillDefinition` reste gameplay uniquement ;
- `SkillPresentationBinding / assets` reste présentation uniquement ;
- FX / Renderer n'a aucune autorité gameplay ;
- dégâts uniquement à l'impact décidé par Combat Rules / Runtime ;
- les visuels Boule de feu restent sous `assets/library/capture/`.


## Sous-lot actif — fireball-visual-fix

Base exacte :

`b4b4d85977c64278ea292c7581c0d5590d978e1d`

Checkpoint de départ :

`checkpoint/lab-start-fireball-visual-fix-2026-09-25`

Branche :

`work/lab-fireball-visual-fix-2026-09-25`

Objectif :

- diagnostiquer puis corriger le mauvais rendu visuel de la Boule de feu existante ;
- obtenir un lancement lisible, un projectile animé et correctement cadré pendant tout le trajet, puis un impact/explosion propre ;
- conserver intégralement les règles gameplay et l'horloge existantes.

Fichiers autorisés après diagnostic :

- `examples/dom-demo/demo.js` ;
- `examples/dom-demo/demo-assets.js` ;
- `examples/dom-demo/demo.css` ;
- `src/ui/combat-test-ui.js` uniquement si le binding de présentation l'exige ;
- `src/core/fx/skill-fx-plan.js` uniquement pour transporter une intention visuelle déjà décidée ;
- `src/adapters/renderer/dom-skill-fx.js` ;
- `src/adapters/renderer/combat-resolution-presenter.js` uniquement si la séquence visuelle existante est fautive ;
- `tests/unit/skill-fx.test.mjs` ;
- `tests/unit/demo-ui-boundary.test.mjs` ;
- assets Capture Boule de feu existants uniquement si le diagnostic démontre un défaut réel de cadrage/atlas ;
- documentation laboratoire.

Domaines protégés :

- `data/combat/skills/*.json` ;
- dégâts, énergie, portée, `preparationMs`, `travelMs`, `recoveryMs` ;
- Combat Rules ;
- Combat Runtime ;
- Action Resolver ;
- Roster Session ;
- Animation Core hors preuve contraire ;
- `main` ;
- dépôt `slyen4425-cloud/Zombicide-40k`.

Diagnostic obligatoire avant code :

- frames réelles / alpha / cadrage ;
- dimensions des atlas et orientation ;
- CSS `background-size` / `background-position` / `steps` ;
- dimensions et ratio du node FX ;
- transform / rotation ;
- source, cible stable et trajectoire ;
- synchronisation travel / impact ;
- coexistence éventuelle du fallback ;
- nettoyage des nodes temporaires ;
- rendu mobile.

Tests prévus :

- une seule représentation projectile Boule de feu active ;
- frame/atlas correctement cadré sans rectangle ni planche visible ;
- progression d'animation sur toute la durée `travelMs` sans changer `travelMs` ;
- impact séparé au point cible et nettoyé ensuite ;
- fallback générique inchangé pour les autres compétences ;
- aucune valeur gameplay ajoutée aux bindings/assets ;
- CI complète verte.

Risque principal :

- masquer le défaut par du CSS compensatoire alors que la cause est dans le découpage/atlas ou inversement.

Critère de fin :

- GREEN technique uniquement après tests/CI ;
- preview smartphone obligatoire ;
- aucun checkpoint GREEN final avant validation visuelle explicite de Sylvain.


### Diagnostic affiné — lecture projectile

Clarification utilisateur :

- le défaut principal n'est pas la qualité artistique brute des frames ;
- le rendu ne donne pas la sensation d'une vraie Boule de feu quittant un monstre et atteignant l'autre ;
- le noyau du projectile ne semble pas coïncider avec la trajectoire.

Causes techniques démontrées dans le raccord actuel :

1. la démo utilise toujours l'atlas `travel_lr`, quel que soit le sens réel du tir ;
2. le renderer calcule bien l'angle de trajectoire dans `--skill-fx-angle`, mais cet angle n'est jamais appliqué au visuel ;
3. la trajectoire DOM suit le centre du node, alors que le noyau lumineux de la séquence de travel est décentré dans la frame ;
4. la séquence sprite possède son propre mouvement interne, qui se superpose donc au déplacement du node et brouille la lecture du projectile.

Correction retenue :

- utiliser une séquence de travel Capture cohérente comme sprite canonique ;
- garder le déplacement du projectile exclusivement au renderer ;
- ancrer le noyau lumineux du sprite sur la trajectoire ;
- orienter le visuel selon l'angle réel source -> cible sans modifier la trajectoire ni `travelMs` ;
- séparer le shell qui se déplace du visuel sprite qui s'oriente / s'anime ;
- conserver l'impact séparé au point cible ;
- fallback générique inchangé pour les compétences sans binding.

Aucune modification gameplay n'est autorisée pour cette correction.


### Candidat technique — fireball-visual-fix

Correctif de présentation uniquement :

- l'ancien binding `travel_lr` imposé à tous les tirs a été remplacé par une séquence canonique Capture cohérente ;
- le binding déclare désormais le point du noyau lumineux du projectile (`coreAnchor`) et son orientation native (`headingRad`) ;
- le renderer sépare :
  - le shell DOM qui suit la trajectoire source -> cible ;
  - le sprite interne qui s'anime et s'oriente ;
- le noyau lumineux reste donc attaché à la trajectoire au lieu de faire suivre la trajectoire au centre arbitraire de la frame ;
- le sprite est orienté depuis l'angle réel source -> cible ;
- le déplacement reste entièrement piloté par le renderer pendant le `travelMs` gameplay existant ;
- le projectile lié démarre visible au niveau du lanceur, reste lisible pendant tout le trajet et termine sur le point cible ;
- l'impact Capture existant reste séparé et est toujours déclenché par le résultat sémantique ;
- le fallback générique des compétences sans binding reste inchangé.

Aucun changement :

- `SkillDefinition` ;
- dégâts ;
- énergie ;
- portée ;
- `preparationMs` ;
- `travelMs` ;
- `recoveryMs` ;
- Combat Runtime ;
- Action Resolver ;
- Roster Session ;
- Animation Core ;
- dépôt `Zombicide-40k`.

SHA candidat code :

`107a43e892a2a0a910e24b16e238ac134f9489ce`

CI de validation du candidat :

- workflow : `Laboratory CI` ;
- run : `36166614668` ;
- job `foundation` : SUCCESS ;
- étape `npm run ci` : SUCCESS.

Branche preview :

`preview/lab-fireball-visual-fix-2026-09-25`

Statut :

- GREEN technique uniquement ;
- validation visuelle smartphone toujours **REQUise** ;
- aucun checkpoint GREEN final avant confirmation explicite de Sylvain que la Boule de feu ressemble enfin à un vrai projectile allant du lanceur à la cible.


### Extension validée — pipeline visuel de compétence en trois phases

Retour utilisateur du 2026-09-25 :

- le projectile est mieux lisible mais reste beaucoup trop petit ;
- avant son départ, la compétence doit montrer une invocation / charge visuelle ;
- le contrat de présentation souhaité pour une compétence riche est désormais :
  1. invocation / charge ;
  2. projectile / trajet ;
  3. impact.

Décision architecture :

`SkillDefinition` reste strictement gameplay.

Le binding de présentation peut exposer séparément :

- `cast` : visuel d'invocation/charge ;
- `travel` : visuel de projectile/trajectoire ;
- `impact` : visuel d'arrivée/explosion.

Chaîne autorisée :

`Combat Runtime preparation -> Presenter cast -> Runtime release -> Presenter travel -> Runtime impact/resolution -> Presenter impact`

Invariants :

- `cast` suit la vraie durée de préparation de l'action ; il ne décide jamais du release ;
- `travel` suit le vrai `travelMs` ; il ne décide jamais de l'impact ;
- `impact` est déclenché uniquement depuis le résultat sémantique existant ;
- interruption pendant la préparation => le cast visuel est annulé/nettoyé ;
- aucune nouvelle horloge gameplay ;
- aucune valeur de dégâts, énergie, portée ou disponibilité dans le binding visuel ;
- le même contrat doit pouvoir servir plus tard à d'autres compétences.

Extension de fichiers autorisés pour ce micro-lot :

- `src/core/combat/combat-runtime.js` uniquement pour exposer un signal de démarrage d'action déjà décidée, sans modifier son timing ou sa résolution ;
- tests Runtime/Presenter correspondants.

Réglage visuel Boule de feu demandé :

- projectile nettement plus gros que le candidat précédent ;
- cast visible sur le lanceur pendant la préparation ;
- projectile au release ;
- explosion à l'impact.


### Candidat technique — pipeline visuel cast / projectile / impact

Implémentation :

- binding Boule de feu enrichi avec trois phases de présentation distinctes :
  - `cast` ;
  - `travel` ;
  - `impact` ;
- le `cast` utilise l'atlas Capture existant `sprite_skill_fireball_cast_atlas_01.png` ;
- le `travel` conserve le projectile ancré/orienté du correctif précédent ;
- taille visuelle du projectile augmentée via `displayScale: 1.75` dans le binding de présentation ;
- taille visuelle du cast configurée séparément via `displayScale: 1.35` ;
- aucun paramètre gameplay n'a été ajouté aux assets.

Raccord temporel :

- `Combat Runtime` expose désormais un callback `onStarted` purement informatif ;
- ce signal ne modifie ni l'action ni ses timestamps ;
- `Combat Test UI` route uniquement les actions de type skill vers `Presenter.presentPreparation()` ;
- `Presenter` affiche le cast pendant la vraie `preparationMs` ;
- au vrai `release`, le cast actif de cet acteur est annulé/nettoyé puis le projectile démarre ;
- si l'action est interrompue avant release, le cast est également annulé ;
- l'impact reste déclenché uniquement depuis la résolution sémantique existante.

Tests ajoutés / renforcés :

- plan FX de préparation suit exactement `action.preparationMs` ;
- renderer cast utilise l'anchor réel du lanceur ;
- handoff Presenter `cast -> release projectile` protégé ;
- signal Runtime `onStarted` vérifié sans modification de `releaseAtMs / impactAtMs / travelMs` ;
- binding Boule de feu protège les trois assetIds et le scale de projectile ;
- sentinelles existantes conservées.

SHA candidat avant synchronisation documentaire :

`3ea9f7e06bd56f2aebc0815e3dc21f07025e8273`

CI :

- workflow : `Laboratory CI` ;
- run : `36168245446` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique uniquement ;
- validation smartphone requise sur :
  1. apparition du cast pendant la charge ;
  2. disparition du cast exactement au départ ;
  3. projectile nettement plus gros et lisible ;
  4. trajet jusqu'à la cible ;
  5. explosion à l'impact ;
- aucun checkpoint GREEN final avant validation visuelle explicite de Sylvain.


### Retour utilisateur — anchors FX créature et nouveaux cast/impact

Retour smartphone :

- le pipeline cast / travel / impact est validé comme structure ;
- le cast Boule de feu actuel n'est pas visuellement satisfaisant ;
- le cast doit devenir un orbe de feu rond qui se charge ;
- le cast joueur doit être placé derrière le modèle, vers la tête / bouche ;
- le projectile doit être encore plus gros ;
- l'impact actuel doit également être remplacé ;
- les créatures doivent exposer davantage de points d'ancrage réutilisables.

Décision architecture :

Les métadonnées de créature deviennent propriétaires des points d'ancrage visuels par vue :

- `head` ;
- `mouth` ;
- `handLeft` ;
- `handRight` ;
- `tail`.

Ces anchors sont des coordonnées normalisées de présentation uniquement.

Le binding d'une compétence peut choisir :

- `castAnchor` ;
- `travelSourceAnchor` ;
- `castLayer` (`behind` / `front`).

Pour Boule de feu :

- cast depuis `mouth` ;
- cast derrière le modèle ;
- travel depuis `mouth` ;
- impact sur l'anchor cible stable existant ;
- aucun changement gameplay.

Interdits :

- aucune détection de tête dans Combat Rules ;
- aucun anchor codé dans SkillDefinition ;
- aucun dégât/timing dans les métadonnées créature ;
- aucune seconde horloge ;
- aucun changement du dépôt principal.


### Candidat technique — anchors FX + nouvel orbe/impact Boule de feu

Implémentation du sous-lot :

Métadonnées créature :

- ajout de `fxAnchors` par vue `player / opponent` ;
- anchors disponibles :
  - `head` ;
  - `mouth` ;
  - `handLeft` ;
  - `handRight` ;
  - `tail` ;
- coordonnées normalisées de présentation uniquement ;
- anchors réglés séparément pour Maraileron et Braisombre à partir de leurs quatre visuels runtime réels.

Visual Controller :

- expose `getFxAnchorFor(slotKey, anchorName)` ;
- transforme l'anchor normalisé de la créature active en point DOM courant ;
- aucun calcul gameplay.

FX Renderer :

- accepte maintenant un resolver de source d'anchor nommé ;
- le cast et le projectile peuvent donc partir d'un anchor de créature précis ;
- fallback centre historique conservé si aucun anchor n'est demandé ;
- `castLayer: behind` place le cast sous les modèles de créature ;
- impact conserve la cible spatiale stable existante ;
- le `displayScale` d'impact est désormais consommé uniquement comme paramètre visuel.

Boule de feu :

- `castAnchor: "mouth"` ;
- `travelSourceAnchor: "mouth"` ;
- `castLayer: "behind"` ;
- projectile agrandi à `displayScale: 2.3` ;
- nouveau cast Capture :
  `assets/library/capture/fx/skills/fireball/fx_skill_fireball_cast_orb_01.svg` ;
- nouveau cast = orbe circulaire lumineux de concentration ;
- nouvel impact Capture :
  `assets/library/capture/fx/skills/fireball/fx_skill_fireball_impact_burst_01.svg` ;
- nouvel impact = déflagration circulaire/radiale ;
- anciens sprites de cast/impact ne sont plus utilisés par le binding Boule de feu de la démo.

Invariants conservés :

- aucune modification de SkillDefinition ;
- aucun changement dégâts / énergie / portée / préparation / trajet / récupération ;
- aucun changement Combat Rules / Action Resolver / Combat Runtime dans ce sous-lot ;
- anchors, couche, scale et fichiers FX restent strictement présentation ;
- aucune modification de `Zombicide-40k`.

Incident CI :

- premier run `36170550207` rouge sur une sentinelle de rotation projectile dont l'attendu utilisait encore l'ancien centre de départ ;
- cause : test obsolète après passage réel au mouth anchor ;
- correction du test uniquement avec la nouvelle géométrie `mouth -> target` ;
- aucun changement fonctionnel ajouté pour contourner le test.

SHA fonctionnel avant synchronisation documentaire :

`5fb1f5d1a5c83788523cc4e9dcf57215333fec46`

CI fonctionnelle :

- workflow : `Laboratory CI` ;
- run : `36170626133` ;
- conclusion : SUCCESS.

Validation smartphone requise :

1. le cast joueur doit apparaître derrière la créature, vers la bouche/tête ;
2. l'orbe de charge doit être rond et plus lisible que l'ancien cast ;
3. le projectile doit partir de la bouche et être nettement plus gros ;
4. l'impact doit être remplacé par la nouvelle déflagration circulaire ;
5. vérifier aussi une Boule de feu adverse : la source doit utiliser la bouche correspondante à la vue adverse ;
6. aucun checkpoint GREEN final avant validation visuelle explicite.


### Retour smartphone — fireball visual fix nettement amélioré

Retour utilisateur :

- le rendu Boule de feu est désormais jugé **beaucoup mieux** ;
- quelques micro-détails peuvent encore être ajustés plus tard ;
- l'utilisateur demande encore un projectile visuellement plus gros.

Micro-ajustement présentation :

- `travel.displayScale` passe de `2.3` à `2.8` ;
- aucun timing, dégât, coût, portée ou règle de combat modifié ;
- ce changement reste strictement dans le binding de présentation.

Important :

- une nouvelle demande gameplay est apparue séparément : deux projectiles compatibles qui se rencontrent devraient pouvoir s'annuler mutuellement ;
- cette règle ne sera pas ajoutée dans le chantier visuel ;
- elle doit partir d'un nouveau checkpoint / nouvelle branche avec configuration éditable dans `SkillDefinition`.


## Chantier actif — projectile-clash-v9

Date : 2026-09-25

Base exacte :

`966d1742c7c0f9ccbf0f66cc5095d189efcd2758`

Checkpoint de départ :

`checkpoint/lab-start-projectile-clash-v9-2026-09-25`

Branche :

`work/lab-projectile-clash-v9-2026-09-25`

Retour utilisateur :

- deux Boules de feu peuvent être lancées simultanément ;
- lorsqu'elles se rencontrent en vol, elles doivent pouvoir s'annuler mutuellement ;
- cette règle doit être **éditable / data-driven comme le reste**, jamais codée en dur pour `fireball`.

Objectif :

- ajouter une règle générique de clash entre projectiles concurrents ;
- conserver Combat Runtime comme horloge unique ;
- conserver Combat Rules comme autorité du résultat ;
- faire disparaître les deux projectiles au moment du clash ;
- aucune des deux compétences annulées ne doit infliger ses dégâts à la cible ;
- rendre le comportement configurable dans `SkillDefinition`.

Contrat gameplay retenu pour ce premier jalon :

`projectileClash` :

- `mode` :
  - `none` — comportement par défaut ;
  - `mutual_cancel` — le projectile peut s'annuler avec un projectile compatible ;
- `group` :
  - identifiant éditable de compatibilité ;
  - un clash `mutual_cancel` n'est possible que si les deux projectiles portent le même groupe non vide.

Exemple Boule de feu laboratoire :

```json
"projectileClash": {
  "mode": "mutual_cancel",
  "group": "fire-orb"
}
```

Le moteur ne connaît jamais le nom `fireball`.

Règle temporelle :

- seuls deux skills de forme `projectile` mutuellement ciblés sont candidats ;
- les deux doivent être réellement en phase de trajet ;
- le point / temps de rencontre est calculé depuis leurs vrais timestamps de release et leurs vrais `travelMs` ;
- aucune durée de collision supplémentaire n'est inventée ;
- si le temps calculé se situe hors de la fenêtre de trajet commune, aucun clash ;
- à l'instant de rencontre :
  - les deux actions deviennent `clashed` ;
  - aucun hit / dégât ;
  - leurs projectiles visuels actifs sont annulés ;
  - les autres actions concurrentes restent inchangées.

Propriétaires :

- `SkillDefinition` + data : configuration éditable du clash ;
- Combat Rules / helper projectile clash : compatibilité et calcul pur du temps de rencontre ;
- `Combat Runtime` : programmation de l'événement de clash sur l'horloge existante ;
- Presenter / FX Renderer : arrêt visuel des projectiles déjà décidés comme `clashed` ;
- Demo UI : libellé seulement.

Fichiers autorisés :

- `src/contracts/skill-definition.js` ;
- `data/combat/skills/fireball.skill.json` ;
- nouveau helper sous `src/core/combat/` si nécessaire ;
- `src/core/combat/combat-runtime.js` ;
- `src/adapters/renderer/combat-resolution-presenter.js` ;
- `src/adapters/renderer/dom-skill-fx.js` ;
- `src/ui/combat-test-ui.js` pour le libellé uniquement ;
- tests unitaires / intégration correspondants ;
- documentation laboratoire.

Domaines protégés :

- formule de dégâts ;
- coût énergie ;
- portée ;
- préparation / trajet / récupération des compétences ;
- Action Resolver hors besoin démontré ;
- Animation Core ;
- Roster Session ;
- anchors / cast / impact Boule de feu validés ;
- `main` ;
- dépôt `Zombicide-40k`.

Tests prévus :

- SkillDefinition : défaut `none` ;
- validation de `mutual_cancel` + `group` ;
- configuration invalide rejetée ;
- deux projectiles même groupe, trajectoires opposées et fenêtres qui se croisent -> clash ;
- groupes différents -> aucun clash ;
- mode `none` -> aucun clash ;
- rencontre simultanée Boule de feu / Boule de feu -> zéro dégât des deux côtés ;
- rencontre décalée -> temps de collision calculé depuis les vrais timings ;
- projectile qui a déjà impacté avant le point de rencontre -> aucun clash ;
- deux projectiles visuels annulés au clash sans `cancelAll()` global ;
- aucune animation / FX ne décide du résultat ;
- CI complète verte.

Risques :

- annuler visuellement trop de FX avec une méthode globale ;
- résoudre le clash après un impact qui aurait déjà eu lieu ;
- coder un cas spécial sur l'id `fireball` ;
- recalculer une seconde horloge dans le renderer ;
- faire dépendre la collision de la position DOM au lieu des timings gameplay.

Critère de fin :

- vrai chemin data -> SkillDefinition -> Combat Rules -> Combat Runtime -> résolution `clashed` -> Presenter -> arrêt des deux projectiles ;
- aucune perte de PV pour les deux projectiles annulés ;
- comportement entièrement éditable dans les données skill ;
- CI verte ;
- preview smartphone ;
- aucun checkpoint GREEN final avant validation utilisateur.


### Résultat technique candidat — projectile-clash-v9

Configurabilité :

- nouveau champ `SkillDefinition.projectileClash` ;
- modes du premier jalon :
  - `none` ;
  - `mutual_cancel` ;
- `group` éditable pour définir les projectiles compatibles ;
- aucun test sur l'id `fireball` dans le moteur ;
- Boule de feu laboratoire :
  - `mode: "mutual_cancel"` ;
  - `group: "fire-orb"`.

Règle pure :

- nouveau helper `src/core/combat/projectile-clash.js` ;
- vérifie forme projectile, mode, groupe et ciblage réciproque ;
- calcule le temps exact de rencontre depuis :
  - timestamps de release réels ;
  - `travelMs` réels ;
- refuse un clash hors de la fenêtre de trajet commune ;
- produit deux résolutions `clashed` ;
- aucun événement `hit` ;
- aucun dégât.

Runtime :

- aucune seconde horloge ;
- les candidats clash sont insérés dans la même file temporelle que release / résolution ;
- priorité en cas de même timestamp :
  1. release ;
  2. clash ;
  3. résolution d'impact ;
- un clash retire les deux actions actives avant leurs impacts ;
- les autres actions ne sont pas annulées.

Présentation :

- `DOM Skill FX Renderer` expose `cancelProjectileFor(slot)` ;
- aucun `cancelAll()` utilisé pour cette règle ;
- le Presenter arrête uniquement le projectile de l'acteur dont la résolution est `clashed` ;
- les deux résolutions stoppent donc les deux projectiles indépendamment ;
- UI : libellé `Projectiles annulés`.

Vrai test d'intégration :

- deux Boules de feu configurées depuis le vrai fichier data ;
- énergie initiale suffisante des deux côtés ;
- les deux actions démarrent simultanément ;
- release réel à 2000 ms ;
- rencontre à 2350 ms ;
- les deux actions deviennent `clashed` ;
- aucune action active restante ;
- aucun événement `hit` ;
- PV joueur : 100 ;
- PV adversaire : 100 ;
- avancer au-delà de l'ancien impact à 2700 ms ne produit aucun dégât tardif.

Tests complémentaires :

- défaut `none` ;
- `mutual_cancel` sans groupe rejeté ;
- mode inconnu rejeté ;
- `mutual_cancel` sur une forme non projectile rejeté ;
- groupes différents => aucun clash ;
- mode désactivé => aucun clash ;
- lancement décalé => point temporel calculé correctement ;
- projectile déjà arrivé avant fenêtre commune => aucun clash ;
- annulation visuelle actor-local ;
- Presenter ne joue aucun Hit pour `clashed`.

SHA fonctionnel avant synchronisation documentaire :

`b1cce3159e0e0ff4c959ba8af1d3012881856bea`

CI fonctionnelle :

- workflow : `Laboratory CI` ;
- run : `36177389470` ;
- conclusion : SUCCESS.

Statut :

- GREEN technique ;
- aucune fusion sur `main` ;
- validation smartphone requise pour confirmer que les deux Boules de feu disparaissent bien visuellement à leur rencontre ;
- aucun checkpoint GREEN final avant cette validation.


## Chantier actif — approach-perspective-v9

Date : 2026-09-25

Base exacte :

`4f12d3742ee23cebe37ed8587e9a42f3b77389e6`

Checkpoint de départ :

`checkpoint/lab-start-approach-perspective-v9-2026-09-25`

Branche :

`work/lab-approach-perspective-v9-2026-09-25`

Retour utilisateur :

- la perspective doit rester identique pour toutes les approches spatiales ;
- quand le joueur attaque vers l'adversaire, l'attaquant s'éloigne de la caméra et doit rétrécir ;
- quand l'adversaire attaque vers le joueur, l'attaquant se rapproche de la caméra et doit grossir ;
- l'attaque aérienne montre actuellement le comportement inverse / incohérent ;
- les autres approches doivent être auditées pour le même défaut.

Diagnostic avant code :

- `ground-attack` possède déjà une correction de profondeur basée sur `targetTranslateY / arenaHeight` ;
- `aerial-attack` utilise encore des scales fixes indépendants de la profondeur ;
- `teleport-attack` utilise également des scales fixes à l'apparition cible ;
- ces deux approches ne suivent donc pas la règle de perspective déjà validée pour `ground-attack`.

Objectif :

- centraliser le calcul de perspective des approches spatiales ;
- appliquer le même sens caméra à `ground`, `aerial` et `teleport` ;
- joueur -> profondeur : scale < 1 ;
- adversaire -> caméra : scale > 1 ;
- conserver tous les timings / impacts / dégâts inchangés.

Propriétaire :

- Animation Core pour le calcul de transform visuel ;
- Creature Profile pour les bornes / intensité visuelles de perspective.

Fichiers autorisés :

- `src/core/animation/plan-animation.js` ;
- `data/profiles/drake.profile.json` ;
- `data/profiles/serpentine.profile.json` ;
- `tests/unit/special-attack-animation.test.mjs` ;
- documentation laboratoire si nécessaire.

Domaines protégés :

- SkillDefinition ;
- Combat Rules ;
- Action Resolver ;
- Combat Runtime ;
- dégâts / énergie / portée / timings ;
- projectile clash ;
- Boule de feu / assets / anchors / FX ;
- Roster Session ;
- Demo UI ;
- `main` ;
- dépôt `Zombicide-40k`.

Tests prévus :

- ground conserve le comportement actuel ;
- aerial rétrécit vers la profondeur et grossit vers la caméra ;
- teleport rétrécit vers la profondeur et grossit vers la caméra ;
- les bornes configurées restent respectées ;
- `travelMs` et le timestamp d'impact restent inchangés ;
- retour à l'échelle 1 au home ;
- CI complète verte.

Critère de fin :

- une seule règle de perspective partagée par les approches spatiales ;
- aucun calcul spécifique joueur/adversaire codé en dur ;
- le signe provient uniquement de la géométrie réelle `targetTranslateY` ;
- preview smartphone fournie ;
- aucun checkpoint GREEN final avant validation visuelle explicite.

### Candidat technique — perspective partagée des approches

Cause démontrée :

- `ground-attack` utilisait déjà la profondeur réelle de l'arène ;
- `aerial-attack` appliquait des scales fixes ;
- `teleport-attack` appliquait également des scales fixes ;
- l'incohérence provenait donc de l'Animation Core, pas du gameplay ni de la position des combattants.

Correction :

- le calcul historique `groundPerspectiveScale` devient une règle partagée `approachPerspectiveScale` ;
- le preset de perspective est déplacé vers une source unique : `profile.specialMoves.perspective` ;
- suppression des trois paramètres de perspective auparavant stockés uniquement dans `specialMoves.ground` ;
- `ground`, `aerial` et `teleport` consomment maintenant exactement le même facteur de profondeur ;
- aucune condition spéciale `player/opponent` : le signe est déterminé uniquement par `targetTranslateY / arenaHeight`.

Résultat attendu :

- joueur vers adversaire / profondeur : scale inférieur à la base ;
- adversaire vers joueur / caméra : scale supérieur à la base ;
- retour home : scale 1 ;
- tous les timings restent strictement inchangés.

Tests :

- maintien de la perspective ground existante ;
- nouveaux tests aerial dans les deux sens ;
- nouveaux tests teleport dans les deux sens ;
- bornes partagées min/max ;
- source de vérité unique du preset de perspective ;
- timestamp d'impact / `travelMs` inchangés.

CI fonctionnelle initiale :

- workflow `Laboratory CI` ;
- run `36178844966` ;
- job `foundation` : SUCCESS.

Statut :

- correction technique prête ;
- aucune modification du projectile clash ou de Boule de feu ;
- aucune modification gameplay ;
- preview smartphone à produire après synchronisation documentaire ;
- aucun checkpoint GREEN final avant validation visuelle utilisateur.

### Validation technique — approach-perspective-v9

SHA candidat avant preview :

`3d0d4e5d4c080be13c215ab4eae45736346077a3`

CI :

- workflow : `Laboratory CI` ;
- run : `36178992001` ;
- conclusion : SUCCESS.

Revue de périmètre :

- fichiers fonctionnels modifiés : profils visuels, Animation Core, tests ;
- documentation synchronisée ;
- aucun fichier Combat Rules / Runtime / Action Resolver modifié ;
- aucun fichier Boule de feu / projectile clash modifié ;
- `main` et `Zombicide-40k` inchangés.

Branche preview prévue :

`preview/lab-approach-perspective-v9-2026-09-25`

Validation utilisateur attendue :

- attaque aérienne joueur : la créature doit rétrécir en allant vers l'adversaire ;
- attaque aérienne adverse : la créature doit grossir en venant vers le joueur ;
- vérifier aussi Téléportation dans les deux sens ;
- Griffe / approche au sol doit conserver le comportement déjà correct.


### Retour smartphone — perspective présente mais trop peu perceptible

Retour utilisateur du 2026-09-25 :

- le sens attendu reste confirmé : joueur -> adversaire = rétrécissement ; adversaire -> joueur = grossissement ;
- le candidat `41a0aad655d03027bb1a14ec0f0d634f225f08e6` ne montre pas une variation suffisamment visible sur smartphone ;
- ce retour invalide la validation visuelle du candidat, sans invalider l'architecture du calcul partagé.

Diagnostic :

- le vrai chemin DOM transmet bien `targetTranslateY` et `arenaHeight` ;
- Animation Core applique bien `approachPerspectiveScale` aux trois approches ;
- le renderer compose correctement ce scale avec le scale de base de l'acteur ;
- aucune condition `player/opponent` n'est nécessaire ;
- avec l'ancien preset `strength=0.8 / min=0.82 / max=1.22`, le plus petit écart vertical représentatif du combat (environ 16 % de la hauteur d'arène) ne produisait qu'un facteur d'environ `0.872 / 1.128`, soit ±12,8 %, trop discret sur les sprites actuels.

Correction de données retenue :

- aucun changement dans `plan-animation.js` ;
- preset partagé renforcé dans les profils uniquement :
  - `perspectiveScaleStrength: 1.25` ;
  - `perspectiveScaleMin: 0.70` ;
  - `perspectiveScaleMax: 1.35` ;
- à 16 % de profondeur, la règle commune produit maintenant environ `0.80 / 1.20` avant composition propre à chaque approche ;
- ajout d'une sentinelle couvrant Ground / Aerial / Teleport à cette profondeur minimale représentative ;
- aucun timing, dégât, coût, portée, clash projectile, Boule de feu, Runtime, Action Resolver ou Demo UI modifié.

Statut :

- SHA fonctionnel du micro-lot : `e75cc08d5dce04d70f176e4a59f6971d731fa481` ;
- CI work : run `36184067123` — SUCCESS ;
- correction toujours en attente de validation visuelle smartphone ;
- aucun checkpoint GREEN final avant ce nouveau test.


### Décisions gameplay à conserver pour chantier ultérieur — déplacement et cooldowns

Décision utilisateur du 2026-09-25 :

- conserver pour l'instant la mécanique de déplacement existante ;
- le déplacement devra pouvoir être déclenché même pendant qu'un adversaire agit ou charge une capacité ;
- ne pas retravailler immédiatement cette mécanique dans le chantier perspective en cours ;
- les compétences devront disposer de temps de recharge configurables ;
- les cooldowns devront être traités de manière data-driven lors du futur chantier d'édition / correction de l'éditeur de compétences ;
- aucune rustine UI ou exception player/opponent ne doit être introduite pour ces besoins.

Statut :

- exigences enregistrées ;
- aucun changement fonctionnel effectué dans ce lot ;
- perspective visuelle conservée telle quelle pour le moment et à réévaluer plus tard.


### Lot séparé — icônes compétences et préparation des arènes

Décision utilisateur du 2026-09-25 :

- rattacher des icônes existantes aux autres capacités visibles du prototype ;
- conserver la Boule de feu et son binding actuel ;
- préparer plus tard plusieurs arènes liées au contexte de la zone de combat, par exemple caverne / forêt / neige ;
- ne pas coupler le décor d'arène aux règles de combat.

Branches du lot :

- départ : `checkpoint/lab-start-skill-icons-v9-2026-09-25` ;
- travail : `work/lab-skill-icons-v9-2026-09-25` ;
- preview : `preview/lab-skill-icons-v9-2026-09-25` ;
- base exacte : `c3051f6df1547fdfa5c4ad85d145ae6e12056c00`.

Diagnostic assets :

- `Griffe` -> `assets/library/core/icons/skills/icon_skill_claw_01.webp` ;
- `Plongeon aérien` -> `assets/library/core/icons/skills/icon_skill_aerial_dive_01.webp` ;
- `Frappe téléportée` -> `assets/library/core/icons/skills/icon_skill_teleport_strike_01.webp` ;
- l'UI possède déjà le slot générique `presentation.icon` ;
- aucune modification de `SkillDefinition` n'est nécessaire.

Périmètre fonctionnel :

- ajouter uniquement les bindings de présentation manquants ;
- ne créer aucun nouvel asset ;
- ne modifier aucun gameplay, timing, énergie, dégâts, portée ou FX ;
- ajouter un test assurant qu'une icône est résolue pour les quatre capacités actives ;
- documenter seulement l'architecture future des arènes par biome, sans l'implémenter dans ce lot.


Validation technique du lot icônes :

- SHA fonctionnel : `4220b0fa48fe0e23fd8dd6919ab4a82577363861` ;
- CI work : run `36185677495` — SUCCESS ;
- diff fonctionnel limité au binding de présentation des icônes ;
- test ajouté pour vérifier les quatre capacités actives et l'absence de faux FX sur les bindings icon-only ;
- architecture d'arène par biome documentée uniquement, non implémentée ;
- `main` et le dépôt `Zombicide-40k` inchangés.


## Sous-lot assets — Loup volcanique

Date : 2026-09-26

Objectif :

- intégrer une nouvelle créature Capture quadrupède feu/lave dans la bibliothèque globale ;
- découper les visuels validés en trois assets distincts : vue joueur 3/4 dos, vue adversaire 3/4 face, icône ;
- conserver les conventions runtime déjà utilisées par Maraileron et Braisombre ;
- enregistrer les trois assets dans le catalogue global par `assetId` stable.

Branche :

`global-assets`

Checkpoint de départ :

`checkpoint/global-assets-before-loup-volcanique-creature-2026-09-26`

SHA de base :

`16da842ef199039d86baa2f1b9207592f86ee8c4`

Fichiers autorisés :

- `assets/library/capture/creatures/loup_volcanique/**` ;
- `data/assets/catalog/global-visual-assets.v1.json` ;
- `GLOBAL_ASSET_LIBRARY.md` ;
- le présent point de reprise.

Protégé / hors périmètre :

- `main` ;
- moteur Combat Rules ;
- Animation Core ;
- GenSrpG / `Zombicide-40k` ;
- règles gameplay.

Critère de fin :

- trois fichiers WebP transparents présents et lisibles ;
- orientation adversaire vers la gauche et joueur vers la droite ;
- metadata et catalogue cohérents ;
- relecture GitHub des fichiers et du SHA final ;
- checkpoint GREEN du lot.


### Résultat sous-lot Loup volcanique

Intégration terminée sur `global-assets`.

Commit assets :

`e29828ab5a1574badf445a7d90294abedf95562e`

Fichiers ajoutés :

- `assets/library/capture/creatures/loup_volcanique/runtime/loup_volcanique_opponent.webp` — 320×320 WebP transparent, vue adversaire 3/4 face, orientée à gauche ;
- `assets/library/capture/creatures/loup_volcanique/runtime/loup_volcanique_player.webp` — 320×320 WebP transparent, vue joueur 3/4 dos, orientée à droite, sans griffes frontales visibles ;
- `assets/library/capture/creatures/loup_volcanique/runtime/loup_volcanique_icon.webp` — 192×192 WebP transparent ;
- `assets/library/capture/creatures/loup_volcanique/loup_volcanique.meta.json`.

Catalogue global mis à jour avec les trois IDs stables :

- `pack:capture:creature-loup-volcanique-opponent-01` ;
- `pack:capture:creature-loup-volcanique-player-01` ;
- `pack:capture:creature-loup-volcanique-icon-01`.

Vérifications GitHub :

- les trois blobs binaires relus depuis `global-assets` correspondent aux SHA retournés par `create_blob` ;
- metadata JSON relue et valide ;
- catalogue relu : 69 assets, dont 6 vues de créatures et 3 portraits ;
- `GLOBAL_ASSET_LIBRARY.md` synchronisé ;
- aucun fichier de `main` ni du moteur de combat n'a été modifié ;
- aucun statut CI n'est exposé pour ce commit d'assets statiques.

Le lot est prêt pour checkpoint GREEN.


## Lot — réparation des 4 arènes binaires global-assets — 2026-09-26

Objectif :

- remplacer uniquement les quatre blobs d'arènes corrompus par des WebP valides issus des quatre images utilisateur fournies ;
- conserver strictement les mêmes chemins, noms et `assetId` ;
- ne modifier ni le renderer, ni la Demo UI, ni Combat Rules, ni Runtime.

Base / branches :

- SHA de base : `64e6d769144e81fd659a4e8b3ff958febccf9083` ;
- checkpoint : `checkpoint/lab-start-arena-binary-repair-2026-09-26` ;
- travail : `work/lab-arena-binary-repair-2026-09-26` ;
- cible après validation : `global-assets`.

Fichiers autorisés :

- `assets/library/core/arenas/lava/arena_lava_01.webp` ;
- `assets/library/core/arenas/city/arena_city_01.webp` ;
- `assets/library/core/arenas/snow/arena_snow_01.webp` ;
- `assets/library/core/arenas/cave/arena_cave_01.webp` ;
- `docs/LAB_CURRENT_WORK.md` pour le suivi du lot.

Domaines protégés :

- aucun changement de code UI / renderer ;
- aucun changement de catalogue logique ou d'`assetId` ;
- aucun changement gameplay ;
- aucun changement de `main`.

Tests prévus :

- vérifier dimensions sources et sorties ;
- vérifier l'en-tête binaire WebP `RIFF....WEBP` ;
- vérifier que les quatre blobs GitHub correspondent exactement aux fichiers WebP locaux ;
- CI du dépôt ;
- test visuel de la preview loup/lave après publication.

Critère de fin :

- quatre WebP valides publiés aux chemins existants ;
- CI verte ;
- `global-assets` avancée en fast-forward uniquement après validation technique ;
- validation visuelle utilisateur avant checkpoint GREEN final.


### Résultat technique — réparation des blobs d'arènes

Les quatre images utilisateur ont été reconverties localement en WebP 1536×864 puis écrites comme vrais blobs binaires Git sur la branche de travail.

Blobs validés :

- lave : `d917a867b8b4a73c735e80c557c9e89297bfc3d2` — 308886 octets ;
- cité : `49ef1b282aeb49975b6d02f4e668d56cfbb54af8` — 270470 octets ;
- neige : `9e6bb0087d4e366396c99a1fb8c67997ee5689eb` — 252816 octets ;
- grotte : `e1d85644fc915eea88cb29a19c266d8c68b7f4e1` — 325776 octets.

Vérifications :

- les quatre sorties commencent par `RIFF....WEBP` ;
- les SHA de blobs GitHub correspondent exactement aux SHA Git calculés sur les fichiers WebP locaux ;
- les chemins et `assetId` existants sont conservés ;
- la comparaison depuis le commit de cadrage ne contient que les quatre fichiers binaires d'arène ;
- aucun fichier UI / renderer / gameplay n'a été modifié.

Commit courant du lot après restauration complète du tree Git : `334f3e30a469433fa1b53f70a44e53d6b96ebf75`.

CI de la branche de travail : run `36276128154` — SUCCESS. Publication propre sur `global-assets` autorisée sans modification UI / renderer / gameplay.


Publication candidate de la réparation :

- commit : `df260825ceb158507db51c9401831b23efc80fad` ;
- CI publication : run `36276181599` — SUCCESS ;
- `global-assets` peut être avancée en fast-forward vers le commit documentaire final de ce lot.


### Régression mobile après publication des 4 WebP — rollback de sécurité

Retour utilisateur : après publication des quatre WebP réparés sur `global-assets`, la simulation de combat se fige sur mobile.

Application de la charte §11 :

- la première modification commune au moment de la régression est le remplacement des quatre blobs d'arène ;
- aucun code UI / renderer / gameplay n'a changé dans `global-assets` ;
- par sécurité, retour immédiat aux quatre blobs présents avant la réparation, via un commit de rollback et sans réécriture d'historique ;
- objectif du rollback : retrouver exactement le comportement précédent (combat fonctionnel, arène lave éventuellement absente) avant tout nouveau diagnostic.

Base du rollback :

- `global-assets` avant rollback : `f6918a1afcf80fbcefbb37140df47289c248a1b7` ;
- checkpoint : `checkpoint/global-assets-before-arena-regression-rollback-2026-09-26` ;
- branche : `work/global-assets-arena-regression-rollback-2026-09-26` ;
- commit binaire rollback : `88fb729957a1d0a1ce75523047b07bffa75978d1`.

Règle pour la suite :

- ne pas republier les nouveaux fonds sur `global-assets` tant que la cause du gel mobile n'est pas isolée ;
- ne pas ajouter de second renderer ni de contournement UI ;
- diagnostic suivant sur branche isolée uniquement, avec validation mobile avant republication stable.


## Sous-lot — Golem moussu — 2026-09-27

Objectif :

- intégrer la nouvelle créature roche/mousse validée dans la bibliothèque Capture ;
- conserver trois ressources séparées : vue adversaire 3/4 face, vue joueur 3/4 dos et icône ;
- reprendre exactement les conventions runtime des créatures déjà présentes ;
- enregistrer les trois ressources dans le catalogue global par `assetId` stable.

Branche :

`global-assets`

Checkpoint de départ :

`checkpoint/global-assets-before-golem-moussu-2026-09-27`

SHA de base :

`f6918a1afcf80fbcefbb37140df47289c248a1b7`

Fichiers autorisés :

- `assets/library/capture/creatures/golem_moussu/**` ;
- `data/assets/catalog/global-visual-assets.v1.json` ;
- `GLOBAL_ASSET_LIBRARY.md` ;
- le présent point de reprise.

Protégé / hors périmètre :

- `main` ;
- moteur Combat Rules ;
- Animation Core ;
- renderer / Demo UI ;
- GenSrpG / `Zombicide-40k` ;
- règles gameplay.

Critère de fin :

- trois WebP transparents présents et lisibles ;
- vue adversaire orientée vers la gauche et vue joueur orientée vers la droite ;
- metadata et catalogue cohérents ;
- relecture GitHub des fichiers et SHA finaux ;
- checkpoint GREEN du lot.


### Résultat sous-lot Golem moussu

Intégration technique terminée et validée sur la branche de travail.

Commit assets :

`92da0ff2c92e34e040763ca670cda159daa66af6`

Fichiers ajoutés :

- `assets/library/capture/creatures/golem_moussu/runtime/golem_moussu_opponent.webp` — 320×320 WebP transparent, vue adversaire 3/4 face, orientée à gauche ;
- `assets/library/capture/creatures/golem_moussu/runtime/golem_moussu_player.webp` — 320×320 WebP transparent, vue joueur 3/4 dos, orientée à droite ;
- `assets/library/capture/creatures/golem_moussu/runtime/golem_moussu_icon.webp` — 192×192 WebP transparent ;
- `assets/library/capture/creatures/golem_moussu/golem_moussu.meta.json`.

Catalogue global mis à jour avec les trois IDs stables :

- `pack:capture:creature-golem-moussu-opponent-01` ;
- `pack:capture:creature-golem-moussu-player-01` ;
- `pack:capture:creature-golem-moussu-icon-01`.

Vérifications :

- les trois blobs binaires relus depuis GitHub correspondent aux SHA renvoyés par `create_blob` ;
- dimensions runtime : 320×320 / 320×320 / 192×192 ;
- transparence alpha présente sur les trois ressources ;
- metadata JSON relue et valide ;
- catalogue relu : 72 assets, dont 8 vues de créatures et 4 portraits ;
- `GLOBAL_ASSET_LIBRARY.md` synchronisé ;
- CI du commit assets : run `36277125681` — SUCCESS ;
- aucun fichier de `main`, du renderer, de Combat Rules ou de l'Animation Core n'a été modifié.

Le lot est prêt pour publication fast-forward sur `global-assets` puis checkpoint GREEN.


## Sous-lot — Guêpe cybernétique — 2026-09-27

Objectif :

- intégrer la nouvelle créature électrique/insectoïde validée dans la bibliothèque Capture ;
- conserver trois ressources séparées : vue adversaire 3/4 face, vue joueur 3/4 dos et icône ;
- reprendre les conventions runtime des créatures déjà présentes ;
- enregistrer les trois ressources dans le catalogue global par `assetId` stable.

Branche de travail :

`work/guepe-cybernetique-assets-2026-09-27`

Checkpoint de départ :

`checkpoint/lab-start-guepe-cybernetique-assets-2026-09-27`

SHA de base :

`13e83876f2f11188370f7dd16079e036d20ea0b0`

Fichiers autorisés :

- `assets/library/capture/creatures/guepe_cybernetique/**` ;
- `data/assets/catalog/global-visual-assets.v1.json` ;
- `GLOBAL_ASSET_LIBRARY.md` ;
- `docs/LAB_CURRENT_WORK.md`.

Protégé / hors périmètre :

- `main` ;
- moteur Combat Rules ;
- Animation Core ;
- renderer / Demo UI ;
- GenSrpG / `Zombicide-40k` ;
- règles gameplay.

Tests prévus :

- vérifier dimensions et transparence des trois WebP ;
- vérifier les SHA de blobs GitHub issus de `create_blob` ;
- relire metadata et catalogue ;
- vérifier la CI de la branche de travail ;
- publier sur `global-assets` uniquement en fast-forward après validation technique.

Critère de fin :

- trois WebP transparents présents et lisibles ;
- metadata et catalogue cohérents ;
- relecture GitHub des fichiers et du SHA final ;
- CI verte ;
- checkpoint GREEN sur le SHA publié.


### Résultat sous-lot Guêpe cybernétique

Intégration technique terminée et validée sur la branche de travail.

Commit assets :

`0f467729c885b4c5646937b74748d311fd3de7af`

Fichiers ajoutés :

- `assets/library/capture/creatures/guepe_cybernetique/runtime/guepe_cybernetique_opponent.webp` — 320×320 WebP transparent, vue adversaire 3/4 face ;
- `assets/library/capture/creatures/guepe_cybernetique/runtime/guepe_cybernetique_player.webp` — 320×320 WebP transparent, vue joueur 3/4 dos ;
- `assets/library/capture/creatures/guepe_cybernetique/runtime/guepe_cybernetique_icon.webp` — 192×192 WebP transparent, icône miroir validée ;
- `assets/library/capture/creatures/guepe_cybernetique/guepe_cybernetique.meta.json`.

Blobs binaires GitHub issus de `create_blob` :

- opponent : `2758fa023c862e028e1bda399461827c6a698eeb` ;
- player : `ddfbc87b0c143fc1ba0045f3bb0219ef5a3b415d` ;
- icon : `31b3e58b77f279bf60ade73c320ed1ca9a95166c`.

Catalogue global mis à jour avec les trois IDs stables :

- `pack:capture:creature-guepe-cybernetique-opponent-01` ;
- `pack:capture:creature-guepe-cybernetique-player-01` ;
- `pack:capture:creature-guepe-cybernetique-icon-01`.

Vérifications :

- metadata JSON relue et valide ;
- catalogue relu : 75 assets, dont 10 vues de créatures et 5 portraits ;
- `GLOBAL_ASSET_LIBRARY.md` synchronisé ;
- CI du commit assets : run `36278732746` — SUCCESS ;
- aucun fichier de `main`, du renderer, de Combat Rules ou de l'Animation Core n'a été modifié.

Le lot est prêt pour publication fast-forward sur `global-assets` puis checkpoint GREEN.


## Sous-lot — Chat mystique — 2026-09-27

Objectif :

- intégrer la nouvelle créature féline mystique violette validée dans la bibliothèque Capture ;
- conserver trois ressources séparées : vue adversaire 3/4 face, vue joueur 3/4 dos et icône miroir validée ;
- reprendre les conventions runtime des créatures déjà présentes ;
- enregistrer les trois ressources dans le catalogue global par `assetId` stable.

Branche de travail :

`work/chat-mystique-assets-2026-09-27`

Checkpoint de départ :

`checkpoint/lab-start-chat-mystique-assets-2026-09-27`

SHA de base :

`6b97639f3fa730520b778299720bf719fc5d4a93`

Fichiers autorisés :

- `assets/library/capture/creatures/chat_mystique/**` ;
- `data/assets/catalog/global-visual-assets.v1.json` ;
- `GLOBAL_ASSET_LIBRARY.md` ;
- `docs/LAB_CURRENT_WORK.md`.

Protégé / hors périmètre :

- `main` ;
- moteur Combat Rules ;
- Animation Core ;
- renderer / Demo UI ;
- GenSrpG / `Zombicide-40k` ;
- règles gameplay.

Tests prévus :

- vérifier dimensions et transparence des trois WebP ;
- vérifier les SHA des blobs GitHub créés ;
- relire metadata et catalogue ;
- vérifier la CI de la branche de travail ;
- publier sur `global-assets` uniquement en fast-forward après validation technique.

Critère de fin :

- trois WebP transparents présents et lisibles ;
- orientation cohérente joueur / adversaire / icône ;
- metadata et catalogue cohérents ;
- relecture GitHub des fichiers et du SHA final ;
- CI verte ;
- checkpoint GREEN sur le SHA publié.


### Résultat sous-lot Chat mystique

Intégration technique terminée et validée sur la branche de travail.

Commit assets :

`dbb7ee8f23f6cb5b2c28a450ccf1846a6317b259`

Fichiers ajoutés :

- `assets/library/capture/creatures/chat_mystique/runtime/chat_mystique_opponent.webp` — 320×320 WebP transparent, vue adversaire 3/4 face ;
- `assets/library/capture/creatures/chat_mystique/runtime/chat_mystique_player.webp` — 320×320 WebP transparent, vue joueur 3/4 dos ;
- `assets/library/capture/creatures/chat_mystique/runtime/chat_mystique_icon.webp` — 192×192 WebP transparent, icône miroir validée ;
- `assets/library/capture/creatures/chat_mystique/chat_mystique.meta.json`.

Blobs binaires GitHub issus de `create_blob` :

- opponent : `30dd6f72d561504db6467d4234c23e68a7c5a936` ;
- player : `9af7165f65f5940cf5116f76e5d5b0309fe3350d` ;
- icon : `b4ae6c11e6e3991b02291229b1018ac191d062fc`.

Catalogue global mis à jour avec les trois IDs stables :

- `pack:capture:creature-chat-mystique-opponent-01` ;
- `pack:capture:creature-chat-mystique-player-01` ;
- `pack:capture:creature-chat-mystique-icon-01`.

Vérifications :

- les trois blobs binaires relus depuis GitHub correspondent aux SHA renvoyés par `create_blob` ;
- dimensions runtime : 320×320 / 320×320 / 192×192 ;
- metadata JSON relue et valide ;
- catalogue relu : 78 assets, dont 12 vues de créatures et 6 portraits ;
- `GLOBAL_ASSET_LIBRARY.md` synchronisé ;
- CI du commit assets : run `36301245682` — SUCCESS ;
- aucun fichier de `main`, du renderer, de Combat Rules ou de l'Animation Core n'a été modifié.

Le lot est prêt pour publication fast-forward sur `global-assets` puis checkpoint GREEN.


### Publication stable — Chat mystique

Publication fast-forward effectuée sur `global-assets` depuis la branche de travail.

- SHA publié : `837d38064350e37dda08404af9c3a3b2d6ecad3d` ;
- CI publication : run `36301308420` — SUCCESS ;
- aucun changement sur `main` ;
- checkpoint GREEN final prévu : `checkpoint/lab-chat-mystique-assets-green-2026-09-27`.

Le lot est fonctionnellement clos ; la présente note documentaire constitue la clôture de reprise avant création du checkpoint GREEN final.


## Sous-lot — Renard magique doré — 2026-09-27

Objectif :

- intégrer la nouvelle créature dorée validée dans la bibliothèque Capture ;
- conserver trois ressources séparées : vue adversaire 3/4 face, vue joueur 3/4 dos et icône validée dans le même sens que l'image de référence ;
- reprendre les conventions runtime des créatures déjà présentes ;
- enregistrer les trois ressources dans le catalogue global par `assetId` stable.

Branche de travail :

`work/renard-magique-dore-assets-2026-09-27`

Checkpoint de départ :

`checkpoint/lab-start-renard-magique-dore-assets-2026-09-27`

SHA de base :

`679edb88be6ff5af534ba2e51adc36fd918e10e0`

Fichiers autorisés :

- `assets/library/capture/creatures/renard_magique_dore/**` ;
- `data/assets/catalog/global-visual-assets.v1.json` ;
- `GLOBAL_ASSET_LIBRARY.md` ;
- `docs/LAB_CURRENT_WORK.md`.

Protégé / hors périmètre :

- `main` ;
- moteur Combat Rules ;
- Animation Core ;
- renderer / Demo UI ;
- GenSrpG / `Zombicide-40k` ;
- règles gameplay.

Tests prévus :

- vérifier dimensions et transparence des trois WebP ;
- vérifier les SHA des blobs GitHub créés ;
- relire metadata et catalogue ;
- vérifier la CI de la branche de travail ;
- publier sur `global-assets` uniquement en fast-forward après validation technique.

Critère de fin :

- trois WebP transparents présents et lisibles ;
- orientation cohérente joueur / adversaire / icône ;
- metadata et catalogue cohérents ;
- relecture GitHub des fichiers et du SHA final ;
- CI verte ;
- checkpoint GREEN sur le SHA publié.


### Résultat sous-lot Renard magique doré

Intégration technique terminée et validée sur la branche de travail.

Commit assets :

`baf0ef4e2d2e65478b6458935d78ec789ba476e9`

Fichiers ajoutés :

- `assets/library/capture/creatures/renard_magique_dore/runtime/renard_magique_dore_opponent.webp` — 320×320 WebP transparent, vue adversaire 3/4 face ;
- `assets/library/capture/creatures/renard_magique_dore/runtime/renard_magique_dore_player.webp` — 320×320 WebP transparent, vue joueur 3/4 dos ;
- `assets/library/capture/creatures/renard_magique_dore/runtime/renard_magique_dore_icon.webp` — 192×192 WebP transparent, icône conservée dans le sens validé ;
- `assets/library/capture/creatures/renard_magique_dore/renard_magique_dore.meta.json`.

Blobs binaires GitHub issus de `create_blob` :

- opponent : `7b300beead2b9f9af8896a7eebf3aa61eee9c393` ;
- player : `5f0e7770cee127469bc25d6a0ecf4d1c4527b208` ;
- icon : `0f5461936946f5674a0911c0c8309d65704a97f2`.

Catalogue global mis à jour avec les trois IDs stables :

- `pack:capture:creature-renard-magique-dore-opponent-01` ;
- `pack:capture:creature-renard-magique-dore-player-01` ;
- `pack:capture:creature-renard-magique-dore-icon-01`.

Vérifications :

- les trois blobs binaires relus depuis GitHub correspondent aux SHA renvoyés par `create_blob` ;
- dimensions runtime : 320×320 / 320×320 / 192×192 ;
- metadata JSON relue et valide ;
- catalogue relu : 81 assets, dont 14 vues de créatures et 7 portraits ;
- `GLOBAL_ASSET_LIBRARY.md` synchronisé ;
- CI du commit assets : run `36302893743` — SUCCESS ;
- aucun fichier de `main`, du renderer, de Combat Rules ou de l'Animation Core n'a été modifié.

Le lot est prêt pour publication fast-forward sur `global-assets` puis checkpoint GREEN.


### Publication stable — Renard magique doré

Publication fast-forward effectuée sur `global-assets` depuis la branche de travail.

- SHA publié : `57b3dc30a848319f289d7056c8ca977d990b0593` ;
- CI publication : run `36302953172` — SUCCESS ;
- aucun changement sur `main` ;
- checkpoint GREEN final prévu : `checkpoint/lab-renard-magique-dore-assets-green-2026-09-27`.

Le lot est fonctionnellement clos ; la présente note documentaire constitue la clôture de reprise avant création du checkpoint GREEN final.


## Sous-lot — Ailevent — 2026-09-27

Objectif :

- intégrer la créature volante Ailevent validée dans la bibliothèque Capture ;
- conserver trois ressources séparées : vue adversaire 3/4 face, vue joueur 3/4 dos et icône gardée dans le même sens que l'image de référence ;
- respecter les conventions runtime légères de la bibliothèque ;
- enregistrer les trois ressources dans le catalogue global par `assetId` stable.

Branche de travail :

`work/ailevent-assets-2026-09-27`

Checkpoint de départ :

`checkpoint/lab-start-ailevent-assets-2026-09-27`

SHA de base :

`c6e29e952aa662f6cfa1dd22151bf6c1b46b573d`

Fichiers autorisés :

- `assets/library/capture/creatures/ailevent/**` ;
- `data/assets/catalog/global-visual-assets.v1.json` ;
- `GLOBAL_ASSET_LIBRARY.md` ;
- `docs/LAB_CURRENT_WORK.md`.

Protégé / hors périmètre :

- `main` ;
- Combat Rules ;
- Animation Core ;
- renderer / Demo UI ;
- GenSrpG / `Zombicide-40k` ;
- règles gameplay.

Tests prévus :

- vérifier dimensions et transparence des trois WebP ;
- vérifier les SHA des blobs GitHub créés ;
- relire metadata et catalogue ;
- vérifier la CI de la branche de travail ;
- publier sur `global-assets` uniquement en fast-forward après validation technique.

Critère de fin :

- trois WebP transparents présents et lisibles ;
- orientation cohérente joueur / adversaire / icône ;
- metadata et catalogue cohérents ;
- relecture GitHub des fichiers et du SHA final ;
- CI verte ;
- checkpoint GREEN sur le SHA publié.


### Résultat sous-lot Ailevent

Intégration technique terminée et validée sur la branche de travail.

Commit assets :

`54d3cc51283cf1af49c13c889f17f86ac19f59fe`

Fichiers ajoutés :

- `assets/library/capture/creatures/ailevent/runtime/ailevent_opponent.webp` — 320×320 WebP transparent, vue adversaire 3/4 face ;
- `assets/library/capture/creatures/ailevent/runtime/ailevent_player.webp` — 320×320 WebP transparent, vue joueur 3/4 dos ;
- `assets/library/capture/creatures/ailevent/runtime/ailevent_icon.webp` — 192×192 WebP transparent, icône gardée dans le même sens que l'image validée ;
- `assets/library/capture/creatures/ailevent/ailevent.meta.json`.

Blobs binaires GitHub issus de `create_blob` :

- opponent : `1d3d9f8da60c578397a00c109e663dc0c214c3e0` ;
- player : `9369674a57a9027d5ea437bcd3e7c56498cd18aa` ;
- icon : `6ebf4df7b02df8eb3a6150902f1e3c3dd74e4689`.

Catalogue global mis à jour avec les trois IDs stables :

- `pack:capture:creature-ailevent-opponent-01` ;
- `pack:capture:creature-ailevent-player-01` ;
- `pack:capture:creature-ailevent-icon-01`.

Vérifications :

- les trois blobs binaires relus depuis GitHub correspondent aux SHA renvoyés par `create_blob` ;
- dimensions runtime : 320×320 / 320×320 / 192×192 ;
- metadata JSON relue et valide ;
- catalogue relu : 84 assets, dont 16 vues de créatures et 8 portraits ;
- `GLOBAL_ASSET_LIBRARY.md` synchronisé ;
- CI du commit assets : run `36307434241` — SUCCESS ;
- aucun fichier de `main`, du renderer, de Combat Rules ou de l'Animation Core n'a été modifié.

Le lot est prêt pour publication fast-forward sur `global-assets` puis checkpoint GREEN.


### Publication stable — Ailevent

Publication fast-forward effectuée sur `global-assets` depuis la branche de travail.

- SHA publié : `073087880edda44126d41662929671b553855fc1` ;
- CI publication : run `36307498688` — SUCCESS ;
- aucun changement sur `main` ;
- checkpoint GREEN final prévu : `checkpoint/lab-ailevent-assets-green-2026-09-27`.

Le lot est fonctionnellement clos ; la présente note documentaire constitue la clôture avant création du checkpoint GREEN final.


## Sous-lot — Voltige — 2026-09-27

Objectif :

- intégrer la créature Voltige validée dans la bibliothèque Capture ;
- conserver trois ressources séparées : vue adversaire 3/4 face, vue joueur 3/4 dos et icône gardée dans le même sens que le modèle validé ;
- respecter les conventions runtime légères de la bibliothèque ;
- enregistrer les trois ressources dans le catalogue global par `assetId` stable.

Branche de travail :

`work/voltige-assets-2026-09-27`

Checkpoint de départ :

`checkpoint/lab-start-voltige-assets-2026-09-27`

SHA de base :

`910120bbed07f02446bcddf1f251403482706562`

Fichiers autorisés :

- `assets/library/capture/creatures/voltige/**` ;
- `data/assets/catalog/global-visual-assets.v1.json` ;
- `GLOBAL_ASSET_LIBRARY.md` ;
- `docs/LAB_CURRENT_WORK.md`.

Protégé / hors périmètre :

- `main` ;
- Combat Rules ;
- Animation Core ;
- renderer / Demo UI ;
- GenSrpG / `Zombicide-40k` ;
- règles gameplay.

Tests prévus :

- vérifier dimensions et transparence des trois WebP ;
- vérifier les SHA des blobs GitHub créés ;
- relire metadata et catalogue ;
- vérifier la CI de la branche de travail ;
- publier sur `global-assets` uniquement en fast-forward après validation technique.

Critère de fin :

- trois WebP transparents présents et lisibles ;
- orientation cohérente joueur / adversaire / icône ;
- metadata et catalogue cohérents ;
- relecture GitHub des fichiers et du SHA final ;
- CI verte ;
- checkpoint GREEN sur le SHA publié.


### Résultat sous-lot Voltige

Intégration technique terminée et validée sur la branche de travail.

Commit assets :

`83ca6c20f2b03fada9458cb462a8af2e29465c0a`

Fichiers ajoutés :

- `assets/library/capture/creatures/voltige/runtime/voltige_opponent.webp` — 320×320 WebP transparent, vue adversaire 3/4 face ;
- `assets/library/capture/creatures/voltige/runtime/voltige_player.webp` — 320×320 WebP transparent, vue joueur 3/4 dos ;
- `assets/library/capture/creatures/voltige/runtime/voltige_icon.webp` — 192×192 WebP transparent, icône conservée dans le même sens que le modèle validé ;
- `assets/library/capture/creatures/voltige/voltige.meta.json`.

Blobs binaires GitHub :

- opponent : `cdc2a898681e1dd09882f88f5d87e87b43e8c1dc` ;
- player : `77a16d275409c58d8e0e457b53e46fd289f086cd` ;
- icon : `f8152eba2bf68858ef445ded9d420cba60807047`.

Catalogue global mis à jour avec les trois IDs stables :

- `pack:capture:creature-voltige-opponent-01` ;
- `pack:capture:creature-voltige-player-01` ;
- `pack:capture:creature-voltige-icon-01`.

Vérifications :

- les trois blobs binaires relus depuis GitHub correspondent aux SHA créés ;
- dimensions runtime : 320×320 / 320×320 / 192×192 ;
- metadata JSON relue ;
- catalogue relu : 87 assets, dont 18 vues de créatures et 9 portraits ;
- `GLOBAL_ASSET_LIBRARY.md` synchronisé ;
- CI du commit assets : run `36310444320` — SUCCESS ;
- aucun fichier de `main`, du renderer, de Combat Rules ou de l'Animation Core n'a été modifié.

Le lot est prêt pour publication fast-forward sur `global-assets` puis checkpoint GREEN.


### Publication stable — Voltige

Publication fast-forward effectuée sur `global-assets` depuis la branche de travail.

- SHA publié : `8d6dbb0f52f973b70d8a21b06f22e10b37703f4f` ;
- CI publication : run `36310496761` — SUCCESS ;
- aucun changement sur `main` ;
- checkpoint GREEN final prévu : `checkpoint/lab-voltige-assets-green-2026-09-27`.

Le lot est fonctionnellement clos ; la présente note documentaire constitue la clôture de reprise avant création du checkpoint GREEN final.


## Micro-lot IMPACTS — source alpha réelle — 2026-10-03

Autorisation utilisateur : découper et déposer la planche IMPACTS fournie dans le nouveau fil.
Source exacte : PNG RGBA 1536 × 1024, SHA-256 `8a1b0ded3ed0604bd54ee01c9ea50ca5974da28b1ce1692159de481bfbed11e0`.

Bases vérifiées :
- laboratoire : `69c90ec51b4e0364ddf3107a2c062c18799104a0` ;
- travail assets : `6512fb350bd94b7d937806bfc3ed5f4e0d860d50` ;
- bibliothèque publiée : `d73ad04dbc6c3f8de492b9a503653c4c6f2e753c` ;
- checkpoint GREEN précédent : `checkpoint/lab-fire-zone-contact-sync-v1-green-2026-10-03`, `f7364b8ce1dbc285a151ac64ddeadc7c6b611c2d` ;
- main reste `3197388f2b3ee7491be6e6125a015315158cffa2`.

Branches existantes conservées : `work/lab-visual-placeholder-repair-v1-2026-10-03` et `work/global-assets-visual-placeholder-repair-2026-10-03`.

Périmètre complémentaire autorisé :
- source et provenance sous `assets/library/capture/sprites/source/` ;
- 40 PNG sous `assets/library/capture/sprites/impacts/{blade,physical,electric,water,nature}/frames/` ;
- les 5 atlas existants de ces mêmes familles ;
- `scripts/extract-impact-sprites-v1.py` ;
- `tests/unit/impact-source-alpha-v1.test.mjs` ;
- les cinq entrées impact du catalogue unique ;
- documentation d'inventaire ;
- révision de cache visuel, sentinelle de cache et preview des impacts par le renderer existant.

Les rects de texte sont exclus. Les pixels graphiques restants conservent exactement leurs RGB et alpha ; pas de suppression couleur, pas de resampling, pas de source générative de substitution. Des séparations suivant les creux d'alpha conservent les traînées obliques qui franchissent les colonnes nominales. Les titres recouvrent une partie de quelques cellules dans la source originale : ces pixels masqués ne sont pas inventés.

Propriétaires inchangés : bibliothèque globale pour les médias/catalogue, Asset Presentation pour les IDs, Render Adapter existant pour la lecture.
Combat Rules, Session, Runtime, collision, audio, progression, créatures et main sont protégés.

TDD : source originale exacte -> 40 PNG RGBA avec glows et contenu illustré -> copie des pixels source -> 5 WebP lossless -> IDs canoniques uniques -> CI -> preview.
Les 20 atlas casts/projectiles/statuts présents sur la branche de travail restent NON VALIDÉS visuellement. Ils ne font pas partie de ce micro-lot et ne doivent pas être promus silencieusement.

État : RED de contenu requis avant dépôt final. Aucun GREEN utilisateur avant validation de la preview.

### Candidat de publication limité — IMPACTS

Le micro-lot contient 5 impacts logiques, 40 PNG RGBA, 5 atlas WebP lossless et la source PNG originale : 46 fichiers image réels.
Inventaire, chemins, IDs, SHA-256 et limites : `docs/LAB_IMPACT_SOURCE_ALPHA_V1.md`.
Test de fidélité source : RED confirmé sur a65ac47 / CI 37147491596 ; implémentation sur 81bf063 / CI 37148304666 réussie.
Ce candidat reprend la base publiée d73ad04 et uniquement les cinq impacts ; les 20 autres atlas de work restent hors publication.
La CI de ce candidat doit passer avant promotion fast-forward dans global-assets.
Preview via le resolver global et Render Adapter existants, puis validation utilisateur requise avant checkpoint GREEN final.


## Micro-lot PROJECTILES — source à damier aplati — 2026-10-03

Autorisation de Sylvain : « je te donne une autre planche, enchaîne avec, rendre transparent / découpe / placer ».
Source : `Image ChatGPT 3 oct. 2026, 20_36_51.png`, 1536 × 1024, RGB, SHA-256 `ad41429d03909e3b7799eedb2d1745ec6a41b7110efc919dc4c95624268b8914`.
Diagnostic : 8 familles × 8 phases. Le damier est dans les pixels ; pas de canal alpha réel.
Mapping : feu→fire, eau→water, terre→earth, plante→thorn, électrique→electric, glace→ice, lumière→light, ombre→shadow.

Bases GitHub relues : laboratoire `bbfd1baa81d83fb77d13623a7f4be962b082f1bd`, bibliothèque publiée `b235f2b0deee0f79e4e6e1de81f05ba1b9921eec` ; CI verte sur les deux bases.
Dernier checkpoint GREEN antérieur : `checkpoint/lab-fire-zone-contact-sync-v1-green-2026-10-03`, `f7364b8ce1dbc285a151ac64ddeadc7c6b611c2d`.
Main vérifié : `3197388f2b3ee7491be6e6125a015315158cffa2` — protégé.

Checkpoints de départ sur les bases exactes :
- `checkpoint/lab-start-projectile-source-alpha-v1-2026-10-03` ;
- `checkpoint/global-assets-start-projectile-source-alpha-v1-2026-10-03`.
Branches de travail isolées, sans promouvoir les autres médias provisoires de l'ancien work :
- `work/lab-projectile-source-alpha-v1-2026-10-03` ;
- `work/global-assets-projectile-source-alpha-v1-2026-10-03`.

Objectif / propriétaire : huit IDs existants, vrais projectiles transparents ; global-assets possède médias et catalogue unique, Asset Presentation résout les IDs, Render Adapter existant lit les atlas.
Retrait du fond par imagegen en mode background-extraction, avec conservation demandée des 64 phases, positions, silhouettes, couleurs, glows et noyaux noirs. Comparaison visuelle obligatoire avec l'original ; cette étape n'est pas déclarée copie exacte des pixels RGB aplatis.
Après validation du résultat alpha, extraction sans resampling, 64 PNG RGBA, 8 atlas WebP lossless, original et dérivé RGBA archivés.

Fichiers autorisés :
- `assets/library/capture/sprites/source/projectile_elemental_*` ;
- `assets/library/capture/sprites/projectiles/{fire,water,earth,thorn,electric,ice,light,shadow}/frames/*.png` et `atlases/*.webp` ;
- les huit ressources projectile de `data/assets/catalog/global-visual-assets.v1.json` ;
- `scripts/extract-projectile-sprites-v1.py` ;
- `tests/unit/projectile-source-alpha-v1.test.mjs` ;
- `src/assets/global-visual-library.js`, `examples/dom-demo/demo-assets.js` seulement pour les métadonnées de présentation des huit projectiles ;
- `tests/unit/demo-presentation-assets.test.mjs` et sentinelle de raccord projectile si requise ;
- `examples/dom-demo/projectile-review.html`, fixture utilisant le renderer existant ;
- `docs/LAB_CURRENT_WORK.md`, `docs/LAB_PROJECTILE_SOURCE_ALPHA_V1.md`, synchronisation de `docs/LAB_CHARTE.md` sur la bibliothèque si nécessaire.

Domaines protégés : Rules, Session, Runtime, dégâts, énergie, cooldowns, collision/contact, créatures, audio, impacts validés, médias dédiés de la vraie Boule de feu, main et Zombicide-40k.
Aucun nouveau catalogue, resolver, moteur, fallback masqué, timer global ou branche par skillId.
TDD : contrat des 8 IDs et des 64 images source → RED → médias réels → inspection claire/sombre et PNG/atlas décodés → CI → preview/éditeur → validation artistique utilisateur → GREEN final.
Critère de fin : vrais binaires publiés dans global-assets, catalogue et éditeur raccordés aux mêmes IDs, renderer et export actifs, CI réussie et preview fournie.
État initial : alpha à produire, sentinelle de contenu à rendre RED. Aucun GREEN artistique avant inspection et validation utilisateur.


### PROJECTILES — médias réels extraits et raccord préparé

Détourage imagegen réellement RGBA contrôlé sur fond clair/sombre ; original JPEG RGB malgré le nom PNG, conservé inchangé (ad41429d03909e3b7799eedb2d1745ec6a41b7110efc919dc4c95624268b8914).
Dérivé RGBA : 46432a8cadff53dbfc19286d567e298f190f72ea679a631f98d8fee5e10ba50a. Inventaire : 64 PNG 256×256, 8 WebP lossless 2048×256 et 2 sources = 74 images.
Découpe pixel-identique au dérivé, hash de chaque fichier, atlas décodés égaux aux PNG, marges transparentes ; 8 IDs travel existants, seules leurs ressources changées.
TDD GitHub RED run 37151331040 : 198 pass / 1 fail attendu (source absente). Sentinelle de format corrigée sur signature JPEG réelle ; contrôle local GREEN après extraction.
Raccord présentation via les champs headingRad/coreAnchor déjà gérés par le renderer ; cache v10-projectile-source-alpha-v1 ; aucune mutation mécanique.
Rapport et preuves : docs/LAB_PROJECTILE_SOURCE_ALPHA_V1.md et JSON d'extraction ; fixture native projectile-review.html.
CI complète / publication / preview navigateur à consigner après contrôle. Aucun GREEN artistique final sans validation utilisateur.


### Contrôle réel après publication

Médias réellement stockés au commit assets `56e1d89477683e2e3327743701b4bf7c470849d8`, publiés par fast-forward de `global-assets`.
GitHub Actions **37152624189 : 199/199** ; GitHub Actions laboratoire **37152677737 : 913/913**, au commit présentation `06fd9f6b94993eee9c84ea63294abc81adc950bd`.
Les huit URLs WebP de `global-assets` répondent 200 ; SHA-256 des réponses égal à l'inventaire, et dimensions décodées 2048 × 256.
Les 80 entrées du catalogue hors ce lot restent identiques ; le catalogue garde ses 88 IDs uniques.

Preview effectivement ouverte dans le navigateur :
https://raw.githack.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/06fd9f6b94993eee9c84ea63294abc81adc950bd/examples/dom-demo/projectile-review.html
État : **8 atlas prêts**, **64 PNG chargés en 256 × 256**.
Les huit lectures natives ont été contrôlées de gauche à droite puis de droite à gauche sur fond clair : chaque résultat `arrived`, `activeCount=0` après nettoyage par l'API existante.
Inspection directe des 64 phases et de la planche dérivée sur fonds clair et sombre ; le noyau noir/violet et les fragments d'ombre restent présents.

Éditeur effectivement ouvert :
https://raw.githack.com/slyen4425-cloud/GenSrpg_labo_combat_dynamique/06fd9f6b94993eee9c84ea63294abc81adc950bd/examples/dom-demo/capture-editor-v2.html
Champ `[data-skill-travel-fx]`, rôle travel : huit choix `pack:capture:sprite-projectile-<famille>-01`, aucun ID changé.
Sélection de contrôle `pack:capture:sprite-projectile-fire-01` acceptée ; l'UI a confirmé « Capacité “Boule de feu” exportée ».
Limite de ce contrôle : le téléchargement automatique de cet export a expiré ; le contenu JSON téléchargé n'est donc pas annoncé relu.
Le lancement de combat après changement non sauvegardé est correctement refusé par l'éditeur existant. Aucun brouillon d'essai n'a été enregistré ; le rechargement restaure le projectile dédié `pack:capture:sprite-fireball-travel-01`.
La preuve de lecture des huit nouveaux médias est la fixture native dédiée, sans fallback, et non ce lancement refusé.

Capture de preview conservée : `GenSrpG_Projectiles_Preview_1791060832153.jpg`.
Les familles CASTS et STATUS gardent leur état antérieur : aucun de leurs anciens médias provisoires n'a été promu dans ce lot.
État du lot : médias réels publiés, raccord éditeur vérifié, CI technique réussie ; validation artistique finale utilisateur encore ouverte. Checkpoints de fin nommés **CI**, jamais GREEN artistique.



## 2026-10-04 — CAST/CHARGE, AURA/STATUS et ombre mobile — périmètre ouvert
- Demande Sylvain : intégrer les deux dernières planches comme les impacts/projectiles ; corriger l’ombre qui reste fixe pendant l’attaque. « Parfait » reçu sur le lot présentation précédent ; aucune validation artistique anticipée pour ces deux nouvelles planches.
- Base labo exacte : `e1d64fcad8bdf63d48d6f3938100c67c60d5fabd` (`work/lab-presentation-feedback-v1-2026-10-03`, CI 37158132052 et 37158058357 success, 923 tests). Base médias : `642587caec5457f1b5ba830bf115ca3cb7f75498` (`global-assets`, CI 37153465994 success, 199 tests).
- Dernier jalon GREEN existant relu : `checkpoint/lab-fire-zone-contact-sync-v1-green-2026-10-03` = `f7364b8ce1dbc285a151ac64ddeadc7c6b611c2d`. Checkpoints de départ et branches dédiées créés depuis les bases exactes ci-dessus.
- Source CAST/CHARGE : « Image ChatGPT 3 oct. 2026, 20_36_44.png », en réalité JPEG RGB 1536×1024, SHA256 `aac01479c103250ff2fd7cb459f7131364c089d6586d64d813b4da7c59706b69`, fond noir aplati. Cinq familles × huit phases.
- Source AURA/STATUS : « Image ChatGPT 3 oct. 2026, 20_37_03.png », en réalité JPEG RGB 1536×1024, SHA256 `bcc082152b0b5c83b34b51c890dc43bc48267751120740ad478801fcb8f19904`, damier aplati. Sept familles × huit phases.
- Audit catalogue : réutiliser les cinq IDs `pack:capture:sprite-cast-{blade,physical,electric,water,nature}-01`. Aucune famille AURA/STATUS équivalente présente dans les 88 assets actuels ; sept nouveaux IDs canoniques dans le même catalogue, aucun catalogue parallèle.
- Micro-lot ombre : distinguer la translation du sol de l’élévation dans l’AnimationPlan existant ; projeter l’ombre dans le même renderer/lifecycle que le corps, mêmes offsets/easing/durée, retour/cancel/dispose/KO compris. Le pseudo-élément fixe CSS actuel est la cause observée. Aucun nouveau moteur, timer global ou observer.
- Micro-lot CAST : alpha dérivé via imagegen, original archivé inchangé, découpe auditée, 40 frames PNG et 5 atlas WebP lossless, manifests et catalogue autoritaire.
- Micro-lot AURA/STATUS : même procédure, 56 frames PNG et 7 atlas WebP lossless ; raccord aux sélecteurs aura/statut et résolveur natif existants.
- Périmètre fichiers : plan-animation/animation-plan, dom-keyframes/dom-actor-renderer, demo-app/demo.css ; demo-assets/global-visual-library ; filtres natifs seulement si requis ; tests de vraie chaîne ; scripts/manifests/médias dans global-assets ; docs et preview dédiée.
- Protégés : `main` (`3197388f2b3ee7491be6e6125a015315158cffa2`), Zombicide-40k, gameplay, règles/IA, collisions/capteurs, sockets/export/presets, chemins et IDs Fireball dédiée, impacts/projectiles validés, réglages de lecture et échelle du lot précédent.
- Ordre : tests RED ciblés → correctif minimal → CI complète de chaque branche → publication médias par fast-forward → vérification UI réelle et rapport §34. Statut actuel : EN COURS, médias nouveaux NON LIVRÉS, aucun GREEN utilisateur.

### CAST/STATUS — RED de contenu réel
- `cast-status-source-alpha-v1.test.mjs` échoue sur les sources/manifests absents et le catalogue encore à 88. La sentinelle vérifie les octets JPEG originaux, les pixels RGBA dérivés, chaque découpe sans resampling, huit phases distinctes/texturées avec alpha partiel, détails noirs de curse, WebP VP8L, IDs/ressources/manifests et comptage réel. Aucun simple chemin placeholder ne satisfait ce contrat.


### CAST / STATUS / Ombre — livraison technique vérifiée
- Payload médias : `c87478cd9f1ba475bdc5032f3356bb27b9516f36`, 128 chemins écrits / 14 768 372 octets ; 112 images réelles (96 frames PNG + 12 atlas WebP + 4 sources), 40 anciens SVG CAST supprimés. 12 IDs concernés, catalogue total 95. Chaque blob et entrée d’arbre Git correspond à son SHA calculé localement.
- Publication global-assets par fast-forward non forcé après full CI 202/202 (run 37178014153 / job 111364613898), puis CI publication succès (37178051234). Runtime garde cette source autoritative.
- Rendu natif/ombre : full CI 948/948 au source `3bf7e7d53793e53bcb69e26a171288596384e4b8` (run 37178666223 / job 111366534498). Checkpoints intermédiaires ombre 940, natif 948 et assets 202 enregistrés.
- Éditeur réel : labels des cinq casts et sept statuts/zones visibles. Preview douze animations : 12 atlas/96 phases décodées, zéro image cassée ; loops statut 720 ms steps(8,jump-none), arrêt contrôlé, fonds clair/sombre inspectés.
- Ombre WAAPI réelle : déplacements X/Y identiques au sol dans les deux vues ; le corps peut monter à −478 px tandis que l’ombre reste à +31 px sur le sol lors de l’attaque aérienne. Contrôle milieu/contact/retour dans shadow-review ; réglages locaux Griffe restaurés à 1200/1500 ms.
- Rapport complet §34 : docs/LAB_CAST_STATUS_SOURCE_ALPHA_V1.md. Implémentation/inspection/preview techniques terminées ; validation artistique finale smartphone attendue de Sylvain, aucun GREEN utilisateur, aucun merge main. Ancienne fixture index/profil drake consignée, non modifiée dans ce lot.


## 2026-10-06 — Fumée cendre HD V1 — périmètre assets ouvert

- Demande validée par Sylvain : intégrer les quatre planches transparentes générées (charge 16, projectile 12, impact 12, aura négative 16) dans le labo combat.
- Autorité médias : branche `global-assets`, aucune seconde bibliothèque.
- Base exacte global-assets : `dff69879fb99372f9727496fb8d67a3f1cd05325`.
- Checkpoint départ : `checkpoint/global-assets-before-ash-smoke-vfx-pack-v1-2026-10-06`.
- Branche travail : `work/global-assets-ash-smoke-vfx-pack-v1-2026-10-06`.
- Propriétaire : Asset Library / catalogue global visuel. Aucun changement Animation Core, FX Core, renderer, gameplay, collision, dégâts, statuts ou Cendre aveuglante.
- Fichiers autorisés : `assets/library/capture/sprites/skills/ash_smoke/`, `assets/library/capture/sprites/source/ash_smoke_v1/`, `data/assets/catalog/global-visual-assets.v1.json`, `scripts/build-ash-smoke-vfx-pack-v1.py`, test sentinelle dédié et documentation.
- Quatre nouveaux IDs additifs prévus : cast, projectile, impact, status/aura. Aucun ID existant n'est remplacé.
- Sources originales : PNG RGBA avec canal alpha réel ; découpe cible 56 PNG RGBA 512×512, atlas WebP horizontaux.
- Critère de fin : sources verrouillées par SHA-256, 56 frames valides, 4 atlas décodables, catalogue unique cohérent, CI verte, publication par fast-forward de `global-assets`, checkpoint GREEN.
- Statut : EN COURS — bootstrap de transfert reproductible, aucun média publié avant validation CI.


### Fumée cendre HD V1 — payload généré et contrôlé

- Commit assets générés : `0c2562dad48818b3159f74d7fda485d6da0e722c`.
- Build bootstrap : run 37456037073 SUCCESS ; normalisation LF : run 37456310714 SUCCESS.
- Inventaire : 56 PNG RGBA 512×512, 4 atlas WebP (cast/status 8192×512 ; projectile/impact 6144×512), 4 sources PNG RGBA originales.
- Provenance : archive SHA-256 `50ee1a0af98a2fec27ef092aa02510a836ce1b85e0c42fb0f25659f16837b806` ; SHA-256 source et frame consignés dans `provenance.json` / `manifest.csv`.
- Alpha : les 56 frames ont des pixels transparents et non transparents ; extrema globaux 0..255 sur les quatre séquences.
- Catalogue unique : 102 assets / 55 sprites ; quatre IDs `pack:capture:sprite-ash-smoke-*`, aucun ID préexistant remplacé.
- Le CSV final contient 57 lignes réelles (header + 56 frames) ; le bootstrap temporaire et son workflow ont été supprimés du payload final.
- CI complète du payload + test sentinelle : **GREEN technique**, run `37456501645` — **207/207**, 0 échec. Publication `global-assets` autorisée après ce compte-rendu final.


### Fumée cendre HD V1 — clôture
- Artwork validé par Sylvain dans la conversation avant insertion (« Parfait ») et transparence explicitement demandée/corrigée.
- Pas de changement moteur, gameplay ou autorité : uniquement Asset Library + catalogue global + script/test de provenance.
- Prochaine étape protocolaire : checkpoint GREEN final puis fast-forward non forcé de `global-assets`; côté labo, seul le cache-buster du catalogue sera avancé sur une branche dédiée.


## 2026-10-06 — Trait de givre HD V1 — périmètre assets ouvert
- Demande Sylvain : intégrer les quatre planches validées : cast 16, projectile 12, impact 12, aura givrée 16.
- Base assets exacte : `a27e3e3e3cfbeb0920f9d496a5b7735979ebe94a`.
- Checkpoint départ : `checkpoint/global-assets-before-frost-bolt-vfx-pack-v1-2026-10-06`.
- Branche : `work/global-assets-frost-bolt-vfx-pack-v1-2026-10-06`.
- Autorité : bibliothèque `global-assets` et catalogue visuel global unique.
- Périmètre : nouveaux médias frost_bolt, sources/provenance, catalogue, build/test dédié, documentation.
- Protégés : moteur, renderer, gameplay, collisions, dégâts, énergie, cooldowns, `main`, projectile glace générique existant.
- Aura : 16 phases, 250 ms/phase ; les 8 dernières sont quasi fixes pour environ 2 s de maintien givré avant boucle.
- Critère GREEN : 56 PNG RGBA 512×512, 4 atlas WebP, 4 IDs additifs, CI verte, publication non forcée de `global-assets`, checkpoint GREEN.
- Statut : EN COURS.


### Trait de givre HD V1 — payload généré
- Build `37530496680` SUCCESS ; commit assets `cfd8c76cc4111e010520a630835842e586de9b4e`.
- 56 frames PNG RGBA 512×512, 4 atlas WebP, 4 sources WebP alpha.
- Catalogue unique : 108 assets / 61 sprites.
- Aura givrée : formation sur la première moitié puis maintien visuel quasi fixe sur les 8 dernières phases (~2 s à 250 ms/phase).
- Aucun asset glace générique remplacé.
- CI complète du payload à valider sur le commit documentaire suivant avant GREEN/publication.


## 2026-10-09 — Bulle de soin aquatique, 20 frames — lot assets

- Demande utilisateur : découper 20 frames d'une aura eau/soin, conserver 512×512 par frame, puis ajouter dans la bibliothèque Labo Combat.
- Propriétaire unique : `global-assets` + `data/assets/catalog/global-visual-assets.v1.json` ; le moteur de soin et la fiche `lib_aqua_heal` ne sont pas modifiés.
- Base exacte : `74ac3314f2d20eeadad77b439d5f229f5dacee3e` ; checkpoint `checkpoint/global-assets-before-water-healing-bubble-v1-2026-10-09` ; branche `work/global-assets-water-healing-bubble-v1-2026-10-09`.
- Périmètre : 20 WebP 512×512 avec alpha, atlas WebP 20×384, manifeste, catalogue additif d'un seul asset ID, sentinelle Node et documentation.
- Protections : anciens `healing_aura`/`regeneration`, autres sprites, combat/soin/runtime, `main`, GenSrpG et exploration.
- Limite de résolution : 512×512 est un export rééchantillonné de cellules originales ≈280×280 ; l'atlas 384 optimise la taille de texture mobile.
- Tests : dimensions RIFF/WEBP des 20 frames + atlas, ID unique, file et compte catalogue ; CI Node et structure. Ne pas appeler GREEN avant vérification de la CI et promotion `global-assets` sans force.


## 2026-10-10 — Correction visuelle Carapace de pierre (aura figée)
- **Retour utilisateur** : en mode « jouer puis conserver dernière frame », la carapace se rétracte en fin de sprite.
- **Inspection réelle GitHub** : 16 PNG de l'aura `stone_carapace` vérifiés ; carapace complète à la frame **12**, puis inversion/démontage visible frames **13–16** (la frame 16 est largement ouverte). Aucune nouvelle image générée.
- **Autorité** : `global-assets`, asset ID inchangé `pack:capture:sprite-stone-carapace-aura-01`. Conserver frame 1 à 12, vitesse 90 ms/frame, WebP lossless 6144×512 reconstruit avec pixels visibles strictement identiques aux PNG d'origine ; suppression des seuls 4 PNG dérivés inutiles. La source transport historique 16 frames, le cast 16 frames et les autres assets restent inchangés.
- **Métadonnées** : catalogue global frameCount 12, manifeste CSV, séquence, provenance SHA-256, README, script source reproductible, sentinelle VFX pack mis à jour. Mode `hold-last` reste dans la présentation de la capacité côté labo (pas de modification de gameplay ou de la valeur générale `loop` de l'asset de bibliothèque).
- **Base / checkpoint** : base `b4dd093f9e449c3a9b2e2563b1f9a87cda6eaf62`, checkpoint `checkpoint/global-assets-before-stone-carapace-aura-trim-2026-10-10`, work `work/global-assets-stone-carapace-aura-trim-v1-2026-10-10`.
- **Validation** : génération binaire sur runner (Pillow) et comparaison stricte alpha + RGB pour tous les pixels visibles des 12 frames ; suppression du workflow éphémère ; CI Node globale au commit définitif ; checkpoint GREEN et FF global-assets après réussite. Avancer la révision cache du catalogue côté `gh-pages` sur une seconde branche, avec CI Pages, puis validation visuelle smartphone séparée.

## 2026-10-10 — Pack Terre « Chute du ciel » + Impact roche ascendant : périmètre assets

- **Demande utilisateur** : découper, nommer et publier deux nouvelles planches : rocher descendant (20 frames) et impact depuis le sol vers le haut (16 frames), exports 512×512 transparents ; raccorder à la bibliothèque du Labo Combat.
- **Owner média** : branche `global-assets`, catalogue `data/assets/catalog/global-visual-assets.v1.json` ; moteur skyfall déjà disponible côté `gh-pages`. Aucune seconde bibliothèque ni nouveau projectile.
- **SHA de base exact** : `23d978a46b6ec7b4c1529d09fc231b312957567c` ; checkpoint de départ `checkpoint/global-assets-before-rock-skyfall-dual-vfx-v1-2026-10-10` ; travail `work/global-assets-rock-skyfall-dual-vfx-v1-2026-10-10`.
- **IDs additifs** : `pack:capture:sprite-falling-rock-skyfall-01` (travel 20 phases) et `pack:capture:sprite-rock-impact-upward-01` (impact 16 phases).
- **Périmètre autorisé** : `assets/library/capture/sprites/skills/falling_rock_skyfall/`, `assets/library/capture/sprites/skills/rock_impact_upward/`, catalogue, sentinelle unitaire du pack, documentation et présent journal.
- **Source / transparence** : planches originales RGBA 1402×1122 (grille 5×4) et 1254×1254 (4×4), crops puis redimensionnement de chaque phase à 512×512 ; images 512 *rééchantillonnées*, et non générées nativement en 512 ; WebP 512 avec alpha ; atlas à 384 px par cellule pour mobile.
- **Protections** : tous les autres assets et leurs IDs, `main`, `gh-pages` dans ce lot, `Zombicide-40k`, Exploration ; 103 créatures, compétences, skill `cap_earth_atk_4`, Combat Rules/Session, skyfall runtime/renderer et systèmes de collision inchangés.
- **Tests** : exactement 20 + 16 WebP 512×512 et deux atlas 7680×384 / 6144×384, manifestes cohérents, ID uniques, sans suppression du catalogue existant, CI Node complète. Checkpoint GREEN seulement après CI exacte ; ensuite fast-forward `global-assets` sous contrôle du SHA et lot laboratoire indépendant pour rafraîchir le cache catalogue et vérifier l'éditeur.
- **Validation smartphone** : distincte du GREEN technique ; aucune compétence n'est affectée automatiquement sans décision sur son binding.

### 2026-10-10 — Pack roche ciel/impact : CI code verte

- 36 WebP 512×512 alpha, 2 atlas WebP 384 par cellule, 2 identifiants uniques ; manifeste/provenance/README et sentinelle catalogues. CI `38080497789` SUCCESS sur code/catalogue SHA `166631c3e2b0affc41dee6dc74f74ae1752d3208`.
- Rapport : `docs/LAB_ROCK_SKYFALL_DUAL_VFX_ASSET_PACK_V1.md`. Attente CI du SHA documentaire pour checkpoint exact, puis publication FF sur global-assets et raccord cache labo.


## Sous-lot asset indépendant — Capture Skill Icons V2 — 2026-10-11

- Propriétaire médias : `global-assets`. Base GREEN : `d39afa6b69de7abb830f9742a5daa4b02ab8239e`.
- Départ : `checkpoint/global-assets-before-capture-skill-icons-v2-2026-10-11` ; branche `work/global-assets-capture-skill-icons-v2-2026-10-11`.
- Objet : huit icônes WebP 128 px Capture ajoutées au catalogue unique, sans modifier les compétences ni le runtime ; aucune action sur `main` ou `Zombicide-40k`.
- Fichiers autorisés : icônes et provenance sous `assets/library/capture/icons/skills/`, catalogue global, test sentinelle et documentation. Archive de transfert et workflow ponctuel retirés avant publication.
- Risques : collisions d'IDs, mauvais chemin de fichier et cache catalogue obsolète. Sentinelles : 8 SHA + dimensions + catalogue + CI complète ; vérification de l'éditeur via version de cache séparée.
- Fin : tests, checkpoint GREEN exact, fast-forward `global-assets`, raccord `gh-pages` après validation CI.

## 2026-10-11 — Cendre aveuglante : réparation WebP corrompu (en cours)

- **Retour Android utilisateur** : icône Cendre aveuglante (cap_fire_special_1) affichée anormalement.
- **Owner unique** : `global-assets` pour le fichier binaire ; `gh-pages` ne consomme que l'ID catalogue inchangé.
- **Base exacte** : `global-assets` `0c78b519588baa3535654beae6f185046beb3499`.
- **Checkpoint de départ** : `checkpoint/global-assets-before-blinding-ash-webp-repair-v1-2026-10-11`.
- **Branche** : `work/global-assets-blinding-ash-webp-repair-v1-2026-10-11`.
- **Diagnostic confirmé** : WebP `assets/library/capture/icons/skills/icon_skill_blinding_ash_01.webp` est long de 9679 octets, mais son RIFF déclare 9672 octets de payload (= 9680 octets réels) ; chunk VP8 final incomplet d'un octet. Décodage initial impossible, décodage valide après ajout d'un octet 0x00 final sans toucher à la partie graphique existante. Le SHA256 historique de provenance ne correspond déjà pas au blob actuellement déployé et sera resynchronisé.
- **Périmètre autorisé** : uniquement cet unique WebP, la provenance V1 déjà autoritaire, le test sentinelle V1 pour valider les longueurs RIFF/chunks et le SHA, ce journal et un rapport ciblé. Cache-buster du consommateur `gh-pages` dans un lot séparé après assets GREEN.
- **Protégés** : les autres 129 assets, catalogue (ID `pack:capture:icon-skill-blinding-ash-01` et chemin inchangés), exports auteurs, compétences, le moteur Combat, les 103 créatures, `main`, GenSrpG et Exploration.
- **TDD** : reproduire en RED la corruption réelle via validation RIFF/chunks sur les 6 icônes V1, restaurer l'octet final, inspecter le décodage réel WebP, vérifier provenance, CI `global-assets` au SHA final, checkpoint GREEN exact puis FF `global-assets` seulement après CI. Validation smartphone reste distincte.

### Correction Cendre aveuglante — résultats

- TDD RED `f807c789d7fc5e87b5eb8bfc6c1cbc4e82587a30`, CI `38137601918` FAILURE attendue (validation RIFF/WebP).
- Réparation ciblée `55fb10428ef88d7734e3415213ac2f7e27da2050` : 1 fichier WebP 128×128 passé de 9679 à 9680 octets, source visuelle préservée, décodage et inspection de l'image réparée OK ; SHA256 corrigé `c3631d0087fb9279c2e8be6fa2317e3e4ac26a13cf0fd0fd8558ce2122c54a97`.
- CI `38137689583` : SUCCESS sur le correctif et son test ; les cinq autres icônes V1 sont conformes.
- Rapport : `docs/LAB_BLINDING_ASH_WEBP_REPAIR_V1.md`.
- Suite protocolaire : CI sur le SHA documentaire final, checkpoint GREEN puis FF `global-assets` sous lease. Publier ensuite la révision de cache consommateur `gh-pages`, en lot distinct, sans modifier gameplay.

## 2026-10-11 — Cendre aveuglante : remplacement par l'image source originale

- Retour utilisateur : l'icône paraît toujours endommagée après l'ajout d'un octet au WebP. **Ne pas traiter le test RIFF réussi comme validation de rendu Android**.
- Autorité : `global-assets`, SHA de base `b24364147c5392a79b1eac9b1286fa11e4cd84a5`, checkpoint `checkpoint/global-assets-before-blinding-ash-source-restore-v1-2026-10-11`, branche `work/global-assets-blinding-ash-source-restore-v1-2026-10-11`.
- Nouvelle source vérifiée : fichier image original `image-gen-1(20261007-190701).png`, 1254×1254 RGBA, SHA256 `e6e0f885a335f66007ac75499502d293e61170a08a70280acd41f80a58fcc4d6` ; illustration cendre et fumée inspectée dans sa série de six images.
- Diagnostic : le correctif précédent complétait un flux WebP compressé ancien, sans revenir à sa source PNG et sans certifier son rendu en jeu. Export neuf depuis la source, puis alpha/dimensions/qualité visuelle vérifiés.
- Périmètre : remplacer uniquement `assets/library/capture/icons/skills/icon_skill_blinding_ash_01.webp` en gardant `pack:capture:icon-skill-blinding-ash-01`, modifier sa provenance V1 (SHA source et nouvelle empreinte), renforcer la sentinelle V1, ce journal et le rapport du lot. Le catalogue reste unique et ne change pas.
- Protégés : 129 autres médias, tous les exports de compétences, `configuredSkills`, les 103 créatures, Combat Core/FX, `main`, GenSrpG et Exploration.
- Critère technique : échec contrôlé avant remplacement, WebP source restauré 128×128, transparence conforme au PNG original, décodeur réel OK, CI assets verte au SHA final, checkpoint GREEN puis FF assets sous lease. Lot `gh-pages` séparé pour nouvelle révision de cache si nécessaire ; test manuel Android **obligatoire avant validation artistique**.


## Lot asset — Quatre animations Air Monster Capture — 2026-10-11

- Objectif : placer quatre VFX Air (charge, rafale projectile, tornade projectile, impact) de 20 images 512×512 avec atlas WebP transparent, nommage et manifestes, sans rattacher automatiquement une capacité.
- Propriétaire unique : bibliothèque visuelle `global-assets`, catalogue `data/assets/catalog/global-visual-assets.v1.json`. Aucun propriétaire parallèle.
- Base connue : `18b0673a17c12ba9f80f7ff539bb58b4ee20af01` (CI `38140077764` verte). Checkpoint avant travaux : `checkpoint/lab-start-capture-air-vfx-pack-v1-2026-10-11`.
- Branche : `work/lab-capture-air-vfx-pack-v1-2026-10-11`.
- Fichiers autorisés : `assets/library/capture/sprites/skills/air_*/`, quatre atlas et leurs 80 frames, fichiers de provenance/manifeste; entrée cataloguée par `assetId`, `tests/unit/capture-air-vfx-assets-v1.test.mjs`, documentation `docs/LAB_CAPTURE_AIR_VFX_ASSET_PACK_V1.md` et présent journal. Pour le transfert média exclusivement : workflow GitHub Actions temporaire à supprimer avant GREEN.
- Protégés : `main`, `Zombicide-40k`, `gh-pages` hors lot ultérieur de cache, Combat Rules/Core, FX Core, skills, `configuredSkills`, toutes les autres ressources existantes.
- Tests : 4 atlas WebP RGBA, 20 frames chacun, 512×512, SHA, sens horizontal de la bande, 4 IDs uniques, chemins et types de catalogue, CI complète et vérification de résolution catalogue réelle. Pas de faux placeholder.
- Risques : sources générées 1402×1122 (512 est un upscale), transparence des pixels faibles, temps de chargement mobile (atlas horizontal 10240×512), cache catalogue périmé ; conserver les réglages dans la source de vérité.
- Critère sortie : médias et fichiers réels dans la branche, tests verts, checkpoint GREEN sur SHA exact, publication `global-assets` uniquement en fast-forward sous lease, puis cache du Labo en lot séparé et test visuel Android.


### Addendum périmètre — sentinelles historiques du catalogue Air (2026-10-11)

- Diagnostic CI `38162048659`: les 4 nouveaux sprites font évoluer `counts.sprites` de 69 à 73 et `counts.assets` de 130 à 134 ; trois anciens tests exigent indûment les nombres historiques (`capture-flowering-meadow-assets-v1.test.mjs`, `capture-rock-skyfall-impact-assets-v1.test.mjs`, `capture-skill-icons-v2.test.mjs`).
- Extension de fichiers autorisés strictement à ces 3 sentinelles : conserver les contrôles de médias/IDs originaux, mais remplacer les égalités globales historiques par des bornes minimales, et continuer de comparer les compteurs au catalogue réel. Aucun code moteur/compétence/renderer modifié.
- Le test Air de la CI précédente ne trouvait pas encore son manifeste sur son commit ; les médias et manifestes sont apparus dans le commit bot `2d5437010a401f1851307b1c647bd72375f879e5`, sans CI déclenchée automatiquement sur ce commit. Nouvelle CI obligatoire sur le SHA avec corrections, ainsi que la vérification du contenu graphique et de la transparence.
- Archive d'export originale et aperçus inspectés localement, quatre animations visuellement distinctes. Le contrôle visuel mobile reste réservé à l'utilisateur après publication.

## Lot Capture — icône Vent arrière (plume), 2026-10-11

- Source image générée dans la conversation `plume_enchantée_dans_le_vent_céleste.png` (1254 RGB), WebP 128×128 de plume et tourbillon inspecté localement.
- Owner unique `global-assets`, base `8633466eae72e320a6cd1c017a8d8f1bc10afcf3` (CI `38163641916` SUCCESS).
- Checkpoint `checkpoint/lab-start-capture-tailwind-icon-v1-2026-10-11`; branche `work/lab-capture-tailwind-icon-v1-2026-10-11`.
- Périmètre : fichier `capture/icons/skills/icon_skill_tailwind_feather_01.webp`, provenance JSON correspondante, `data/assets/catalog/global-visual-assets.v1.json`, test dédié, corrections conservatrices de deux sentinelles historiques, journal et `docs/LAB_CAPTURE_TAILWIND_ICON_V1.md`.
- Attendu : 1 nouvelle icône `pack:capture:icon-skill-tailwind-feather-01` (Vent arrière), 135 assets / 46 icônes. SHA-256 binary `85b57236179f89b6313e063f74e41199947dd3485d017901edeee9c359d385f8`; octets Git Blob vérifiés.
- Protégés : les 134 assets précédents, gameplay et règles, créatures, compétences et slots auteur, `main`, `gh-pages` hors raccord cache en sous-lot séparé, `Zombicide-40k`, Exploration. Aucun second registre.
- Risques : anciens tests de compteurs, cache v27, ancien lien possible de compétence. CI au SHA final + checkpoint GREEN + publication FF, puis micro-lot `gh-pages` et vérifications CI/Pages. Test visuel smartphone par utilisateur.

## Note de conception future — Dernier sursaut / Esprit combatif (2026-10-12)

- Statut : **BACKLOG DE CONCEPTION UNIQUEMENT — non développé, aucun changement au combat**, à planifier après validation utilisateur.
- Dépôt propriétaire de cette note : Labo Combat ; intégration future au gameplay/progression Capture uniquement via contrats et chantier indépendant, jamais directement dans `Zombicide-40k`.
- Base documentaire vérifiée : `global-assets` au SHA `a6cb242ca62db1674aebfe0e02c1f79bd293cf84` ; CI `38275351706` SUCCESS.
- Checkpoint de départ : `checkpoint/lab-start-capture-last-stand-design-2026-10-12`.
- Branche documentaire : `work/lab-capture-last-stand-design-2026-10-12`.
- Propriétaire visé (future implémentation seulement) : Combat Rules / Combat State pour KO et sursaut ; profil de créature pour bonus ; progression/inventaire Capture pour décès définitif et pierre d'expérience. Aucun propriétaire runtime n'est modifié maintenant.
- Périmètre autorisé : présent journal, `docs/LAB_ROADMAP.md`, note `docs/LAB_CAPTURE_LAST_STAND_FUTURE.md`. Protégés : code, données de créatures, compétences, assets, moteur, CI, `main`, production et autres dépôts.
- Critère du lot : documentation cohérente, diff strictement documentaire, CI du SHA, checkpoint GREEN documentaire ; aucune preview de fonctionnalité ni test manuel de gameplay attendu.
- Prochaine action fonctionnelle : **aucune sans nouveau chantier explicitement lancé**. Les paramètres non décidés restent ouverts ; voir la note de conception.


## Lot Capture — trois icônes Air cartoon, 2026-10-13

- Demande : trois icônes Rafale / Souffle / Attaque aérienne, couleurs marron, fond clair, motifs distincts, intégration au labo combat.
- Autorité : branche canonique `global-assets` et unique catalogue visuel. Pas de changement des règles Combat, FX, animations, `main`, GenSrpG ni Exploration.
- SHA de départ : `5965d22fba72d3cee7130d05665bc4735c054413`; checkpoint : `checkpoint/global-assets-before-capture-air-icons-v1-2026-10-13`; work : `work/global-assets-capture-air-icons-v1-2026-10-13`.
- Périmètre : 3 WebP 128 px `assets/library/capture/icons/skills/`, provenance, catalogue, test dédié, adaptation additive de sentinelle Tailwind, rapport et CURRENT_WORK.
- Risques : chemins erronés, cache `gh-pages`, lisibilité sur smartphone, anciennes assertions de compteur absolu ; vérifier WebP RIFF/dimensions/SHA/uniqueness + CI réelle.
- Critère : CI GREEN sur SHA de travail, checkpoint exact, fast-forward sans force de `global-assets`. Raccord `gh-pages` en lot distinct via IDs, seulement pour les compétences existantes appropriées ; Souffle libre sans skill homonyme.
- Statut : EN COURS, validation CI et smartphone non revendiquée avant vérification.


## 2026-10-13 — Rayon électrique jaune (pack visuel, bibliothèque)
- Mission : intégrer depuis trois ZIP utilisateur Cast/Corps/Impact du rayon électrique jaune au Labo Combat, sans remplacer Jet pressurisé.
- Source d'autorité : global-assets et catalogue unique data/assets/catalog/global-visual-assets.v1.json.
- Base GREEN publiée : 6f0b006693d672c20a79d93d32582205fa3eed64 ; checkpoint préalable : checkpoint/global-assets-before-electric-beam-yellow-v1-2026-10-13 ; branche work/global-assets-electric-beam-yellow-v1-2026-10-13.
- Périmètre autorisé : assets/library/capture/sprites/skills/electric_beam_yellow/, catalogue (+3 IDs), sentinelle, documentation et journal ; supprimer les trois ZIP staging et le workflow/script temporaire après extraction contrôlée.
- Séquences : Cast 20 frames (60 ms), Corps 12 (45 ms, loop), Impact 12 (45 ms, once), 512x512 ; 60 frames sources, 5 atlas WebP et 3 planches. BeamStart distinct non généré ; n'emprunter aucun sprite à Jet pressurisé.
- Domaines protégés : 138 assets précédents, toutes compétences et créatures, FX/Combat Core, main, Zombicide-40k, Exploration et gh-pages tant que le lot assets n'est pas GREEN.
- Tests : ZIP exacts, manifestes SHA, chemins, transparence PNG/WebP, résolution catalogue, CI SHA exact, checkpoint GREEN, fast-forward global-assets ; sous-lot gh-pages distinct pour cache et résolveur, puis test Android.
- Risques : upscale de 1402x1122 vers 512x512, poids mobile et raccord visuel ; aucune validation artistique avant essai réel.
- Statut : extraction en cours, pas de publication déclarée avant gates.


### Rayon électrique jaune — extraction et catalogue (2026-10-13)
- Transfert des 3 ZIP utilisateur contrôlé par workflow one-shot : 73 médias/fichiers canonisés, 60 frames PNG, 5 atlas WebP, 3 sources, manifests ; ZIP staging supprimés. CSV normalisé LF (l'outil git diff refusait les CRLF comme espaces fin de ligne) sans toucher au contenu graphique.
- Ajout de 3 IDs dans le catalogue canonique (+3 sprites, 141 assets / 76 sprites), sans capacité auteur modifiée ; Cast 20, Beam body 12, Impact 12, format de Jet pressurisé ; le 4e visuel beamStart demeure facultatif et inexistant pour le nouveau pack.
- Suppression dans ce commit du workflow et script d'import temporaires ; test de présence, SHA et non-régression ; rapport docs/LAB_CAPTURE_ELECTRIC_BEAM_YELLOW_V1.md.
- État : code asset prêt à gate CI ; promotion global-assets puis raccord cache gh-pages seulement après validation réelle des runs du SHA final.


### Sentinelle ancienne Air — nouvelle extension additive du catalogue
- CI initiale du SHA 137170772b3fab4aa424dc1223619496ded9ffeb / run 38380314214 : échec de l'unique assertion historique imposant count.sprites === 73, alors que le catalogue compte bien 76 après l'ajout demandé ; tests images Air existantes inchangés.
- Périmètre autorisé étendu uniquement à tests/unit/capture-air-vfx-assets-v1.test.mjs : convertir la comparaison 73 exacte en plancher >=73, et garder la comparaison réelle des compteurs catalogue, les 4 IDs Air originaux, les SHA des 80 frames et leurs alphas. CI complète requise sur SHA suivant.


## 2026-10-13 — Pack de huit icônes Capture (publication en bibliothèque)
- Demande : placer et nommer les 8 créations suivantes : Croc électrique, Beam électrique, Attaque téléporte, Armure de pointe, Miroir magique, Drain de vie, Comète, Pique de pierre.
- Charte LIVE §§14,15-19,32,34,35 vérifiée; base `ffed974c51d58d59a2e5cf20fd9eca00d76ec111`, checkpoint départ `checkpoint/global-assets-before-eight-skill-icons-v1-2026-10-13`, work `work/global-assets-eight-skill-icons-v1-2026-10-13`.
- Propriétaire : catalogue `global-assets`, 8 WebP 128×128 sous `assets/library/capture/icons/skills/`, provenance, test exact média, docs/journal uniquement; futur lot consommateur `gh-pages` séparé.
- Protégés : 141 assets initiaux, toutes données de compétence/roster, moteurs et règles combat, `main`, Zombicide-40k, Exploration.
- Gates : Git blobs réels et hash sourcés, CI SHA exact, checkpoint GREEN, publication FF uniquement ; preview réelle et essai smartphone côté produit.
- Statut : chantier en vérification, ne pas déclarer GREEN avant CI finale.


## Lot parallèle assets — Bulle de feu expansive (2026-10-15)

- **Objet** : déposer la séquence FX *Bulle de feu expansive* (20 frames) préparée à partir de la source générée dans la conversation ; préparation asset sans ajout de mécanique de combat.
- **Dépôt / autorité** : `slyen4425-cloud/GenSrpg_labo_combat_dynamique`, branche propriétaire `global-assets`, périmètre visuels Capture uniquement.
- **Base SHA** : `e55fea3b559c348be596d7c16250808a39c315a1` (HEAD `global-assets` relevé avant chantier).
- **Checkpoint** : `checkpoint/global-assets-before-fire-bubble-expansion-v1-2026-10-15`.
- **Branche de travail** : `work/global-assets-fire-bubble-expansion-v1-2026-10-15`.
- **Propriétaire** : Asset Input / Capture Visual Asset Library ; l'effet visuel ne décide jamais si une cible est au sol/en l'air, ni de la collision.
- **Fichiers autorisés** : `assets/library/capture/sprites/skills/fire_bubble_expansion/**`, `data/assets/catalog/global-visual-assets.v1.json` (une entrée additive), `tests/unit/capture-fire-bubble-expansion-assets-v1.test.mjs`, `docs/LAB_FIRE_BUBBLE_EXPANSION_V1.md`, ce bloc de `LAB_CURRENT_WORK.md`.
- **Hors périmètre protégé** : `main`, `gh-pages` avant validation, `Zombicide-40k`, combat rules, FX runtime, UI, données de créatures et autres assets.
- **Tests prévus** : 20 WebP RGBA différents 512×512, ordre/identifiants, alpha, atlas WebP 7680×384, unicité de l'assetId, référence catalogue et compteurs, sentinelles de tests existants, revue des fichiers et CI.
- **Risques** : source initiale 1402×1122 en grille 5×4 (agrandissement à 512 et non résolution source native 512) ; atlas horizontal 7680px ; usages en combat dépendant d'un réglage séparé de capacité.
- **Fin** : publication contrôlée et vérification CI ; GREEN uniquement si la CI est verte, la source runtime est mise à jour et la validation visuelle requise faite. Ne pas revendiquer un test mobile non effectué.


## 2026-10-18 — Requin, Scarabacier et Venombre : assets Capture (lot de trois)

- **Objectif** : déposer 9 fichiers image WebP réels issus des 3 planches approuvées : 3 face (opponent), 3 dos (player), 3 icônes ; ajouter les métadonnées et 9 IDs au catalogue.
- **Base SHA** : `1f78ef9a71841836391e7d298b27b23e1854e13e` sur `global-assets` avant modification.
- **Checkpoint de départ** : `checkpoint/global-assets-before-three-creatures-2026-10-18`.
- **Branche chantier** : `work/global-assets-three-creatures-2026-10-18`.
- **Propriétaire** : Capture Visual Asset Library / Asset Input, aucune modification Combat Rules ou du runtime.
- **Fichiers autorisés** : `assets/library/capture/creatures/{requin,scarabacier,venombre}/**`, `data/assets/catalog/global-visual-assets.v1.json`, `docs/LAB_THREE_CREATURES_ASSETS_2026-10-18.md`, `tests/unit/capture-three-creatures-assets.test.mjs`, ce bloc.
- **Zones protégées** : `main`, le moteur, les créatures déjà publiées, `Zombicide-40k`.
- **Tests** : présence et signature des 9 binaires ; dimension, canal alpha, unicité IDs, résolution catalogue et preview réelle, revue du diff, CI si disponible.
- **Risques** : cadrage des extrémités fines lors du découpage des planches ; ajustement optionnel ultérieur des `fxAnchors` sur essais réels.
- **Fin** : publication sur `global-assets` après vérification ; GREEN uniquement avec validations complètes.
