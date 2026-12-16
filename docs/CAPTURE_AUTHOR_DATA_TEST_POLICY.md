# Contrôles de publication des données auteur

Les transferts actifs de `data/capture/showcase/` sont la source unique des valeurs modifiables depuis l'éditeur. Les anciens exports et commits Git constituent la provenance historique, pas des valeurs à imposer à chaque publication.

- Tester l'identité stable, l'unicité, le schéma, les références et la fidélité import/export des transferts actifs.
- Tester la projection des réglages dans le moteur et l'éditeur par comparaison avec le transfert actif, dont les échelles, positions et paramètres de lecture. Ne pas imposer arbitrairement 1,2 ou une autre ancienne valeur.
- Les tests de comportement moteur restent obligatoires ; pour les valeurs exactes de scénarios de régression, utiliser des fixtures de test indépendantes des données éditables.
- Les empreintes historiques se vérifient uniquement sur les archives immuables, jamais sur une fiche active susceptible d'être remplacée.
- Ne pas désactiver les tests, ni publier en cas de régression réelle. Une modification explicitement validée par l'auteur n'est pas une régression.
- Remplacer un transfert par ID existant, sans ajouter de deuxième propriétaire ; CI verte et preview avant publication sur main.
