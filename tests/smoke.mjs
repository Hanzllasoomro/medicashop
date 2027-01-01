import { chromium } from "playwright";
import { createServer } from "node:http";
import { existsSync, readFileSync, readdirSync, mkdirSync } from "node:fs";
import { extname, join, resolve, sep } from "node:path";
import assert from "node:assert/strict";
import sharp from "sharp";
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "/medicashop";
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
};
const server = createServer((req, res) => {
  const path = decodeURIComponent(
    new URL(req.url, "http://localhost").pathname,
  );
  const file = join(
    "out",
    path.slice(base.length),
    path.endsWith("/") ? "index.html" : "",
  );
  if (
    !path.startsWith(base + "/") ||
    !resolve(file).startsWith(resolve("out") + sep) ||
    !existsSync(file)
  ) {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end(readFileSync("out/404.html"));
    return;
  }
  res.writeHead(200, { "Content-Type": mime[extname(file)] || "text/plain" });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const root =
  process.env.TEST_URL ||
  "http://127.0.0.1:" + server.address().port + base + "/";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "chrome",
});
const errors = new Set();
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  const checkCopy = async () => {
    const copy = await page.evaluate(() =>
      [
        document.title,
        document.querySelector('meta[name="description"]')?.content,
        document.body.innerText,
        ...Array.from(document.images, (image) => image.alt),
        ...Array.from(document.querySelectorAll("input, textarea"), (field) =>
          [field.placeholder, field.value].join(" "),
        ),
      ].join("\n"),
    );
    assert.doesNotMatch(
      copy,
      /\b(?:demo|demonstration|sample)s?\b/i,
      page.url(),
    );
  };
  page.on("pageerror", (e) => errors.add(page.url() + " " + e.message));
  page.on("response", (r) => {
    if (r.status() >= 400 && r.url().startsWith(root))
      errors.add(r.url() + " " + r.status());
  });
  if (!process.env.TEST_URL)
    await page.route("https://www.openstreetmap.org/**", (r) => r.abort());
  const routes = readdirSync("out", { recursive: true })
    .map((s) => s.replaceAll("\\", "/"))
    .filter(
      (s) =>
        s.endsWith("index.html") && !s.startsWith("_") && !s.startsWith("404/"),
    )
    .map((s) => s.slice(0, -10));
  mkdirSync(".work", { recursive: true });
  for (const width of process.env.FLOW_ONLY ? [] : [1536, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      if (
        process.env.TEST_URL &&
        route.includes("/") &&
        route.split("/").length > 2
      )
        continue;
      await page.goto(root + route, { waitUntil: "load", timeout: 30000 });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode().catch(() => {});
          }),
        );
      });
      await page.waitForSelector("header[data-ready=true]");
      await checkCopy();
      const issues = await page.evaluate(() => {
        const result = [...document.images]
          .filter((i) => !i.naturalWidth)
          .map((i) => i.src);
        if (document.body.scrollWidth > innerWidth + 1)
          result.push("overflow " + document.body.scrollWidth);
        return result;
      });
      issues.forEach((i) => errors.add(route + " " + width + " " + i));
      const links = await page
        .locator("a")
        .evaluateAll((els) => els.map((a) => a.href));
      for (const l of links) {
        if (
          l.startsWith(root) &&
          !routes.includes(new URL(l).pathname.slice(base.length + 1))
        )
          errors.add("Missing route " + l);
      }
      if (["", "shop/", "contact-us/", "team/", "faq/"].includes(route)) {
        const name = (route.split("/")[0] || "home") + width;
        const shot = await page.screenshot({
          fullPage: true,
          animations: "disabled",
        });
        await sharp(shot)
          .resize({ width: width === 1536 ? 800 : 280 })
          .jpeg({ quality: 85 })
          .toFile(".work/" + name + ".jpg");
      }
    }
    console.log("Checked layout " + width, errors);
  }
  const ready = () => page.waitForSelector("header[data-ready=true]");
  const go = async (route) => {
    await page.goto(root + route, { timeout: 30000 });
    await ready();
  };
  const click = async (text) => {
    await ready();
    await page.getByText(text, { exact: true }).first().click();
  };
  await page.setViewportSize({ width: 390, height: 900 });
  await go("");
  await page.getByLabel("Navigation", { exact: true }).click();
  await click("Shop");
  await ready();
  await page.getByLabel("Search products").fill("aloe vera");
  await page.locator(".item a").first().click();
  await ready();
  await page.getByLabel("View photo 2").click();
  await click("Reviews (1)");
  await checkCopy();
  await page.getByLabel("Quantity", { exact: true }).fill("2");
  await click("Add to cart");
  await page.getByLabel("View cart", { exact: true }).click();
  await ready();
  await page.getByLabel(/Quantity for/).fill("3");
  await click("Update cart");
  await page.getByPlaceholder("Coupon code").fill("WELCOME35");
  await click("Apply coupon");
  await page.getByText("$21.45", { exact: true }).waitFor();
  await click("Proceed to Checkout");
  await ready();
  await checkCopy();
  await click("Save order summary");
  await page.getByText("Your order summary is ready.").waitFor();
  await checkCopy();
  await go("login/");
  await click("Continue as guest");
  await ready();
  await checkCopy();
  for (const section of ["Addresses", "Account Details", "Downloads"]) {
    await click(section);
    await checkCopy();
  }
  await click("Orders");
  await page.getByText(/Order #/).waitFor();
  await go("faq/");
  await click("How do I apply a coupon?");
  await page.getByText(/Enter WELCOME35/).waitFor();
  console.log(
    "Navigation, gallery, cart, discounts, checkout, history, FAQ passed",
  );
  assert.deepEqual([...errors], []);
} finally {
  await browser.close();
  server.close();
}
