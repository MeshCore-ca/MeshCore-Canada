---
title: Scopes and regions
description: How scopes and regions decide where a message goes, which labels a repeater carries, and the starter regions that fill the gaps.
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

# Scopes and regions

This page explains how messages are kept local or sent further on the mesh.
To set scopes on your own radio, follow [Set up a companion](../start/companion.md#choose-a-scope);
for a repeater, the [setup tool](index.md) gives you the commands.

**A scope is a label on a message saying how far it should travel. A region list
is the labels a repeater agrees to pass on.**

That's the whole idea. For example:

- **A message labelled `ytr` stays around Belleville.** Repeaters in Quinte
  West have `ytr` on their list, so they pass it on. Kingston's repeaters
  don't, so it stops there.
- **A message labelled `on` crosses Ontario**, because every Ontario repeater
  has `on` on its list.

## One code, two names

The same short codes show up in two places:

- **On a message, the label is a scope.** You set it on your companion and on
  each channel. The MeshCore app calls it a *region scope*.
- **On a repeater, the labels it passes on are its regions**, kept in its
  region list.

A region is also the area a repeater serves. Use the code on the zone map for
the repeater’s location, even if another airport is closer. For example,
Belleville is in the Quinte West zone (`ytr`).

## Which region is mine?

The [setup tool](index.md) finds it from the town, street address or
coordinates where the repeater will be, and the [Find your zone](map.md) page
shows them all. Coordinates aren't sent to any search; a town or street address is looked
up with the Government of Canada's place search (geo.ca).

- **Near a provincial border, pick the side it's really on.** The `yow` region
  crosses the Ottawa River: an Ottawa repeater has `yow` and `on`, a Gatineau
  repeater `yow` and `qc`. A street address or coordinates settle it.
- **Towns in the same region share its code.** Ottawa and Gatineau are both
  `yow`.
- **Laval and the Laurentides:** Laval, Blainville and Saint-Jérôme are in
  `yul` on the current map. Farther west, `yul` and `yow` overlap in places.
  Check the actual site in [Find your zone](map.md) and confirm with local
  operators if you see two choices. The old `mtl` and `laur` areas no longer
  determine the scope.
- **No zone for your area?** [MeshMapper](https://meshmapper.net/), the
  community map that draws each region's area, doesn't cover everywhere. The Find
  your zone page then shows a MeshCore Canada [starter region](#starter-regions)
  instead.
- **Write codes in lowercase.** You can search for `YTR`, but on the air `ytr`
  and `YTR` are two different labels.

## The five labels

From smallest to largest:

| Label | Example | What it covers |
| --- | --- | --- |
| Region | `ytr`, `yow`, `yhz` | One area, named after its airport code |
| Province or territory | `on`, `qc`, `ns` | The province the repeater is in |
| Ontario + Québec | `onqc` | Both provinces, as one shared mesh |
| Canada | `can` | All of Canada. On every list |
| North America | `na` | Canada and the US. On every list |

A Belleville repeater has `ytr`, `on`, `onqc`, `can` and `na`. A Halifax repeater
has `yhz`, `ns`, `can` and `na`: `onqc` is only for Ontario and Québec.

`can` and `na` are on every list so that Canada-wide or cross-border messages
can work without anyone setting up their repeater again. On their own, they
don't make a message reach another province or country: every repeater along
the way has to have them. Use them where your community has agreed to; Ontario
and Québec use `onqc` instead for now.

**Each label stands alone.** The labels go from small to large, but they don't
sit inside each other: having `on` doesn't mean having `ytr`. Each label has
to be on the list by itself, which is why the setup tool puts every one that
applies on every repeater.

## How a repeater decides

When a message reaches a repeater, the repeater compares its label with its list:

- **The label is on its list:** it passes the message on.
- **The label isn't on its list:** it doesn't.
- **No label at all:** the message counts as `*`, the star that stands for "no
  label". It's passed on only if `*` is allowed, which city repeaters do and
  edge repeaters don't. Older apps send messages with no label, and so does a
  companion with no default scope.
- **Too many hops:** after 16 hops it stops, whatever its label.

A Belleville city repeater's list is `*`, `ytr`, `on`, `onqc`, `can` and `na`. So:

| Message | Label | Belleville city repeater |
| --- | --- | --- |
| Belleville test channel | `ytr` | Passes it on |
| First message to a friend in Montréal | `onqc` | Passes it on |
| Someone on an older app | none | Passes it on |
| Kingston channel | `ygk` | Doesn't pass it on |
| Québec-wide channel | `qc` | Doesn't pass it on |

The repeater still hears every message: its list only decides which ones it
passes on. Your companion receives everything that reaches it.

A few details catch people out:

- **Spelling must be exact.** `ytr`, `YTR` and `quinte` are three different labels.
- **Only messages that spread out are checked.** Channel messages, and the first
  direct message to a contact, spread out through every repeater that will pass
  them on. This is called a *flood*. Once a direct message has a known path, it
  follows that path and labels no longer matter.
- **A repeater with no regions set passes on only messages with no label.**
  A labelled message only travels once the repeaters along the way have its label.
- **A label isn't a lock or a fence.** Anyone can put any label on a message,
  and it doesn't check where you are. It only tells repeaters whether to pass the
  message on.

## Who passes on what

Here's a stretch of mesh from Belleville to Kingston, with an edge repeater in
between:

- **Belleville city repeaters** have `*`, `ytr`, `on`, `onqc`, `can` and `na`.
- **The edge repeater** has `ytr`, `ygk`, `on`, `onqc`, `can` and `na`, but not `*`.
- **Kingston city repeaters** have `*`, `ygk`, `on`, `onqc`, `can` and `na`.

Does each repeater pass the message on?

- **No label, sent in Belleville:** Belleville passes it on. The edge repeater
  doesn't, so Kingston isn't reached. It stays around Belleville.
- **`ytr`, a Belleville channel:** Belleville and the edge repeater pass it on.
  Kingston's repeaters don't, so it stops there.
- **`ygk`, a Kingston channel:** the edge repeater and Kingston pass it on.
  Belleville doesn't, so it stays around Kingston.
- **`on`, an Ontario channel:** all three pass it on, so it goes across
  Ontario.
- **`onqc`, a companion's default:** all three pass it on, so it goes across
  Ontario and Québec.

This shows which repeaters pass a message on, not radio coverage. Anyone in
range of a repeater still hears what it sends, and real meshes have more paths
than this.

## Try it: which towns does a label reach? {#scope-demo}

This example shows which towns' city repeaters pass on a message, for each label
you could put on it.

<div data-scope-demo></div>

<noscript><p>The example needs JavaScript to run. The table and list above show the same idea.</p></noscript>

## Why airport codes?

- **MeshMapper already uses them**, for example `ytr.meshmapper.net`.
- **MeshCore already uses them elsewhere**, such as the
  [location code every observer reports](map.md). A second
  set of names just for regions would only add confusion.
- **There are no accents or capital letters to get wrong.** `montréal`,
  `Montreal` and `montreal` would be three different labels.
- **They're easy to split later.** If a town wants its own area one day, it can
  use its own airport code and still keep its province and `onqc`.

The code names the area, not the airport. The codes come from IATA, the airline
industry group that assigns airport codes, which is why they are called IATA
codes.

## Reading a `region def` line

You don't need this to set up a repeater: the tool gives you the exact line. It
helps when you want to read one.

```text
region def ytr|* on|* onqc|* can|* na
```

`region def` builds the repeater's list in one line. It adds each name in turn,
and `|*` means "go back to the top" before the next one, so the names end up side
by side, not inside each other. Send `region` afterwards to see the list:

```text
*^ F
 ytr F
 on F
 onqc F
 can F
 na F
```

- **`F`** means it passes those messages on.
- **The `*` line** is for messages with no label. It has `F` on a city repeater
  and no `F` on an edge repeater.
- **`^`** marks its home region. On a new repeater it sits on `*`. You can
  ignore it.

`region def` only adds names. It never removes the ones already there, so a
repeater that's already running has its old regions cleared first: see
[Clearing old regions](guide.md#old-regions). Firmware older than 1.16 builds the same
list one name per line: see [Older firmware](guide.md#older-firmware).

## How messages find their way between cities {#route-discovery}

You don't need to hear every repeater along the way to message someone in
another city. The first direct message to a contact, before a path is known,
spreads out through the mesh with your **default scope**. The reply that tells
your companion the path comes back with **your contact's** default scope. After
that, messages follow the saved path and labels no longer matter.

So both default scopes have to be labels the repeaters in between pass on.
Repeaters set up with the tool in Ontario and Québec all have `onqc`, so it works
between Belleville and Montréal in both directions. A region label like `ytr`
stops at the first repeater without it, just outside Quinte West, and a message
with no label stops at the first edge repeater. That's why companions set a default scope: see
[Set up a companion](../start/companion.md#choose-a-scope).

You still need your contact's details and working radio links between you. The
[MeshCore FAQ](https://github.com/meshcore-dev/MeshCore/blob/main/docs/faq.md#54-q-how-does-a-node-discover-a-path-to-its-destination-and-then-use-it-to-send-messages-in-the-future-instead-of-flooding-every-message-it-sends-like-meshtastic)
explains how paths are found.

## Starter regions {#starter-regions}

Where MeshMapper has no zone yet, MeshCore Canada fills the gap with a starter
region. Starter regions use real airport codes and work like any other region,
but they're **not MeshMapper zones, and they don't claim radio coverage**. The Find your
zone page draws them with dashed grey outlines. Check with local operators before
relying on one.

| Area | Region | Code from |
| --- | --- | --- |
| Prince Edward Island | `yyg` | [Charlottetown](https://flyyyg.com/) |
| Newfoundland | `yyt` | [St. John's](https://stjohnsairport.com/) |
| Labrador | `yyr` | [Happy Valley–Goose Bay](https://goosebayairport.com/) |
| Yukon | `yxy` | [Whitehorse](https://yukonairports.ca/contact-information) |
| Northwest Territories | `yzf` | [Yellowknife](https://tc.canada.ca/en/aviation/operating-airports-aerodromes/list-airports-owned-transport-canada) |
| Nunavut | `yfb` | [Iqaluit](https://tc.canada.ca/en/aviation/operating-airports-aerodromes/list-airports-owned-transport-canada) |

In the other provinces, these hubs fill the remaining gaps:

| Province | Starter regions |
| --- | --- |
| BC | `ylw` Kelowna, `yxs` Prince George, `yxt` Terrace, `yxc` Cranbrook |
| AB | `ymm` Fort McMurray, `yqu` Grande Prairie |
| SK | `yxe` Saskatoon, `yqr` Regina |
| MB | `ybr` Brandon, `yth` Thompson, `yyq` Churchill |
| ON | `ysb` Sudbury, `yam` Sault Ste. Marie, `yts` Timmins, `yqk` Kenora |
| QC | `yvo` Val-d’Or, `yzv` Sept-Îles, `yvp` Kuujjuaq |
| NB | `yqm` Moncton, `yfc` Fredericton |
| NS | `yqi` Yarmouth |

Land that no region covers goes to the closest regional centre in its province:
a MeshMapper region or one of the hubs above.

A repeater in Charlottetown has `yyg`, `pe`, `can` and `na`; one in Whitehorse
has `yxy`, `yt`, `can` and `na`. Neither uses `onqc`. The [setup tool](index.md)
gives the commands.

### Planning extensions {#planning-extensions}

A gap right next to a MeshMapper region can use that region's code as a
**planning extension**. For example, the Wingham-area point `43.8678, -81.2619`
is in `ykf`, not Sudbury's `ysb`. Goderich is in `yxu`, and Kincardine in `ylk`.

Extensions are separate dashed areas on the map. They don't change MeshMapper's
zones, and the Find your zone page says which kind of area your point is in. Like starter
regions, they need local review and don't show measured radio coverage.

Starter regions and extensions are broad starting points, not a promise that
distant towns can hear each other. MeshMapper's zones always come first: ask in
[MeshMapper](https://meshmapper.net/) to add or change a zone. To suggest a
change to a starter region or an extension,
[send a community proposal](../submit-idea.md).

The outlines follow Statistics Canada's province and territory boundaries.
Labrador is census divisions 10 and 11; Newfoundland is the rest of the province.

## Sources

- [MeshMapper](https://meshmapper.net/)
- [MeshCore command reference](https://docs.meshcore.io/cli_commands/)
- [Data and licence notice](../assets/regions/NOTICE.txt)
