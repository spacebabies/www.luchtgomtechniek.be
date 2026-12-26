import assert from "node:assert/strict";
import test from "node:test";
import handler from "../netlify/edge-functions/lang-root.js";

const preview = "fix-security-headers--luchtgomtechniek.netlify.app";

function visit(host, path = "/", language) {
  const request = new Request(`https://${host}${path}`, {
    headers: { host, "accept-language": "fr-BE, nl;q=0.8" }
  });
  return handler(request, {
    cookies: { get: name => name === "nf_lang" ? language : undefined }
  });
}

test("language redirects stay on the current deployment", async () => {
  for (const host of [preview, "deploy-preview-42--luchtgomtechniek.netlify.app", "www.luchtgomtechniek.be"]) {
    const response = await visit(host);
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("location"), "/fr/");
  }
});

test("the preview language cookie overrides the browser preference", async () => {
  const response = await visit(preview, "/", "nl");
  assert.equal(response.headers.get("location"), "/nl/");
});

test("language paths, domain aliases and unrelated deployments pass through", async () => {
  assert.equal(await visit(preview, "/nl/"), undefined);
  for (const host of ["straalatelier.com", "branch--other.netlify.app", preview + ".example.org"]) {
    assert.equal(await visit(host), undefined);
  }
});
