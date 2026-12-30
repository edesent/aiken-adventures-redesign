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
  "universal-orlando":{src:"/images/parks/universal-family-happy.webp",caption:true},
  "universal-studios-florida":{src:"/images/parks/universal-globe-landmark.webp",caption:true},
  "islands-of-adventure":{src:"/images/parks/islands-of-adventure-park-art.jpg",caption:true},
  "wild-florida":{src:"/images/parks/wild-florida-park-art.jpg",caption:true},
  "icon-park":{src:"/images/parks/icon-park-park-art.jpg",caption:true},
  "volcano-bay":{src:"/images/parks/volcano-bay-waturi-beach-cc.jpg",caption:true},
  "blizzard-beach":{src:"/images/parks/blizzard-beach-ski-patrol-pd.jpg",caption:true},
  "discovery-cove":{src:"/images/parks/discovery-cove-dolphin-lagoon-cc.jpg",caption:true},
  "adventure-island":{src:"/images/parks/adventure-island-tampa-cc.jpg",caption:true},
  "lion-country-safari":{src:"/images/parks/lion-country-safari-giraffe-cc.png",caption:true},
  "crayola-experience":{src:"/images/article-sections/central-florida-archive-crayola-child.webp",caption:true},
  "epic-universe":{src:"/images/parks/epic-universe-super-nintendo-world-cc.jpg",caption:true},
};
export const parkPhotoCredits:Record<string,{title:string;author:string;year:string;license:string;licenseUrl:string;source:string}>={
  "volcano-bay": {
    "title": "Waturi Beach, Volcano Bay",
    "author": "Jeremy Thompson",
    "year": "2026",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Waturi_Beach,_Volcano_Bay_(55138983924).jpg"
  },
  "blizzard-beach": {
    "title": "Ski Patrol Disney Blizzard Beach Florida",
    "author": "Dr latino999",
    "year": "2007",
    "license": "Public domain",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Ski_Patrol_Disney_Blizzard_Beach_Florida.jpg"
  },
  "discovery-cove": {
    "title": "DisccoveDolphin",
    "author": "Michael Lowin",
    "year": "2007",
    "license": "CC BY-SA 2.0 DE",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/de/",
    "source": "https://commons.wikimedia.org/wiki/File:DisccoveDolphin.jpg"
  },
  "adventure-island": {
    "title": "Adventure Island (7250781166)",
    "author": "rickpilot_2000",
    "year": "2001",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Adventure_Island_(7250781166).jpg"
  },
  "epic-universe": {"title":"Super Nintendo World, Epic Universe, Orlando, Flórida","author":"Brunnofernando","year":"2026","license":"CC BY 4.0","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","source":"https://commons.wikimedia.org/wiki/File:Super_Nintendo_World,_Epic_Universe,_Orlando,_Fl%C3%B3rida.jpg"},
  "lion-country-safari": {
    "title": "Giraffa camelopardalis 10zz",
    "author": "David J. Stang",
    "year": "2007",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
    "source": "https://commons.wikimedia.org/wiki/File:Giraffa_camelopardalis_10zz.jpg"
  }
};
export function ParkArtworkCredit({slug}:{slug:string}){
 const credit=parkPhotoCredits[slug];if(!credit)return null;
 return <p style={{fontSize:".74rem",lineHeight:1.35,color:"#536b77",margin:0}}>Photo: <a href={credit.source} target="_blank" rel="noopener noreferrer">{credit.author}</a> ({credit.year}) · <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>. Resized/cropped to fit.</p>;
}
export function ParkResultArtwork({slug,name,fallbackSrc}:{slug:string;name:string;fallbackSrc?:string}){
  const image=art[slug]??(fallbackSrc?{src:fallbackSrc,caption:true}:undefined);
  const credit=parkPhotoCredits[slug];
  const titleStyle={position:"absolute" as const,display:"flex",alignItems:image?"flex-end":"center",justifyContent:"center",inset:0,background:image?"linear-gradient(0deg,#082c41d9 0%,#082c4122 42%,transparent 66%)":"radial-gradient(ellipse at 77% 18%,#41b8b86b,transparent 55%)",fontFamily:"var(--condensed)",fontSize:"clamp(24px,5vw,46px)",fontWeight:900,lineHeight:1.03,letterSpacing:".015em",textTransform:"uppercase" as const,textAlign:"center" as const,color:"#fff",textShadow:"0 2px 5px #082c41b0",padding:"16px 18px"};
  return <figure aria-hidden="true" style={{position:"relative",width:"100%",aspectRatio:"16/9",margin:0,overflow:"hidden",background:"linear-gradient(140deg,#123e56,#1a7e81)"}}>
    {image?<img src={image.src} alt="" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:image.caption?"50% 43%":"center",filter:image.caption?"brightness(1.07) saturate(1.1)":"none",display:"block"}}/>:null}
    {!image||image.caption?<span style={titleStyle}>{name}</span>:null}
    {credit?<span style={{position:"absolute",top:7,right:7,padding:"3px 6px",fontSize:"11px",lineHeight:1.15,background:"#123e56e8",color:"#fff",borderRadius:4}}>{credit.author} · {credit.year} · {credit.license}</span>:null}
  </figure>;
}
