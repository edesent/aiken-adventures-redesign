import placesJson from "../../content/places.json";
import { getPost, posts, type Post } from "@/lib/content";
import { project } from "@/lib/florida-shape";

export type RegionKey = "panhandle" | "northeast" | "central" | "space" | "treasure" | "south" | "keys" | "gulf";

export const REGIONS: { key: RegionKey; label: string }[] = [
  { key: "panhandle", label: "Panhandle" },
  { key: "northeast", label: "Northeast" },
  { key: "central", label: "Orlando & Central" },
  { key: "space", label: "Space Coast" },
  { key: "treasure", label: "Treasure Coast" },
  { key: "south", label: "South Florida" },
  { key: "keys", label: "The Keys" },
  { key: "gulf", label: "Gulf Coast" },
];

export type PlaceGuide = { slug: string; title: string; image: string; videoId?: string };

export type Place = {
  name: string;
  region: RegionKey;
  x: number;
  y: number;
  guides: PlaceGuide[];
  playlistIds?: string[];
};

type RawPlace = { name: string; lat: number; lng: number; region: RegionKey; posts: string[] };

/** Every pin on the map, with only the post fields the map needs to ship. */
export const places: Place[] = (placesJson as RawPlace[])
  .map((place) => {
    const { x, y } = project(place.lat, place.lng);

    return {
      name: place.name,
      region: place.region,
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      guides: [...new Set([...place.posts, ...posts.filter(post => post.placeNames?.includes(place.name)).map(post=>post.slug)])]
        .map((slug) => getPost(slug))
        .filter((post): post is Post => Boolean(post))
        .map((post) => ({ slug: post.slug, title: post.title, image: post.image })),
    };
  })
  .filter((place) => place.guides.length > 0);

export function regionLabel(key: RegionKey) {
  return REGIONS.find((region) => region.key === key)?.label ?? "Florida";
}

export function getPlaceForPost(slug: string) {
  return places.find((place) => place.guides.some((guide) => guide.slug === slug));
}

/** Other guides in the same corner of the state, nearest pins first. */
export function getNearbyGuides(slug: string, limit = 3): { place: Place; guide: PlaceGuide }[] {
  const home = getPlaceForPost(slug);

  if (!home) {
    return [];
  }

  return places
    .filter((place) => place.name !== home.name)
    .map((place) => ({ place, distance: Math.hypot(place.x - home.x, place.y - home.y) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
    .map(({ place }) => ({ place, guide: place.guides[0] }));
}
