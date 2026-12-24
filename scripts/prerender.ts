import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { canonicalUrl, PAGE_SEO, type PageSeo } from "../src/lib/seoMeta.ts";

const DIST = path.resolve("dist");
const SSR_ENTRY = path.resolve("dist-ssr/entry-server.js");

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function replaceTag(html: string, pattern: RegExp, replacement: string) {
  if (!pattern.test(html)) {
    throw new Error(`Prerender could not find ${pattern} in the HTML template`);
  }
  pattern.lastIndex = 0;
  return html.replace(pattern, replacement);
}

function applySeo(html: string, route: string, seo: PageSeo) {
  const canonical = canonicalUrl(route);
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);

  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = replaceTag(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonical}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="twitter:description" content="${description}" />`,
  );
  return html;
}

function injectApp(html: string, appHtml: string) {
  const rootPattern = /<div id="root"><\/div>/;
  if (rootPattern.test(html)) {
    return html.replace(rootPattern, `<div id="root" data-prerendered="true">${appHtml}</div>`);
  }
  throw new Error('Prerender could not find <div id="root"></div> in the HTML template');
}

function outputPath(route: string) {
  if (route === "/") return path.join(DIST, "index.html");
  return path.join(DIST, route.slice(1), "index.html");
}

const { render } = (await import(pathToFileURL(SSR_ENTRY).href)) as {
  render: (url: string) => string;
};
const template = await readFile(path.join(DIST, "index.html"), "utf8");

await writeFile(path.join(DIST, "spa.html"), template);

for (const [route, seo] of Object.entries(PAGE_SEO)) {
  const appHtml = render(route);
  if (!appHtml || appHtml.length < 500) {
    throw new Error(`Prerender produced too little HTML for ${route}`);
  }
  const html = injectApp(applySeo(template, route, seo), appHtml);
  const file = outputPath(route);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log(`prerendered ${route} -> ${path.relative(process.cwd(), file)}`);
}

await rm(path.resolve("dist-ssr"), { recursive: true, force: true });
