# Carglasse — référence tortue (candidat)

Source réellement déposée dans Combat main le 10/12/2026 : [Carglasse_KO_preview_V3.webp](../../../../../../data/capture/showcase/Carglasse_KO_preview_V3.webp) (commit `0cfde07d9411cf371c7df63e47099563c4e70063`). Copie exacte, sans modification ni ajout au runtime.

- WebP animé RGBA, canevas 512 × 512, 7 images encodées (70/80/80/80/80/90/900 ms, soit 1 380 ms). La séquence n'est pas assimilée au ZIP de 8 poses annoncé dans Sprite Studio #2.
- `python3 extract_frames.py --output /chemin/frames` (Pillow) décode les 7 poses compositées en PNG RGBA, avec leur timing et contrôle du blob source. Les poses décodées ne sont pas des originaux auteur.
- Vue, qualité des poses et ancrage : à valider avant tout raccord au jeu. Aucune marche, attaque ou idle ne peut être déduite de ce KO. Les sources de ces actions et le son d'attaque ne sont pas présents dans cette livraison.
- Suivi de réception des quatre ZIP : [Sprite Studio #2](https://github.com/slyen4425-cloud/Sprite_Studio/pull/2). Pas de seconde autorité runtime : seul `global-assets` porte les médias certifiés.
