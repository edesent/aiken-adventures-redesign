import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FloridaVideoHub } from "@/components/florida-video-hub";
import { getShows } from "@/lib/youtube";

export const revalidate=3600;
export const metadata:Metadata={title:"Explore Florida by Region",description:"Watch the best of Florida, explore an interactive video map and discover family adventures by city or region.",alternates:{canonical:"/videos/florida-city-tours"}};
export default async function FloridaVideoPage(){
  const show=(await getShows()).find(show=>show.slug==="florida-city-tours");
  if(!show)notFound();
  return <FloridaVideoHub show={show}/>;
}
