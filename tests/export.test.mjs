import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

for (const path of ["", "business/"]) {
  test(`/${path} contains only working preview destinations`, async () => {
    const page = await readFile(`out/${path}index.html`, "utf8");
    assert.doesNotMatch(page, /<form|mailto:|<input[^>]*type="email"/);
    assert.match(page, /Coming soon/);
    const links = Array.from(page.matchAll(/<a [^>]*href="([^"]+)"/g), (match) => match[1]);
    assert.ok(links.length >= 10);
    for (const link of links) {
      const url = new URL(link, "https://example.test/" + path);
      assert.equal(url.origin, "https://example.test");
      const target = await readFile("out" + url.pathname + "index.html", "utf8");
      if (url.hash) assert.ok(target.includes(`id="${url.hash.slice(1)}"`), link);
    }
  });
}

test("the built homepage contains the accountant pitch without JavaScript", async () => {
  const page = await readFile("out/index.html", "utf8");
  assert.match(page, /VAT prep in/);
  assert.match(page, /See how it works/);
  assert.match(page, /Coming soon/);
  assert.match(page, /Review and match[\s\S]*Submit to Revenue/);
  assert.match(page, /Payment matched/);
  assert.match(page, /Submit to Revenue[\s\S]*After your sign-off/);
  assert.match(page, /1,575/);
  assert.match(page, /Proposed plans/);
  assert.match(page, /Enterprise/);
  assert.match(page, /Private by default/);
  assert.match(page, /Revoke access/);
  assert.doesNotMatch(page, /Team note|Suggested owner/);
});

test("business preview shows the same four steps with accountant-led filing", async () => {
  const page = await readFile("out/business/index.html", "utf8");
  assert.match(page, /Your VAT paperwork/);
  assert.match(page, /Accept your accountant’s invite/);
  assert.match(page, /Business only/);
  assert.match(page, /Payment matched/);
  assert.match(page, /Submit to Revenue[\s\S]*By your accountant/);
  assert.match(page, /Connect the bank[\s\S]*Send a receipt[\s\S]*Review and match[\s\S]*Submit to Revenue/);
  assert.doesNotMatch(page, /Team note|Suggested owner/);
});
