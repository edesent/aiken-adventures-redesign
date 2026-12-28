import { toArticleBlocks, compactArticleSections } from "@/lib/article";
import { ArticleExplorer } from "@/components/article-explorer";
import styles from "./article-explorer.module.css";
import { EmailReveal } from "@/components/email-reveal";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { StoryPhotoSlider } from "@/components/story-photo-slider";

const storyGallery = /<figure\b[^>]*class="[^"]*\bwp-block-gallery\b[^"]*"[^>]*>(?:\s*<figure\b[^>]*>[\s\S]*?<\/figure>)+\s*<\/figure>/gi;
const storyLabels = ["Early travel memories", "Marriage and honeymoon travel", "Early marriage travels"];

/** Only compact the imported About Us galleries. Preserve original HTML, videos and navigation elsewhere. */
function ArticleContent({ html, storySliders = false, videos = "embed" }: { html: string; storySliders?: boolean; videos?: "embed" | "link" | "omit" }) {
  const blocks = toArticleBlocks(html);
  let galleryIndex = 0;
  return (
    <div className="article-content">
      {blocks.map((block, index) => {
        if (block.kind === "video" && videos === "omit") return null;
        if (block.kind === "video" && videos === "link") return <p key={`video-link-${block.videoId}-${index}`}><a href={`#article-video-${block.videoId}`}>Watch {block.title || "this video"} above ↑</a></p>;
        if (block.kind === "video") return (
          <YoutubeEmbed
            key={`video-${block.videoId}-${index}`}
            videoId={block.videoId}
            title={block.title}
            caption={block.caption}
          />
        );
        if (!storySliders) return <div key={`html-${index}`} dangerouslySetInnerHTML={{ __html: block.html }} />;
        const pieces = [];
        let cursor = 0;
        for (const match of block.html.matchAll(storyGallery)) {
          const before = block.html.slice(cursor, match.index);
          if (before.trim()) pieces.push(<div key={`html-${index}-${cursor}`} dangerouslySetInnerHTML={{ __html: before }} />);
          const photos = [...match[0].matchAll(/<img\b[^>]*>/gi)].map(([img]) => ({
            src: img.match(/\bsrc="([^"]+)"/)?.[1] ?? "",
            alt: img.match(/\balt="([^"]*)"/)?.[1] ?? "",
          })).filter(photo => photo.src);
          const label = storyLabels[galleryIndex++] ?? "Family travel memories";
          if (photos.length > 1) pieces.push(<StoryPhotoSlider key={`gallery-${index}-${match.index}`} photos={photos} label={label} />);
          else pieces.push(<div key={`gallery-${index}-${match.index}`} dangerouslySetInnerHTML={{ __html: match[0] }} />);
          cursor = match.index + match[0].length;
        }
        const rest = block.html.slice(cursor);
        if (rest.trim()) pieces.push(<div key={`html-${index}-${cursor}`} dangerouslySetInnerHTML={{ __html: rest }} />);
        return pieces;
      })}
    </div>
  );
}

export function ArticleBody({html,storySliders=false,compact}:{html:string;storySliders?:boolean;compact?:{slug:string;excerpt:string}}){
 if(compact){
  const sections=compactArticleSections(html,compact.slug);
  const amazonAffiliate=/amzn\.to\/|amazon\.[^/]+\/[^"]*tag=/i.test(html);
  const affiliate=amazonAffiliate||/rel="[^"]*sponsored|(?:anrdoezrs|tkqlhce|kqzyfj|dpbolvw|jdoqocy|qksrv)\.\w+\/click-|kingdomstrollers\.com\/\?ref=|amazon\.[^/]+\/[^"]*tag=/i.test(html);
  // Present every embedded video before the article points, in original reading order.
  // The first is prominent; any additional videos are available in a swipeable rail.
  // Keep links to relevant videos in their original sections without duplicating the players.
  const videos = toArticleBlocks(html).filter(block => block.kind === "video");
  const featured = videos.filter((video,index) => videos.findIndex(other => other.videoId === video.videoId) === index);
  const primary = featured[0];
  const more = featured.slice(1);
  const introSections = [];
  let start = 0;
  while (start < sections.length && (sections[start].id === "guide-intro" || /^(introduction|start here)$/i.test(sections[start].title.trim()))) {
    introSections.push(sections[start++]);
  }
  const lead = primary || introSections.length ? <>
    {primary ? <section className={styles.topVideos} aria-label="Watch the adventure">
      <div className={styles.videoAnchor} id={`article-video-${primary.videoId}`}><YoutubeEmbed videoId={primary.videoId} title={primary.title} caption={primary.caption}/></div>
      {more.length ? <div className={styles.moreVideos}>
        <h3>More videos from this guide</h3>
        <p>Swipe to watch more of our adventures.</p>
        <div className={styles.videoRail} tabIndex={0} role="region" aria-label="More videos from this guide">
          {more.map(video => <div className={styles.videoAnchor} key={video.videoId} id={`article-video-${video.videoId}`}><YoutubeEmbed videoId={video.videoId} title={video.title} caption={video.caption}/></div>)}
        </div>
      </div> : null}
    </section> : null}
    {introSections.map((intro,index) => <section key={intro.id} id={intro.id} className={styles.startHere} aria-label={index===0?"Start here":intro.title}>
      {index===0?<h2>Start here</h2>:null}
      <ArticleContent html={intro.html} videos="omit"/>
    </section>)}
  </> : undefined;
  return <>{affiliate?<p className={styles.disclosure}>Some links are affiliate links; we may earn a commission at no additional cost to you.{amazonAffiliate?" As an Amazon Associate I earn from qualifying purchases.":null}</p>:null}<ArticleExplorer lead={lead} excerpt={introSections.length?undefined:compact.excerpt} sections={sections.slice(start).map(({html:sectionHtml,...section})=>({...section,body:<ArticleContent html={sectionHtml} videos="link"/> }))}/><EmailReveal/></>;
 }
 return <><ArticleContent html={html} storySliders={storySliders}/><EmailReveal/></>;
}
