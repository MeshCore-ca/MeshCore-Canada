---
title: Portées et régions
description: Comment les portées et les régions décident où va un message, quelles étiquettes un répéteur relaie, et les régions initiales qui comblent les vides.
audience:
  - repeater-operator
  - companion-user
  - region-maintainer
task: understand-scopes
scope: canada-baseline
status: verified
owner: region-maintainers
last_reviewed: 2026-12-12
review_by: 2027-05-02
evidence: tests/content/scope-demo.test.mjs
difficulty: beginner
estimated_time: 10 minutes
destructive: false
page_styles:
  - assets/setup/scope-demo.css?v=20261102-1
page_scripts:
  - assets/regions/modules/iata-scopes.js?v=20261130-1
  - assets/setup/scope-demo.js?v=20261102-1
---

# Portées et régions

Cette page explique comment les messages restent locaux ou vont plus loin sur
le réseau. Pour régler les portées de votre propre radio, suivez
[Configurer un compagnon](../start/companion.md#choisir-un-scope); pour un
répéteur, l’[outil de configuration](index.md) vous donne les commandes.

**Une portée est une étiquette sur un message qui indique jusqu’où il doit aller.
Une liste de régions, ce sont les étiquettes qu’un répéteur accepte de relayer.**

C’est toute l’idée. Par exemple :

- **Un message étiqueté `ytr` reste autour de Belleville.** Les répéteurs de
  Quinte West ont `ytr` dans leur liste, donc ils le relaient. Ceux de Kingston
  ne l’ont pas, donc il s’arrête là.
- **Un message étiqueté `on` traverse l’Ontario**, parce que tous les
  répéteurs de l’Ontario ont `on` dans leur liste.

## Un code, deux noms

Les mêmes codes courts apparaissent à deux endroits :

- **Sur un message, l’étiquette est une portée.** Vous la réglez sur votre
  appareil compagnon et sur chaque canal. L’application MeshCore l’appelle
  *region scope*.
- **Sur un répéteur, les étiquettes qu’il relaie sont ses régions**, gardées
  dans sa liste de régions.

Une région, c’est aussi le secteur que dessert un répéteur. Utilisez le code
indiqué sur la carte pour son emplacement, même si un autre aéroport est plus
proche. Par exemple, Belleville fait partie de la zone `ytr` (Quinte West).

## Quelle est ma région?

L’[outil de configuration](index.md) la trouve à partir de la ville, de
l’adresse ou des coordonnées où sera le répéteur, et la page
[Trouver votre zone](map.md) les montre toutes. Les coordonnées ne sont envoyées
à aucune recherche; une ville ou une adresse est cherchée avec l’outil de
recherche de lieux du gouvernement du Canada (geo.ca).

- **Près d’une frontière provinciale, choisissez le côté où il se trouve
  vraiment.** La région `yow` traverse la rivière des Outaouais : un répéteur
  d’Ottawa a `yow` et `on`, un répéteur de Gatineau `yow` et `qc`. Une adresse
  ou des coordonnées règlent la question.
- **Les villes d’une même région partagent son code.** Ottawa et Gatineau sont
  toutes deux dans `yow`.
- **Laval et les Laurentides :** Laval, Blainville et Saint-Jérôme se trouvent
  dans `yul` sur la carte actuelle. Plus à l’ouest, `yul` et `yow` se chevauchent
  par endroits. Vérifiez l’emplacement dans [Trouver votre zone](map.md) et
  consultez les opérateurs locaux si deux choix s’affichent. Les anciennes
  régions `mtl` et `laur` ne déterminent plus la portée.
- **Aucune zone pour votre secteur?** [MeshMapper](https://meshmapper.net/),
  la carte communautaire qui dessine le secteur de chaque région, ne couvre pas
  tout. La page Trouver votre zone montre alors plutôt une
  [région initiale](#starter-regions) de MeshCore Canada.
- **Écrivez les codes en minuscules.** Vous pouvez chercher `YTR`, mais sur les
  ondes, `ytr` et `YTR` sont deux étiquettes différentes.

## Les cinq étiquettes

De la plus petite à la plus grande :

| Étiquette | Exemple | Ce qu’elle couvre |
| --- | --- | --- |
| Région | `ytr`, `yow`, `yhz` | Un secteur, nommé d’après son code d’aéroport |
| Province ou territoire | `on`, `qc`, `ns` | La province où se trouve le répéteur |
| Ontario + Québec | `onqc` | Les deux provinces, comme un seul réseau partagé |
| Canada | `can` | Tout le Canada. Dans chaque liste |
| Amérique du Nord | `na` | Le Canada et les États-Unis. Dans chaque liste |

Un répéteur de Belleville a `ytr`, `on`, `onqc`, `can` et `na`. Un répéteur de
Halifax a `yhz`, `ns`, `can` et `na` : `onqc` est réservée à l’Ontario et au
Québec.

`can` et `na` sont dans chaque liste pour que des messages pancanadiens ou
transfrontaliers puissent fonctionner sans que personne ait à reconfigurer son
répéteur. À elles seules, elles ne permettent pas à un message d’atteindre une
autre province ou un autre pays : chaque répéteur sur le trajet doit les avoir.
Utilisez-les là où votre communauté en a convenu; l’Ontario et le Québec
utilisent plutôt `onqc` pour l’instant.

**Chaque étiquette est indépendante.** Les étiquettes vont de la plus petite à
la plus grande, mais elles ne s’emboîtent pas : avoir `on` ne veut pas dire
avoir `ytr`. Chaque étiquette doit être dans la liste séparément. C’est
pourquoi l’outil de configuration met sur chaque répéteur toutes celles qui
s’appliquent.

## Comment un répéteur décide

Quand un message arrive à un répéteur, celui-ci compare son étiquette à sa liste :

- **L’étiquette est dans sa liste :** il relaie le message.
- **L’étiquette n’est pas dans sa liste :** il ne le relaie pas.
- **Aucune étiquette :** le message compte comme `*`, l’étoile qui veut dire
  « sans étiquette ». Il est relayé seulement si `*` est permis, ce que font les
  répéteurs de ville et pas les répéteurs de bordure. Les anciennes applications
  envoient des messages sans étiquette, tout comme un appareil compagnon sans
  portée par défaut.
- **Trop de sauts :** après 16 sauts, le message s’arrête, quelle que soit son
  étiquette.

La liste d’un répéteur de ville de Belleville contient `*`, `ytr`, `on`, `onqc`,
`can` et `na`. Donc :

| Message | Étiquette | Répéteur de ville de Belleville |
| --- | --- | --- |
| Canal de test de Belleville | `ytr` | Le relaie |
| Premier message à une amie à Montréal | `onqc` | Le relaie |
| Quelqu’un avec une ancienne application | aucune | Le relaie |
| Canal de Kingston | `ygk` | Ne le relaie pas |
| Canal de tout le Québec | `qc` | Ne le relaie pas |

Le répéteur entend quand même tous les messages : sa liste décide seulement
lesquels il relaie. Votre appareil compagnon reçoit tout ce qui l’atteint.

Quelques pièges fréquents :

- **L’orthographe doit être exacte.** `ytr`, `YTR` et `quinte` sont trois
  étiquettes différentes.
- **Seuls les messages qui se répandent sont vérifiés.** Les messages de canal,
  et le premier message privé à un contact, se répandent par tous les
  répéteurs prêts à les relayer. C’est ce qu’on appelle une *diffusion* (flood).
  Dès qu’un message privé a un chemin connu, il suit ce chemin et les étiquettes
  ne comptent plus.
- **Un répéteur sans régions ne relaie que les messages sans étiquette.** Un
  message étiqueté ne circule qu’une fois que les répéteurs du trajet ont son
  étiquette.
- **Une étiquette n’est ni un cadenas ni une clôture.** N’importe qui peut
  mettre n’importe quelle étiquette sur un message, et elle ne vérifie pas où
  vous êtes. Elle indique seulement aux répéteurs s’ils doivent relayer le
  message.

## Qui relaie quoi

Voici un bout de réseau entre Belleville et Kingston, avec un répéteur de
bordure entre les deux :

- **Les répéteurs de ville de Belleville** ont `*`, `ytr`, `on`, `onqc`, `can`
  et `na`.
- **Le répéteur de bordure** a `ytr`, `ygk`, `on`, `onqc`, `can` et `na`, mais
  pas `*`.
- **Les répéteurs de ville de Kingston** ont `*`, `ygk`, `on`, `onqc`, `can` et
  `na`.

Chaque répéteur relaie-t-il le message?

- **Sans étiquette, envoyé à Belleville :** Belleville le relaie. Le répéteur de
  bordure ne le relaie pas, donc Kingston n’est pas atteint. Il reste autour de
  Belleville.
- **`ytr`, un canal de Belleville :** Belleville et le répéteur de bordure le
  relaient. Les répéteurs de Kingston ne le relaient pas, donc il s’arrête là.
- **`ygk`, un canal de Kingston :** le répéteur de bordure et Kingston le
  relaient. Belleville ne le relaie pas, donc il reste autour de Kingston.
- **`on`, un canal de l’Ontario :** les trois le relaient, donc il va partout en
  Ontario.
- **`onqc`, la portée par défaut d’un compagnon :** les trois le relaient, donc
  il va partout en Ontario et au Québec.

Cette liste montre quels répéteurs relaient un message, pas la couverture radio.
Quiconque est à portée d’un répéteur entend quand même ce qu’il transmet, et un
vrai réseau a plus de trajets que celui-ci.

## Essayez : quelles villes une étiquette atteint-elle? { #scope-demo }

Cet exemple montre quels répéteurs de ville relaient un message, selon
l’étiquette qu’on y met.

<div data-scope-demo></div>

<noscript><p>L’exemple a besoin de JavaScript pour fonctionner. Le tableau et la liste ci-dessus montrent la même chose.</p></noscript>

## Pourquoi des codes d’aéroport?

- **MeshMapper les utilise déjà**, par exemple `ytr.meshmapper.net`.
- **MeshCore les utilise déjà ailleurs**, par exemple pour le
  [code d’emplacement que chaque observateur transmet](map.md).
  D’autres noms seulement pour les régions ne feraient qu’ajouter de la
  confusion.
- **Aucun accent ni majuscule où se tromper.** `montréal`, `Montreal` et
  `montreal` seraient trois étiquettes différentes.
- **Ils sont faciles à diviser plus tard.** Si une ville veut un jour son propre
  secteur, elle peut prendre son propre code d’aéroport et garder sa province
  et `onqc`.

Le code désigne le secteur, pas l’aéroport. Les codes viennent de l’IATA,
l’association du transport aérien qui attribue les codes d’aéroport. C’est
pourquoi on parle de codes IATA.

## Lire une ligne `region def`

Pas besoin de cette section pour configurer un répéteur : l’outil donne la ligne
exacte. Elle aide quand vous voulez en lire une.

```text
region def ytr|* on|* onqc|* can|* na
```

`region def` construit la liste du répéteur en une ligne. La commande ajoute
chaque nom à son tour, et `|*` veut dire « revenir en haut » avant le suivant :
les noms se retrouvent côte à côte, pas les uns dans les autres. Envoyez ensuite
`region` pour voir la liste :

```text
*^ F
 ytr F
 on F
 onqc F
 can F
 na F
```

- **`F`** veut dire qu’il relaie ces messages.
- **La ligne `*`** concerne les messages sans étiquette. Elle a `F` sur un
  répéteur de ville et pas de `F` sur un répéteur de bordure.
- **`^`** marque sa région d’attache. Sur un nouveau répéteur, il est sur `*`.
  Vous pouvez l’ignorer.

`region def` ajoute seulement des noms. La commande ne retire jamais ceux qui
sont déjà là : sur un répéteur déjà en service, les anciennes régions sont donc
retirées d’abord. Voir [Retirer les anciennes régions](guide.md#old-regions). Avant la
version 1.16, le micrologiciel construit la même liste un nom par ligne. Voir
[Micrologiciels plus anciens](guide.md#older-firmware).

## Comment les messages trouvent leur chemin d’une ville à l’autre { #route-discovery }

Pas besoin d’entendre chaque répéteur du trajet pour écrire à quelqu’un d’une
autre ville. Le premier message privé à un contact, avant qu’un chemin soit
connu, se répand dans le réseau avec votre **portée par défaut**. La réponse qui
indique le chemin à votre appareil compagnon revient avec la portée par défaut
**de votre contact**. Ensuite, les messages suivent le chemin enregistré et les
étiquettes ne comptent plus.

Les deux portées par défaut doivent donc être des étiquettes que les répéteurs
entre les deux relaient. Les répéteurs configurés avec l’outil en Ontario et au
Québec ont tous `onqc` : cette étiquette fonctionne entre Belleville et
Montréal, dans les deux sens. Une étiquette de région comme `ytr` s’arrête au
premier répéteur qui ne l’a pas, juste après Quinte West, et un message sans
étiquette s’arrête au premier répéteur de bordure. C’est pourquoi les appareils compagnons ont une
portée par défaut. Voir [Configurer un compagnon](../start/companion.md#choisir-un-scope).

Il faut quand même les coordonnées de votre contact et des liaisons radio
fonctionnelles entre vous. La
[FAQ de MeshCore (en anglais)](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#54-q-how-does-a-node-discover-a-path-to-its-destination-and-then-use-it-to-send-messages-in-the-future-instead-of-flooding-every-message-it-sends-like-meshtastic)
explique comment les chemins sont trouvés.

## Régions initiales { #starter-regions }

Là où MeshMapper n’a pas encore de zone, MeshCore Canada comble le vide avec une
région initiale. Les régions initiales utilisent de vrais codes d’aéroport et
fonctionnent comme les autres régions, mais **ce ne sont pas des zones
MeshMapper, et elles ne garantissent aucune couverture radio**. La page Trouver votre zone les
trace avec des contours gris en pointillé. Vérifiez auprès des opérateurs de
votre secteur avant de vous y fier.

| Secteur | Région | Origine du code |
| --- | --- | --- |
| Île-du-Prince-Édouard | `yyg` | [Charlottetown](https://flyyyg.com/) |
| Terre-Neuve | `yyt` | [Saint-Jean](https://stjohnsairport.com/) |
| Labrador | `yyr` | [Happy Valley–Goose Bay](https://goosebayairport.com/) |
| Yukon | `yxy` | [Whitehorse](https://yukonairports.ca/contact-information) |
| Territoires du Nord-Ouest | `yzf` | [Yellowknife](https://tc.canada.ca/fr/aviation/exploitation-aeroports-aerodromes/liste-aeroports-appartenant-transports-canada) |
| Nunavut | `yfb` | [Iqaluit](https://tc.canada.ca/fr/aviation/exploitation-aeroports-aerodromes/liste-aeroports-appartenant-transports-canada) |

Dans les autres provinces, ces pôles comblent les espaces restants :

| Province | Régions initiales |
| --- | --- |
| C.-B. | `ylw` Kelowna, `yxs` Prince George, `yxt` Terrace, `yxc` Cranbrook |
| Alb. | `ymm` Fort McMurray, `yqu` Grande Prairie |
| Sask. | `yxe` Saskatoon, `yqr` Regina |
| Man. | `ybr` Brandon, `yth` Thompson, `yyq` Churchill |
| Ont. | `ysb` Sudbury, `yam` Sault-Sainte-Marie, `yts` Timmins, `yqk` Kenora |
| Qc | `yvo` Val-d’Or, `yzv` Sept-Îles, `yvp` Kuujjuaq |
| N.-B. | `yqm` Moncton, `yfc` Fredericton |
| N.-É. | `yqi` Yarmouth |

Les terres qu’aucune région ne couvre vont au centre régional le plus proche
dans leur province : une région MeshMapper ou un des pôles ci-dessus.

Un répéteur à Charlottetown a `yyg`, `pe`, `can` et `na`; un répéteur à
Whitehorse a `yxy`, `yt`, `can` et `na`. Ni l’un ni l’autre n’utilise `onqc`.
L’[outil de configuration](index.md) donne les commandes.

### Extensions proposées { #planning-extensions }

Un espace juste à côté d’une région MeshMapper peut reprendre son code comme
**extension proposée**. Par exemple, le point `43.8678, -81.2619` près de
Wingham est dans `ykf`, pas dans `ysb` (Sudbury). Goderich est dans `yxu`, et
Kincardine dans `ylk`.

Les extensions sont des surfaces distinctes en pointillé sur la carte. Elles ne
changent pas les zones de MeshMapper, et la page Trouver votre zone indique quel genre de surface
contient votre point. Comme les régions initiales, elles doivent être revues
localement et ne représentent pas la couverture radio mesurée.

Les régions initiales et les extensions sont de grands points de départ, pas la
promesse que des villes éloignées peuvent s’entendre. Les zones de MeshMapper
ont toujours priorité : demandez dans [MeshMapper](https://meshmapper.net/)
l’ajout ou la modification d’une zone. Pour proposer un changement à une région
initiale ou à une extension, [envoyez une proposition communautaire](../submit-idea.md).

Les contours suivent les limites des provinces et des territoires de
Statistique Canada. Le Labrador correspond aux divisions de recensement 10 et
11; Terre-Neuve couvre le reste de la province.

## Sources

- [MeshMapper](https://meshmapper.net/)
- [Référence des commandes MeshCore (en anglais)](https://docs.meshcore.io/cli_commands/)
- [Sources et licences](../assets/regions/NOTICE.txt)
