---
title: Set up a companion
description: Flash, configure and test a personal MeshCore companion in Canada, all on one page.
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

# Set up a companion

A companion is your personal MeshCore radio. It pairs with the MeshCore app on
your phone so you can send and receive messages. It doesn't relay messages for
anyone else. Setup takes about 20 to 30 minutes.

## Before you start

- **A supported device.** See the
  [recommended companions](../hardware/recommended-companions.md), and check that
  the [MeshCore flasher](https://meshcore.io/flasher) lists your exact board.
- **A USB cable that carries data.** Charge-only cables won't work.
- **Chrome or Edge on a computer.** The flasher needs
  [Web Serial](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API#browser_compatibility).
  Some boards also need a USB serial driver.
- **The MeshCore app** on your phone, version 1.43 or newer.

### Used this device before? Back it up first

!!! danger "Erase Flash deletes the device's stored data"
    That includes its identity (private key), name, contacts, channels and
    radio settings. An erased identity can't be recovered unless you backed it up.

1. Connect with the app that manages it now.
2. Note its name, radio settings and anything else you'd need to set again.
3. Export its private key with your app's backup option. Keep it secret: never
   post it in a screenshot, chat or issue.
4. Export contacts and channels if your app offers it.

If you can't back up something you need, **stop before Erase Flash** and
[ask for help](get-help.md).

## 1. Flash the firmware

1. Connect the device to your computer by USB.
2. Open the [MeshCore flasher](https://meshcore.io/flasher) and select your
   exact board.
3. Select **Companion Radio (Bluetooth)** and the firmware version for that board.
4. Follow the flasher's connection steps. Use **Enter DFU Mode** only if your
   board asks for it.
5. New device or deliberate reset? Back up first, then click **Erase Flash** only
   if your board's instructions require it. For an update, leave erase off.
6. Click **Flash** and wait for the completion message before unplugging.

### Check it worked

When it's done, the board restarts as a companion and the app can find it.

### Recovery if flashing fails

Don't keep erasing. Leave the device connected, refresh the flasher, put the
board back in DFU mode, select the same board and companion firmware, and try
**Flash** again. If the board no longer shows up, [ask for help](get-help.md)
before trying anything else.

## 2. Name it and set the radio

1. Open the MeshCore app and pair with your companion.
2. Give it a name that doesn't reveal where you live.
3. Check the [community directory](../provinces/index.md) for your area's
   settings. If none are listed, choose **Canada**
   (`910.525 MHz / 62.5 kHz / SF7 / CR5`) and confirm **3-byte** paths.
4. Save. The device restarts; reconnect when it's back.

Use **Canada** unless your community lists different settings. If Canada isn't
in your app, follow the [older-preset instructions](../provinces/index.md#canada-baseline).

## 3. Configure your companion scopes {#choose-a-scope}

**You can say hello on Public right away.** Think of your message as a letter.
A **scope** is a sticker you put on the envelope.

Each repeater can pass your message along if the sticker is on its list.
Ottawa uses `yow`. Try all three options to see how far your message travels
on this example route.

<div class="scope-letter">
  <fieldset>
    <legend>How far does your message go?</legend>
    <label><input type="radio" name="sticker" value="none">No sticker</label>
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
      <span data-if="none">The edge repeater needs a sticker.</span>
      <span data-if="yow">The Montréal repeater doesn’t have <b>yow</b> on its list.</span>
      <span data-if="onqc">All three repeaters have <b>onqc</b> on their lists.</span>
    </div>
  </div>
  <div class="scope-letter__route">
    <div>
      <strong>Ottawa city repeater</strong>
      <span><i data-code="none">None</i> <i data-code="yow">yow</i> <i data-code="onqc">onqc</i></span>
      <b>✓ Forwards</b>
    </div>
    <div>
      <strong>Edge repeater</strong>
      <span><i data-code="yow">yow</i> <i data-code="yul">yul</i> <i data-code="onqc">onqc</i></span>
      <b data-if="yow onqc">✓ Forwards</b>
      <b data-if="none" data-stop>✕ Stops here</b>
    </div>
    <div>
      <strong>Montréal city repeater</strong>
      <span><i data-code="none">None</i> <i data-code="yul">yul</i> <i data-code="onqc">onqc</i></span>
      <b data-if="yow" data-stop>✕ Stops here</b>
      <b data-if="onqc">✓ Forwards</b>
      <b data-if="none" data-idle>Not reached</b>
    </div>
  </div>
  <small>Three repeaters with shortened lists. Actual radio coverage varies.</small>
</div>

**No sticker yet?** If both the channel scope and **Default Region Scope**
are blank, your message goes out *unscoped*. City repeaters pass it on.
Edge repeaters stop it, so it may reach fewer people.

**You don't need matching scopes.** A friend who hears your hello on
`Public` can reply with a `yow` sticker. If their reply reaches you,
you can read it too. Your companion doesn't filter incoming messages by scope.

[See how city and edge repeaters decide which messages to forward](../config/scopes.md#how-a-repeater-decides).

!!! note "Unsure? Start with your local region"
    Set **Default Region Scope** to your local region code. In Ottawa, use
    **`yow`**. Elsewhere, [find your region code](../config/map.md).
    **You can change it at any time.**

**Who do you want to talk to?** Here's how it works from Ottawa (`yow`).

- **Chatting locally?** Use `yow` for [your default](#local-default)
  and [Public](#scope-a-channel). This covers local direct messages too.
- **Chatting publicly with people in Montréal or Québec City?**
  [Join #onqc and set its scope to onqc](#join-onqc). Keep your default at `yow`.
- **Sending a private message to a friend in Montréal or Québec City?**
  [Set your default to onqc for direct messages](#set-your-default-scope).

### Set or change your default region {#local-default}

1. In the MeshCore app, tap the **settings cog** → **Network Settings** →
   **Default Region Scope**.
2. If your region is missing, tap **Add Region** or **+**, type your code
   in lowercase (for example, `yow`) and tap the **checkmark**.
3. Select your region. Tap the **checkmark** in Settings and wait for **Settings Saved!**

Repeat these steps whenever you want to switch regions. Each channel keeps
its own scope. Only channels without a scope use your default.

### Set a scope for every channel {#scope-a-channel}

Start with `Public`. Use `yow` in Ottawa. Elsewhere, [find your region code](../config/map.md)
and use it in place of `yow`.

1. In the MeshCore app, tap **Channels** and open **Public**.
2. Tap **⋮** in the top right, then **Set Region Scope**.
3. If `yow` is missing, tap **+**, type `yow` and tap the **checkmark**.
4. Tap `yow` in the list. Check that the top of the chat says **Region: yow**.
5. Repeat for **every channel in your list**, including `#testing` and `#bots`.
   Use your region code for local channels. For `#onqc`, choose `onqc`.

??? example "Show the channel settings in the app"
    The yellow boxes show where to tap. After the first screen, the example
    uses `#testing`. The steps are the same for `Public`.

    1. Open the channel.

        [![Channels list with Public at the top](../assets/images/onqc-scopes/companion-07-channels.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-07-channels.webp)

    2. Choose **Set Region Scope**.

        [![#testing channel menu with Set Region Scope](../assets/images/onqc-scopes/companion-13-testing-menu.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-13-testing-menu.webp)

    3. Add your region if it's missing.

        [![Add Region screen with yow typed in](../assets/images/onqc-scopes/companion-15-add-yow.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-15-add-yow.webp)

    4. Select your region.

        [![Select Region list with onqc and yow and a Region has been added message](../assets/images/onqc-scopes/companion-16-yow-added.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-16-yow-added.webp)

    5. Check the top of the chat.

        [![#testing channel header showing Region: yow](../assets/images/onqc-scopes/companion-17-testing-scoped.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-17-testing-scoped.webp)

??? info "Why set a scope on Public?"
    When Ottawa, Montréal and Québec City shared one `Public` chat, it was
    hard to follow and repeaters spent more time transmitting. Each person
    sets their own channel scopes. Expect reminders on the mesh and on
    [Discord](https://discord.gg/GBCP4xdgNv) starting in January 2027.

    A scope also takes a little space. In our tests, the message limit on
    `Public` went from 137 to 127 characters.

**Only messaging locally?** You're done. [Test your companion](#test-it).

### Join #onqc for public chat across Ontario and Québec {#join-onqc}

Use `#onqc` to say hello to people in Montréal or Québec City. Anyone can join
this channel. Keep `Public` set to your local region.

1. In **Channels**, tap **⋮** at the top right → **Add Channel** →
   **Join a Hashtag Channel**. Already joined? Skip to step 3.
2. Enter `onqc` in lowercase. Check that the name shows `#onqc` with just
   one `#`, then tap **Join Channel**.
3. Open `#onqc`. Tap **⋮** → **Set Region Scope**.
4. If `onqc` is missing, tap **+**, type `onqc` **without the #** and tap
   the **checkmark**. Select `onqc` from the list.
5. Check the top of the chat for **#onqc** and **Region: onqc**.
   Send your public message here. Your friends should join and set the same scope to reply.

**Only using channels and local direct messages?** Keep your local default
(`yow` in Ottawa). [Test your companion](#test-it).

### Direct messages outside your local mesh (optional) {#set-your-default-scope}

For a private message from Ottawa (`yow`) to a friend in Montréal or Québec City,
**both of you** should set **Default Region Scope** to `onqc`. Your first
message uses your default to find a path. The reply uses your friend's
default to [find the way back](../config/scopes.md#route-discovery).

!!! warning "Check Public before changing your default"
    Any channel without its own scope will use `onqc` too.
    [Set Public and your other local channels to your region first](#scope-a-channel).

1. Tap the **settings cog** → **Network Settings** → **Default Region Scope**.
2. If `onqc` is missing, tap **Add Region** or **+**, type `onqc` and tap
   the **checkmark**.
3. Select `onqc`. Tap the **checkmark** in Settings and wait for **Settings Saved!**
4. Open **Contacts**, choose your friend and send a direct message.

??? example "Show how to set the default for direct messages"
    1. Open Settings.

        [![MeshCore app contacts list with the settings cog at the top right](../assets/images/onqc-scopes/companion-01-connected.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-01-connected.webp)

    2. Tap **Default Region Scope**.

        [![Settings screen with Network Settings and Default Region Scope](../assets/images/onqc-scopes/companion-02-settings.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-02-settings.webp)

    3. Tap **Add Region** if needed.

        [![Select Region screen with no regions and an Add Region button](../assets/images/onqc-scopes/companion-03-select-region.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-03-select-region.webp)

    4. Enter `onqc` and save it.

        [![Add Region screen with onqc typed in](../assets/images/onqc-scopes/companion-04-add-region.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-04-add-region.webp)

    5. Select `onqc`.

        [![Select Region screen with onqc listed](../assets/images/onqc-scopes/companion-05-pick-onqc.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-05-pick-onqc.webp)

    6. Save your settings.

        [![Settings showing onqc as the default region scope and a Settings Saved message](../assets/images/onqc-scopes/companion-06-saved.webp){ loading=lazy width="300" height="652" }](../assets/images/onqc-scopes/companion-06-saved.webp)

You can [switch back to your local region](#local-default) at any time.
Outside Ontario and Québec, ask your community which scope it uses for
direct messages between meshes.

### Bots and MeshMapper {#bots-and-meshmapper}

Bots and [MeshMapper](https://meshmapper.net/) use their region's label, such as
`ytr`, so their messages stay in their own area.

- **Bots:** on the bot's companion, set **Default Region Scope** to your region
  code, the same way as above. Set the channels it posts in to your region too.
- **MeshMapper:** use your region code as the scope for its messages.

A labelled message only travels through repeaters that have its label, so check
that the repeaters around you have been set up with it.

[Scopes and regions](../config/scopes.md) explains how scopes work, with
examples. Scopes don't change your radio settings.

## Test it {#test-it}

1. Send a message in the **Public** channel.
2. **Heard X Repeats** means a repeater picked it up. A plain **Sent** doesn't
   mean your settings are wrong: you may be out of range. Move somewhere with
   known coverage or ask your community to help test.
3. Reboot the companion and check that its name and settings stuck.

## What's next

- [Find your community](../provinces/index.md) and say hello.
- Learn the app with the [MeshCore how-to guides](../meshcore/general-howto.md).
- Nobody hears you? [Get help](get-help.md).
