export const floridaPlannerCities=["Orlando","Tampa","Miami","Saint Augustine","Destin","Sarasota","Key West"];
export const beyondPlannerCities=["Savannah, Georgia","Foley, Alabama","Freeport, Bahamas","Mount Airy, North Carolina","Greenville, South Carolina","Martinsville, Virginia","Asheville, North Carolina","Charlotte, North Carolina"];
const broadPlaces=/^(?:across florida|all of florida|florida|statewide|florida theme parks & attractions|beyond florida|panhandle|northeast|northeast florida|orlando & central|central florida|space coast|treasure coast|south florida|the keys|florida keys|gulf coast|emerald coast|florida panhandle)$/i;
export function normalizeAdventureCities(cities:string[]){
 return [...new Set(cities.flatMap(c=>{
   const name=c.trim();
   if(!name||broadPlaces.test(name)||/Labadee|Haiti/i.test(name))return [];
   if(name==="Orlando & Kissimmee")return ["Orlando","Kissimmee"];
   if(name==="Marathon & Islamorada")return ["Marathon","Islamorada"];
   if(name==="St. Augustine")return ["Saint Augustine"];
   if(name==="Port St. Lucie")return ["Port Saint Lucie"];
   return [name];
 }))];
}
