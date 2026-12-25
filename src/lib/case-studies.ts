import records from "../../content/case-studies.json";
import { partnerData, type Partner } from "@/lib/partners";

type CaseRecord = {
  slug: string; index: number; type: string; summary: string; headline: string; scope: string;
  deliverables: string[]; results: string[]; note: string;
};

const hosted: Partner = {
  name: "Peppa Pig Theme Park Florida / LEGOLAND Florida",
  place: "Winter Haven, Florida",
  videos: [{id:"U168ruPumuU", title:"Peppa Pig Theme Park Florida Ultimate Tour | Everything You Need to Know"}]
};

const campaignPhotos: Record<string,{src:string;alt:string;width?:number;height?:number}> = {
  "dvc-reservations": {src:"/images/case-study-dvc-castle.jpg",alt:"Cinderella Castle photographed for the original DVCReservations campaign report",width:1400,height:1050},
  "busch-gardens": {src:"/images/case-study-busch-video.jpg",alt:"Original published Busch Gardens campaign video artwork featuring the Aiken family",width:1280,height:720},
  "daytona-beach": {src:"/images/case-study-daytona.jpg",alt:"Daytona Beach at sunset, photographed during the original campaign"},
  "floridas-historic-coast": {src:"/images/case-study-historic-coast.jpg",alt:"Historic St. Augustine streetscape photographed during the original campaign"},
  "colonial-experience": {src:"/images/case-study-colonial-scenic.jpg",alt:"The historic Colonial Experience grounds in St. Augustine, photographed during the original campaign"},
};
const campaignGalleries: Record<string,{src:string;alt:string;caption:string;width?:number;height?:number}[]> = {
  "dvc-reservations": [{src:"/images/case-study-dvc-report.jpg",alt:"Original 2024 DVCReservations social report cover",caption:"Original February 2024 campaign report cover artwork.",width:596,height:336}],
  "busch-gardens": [{src:"/images/case-study-busch-report.jpg",alt:"Original Busch Gardens Tampa Bay social report cover",caption:"Original campaign report cover artwork.",width:596,height:336}],
  "colonial-experience": [{src:"/images/case-study-colonial-family.jpg",alt:"The Aiken family together during their St. Augustine campaign",caption:"Family photography from the original St. Augustine campaign."}],
};

// Public video lifetime view counts observed in the owner's YouTube Studio.
export const campaignViewsAsOf = "December 25, 2026";
export const campaignVideoViews: Record<string,number> = {
  "U168ruPumuU": 329732,
  "x5pKjStfTjE": 7192,
  "K9jBHS-TbxI": 3526,
  "90sNTsOuTYk": 1527,
  "kpp6XVNSr-s": 741,
  "9eMJevyqnDo": 3625,
  "qp6sqclVhJc": 1201,
  "qLzfJ69i-Iw": 149012,
  "tV1dRojQC5U": 1885,
  "2S-rdu0yHQo": 1250,
  "P6776IU8lr8": 1056,
  "3MhuLulB54c": 814,
};
export const caseStudies = (records as CaseRecord[]).map(record => {
  const partner = record.index === -1 ? hosted : partnerData.partners[record.index];
  const measured = partner.videos.filter(video => Object.hasOwn(campaignVideoViews,video.id));
  return {
    ...record,
    partner,
    campaignPhoto: campaignPhotos[record.slug] || null,
    campaignGallery: campaignGalleries[record.slug] || [],
    featuredViewCount: measured.length,
    featuredViews: measured.reduce((total,video)=>total+campaignVideoViews[video.id],0),
  };
});

export const getCaseStudy = (slug: string) => caseStudies.find(record=>record.slug===slug);

export const audienceSnapshot = {
  asOf: "December 24, 2026",
  subscribers: "14,295",
  views: "33.6K",
  watchHours: "1.3K",
  monthlyAudience: "13.7K",
  search: "60%",
  age25to44: "78.2%",
  demographics: [
    {value:"75.1%",label:"United States"},
    {value:"7.7%",label:"Canada"},
    {value:"2.5%",label:"United Kingdom"},
    {value:"28.4%",label:"Age 25–34"},
    {value:"49.8%",label:"Age 35–44"},
    {value:"14.6%",label:"Age 45–54"},
    {value:"45.8%",label:"Female"},
    {value:"54.2%",label:"Male"},
  ],
};
