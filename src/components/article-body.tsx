import { toArticleBlocks } from "@/lib/article";
import { EmailReveal } from "@/components/email-reveal";
import { YoutubeEmbed } from "@/components/youtube-embed";

export function ArticleBody({ html }: { html: string }) {
  const blocks = toArticleBlocks(html);

  return (
    <div className="article-content">
      {blocks.map((block, index) =>
        block.kind === "video" ? (
          <YoutubeEmbed
            key={`video-${block.videoId}-${index}`}
            videoId={block.videoId}
            title={block.title}
            caption={block.caption}
          />
        ) : (
          <div key={`html-${index}`} dangerouslySetInnerHTML={{ __html: block.html }} />
        ),
      )}
      <EmailReveal />
    </div>
  );
}
