import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("the companion guide reserves the onqc default for direct messages outside the local mesh", () => {
  for (const french of [false, true]) {
    const path = `docs/start/companion${french ? ".fr" : ""}.md`;
    const source = readFileSync(path, "utf8").replace(/\s+/g, " ");
    const start = source.indexOf(french ? "{#choisir-un-scope}" : "{#choose-a-scope}");
    const local = source.indexOf("{#scope-a-channel}");
    const shared = source.indexOf("{#join-onqc}");
    const direct = source.indexOf(french ? "{#regler-votre-portee-par-defaut}" : "{#set-your-default-scope}");
    const bots = source.search(/\{ ?#bots-and-meshmapper ?\}/);
    assert.ok(0 <= start && start < local && local < shared && shared < direct && direct < bots, path);

    const choice = source.slice(start, local);
    const intro = choice.split("!!! note")[0];
    assert.match(intro, french
      ? /dire bonjour sur Public.*étiquette.*liste.*Ottawa.*`yow`.*sans portée/
      : /say hello on Public.*sticker.*list.*Ottawa.*`yow`.*unscoped/, path);
    assert.match(intro, french
      ? /ne filtre pas les messages reçus.*scopes\.md#comment-un-repeteur-decide/
      : /doesn't filter incoming messages.*scopes\.md#how-a-repeater-decides/, path);
    assert.match(choice, french
      ? /Default Region Scope.*code de votre région.*Ottawa.*`yow`.*à tout moment/
      : /Default Region Scope.*local region code.*Ottawa.*`yow`.*at any time/, path);
    assert.match(choice, /\{#local-default\}.*Network Settings.*Default Region Scope.*Add Region.*`yow`.*Settings Saved!/, path);
    assert.match(choice, /Montréal.*#onqc/, path);
    assert.doesNotMatch(source.replaceAll("*", ""), /Leave (?:the default|Default Region Scope) blank|Laissez (?:le champ|Default Region Scope) vide|Phase 2/i, path);

    const publicChannel = source.slice(local, shared);
    assert.match(publicChannel, /Public.*Set Region Scope.*Region: yow/, path);
    const [publicSteps, repeat] = publicChannel.split(" 5. ", 2);
    assert.doesNotMatch(publicSteps, /`onqc`/, path);
    assert.match(repeat, french
      ? /chaque canal de votre liste.*`#testing`.*`#bots`.*Pour `#onqc`, choisissez `onqc`/
      : /every channel in your list.*`#testing`.*`#bots`.*For `#onqc`, choose `onqc`/, path);
    assert.match(publicChannel, french ? /janvier 2027/ : /January 2027/, path);
    const onqc = source.slice(shared, direct);
    assert.match(onqc, /Add Channel.*Join a Hashtag Channel.*#onqc.*Join Channel.*Set Region Scope.*`onqc`.*Region: onqc/, path);
    assert.match(onqc, french ? /Gardez votre région par défaut .*yow/ : /Keep your local default .*yow/, path);

    const dm = source.slice(direct, bots);
    assert.match(dm, french ? /tous les deux.*Default Region Scope\*\* sur `onqc`/ : /both of you.*Default Region Scope\*\* to `onqc`/, path);
    assert.match(dm, /!!! warning ".*Public.*#scope-a-channel.*Network Settings.*Default Region Scope.*Settings Saved!/, path);
  }
});

test("the companion guide shows the default scope steps with its six screenshots", () => {
  const shots = ["01-connected", "02-settings", "03-select-region", "04-add-region", "05-pick-onqc", "06-saved"];
  for (const french of [false, true]) {
    const source = readFileSync(`docs/start/companion${french ? ".fr" : ""}.md`, "utf8");
    assert.match(source, french ? /\{#regler-votre-portee-par-defaut\}/ : /\{#set-your-default-scope\}/);
    for (const shot of shots) {
      const image = source.match(new RegExp(`!\\[([^\\]]{20,})\\]\\(\\.\\./assets/images/onqc-scopes/companion-${shot}\\.webp\\)`));
      assert.ok(image, `${french ? "FR" : "EN"} companion guide needs ${shot} with alt text`);
    }
    // The other pages point to those steps instead of repeating them.
    for (const page of ["config/guide", "config/scopes"]) {
      const other = readFileSync(`docs/${page}${french ? ".fr" : ""}.md`, "utf8");
      assert.match(other, french ? /companion\.md#choisir-un-scope/ : /companion\.md#choose-a-scope/, page);
    }
  }
});

test("the scripts no longer tell companions to wait for a later phase", () => {
  for (const name of ["docs/assets/javascripts/region-profile.js", "docs/assets/setup/zone-map.js"]) {
    assert.doesNotMatch(readFileSync(name, "utf8"), /Phase 2|phase 2|January 2027|janvier 2027|repeaters first|les répéteurs d’abord/, name);
  }
});

test("standard settings come from the setup tool, not the zone finder, and starter regions stay apart from MeshMapper zones", () => {
  const script = readFileSync("docs/assets/setup/zone-map.js", "utf8");
  assert.doesNotMatch(script, /standardCommands|data-onqc-settings-summary|ON\/QC Phase 1/);
  assert.match(readFileSync("docs/assets/setup/setup-commands.js", "utf8"), /\.standardCommands\(s\.firmware\)/);
  for (const french of [false, true]) {
    const source = readFileSync(`docs/config/scopes${french ? ".fr" : ""}.md`, "utf8").replace(/\s+/g, " ");
    assert.match(source, french ? /ce ne sont pas des zones MeshMapper/ : /not MeshMapper zones, and they don't claim radio coverage/);
  }
});

test("current country-scope guidance uses can in both languages without rewriting migration examples", () => {
  for (const french of [false, true]) {
    for (const page of ["start/companion", "analyzer/broker-reference"]) {
      const path = `docs/${page}${french ? ".fr" : ""}.md`;
      const source = readFileSync(path, "utf8");
      if (page === "analyzer/broker-reference") assert.match(source, /`can`/, path);
      assert.doesNotMatch(source, /`ca`/, path);
    }
    const guide = readFileSync(`docs/config/scopes${french ? ".fr" : ""}.md`, "utf8");
    assert.match(guide, /`can`/, "the explainer names can");
    assert.doesNotMatch(guide, /`ca`/, "the explainer never names the old ca");
  }
  assert.match(readFileSync("docs/start/companion.fr.md", "utf8"), /\{#choisir-un-scope\}/, "Keep existing French companion links working");
});

test("scope explanations do not promise universal delivery or geographic containment", () => {
  const english = readFileSync("docs/config/scopes.md", "utf8");
  const french = readFileSync("docs/config/scopes.fr.md", "utf8");
  assert.doesNotMatch(english, /Everyone in Ontario and Québec can talk|contained no matter what|still reaches everyone|Every repeater carries `can` now|Edge repeaters still block/);
  assert.doesNotMatch(french, /Tout le monde en Ontario et au Québec peut se parler|contenus quoi qu’il arrive|joint quand même tout le monde|Chaque répéteur porte `can` dès maintenant|bordure bloquent toujours/);
  assert.match(english, /A label isn't a lock or a fence/);
  assert.match(french, /Une étiquette n’est ni un cadenas ni une clôture/);
  assert.match(english, /which repeaters pass a message on, not radio coverage/);
  assert.match(french, /quels répéteurs relaient un message, pas la couverture radio/);
});
