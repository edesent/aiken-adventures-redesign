import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { VideoCard } from "@/components/video-card";
import { ShowCards } from "@/components/show-cards";
import { site } from "@/lib/content";
import { formatViews, getLatestVideos, getShows, timeAgo } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Videos",
  description: `The newest ${site.name} videos and every show on the channel, updated as soon as we post.`,
  alternates: { canonical: "/videos" },
};

export default async function VideosPage() {
  const [latest, shows] = await Promise.all([getLatestVideos(), getShows()]);
  const longForm = latest.filter((video) => !video.isShort);
  const shorts = latest.filter((video) => video.isShort);
  const [feature, ...rest] = longForm;
  const { channel } = site;

  return (
    <>
      <header className="archive-header">
        <div className="section-wrap archive-header-inner">
          <Breadcrumbs trail={[{ label: "Videos" }]} />
          <h1 className="sticker sticker-md">Watch AikenAdventures</h1>
          <p className="archive-description">
            {channel.videoCount} videos since {channel.since}, and a new one most weeks. Browse our recent YouTube uploads, then binge your favorite series.
          </p>

        </div>
      </header>

      {feature ? (
        <section id="latest" className="section-wrap videos-latest">
          <div className="section-heading">
            <p className="eyebrow">Just posted</p>
            <h2>Latest uploads</h2>
          </div>
          <div className="videos-lead">
            <VideoCard
              id={feature.id}
              title={feature.title}
              meta={`${timeAgo(feature.published)} · ${formatViews(feature.views)}`}
              flag="Newest"
              variant="feature"
              eager
            />
            <p>{feature.description}</p>
          </div>
          <div className="latest-video-list">
            {rest.map((video) => (
              <VideoCard
                key={video.id}
                id={video.id}
                title={video.title}
                meta={`${timeAgo(video.published)} · ${formatViews(video.views)}`}
                variant="list"
              />
            ))}
          </div>
        </section>
      ) : null}

      {shows.some(show => show.videos.length) || shorts.length ? (
        <section className="shows" aria-labelledby="binge-by-shows-heading">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">Find your next adventure</p>
              <h2 id="binge-by-shows-heading">Binge by shows</h2>
              <p>Choose a series to explore its videos and related family travel guides.</p>
            </div>
            <ShowCards shows={shows} shorts={shorts} />
          </div>
        </section>
      ) : null}

    </>
  );
}
