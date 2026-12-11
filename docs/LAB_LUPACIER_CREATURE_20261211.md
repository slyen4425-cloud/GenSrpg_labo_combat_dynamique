# Lupacier — Assassin Acier V2

PV 140, vitesse 35, défense 7, physique 15, Acier 15. Mythique. Combo personnel permanent, 5 maximum, coût natif payé à l'activation.

- Lacération éclair: 10 dégâts Physique au contact et 1 point de combo personnel si le coup atteint sa cible. Énergie 2; recharge 5s.
- Instinct du prédateur: Pendant 12 s, chaque esquive réellement réussie donne 2 points de combo (5 max) et rend 1 énergie. Énergie 2; recharge 20s.
- Pas fantôme: Dépense 2 combos. Immatériel pendant 5 s; temps d’approche réduit de 50 % pendant 6 s. Énergie 1; recharge 10s.
- Frappe chirurgicale: Dépense 3 combos. Téléportation au contact; 40 dégâts Acier ignorant 75 % de la résistance Acier positive. Pas de nouveau canal de dégâts. Énergie 3; recharge 8s.
- Danse de l’assassin: Dépense 5 combos. Pendant 30 s, chaque attaque infligeant réellement des PV déclenche 20 dégâts Acier supplémentaires et rend 1 énergie. Une fois par combat. Énergie 5; recharge 0s.

Dégâts Physique ou Acier uniquement. La pénétration de résistance est un paramètre existant. Extension du déclencheur natif pour apply_marker, sans deuxième compteur ou horloge. Les procs n'alimentent pas le dispatcher. CI et tests navigateur nécessaires. Le GIF attaque dos corrigé est fusionné dans global-assets #426; raccord mouvement/attaque/KO runtime et sons restent distincts. Aucune publication PWA.

## Premier raccord médias
Attaque native : deux sprites PNG de #428 (dos corrigé 25 frames, face 21). Mouvement : deux GIF auteur originaux #429, proportions préservées et lecteur existant, sans inventer frameCount. Idle déjà configuré. Audio #424 : les 6 sons sont dans la bibliothèque ; le moteur actuel n'a qu'un rôle attaque et mouvement par créature, donc sons DOS utilisés provisoirement pour les deux vues. Les sons idle et face distincts restent sélectionnables mais pas automatiquement déclenchés. KO différé à la demande auteur. Vérification navigateur et PWA à faire.
