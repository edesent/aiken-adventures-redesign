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

      {shows.some(show => show.videos.length) ? (
        <section className="shows" aria-labelledby="binge-by-shows-heading">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">Find your next adventure</p>
              <h2 id="binge-by-shows-heading">Binge by shows</h2>
              <p>Choose a series to browse and watch more of the adventures you love.</p>
            </div>
            <div className="show-grid">
              {shows.filter(show => show.videos.length).map(show => (
                <a key={show.slug} href={`#${show.slug}`} className="show-card">
                  <span className="show-stack" aria-hidden="true">
                    {show.videos.slice(0,3).map(video => (
                      <img key={video.id} src={thumbnail(video.id)} alt="" loading="lazy" decoding="async" />
                    ))}
                  </span>
                  <small className="show-content-kind">▶ Video series</small>
                  <h3>{show.title}</h3>
                  <p>{show.blurb}</p>
                </a>
              ))}
            </div>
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
                  <VideoCard key={video.id} id={video.id} title={video.title} meta={formatViews(video.views)} variant="rail" anchorId={`${show.slug}-${video.id}`} />
                ))}
              </div>
            </div>
          </section>
        ) : null,
      )}
      {shorts.length ? (
        <section id="shorts" className="section-wrap shorts">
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

    </>
  );
}
