# Lupacier — prototype Acier

PV 155, vitesse 25, défense 20, Acier 10. Mythique, capture 35 %. Trois esquives (450 ms, recharge 22 s). Valeurs provisoires avant modificateurs. 
- Griffes rivetées : 12 dégâts Acier et une Entaille métallique (20 s, 3 max). Énergie 2, recharge 6.5 s.
- Traque magnétique : 10 dégâts Acier et une Entaille. Ralentit les approches ennemies de 35 % pendant 6 s. Énergie 3, recharge 12 s.
- Garde du forgeron : +25 points de défense pendant 5 s. Le premier contact subi renvoie 18 dégâts et consomme la riposte. Énergie 3, recharge 16 s.
- Cisaillement polaire : 18 dégâts Acier, +9 par Entaille consommée (45 maximum avant modificateurs). Énergie 4, recharge 18 s.
- Sentence de la meute : 45 dégâts Acier, +15 par Entaille consommée (90 maximum). Si trois Entailles : immobilise 2 s. Une fois par combat. Énergie 9, recharge 0 s.

Les PNG et les GIF idle sont référencés par les IDs exacts de global-assets. Les GIF attaque, déplacement et KO restent editor-only (frameCount=1); ne pas les déclarer en sprite-strip sans conversion et validation. PR #426 corrige le GIF attaque dos; PR #424 audio CI non green. Le contrat audio actuel n'a pas de variante par vue ni idle. Pas de référence audio prématurée. Aucun changement de moteur, aucune publication PWA. CI et test navigateur requis.
