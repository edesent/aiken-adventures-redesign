/** Only report a search after the visitor has explicitly allowed site analytics.
 * We send selected categories, aggregate result counts and public attraction IDs;
 * never a name, location coordinate, contact detail, free-text query or child age. */
export function recordAdventureSearch(input:{
 region:string;interest:string;party:string;budget:string;transport?:string;setting?:string;surprise:boolean;
 externalMatches:number;ownMatches:number;uncoveredCount:number;
 missingArticles:number;missingVideos:number;missingPricing:number;
 displayedUncovered:{id:string;title:string}[];
}){
 if(typeof window==="undefined")return;
 try{
  if(localStorage.getItem("site-analytics-consent-v1")!=="granted")return;
  const w=window as typeof window & {gtag?:(...args:unknown[])=>void};
  if(typeof w.gtag!=="function")return;
  const searchTerm=`Adventure Finder | ${input.region} | ${input.interest} | ${input.party} | ${input.budget}`;
  const status=input.externalMatches>0?"matches":input.ownMatches>0?"own_only":"no_exact_suggestion";
  const params={search_term:searchTerm,af_region:input.region,af_interest:input.interest,af_party:input.party,af_budget:input.budget,af_transport:input.transport??"any",af_setting:input.setting??"any",af_mode:input.surprise?"surprise":"search",af_status:status,af_external_matches:input.externalMatches,af_own_matches:input.ownMatches,af_uncovered:input.uncoveredCount,af_missing_articles:input.missingArticles,af_missing_videos:input.missingVideos,af_missing_pricing:input.missingPricing};
  // The recommended search event exposes the selected combination in GA's search-term reporting.
  w.gtag("event","view_search_results",params);
  w.gtag("event","adventure_finder_search",params);
  if(input.externalMatches===0&&input.ownMatches===0)w.gtag("event","adventure_finder_no_match",params);
  if(input.ownMatches===0||input.uncoveredCount>0)w.gtag("event","adventure_finder_coverage_gap",params);
  for(const suggestion of input.displayedUncovered.slice(0,3))w.gtag("event","adventure_finder_uncovered_idea",{...params,af_suggestion_id:suggestion.id,af_suggestion_name:suggestion.title});
 }catch{/* Analytics must never interrupt a visitor's search. */}
}
