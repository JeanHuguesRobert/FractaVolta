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

## Incrément de publication vérifié — 29 décembre 2026

Le commit `5838f74291496d092687a414328792502a4c3e98` a été fabriqué par le GitHub Pages existant (source `main:/docs`, statut built à 16:39:50 UTC). La page https://fractavolta.com/book.html, le guide https://fractavolta.com/fr/guide et https://fractavolta.com/llms.txt répondent 200. Le contenu du chapitre, les liens de navigation et le JavaScript du Guide servi octet pour octet ont été vérifiés à 16:40:54 UTC. Accueils français et anglais, Guide anglais et simulateur restent accessibles.

L'adaptateur borné `tools/render-living-book-site.mjs` réutilise la sélection publique admise par la Factory et produit uniquement `docs/fr/livre.md` avec empreintes des sources. Commandes de maintenance : `node tools/render-living-book-site.mjs` puis `node tools/render-living-book-site.mjs --check`. La régénération récurrente n'est pas encore raccordée au calendrier commun. La Factory ne remplace ni le site Jekyll ni son pipeline existant.

Le Guide propose un prompt modifiable pour chaque réponse et une préparation avant envoi, sans appel de synthèse. Le test Chromium `node tools/test-guide-handoff.mjs` a vérifié six comportements, avec trois réponses simulées et aucun appel fournisseur. L'enrôlement dans le catalogue central et la recherche située avant troncature restent à réaliser (#389). Les liens actuels du prompt visent les sources et la recherche globale réellement accessibles, pas une route thématique supposée.
