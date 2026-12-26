import records from "../../content/cinematography-reels.json";
import { ViewportReelVideo } from "@/components/viewport-reel-video";
export type Reel = {src:string;poster:string;title:string;duration:string;description:string;label:string;date:string;orientation?:"portrait"|"landscape";soundAvailable?:boolean};
export const caseCinematographyReels=records as Record<string,Reel>;
export const cinematographyReels={house:caseCinematographyReels["sample-mcdougald-house"],resort:caseCinematographyReels["dvc-rental-store"]};
export const signatureCinematographyReel:Reel={src:"https://o3hectmev11nr3rl.public.blob.vercel-storage.com/church-uploads/hrHFU9KArVXXxO9DSJqYSgUZ80gyk79O/signature-cinematography-reel-KBPRGIdw89ss1ekVShHZ1EsFgHpkCX.mp4",poster:"/images/portfolio/signature-cinematography-reel-poster.jpg",title:"AikenAdventures destination cinematography",duration:"45 seconds",description:"Original footage from Vizcaya, Marie Selby Botanical Gardens, Florida beaches, St. Augustine, Walt Disney World, wildlife encounters and family adventures.",label:"Destination cinematography",date:"Selected archive footage"};
export function CinematographyReel({reel,caption=true,autoPlayOnView=false,autoPlayOnLoad=false}:{reel:Reel;caption?:boolean;autoPlayOnView?:boolean;autoPlayOnLoad?:boolean}){
  const portrait=reel.orientation==="portrait";
  return <figure style={{margin:0}}>
    <ViewportReelVideo soundAvailable={reel.soundAvailable} autoPlayOnLoad={autoPlayOnLoad} autoPlayOnView={autoPlayOnView} poster={reel.poster} src={reel.src} title={reel.title+" cinematography reel"} width={portrait?720:1280} height={portrait?1280:720} style={{display:"block",width:"100%",maxWidth:portrait?360:undefined,margin:"0 auto",height:"auto",aspectRatio:portrait?"9/16":"16/9",objectFit:"contain",borderRadius:16,background:"#0d2f45"}}/>
    {caption?<figcaption style={{marginTop:10,fontSize:".95rem",lineHeight:1.5}}>{reel.duration} · Original AikenAdventures work · {reel.soundAvailable?"Original audio included. Tap play to listen.":"Silent showreel."} {reel.description}</figcaption>:null}
  </figure>;
}
