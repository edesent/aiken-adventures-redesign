// Stay22 public affiliate identity supplied by AikenAdventures. The redirect is
// built using Stay22's documented Allez endpoint; no script, cookies or API key
// are loaded on the site before readers choose a link.
export const stay22Aid = "aikenadventures";
export const stay22HotelRecommendations: Record<string, [string,string][]> = {
  "best-resorts-in-miami-florida": [
    [
      "Loews Miami Beach Hotel",
      "South Beach, Miami Beach, FL"
    ],
    [
      "Four Seasons Hotel Miami",
      "Brickell, Miami, FL"
    ],
    [
      "EAST Miami",
      "Brickell, Miami, FL"
    ],
    [
      "1 Hotel South Beach",
      "Miami Beach, FL"
    ],
    [
      "Hilton Cabana Miami Beach Resort",
      "Miami Beach, FL"
    ],
    [
      "The Miami Beach EDITION",
      "Miami Beach, FL"
    ],
    [
      "Andaz Miami Beach Resort & Spa",
      "Miami Beach, FL"
    ],
    [
      "Dua Miami, Autograph Collection",
      "Brickell, Miami, FL"
    ]
  ],
  "most-family-friendly-resorts-in-destin-florida": [
    [
      "WaterColor Inn & Resort",
      "Santa Rosa Beach, FL"
    ],
    [
      "Hilton Sandestin Beach Golf Resort & Spa",
      "Miramar Beach, FL"
    ],
    [
      "Emerald Grande at HarborWalk Village",
      "Destin, FL"
    ],
    [
      "Residence Inn Sandestin at Grand Boulevard",
      "Miramar Beach, FL"
    ],
    [
      "Four Points by Sheraton Destin-Fort Walton Beach",
      "Okaloosa Island, Fort Walton Beach, FL"
    ],
    [
      "SunDestin Beach Resort",
      "Destin, FL"
    ]
  ],
  "best-family-friendly-resorts-in-panama-city-beach-florida": [
    [
      "Edgewater Beach & Golf Resort",
      "Panama City Beach, FL"
    ],
    [
      "Holiday Inn Resort Panama City Beach",
      "Panama City Beach, FL"
    ],
    [
      "Bayside Resort, a Hilton Vacation Club",
      "Panama City Beach, FL"
    ],
    [
      "Boardwalk Beach Hotel",
      "Panama City Beach, FL"
    ],
    [
      "Sterling Breeze",
      "Panama City Beach, FL"
    ],
    [
      "Shores of Panama",
      "Panama City Beach, FL"
    ]
  ],
  "best-resorts-in-panama-city-beach-florida": [
    [
      "Marriott’s Legends Edge at Bay Point",
      "Panama City Beach, FL"
    ],
    [
      "Ocean Reef Condominiums",
      "Panama City Beach, FL"
    ],
    [
      "Bayside Resort, a Hilton Vacation Club",
      "Panama City Beach, FL"
    ],
    [
      "Majestic Beach Resort",
      "Panama City Beach, FL"
    ],
    [
      "Shores of Panama",
      "Panama City Beach, FL"
    ],
    [
      "Holiday Inn Resort Panama City Beach",
      "Panama City Beach, FL"
    ]
  ],
  "best-resorts-in-daytona-beach-florida": [
    [
      "Hilton Vacation Club Daytona Beach Regency",
      "Daytona Beach, FL"
    ],
    [
      "The Shores Resort & Spa",
      "Daytona Beach Shores, FL"
    ],
    [
      "Daytona Grande Oceanfront Resort",
      "Daytona Beach, FL"
    ],
    [
      "Hilton Daytona Beach Oceanfront Resort",
      "Daytona Beach, FL"
    ]
  ],
  "best-family-friendly-resorts-in-daytona-beach-florida": [
    [
      "Hilton Daytona Beach Oceanfront Resort",
      "Daytona Beach, FL"
    ],
    [
      "Hyatt Place Daytona Beach – Oceanfront",
      "Daytona Beach Shores, FL"
    ],
    [
      "Residence Inn by Marriott Daytona Beach Oceanfront",
      "Daytona Beach Shores, FL"
    ],
    [
      "Bahama House",
      "Daytona Beach Shores, FL"
    ],
    [
      "Hilton Vacation Club Daytona Beach Regency",
      "Daytona Beach, FL"
    ]
  ],
  "best-resorts-in-fort-myers-beach-florida": [
    [
      "Pink Shell Beach Resort & Marina",
      "Fort Myers Beach, FL"
    ],
    [
      "DiamondHead Beach Resort",
      "Fort Myers Beach, FL"
    ],
    [
      "Lani Kai Island Resort",
      "Fort Myers Beach, FL"
    ],
    [
      "Margaritaville Beach Resort Fort Myers Beach",
      "Fort Myers Beach, FL"
    ],
    [
      "Sanibel Moorings",
      "Sanibel Island, FL"
    ]
  ],
  "most-family-friendly-resorts-in-fort-lauderdale-florida": [
    [
      "Fort Lauderdale Marriott Harbor Beach Resort & Spa",
      "Fort Lauderdale, FL"
    ],
    [
      "Holiday Inn Fort Lauderdale-Airport",
      "Hollywood, FL"
    ],
    [
      "Hilton Fort Lauderdale Marina",
      "Fort Lauderdale, FL"
    ],
    [
      "Lago Mar Beach Resort & Club",
      "Fort Lauderdale, FL"
    ],
    [
      "Bahia Mar Fort Lauderdale Beach",
      "Fort Lauderdale, FL"
    ],
    [
      "Embassy Suites by Hilton Fort Lauderdale 17th Street",
      "Fort Lauderdale, FL"
    ],
    [
      "Sonesta Fort Lauderdale Beach",
      "Fort Lauderdale, FL"
    ]
  ],
  "deciding-on-a-disney-world-resort": [
    [
      "Walt Disney World Swan",
      "Lake Buena Vista, FL"
    ],
    [
      "Walt Disney World Dolphin",
      "Lake Buena Vista, FL"
    ],
    [
      "Walt Disney World Swan Reserve",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Art of Animation Resort",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Pop Century Resort",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Animal Kingdom Lodge",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Polynesian Village Resort",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Grand Floridian Resort & Spa",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Contemporary Resort",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's BoardWalk Inn",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Caribbean Beach Resort",
      "Lake Buena Vista, FL"
    ],
    [
      "Disney's Coronado Springs Resort",
      "Lake Buena Vista, FL"
    ]
  ]
};
export function stay22Link(address:string,campaign:string,hotel?:string) {
 const params=new URLSearchParams({aid:stay22Aid,address,campaign});
 if(hotel)params.set("hotelname",hotel);
 return "https://www.stay22.com/allez/roam?"+params.toString();
}
