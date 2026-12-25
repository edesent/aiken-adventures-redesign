import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { VideoCard } from "@/components/video-card";
import { site } from "@/lib/content";
import { formatViews, getLatestVideos, getShows, timeAgo, watchUrl, thumbnail } from "@/lib/youtube";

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
            {channel.videoCount} videos since {channel.since}, and a new one most weeks. This page pulls straight from
            our YouTube channel, so it is never behind.
          </p>
          <nav className="show-jump" aria-label="Jump to a show">
            {shows.map((show) => (
              <a key={show.slug} href={`#${show.slug}`}>
                {show.title}
              </a>
            ))}
          </nav>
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
          <div className="video-grid">
            {rest.map((video) => (
              <VideoCard
                key={video.id}
                id={video.id}
                title={video.title}
                meta={`${timeAgo(video.published)} · ${formatViews(video.views)}`}
              />
            ))}
          </div>
        </section>
      ) : null}

      {shorts.length ? (
        <section className="section-wrap shorts">
          <div className="section-heading">
            <p className="eyebrow">Under a minute</p>
            <h2>Shorts</h2>
          </div>
          <div className="shorts-row">
            {shorts.map((video) => (
              <a key={video.id} href={watchUrl(video)} rel="noopener noreferrer" target="_blank">
                {/* eslint-disable-next-line @next/next/no-img-element -- YouTube poster */}
                <img src={thumbnail(video.id)} alt="" loading="lazy" decoding="async" />
                <span>{video.title}</span>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {shows.map((show) =>
        show.videos.length ? (
          <section key={show.slug} id={show.slug} className="show-section">
            <div className="section-wrap">
              <div className="section-heading split">
                <div>
                  <p className="eyebrow">Show</p>
                  <h2>{show.title}</h2>
                  <p>{show.blurb}</p>
                </div>
                <a
                  className="text-link"
                  href={`https://www.youtube.com/playlist?list=${show.playlistId}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Full playlist on YouTube
                </a>
              </div>
              <div className="video-rail">
                {show.videos.map((video) => (
                  <VideoCard key={video.id} id={video.id} title={video.title} meta={formatViews(video.views)} variant="rail" />
                ))}
              </div>
            </div>
          </section>
        ) : null,
      )}
    </>
  );
}
