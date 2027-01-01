import { expect, test } from "./site-fixtures.mjs";
import { siteRoute } from "./site-route.mjs";
import { openLink, phoneLink, commandLines } from "./setup-helpers.mjs";

for (const locale of ["", "fr/"]) {
  test.describe(`${locale || "en/"} companion scope guidance without JavaScript`, () => {
    test.use({ javaScriptEnabled: false });
    for (const path of ["scope", "scp"]) {
      test(`the short mesh link /${path} opens the companion scope choices`, async ({ page }) => {
        const anchor = locale ? "choisir-un-scope" : "choose-a-scope";
        await page.goto(siteRoute(`/${locale}${path}`), { waitUntil: "commit" });
        await expect(page).toHaveURL(new RegExp(`/${locale}start/companion/#${anchor}$`));
        await expect(page.locator(`h2#${anchor}`)).toBeInViewport();
      });
    }

    test("switching the sticker changes which example repeaters forward the message", async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 700 });
      await page.goto(siteRoute(`/${locale}start/companion/`));
      const diagram = page.locator(".scope-letter");
      const results = diagram.locator(".scope-letter__route b:visible");
      const sticker = diagram.locator(".scope-letter__envelope b:visible");
      const forward = locale ? "✓ Relaie" : "✓ Forwards";
      const stop = locale ? "✕ Arrêt ici" : "✕ Stops here";
      const idle = locale ? "Non reçu" : "Not reached";
      const none = locale ? "Sans étiquette" : "No sticker";
      for (const [name, expected] of [
        ["yow", [forward, forward, stop]],
        [none, [forward, stop, idle]],
        ["onqc", [forward, forward, forward]],
        ["yow", [forward, forward, stop]],
      ]) {
        await diagram.getByRole("radio", { name }).check();
        if (name === none) await expect(sticker).toHaveCount(0);
        else await expect(sticker).toHaveText(name);
        await expect(results).toHaveText(expected);
        expect(await diagram.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
      }
    });

    test("choose local chat, #onqc or direct messages without changing the default for channels", async ({ page }) => {
      await page.goto(siteRoute(`/${locale}start/companion/`));
      const note = page.locator("article .admonition.note").filter({ hasText: "Default Region Scope" });
      await expect(note).toBeVisible();
      await expect(note).toContainText("yow");
      await expect(note).toContainText(locale ? "à tout moment" : "at any time");
      const dm = locale ? "regler-votre-portee-par-defaut" : "set-your-default-scope";
      for (const id of ["local-default", "scope-a-channel", "join-onqc", dm]) {
        await page.locator(`article li a[href="#${id}"]`).click();
        await expect(page.locator(`h3#${id}`)).toBeInViewport();
      }
      await expect(page.locator("#join-onqc + p + ol")).toContainText("Region: onqc");
    });

    test("the companion guide shows the default scope steps with working screenshots", async ({ page }) => {
      await page.goto(siteRoute(`/${locale}start/companion/`));
      const shots = page.locator('article img[src*="onqc-scopes/companion-0"]:not([src*="companion-07"])');
      await expect(shots).toHaveCount(6);
      await page.locator("article details").filter({ has: page.locator('img[src*="companion-01"]') }).locator("summary").click();
      await expect(shots.first()).toBeVisible();
      for (let index = 0; index < 6; index += 1) {
        const shot = shots.nth(index);
        await expect(shot).toHaveAttribute("alt", /.{20,}/);
        // Fetch the file the page points to; the test server drops browser image loads when two workers run at once.
        const response = await page.request.get(new URL(await shot.getAttribute("src"), page.url()).href);
        expect(response.ok()).toBe(true);
        expect(response.headers()["content-type"]).toContain("image/webp");
      }
      await expect(page.locator("#" + (locale ? "regler-votre-portee-par-defaut" : "set-your-default-scope"))).toBeVisible();
    });
  });

  test(`${locale || "en/"} the ON/QC label is not added for other provinces`, async ({ page }) => {
    await openLink(page, phoneLink("yyc", "ab", { lang: locale ? "fr" : "en" }));
    const lines = await commandLines(page);
    expect(lines).toContain("region def yyc|* ab|* can|* na");
    expect(lines.join("\n")).not.toContain("onqc");
  });
}
