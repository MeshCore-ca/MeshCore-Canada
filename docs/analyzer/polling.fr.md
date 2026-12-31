---
title: Interrogation par l’observateur
description: Un observateur interroge un répéteur voisin sur sa batterie et son état quand un utilisateur de Beacon le demande, puis envoie les réponses à Beacon. Bêta.
audience:
  - repeater-operator
  - observer-operators
task: enable-observer-polling
scope: canada-baseline
status: draft
owner: meshcore-canada
last_reviewed: 2026-12-01
review_by: 2027-02-24
difficulty: intermediate
estimated_time: 30 minutes
destructive: false
---

# Interrogation par l’observateur

!!! warning "Bêta"
    L’interrogation utilise un micrologiciel bêta. Ne l’installez pas sur une
    radio difficile d’accès.

L’interrogation vous permet de voir la batterie, la température et l’état d’un
répéteur dans Beacon de MeshCore Canada (live.meshcore.ca) sans vous y
connecter par le réseau maillé. Un observateur qui entend le répéteur
directement lui demande ces relevés environ une fois par heure, puis les envoie
à Beacon par Internet.

![Deux cartes. Aujourd’hui, une question sur la batterie d’un répéteur éloigné est relayée par six répéteurs, et la réponse aussi. Avec Beacon, l’observateur le plus proche du répéteur l’interroge par un seul court lien radio, et tout le reste passe par Internet.](../assets/images/observer-polling.png)

## Demander l’interrogation de votre répéteur { #request-polling }

Vous pouvez demander à Beacon de faire interroger votre répéteur par un
observateur bénévole. Cet observateur doit entendre votre répéteur directement
et avoir une place libre pour accepter la demande.

1. Ouvrez [Beacon Canada](https://live.meshcore.ca/) et choisissez **Réglages** →
   **Se connecter**. Si vous avez besoin d’un compte, choisissez **Créer un
   compte**, confirmez votre adresse courriel, puis connectez-vous.
2. Ouvrez **Nœuds**, trouvez votre répéteur et sélectionnez-le pour afficher
   ses détails.
3. Dépliez **Télémétrie** et saisissez le mot de passe invité du répéteur.
   Vous pouvez laisser le champ vide si le répéteur accepte une connexion
   d’invité sans mot de passe ou avec `hello`. Gardez votre mot de passe
   administrateur confidentiel.
4. Sélectionnez **Demander la télémétrie**. Si Beacon indique qu’un
   observateur qu’il ne gère pas interroge déjà votre répéteur, vous pouvez
   consulter les relevés affichés ou confirmer que vous voulez que Beacon
   charge un autre observateur de l’interroger.

Pour suivre votre demande, ouvrez **Réglages** → **Profil**, puis consultez
**Demandes de télémétrie**. Une demande peut rester en attente jusqu’à ce
qu’un observateur qui entend le répéteur ait une place libre. Une fois les
relevés reçus, ils s’affichent sous **Télémétrie** sur la page du répéteur. Si
le répéteur refuse la connexion, saisissez le bon mot de passe invité dans
**Demandes de télémétrie**. Vous pouvez aussi y supprimer la demande.

Si votre répéteur est aussi un observateur, il transmet ses propres relevés.
Ouvrez sa vue **Observateur** pour les consulter.

## Pourquoi c’est utile

Aujourd’hui, pour vérifier la batterie d’un répéteur éloigné, vous vous y
connectez depuis chez vous. Votre compagnon inonde d’abord le réseau maillé
pour trouver un chemin. Ensuite, votre requête est relayée par tous les
répéteurs entre vous et lui, et la réponse aussi. Ça occupe une bonne partie
du réseau maillé, et ça échoue souvent.

Certaines personnes utilisent Home Assistant pour vérifier à intervalles
réguliers. Il réinitialise souvent son chemin, donc il inonde le réseau encore
plus souvent pour retrouver une route.

Avec l’interrogation, un observateur qui entend le répéteur directement lui
pose la question à votre place. Beacon et le micrologiciel d’interrogation ne
font que du zéro saut (aucun répéteur entre les deux) et n’inondent jamais le
réseau, donc il suffit d’un court échange radio. Les relevés sont partagés
avec la communauté dans Beacon.

## Comment ça fonctionne

1. Un observateur dont l’interrogation est activée s’inscrit auprès de Beacon.
2. Le propriétaire d’un répéteur, qui a un compte Beacon, demande à Beacon de
   faire interroger son répéteur. S’il fournit un mot de passe invité, Beacon
   le conserve sous forme chiffrée et le transmet aux observateurs chargés de
   l’interrogation.
3. Beacon regarde quels observateurs entendent ce répéteur directement,
   choisit celui qui a le meilleur signal et lui confie la tâche.
4. Environ une fois par heure, cet observateur demande au répéteur sa batterie,
   sa température et son état, puis envoie les réponses à Beacon.

Trois limites sont intégrées :

- **Mots de passe invité seulement.** Un mot de passe invité permet de lire les
  statistiques sans rien modifier. Les mots de passe administrateur ne sont
  jamais acceptés.
- **Voisins directs seulement.** L’observateur ne s’adresse qu’aux répéteurs
  qu’il entend directement, donc rien ne s’ajoute au reste du réseau maillé.
- **Peu de trafic.** Au plus deux interrogations par répéteur par heure, une à
  la fois.

## Ce qu’il vous faut

- Une carte pour laquelle le micrologiciel d’interrogation existe. Ce sont des
  cartes ESP32 avec PSRAM (mémoire supplémentaire) : Station G2, Station G3,
  Heltec V4 (y compris les versions avec trousse d’extension et R8) et
  T-Beam S3 Supreme (SX1262). La Heltec V3 n’a pas de PSRAM, donc elle ne peut
  pas interroger.
- Le Wi-Fi à l’endroit où se trouve l’observateur.
- Chrome ou Edge sur un ordinateur, et un câble de données USB.

## Avant de commencer

La première fois que vous programmez le micrologiciel d’interrogation, vous
devez cocher **Erase device**. Ça efface tous les réglages de la carte, ainsi
que son identité.

- Notez ses réglages radio, son nom et son mot de passe administrateur.
- Si la carte est déjà en service, sauvegardez sa clé privée pour qu’elle garde
  son identité : envoyez `get prv.key` et gardez la réponse dans votre
  gestionnaire de mots de passe. Vous la remettrez après la programmation.
  [Sauvegarder un répéteur en service](../config/guide.md#back-up) donne les
  étapes.

## Configuration

Le plus simple est l’[outil de configuration](../config/index.md?type=observer).
Choisissez **Répéteur observateur**, puis **ESP32 avec PSRAM**, puis répondez
**Oui** quand il demande s’il faut activer l’interrogation. Il vous donne les
étapes de programmation et toutes les commandes à coller.

Pour le faire à la main :

1. Ouvrez l’[outil de programmation des observateurs](https://observer.gessaman.com/)
   dans Chrome ou Edge.
2. Choisissez **MQTT Observer Firmware**, votre carte, puis **Repeater**.
3. Sous **Version**, choisissez `v1.18.0.1-poll`. Ce n’est pas la plus récente
   de la liste.
4. Cochez **Erase device** si la carte reçoit le micrologiciel d’interrogation
   pour la première fois. Laissez la case décochée pour les mises à jour
   suivantes, afin de garder vos réglages.
5. Programmez la carte et attendez qu’elle redémarre.
6. Si vous avez sauvegardé une clé privée, remettez-la maintenant, tant que la
   carte est encore branchée. Dans la Console de l’outil de programmation,
   envoyez `set prv.key <clé sauvegardée>`, puis `reboot`.
7. Configurez-la comme répéteur observateur : radio, nom, Wi-Fi et les deux
   serveurs de MeshCore Canada.
   [Ce que fait chaque réglage](../config/guide.md#settings) donne ces lignes.
8. Activez l’interrogation. Envoyez ces lignes dans la Console de l’outil de
   programmation, ou dans la Command Line de l’application MeshCore :

    ```text
    set poll.url https://live.meshcore.ca
    set poll.requests on
    set poll on
    ```

    La première ligne indique à l’observateur où se trouve Beacon. La deuxième
    laisse Beacon lui confier les répéteurs que des utilisateurs de Beacon
    demandent d’interroger. La troisième active l’interrogation.

Ne touchez pas à `poll.slot` ni à `poll.consent`. L’observateur trouve lui-même
le bon emplacement MQTT.

## Réglages facultatifs

L’interrogation fonctionne sans aucun de ces réglages.

**Interroger moins souvent.** Beacon décide à quelle fréquence un répéteur est
interrogé. `set poll.interval <minutes>` ne peut que ralentir votre
observateur. La valeur va de 30 à 1440 minutes, et elle est de 60 par défaut.

**Toujours interroger un de vos répéteurs.** Ajoutez-le par sa clé publique
(64 caractères), et l’observateur l’interroge peu importe ce que Beacon
demande. L’observateur doit entendre le répéteur directement. Vous pouvez en
ajouter jusqu’à 8.

```text
poll add <clé publique du répéteur>
```

**Utiliser un autre mot de passe invité.** Par défaut, l’observateur essaie un
mot de passe invité vide, puis `hello`. Si un répéteur en utilise un autre,
indiquez-le :

```text
poll pw <clé publique du répéteur> set <mot de passe invité>
```

## Capteurs supplémentaires sur un répéteur { #extra-sensors }

Une connexion invité ne lit que la batterie et la température de la carte d’un
répéteur. Si le répéteur a d’autres capteurs, comme un moniteur d’alimentation
(un INA3221) ou un capteur météo, l’observateur a besoin d’un accès en lecture
seule (Read Only) pour les lire. La lecture seule ne permet de rien modifier
non plus.

1. Sur l’observateur, envoyez `get poll.key`. Il répond par `>` et 64
   caractères. C’est sa clé d’interrogation. S’il répond
   `Error: no polling key yet (set poll on)`, activez d’abord l’interrogation.
2. Connectez-vous au répéteur comme administrateur et envoyez :

    ```text
    setperm <clé d’interrogation> 1
    ```

L’observateur se connecte d’abord avec un mot de passe vide. Le répéteur trouve
la clé d’interrogation dans sa liste et lui donne la lecture seule, sans mot de
passe. Après l’interrogation suivante, les capteurs apparaissent sous forme de
graphiques sur la page du répéteur dans Beacon.

!!! warning "Utilisez la clé d’interrogation, pas la clé publique"
    L’observateur interroge avec sa propre clé d’interrogation. Ce n’est pas la
    clé publique que l’application MeshCore affiche pour lui. Ajouter la clé
    publique au répéteur ne sert à rien pour l’interrogation.

Ça ne fonctionne que si `get poll` indique `key own`. Avec une clé partagée, le
répéteur ne la reconnaîtra pas.

## Vérifier que ça fonctionne

| Commande | Ce que vous devriez voir |
|---|---|
| `get poll` | L’interrogation activée, le mode `telemetry`, un emplacement MQTT et les répéteurs interrogés |
| `get poll.status` | Une ligne par répéteur, avec son dernier résultat |
| `get poll.status 1` | Les détails du premier répéteur : batterie, température, prochaine interrogation |
| `poll now <clé publique du répéteur>` | Une interrogation immédiate (au plus une par minute) |
| `get mqtt.status` | Se termine par `poll:` et le nombre de répéteurs qui ont répondu |
| `get poll.key` | La clé avec laquelle l’observateur interroge |

La liste des répéteurs reste vide tant que Beacon n’en confie pas un à votre
observateur, ou que vous n’en ajoutez pas un vous-même. Une fois
l’interrogation commencée, les relevés apparaissent sur la page du répéteur
dans Beacon, et l’observateur reçoit l’étiquette Poller.

## Si rien ne se passe

- **`get poll` indique le mode `unknown` :** Beacon n’a pas encore répondu.
  Vérifiez `poll.url` et que le Wi-Fi fonctionne. Rien n’est interrogé tant que
  l’observateur n’a pas réglé son horloge par Wi-Fi.
- **`get poll` n’indique aucun emplacement :** aucun emplacement MQTT ne
  correspond aux serveurs de Beacon. Vérifiez les serveurs de MeshCore Canada
  dans `get mqtt.status`.
- **`not_direct` :** l’observateur n’a pas entendu ce répéteur directement
  depuis un jour.
- **`login failed` :** le répéteur n’accepte ni un mot de passe invité vide ni
  `hello`. Indiquez son mot de passe invité avec `poll pw`.
- **L’interrogation s’est arrêtée pour un répéteur :** le répéteur a laissé
  entrer l’observateur comme administrateur. L’observateur refuse l’accès
  administrateur, donc il cesse d’interroger ce répéteur. Corrigez les mots de
  passe du répéteur pour qu’une connexion invité reste une connexion invité,
  puis envoyez `poll enable <clé publique du répéteur>`.
- **Seules la batterie et la température s’affichent, mais le répéteur a des
  capteurs :** la clé d’interrogation n’est pas dans la liste du répéteur en
  lecture seule. Ajoutez la clé donnée par `get poll.key`, pas la clé publique
  de l’observateur. Voir
  [Capteurs supplémentaires sur un répéteur](#extra-sensors).

Plus d’aide : [Dépanner un observateur](troubleshooting.md).
