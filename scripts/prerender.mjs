import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

const templatePath = path.join(distDir, "index.html");
const template = fs.readFileSync(templatePath, "utf-8");

const sitemapPath = path.join(rootDir, "public", "sitemap.xml");
const sitemapXml = fs.readFileSync(sitemapPath, "utf-8");

// Extract all routes from sitemap.xml so prerendering stays in sync automatically
const routes = Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g))
  .map((match) => new URL(match[1].trim()).pathname)
  .filter(Boolean);

if (!routes.includes("/404")) {
  routes.push("/404");
}

const serverEntryPath = path.join(ssrDir, "entry-server.js");
const { render } = await import(pathToFileURL(serverEntryPath).href);

for (const route of routes) {
  const { html, head } = render(route);

  const hasAppHeadBlock =
    template.includes("<!--app-head-start-->") && template.includes("<!--app-head-end-->");
  const finalHtml = (
    hasAppHeadBlock && head
      ? template.replace(/<!--app-head-start-->[\s\S]*?<!--app-head-end-->/, () => head)
      : template.replace("<!--app-head-->", () => head)
  ).replace("<!--app-html-->", () => html);

  const outFile =
    route === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, `${route.replace(/^\/+/, "")}.html`);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, finalHtml, "utf-8");
  console.log(`Prerendered: ${route} -> ${path.relative(rootDir, outFile)}`);
}

// Clean up temporary SSR build folder
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes successfully.`);
