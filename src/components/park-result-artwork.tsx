/* Dedicated website artwork: do not replace the real YouTube thumbnails. */
const art:Record<string,{src:string;caption?:boolean}>={
  "seaworld-orlando":{src:"/images/parks/seaworld-orlando-park-art.jpg"},
  "magic-kingdom":{src:"/images/parks/magic-kingdom-park-art.jpg"},
  "epcot":{src:"/images/parks/epcot-park-match.jpg"},
  "hollywood-studios":{src:"/images/parks/hollywood-studios-park-art.jpg"},
  "busch-gardens-tampa":{src:"/images/parks/busch-gardens-tampa-park-art.jpg"},
  "peppa-pig":{src:"/images/parks/peppa-pig-park-art.jpg"},
  "aquatica-orlando":{src:"/images/parks/aquatica-orlando-park-art.jpg"},
  "legoland":{src:"/images/parks/legoland-park-art.jpg"},
  "typhoon-lagoon":{src:"/images/parks/typhoon-lagoon-park-art.jpg"},
  "kennedy-space-center":{src:"/images/parks/kennedy-space-center-park-art.jpg"},
  "ripleys":{src:"/images/parks/ripleys-park-art.jpg"},
  "legoland-water-park":{src:"/images/parks/legoland-water-park-park-art.jpg",caption:true},
  "disney-world":{src:"/images/portfolio/magic-moment-disney-castle.webp",caption:true},
  "water-parks":{src:"/images/parks/aquatica-waterpark.webp",caption:true},
  "fun-spot":{src:"/images/parks/fun-spot-park.webp",caption:true},
  "fun-spot-orlando":{src:"/images/parks/fun-spot-park.webp",caption:true},
  "animal-kingdom":{src:"/images/parks/animal-kingdom-park-art.jpg",caption:true},
  "universal-orlando":{src:"/images/parks/universal-studios-florida-park-art.jpg",caption:true},
  "universal-studios-florida":{src:"/images/parks/universal-studios-florida-park-art.jpg",caption:true},
  "islands-of-adventure":{src:"/images/parks/islands-of-adventure-park-art.jpg",caption:true},
  "wild-florida":{src:"/images/parks/wild-florida-park-art.jpg",caption:true},
  "icon-park":{src:"/images/parks/icon-park-park-art.jpg",caption:true},
};
export function ParkResultArtwork({slug,name,fallbackSrc}:{slug:string;name:string;fallbackSrc?:string}){
  const image=art[slug]??(fallbackSrc?{src:fallbackSrc,caption:true}:undefined);
  const titleStyle={position:"absolute" as const,display:"flex",alignItems:image?"flex-end":"center",justifyContent:"center",inset:0,background:image?"linear-gradient(0deg,#082c41d9 0%,#082c4122 42%,transparent 66%)":"radial-gradient(ellipse at 77% 18%,#41b8b86b,transparent 55%)",fontFamily:"var(--condensed)",fontSize:"clamp(24px,5vw,46px)",fontWeight:900,lineHeight:1.03,letterSpacing:".015em",textTransform:"uppercase" as const,textAlign:"center" as const,color:"#fff",textShadow:"0 2px 5px #082c41b0",padding:"16px 18px"};
  return <figure aria-hidden="true" style={{position:"relative",width:"100%",aspectRatio:"16/9",margin:0,overflow:"hidden",background:"linear-gradient(140deg,#123e56,#1a7e81)"}}>
    {image?<img src={image.src} alt="" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:image.caption?"50% 43%":"center",filter:image.caption?"brightness(1.07) saturate(1.1)":"none",display:"block"}}/>:null}
    {!image||image.caption?<span style={titleStyle}>{name}</span>:null}
  </figure>;
}
