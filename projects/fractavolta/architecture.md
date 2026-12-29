---
title: FractaVolta — Architecture
author: Jean Hugues Noël Robert
affiliation: Institut Mariani / C.O.R.S.I.C.A.
date: '2026-12-29'
language: fr
license: CC BY-SA 4.0
status: working-paper
visibility: public
document_role: operational
document_kind: architecture-note
lifecycle_state: working
update_policy: UP-DEFAULT-REVIEWED
provenance:
  origin_type: repository
  origin_repository: JeanHuguesRobert/FractaVolta
  origin_ref: d2456980c21db3198750fdb43d10ca61ac2809fa
  origin_date: '2026-12-29'
  derived_from:
  - README.md
  - docs/fr/index.md
review:
  status: unreviewed
  reviewed_by: []
---

# Architecture

Le Livre est une instance de la [Living Book Factory](https://github.com/JeanHuguesRobert/cogentia/blob/main/research/living_book_factory.md), rattachée à un site préexistant.

| Face | Source ou surface |
|---|---|
| Livre | `projects/fractavolta/manuscript/` |
| Magazine | `projects/fractavolta/magazine/` |
| Site Web | `docs/` (Jekyll), https://fractavolta.com/ et https://fractavolta.com/fr/ |
| Guide | https://fractavolta.com/guide et https://fractavolta.com/fr/guide |
| Contributions | https://fractavolta.com/discord/ et chemins existants, à relier au Livre |

Les annexes et les sources sont communes aux faces. Le portail documentaire situé proposé sous `/livres-vivants/fractavolta` n’est pas encore un service observé. Il devra réutiliser les métadonnées publiques, les manifestes et la recherche du portail central ; il ne constitue pas un dépôt dupliqué.

Le site Jekyll conserve son organisation et ses pages métier, ses simulateurs et son Guide. Les manifestations du manuscrit seront intégrées à des routes dédiées sans remplacer l’accueil, les pages commerciales ou les ressources existantes. Les liens et les fichiers générés devront suivre les sources ; pas de copie éditoriale manuelle du manuscrit dans `docs/`.

Le prompt BYOAI accompagne chaque réponse, sans transfert automatique : question, contexte du Livre, sources sélectionnées, moyens de recherche, réponse éventuelle. Il complète le meilleur service que le Guide peut lui-même fournir.

Voir [#274](https://github.com/JeanHuguesRobert/cogentia/issues/274), [#348](https://github.com/JeanHuguesRobert/cogentia/issues/348), [#389](https://github.com/JeanHuguesRobert/cogentia/issues/389) et [#337](https://github.com/JeanHuguesRobert/cogentia/issues/337).
