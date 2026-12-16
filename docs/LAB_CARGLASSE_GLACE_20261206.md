# Carglasse — profil Glace tactique

Carglasse veille dans les vallées prises par les glaces, où le froid dessine des fissures dans la pierre. Patient, il laisse le givre fragiliser ses adversaires avant de le briser, préférant contrôler le rythme du combat plutôt que de frapper aveuglément.

Comparatif (PV/vitesse/défense/Glace) : Gorice 140/10/50/15, Sélachombre 170/20/8/8, Vipfer 170/20/25/0; Carglasse 150/15/30/12. Mythique, capture 25%, feu -50%, acier -15%, eau/air +15%, glace +30% naturels. Trois esquives (400 ms, recharge 30 s). Pas de contrôle permanent ni soin. Dégâts avant modificateurs.

- Éclat de givre (niveau 1, énergie 2, recharge 8s) : Projectile : 12 dégâts Glace et une Fracture de givre (18 s, 2 maximum).
- Brume cristalline (niveau 5, énergie 3, recharge 18s) : 8 dégâts Glace, une Fracture et 3 dégâts Glace par tick de 500 ms si la cible se déplace pendant 8 s.
- Carapace polaire (niveau 10, énergie 4, recharge 3s) : immunité aux dégâts pendant 0,75 s ; les capacités offensives restent utilisables.
- Fracture thermique (niveau 15, énergie 5, recharge 22s) : 18 dégâts Glace, +8 par Fracture consommée (34 maximum). Si la cible possède 2 Fractures avant consommation, sa recharge de compétences ralentit de 35 % pendant 8 s. N'affecte pas les esquives.
- Hiver absolu (niveau 20, énergie 10) : 42 dégâts Glace aux ennemis actifs, +30 par Fracture consommée sur la cible principale (102 max), immobilisation et stun simultanés 5 s. Une fois par combat.

Fracture thermique et Hiver absolu partagent le même capital de marques : dépenser maintenant ou conserver pour l'ultime. V2 : condition de déplacement ajoutée au DoT natif ; validation runtime et éditeur requise. Les trois PNG et FX de glace existants sont référencés par assetId, sans duplication. Pas de GIF ni de sockets anatomiques inventés. Échelle et FX à éprouver en vrai navigateur; équilibrage à valider en duel. NON GREEN jusqu'à CI et publication vérifiées.

14/12 : nerf des deux durées à 500 ms ; Brume conserve ses dégâts conditionnels, description automatique corrigée, icône Brouillard givrant et cast Boule de neige réutilisés. Projectile Boule de neige à environ 0,7 et socket bouche à reprendre depuis le réglage auteur : les coordonnées exactes et la forme/durée du projectile ne sont pas encore certifiées. Aucun nouveau média. Sprite carapace seule et réglages visuels génériques : lots distincts.

16/12 : réglage auteur confirmé : immunité 750 ms, sans silence offensif. Les deux options de comportement relèvent des données éditables, pas d'une valeur historique figée en CI.
