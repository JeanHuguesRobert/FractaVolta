---
title: FractaVolta — Raccordement du Livre au site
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

# Raccordement du Livre au site

Le site https://fractavolta.com/ existe et répond HTTP 200 au contrôle du 29 décembre 2026. La route /book.html répond 404. La source du site est `docs/` dans le présent dépôt. Aucun DNS, pipeline, domaine ou fichier de cette source Web n’a été modifié dans l’amorce du Livre.

Prochaine tranche : produire une manifestation du manuscrit par la Factory et intégrer seulement les nouvelles routes de lecture dans le site Jekyll, avec des liens réciproques. Tester la non-régression des routes existantes, la provenance, la découverte par les agents et l’accès mobile. Le choix de route et la publication restent à réaliser avec Operium.

Ne pas inscrire le site dans un profil de remplacement statique global ; sa face Web existe déjà. Le catalogue central et la vue documentaire locale seront raccordés à partir des sources publiques et du contrat de publication réel.
