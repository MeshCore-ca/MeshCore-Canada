// Sections that used to be on How repeaters work (/config/guide/) and now live on
// Scopes and regions or Set up a companion. Old links keep their anchor, so send them on.
(function () {
  var french = /^fr/i.test(document.documentElement.lang || "");
  var scopes = "../scopes/";
  var companion = "../../start/companion/";
  var moved = {
    "scopes-and-regions": scopes,
    "scope-demo": scopes + "#scope-demo",
    "route-discovery": scopes + "#route-discovery",
    "starter-regions": scopes + "#starter-regions",
    "planning-extensions": scopes + "#planning-extensions",
    "companions": companion + (french ? "#choisir-un-scope" : "#choose-a-scope"),
    "scope-a-channel": companion + "#scope-a-channel",
    "bots-and-meshmapper": companion + "#bots-and-meshmapper"
  };
  function go() {
    var target = moved[decodeURIComponent(location.hash.slice(1))];
    if (target) location.replace(new URL(target, location.href.split("#")[0]).href);
  }
  go();
  window.addEventListener("hashchange", go);
}());
