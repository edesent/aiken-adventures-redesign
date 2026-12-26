import type { MetadataRoute } from "next";
import { categories, pages, posts, site, tags } from "@/lib/content";
import { parkGuides } from "@/lib/park-guides";
import { getParkHub, parkHubSlugs } from "@/lib/park-hub";
import { floridaRegions } from "@/lib/florida-video-regions";
import { caseStudies } from "@/lib/case-studies";
import { brandServices, serviceHref } from "@/lib/brand-services";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, site.url).toString();

  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/plan-your-adventure"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/blog"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/florida"), changeFrequency: "weekly", priority: 0.9 },
    ...floridaRegions.map(region=>({url:url(`/florida/${region.key}`), changeFrequency:"weekly" as const, priority:0.7})),
    ...floridaRegions.filter(region=>region.videos.length).map(region=>({url:url(`/videos/florida-city-tours/${region.key}`),changeFrequency:"weekly" as const,priority:0.8})),
    { url: url("/beyond-florida"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/videos"), changeFrequency: "daily", priority: 0.9 },
    ...site.channel.shows.map(show=>({url:url(`/videos/${show.slug}`),changeFrequency:"weekly" as const,priority:0.8})),
    { url: url("/videos/shorts"), changeFrequency: "weekly", priority: 0.7 },
    ...parkGuides.map(park => ({ url: url(`/parks/${park.slug}`), changeFrequency: "weekly" as const, priority: 0.9 })),
    ...parkHubSlugs.flatMap(slug=>{const hub=getParkHub(slug);return [{url:url(`/explore-park/${slug}`),changeFrequency:"weekly" as const,priority:0.8},...(hub?.videos.length?[{url:url(`/explore-park/${slug}/videos`),changeFrequency:"weekly" as const,priority:0.7}]:[]),...(hub?.articles.length?[{url:url(`/explore-park/${slug}/articles`),changeFrequency:"weekly" as const,priority:0.7}]:[])];}),
    ...brandServices.map(service=>({url:url(serviceHref(service.slug)),changeFrequency:"monthly" as const,priority:0.7})),
    ...caseStudies.map(entry=>({url:url(`/work-with-us/case-studies/${entry.slug}`),changeFrequency:"monthly" as const,priority:0.6})),
    ...posts.map((post) => ({
      url: url(`/${post.slug}`),
      lastModified: new Date(`${post.modified || post.date}T12:00:00`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...pages.map((page) => ({
      url: url(`/${page.slug}`),
      lastModified: new Date(`${page.modified || page.date}T12:00:00`),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
    ...categories.map((category) => ({
      url: url(`/category/${category.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...tags.map((tag) => ({ url: url(`/tag/${tag.slug}`), changeFrequency: "monthly" as const, priority: 0.3 })),
  ];
}
