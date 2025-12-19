import fs from "fs";
import path from "path";
import { seoPages } from "../src/data/seoPages.js";

const BASE_URL = "https://your-project.vercel.app";

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${seoPages
  .map(
    (page) => `
  <url>
    <loc>${BASE_URL}/${page.slug}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
  )
  .join("")}
</urlset>
`;

fs.writeFileSync(
  path.join(process.cwd(), "public", "sitemap.xml"),
  sitemap
);

console.log("✅ sitemap.xml created");
