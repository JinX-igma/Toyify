import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Toyify product surface", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Toyify — 把照片，变成想收藏的玩具<\/title>/i);
  assert.match(html, /把照片，变成/);
  assert.match(html, /拖一张照片到这里/);
  assert.match(html, /Pixel 拼豆图/);
  assert.match(html, /桌面 Figure/);
  assert.match(html, /亚克力 Keychain/);
  assert.match(html, /hero-flip-card/);
  assert.match(html, /UPLOAD YOUR PHOTO/);
  assert.match(html, /PIXEL VERSION/);
  assert.match(html, /\/demos\/pixel-bead-demo\.png/);
  assert.match(html, /\/demos\/community\/pixel-bead-pattern\.webp/);
  assert.match(html, /\/demos\/community\/acrylic-keychain-engineering\.webp/);
  assert.match(html, /\/demos\/community\/desk-pet-white-model\.webp/);
  assert.match(html, /钥匙链工程稿/);
  assert.match(html, /桌宠白模/);
  assert.match(html, /PIXEL LAB \/ DEMO/);
  assert.match(html, /直接玩 Pixel Lab/);
  assert.match(html, /免费预览/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton|codex-preview/);
});

test("removes the starter preview surface", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /type="file"/);
  assert.match(page, /accept="image\/png,image\/jpeg,image\/webp"/);
  assert.match(page, /defaultPixelResolution = 24/);
  assert.match(page, /pixelResolutions = \[16, 24, 32\]/);
  assert.match(page, /length: 24 \* 24/);
  assert.match(page, /nearestPixelColor/);
  assert.match(page, /onPointerDown/);
  assert.match(page, /centeredCrop/);
  assert.match(page, /cropImageFile/);
  assert.match(page, /cropHint/);
  assert.match(page, /buildPixelSvg/);
  assert.match(page, /buildPixelCsv/);
  assert.match(page, /buildPixelJson/);
  assert.match(page, /window\.print\(\)/);
  assert.match(layout, /Toyify — 把照片，变成想收藏的玩具/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
