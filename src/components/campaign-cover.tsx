// Authentic frames and photographs from the original campaigns.
const covers = {
  "western-rise": {
    title: "Western Rise",
    subtitle: "Gifted apparel · Lifestyle storytelling",
    main: { src: "/images/portfolio/western-rise-apparel.webp", alt: "Anthony modeling light trousers at the Virginia wedding venue", position: "50% 55%" },
    detail: { src: "/images/portfolio/western-rise-family.webp", alt: "Anthony and Pierce outdoors on the original campaign day", position: "50% 58%" },
  },
  "bulk-n-natural": {
    title: "Bulk N Natural",
    subtitle: "Pinecraft · Community retail storytelling",
    main: { src: "/images/portfolio/bulk-vivian-aisle-vertical.jpg", alt: "Vivian surrounded by shelves of products in the Bulk N Natural shop on the original collaboration day", position: "50% 70%" },
    detail: { src: "/images/portfolio/bulk-vivian-products-vertical.jpg", alt: "Vivian pointing to the local honey display during the campaign", position: "50% 70%" },
  },
  "carnival-cruise-line": {
    title: "Carnival Cruise Line",
    subtitle: "Gifted merchandise · Family cruise memories",
    main: { src: "/images/campaign-carnival-family.jpg", alt: "The Aiken family with Carnival gifted merchandise", position: "50% 37%" },
    detail: { src: "/images/campaign-carnival-fan.jpg", alt: "Vivian holding a gifted fan", position: "50% 43%" },
  },
  groupon: {
    title: "Groupon",
    subtitle: "Seasonal campaigns · Family experiences",
    main: { src: "/images/portfolio/groupon-seaworld-experience.webp", alt: "Original Groupon branded SeaWorld attraction footage showing a sea lion and coaster", position: "50% 42%" },
    detail: { src: "/images/portfolio/groupon-alaina-phone.webp", alt: "Alaina presenting a phone in the original Groupon Orlando Explorer Pass campaign", position: "50% 30%" },
  },
  "margaritaville-ocho-rios": {
    title: "Margaritaville",
    subtitle: "Ocho Rios, Jamaica · Cruise-port campaign",
    main: { src: "/images/case-study-marg-menu.jpg", alt: "Alaina enjoying the original Margaritaville Ocho Rios beachside dining experience", position: "50% 47%" },
    detail: { src: "/images/case-study-marg-beach.jpg", alt: "Vivian enjoying the Caribbean waters during the original Ocho Rios cruise-port visit", position: "50% 57%" },
  },
  tozo: {
    title: "TOZO",
    subtitle: "Everyday audio · Product campaign",
    main: { src: "/images/campaign-tozo-demo.jpg", alt: "Anthony demonstrating the TOZO earbuds in the original campaign footage", position: "50% 40%" },
    detail: { src: "/images/campaign-tozo-product.jpg", alt: "TOZO earbuds and charging case in the original product demonstration", position: "50% 52%" },
  },
  "b-duck": {
    title: "b.Duck",
    subtitle: "Family lifestyle · Children's accessories",
    main: { src: "/images/campaign-duck-family.jpg", alt: "Vivian and Pierce modeling the yellow b.Duck backpacks in the November 2024 photo shoot", position: "50% 42%" },
    detail: { src: "/images/campaign-duck-product.jpg", alt: "The original yellow b.Duck product packaging", position: "50% 45%" },
  },
  labebe: {
    title: "Labebe",
    subtitle: "Family lifestyle · Children's toys",
    main: { src: "/images/campaign-labebe-family.jpg", alt: "Pierce enjoying the Labebe rocking alpaca in the November 2024 campaign", position: "50% 43%" },
    detail: { src: "/images/campaign-labebe-product.jpg", alt: "A second original campaign photo featuring the rocking alpaca", position: "50% 53%" },
  },
};
type CampaignSlug = keyof typeof covers;
export function hasCampaignCollage(slug: string): slug is CampaignSlug {
  return Object.prototype.hasOwnProperty.call(covers, slug);
}
export function CampaignCover({ slug }: { slug: CampaignSlug }) {
  const shot = covers[slug];
  return <div aria-label={shot.title + " original campaign imagery"} style={{ width: "100%", aspectRatio: "16 / 9", background: "#153f55", position: "relative", display: "grid", gridTemplateColumns: "56% 44%", isolation: "isolate", overflow: "hidden", borderRadius: 14 }}>
    {[shot.main, shot.detail].map((photo, i) => <div key={photo.src} style={{position:"relative", overflow:"hidden", borderLeft: i ? "4px solid #f48163" : undefined}}>
      <img src={photo.src} alt={photo.alt} loading="lazy" style={{width:"100%",height:"100%",position:"absolute",inset:0,objectFit:"cover",objectPosition:photo.position}}/>
    </div>)}
    <div style={{position:"absolute",inset:"auto 0 0",padding:"clamp(10px, 2vw, 18px)",color:"#fff",background:"linear-gradient(transparent,rgba(10,40,53,.96))",textShadow:"0 1px 4px #133143",pointerEvents:"none"}}>
      <div style={{fontSize:"clamp(1.3rem, 3vw, 2.25rem)",fontWeight:800,lineHeight:1.08}}>{shot.title}</div>
      <div style={{fontSize:"clamp(.65rem, 1.2vw, .85rem)",fontWeight:600,marginTop:3}}>{shot.subtitle}</div>
    </div>
  </div>;
}
