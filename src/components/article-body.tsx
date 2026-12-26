import { toArticleBlocks, compactArticleSections } from "@/lib/article";
import { ArticleExplorer } from "@/components/article-explorer";
import styles from "./article-explorer.module.css";
import { EmailReveal } from "@/components/email-reveal";
import { YoutubeEmbed } from "@/components/youtube-embed";
import { StoryPhotoSlider } from "@/components/story-photo-slider";

const storyGallery = /<figure\b[^>]*class="[^"]*\bwp-block-gallery\b[^"]*"[^>]*>(?:\s*<figure\b[^>]*>[\s\S]*?<\/figure>)+\s*<\/figure>/gi;
const storyLabels = ["Early travel memories", "Marriage and honeymoon travel", "Early marriage travels"];

/** Only compact the imported About Us galleries. Preserve original HTML, videos and navigation elsewhere. */
function ArticleContent({ html, storySliders = false }: { html: string; storySliders?: boolean }) {
  const blocks = toArticleBlocks(html);
  let galleryIndex = 0;
  return (
    <div className="article-content">
      {blocks.map((block, index) => {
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
  return <>{affiliate?<p className={styles.disclosure}>Some links are affiliate links; we may earn a commission at no additional cost to you.{amazonAffiliate?" As an Amazon Associate I earn from qualifying purchases.":null}</p>:null}<ArticleExplorer excerpt={compact.excerpt} sections={sections.map(({html:sectionHtml,...section})=>({...section,body:<ArticleContent html={sectionHtml}/> }))}/><EmailReveal/></>;
 }
 return <><ArticleContent html={html} storySliders={storySliders}/><EmailReveal/></>;
}
