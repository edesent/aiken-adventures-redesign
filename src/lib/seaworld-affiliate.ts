// SeaWorld's CJ-enabled advertiser creative, generated for the AikenAdventures.com
// promotional property. Keep the original destination path with the established
// deep-link format; commission eligibility remains subject to program terms.
const SEA_WORLD_CJ_DEEP_LINK = "https://www.anrdoezrs.net/click-100656272-13031468";

export function seaWorldAffiliateHref(href: string) {
  if (!/^https?:\/\/(?:www\.)?seaworld\.com(?:\/|$)/i.test(href)) return href;
  return SEA_WORLD_CJ_DEEP_LINK + "?url=" + encodeURIComponent(href.replace(/&amp;/g, "&"));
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
