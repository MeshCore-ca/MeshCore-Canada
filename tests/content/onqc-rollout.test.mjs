import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const companionPages = ["start/companion", "config/guide"];

// The admonition that starts with `!!! note "..."`: its title line and its indented body.
function scopeNote(source, path) {
  const lines = source.split("\n");
  const start = lines.findIndex(line => line.startsWith("!!! note "));
  assert.notEqual(start, -1, `${path} has no scope note`);
  let end = start + 1;
  while (end < lines.length && (lines[end].trim() === "" || lines[end].startsWith("    "))) end += 1;
  return lines.slice(start, end).join("\n");
}

test("every personal companion entry point tells people to set a default scope now", () => {
  for (const french of [false, true]) {
    for (const page of companionPages) {
      const path = `docs/${page}${french ? ".fr" : ""}.md`;
      const source = readFileSync(path, "utf8");
      assert.doesNotMatch(source, /Phase 2|phase 2|Default Region Scope\*\* (empty|vide)/, path);
      const note = scopeNote(source, path);
      assert.match(note, french ? /^!!! note "Réglez dès maintenant votre portée par défaut"/ : /^!!! note "Set your default scope now"/, path);
      assert.match(note, french
        ? /\*\*Ontario ou Québec :\*\* utilisez `onqc`/
        : /\*\*Ontario or Québec:\*\* use `onqc`/, path);
      assert.match(note, french
        ? /\*\*Ailleurs :\*\* utilisez le code de votre province/
        : /\*\*Elsewhere:\*\* use your province['’]s code/, path);
      // The "why", the same on every page.
      assert.match(note.replace(/\s+/g, " "), french
        ? /Les répéteurs de bordure ne relaient pas les messages sans portée : sans portée par défaut, vos messages risquent de ne pas dépasser votre secteur/
        : /Edge repeaters don['’]t pass on messages that have no scope, so without a default scope your messages may not reach beyond your own area/, path);
    }
  }
});

test("Public is scoped to the region, and #onqc is the channel for both provinces", () => {
  for (const french of [false, true]) {
    const guide = readFileSync(`docs/config/guide${french ? ".fr" : ""}.md`, "utf8");
    assert.match(guide, french ? /^\| `Public` \| Votre région, par exemple `yow` \|$/m : /^\| `Public` \| Your region, such as `yow` \|$/m);
    assert.match(guide, /^\| `#onqc` \| `onqc` ?:/m);
    assert.match(guide, french ? /^!!! warning "Réglez ensuite Public sur votre région"$/m : /^!!! warning "Then set Public to your region"$/m);
    assert.match(guide, french ? /dernière phase[\s\S]{0,80}janvier 2027/ : /final\s+phase[\s\S]{0,80}January 2027/);
    const companion = readFileSync(`docs/start/companion${french ? ".fr" : ""}.md`, "utf8");
    assert.match(companion, french ? /Réglez ensuite le canal Public sur votre code de ville/ : /Then set the Public channel to your city code/);
    assert.match(companion, /guide\.md#scope-a-channel/);
    assert.match(companion, /`#onqc`/);
    // Public on onqc is what flooded both provinces.
    assert.doesNotMatch(guide + companion, /`onqc` (on the Public|pour le canal Public)|`Public` \| `onqc`/);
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
    for (const page of ["config/guide"]) {
      const other = readFileSync(`docs/${page}${french ? ".fr" : ""}.md`, "utf8");
      assert.match(other, french ? /companion\.md#regler-votre-portee-par-defaut/ : /companion\.md#set-your-default-scope/, page);
    }
  }
});

test("the companion pages keep the how-to for the Default Region Scope setting", () => {
  for (const french of [false, true]) {
    for (const page of ["start/companion", "config/guide"]) {
      const source = readFileSync(`docs/${page}${french ? ".fr" : ""}.md`, "utf8");
      assert.match(source, /Network Settings/, page);
      assert.match(source, /Default Region Scope/, page);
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
    const source = readFileSync(`docs/config/guide${french ? ".fr" : ""}.md`, "utf8").replace(/\s+/g, " ");
    assert.match(source, french ? /ce ne sont pas des zones MeshMapper/ : /not MeshMapper zones, and they don't claim radio coverage/);
  }
});

test("current country-scope guidance uses can in both languages without rewriting migration examples", () => {
  for (const french of [false, true]) {
    for (const page of ["start/companion", "analyzer/broker-reference"]) {
      const path = `docs/${page}${french ? ".fr" : ""}.md`;
      const source = readFileSync(path, "utf8");
      assert.match(source, /`can`/, path);
      assert.doesNotMatch(source, /`ca`/, path);
    }
    const guide = readFileSync(`docs/config/guide${french ? ".fr" : ""}.md`, "utf8");
    assert.match(guide, /`can`/, "the explainer names can");
    assert.doesNotMatch(guide, /`ca`/, "the explainer never names the old ca");
  }
  assert.match(readFileSync("docs/start/companion.fr.md", "utf8"), /\{#choisir-un-scope\}/, "Keep existing French companion links working");
});

test("scope explanations do not promise universal delivery or geographic containment", () => {
  const english = readFileSync("docs/config/guide.md", "utf8");
  const french = readFileSync("docs/config/guide.fr.md", "utf8");
  assert.doesNotMatch(english, /Everyone in Ontario and Québec can talk|contained no matter what|still reaches everyone|Every repeater carries `can` now|Edge repeaters still block/);
  assert.doesNotMatch(french, /Tout le monde en Ontario et au Québec peut se parler|contenus quoi qu’il arrive|joint quand même tout le monde|Chaque répéteur porte `can` dès maintenant|bordure bloquent toujours/);
  assert.match(english, /A label isn't a lock or a fence/);
  assert.match(french, /Une étiquette n’est ni un cadenas ni une clôture/);
  assert.match(english, /which repeaters pass a message on, not radio coverage/);
  assert.match(french, /quels répéteurs relaient un message, pas la couverture radio/);
});
