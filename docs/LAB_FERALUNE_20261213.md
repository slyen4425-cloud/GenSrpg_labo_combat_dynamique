# Féralune — mythique, version spectrale

Ombre, 150 PV, vitesse 25, physique 10, défense 10, ombre 20. Aucun marqueur. Griffes 12 physique ; Hurlement 16 Ombre + stun 2 s si statut exact Forme spectrale ; Pacte 20 Ombre + drain 100 % des PV réels si spectrale ; Forme spectrale 20 s immatérielle, +25 % dégâts, coût 4, recharge 45 s ; Éclipse 80 Ombre + drain 100 % si spectrale, une fois/combat. Les conditions génériques source_status_id sont évaluées à l'impact via le moteur existant, non via des règles spécifiques à une créature. Le statut exact évite le déclenchement par un autre bouclier ou une autre immunité. L'ancien ID de Traque reste stable, son nom et ses effets sont remplacés.

## Visuels
Cinq icônes et effets du catalogue, modèles auteur, bouche face/dos. Idle moteur provisoire. Les huit animations originales ont été retrouvées dans feralune.zip (bibliothèque auteur, 11 décembre), mais ne sont pas présentes dans le catalogue global-assets ni raccordées dans la fiche de la PR. Aucun fichier redimensionné ne doit remplacer ces sources. Aucun déploiement PWA avant validation.

## Calibrage natif — ne pas rééchantillonner les images

Conserver les dimensions et durées originales. Estimations initiales des facteurs relatifs au modèle statique (alpha >32, hauteur de la première pose debout normalisée par hauteur du canevas). À contrôler dans le renderer sur les poses de référence et l'ancre des pieds, sans égaliser artificiellement la hauteur des poses accroupies.

| Rôle | Face | Dos |
|---|---:|---:|
| Idle | 0.816 | 0.827 |
| Mouvement | 0.811 | 1.000 (pose de course penchée, canevas identique) |
| Attaque | 0.842 | 1.000 (pose accroupie, canevas identique) |
| KO | 0.809 | 0.842 |

Paramètres natifs : visual.idle.front/back.displayScale, visual.movementScaleByView et visual.rangedAttackScaleByView, avec displayScale des médias correspondant. Ne pas modifier le scale général par vue (perspective joueur/adversaire). Les chiffres sont des estimations de départ, non des réglages certifiés en combat. Aucun ID média fictif ajouté ; aucun coefficient animé activé tant que les ressources officielles ne sont pas résolues. Le KO doit conserver son affaissement naturel et attendre le raccord runtime existant ou son support natif.

## Import préparé (2026-12-13)
Le paquet `Feralune_animations_originales.zip` contient huit animations auteur à l'octet près et deux bandes d'attaque PNG vérifiées pixel par pixel. Taille 8 210 450 octets, SHA-256 `163395765c7076c332613949b20dfd6ce0e62bfbdfa2882df61dfdf7d8ce8386`. L'importeur `scripts/import-feralune-native-media.py` contrôle ce paquet, ajoute dix médias au catalogue canonique, raccorde les six slots animés natifs avec les coefficients ci-dessus et préserve les autres paramètres. Les deux KO restent des médias éditeur tant que le contrat de présentation V11 ne possède pas de slot KO. Aucun octet de ce paquet n'est encore dans GitHub : le raccord effectif et la CI après import sont bloqués sur son transfert. Ne pas publier une fiche avec des références non résolues.
