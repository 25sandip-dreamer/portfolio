import { posts } from "../utils";
import { projects } from "../data/projects";
import type { APIRoute } from "astro";
export const GET: APIRoute = async ({ site }) => {
  const paths = [
    "/",
    "/blog/",
    ...projects.map((p) => "/projects/" + p.slug + "/"),
    ...(await posts()).map((p) => "/blog/" + p.id + "/"),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => "<url><loc>" + new URL(path, site).href.replaceAll("&", "&amp;") + "</loc></url>").join("\n")}
</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
