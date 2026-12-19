# Manteor (équilibrage), Frénésie carnassière, impacts de collision — 19 décembre 2026

## Manteor
- Compétence 3 renommée **Piqué de la mante** (mécanique inchangée, id `manteor-plongeon-des-ailes`).
- Compétence 4 renommée **Voile d'écailles** (id `manteor-poussiere-d-ailes`) : 20 dégâts de Nature (au lieu de 6) ; le statut ralentit désormais **les projectiles de la cible** de 30 % pendant 6 s, au lieu de ses approches.
- Ultime **Moisson des sept lames** : 70 dégâts physiques (au lieu de 50), ignore 100 % de la Défense globale ; 20 dégâts (ignorant aussi la Défense) à chaque adversaire en réserve.

## Nouveau réglage : `approach_time_modifier.appliesTo`
Champ optionnel : `approach` (défaut, comportement historique : approches sol/air/souterraines), `projectile` (temps de vol des projectiles lancés par la créature porteuse), `all`. Le bonus permanent de créature (`approachTimeModifierPct`) ne touche jamais les projectiles. Éditeur : liste « Trajets concernés ».

## Frénésie carnassière (Selachombre)
Cause du « RATÉ » systématique : compétence au contact avec approche au sol mais `travelMs: 0`. En mode de contact visible, le runtime n'inflige le coup que si le modèle touche visuellement la cible ; une approche de 1 ms se termine avant toute image de contact → résolution « esquivé » → RATÉ, et la canalisation ne démarre jamais. Correction : `travelMs: 1000` (comme les autres attaques au sol). Dégâts : 12 physiques par morsure (+4 Glace sous Traque) × 3 = 36 à 48 (au lieu de 21 à 30), au niveau des autres compétences de rang 4 (~40). Garde-fou : test « aucune attaque au contact au sol du Showcase avec 0 ms ».

## Collision de projectiles
Cause : quand un projectile survit, seul le perdant reçoit `clashed`, et le plan d'effets ne dessinait l'impact que si l'id du perdant était alphabétiquement avant celui de l'autre (« opponent » < « player ») : un projectile joueur battu par un projectile adverse plus fort n'avait aucun impact. Correction : le perdant possède toujours l'impact ; en annulation mutuelle un seul côté le dessine (pas de doublon). Si le sprite d'impact manque, on reprend celui de l'autre projectile, sinon un éclat générique.

## Lot 2 (19/12/2026, après test auteur)
- Manteor : réglages de l'export auteur repris tels quels (échelles idle/mouvement/attaque, point « bouche » face et dos, ordre des éléments Air puis Nature).
- Compétences de Manteor : casts placés sur « bouche » à 50 % d'opacité ; Voile d'écailles reçoit un cast (sprite-cast-nature-01) et un projectile de la bibliothèque (Poussière d'oubli, `sprite-skill-ephemus-poussiere-oubli-v1`) qui part de la bouche. Tout reste modifiable dans l'éditeur (onglet présentation de la compétence).
- Statistiques Physique et des 13 éléments : 1 point = +0,5 % de dégâts du canal et +0,25 % de résistance (au lieu de +1 % / +1 %). Valeurs dans `data/capture/monster-capture-stat-registry.v1.json`, modifiables dans l'éditeur des statistiques.
