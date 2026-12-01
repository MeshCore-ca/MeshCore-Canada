---
title: Configurer un répéteur
description: Une configuration guidée pour un répéteur ou un répéteur observateur, une question à la fois, avec chaque commande à coller et ce qu’elle fait.
audience:
  - repeater-operator
task: set-up-repeater
scope: canada-baseline
status: verified
owner: region-maintainers
last_reviewed: 2026-11-02
review_by: 2027-05-02
evidence: tests/browser/setup-tool.spec.mjs
difficulty: beginner
estimated_time: 20-40 minutes
page_styles:
  - assets/setup/setup.css?v=20261105-1
page_scripts:
  - assets/regions/modules/iata-scopes.js?v=20261130-1
  - assets/regions/modules/scope-migration.js?v=20260926-2
  - assets/javascripts/place-search.js?v=20261102-9
  - assets/setup/setup-text.js?v=20261130-1
  - assets/setup/setup-flow.js?v=20261126-1
  - assets/setup/setup-place.js?v=20261103-12
  - assets/setup/setup-commands.js?v=20261130-1
  - assets/setup/setup-ui.js?v=20261126-3
hide:
  - navigation
  - toc
---
# Configurer un répéteur

Répondez à quelques questions, une à la fois, et obtenez toutes les commandes à coller dans votre répéteur, avec ce que fait chacune.

Avant de commencer : choisissez une [carte compatible](../hardware/recommended-repeaters.md), entendez-vous sur l’emplacement avec votre [communauté locale](../provinces/index.md) et configurez le répéteur sur l’établi avant de l’installer en hauteur.

<div data-setup-tool><p class="setup-fallback">L’outil de configuration n’a pas pu se charger. Rechargez la page.</p></div>

<noscript>L’outil de configuration a besoin de JavaScript. [Comprendre les répéteurs](guide.md) explique chaque étape et chaque commande qu’il afficherait.</noscript>

## Une fois configuré

- Vérifiez qu’un compagnon à proximité reçoit son annonce. Chaque fois qu’il redémarre, réglez de nouveau son horloge avec `clock sync` depuis l’application MeshCore. Après un redémarrage, son horloge est souvent fausse, et les téléphones peuvent ignorer ses annonces tant qu’elle n’est pas réglée.
- Choisissez une [antenne](../hardware/recommended-antenna.md) et un [support](../hardware/repeater-mounting-options.md).
- Avec le micrologiciel 1.14 ou plus récent, l’outil règle la [détection des boucles](guide.md#loop-detection) à `moderate`, comme sur chaque répéteur de MeshCore Canada.
- Un problème? [Obtenez de l’aide](../start/get-help.md).

<small>[Données des régions : sources et licences](../assets/regions/NOTICE.txt)</small>
