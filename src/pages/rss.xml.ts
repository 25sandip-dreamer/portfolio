import rss from "@astrojs/rss";
import { posts } from "../utils";
import { profile } from "../data/profile";
import type { APIRoute } from "astro";
export const GET: APIRoute = async ({ site }) =>
  rss({
    site: site!,
    title: profile.name + " | Blog",
    description: profile.intro,
    items: (await posts()).map(({ data, id }) => ({
      ...data,
      pubDate: data.date,
      link: "/blog/" + id + "/",
    })),
  });
