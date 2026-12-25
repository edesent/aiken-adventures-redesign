import records from "../../content/case-studies.json";
import socialRecords from "../../content/campaign-social-posts.json";

type SocialCampaignPost = {platform:string;format:string;label:string;url:string;published:string;views?:number;viewsApproximate?:boolean;likes?:number;comments?:number;shares?:number;saves?:number;interactions?:number;asOf:string};
const campaignSocialPosts = socialRecords as Record<string,SocialCampaignPost[]>;
import { partnerData, type Partner } from "@/lib/partners";
import { caseVisuals } from "@/lib/case-portfolio-visuals";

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
  "edison-ford": {src:"/images/portfolio/edison-family.webp",alt:"The Aiken family standing together in the lush grounds of Edison and Ford Winter Estates during the August 5, 2022 hosted visit",width:1400,height:1050},
  "peppa-pig-legoland": {src:"/images/portfolio/peppa-family.webp",alt:"The Aiken family making playful surprised faces during their March 11, 2022 hosted Peppa Pig Theme Park visit",width:1400,height:1050},
  "cayman-islands-turtle-centre": {src:"/images/case-study-cayman-hero.jpg",alt:"Vivian enjoying the Cayman Turtle Centre encounter in the original May 2025 campaign photograph",width:1400,height:1050},
  "jacksonville-pink-glamper": {src:"/images/case-study-glamper-exterior-bright.jpg",alt:"Alaina outside the pink Jacksonville glamper, color-enhanced from the original September 2023 campaign photograph",width:1400,height:1050},
  "panama-city-beach": {src:"/images/portfolio/pcb-campaign.webp",alt:"The Aiken family riding the SkyWheel in Panama City Beach during their March 10, 2025 hosted partnership",width:1400,height:1050},
  "dvc-reservations": {src:"/images/case-study-dvc-castle.jpg",alt:"Cinderella Castle photographed for the original DVCReservations campaign report",width:1400,height:1050},
  "busch-gardens": {src:"/images/case-study-busch-video.jpg",alt:"Original published Busch Gardens campaign video artwork featuring the Aiken family",width:1280,height:720},
  "daytona-beach": {src:"/images/case-study-daytona.jpg",alt:"Daytona Beach at sunset, photographed during the original campaign"},
  "floridas-historic-coast": {src:"/images/case-study-historic-coast.jpg",alt:"Historic St. Augustine streetscape photographed during the original campaign"},
  "colonial-experience": {src:"/images/portfolio/colonial-scenic-bright.webp",alt:"The historic Colonial Experience grounds in St. Augustine, photographed during the original campaign"},
};
const campaignGalleries: Record<string,{src:string;alt:string;caption:string;width?:number;height?:number}[]> = {
  "edison-ford": [
    {src:"/images/portfolio/edison-estate.webp",alt:"A historic two-story estate with a red roof, green shutters and palms during the family’s August 5, 2022 visit",caption:"Original photography of the historic estate from the August 5, 2022 hosted visit.",width:1400,height:1050},
    {src:"/images/portfolio/edison-bungalow.webp",alt:"A historic double-gabled bungalow with a wide veranda at Edison and Ford Winter Estates, photographed on August 5, 2022",caption:"Architectural detail from the original family visit.",width:1400,height:1050},
    {src:"/images/portfolio/edison-family.webp",alt:"The Aiken family standing together in lush grounds of Edison and Ford Winter Estates",caption:"The Aiken family during the August 5, 2022 hosted visit.",width:1400,height:1050},
  ],
  "peppa-pig-legoland": [
    {src:"/images/portfolio/peppa-park-establishing.jpg",alt:"Colorful Peppa Pig Theme Park rides against a blue sky",caption:"Original March 11, 2022 hosted visit establishing photograph.",width:1600,height:1600},
    {src:"/images/portfolio/peppa-family.webp",alt:"The Aiken family making playful surprised faces during their March 11, 2022 hosted Peppa Pig Theme Park visit",caption:"Original family photo from the March 11, 2022 hosted visit.",width:1400,height:1050},
    {src:"/images/portfolio/peppa-splash.webp",alt:"Vivian posing with Peppa and George Pig statues at the splash area during the March 11, 2022 visit",caption:"Vivian exploring the splash area on the original campaign day.",width:1050,height:1400},
  ],
  "carnival-cruise-line": [
    {src:"/images/campaign-carnival-family.jpg",alt:"The Aiken family posing with the Carnival gifts",caption:"Original gifted merchandise family photo from June 10, 2025.",width:1050,height:1400},
    {src:"/images/campaign-carnival-fan.jpg",alt:"Vivian holding a gifted Carnival fan",caption:"A second original photograph from the gifted merchandise photo shoot.",width:1050,height:1400},
  ],
  "margaritaville-ocho-rios": [
    {src:"/images/case-study-marg-menu.jpg",alt:"Alaina reading the menu at the beachfront visit",caption:"Original photography from the April 30, 2025 dining experience.",width:900,height:1200},
    {src:"/images/case-study-marg-beach.jpg",alt:"Vivian at the beach in Ocho Rios",caption:"A family beach experience during the cruise port day.",width:900,height:1200},
    {src:"/images/case-study-marg-couple.jpg",alt:"Anthony and Alaina together by the Caribbean sea",caption:"A memory from the original Ocho Rios campaign day.",width:900,height:1200},
  ],
  "cayman-islands-turtle-centre": [
    {src:"/images/case-study-cayman-kids.jpg",alt:"Vivian and Pierce watching turtles at Cayman Turtle Centre",caption:"Seeing sea turtles up close during the May 1, 2025 visit.",width:900,height:1200},
    {src:"/images/case-study-cayman-turtles.jpg",alt:"Sea turtles photographed at Cayman Turtle Centre",caption:"Original wildlife photography from the family’s Cayman Turtle Centre visit.",width:900,height:1200},
  ],
  "jacksonville-pink-glamper": [
    {src:"/images/case-study-glamper-interior.jpg",alt:"Alaina relaxing on the pink glamper’s sofa",caption:"The bright, thoughtfully styled camper interior.",width:900,height:1200},
    {src:"/images/case-study-glamper-patio.jpg",alt:"The Aiken family enjoying the outdoor seating by the glamper",caption:"Outdoor living and family time during the original hosted stay.",width:900,height:1200},
    {src:"/images/case-study-glamper-hammock.jpg",alt:"Alaina enjoying the hammock outside the glamper",caption:"Making the accommodation itself part of the adventure.",width:900,height:1200},
    {src:"/images/case-study-glamper-decor.jpg",alt:"Original photo of the pink camper interior and pastel decor",caption:"Details that made the stay memorable.",width:900,height:1200},
  ],
  "panama-city-beach": [{src:"https://i.ytimg.com/vi/dC_RTE2Q15s/hqdefault.jpg",alt:"Original miniature-golf video thumbnail",caption:"Original artwork from the hosted SkyWheel and miniature-golf visit."},{src:"https://i.ytimg.com/vi/uXwN9bhrAR0/hqdefault.jpg",alt:"Original WonderWorks video thumbnail",caption:"Original artwork from the hosted WonderWorks visit."}],
  "dvc-reservations": [{src:"/images/case-study-dvc-report.jpg",alt:"Original 2024 DVCReservations social report cover",caption:"Original February 2024 campaign report cover artwork.",width:596,height:336}],
  "busch-gardens": [{src:"/images/case-study-busch-report.jpg",alt:"Original Busch Gardens Tampa Bay social report cover",caption:"Original campaign report cover artwork.",width:596,height:336}],
  "colonial-experience": [{src:"/images/portfolio/colonial-bright.webp",alt:"The Aiken family together during their St. Augustine campaign",caption:"Family photography from the original St. Augustine campaign."}],
};

// Public video lifetime view counts observed in the owner's YouTube Studio.
export const campaignViewsAsOf = "December 25, 2026";
export const campaignVideoViews: Record<string,number> = {
  "rj1KvAo_LUQ": 1275,
  "Zh4Kw0BP2jc": 408,
  "Ov4VXNYanvk": 242,
  "ZJuGczbSYB0": 490,
  "yM6DMra2fXg": 6070,
  "qdjkVva6cb0": 191,
  "e4Qqc1TIVS4": 349,
  "DFJJbdIYwPo": 1407,
  "IBP_AzS4wr4": 1909,
  "7Mu7et18TFk": 429,
  "he0YO0Zu0kw": 479,
  "YfwF2x4xgYU": 63,
  "M5bi1oohNIk": 433,
  "WD1sZPvf-6M": 102,
  "KnBic1Y5hOU": 692,
  "qBRtOVFbzR4": 649,
  "Li9MGy4wUTQ": 560,
  "yO0Vo1LGYC0": 255,
  "dklhHgFNV9k": 451,
  "E55-7xV0DkM": 470,
  "eaKyfj5iDBw": 2116,
  "Br9Nooj2_Yg": 1236,
  "INpFSEv159Y": 392,
  "6otSxM1BKzE": 169,
  "kRixh2cvcxg": 177,
  "s2GR3QYkX_Y": 369,
  "MeX4Pw7r8Ko": 200,
  "LDijDCZ9eP0": 12896,
  "WRI_5hIMU68": 1327,
  "U168ruPumuU": 329733,
  "dC_RTE2Q15s": 284,
  "uXwN9bhrAR0": 899,
  "HQdj8rRPu1Y": 381,
  "QGuI5D6Uq_U": 1095,
  "6p9usys1k54": 287,
  "NzCRmfhvgQs": 662,
  "Hi9JTT45huU": 5601,
  "NDiMzINtTcw": 138,
  "JW_y96Fl_mk": 226,
  "KQpvBUsYZVc": 964,
  "KQq_b586r6Q": 972,
  "QLkHczasAng": 558,
  "Vb9ha1wJRd4": 857,
  "qWz3f_5z3D4": 11717,
  "_lWPEwt2Rc4": 1878,
  "ei2bH1KD7bM": 8668,
  "MAnbuHIQFKw": 36441,
  "NJdhqTPhhDg": 13092,
  "jJr3pQpEO68": 6056,
  "FO7bFi9XsNU": 3567,
  "bdW1yZgGjbw": 19839,
  "zCC5cnTvR4U": 44270,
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
  const measured = partner.videos.filter(video => campaignVideoViews[video.id] !== undefined);
  const curatedVisuals=caseVisuals[record.slug]??[];
  const gallery=[...new Map([...curatedVisuals,...(campaignGalleries[record.slug]??[])].map(visual=>[visual.src,visual])).values()];
  return {
    ...record,
    partner,
    campaignPhoto: curatedVisuals[0] || campaignPhotos[record.slug] || gallery[0] || null,
    campaignGallery: gallery,
    socialPosts: campaignSocialPosts[record.slug] || [],
    featuredViewCount: measured.length,
    featuredViews: measured.reduce((total,video)=>total+campaignVideoViews[video.id],0),
  };
});

// Original deliverables and historical views from the February 15, 2024 sponsorship report.
type DvcCampaignVideo = {id:string;title:string;historicalViews:number|null;channel?:string};
export const dvcCampaigns: {name:string;reportedViews:number;videos:DvcCampaignVideo[]}[] = [
  {
    "name": "2021 campaign",
    "reportedViews": 114495,
    "videos": [
      {
        "id": "nwMXqNgO3ps",
        "title": "Best Things to Do on International Drive",
        "historicalViews": 12329
      },
      {
        "id": "3JXD3jOIaNs",
        "title": "Best Places to Eat on International Drive | Orlando, Florida",
        "historicalViews": 60621
      },
      {
        "id": "EmnsvW_x0qI",
        "title": "Best Things to Do with a Toddler at Disney Springs",
        "historicalViews": 14582
      },
      {
        "id": "BDAgf2IRPQg",
        "title": "What to Do in Orlando Besides Theme Parks",
        "historicalViews": 10789
      },
      {
        "id": "qcbvpcr3ay0",
        "title": "Best Things to Do in Kissimmee, Florida",
        "historicalViews": 16174
      }
    ]
  },
  {
    "name": "April 2022 campaign",
    "reportedViews": 130901,
    "videos": [
      {
        "id": "qLzfJ69i-Iw",
        "title": "Magic Kingdom with a Toddler | Best Rides, Tips, and Advice",
        "historicalViews": 73112
      },
      {
        "id": "bT1gyw07k0w",
        "title": "EPCOT | Best Rides and Things to Do with a Toddler",
        "historicalViews": 26977
      },
      {
        "id": "B7p0kdcfSwU",
        "title": "Magic Kingdom Best Counter Service / Quick Service Restaurants",
        "historicalViews": 2307
      },
      {
        "id": "Mpjjtm3dWow",
        "title": "Sunshine Seasons EPCOT Full Review",
        "historicalViews": 2021
      },
      {
        "id": "rK5cnpniIBc",
        "title": "EPCOT Food Ranked | Best Counter Service Restaurants",
        "historicalViews": 1557
      },
      {
        "id": "1lbQXkXK1tg",
        "title": "Mickey’s Very Merry Christmas Party",
        "historicalViews": 661
      },
      {
        "id": "HYxZsuz5OKA",
        "title": "Best Things to Do with a Toddler at Animal Kingdom",
        "historicalViews": 16042
      },
      {
        "id": "ScP-8LTWgow",
        "title": "Be Our Guest HONEST Review",
        "historicalViews": 3598
      },
      {
        "id": "i-B4Ceu6SGg",
        "title": "Roundup Rodeo BBQ & 4-Year-Old’s First Time on Slinky Dog Dash",
        "historicalViews": 720
      },
      {
        "id": "ShPqvGlL5fI",
        "title": "Secret Paths | EPCOT’s Big Secret",
        "historicalViews": 848
      },
      {
        "id": "aRNcqQVzVpI",
        "title": "What We Loved and One Thing We Hated About Typhoon Lagoon",
        "historicalViews": 1190
      },
      {
        "id": "3kuQti0X1iM",
        "title": "10 Things We Are Never Doing Again in Disney World",
        "historicalViews": 1868
      }
    ]
  },
  {
    "name": "Resort stay collaborations",
    "reportedViews": 6638,
    "videos": [
      {
        "id": "Blbf-yy4QC0",
        "title": "Riviera Resort Tour",
        "historicalViews": 338,
        "channel": "DVCReservations channel"
      },
      {
        "id": "E_J5uqsAIHA",
        "title": "Our First Ever Stay on Disney Property | Disney’s Riviera Resort & Topolino’s Terrace",
        "historicalViews": 1527
      },
      {
        "id": "N4dwP6cytnI",
        "title": "Animal Kingdom Lodge Room Tour and More",
        "historicalViews": 448,
        "channel": "DVCReservations channel"
      },
      {
        "id": "8juWPIovuVM",
        "title": "Our First Stay in Animal Kingdom Lodge | Kidani Village",
        "historicalViews": 2319
      },
      {
        "id": "-XsWaLQD6ps",
        "title": "Exploring Disney’s Boardwalk Villas",
        "historicalViews": 1840
      },
      {
        "id": "fAGpAti1ikA",
        "title": "Disney’s Boardwalk Resort | Full Tour",
        "historicalViews": 166
      }
    ]
  },
  {
    "name": "November 2022 campaign",
    "reportedViews": 3419,
    "videos": [
      {
        "id": "Oyn5cT_nMSc",
        "title": "7 Nightmare Meals at Disney World",
        "historicalViews": 1079
      },
      {
        "id": "lLSyQr-GMRU",
        "title": "What’s New at EPCOT? | World Celebration, Moana Journey of Water",
        "historicalViews": 395
      },
      {
        "id": "aqKF26xQhwc",
        "title": "$100 Disney Food Challenge at Animal Kingdom",
        "historicalViews": 352
      },
      {
        "id": "tV1dRojQC5U",
        "title": "We Went to Disney World and Spent Nothing",
        "historicalViews": 1393
      },
      {
        "id": "JbadF3588t8",
        "title": "What Can You Get for $100 at Hollywood Studios?",
        "historicalViews": 200
      },
      {
        "id": "gu-L-4WEkGM",
        "title": "Our Favorite Ride Hacks",
        "historicalViews": null
      }
    ]
  }
];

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
