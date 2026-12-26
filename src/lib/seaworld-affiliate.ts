import verifiedSeaWorldLinks from "../../content/seaworld-affiliate-links.json";

// Exact destination URLs produced by CJ's Get Code tool for the active
// SeaWorld Parks creative 14533359 and AikenAdventures.com property 100656272.
// New destinations must be generated in CJ before being added here.
const links = verifiedSeaWorldLinks as Record<string,string>;
export function seaWorldAffiliateHref(href: string) {
  return links[href.replace(/&amp;/g, "&")] ?? href;
}

export function seaWorldAffiliateOffer<T extends { href: string; affiliate: boolean }>(offer: T): T {
  const href = seaWorldAffiliateHref(offer.href);
  return href === offer.href ? offer : { ...offer, href, affiliate: true };
}

export function seaWorldAffiliateHtml(html: string) {
  let converted = false;
  const updated = html.replace(/<a\b([^>]*\bhref="([^"]*)"[^>]*)>/gi, (anchor, attributes: string, href: string) => {
    const tracked = seaWorldAffiliateHref(href);
    if (tracked === href) return anchor;
    converted = true;
    const clean = attributes.replace(/\bhref="[^"]*"/i, 'href="' + tracked + '"').replace(/\s(?:rel|target)="[^"]*"/gi, "");
    return '<a' + clean + ' rel="sponsored noopener noreferrer" target="_blank">';
  });
  return converted && !/\b(?:earn|receive)\s+(?:a\s+)?commission\b/i.test(updated)
    ? '<p><strong>Affiliate disclosure:</strong> We may earn a commission from qualifying purchases made through our links, at no additional cost to you.</p>' + updated
    : updated;
}
