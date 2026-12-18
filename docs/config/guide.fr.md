---
title: Comprendre les répéteurs
description: Ce que font les répéteurs et les répéteurs observateurs, ce que fait chaque commande, et la différence entre répéteur de ville et de bordure.
audience:
  - repeater-operator
  - companion-user
  - region-maintainer
task: understand-repeaters
scope: canada-baseline
status: verified
owner: region-maintainers
last_reviewed: 2026-12-12
review_by: 2027-05-02
evidence: tests/content/setup-guide.test.mjs
difficulty: beginner
estimated_time: 10 minutes
destructive: false
page_scripts:
  - assets/javascripts/guide-moved.js?v=20261212-1
---

# Comprendre les répéteurs

Cette page explique les idées derrière l’[outil de configuration](index.md) : ce
que fait un répéteur et ce que fait chaque commande de la liste de l’outil. Pas
besoin de la lire d’abord : l’outil pose une question à la fois et explique
chaque commande au fur et à mesure.

La façon dont les étiquettes décident où va un message a sa propre page,
[Portées et régions](scopes.md). Les portées de votre propre radio sont dans
[Configurer un compagnon](../start/companion.md#choisir-un-scope).

**Sur cette page :** [Ce qu’est un répéteur](#what-a-repeater-is) ·
[Répéteurs observateurs](#repeater-observers) ·
[Ce que fait chaque réglage](#settings) ·
[Ville ou bordure](#city-or-edge)

## Ce qu’est un répéteur { #what-a-repeater-is }

Un répéteur relaie les messages pour qu’ils aillent plus loin.

C’est une radio MeshCore qui reste allumée au même endroit, idéalement en
hauteur, sur un toit ou un mât. Personne n’y discute directement. Pour discuter,
on utilise un **appareil compagnon** : la petite radio jumelée à l’application
MeshCore sur un téléphone ou un ordinateur. Quand un répéteur entend un message,
il peut le relayer, pour qu’il joigne des gens trop loin pour entendre
l’appareil compagnon. Chaque répéteur qui relaie un message compte pour un
**saut**.

Avant de relayer un message, un répéteur vérifie deux choses :

- **Le message porte-t-il l’étiquette d’un secteur qu’il dessert?** C’est sa
  liste de régions qui en décide. Voir [Les portées et les régions](scopes.md).
- **Le message est-il déjà allé trop loin?** Après 16 sauts, plus aucun
  répéteur ne le relaie.

Tous les appareils des environs doivent utiliser les mêmes réglages radio, sinon
ils ne s’entendent pas. La majeure partie du Canada utilise les réglages radio
canadiens; certains groupes locaux ont les leurs.

Pour en configurer un, utilisez l’[outil de configuration](index.md). Pour le
matériel et l’emplacement, consultez les [répéteurs recommandés](../hardware/recommended-repeaters.md)
et les [options de montage](../hardware/repeater-mounting-options.md).

## Ce qu’est un répéteur observateur { #repeater-observers }

Un répéteur observateur est un répéteur qui rapporte aussi ce qu’il entend à
live.meshcore.ca, pour que tout le monde puisse voir l’état du réseau. Il lui
faut le Wi-Fi pour ça.

C’est pourquoi il lui faut une carte **ESP32** : les cartes nRF52 n’ont pas de
Wi-Fi. Il utilise le micrologiciel d’observateur de
l’[outil de programmation des observateurs](https://observer.gessaman.com/),
sous MQTT Observer Firmware. Ses rapports passent par votre Wi-Fi jusqu’aux deux
serveurs de MeshCore Canada, avec MQTT (une façon courante pour des appareils
d’envoyer des rapports à un serveur).

Il fonctionne de l’une de ces deux façons :

- **Relayer et observer :** un répéteur complet qui rapporte aussi ce qu’il
  entend. C’est le choix de la plupart des gens.
- **Écouter seulement :** il rapporte ce qu’il entend à live.meshcore.ca, mais
  ne relaie jamais rien.

Sur une carte ESP32 avec PSRAM (mémoire supplémentaire), comme une Station G2,
une Station G3, une Heltec V4 ou une T-Beam S3 Supreme, il peut aussi
interroger un répéteur voisin sur sa batterie et son état quand un utilisateur
de Beacon le demande. C’est
l’[interrogation par l’observateur](../analyzer/polling.md), qui est
en version bêta.

Dans les deux cas, il rapporte ce qu’il entend. L’écoute seule est utile à
l’intérieur ou près d’un autre répéteur, là où relayer ne ferait qu’ajouter du
bruit. Vous pourrez changer plus tard avec `set repeat on` ou `set repeat off`.

Le répéteur observateur n’est qu’un type d’observateur. D’autres utilisent
RemoteTerm, Home Assistant ou un petit ordinateur branché à une radio :
[Configurer un observateur](../analyzer/intro.md) vous aide à choisir.
[Données d’observation et confidentialité](../analyzer/data-collection-access.md)
explique ce que contiennent les rapports.

## Ce que fait chaque réglage { #settings }

L’outil de configuration explique chaque commande de sa liste en une phrase.
Voici les mêmes explications, réunies au même endroit. Les exemples sont ceux
d’un répéteur à Belleville, dont la région est `ytr` (Quinte West). Votre liste
utilise votre propre ville, votre région et votre nom.

Vous collez les commandes une à la fois dans la Console de l’outil de
programmation, ou vous les envoyez depuis la Command Line du répéteur dans
l’application MeshCore. La plupart répondent `OK`. Les lignes avec des mots
entre `<` et `>` sont à taper vous-même : l’outil ne demande jamais vos mots de
passe, donc il ne peut pas les copier pour vous.

### Réglages de base

`set radio 910.525,62.5,7,5`
:   Utilise les réglages radio canadiens : 910,525 MHz, 62,5 kHz, facteur d’étalement 7, taux de codage 5. Tous les appareils des environs doivent avoir les mêmes.

`set radio 909,62.5,7,5`
:   Utilise les réglages radio de BC Mesh : 909 MHz, 62,5 kHz, facteur d’étalement 7, taux de codage 5. Tous les appareils des environs doivent avoir les mêmes.

    [BC Mesh](../provinces/british-columbia.md#community-bc-mesh) utilise
    909,000 MHz dans le Lower Mainland et sur l’île de Vancouver. Confirmez
    le réseau que vous souhaitez rejoindre avant de modifier votre radio.

`set radio 904.2,500,10,8`
:   [NL Mesh](../provinces/newfoundland-and-labrador.md#community-nl-mesh)
    propose ces réglages pour son groupe dans la région de St. John’s. Ne les
    choisissez que pour rejoindre ce groupe. Le préréglage Canada reste disponible.

Quand vous envoyez les commandes depuis votre téléphone, la ligne radio est
retirée : changer les réglages radio depuis votre téléphone couperait la
connexion que vous utilisez.

`set name Belleville_R1`
:   Le nom que les autres voient.

    Limitez-le à environ 30 lettres (une lettre accentuée compte pour deux).
    Vous pouvez utiliser des espaces, mais pas `[ ] \ : , ? *` : le répéteur
    ne les accepte pas.

`set lat 44.1628`
:   Place le répéteur sur les cartes à l’endroit que vous avez choisi. Cette ligne règle la latitude.

`set lon -77.3832`
:   Cette ligne règle la longitude, pour que les cartes le placent à l’endroit que vous avez choisi.

    L’outil affiche une carte avec une épingle là où vous avez dit qu’il sera
    installé. Faites-la glisser, touchez la carte ou tapez les coordonnées. La
    plupart des gens choisissent un endroit à une rue ou deux du répéteur.
    Cochez **Désactiver l’emplacement** et ces deux lignes disparaissent : les
    cartes ne l’afficheront pas.

`password <votre nouveau mot de passe administrateur>`
:   Règle le mot de passe administrateur qui vous servira à le gérer depuis l’application. Gardez-le dans votre gestionnaire de mots de passe.

`password <votre nouveau mot de passe administrateur>`, sur un répéteur déjà en service
:   Change le mot de passe administrateur. Si vous sautez cette ligne, le répéteur conserve l’actuel. Gardez le nouveau dans votre gestionnaire de mots de passe.

### Réglages de MeshCore Canada

Une *annonce* (advert) signale la présence d’un appareil. La taille du hachage
ne concerne que les annonces du répéteur, pas les messages qu’il relaie.
Ces réglages s’enregistrent automatiquement.

`set path.hash.mode 2`
:   Utilise des identifiants de 3 octets pour les annonces du répéteur (réglage canadien par défaut).

`set path.hash.mode 1`
:   Utilise des identifiants de 2 octets pour les annonces du répéteur, comme le propose NL Mesh.

    Lors d’une reconfiguration par téléphone dans une zone où la taille du hachage
    varie selon le groupe, l’outil conserve le réglage actuel.

`set advert.interval 240`
:   S’annonce toutes les 4 heures aux répéteurs qui l’entendent directement.

`set flood.advert.interval 47`
:   S’annonce dans l’ensemble du réseau maillé toutes les 47 heures.

`set flood.max 16`
:   Ne relaie jamais un message après 16 sauts (chaque répéteur qui le relaie compte pour un saut).

`set loop.detect moderate`
:   Rejette les messages qui repassent sans cesse par ce répéteur, pour qu’une boucle ne puisse pas inonder le réseau maillé. Micrologiciel 1.14 ou plus récent; voir la [détection des boucles](#loop-detection).

### Portées

Les lignes de portée d’un répéteur de ville de Belleville, avec le
micrologiciel 1.16 ou plus récent :

`region def ytr|* on|* onqc|* can|* na`
:   Relaie les messages qui portent une de ces étiquettes : Quinte West (ytr), Ontario (on), Ontario + Québec (onqc), Canada (can) et Amérique du Nord (na).

`region allowf *`
:   Relaie aussi les messages sans étiquette, comme le fait un répéteur de ville.

`region denyf *`
:   Ne relaie pas les messages sans étiquette, pour qu’ils restent dans leur région. C’est ce qui en fait un répéteur de bordure.

    Un répéteur de bordure reçoit cette ligne au lieu de `region allowf *`.

`region default ytr`
:   Ajoute l’étiquette ytr aux annonces de ce répéteur.

`region save`
:   Enregistre les réglages de région.

### Sauvegarder un répéteur en service { #back-up }

Un répéteur déjà en service a une identité : sa clé privée. Les autres appareils
le reconnaissent par cette clé, et elle ne peut pas être recréée si elle est
perdue. Avant de le programmer, sauvegardez-le :

1. Notez son nom et son mot de passe administrateur.
2. Pour sauvegarder sa clé privée, dans l’application MeshCore, ouvrez le
   répéteur depuis Contacts, connectez-vous comme administrateur, touchez
   Command Line et envoyez `get prv.key`. Ou branchez-le par USB, ouvrez la
   Console dans l’[outil de programmation MeshCore](https://flasher.meshcore.io/)
   et envoyez la même commande. Gardez la réponse dans votre gestionnaire de
   mots de passe et ne la collez jamais dans un endroit partagé.
3. Ne l’effacez jamais dans l’outil de programmation. La seule exception : le
   passage du micrologiciel de répéteur habituel au micrologiciel
   d’observateur, qui exige Erase device.

Erase device efface ses réglages et son identité : après le passage au
micrologiciel d’observateur, remettez donc la clé. Juste après la programmation, tant
qu’il est encore branché, envoyez `set prv.key <clé sauvegardée>` dans la
Console de l’outil de programmation, puis `reboot`. Remplacez
`<clé sauvegardée>` par la clé que vous avez sauvegardée. Vous pouvez aussi le
faire plus tard dans la Command Line de l’application si vous pouvez vous
connecter comme administrateur ; sinon, branchez-le par USB et utilisez la
Console de l’outil de programmation. Les deux commandes figurent dans la
[référence des commandes MeshCore (en anglais)](https://docs.meshcore.io/cli_commands/#view-or-change-this-nodes-identity-private-key).

Ne partagez jamais la clé privée : quiconque l’a peut se faire passer pour votre
répéteur.

### Retirer les anciennes régions { #old-regions }

Un répéteur déjà en service peut encore avoir des régions d’une ancienne
configuration. `region def` ne les retire pas : la liste de l’outil les retire
donc d’abord.

`region`
:   Affiche les régions qu’il a maintenant. Collez la réponse dans l’outil de configuration pour retirer les anciennes.

`region remove ott`
:   Retire l’ancienne région ott.

`region home ytr`
:   Fait de ytr sa région d’attache, puisque son ancienne région d’attache est retirée.

    Cette ligne n’apparaît que si le symbole `^` de la région d’attache était sur une des anciennes régions.

L’outil retire d’abord les noms les plus en retrait et ne retire jamais `*`. Si
`region remove` répond `Err - not empty`, un autre nom est encore en retrait
sous celui-ci : retirez-le d’abord, puis réessayez. `Err - not found` veut dire
qu’il est déjà retiré; ce n’est pas grave.

Depuis l’application, une longue réponse peut être tronquée. Si la liste semble
coupée, ou si le répéteur a beaucoup de régions, lancez plutôt `region` par USB,
dans la Console de l’outil de programmation.

### Micrologiciels plus anciens { #older-firmware }

À partir de la version 1.16, le micrologiciel construit toute la liste avec une
seule ligne `region def`. Les versions plus anciennes ajoutent un nom par ligne :
ces lignes se répètent donc pour chaque étiquette.

**Micrologiciel 1.15 :**

`region put ytr`
:   Relaie les messages qui portent l’étiquette Quinte West (ytr).

**Micrologiciel 1.14 :**

`region put ytr`
:   Ajoute Quinte West (ytr) à sa liste de régions. Il ne relaie pas ces messages avant sa ligne `region allowf`.

`region allowf ytr`
:   Relaie les messages qui portent l’étiquette Quinte West (ytr).

La version 1.14 n’a pas de `region default` : les annonces du répéteur restent
donc sans étiquette. La mise à jour en vaut la peine. Avant la version 1.14, les
réglages de région ne fonctionnent pas : mettez d’abord le micrologiciel à jour.

### Répéteur observateur

Ces lignes concernent seulement un répéteur observateur.

`set mqtt.iata YTR`
:   Indique à live.meshcore.ca de quelle région viennent ses rapports.

    C’est le code de la région, en majuscules.

`set wifi.powersave none`
:   Garde le Wi-Fi éveillé pour que les rapports ne soient pas retardés.

`set mqtt1.preset meshcore-ca-1`
:   Envoie ses rapports au serveur principal de MeshCore Canada. Remplace ce qui se trouve dans l’emplacement MQTT 1, la première de ses connexions de serveur enregistrées.

`set mqtt2.preset meshcore-ca-2`
:   Envoie aussi ses rapports au serveur de secours de MeshCore Canada. Remplace ce qui se trouve dans l’emplacement MQTT 2, la deuxième de ses connexions de serveur enregistrées.

    Si cette carte envoie déjà ses rapports à un autre réseau dans ces
    emplacements, utilisez plutôt Configure via USB dans l’outil de
    programmation des observateurs pour mettre MeshCore Canada dans des
    emplacements libres (3 à 6).

`set mqtt.status on`
:   Envoie un court rapport d’état à la connexion, puis régulièrement, pour que live.meshcore.ca l’affiche en ligne.

`set mqtt.packets on`
:   Rapporte les paquets (messages radio) qu’il entend. C’est l’essentiel de ce qu’il envoie aux serveurs.

`set mqtt.raw off`
:   N’envoie pas en plus une copie brute de chaque paquet. Les serveurs n’en ont pas besoin.

`set mqtt.rx on`
:   Inclut les paquets qu’il reçoit par radio.

`set mqtt.tx advert`
:   Parmi les paquets qu’il envoie lui-même, ne rapporte que ses propres annonces.

`set bridge.enabled on`
:   Active l’envoi par Wi-Fi. C’est l’interrupteur principal de tout ce qu’il rapporte.

`set repeat on`
:   Relaie aussi les messages, comme un répéteur complet.

`set repeat off`
:   Écoute seulement : ne relaie jamais de messages.

`advert`
:   S’annonce tout de suite, pour que les appareils à proximité le voient sans attendre.

`set wifi.ssid <nom de votre Wi-Fi>`
:   Votre réseau Wi-Fi 2,4 GHz. Tapez son nom exactement, sans guillemets.

`set wifi.pwd <mot de passe de votre Wi-Fi>`
:   Le mot de passe de votre Wi-Fi. Ne le collez jamais dans un endroit partagé.

### Interrogation par l’observateur

Ces lignes ne concernent qu’un répéteur observateur dont l’interrogation est
activée. L’interrogation est en version bêta et exige son propre micrologiciel
bêta : [Interrogation par l’observateur](../analyzer/polling.md) l’explique.

`set poll.url https://live.meshcore.ca`
:   Envoie ses relevés à Beacon, à live.meshcore.ca.

`set poll.requests on`
:   Laisse Beacon lui confier les répéteurs que des utilisateurs de Beacon demandent d’interroger.

`set poll on`
:   Active l’interrogation.

### Pour terminer

`reboot`
:   Redémarre pour que tous les réglages prennent effet.

Après le redémarrage, l’outil propose quelques vérifications, comme `ver` et
`region`. Elles affichent seulement ses réglages. La seule exception est
`clock sync`, qui règle son horloge d’après votre téléphone : après un
redémarrage, son horloge est souvent fausse, et les téléphones peuvent ignorer
ses annonces tant qu’elle n’est pas réglée. Envoyez-la depuis l’application
MeshCore. Elle ne fonctionne pas depuis la Console : le répéteur y répond
seulement que son horloge ne peut pas reculer.

### Détection des boucles { #loop-detection }

À partir de la version 1.14, le micrologiciel peut rejeter les paquets qui
repassent sans cesse par le même répéteur, ce qui calme une avalanche de paquets
répétés. MeshCore Canada règle chaque répéteur en 1.14 ou plus récent à
`moderate` : l’outil donne donc `set loop.detect moderate` avec les autres
réglages de MeshCore Canada. Vérifiez-le avec `get loop.detect`. Consultez la
[référence des commandes MeshCore (en anglais)](https://docs.meshcore.io/cli_commands/#view-or-change-this-nodes-loop-detection).

## Répéteur de ville ou de bordure { #city-or-edge }

Un répéteur de bordure entend régulièrement des répéteurs d’une autre région,
par exemple entre Belleville et Kingston. Tous les autres sont des répéteurs de
ville, même en périphérie. Les répéteurs de bordure empêchent les messages sans
étiquette de déborder dans la région voisine.

La différence, c’est ce qu’ils font des messages sans étiquette :

- **Un répéteur de ville les relaie** (`region allowf *`), pour que les gens des
  environs qui n’ont pas réglé de portée soient quand même entendus.
- **Un répéteur de bordure ne les relaie pas** (`region denyf *`). Il a aussi
  les codes des régions voisines qu’il entend, pour que les messages étiquetés
  pour l’un ou l’autre côté passent.

Belleville, répéteur de ville :

```text
region def ytr|* on|* onqc|* can|* na
region allowf *
region default ytr
```

Belleville, répéteur de bordure qui entend aussi Kingston (`ygk`) :

```text
region def ytr|* ygk|* on|* onqc|* can|* na
region denyf *
region default ytr
```

### Pourquoi c’est important

Sans répéteurs de bordure, chaque message sans étiquette se répandrait de ville
en ville dans tout le réseau et occuperait les ondes partout. Les répéteurs de
bordure gardent ces échanges locaux dans leur région, tandis que les messages
étiquetés vont aussi loin que leur étiquette le permet.

### Mon répéteur est-il un répéteur de bordure?

- **Être près d’une limite ne suffit pas.** Ce qui compte, ce sont les
  répéteurs qu’il entend régulièrement.
- **Vérifiez ses voisins sur [MeshMapper](https://meshmapper.net/), la carte
  communautaire du réseau.** Cliquez
  sur votre répéteur pour voir les répéteurs qu’il entend, avec la fréquence et
  la date des derniers échanges sur chaque liaison. Plusieurs voisins dans une
  autre région, entendus souvent et récemment, en font un répéteur de bordure.
  Une seule liaison vue quelques fois, ou pas depuis des semaines, ne compte pas.
- **Les villes qui partagent un code forment une seule région.** Ottawa et
  Gatineau sont toutes deux dans `yow` : un répéteur entre les deux est un
  répéteur de ville.
- **Réfléchissez bien si c’est le seul répéteur du secteur.** Un répéteur de
  bordure ne relaie pas les messages des gens des environs qui n’ont pas réglé
  de portée.
- **Tous les répéteurs qui relient les deux mêmes régions devraient être des
  répéteurs de bordure.** Sinon, les messages sans étiquette contournent la
  bordure en passant par celui qui ne l’est pas.

Un répéteur de bordure liste les régions voisines qu’il entend régulièrement. Il
relaiera aussi les messages étiquetés pour celles-ci. Elles sont facultatives :
sans elles, il relaie quand même `on`, `onqc` et les autres étiquettes plus
larges. L’outil liste d’abord les cinq régions les plus proches de votre
répéteur, avec leur distance, et offre une case pour trouver une autre région.

### Étiquettes partagées avec les États-Unis { #cross-border-scopes }

Certains répéteurs sont reliés à un réseau des États-Unis. Pour eux, l’outil
propose des portées convenues : des étiquettes que les opérateurs des deux côtés
ont accepté de relayer. Il montre celles qui conviennent à votre province,
chacune avec une courte description. Les répéteurs de ville comme de bordure
peuvent les utiliser. Par exemple, `onny` sert aux répéteurs qui relient
l’Ontario et l’État de New York.

Vous pouvez aussi cocher **Une autre portée convenue avec un réseau de l’autre côté de la frontière**,
pour tout répéteur, dans n’importe quelle province. Tapez le nom de la portée
exactement comme vous l’avez convenu ensemble (lettres minuscules, chiffres et
tirets).

Cochez-en un seulement si ce répéteur est relié à ce réseau et que ses
opérateurs sont d’accord. Dans le doute, laissez-les décochés.

Vous utilisez une portée transfrontalière qui n’est pas dans la liste? [Partagez-la avec nous](../submit-idea.md) pour qu’on l’ajoute à l’outil.

### Encore trop de bruit?

Si les messages sans étiquette restent trop nombreux dans une région, les
répéteurs peuvent aussi limiter leur parcours avec `set flood.max.unscoped 3`.
Les messages étiquetés gardent la limite de 16 sauts. L’outil n’ajoute pas
cette ligne : utilisez-la seulement si les opérateurs de votre secteur sont
d’accord.

## Sources

- [MeshMapper](https://meshmapper.net/)
- [Référence des commandes MeshCore (en anglais)](https://docs.meshcore.io/cli_commands/)
- [Sources et licences](../assets/regions/NOTICE.txt)
