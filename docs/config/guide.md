---
title: How repeaters work
description: What repeaters and repeater observers do, what each setup command means, and how city and edge repeaters differ.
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

# How repeaters work

This page explains the ideas behind the [setup tool](index.md): what a repeater
does and what each command in the tool's list means. You don't need to read it
first: the tool asks one question at a time and explains every command as you go.

How labels decide where a message goes is on its own page,
[Scopes and regions](scopes.md). The scopes for your own radio are in
[Set up a companion](../start/companion.md#choose-a-scope).

**On this page:** [What a repeater is](#what-a-repeater-is) ·
[Repeater observers](#repeater-observers) ·
[What each setting does](#settings) ·
[City or edge repeater](#city-or-edge)

## What a repeater is {#what-a-repeater-is}

A repeater passes messages on so they reach further.

It's a MeshCore radio that stays switched on in one place, ideally up high on a
roof or a mast. Nobody chats on it. People chat on a **companion**: the small
radio they pair with the MeshCore app on their phone or computer. When a
repeater hears a message, it can send it out again, so it reaches people who
are too far away to hear the companion. Each repeater that passes a message on
is one **hop**.

Before it passes a message on, a repeater checks two things:

- **Is the message labelled for somewhere it serves?** Its region list decides
  that. See [Scopes and regions](scopes.md).
- **Has it gone too far already?** After 16 hops, no repeater passes it on.

Every device nearby has to use the same radio settings, or they can't hear each
other. Most of Canada uses the Canada radio settings; some local groups use
their own.

To set one up, use the [setup tool](index.md). For hardware and where to put it,
see [repeater devices](../hardware/recommended-repeaters.md) and
[mounting options](../hardware/repeater-mounting-options.md).

## What a repeater observer is {#repeater-observers}

A repeater observer is a repeater that also reports what it hears to
live.meshcore.ca, so everyone can see how the mesh is doing. It needs Wi-Fi to
do that.

That's why it needs an **ESP32** board: nRF52 boards have no Wi-Fi. It runs the
observer firmware from the [observer flasher](https://observer.gessaman.com/),
under MQTT Observer Firmware. Its reports go over your Wi-Fi to the two
MeshCore Canada servers, using MQTT (a common way for devices to send reports
to a server).

It works in one of two ways:

- **Repeat and observe:** a full repeater that also reports what it hears. Most
  people pick this.
- **Listen only:** it reports what it hears to live.meshcore.ca but never passes
  anything on.

On an ESP32 board with PSRAM (extra memory), such as a Station G2, Station G3,
Heltec V4 or T-Beam S3 Supreme, it can also poll a nearby repeater for its
battery and status when a Beacon user asks for it. That's [observer polling](../analyzer/polling.md), which is
in beta.

Either way it reports what it hears. Listen only is handy indoors or next to
another repeater, where repeating would only add noise. You can switch later
with `set repeat on` or `set repeat off`.

A repeater observer is one kind of observer. Others use RemoteTerm, Home
Assistant or a small computer next to a radio:
[Set up a network observer](../analyzer/intro.md) helps you choose one.
[Observer data and privacy](../analyzer/data-collection-access.md) explains
what the reports contain.

## What each setting does {#settings}

The setup tool explains every command in its list in one sentence. These are the
same explanations, all in one place. The examples are for a repeater in
Belleville, whose region is `ytr` (Quinte West). Your list uses your own town,
region and name.

You paste the commands one at a time into the flasher's Console, or send them
from the repeater's Command Line in the MeshCore app. Most answer `OK`. Lines
with words between `<` and `>` are ones you type yourself: the tool never asks
for your passwords, so it can't copy them for you.

### Basics

`set radio 910.525,62.5,7,5`
:   Use the Canada radio settings: 910.525 MHz, 62.5 kHz, spreading factor 7, coding rate 5. Every device nearby has to match.

`set radio 909,62.5,7,5`
:   Use the BC Mesh radio settings: 909 MHz, 62.5 kHz, spreading factor 7, coding rate 5. Every device nearby has to match.

    [BC Mesh](../provinces/british-columbia.md#community-bc-mesh) uses 909.000 MHz
    on the Lower Mainland and Vancouver Island. Confirm which network you want
    to join before changing your radio.

`set radio 904.2,500,10,8`
:   [NL Mesh](../provinces/newfoundland-and-labrador.md#community-nl-mesh)
    proposes these settings for its group in the St. John's area. Choose them
    only if you're joining that group. The Canada preset is still available.

When you send the commands from your phone, the radio line is left out:
changing the radio settings from your phone would cut off the connection you're
using.

`set name Belleville_R1`
:   The name other people see.

    Keep it to about 30 letters (accented letters count as two). Spaces are
    fine, but not `[ ] \ : , ? *`: the repeater won't accept them.

`set lat 44.1628`
:   Show it on maps at the spot you picked. This line sets the latitude.

`set lon -77.3832`
:   This line sets the longitude, so maps show it at the spot you picked.

    The tool shows a map with a pin where you said it will be installed. Drag
    it, tap the map, or type the coordinates. Most people pick a spot a block
    or two from the repeater. Tick **Disable location** and both lines are left
    out, so maps won't show it.

`password <your new admin password>`
:   Set the admin password you'll use to manage it from the app. Keep it in your password manager.

`password <your new admin password>`, on a repeater that's already running
:   Change the admin password, or skip this line to keep the current one. Keep it in your password manager.

### MeshCore Canada settings

An *announcement* (advert) is how a device tells others it exists. The path
hash setting affects your repeater's own adverts, not which messages it forwards.
These save by themselves.

`set path.hash.mode 2`
:   Use 3-byte repeater IDs for this repeater's own adverts (Canada default).

`set path.hash.mode 1`
:   Use 2-byte repeater IDs for this repeater's own adverts, as proposed by NL Mesh.

    When reconfiguring by phone in a zone with different local hash settings,
    the tool leaves the existing hash setting alone.

`set advert.interval 240`
:   Announce itself to repeaters in direct range every 4 hours.

`set flood.advert.interval 47`
:   Announce itself across the wider mesh every 47 hours.

`set flood.max 16`
:   Never pass on a message after 16 hops (each repeater that passes it on is one hop).

`set loop.detect moderate`
:   Drop messages that keep coming back through this repeater, so a loop can't flood the mesh. Firmware 1.14 and newer; see [loop detection](#loop-detection).

### Scopes

The scope lines for a Belleville city repeater on firmware 1.16 or newer:

`region def ytr|* on|* onqc|* can|* na`
:   Pass on messages labelled for Quinte West (ytr), Ontario (on), Ontario + Québec (onqc), Canada (can) and North America (na).

`region allowf *`
:   Also pass on messages with no label, as a city repeater does.

`region denyf *`
:   Don't pass on messages with no label, so they stay in their own region. That's what makes it an edge repeater.

    An edge repeater gets this line instead of `region allowf *`.

`region default ytr`
:   Label this repeater's own announcements with ytr.

`region save`
:   Save the region settings.

### Back up a running repeater {#back-up}

A repeater that's already running has an identity: its private key. Other
devices know it by that key, and it can't be recreated if it's lost. Before you
flash it, back it up:

1. Write down its name and admin password.
2. To save its private key, in the MeshCore app open the repeater from Contacts,
   log in as admin, tap Command Line and send `get prv.key`. Or connect it by
   USB, open the Console in the [MeshCore flasher](https://flasher.meshcore.io/)
   and send the same command. Keep the reply in your password manager and never
   paste it anywhere shared.
3. Never erase it in the flasher. The one exception is moving it from the
   regular repeater firmware to the observer firmware, which needs Erase device.

Erase device wipes its settings and its identity, so after you switch to the
observer firmware, put the key back. Right after flashing, while it's still plugged in,
send `set prv.key <saved key>` in the flasher's Console, then `reboot`. Put the
key you saved in place of `<saved key>`. You can also do it later from the app's
Command Line if you can log in as admin; if you can't, plug it in by USB and use
the flasher's Console. Both commands are in the
[MeshCore command reference](https://docs.meshcore.io/cli_commands/#view-or-change-this-nodes-identity-private-key).

Never share the private key: anyone who has it can pose as your repeater.

### Clearing old regions {#old-regions}

A repeater that's already running may still have regions from an older setup.
`region def` doesn't remove them, so the tool's list clears them first.

`region`
:   Show the regions it has now. Paste the reply into the setup tool to clear the old ones.

`region remove ott`
:   Remove the old region ott.

`region home ytr`
:   Make ytr its home region, since its old home region is being removed.

    This line only appears when the `^` home marker was on one of the old regions.

The tool removes the most indented names first and never removes `*`. If
`region remove` answers `Err - not empty`, another name is still indented under
it: remove that one first, then try again. `Err - not found` means it's already
gone, which is fine.

From the app, a long reply can be cut short. If the list looks cut off, or the
repeater has many regions, run `region` over USB instead, in the flasher's
Console.

### Older firmware {#older-firmware}

Firmware 1.16 and newer builds the whole list with one `region def` line. Older
versions add one name per line, so these lines repeat for each label.

**Firmware 1.15:**

`region put ytr`
:   Pass on messages labelled for Quinte West (ytr).

**Firmware 1.14:**

`region put ytr`
:   Add Quinte West (ytr) to its list of regions. It doesn't pass those messages on until its `region allowf` line.

`region allowf ytr`
:   Pass on messages labelled for Quinte West (ytr).

Firmware 1.14 has no `region default`, so the repeater's own announcements carry
no label. Updating is worth it. Below 1.14, region settings don't work: update
the firmware first.

### Repeater observer

These lines are only for a repeater observer.

`set mqtt.iata YTR`
:   Tell live.meshcore.ca which region it reports from.

    It's the region code, in capitals.

`set wifi.powersave none`
:   Keep Wi-Fi awake so reports aren't delayed.

`set mqtt1.preset meshcore-ca-1`
:   Report to the main MeshCore Canada server. This replaces whatever is in MQTT slot 1, the first of its saved server connections.

`set mqtt2.preset meshcore-ca-2`
:   Report to the backup MeshCore Canada server too. This replaces whatever is in MQTT slot 2, the second of its saved server connections.

    If this board already reports to another network in those slots, use the
    observer flasher's Configure via USB to put MeshCore Canada in free slots
    (3 to 6) instead.

`set mqtt.status on`
:   Send a short status report when it connects and every few minutes, so live.meshcore.ca shows it as online.

`set mqtt.packets on`
:   Report the packets (radio messages) it hears. This is the main thing it sends to the servers.

`set mqtt.raw off`
:   Don't also send a raw copy of each packet. The servers don't need it.

`set mqtt.rx on`
:   Include the packets it receives over the radio.

`set mqtt.tx advert`
:   Of the packets it sends itself, report only its own announcements.

`set bridge.enabled on`
:   Turn on sending over Wi-Fi. This is the main switch for everything it reports.

`set repeat on`
:   Also pass messages on, as a full repeater.

`set repeat off`
:   Listen only: never pass messages on.

`advert`
:   Announce itself now, so nearby devices see it straight away.

`set wifi.ssid <your Wi-Fi name>`
:   Your 2.4 GHz Wi-Fi network. Type its name exactly, without quotes.

`set wifi.pwd <your Wi-Fi password>`
:   Your Wi-Fi password. Never paste this anywhere shared.

### Observer polling

These lines are only for a repeater observer with polling turned on. Polling is
in beta and needs its own beta firmware:
[Observer polling](../analyzer/polling.md) explains it.

`set poll.url https://live.meshcore.ca`
:   Send its readings to Beacon, at live.meshcore.ca.

`set poll.requests on`
:   Let Beacon give it the repeaters that Beacon users ask to have polled.

`set poll on`
:   Turn polling on.

### Finish

`reboot`
:   Restart so every setting takes effect.

After it restarts, the tool lists a few checks, such as `ver` and `region`. They
only show its settings. The one exception is `clock sync`, which sets its clock
from your phone: after a restart its clock is often wrong, and phones may ignore
its announcements until it's set. Send it from the MeshCore app. It doesn't work
from the Console: there the repeater only answers that its clock can't go
backwards.

### Loop detection {#loop-detection}

Firmware 1.14 and newer can drop packets that keep coming back through the
same repeater, which calms a flood of repeated packets. MeshCore Canada sets
every repeater on 1.14 or newer to `moderate`, so the tool gives it
`set loop.detect moderate` with the other MeshCore Canada settings. Check it with
`get loop.detect`. See the
[MeshCore command reference](https://docs.meshcore.io/cli_commands/#view-or-change-this-nodes-loop-detection).

## City or edge repeater {#city-or-edge}

Edge repeaters regularly hear repeaters in another region, for example one
between Belleville and Kingston. City is every other repeater, even on the
outskirts. Edge repeaters stop messages with no label from spilling into the
next region.

The difference is what they do with messages that have no label:

- **A city repeater passes them on** (`region allowf *`), so people nearby who
  haven't set a scope are still heard.
- **An edge repeater doesn't** (`region denyf *`). It also has the codes of the
  neighbouring regions it hears, so labelled messages for either side get
  through.

Belleville, city repeater:

```text
region def ytr|* on|* onqc|* can|* na
region allowf *
region default ytr
```

Belleville, edge repeater that also hears Kingston (`ygk`):

```text
region def ytr|* ygk|* on|* onqc|* can|* na
region denyf *
region default ytr
```

### Why it matters

Without edge repeaters, every message with no label would spread from town to
town across the whole mesh, crowding the radio channel everywhere. Edge repeaters keep
that local chatter in its own region, while labelled messages still travel as
far as their label says.

### Is mine an edge repeater?

- **Being near a boundary isn't enough.** What counts is which repeaters it
  regularly hears.
- **Check its neighbours on [MeshMapper](https://meshmapper.net/), the community
  map of the mesh.** Click your
  repeater to see the repeaters it hears, with how often and how recently each
  link was seen. Several neighbours in another region, heard often and
  recently, make it an edge repeater. A single link seen a few times, or not
  for weeks, doesn't count.
- **Towns that share a code are one region.** Ottawa and Gatineau are both
  `yow`, so a repeater between them is a city repeater.
- **Think twice if it's the only repeater around.** An edge repeater doesn't
  pass on messages from people nearby who haven't set a scope.
- **Every repeater linking the same two regions should be an edge repeater.**
  Otherwise messages with no label go around through the one that isn't.

An edge repeater lists the neighbouring regions it regularly hears. It will also
carry messages labelled for these. They're optional: without them, it still
passes on `on`, `onqc` and the other wider labels. The tool lists the five
regions nearest to your repeater first, with how far each is, and has a box to
find any other region.

### Labels shared across the border {#cross-border-scopes}

Some repeaters link with a network in the United States. For those, the tool
offers agreed scopes: labels that operators on both sides have agreed to carry.
It shows the ones that suit your province, each with a short description. City
and edge repeaters can both use them. For example, `onny` is for repeaters that
connect Ontario and New York.

You can also tick **Another scope we've agreed with a network across the
border**, for any repeater in any province. Type the scope name exactly as you
both agreed it (lowercase letters, numbers and dashes).

Only tick one if this repeater links with that network and its operators have
agreed. Not sure? Leave them off.

Using a cross-border scope that isn't listed? [Share it with us](../submit-idea.md) so it can be added to the tool.

### Still too noisy?

If messages with no label are still too noisy inside a region, repeaters can
also limit how far they travel with `set flood.max.unscoped 3`. Labelled
messages keep the 16-hop limit. The tool doesn't add this line: only use it if
your local operators agree.

## Sources

- [MeshMapper](https://meshmapper.net/)
- [MeshCore command reference](https://docs.meshcore.io/cli_commands/)
- [Data and licence notice](../assets/regions/NOTICE.txt)
