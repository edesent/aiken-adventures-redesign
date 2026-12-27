import Link from "next/link";
import styles from "./visual-resource-link.module.css";

/** Use only creator-owned or specifically authorized artwork; no automatic remote image scraping. */
export function VisualResourceLink({href,title,description,label,photo,affiliate=false,kind="link"}:{href:string;title:string;description:string;label:string;photo?:string;affiliate?:boolean;kind?:"link"|"hotel"}){
 const inner=<>{photo?<div className={styles.preview}><img src={photo} alt="" loading="lazy"/></div>:<div className={styles.preview+" "+styles.iconTile} aria-hidden="true"><svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">{kind==="hotel"?<><path d="M6 40V11h36v29M2 40h44M12 18h5m7 0h5m7 0h2M12 25h5m7 0h5m7 0h2M12 32h5m19 0h2M21 40V32h7v8"/></>:<path d="M19 29l10-10M16 31l-3 3a7 7 0 0 1-10-10l8-8a7 7 0 0 1 10 0M32 17l3-3a7 7 0 1 1 10 10l-8 8a7 7 0 0 1-10 0"/>}</svg></div>}<div className={styles.content}><span className={styles.label}>{label}{affiliate?" · affiliate link":""}</span><strong>{title}</strong><span>{description}</span></div><span className={styles.arrow} aria-hidden="true">→</span></>;
 // The long hotel directory must start at the article header, not inherit scroll from a deep resort section on mobile Safari.
 if(href==="/disney-world-good-neighbor-hotels-guide")return <a className={styles.card} href={href+"#top"}>{inner}</a>;
 return href.startsWith("/")?<Link className={styles.card} href={href}>{inner}</Link>:<a className={styles.card} href={href} target="_blank" rel={affiliate?"sponsored noopener noreferrer":"noopener noreferrer"}>{inner}</a>;
}
