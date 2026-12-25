export const cinematographyReels = {
  house: {src:"https://o3hectmev11nr3rl.public.blob.vercel-storage.com/church-uploads/QrIRh9Nf_gYFs_cdM47Y9ykje3R4O0HH/sample-mcdougald-showreel-qZdkvYK9likTgF6CCzuc4pIHk7hphP.mp4",poster:"/images/portfolio/sample-mcdougald-reel-poster.jpg",title:"Sample-McDougald House",duration:"33 seconds",description:"An architectural story captured in Pompano Beach in March 2023: from the landscaped grounds and exterior to the historic rooms and details."},
  resort: {src:"https://o3hectmev11nr3rl.public.blob.vercel-storage.com/church-uploads/wbrgOwN-ihsi9UONQvPG9OuESWLM1gam/animal-kingdom-lodge-web-uLQUh9WIjCXRyllCLFYkeVWtzgpYct.mp4",poster:"/images/portfolio/animal-kingdom-lodge-reel-poster.jpg",title:"Disney’s Animal Kingdom Lodge",duration:"31 seconds",description:"From the dramatic lobby and savanna views to wildlife, family moments and poolside adventures during our October 2024 resort stay."}
} as const;
type Reel = typeof cinematographyReels[keyof typeof cinematographyReels];
export function CinematographyReel({reel,caption=true}:{reel:Reel;caption?:boolean}){
  return <figure style={{margin:0}}>
    <video controls muted playsInline preload="none" poster={reel.poster} src={reel.src} aria-label={reel.title+" cinematography reel"} width={1280} height={720} style={{display:"block",width:"100%",height:"auto",aspectRatio:"16/9",objectFit:"contain",borderRadius:16,background:"#0d2f45"}}/>
    {caption?<figcaption style={{marginTop:10,fontSize:".95rem",lineHeight:1.5}}>{reel.duration} · Original AikenAdventures footage · Silent showreel. {reel.description}</figcaption>:null}
  </figure>;
}
