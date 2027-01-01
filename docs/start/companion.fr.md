---
title: Configurer un appareil compagnon
description: Programmez, configurez et testez un appareil compagnon MeshCore au Canada, sur une seule page.
audience:
  - first-time-user
  - companion-owner
task: start-companion
scope: canada-baseline
status: verified
owner: docs-ux
last_reviewed: 2027-01-01
review_by: 2027-03-31
tested_with:
  content_baseline: 7daceca
  review_method: bilingual content and navigation checks, not physical-device testing
evidence:
  - https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md
  - https://github.com/meshcore-dev/MeshCore/issues/3302#issuecomment-5598886579
  - https://www.qsl.net/ah6rh/am-radio/hawaii/meshcore-hawaii.html
  - Content and linked setup paths reviewed on 2026-10-29; radio and installation checks remain operator tasks.
page_styles:
  - assets/setup/scope-letter.css?v=20270101-2
difficulty: beginner
estimated_time: 20-30 minutes
destructive: true
requires:
  - supported-companion
  - data-capable-usb-cable
---

# Configurer un appareil compagnon

Un appareil compagnon est votre radio MeshCore personnelle. Il se jumelle à
l’application MeshCore sur votre téléphone pour envoyer et recevoir des
messages. Il ne relaie pas les messages des autres. Comptez de 20 à 30 minutes.

## Avant de commencer

- **Un appareil compatible.** Consultez les
  [appareils compagnons recommandés](../hardware/recommended-companions.md) et
  vérifiez que le [programme de mise à jour MeshCore](https://meshcore.io/flasher)
  propose votre carte exacte.
- **Un câble USB de données.** Les câbles de recharge seulement ne fonctionnent pas.
- **Chrome ou Edge sur un ordinateur.** Le programme exige
  [Web Serial](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API#browser_compatibility).
  Certaines cartes exigent aussi un pilote série USB.
- **L’application MeshCore** sur votre téléphone, version 1.43 ou plus récente.

### Appareil déjà utilisé? Sauvegardez-le d’abord

!!! danger "Erase Flash supprime les données enregistrées dans l’appareil"
    Cela comprend son identité (clé privée), son nom, ses contacts, ses canaux
    et ses réglages radio. Une identité effacée ne peut être récupérée que si
    vous l’avez sauvegardée.

1. Connectez-vous avec l’application qui le gère actuellement.
2. Notez son nom, ses réglages radio et tout ce que vous devrez régler de nouveau.
3. Exportez sa clé privée avec l’option de sauvegarde de votre application.
   Gardez-la secrète : ne la publiez jamais dans une capture d’écran, une
   discussion ou un billet.
4. Exportez les contacts et les canaux si votre application le permet.

Si vous ne pouvez pas sauvegarder quelque chose d’important,
**arrêtez-vous avant Erase Flash** et [demandez de l’aide](get-help.md).

## 1. Programmer le micrologiciel

1. Branchez l’appareil à votre ordinateur par USB.
2. Ouvrez le [programme de mise à jour MeshCore](https://meshcore.io/flasher) et
   sélectionnez votre carte exacte.
3. Sélectionnez **Companion Radio (Bluetooth)** et la version du micrologiciel
   pour cette carte.
4. Suivez les étapes de connexion du programme. Utilisez **Enter DFU Mode**
   seulement si votre carte le demande.
5. Appareil neuf ou réinitialisation voulue? Sauvegardez d’abord, puis cliquez
   sur **Erase Flash** seulement si les instructions de votre carte l’exigent.
   Pour une mise à jour, laissez l’effacement désactivé.
6. Cliquez sur **Flash** et attendez le message de fin avant de débrancher.

### Vérifier que ça a fonctionné

Une fois terminé, la carte redémarre comme compagnon et l’application peut la
trouver.

### Récupération si la programmation échoue

N’effacez pas l’appareil à répétition. Laissez-le branché, actualisez le
programme, remettez la carte en mode DFU, sélectionnez la même carte et le
micrologiciel du compagnon, puis réessayez **Flash**. Si la carte n’apparaît
plus, [demandez de l’aide](get-help.md) avant d’essayer autre chose.

## 2. Le nommer et régler la radio

1. Ouvrez l’application MeshCore et jumelez votre compagnon.
2. Donnez-lui un nom qui ne révèle pas où vous habitez.
3. Consultez le [répertoire des communautés](../provinces/index.md) pour les
   réglages de votre région. Si aucun n’est indiqué, choisissez **Canada**
   (`910.525 MHz / 62.5 kHz / SF7 / CR5`) et confirmez les parcours de **3 octets**.
4. Enregistrez. L’appareil redémarre; reconnectez-vous ensuite.

Utilisez **Canada**, sauf si votre communauté indique d’autres paramètres. Si
Canada n’apparaît pas dans votre application, suivez les
[consignes pour l’ancien préréglage](../provinces/index.md#canada-baseline).

## 3. Régler les portées de votre compagnon {#choisir-un-scope}

**Vous pouvez dire bonjour sur Public tout de suite.** Imaginez que votre
message est une lettre. La **portée**, c’est l’étiquette que vous collez
sur l’enveloppe.

Chaque répéteur peut relayer votre message si l’étiquette figure sur sa
liste. À Ottawa, utilisez `yow`. Essayez les trois options pour voir
jusqu’où va votre message sur ce trajet fictif.

<div class="scope-letter">
  <fieldset>
    <legend>Jusqu’où va votre message?</legend>
    <label><input type="radio" name="sticker" value="none">Sans étiquette</label>
    <label><input type="radio" name="sticker" value="yow" checked>yow</label>
    <label><input type="radio" name="sticker" value="onqc">onqc</label>
  </fieldset>
  <div class="scope-letter__message">
    <div class="scope-letter__envelope" aria-hidden="true">
      <svg viewBox="0 0 90 52" fill="none" stroke="currentColor" stroke-width="2" preserveAspectRatio="none">
        <path d="M0 0 41 30Q45 33 49 30L90 0M0 52 34 25M90 52 56 25"/>
      </svg>
      <b data-if="yow">yow</b><b data-if="onqc">onqc</b>
    </div>
    <div role="status">
      <span data-if="none">Le répéteur de bordure exige une étiquette.</span>
      <span data-if="yow">La liste du répéteur de Montréal ne contient pas <b>yow</b>.</span>
      <span data-if="onqc">Les trois listes contiennent <b>onqc</b>.</span>
    </div>
  </div>
  <div class="scope-letter__route">
    <div>
      <strong>Répéteur d’Ottawa</strong>
      <span><i data-code="none">Aucune</i> <i data-code="yow">yow</i> <i data-code="onqc">onqc</i></span>
      <b>✓ Relaie</b>
    </div>
    <div>
      <strong>Répéteur de bordure</strong>
      <span><i data-code="yow">yow</i> <i data-code="yul">yul</i> <i data-code="onqc">onqc</i></span>
      <b data-if="yow onqc">✓ Relaie</b>
      <b data-if="none" data-stop>✕ Arrêt ici</b>
    </div>
    <div>
      <strong>Répéteur de Montréal</strong>
      <span><i data-code="none">Aucune</i> <i data-code="yul">yul</i> <i data-code="onqc">onqc</i></span>
      <b data-if="yow" data-stop>✕ Arrêt ici</b>
      <b data-if="onqc">✓ Relaie</b>
      <b data-if="none" data-idle>Non reçu</b>
    </div>
  </div>
  <small>Trois répéteurs aux listes abrégées. La couverture radio réelle varie.</small>
</div>

**Pas encore d’étiquette?** Si la portée du canal et le champ **Default Region
Scope** sont tous les deux vides, votre message part *sans portée*. Les
répéteurs de ville le relaient. Les répéteurs de bordure l’arrêtent, donc
moins de gens pourraient le recevoir.

**Vous pouvez échanger même si vos portées diffèrent.** Un ami qui reçoit
votre bonjour sur `Public` peut vous répondre avec l’étiquette `yow`. Si sa
réponse vous parvient, vous pouvez la lire. Votre compagnon ne filtre pas
les messages reçus selon leur portée.

[Voyez comment les répéteurs de ville et de bordure choisissent les messages à relayer](../config/scopes.md#comment-un-repeteur-decide).

!!! note "Vous hésitez? Commencez par votre région"
    Réglez **Default Region Scope** sur le code de votre région. À Ottawa,
    utilisez **`yow`**. Ailleurs, [trouvez le code de votre région](../config/map.md).
    **Vous pouvez modifier ce réglage à tout moment.**

**À qui voulez-vous parler?** Prenons l’exemple d’Ottawa (`yow`).

- **À des gens du coin?** Utilisez `yow` pour [la portée par défaut](#local-default)
  et [Public](#scope-a-channel). Cela couvre aussi les messages privés locaux.
- **À des gens de Montréal ou de Québec dans une discussion publique?**
  [Joignez-vous à #onqc et réglez sa portée sur onqc](#join-onqc).
  Gardez `yow` comme portée par défaut.
- **À un ami à Montréal ou à Québec en privé?**
  [Réglez la portée par défaut sur onqc pour les messages privés](#regler-votre-portee-par-defaut).

### Régler ou modifier votre région par défaut {#local-default}

1. Dans l’application MeshCore, touchez la **roue des réglages** →
   **Network Settings** → **Default Region Scope**.
2. Si votre région manque, touchez **Add Region** ou **+**, tapez votre code
   en minuscules (par exemple `yow`) et touchez le **crochet**.
3. Sélectionnez votre région. Touchez le **crochet** dans Settings et attendez
   que **Settings Saved!** apparaisse.

Répétez ces étapes pour changer de région quand vous le souhaitez. Chaque
canal conserve sa propre portée. Seuls les canaux sans portée utilisent
la portée par défaut.

### Régler la portée de chaque canal {#scope-a-channel}

Commencez par `Public`. À Ottawa, utilisez `yow`. Ailleurs,
[trouvez le code de votre région](../config/map.md) et utilisez-le à la place de `yow`.

1. Dans l’application MeshCore, touchez **Channels** et ouvrez **Public**.
2. Touchez **⋮** en haut à droite, puis **Set Region Scope**.
3. Si `yow` manque, touchez **+**, tapez `yow` et touchez le **crochet**.
4. Touchez `yow` dans la liste. Vérifiez que **Region: yow** s’affiche en haut du canal.
5. Répétez ces étapes pour **chaque canal de votre liste**, y compris `#testing` et `#bots`.
   Utilisez le code de votre région pour les canaux locaux. Pour `#onqc`, choisissez `onqc`.

??? example "Voir les réglages du canal dans l’application"
    Les cadres jaunes indiquent où toucher. Après le premier écran, l’exemple
    montre `#testing`. Les étapes sont les mêmes pour `Public`.

    1. Ouvrez le canal.

        [![Liste des canaux avec Public en haut](../assets/images/onqc-scopes/companion-07-channels.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-07-channels.webp)

    2. Choisissez **Set Region Scope**.

        [![Menu du canal #testing avec Set Region Scope](../assets/images/onqc-scopes/companion-13-testing-menu.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-13-testing-menu.webp)

    3. Ajoutez votre région au besoin.

        [![Écran Add Region avec yow tapé](../assets/images/onqc-scopes/companion-15-add-yow.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-15-add-yow.webp)

    4. Sélectionnez votre région.

        [![Liste Select Region avec onqc et yow et le message Region has been added](../assets/images/onqc-scopes/companion-16-yow-added.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-16-yow-added.webp)

    5. Vérifiez le haut du canal.

        [![En-tête du canal #testing affichant Region: yow](../assets/images/onqc-scopes/companion-17-testing-scoped.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-17-testing-scoped.webp)

??? info "Pourquoi régler la portée de Public?"
    Quand Ottawa, Montréal et Québec partageaient le même canal `Public`,
    les échanges étaient difficiles à suivre et les répéteurs passaient plus
    de temps à émettre. Chaque personne règle la portée de ses canaux.
    Des rappels sont prévus sur le réseau et sur
    [Discord](https://discord.gg/GBCP4xdgNv) à partir de janvier 2027.

    La portée prend un peu de place. Lors de nos essais sur `Public`, la
    limite par message est passée de 137 à 127 caractères.

**Vous restez sur le réseau local?** C’est tout. [Testez votre compagnon](#tester-lappareil).

### Rejoindre #onqc pour discuter en public en Ontario et au Québec {#join-onqc}

Utilisez `#onqc` pour saluer des gens de Montréal ou de Québec. Tout le monde
peut se joindre à ce canal. Gardez `Public` réglé sur votre région.

1. Dans **Channels**, touchez **⋮** en haut à droite → **Add Channel** →
   **Join a Hashtag Channel**. Si vous êtes déjà membre, passez à l’étape 3.
2. Tapez `onqc` en minuscules. Vérifiez que le nom affiche `#onqc` avec
   un seul `#`, puis touchez **Join Channel**.
3. Ouvrez `#onqc`. Touchez **⋮** → **Set Region Scope**.
4. Si `onqc` manque, touchez **+**, tapez `onqc` **sans le #** et touchez
   le **crochet**. Sélectionnez `onqc` dans la liste.
5. Vérifiez que **#onqc** et **Region: onqc** s’affichent en haut du canal.
   Envoyez votre message public ici. Pour répondre, vos amis doivent aussi
   se joindre au canal et choisir la même portée.

**Vous utilisez seulement les canaux et les messages privés locaux?**
Gardez votre région par défaut (`yow` à Ottawa). [Testez votre compagnon](#tester-lappareil).

### Messages privés hors de votre réseau local (facultatif) {#regler-votre-portee-par-defaut}

Pour écrire en privé d’Ottawa (`yow`) à un ami à Montréal ou à Québec,
réglez **tous les deux** le champ **Default Region Scope** sur `onqc`.
Votre premier message utilise votre portée par défaut pour trouver un chemin.
La réponse utilise celle de votre ami pour [trouver le chemin du retour](../config/scopes.md#route-discovery).

!!! warning "Vérifiez Public avant de modifier la portée par défaut"
    Tout canal sans portée propre utilisera aussi `onqc`.
    [Réglez d’abord Public et vos autres canaux locaux sur votre région](#scope-a-channel).

1. Touchez la **roue des réglages** → **Network Settings** → **Default Region Scope**.
2. Si `onqc` manque, touchez **Add Region** ou **+**, tapez `onqc` et touchez
   le **crochet**.
3. Sélectionnez `onqc`. Touchez le **crochet** dans Settings et attendez
   que **Settings Saved!** apparaisse.
4. Ouvrez **Contacts**, choisissez votre ami et envoyez-lui un message privé.

??? example "Voir comment régler la portée par défaut pour les messages privés"
    1. Ouvrez les réglages.

        [![Liste des contacts de l’application MeshCore avec la roue des réglages en haut à droite](../assets/images/onqc-scopes/companion-01-connected.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-01-connected.webp)

    2. Touchez **Default Region Scope**.

        [![Écran Settings avec Network Settings et Default Region Scope](../assets/images/onqc-scopes/companion-02-settings.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-02-settings.webp)

    3. Touchez **Add Region** au besoin.

        [![Écran Select Region sans région et bouton Add Region](../assets/images/onqc-scopes/companion-03-select-region.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-03-select-region.webp)

    4. Tapez `onqc` et enregistrez.

        [![Écran Add Region avec onqc tapé](../assets/images/onqc-scopes/companion-04-add-region.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-04-add-region.webp)

    5. Sélectionnez `onqc`.

        [![Écran Select Region avec onqc dans la liste](../assets/images/onqc-scopes/companion-05-pick-onqc.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-05-pick-onqc.webp)

    6. Enregistrez les réglages.

        [![Settings avec onqc comme portée par défaut et le message Settings Saved](../assets/images/onqc-scopes/companion-06-saved.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-06-saved.webp)

Vous pouvez [revenir à votre région](#local-default) à tout moment.
Ailleurs qu’en Ontario et au Québec, demandez à votre communauté quelle
portée utiliser pour les messages privés entre réseaux.

### Robots et MeshMapper { #bots-and-meshmapper }

Les robots et [MeshMapper](https://meshmapper.net/) utilisent l’étiquette de
leur région, comme `ytr`, pour que leurs messages restent dans leur secteur.

- **Robots :** sur l’appareil compagnon du robot, réglez **Default Region
  Scope** sur le code de votre région, de la même façon que ci-dessus. Réglez
  aussi sur votre région les canaux où il publie.
- **MeshMapper :** utilisez le code de votre région comme portée pour ses
  messages.

Un message étiqueté ne passe que par les répéteurs qui ont son étiquette :
vérifiez donc que les répéteurs autour de vous ont été configurés avec elle.

[Portées et régions](../config/scopes.md) explique le fonctionnement des
portées, avec des exemples. Les portées ne changent pas les réglages radio.

## Tester l’appareil {#tester-lappareil}

1. Envoyez un message dans le canal **Public**.
2. **Heard X Repeats** signifie qu’un répéteur l’a capté. Un simple **Sent** ne
   veut pas dire que vos réglages sont incorrects : vous êtes peut-être hors de
   portée. Rendez-vous dans une zone couverte ou demandez à votre communauté de
   vous aider à faire l’essai.
3. Redémarrez le compagnon et vérifiez que son nom et ses réglages sont conservés.

## Et ensuite?

- [Trouvez votre communauté](../provinces/index.md) et présentez-vous.
- Apprenez l’application avec les [guides pratiques de MeshCore](../meshcore/general-howto.md).
- Personne ne vous entend? [Obtenez de l’aide](get-help.md).
