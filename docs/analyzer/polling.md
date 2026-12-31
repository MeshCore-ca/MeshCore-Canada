---
title: Observer polling
description: An observer polls a nearby repeater for battery and status when a Beacon user asks for it, and sends the answers to Beacon. Beta.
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

# Observer polling

!!! warning "Beta"
    Polling runs on beta firmware. Don't put it on a radio that's hard to
    reach.

Polling lets you see a repeater's battery, temperature and status on MeshCore
Canada Beacon (live.meshcore.ca) without logging in to it over the mesh. An
observer that hears the repeater directly asks it for those readings about once
an hour, and sends them to Beacon over the internet.

![Two maps. Today, a question about a far-away repeater's battery is passed along by six repeaters and so is the answer. With Beacon, the observer nearest the repeater asks it over one short radio link and everything else travels over the internet.](../assets/images/observer-polling.png)

## Request polling for your repeater { #request-polling }

You can ask Beacon to have a volunteer observer poll your repeater. The
observer needs to hear your repeater directly and have room to take requests.

1. Open [Beacon Canada](https://live.meshcore.ca/) and choose **Settings** →
   **Sign in**. If you need an account, choose **Create an account**, confirm
   your email, then sign in.
2. Open **Nodes**, find your repeater, and select it to open its details.
3. Expand **Telemetry** and enter the repeater’s guest password. You can
   leave the field empty if the repeater accepts a blank or `hello` guest
   login. Keep your admin password private.
4. Select **Request telemetry**. If Beacon says an observer it doesn’t manage
   already polls your repeater, you can use the readings shown there or
   confirm that you want Beacon to assign an additional poller.

To check your request, open **Settings** → **Profile** and look under
**Telemetry requests**. A request can wait until an observer that hears the
repeater has a slot free. Once readings arrive, find them under **Telemetry**
on the repeater’s page. If the repeater refuses the login, use **Telemetry
requests** to enter the correct guest password. You can remove the request
there too.

If your repeater is also an observer, it reports its own readings. Open its
**Observer** view to see them.

## Why it helps

Today, to check the battery on a far-away repeater, you log in to it from home.
Your companion first floods the mesh to find a path. Then your request is
passed along by every repeater in between, and so is the answer. That keeps a
lot of the mesh busy, and it often fails.

Some people use Home Assistant to check on a schedule. It often resets its
path, so it floods even more often to find a route again.

With polling, an observer that hears the repeater directly asks it for you.
Beacon and the polling firmware only ever go zero hops (no repeater in between)
and never flood, so it takes one short radio exchange. The readings are shared
with the community on Beacon.

## How it works

1. An observer with polling turned on registers with Beacon.
2. A repeater owner with a Beacon account asks Beacon to have their repeater
   polled and can supply a guest password. Beacon encrypts the password it
   stores and shares it with the assigned observers.
3. Beacon looks at the polling observers that hear that repeater directly,
   picks the one with the strongest signal, and gives it the job.
4. About once an hour, that observer asks the repeater for its battery,
   temperature and status, and uploads the answers to Beacon.

Three limits are built in:

- **Guest passwords only.** A guest password can read stats and change nothing.
  Admin passwords are never accepted.
- **Direct neighbours only.** The observer only talks to repeaters it hears
  directly, so nothing is added to the rest of the mesh.
- **A light touch.** At most two polls per repeater per hour, one at a time.

## What you need

- A board the polling firmware is built for. These are ESP32 boards with PSRAM
  (extra memory): Station G2, Station G3, Heltec V4 (including the expansion
  kit and R8 versions) and T-Beam S3 Supreme (SX1262). The Heltec V3 has no
  PSRAM, so it can't poll.
- Wi-Fi where the observer sits.
- Chrome or Edge on a computer, and a USB data cable.

## Before you start

The first time you flash the polling firmware, you have to tick **Erase
device**. That wipes every setting on the board, and its identity.

- Write down its radio settings, name and admin password.
- If the board is already in service, save its private key so it keeps its
  identity: send `get prv.key` and keep the reply in your password manager.
  You put it back after flashing.
  [Back up a running repeater](../config/guide.md#back-up) has the steps.

## Set it up

The easy way is the [setup tool](../config/index.md?type=observer). Pick
**Repeater observer**, then **ESP32 with PSRAM**, then answer **Yes** when it
asks about observer polling. It gives you the flashing steps and every command
to paste.

To do it by hand:

1. Open the [observer flasher](https://observer.gessaman.com/) in Chrome or
   Edge.
2. Choose **MQTT Observer Firmware**, your board, then **Repeater**.
3. In **Version**, choose `v1.18.0.1-poll`. It isn't the newest in the list.
4. Tick **Erase device** if this is the board's first time on the polling
   firmware. Leave it unticked for later updates, so your settings are kept.
5. Flash it and wait for the board to restart.
6. If you saved a private key, put it back now, while the board is still
   plugged in. In the flasher's Console, send `set prv.key <saved key>`, then
   `reboot`.
7. Set it up as a repeater observer: radio, name, Wi-Fi and the two MeshCore
   Canada servers. [What each setting does](../config/guide.md#settings) lists
   those lines.
8. Turn polling on. Send these lines in the flasher's Console, or in the
   MeshCore app's Command Line:

    ```text
    set poll.url https://live.meshcore.ca
    set poll.requests on
    set poll on
    ```

    The first line tells the observer where Beacon is. The second lets Beacon
    give it the repeaters that Beacon users ask to have polled. The third
    turns polling on.

Leave `poll.slot` and `poll.consent` alone. The observer finds the right MQTT
slot by itself.

## Optional settings

You don't need any of these for polling to work.

**Poll less often.** Beacon decides how often a repeater is polled.
`set poll.interval <minutes>` can only make your observer slower than that. It
takes 30 to 1440 minutes, and the default is 60.

**Always poll a repeater of your own.** Add it by its public key (64
characters), and the observer polls it whatever Beacon asks for. The observer
has to hear the repeater directly. You can add up to 8.

```text
poll add <repeater public key>
```

**Use a different guest password.** By default the observer tries a blank
guest password, then `hello`. If a repeater uses another one, set it:

```text
poll pw <repeater public key> set <guest password>
```

## Extra sensors on a repeater { #extra-sensors }

A guest login only reads a repeater's battery and board temperature. If the
repeater has more sensors, such as a power monitor (an INA3221) or a weather
sensor, the observer needs Read Only access to read them. Read Only can't
change anything either.

1. On the observer, send `get poll.key`. It answers with `>` and 64
   characters. That's its polling key. If it answers
   `Error: no polling key yet (set poll on)`, turn polling on first.
2. Log in to the repeater as admin and send:

    ```text
    setperm <polling key> 1
    ```

The observer logs in with a blank password first. The repeater finds the
polling key in its list and gives it Read Only, with no password. After the
next poll, the sensors show up as charts on the repeater's page in Beacon.

!!! warning "Use the polling key, not the public key"
    The observer polls with its own polling key. That isn't the public key the
    MeshCore app shows for it. Adding the public key to the repeater does
    nothing for polling.

This only works when `get poll` shows `key own`. With a shared key, the
repeater won't match it.

## Check it works

| Command | What you should see |
|---|---|
| `get poll` | Polling on, mode `telemetry`, an MQTT slot and the repeaters it polls |
| `get poll.status` | One line per repeater with its last result |
| `get poll.status 1` | Details for the first repeater: battery, temperature, next poll |
| `poll now <repeater public key>` | One poll right away (at most one a minute) |
| `get mqtt.status` | Ends with `poll:` and how many repeaters answered |
| `get poll.key` | The key the observer polls with |

The list of repeaters stays empty until Beacon gives your observer one, or you
add one yourself. Once it polls, the readings show up on the repeater's page in
Beacon, and the observer gets a Poller tag.

## If nothing happens

- **`get poll` shows mode `unknown`:** Beacon hasn't answered yet. Check
  `poll.url` and that Wi-Fi is up. Nothing is polled until the observer has set
  its clock over Wi-Fi.
- **`get poll` shows no slot:** no MQTT slot matches Beacon's servers. Check
  the MeshCore Canada servers in `get mqtt.status`.
- **`not_direct`:** the observer hasn't heard that repeater directly in the
  last day.
- **`login failed`:** the repeater doesn't accept a blank or `hello` guest
  login. Set its guest password with `poll pw`.
- **Polling stopped for one repeater:** the repeater let the observer in as
  admin. The observer refuses admin access, so it stops polling that repeater.
  Fix the repeater's passwords so a guest login is only a guest, then send
  `poll enable <repeater public key>`.
- **Only battery and temperature show, but the repeater has sensors:** the
  polling key isn't in the repeater's list as Read Only. Add the key from
  `get poll.key`, not the observer's public key. See
  [Extra sensors on a repeater](#extra-sensors).

More help: [Troubleshoot an observer](troubleshooting.md).
