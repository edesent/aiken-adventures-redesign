import Link from "next/link";
import { site } from "@/lib/content";
import { thumbnail, type Show, type Video } from "@/lib/youtube";

/** Show artwork shared by homepage discovery and the full video library. */
export function ShowCards({shows, shorts = [], homepage = false, carousel=false,railId}:{shows: Show[]; shorts?: Video[]; homepage?: boolean; carousel?:boolean;railId?:string}) {
  const cards = shows.filter(show => show.videos.length).map(show => ({
    slug: show.slug, title: show.title, blurb: show.blurb, videos: show.videos, kind: "Video series"
  }));
  if (shorts.length) cards.push({slug:"shorts",title:"Shorts",blurb:"Quick adventures, fun family moments and little discoveries.",videos:shorts,kind:"Short videos"});
  const menu=site.navigation.find(group=>group.label==="Videos")?.children??[];
  const ordered=menu.flatMap(item=>cards.filter(card=>`/videos/${card.slug}`===item.href).map(card=>({...card,title:item.label})));
  if (!ordered.length) return null;
  return <div id={railId} className={`show-grid${carousel?" show-swipe-grid":""}`} aria-label={carousel?"Swipe horizontally to explore more shows":undefined}tabIndex={carousel?0:undefined}>
    {ordered.map(show => (
      <Link key={show.slug} href={`/videos/${show.slug}`} id={homepage?undefined:show.slug} className="show-card">
        <span className="show-stack" aria-hidden="true">
          {show.videos.slice(0,3).map(video => (
            <img key={video.id} src={thumbnail(video.id)} alt="" loading="lazy" decoding="async" />
          ))}
        </span>
        <small className="show-content-kind">▶ {show.kind}</small>
        <h3>{show.title}</h3>
        {!carousel?<p>{show.blurb}</p>:null}
      </Link>
    ))}
  </div>;
}
