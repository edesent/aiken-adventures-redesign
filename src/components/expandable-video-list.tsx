import { VideoCard } from "@/components/video-card";

type ListVideo = {id:string; title:string; meta?:string; anchorId?:string};

/** Keep the first four items visible and let visitors expand the entire list. */
export function ExpandableVideoList({videos,previewCount=4}:{videos:ListVideo[];previewCount?:number}) {
  const render=(video:ListVideo)=><VideoCard key={video.id} id={video.id} title={video.title} meta={video.meta} variant="list" anchorId={video.anchorId}/>;
  if(!videos.length)return null;
  const rest=videos.slice(previewCount);
  return <>
    <div className="latest-video-list">{videos.slice(0,previewCount).map(render)}</div>
    {rest.length?<details className="video-collection-expand">
      <summary><span className="video-expand-closed">See {rest.length} more {rest.length===1?"video":"videos"}</span><span className="video-expand-open">Show fewer videos</span><span className="video-expand-chevron" aria-hidden="true"/></summary>
      <div className="latest-video-list">{rest.map(render)}</div>
    </details>:null}
  </>;
}