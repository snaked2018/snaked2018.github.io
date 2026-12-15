import { SITE_URL } from "@/data/site";
import { caseStudyOrder, caseStudies } from "@/data/caseStudies";

export const dynamic = "force-static";

// Hand-built so the namespace is the standard http:// one.
export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const pages = [
    { path: "/", priority: "1.0", freq: "monthly" },
    { path: "/services/", priority: "0.8", freq: "monthly" },
    ...caseStudyOrder.map((slug) => ({ path: caseStudies[slug].path, priority: "0.7", freq: "yearly" })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${lastmod}</lastmod><changefreq>${p.freq}</changefreq><priority>${p.priority}</priority></url>`)
  .join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
