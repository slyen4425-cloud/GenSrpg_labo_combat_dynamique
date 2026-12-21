# Miroir horizontal des combattants ATB (NON GREEN)

Base : c2f7706066c04289b1f2dce046bb7c1dfe487d01. Branche temporaire : work/atb-side-sprite-mirror-20261221.
Checkpoint START : checkpoint/lab-start-atb-side-sprite-mirror-2026-12-21.

- Le mode ATB horizontal réutilise la vue face (champ existant Front) pour chaque combattant. Importer à cet emplacement les sprites de profil orientés à droite : fixe, idle, mouvement, attaque, KO. Aucun fichier gauche supplémentaire.
- Le miroir est un transform de présentation de la motion, appliqué après les translations/rotations/échelles existantes. La position de la cible détermine le sens ; à égalité, conserver le dernier sens.
- Les marqueurs du masque de collision suivent la motion ; la silhouette d'ombre et ses points d'ancrage sont réfléchis dans le même sens. L'esquive séparée utilise également ce sens.
- Pas de mutation du catalogue, des règles de combat, des durées, ni du mode temps réel face/dos.

Validation : tests unitaires (direction, masque asymétrique, transformations), navigateur sur le rendu réel, CI sur SHA exact. Pas de publication Hub avant validation.
