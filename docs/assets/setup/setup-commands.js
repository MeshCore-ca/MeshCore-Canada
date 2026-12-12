// The command list ("rollup") for the guided repeater setup tool, the read-only
// checks that end it, and reading a pasted `region` reply.
//
// Scope lines come only from MeshCoreIataScopes (profile, then commands); this file
// never builds a `region def` itself. Every word shown comes from MeshCoreSetupText.
// Answers that don't apply (a hand-edited share link can carry a role for a
// listen-only repeater observer) are ignored: what applies is decided from
// MeshCoreSetupFlow.stepIds and the type and repeat answers, not from which keys exist.
//
// The other setup scripts are looked up when a function runs, so load order
// between them doesn't matter as long as all are loaded before the first call.
(function () {
  "use strict";

  function lib(name) {
    var found = globalThis[name];
    if (!found) throw new Error(name + " must be loaded first");
    return found;
  }

  function has(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
  }

  function say(key, lang, vars) {
    return lib("MeshCoreSetupText").t(key, lang, vars);
  }

  // Where a polling observer sends its readings: the Beacon site, with https:// and no path.
  var POLL_URL = "https://live.meshcore.ca";

  function item(id, command, why, manual) {
    return { id: id, command: command, why: why, manual: manual === true };
  }

  function round4(value) { return Math.round(value * 10000) / 10000; }

  // 910.525 reads 910,525 in French.
  function number(value, lang) {
    var text = String(value);
    return lang === "fr" ? text.replace(".", ",") : text;
  }

  // "a, b and c" / "a, b et c"
  function list(values, lang) {
    if (values.length < 2) return values.join("");
    return values.slice(0, -1).join(", ") + " " + say("list.and", lang) + " " + values[values.length - 1];
  }

  // What applies to these answers.
  function situation(answers, data) {
    var a = answers || {};
    var place = lib("MeshCoreSetupPlace");
    var options = place.radioOptions(a.tag, data);
    var steps = lib("MeshCoreSetupFlow").stepIds(a, { radioOptions: options.length });
    var route = lib("MeshCoreSetupFlow").route(a);
    var hierarchy = data.catalog.hierarchy;
    // Listen-only repeater observers have no scopes: stepIds leaves out the role step for them.
    var scoped = steps.indexOf("role") !== -1;
    var edge = scoped && a.role === "edge";
    // The cross-border scopes the tool lists for this province (data/cross-border-scopes.yml), in its order.
    // City and edge repeaters can carry any of them; a tag that isn't listed for the province is dropped.
    var offered = scoped ? place.crossBorder(a.province, data).map(function (item) { return item.scope; }) : [];
    var external = Array.isArray(a.external) ? offered.filter(function (tag) { return a.external.indexOf(tag) !== -1; }) : [];
    var radio = null;
    if (route === "flash") {
      var chosen = steps.indexOf("radio") !== -1 && options.some(function (option) { return option.id === a.radio; });
      radio = chosen ? a.radio : "canada";
    }
    return {
      answers: a,
      route: route,
      firmware: lib("MeshCoreSetupFlow").firmwareFor(a),
      observer: a.type === "observer",
      polling: lib("MeshCoreSetupFlow").polling(a),
      scoped: scoped,
      edge: edge,
      running: a.status === "running",
      radio: radio,
      // The phone route has no profile choice. Do not overwrite a local hash setting.
      keepHash: !radio && options.some(function (option) {
        return data.profiles.some(function (p) { return p.id === option.id && p.path_hash_mode; });
      }),
      localHash: data.profiles.find(function (p) { return p.id === radio && p.path_hash_mode === "2-byte"; }),
      cities: edge && Array.isArray(a.neighbours) ? a.neighbours.filter(function (tag) {
        return typeof tag === "string" && tag !== a.tag && has(hierarchy, tag) && hierarchy[tag].kind === "city";
      }) : [],
      external: external,
      custom: customScope(a, scoped, external)
    };
  }

  // A scope typed in by hand, agreed with a network across the border: the clean tag, or null when
  // there is none, it isn't valid, there are no scopes at all (a listen-only repeater observer), or a
  // ticked scope from the list already is that tag (it would only be added twice).
  function customScope(answers, scoped, external) {
    if (!scoped || !lib("MeshCoreSetupFlow").isCustom(answers.custom)) return null;
    return external.indexOf(answers.custom) !== -1 ? null : answers.custom;
  }

  // The scope the tool lists under this tag, or null.
  function listedScope(tag, data) {
    var scopes = data.crossBorder && Array.isArray(data.crossBorder.scopes) ? data.crossBorder.scopes : [];
    for (var i = 0; i < scopes.length; i += 1) if (scopes[i].scope === tag) return scopes[i];
    return null;
  }

  var LISTED_PREFIX = "listed:";
  var CUSTOM_PREFIX = "custom:";

  // One more flat, shared, unconfirmed cross-border entry for the generator to build its lines and its
  // "confirm" note from. This file never builds a `region def` itself.
  function flatScope(tag, label, labelFr) {
    var entry = { label: label, path: [tag], sharedScope: true, geographic: false, automatic: false, authority: { status: "proposed" } };
    if (labelFr) entry.labelFr = labelFr;
    return entry;
  }

  // The catalogue as the generator reads it, with the ticked scopes from the list and the typed-in one
  // added as flat entries. The page's own catalogue is left as it is.
  function catalogFor(s, data) {
    if (!s.external.length && !s.custom) return data.catalog;
    var paths = Object.assign({}, data.catalog.externalRegionPaths);
    s.external.forEach(function (tag) {
      var listed = listedScope(tag, data);
      paths[LISTED_PREFIX + tag] = flatScope(tag, listed.name + " (" + tag + ")", listed.nameFr + " (" + tag + ")");
    });
    if (s.custom) paths[CUSTOM_PREFIX + s.custom] = flatScope(s.custom, s.custom);
    return Object.assign({}, data.catalog, { externalRegionPaths: paths });
  }

  function scopeProfile(s, data) {
    return lib("MeshCoreIataScopes").profile(catalogFor(s, data), {
      activation: "activate",
      home: s.answers.tag,
      province: s.answers.province,
      bridge: s.edge,
      cities: s.cities,
      external: s.external.map(function (tag) { return LISTED_PREFIX + tag; }).concat(s.custom ? [CUSTOM_PREFIX + s.custom] : [])
    });
  }

  // "Quinte West (ytr)", "Amérique du Nord (na)", "Ontario–New York (onny)". A typed-in scope that nothing
  // else names is shown as "qcx2 (agreed with a network across the border)".
  function tagName(tag, data, lang, custom) {
    var name = knownName(tag, data, lang);
    return tag === custom && name === tag ? say("tag.custom", lang, { tag: tag }) : name;
  }

  function knownName(tag, data, lang) {
    var catalog = data.catalog;
    var label = null;
    if (has(catalog.hierarchy, tag)) {
      var entry = catalog.hierarchy[tag];
      label = (lang === "fr" && entry.labelFr) || entry.label;
    } else {
      var listed = listedScope(tag, data);
      if (listed) label = lang === "fr" ? listed.nameFr : listed.name;
    }
    return label && label !== tag ? label + " (" + tag + ")" : tag;
  }

  function radioItem(id, data, lang) {
    var profile = null;
    data.profiles.forEach(function (candidate) { if (candidate.id === id) profile = candidate; });
    if (!profile) throw new Error("Unknown radio profile: " + id);
    var radio = profile.radio;
    var command = "set radio " + [radio.frequency_mhz, radio.bandwidth_khz, radio.spreading_factor, radio.coding_rate].join(",");
    if (id === "canada") return item("radio", command, say("why.radio", lang));
    var settings = say("radio.settings", lang, {
      mhz: number(radio.frequency_mhz, lang),
      khz: number(radio.bandwidth_khz, lang),
      sf: radio.spreading_factor,
      cr: radio.coding_rate
    });
    var name = (lang === "fr" && profile.name_fr) || profile.name;
    return item("radio", command, say("why.radio-community", lang, { profile: name, settings: settings }));
  }

  function basics(s, data, lang) {
    var a = s.answers;
    var out = [];
    // Flash route only: changing the radio from the phone would cut the link in use (note.radio-phone).
    if (s.radio) out.push(radioItem(s.radio, data, lang));
    out.push(item("name", "set name " + a.name, say("why.name", lang)));
    // The map pin, which the person placed on the map location step. Left out when location is disabled.
    var pin = a.place;
    var pinned = pin && typeof pin.lat === "number" && isFinite(pin.lat) && typeof pin.lon === "number" && isFinite(pin.lon);
    if (a.shareLocation !== false && pinned) {
      out.push(item("lat", "set lat " + round4(pin.lat), say("why.lat", lang)));
      out.push(item("lon", "set lon " + round4(pin.lon), say("why.lon", lang)));
    }
    out.push(item("password", "password <" + say("ph.password", lang) + ">", say(s.running ? "why.password-keep" : "why.password", lang), true));
    return out;
  }

  var STANDARD = {
    "path.hash.mode": "hash",
    "advert.interval": "advert",
    "flood.advert.interval": "flood-advert",
    "flood.max": "flood-max",
    "loop.detect": "loop-detect"
  };

  function canada(s, lang) {
    return lib("MeshCoreIataScopes").standardCommands(s.firmware, !s.keepHash).map(function (line) {
      var setting = /^set (\S+) /.exec(line);
      var id = setting && has(STANDARD, setting[1]) ? STANDARD[setting[1]] : null;
      if (!id) throw new Error("No explanation for the setting: " + line);
      if (id === "hash" && s.localHash) {
        var name = (lang === "fr" && s.localHash.name_fr) || s.localHash.name;
        return item(id, "set path.hash.mode 1", say("why.hash-local", lang, { profile: name }));
      }
      return item(id, line, say("why." + id, lang));
    });
  }

  function scopeItem(line, lines, result, s, data, lang) {
    var match;
    if (/^region def /.test(line)) {
      var names = result.tags.map(function (tag) { return tagName(tag, data, lang, s.custom); });
      return item("def", line, say("why.def", lang, { list: list(names, lang) }));
    }
    if ((match = /^region put (\S+)(?: \S+)?$/.exec(line))) {
      // Firmware 1.14 adds a region with forwarding off, and allows it on the next line.
      var separate = lines.indexOf("region allowf " + match[1]) !== -1;
      return item("put-" + match[1], line, say(separate ? "why.put-add" : "why.put", lang, { name: tagName(match[1], data, lang, s.custom) }));
    }
    if (line === "region allowf *") return item("allow", line, say("why.allow", lang));
    if (line === "region denyf *") return item("deny", line, say("why.deny", lang));
    if ((match = /^region allowf (\S+)$/.exec(line))) {
      return item("allowf-" + match[1], line, say("why.allowf", lang, { name: tagName(match[1], data, lang, s.custom) }));
    }
    if ((match = /^region default (\S+)$/.exec(line))) return item("default", line, say("why.default", lang, { tag: match[1] }));
    throw new Error("No explanation for the scope command: " + line);
  }

  function scopes(s, data, lang) {
    var out = [];
    var old = null;
    // A board that was already running may carry old regions: show them, then clear them (Ruling 3).
    if (s.running) {
      old = readReply(s.answers.regionReply);
      out.push(item("region-show", "region", say("why.region-show", lang)));
      old.names.forEach(function (name) {
        out.push(item("remove-" + name, "region remove " + name, say("why.remove", lang, { name: name })));
      });
    }
    var result = scopeProfile(s, data);
    var lines = lib("MeshCoreIataScopes").commands(result, s.firmware);
    lines.forEach(function (line) { out.push(scopeItem(line, lines, result, s, data, lang)); });
    // As in MeshCoreScopeMigration.plan: an old home region (^) that is removed gets replaced.
    // Every old name except * is removed here, so any home other than * needs this.
    if (old && old.home && old.home !== "*") {
      out.push(item("home", "region home " + result.home, say("why.home", lang, { tag: result.home })));
    }
    out.push(item("save", "region save", say("why.save", lang)));
    return out;
  }

  // The same settings as the MQTT observer page, Wi-Fi typed by hand last.
  function observerItems(s, lang) {
    var listen = !s.scoped;
    return [
      item("iata", "set mqtt.iata " + String(s.answers.tag).toUpperCase(), say("why.iata", lang)),
      item("powersave", "set wifi.powersave none", say("why.powersave", lang)),
      item("mqtt1", "set mqtt1.preset meshcore-ca-1", say("why.mqtt1", lang)),
      item("mqtt2", "set mqtt2.preset meshcore-ca-2", say("why.mqtt2", lang)),
      item("mqtt-status", "set mqtt.status on", say("why.mqtt-status", lang)),
      item("mqtt-packets", "set mqtt.packets on", say("why.mqtt-packets", lang)),
      item("mqtt-raw", "set mqtt.raw off", say("why.mqtt-raw", lang)),
      item("mqtt-rx", "set mqtt.rx on", say("why.mqtt-rx", lang)),
      item("mqtt-tx", "set mqtt.tx advert", say("why.mqtt-tx", lang)),
      item("bridge", "set bridge.enabled on", say("why.bridge", lang)),
      item("repeat", listen ? "set repeat off" : "set repeat on", say(listen ? "why.repeat-off" : "why.repeat-on", lang)),
      item("advert-now", "advert", say("why.advert-now", lang)),
      item("ssid", "set wifi.ssid <" + say("ph.ssid", lang) + ">", say("why.ssid", lang), true),
      item("wifi-pwd", "set wifi.pwd <" + say("ph.wifi-pwd", lang) + ">", say("why.wifi-pwd", lang), true)
    ];
  }

  // Observer polling: where to report, taking the repeaters Beacon's users ask for, then the switch.
  function pollingItems(lang) {
    return [
      item("poll-url", "set poll.url " + POLL_URL, say("why.poll-url", lang)),
      item("poll-requests", "set poll.requests on", say("why.poll-requests", lang)),
      item("poll-on", "set poll on", say("why.poll-on", lang))
    ];
  }

  // Groups in order: basics, canada, scopes (not for listen-only), observer
  // (repeater observers only), polling (when it was asked for), finish. Expects the answers up to the map location step.
  function rollup(answers, data, lang) {
    say("group.basics", lang); // an unknown language fails here, before any work
    var s = situation(answers, data);
    var groups = [
      { id: "basics", items: basics(s, data, lang) },
      { id: "canada", items: canada(s, lang) }
    ];
    if (s.scoped) groups.push({ id: "scopes", items: scopes(s, data, lang) });
    if (s.observer) groups.push({ id: "observer", items: observerItems(s, lang) });
    if (s.polling) groups.push({ id: "polling", items: pollingItems(lang) });
    groups.push({ id: "finish", items: [item("reboot", "reboot", say("why.reboot", lang))] });
    return groups;
  }

  // The generator's "confirm before applying" warnings, in the page's language.
  function notes(answers, data, lang) {
    say("note.network", lang); // an unknown language fails even when there is nothing to say
    var s = situation(answers, data);
    var out = s.keepHash ? [say("note.keep-hash", lang)] : [];
    if (!s.scoped) return out;
    var result = scopeProfile(s, data);
    if (data.catalog.hierarchy[result.home].provinces.indexOf(result.province) === -1) {
      out.push(say("note.province", lang, { region: tagName(result.home, data, lang) }));
    }
    result.externalPaths.forEach(function (record) {
      var name = (lang === "fr" && record.labelFr) || record.label;
      if (record.status !== "documented") out.push(say("note.network", lang, { network: name }));
    });
    return out;
  }

  // Whether the generator can write the scope lines for these answers. It refuses a list too long for
  // the repeater to show back (32 regions, or 160 bytes of `region` reply), which a typed-in scope can
  // tip over. The screens ask first and say so in plain words, instead of running into the error.
  // Only that refusal counts as "doesn't fit": any other error (an unknown region or province in a
  // hand-edited link, say) is left to surface as it always has.
  function fits(answers, data) {
    var s = situation(answers, data);
    if (!s.scoped) return true;
    try {
      lib("MeshCoreIataScopes").commands(scopeProfile(s, data), s.firmware || "1.16");
      return true;
    } catch (error) {
      if (error && /Too many scopes/.test(error.message)) return false;
      throw error;
    }
  }

  // The read-only "Check it worked" list.
  function checks(answers, data, lang) {
    var s = situation(answers, data);
    var out = [
      { id: "ver", command: "ver", expect: say(s.route === "phone" ? "check.ver.phone" : "check.ver", lang) },
      { id: "name", command: "get name", expect: say("check.name", lang, { name: s.answers.name }) }
    ];
    if (s.scoped) {
      // `region` shows every name the rollup set. Never promise a ^ home marker: the generator
      // sets none, and `region home` is only added when an old home region was removed.
      var tags = scopeProfile(s, data).tags;
      out.push({ id: "region", command: "region", expect: say(s.edge ? "check.region.edge" : "check.region.city", lang, { tags: list(tags, lang) }) });
    }
    if (s.observer) out.push({ id: "mqtt", command: "get mqtt.status", expect: say("check.mqtt", lang) });
    if (s.polling) {
      out.push({ id: "poll", command: "get poll", expect: say("check.poll", lang) });
      out.push({ id: "poll-status", command: "get poll.status", expect: say("check.poll-status", lang) });
    }
    // After every restart the clock needs setting again, or companions can refuse the new advert. Over USB the
    // Console has no phone to take the time from, so there it only shows the clock and says where to sync it.
    out.push(s.route === "phone"
      ? { id: "clock", command: "clock sync", expect: say("check.clock.phone", lang) }
      : { id: "clock", command: "clock", expect: say("check.clock", lang) });
    out.push({ id: "advert", command: "advert", expect: say("check.advert", lang) });
    return out;
  }

  // One line of a `region` reply: indent (one space per level), name, ^ for home, F when it forwards.
  var REPLY_LINE = /^( *)(\*|[A-Za-z0-9][A-Za-z0-9_-]{0,30})(\^)?( F)?$/;

  // The only unindented words a console shows inside a reply: the echoed command and OK.
  var ECHO = /^(?:region|ok)$/i;

  // Reads a pasted `region` reply: the old regions to remove, deepest first, and the
  // home region (the name marked ^, or null).
  // Tolerates CRLF, tabs, trailing spaces, non-breaking spaces, the console's "  -> "
  // prefix, an echoed `region` line and `OK`. `*` is never removed. Anything that
  // can't be read as one complete list (no `*` line, two lists, lost indents) is
  // readable: false, and nothing is removed.
  function readReply(reply) {
    var unreadable = { names: [], readable: false, home: null };
    if (typeof reply !== "string") return unreadable;
    var kept = [];
    var lostIndents = false;
    var rooted = false;
    reply.replace(/\r\n?/g, "\n").split("\n").forEach(function (raw) {
      var line = raw.replace(/ /g, " ").replace(/^[ \t]*->[ \t]*/, "");
      var indent = /^[ \t]*/.exec(line)[0];
      line = indent.replace(/\t/g, " ") + line.slice(indent.length).replace(/[ \t]+/g, " ").replace(/ $/, "");
      var match = REPLY_LINE.exec(line);
      if (!match) return;                                // blank lines, prompts, Err replies
      if (!match[1] && match[2] !== "*") {
        // Before the list, an unindented word is console output, such as an echoed
        // command. Inside it, only the echoed `region` or `OK` is ignored: any other
        // name, or one marked like a region (F or ^), is a region whose indent was
        // lost, and guessing would leave old regions on the board.
        if (match[3] || match[4] || (rooted && !ECHO.test(match[2]))) lostIndents = true;
        return;
      }
      if (!match[1]) rooted = true;
      kept.push(line);
    });
    if (lostIndents || !kept.length) return unreadable;
    var parsed;
    try {
      parsed = lib("MeshCoreScopeMigration").parse(kept.join("\n"));
    } catch (error) {
      return unreadable;
    }
    var names = parsed.nodes
      .map(function (node, index) { return { name: node.name, depth: node.depth, index: index }; })
      .filter(function (node) { return node.name !== "*"; })
      .sort(function (a, b) { return b.depth - a.depth || a.index - b.index; })
      .map(function (node) { return node.name; });
    return { names: names, readable: true, home: parsed.home };
  }

  // Which old regions to remove, deepest first, and whether the reply could be read.
  function regionRemovals(reply) {
    var read = readReply(reply);
    return { names: read.names, readable: read.readable };
  }

  globalThis.MeshCoreSetupCommands = {
    rollup: rollup,
    checks: checks,
    notes: notes,
    fits: fits,
    regionRemovals: regionRemovals
  };
}());
