import {walkingEase,walkingLabel,walkingAgePoints,comparableAdmission,estimateLabel,affordabilityPoints} from "@/lib/park-match-preferences";
// Planning inventory based on Disney's official park directories, reviewed December 26, 2026.
export const disneyMatchParks = [
  {
    "slug": "magic-kingdom",
    "name": "Magic Kingdom",
    "blurb": "Classic Disney magic, gentle rides, characters and plenty of little-kid favorites.",
    "hero": "qLzfJ69i-Iw",
    "dining": 36,
    "shopping": 27,
    "animals": [
      "Horses – Disney Animals"
    ],
    "thrills": [
      {
        "name": "Big Thunder Mountain Railroad",
        "height": 38
      },
      {
        "name": "Seven Dwarfs Mine Train",
        "height": 38
      },
      {
        "name": "Space Mountain",
        "height": 44
      },
      {
        "name": "Tiana’s Bayou Adventure",
        "height": 40
      },
      {
        "name": "TRON Lightcycle / Run",
        "height": 48
      }
    ],
    "shows": [
      "Country Bear Musical Jamboree",
      "Festival of Fantasy Parade",
      "Disney Starlight",
      "Happily Ever After",
      "Hall of Presidents",
      "Mickey’s Magical Friendship Faire",
      "Mickey’s PhilharMagic",
      "Monsters, Inc. Laugh Floor",
      "Enchanted Tiki Room"
    ],
    "characters": [
      "Enchanted Tales with Belle",
      "Cinderella and visiting princess",
      "Tiana and visiting princess",
      "Ariel",
      "Mickey at Town Square Theater",
      "Peter Pan",
      "Winnie the Pooh and Tigger",
      "Pete’s Silly Sideshow – Daisy and Minnie",
      "Pete’s Silly Sideshow – Goofy and Donald",
      "Aladdin characters",
      "Mirabel"
    ],
    "gentle": [
      "Astro Orbiter",
      "Buzz Lightyear’s Space Ranger Spin",
      "Dumbo",
      "It’s a Small World",
      "Jungle Cruise",
      "Mad Tea Party",
      "Magic Carpets of Aladdin",
      "Winnie the Pooh",
      "Peter Pan’s Flight",
      "Prince Charming Regal Carrousel",
      "PeopleMover",
      "Under the Sea",
      "Walt Disney World Railroad"
    ],
    "play": [
      "Casey Jr. Splash ’N’ Soak",
      "A Pirate’s Adventure",
      "Smellephants on Parade",
      "Swiss Family Treehouse"
    ],
    "princess": [
      "Cinderella",
      "Tiana",
      "Ariel",
      "Belle",
      "Under the Sea",
      "Tiana’s Bayou Adventure"
    ],
    "pixar": [
      "Buzz Lightyear",
      "Monsters, Inc. Laugh Floor"
    ],
    "starwars": [],
    "culture": [],
    "videos": [
      {
        "id": "qLzfJ69i-Iw",
        "title": "Magic Kingdom with a toddler | Best Rides, Tips, and Advice"
      },
      {
        "id": "PlkDJnW0ryY",
        "title": "A Typical Day at Magic Kingdom with a Toddler"
      },
      {
        "id": "PPqWgnhZWFA",
        "title": "Magic Kingdom | Best and Worst Rides for Toddlers"
      },
      {
        "id": "B7p0kdcfSwU",
        "title": "Best Magic Kingdom Food"
      }
    ],
    "articles": [
      {
        "slug": "magic-kingdom-with-a-toddler-best-rides-and-tips",
        "title": "Magic Kingdom With a Toddler: The Rides, Play Breaks and Tips That Worked for Us",
        "image": "https://i.ytimg.com/vi/qLzfJ69i-Iw/hqdefault.jpg"
      },
      {
        "slug": "what-rides-can-a-1-year-old-go-on-at-magic-kingdom",
        "title": "What Rides Can a 1-Year-Old Go On at Magic Kingdom? Tips From Our Family",
        "image": "https://i.ytimg.com/vi/FInY2KO5ogE/hqdefault.jpg"
      },
      {
        "slug": "magic-kingdom-itinerary-with-kids-disney-expert",
        "title": "Can I Hire Someone to Plan My Disney World Itinerary? Our Magic Kingdom Experience",
        "image": "https://i.ytimg.com/vi/WLqfPRvd4b4/hqdefault.jpg"
      },
      {
        "slug": "what-time-to-arrive-at-magic-kingdom-with-toddlers-for-fireworks",
        "title": "What Time Should You Arrive at Magic Kingdom With Toddlers to Stay for Fireworks?",
        "image": "https://i.ytimg.com/vi/FInY2KO5ogE/hqdefault.jpg"
      }
    ]
  },
  {
    "slug": "epcot",
    "name": "EPCOT",
    "blurb": "Explore the world, try new foods, meet princesses and discover hands-on experiences.",
    "hero": "bT1gyw07k0w",
    "dining": 68,
    "shopping": 33,
    "animals": [
      "SeaBase Aquarium"
    ],
    "thrills": [
      {
        "name": "Guardians of the Galaxy: Cosmic Rewind",
        "height": 42
      },
      {
        "name": "Mission: SPACE",
        "height": 40
      },
      {
        "name": "Test Track",
        "height": 40
      }
    ],
    "shows": [
      "The American Adventure",
      "Awesome Planet",
      "Beauty and the Beast Sing-Along",
      "Canada Far and Wide",
      "Disney and Pixar Short Film Festival",
      "Luminous",
      "Reflections of China",
      "Impressions de France",
      "Turtle Talk With Crush"
    ],
    "characters": [
      "Alice",
      "Winnie the Pooh",
      "Anna and Elsa",
      "Asha",
      "Belle",
      "Mickey and Friends",
      "Figment",
      "Three Caballeros characters",
      "Pluto",
      "Aurora",
      "Jasmine",
      "Snow White",
      "Star-Lord",
      "Mulan"
    ],
    "gentle": [
      "Frozen Ever After",
      "Gran Fiesta Tour",
      "Journey Into Imagination With Figment",
      "Living with the Land",
      "Remy’s Ratatouille Adventure",
      "The Seas with Nemo & Friends",
      "Spaceship Earth"
    ],
    "play": [
      "Advanced Training Lab",
      "Bruce’s Shark World",
      "DuckTales World Showcase Adventure",
      "Journey of Water",
      "Kidcot Fun Stops",
      "Project Tomorrow"
    ],
    "princess": [
      "Anna and Elsa",
      "Belle",
      "Aurora",
      "Jasmine",
      "Mulan",
      "Snow White",
      "Frozen Ever After",
      "Beauty and the Beast Sing-Along"
    ],
    "pixar": [
      "The Seas with Nemo & Friends",
      "Turtle Talk With Crush",
      "Remy’s Ratatouille Adventure",
      "Disney and Pixar Short Film Festival"
    ],
    "starwars": [],
    "culture": [
      "Mexico",
      "Norway",
      "China",
      "Germany",
      "Italy",
      "United States",
      "Japan",
      "Morocco",
      "France",
      "United Kingdom",
      "Canada"
    ],
    "videos": [
      {
        "id": "bT1gyw07k0w",
        "title": "EPCOT | Best Rides and Things to Do With a Toddler"
      },
      {
        "id": "rK5cnpniIBc",
        "title": "Best Food in EPCOT"
      },
      {
        "id": "K3UfGEE23ko",
        "title": "How Many Characters Can You See At EPCOT Without a Plan?"
      },
      {
        "id": "0DU9q5XqpMg",
        "title": "Our First Time at EPCOT with our Baby & Toddler"
      }
    ],
    "articles": [
      {
        "slug": "epcot-with-a-toddler-best-rides-and-things-to-do",
        "title": "EPCOT With a Toddler: The Best Rides, Play Spaces and Things to Do",
        "image": "https://i.ytimg.com/vi/bT1gyw07k0w/hqdefault.jpg"
      },
      {
        "slug": "3-day-disney-world-itinerary-with-young-kids",
        "title": "3-Day Disney World Itinerary With Young Kids: Two Magic Kingdom Days and EPCOT",
        "image": "/images/portfolio/magic-moment-disney-castle.webp"
      },
      {
        "slug": "which-is-the-best-disney-world-park",
        "title": "Which is the Best Disney World Park?",
        "image": "/images/posts/brian-mcgowan-upqitozyoo0-unsplash.webp"
      },
      {
        "slug": "genius-tips-for-taking-toddlers-to-disney-world",
        "title": "Genius Tips for Taking Toddlers to Disney World: What We Wish We Knew",
        "image": "https://i.ytimg.com/vi/eZtr1CoOxOI/hqdefault.jpg"
      }
    ]
  },
  {
    "slug": "hollywood-studios",
    "name": "Hollywood Studios",
    "blurb": "Big thrills, Star Wars, Toy Story and spectacular stage shows.",
    "hero": "sumc0PPscoY",
    "dining": 31,
    "shopping": 25,
    "animals": [],
    "thrills": [
      {
        "name": "Slinky Dog Dash",
        "height": 38
      },
      {
        "name": "Rock ’n’ Roller Coaster Starring the Muppets",
        "height": 48
      },
      {
        "name": "The Twilight Zone Tower of Terror",
        "height": 40
      },
      {
        "name": "Star Tours",
        "height": 40
      },
      {
        "name": "Star Wars: Rise of the Resistance",
        "height": 40
      },
      {
        "name": "Millennium Falcon: Smugglers Run",
        "height": 38
      }
    ],
    "shows": [
      "Beauty and the Beast Live on Stage",
      "Disney Jr. Mickey Mouse Clubhouse Live",
      "Disney Movie Magic",
      "Disney Villains: Unfairly Ever After",
      "Fantasmic!",
      "Frozen Sing-Along Celebration",
      "Indiana Jones Epic Stunt Spectacular",
      "The Little Mermaid – A Musical Adventure",
      "Once Upon a Studio Theater",
      "Vacation Fun",
      "Wonderful World of Animation"
    ],
    "characters": [
      "Darth Vader",
      "Ariel",
      "Disney Stars at Red Carpet Dreams",
      "Edna Mode",
      "Joy",
      "Olaf",
      "Pixar Pals",
      "Toy Story Land toys"
    ],
    "gentle": [
      "Toy Story Mania!",
      "Mickey & Minnie’s Runaway Railway"
    ],
    "play": [
      "The Magic of Disney Animation",
      "Olaf Draws"
    ],
    "princess": [
      "Ariel",
      "Beauty and the Beast Live on Stage",
      "Frozen Sing-Along Celebration",
      "The Little Mermaid – A Musical Adventure"
    ],
    "pixar": [
      "Slinky Dog Dash",
      "Alien Swirling Saucers",
      "Toy Story Mania!",
      "Toy Story Land toys",
      "Pixar Pals",
      "Joy",
      "Edna Mode"
    ],
    "starwars": [
      "Star Tours",
      "Rise of the Resistance",
      "Millennium Falcon: Smugglers Run",
      "Darth Vader"
    ],
    "culture": [],
    "videos": [
      {
        "id": "sumc0PPscoY",
        "title": "Hollywood Studios with a Toddler | Best and Worst Rides & Attractions"
      },
      {
        "id": "GVY3Vj7ejdY",
        "title": "What it's REALLY like to take your children to Disney World | Hollywood Studios"
      },
      {
        "id": "3y6YK1qBO9M",
        "title": "What’s New At Hollywood Studios?"
      },
      {
        "id": "JbadF3588t8",
        "title": "Disney Food Challenge at Hollywood Studios"
      }
    ],
    "articles": [
      {
        "slug": "which-is-the-best-disney-world-park",
        "title": "Which is the Best Disney World Park?",
        "image": "/images/posts/brian-mcgowan-upqitozyoo0-unsplash.webp"
      },
      {
        "slug": "genius-tips-for-taking-toddlers-to-disney-world",
        "title": "Genius Tips for Taking Toddlers to Disney World: What We Wish We Knew",
        "image": "https://i.ytimg.com/vi/eZtr1CoOxOI/hqdefault.jpg"
      },
      {
        "slug": "is-lightning-lane-worth-it-with-toddlers-at-disney-world",
        "title": "Is Lightning Lane Worth It With Toddlers at Disney World? Our Honest Take",
        "image": "https://i.ytimg.com/vi/FInY2KO5ogE/hqdefault.jpg"
      }
    ]
  },
  {
    "slug": "animal-kingdom",
    "name": "Animal Kingdom",
    "blurb": "Animals, nature trails, unforgettable shows and adventurous rides.",
    "hero": "HYxZsuz5OKA",
    "dining": 28,
    "shopping": 14,
    "animals": [
      "Animal Care at Conservation Station",
      "Winged Encounters",
      "Discovery Island Trails",
      "Gorilla Falls Exploration Trail",
      "Kilimanjaro Safaris",
      "Maharajah Jungle Trek",
      "Oasis Exhibits",
      "Feathered Friends in Flight!"
    ],
    "thrills": [
      {
        "name": "Avatar Flight of Passage",
        "height": 44
      },
      {
        "name": "Expedition Everest",
        "height": 44
      },
      {
        "name": "Kali River Rapids",
        "height": 38
      }
    ],
    "shows": [
      "Feathered Friends in Flight!",
      "Festival of the Lion King",
      "Finding Nemo: The Big Blue… and Beyond!",
      "Zootopia: Better Zoogether!",
      "Tree of Life Awakenings",
      "Winged Encounters"
    ],
    "characters": [
      "Kevin",
      "Adventurers Outpost",
      "Moana",
      "Zoogether Gathering Spot"
    ],
    "gentle": [
      "Kilimanjaro Safaris",
      "Na’vi River Journey",
      "Wildlife Express Train"
    ],
    "play": [
      "Bluey’s Wild World",
      "Jumping Junction",
      "Wilderness Explorers"
    ],
    "princess": [
      "Moana"
    ],
    "pixar": [
      "Finding Nemo: The Big Blue… and Beyond!"
    ],
    "starwars": [],
    "culture": [
      "Africa",
      "Asia"
    ],
    "videos": [
      {
        "id": "HYxZsuz5OKA",
        "title": "Best Things to do with a Toddler at Animal Kingdom"
      },
      {
        "id": "Yo_rimWpa8M",
        "title": "Our First Time at Animal Kingdom with a Baby & Toddler"
      },
      {
        "id": "QedXWF1WyAA",
        "title": "Animal Kingdom’s Best Kid-Friendly Challenge (and It’s Totally Free!)"
      },
      {
        "id": "1jwJpuqiEcE",
        "title": "A Typical Day at Animal Kingdom"
      }
    ],
    "articles": [
      {
        "slug": "animal-kingdom-with-a-toddler-best-things-to-do",
        "title": "Best Things to Do at Animal Kingdom With a Toddler: Our Family’s Guide",
        "image": "https://i.ytimg.com/vi/HYxZsuz5OKA/hqdefault.jpg"
      },
      {
        "slug": "which-is-the-best-disney-world-park",
        "title": "Which is the Best Disney World Park?",
        "image": "/images/posts/brian-mcgowan-upqitozyoo0-unsplash.webp"
      },
      {
        "slug": "genius-tips-for-taking-toddlers-to-disney-world",
        "title": "Genius Tips for Taking Toddlers to Disney World: What We Wish We Knew",
        "image": "https://i.ytimg.com/vi/eZtr1CoOxOI/hqdefault.jpg"
      }
    ]
  }
];
export const disneyInterests = [
 ["animals","🐾","Animals & wildlife"],["thrills","🎢","Thrill rides"],["shows","🎭","Shows, parades & films"],
 ["characters","✨","Character meet & greets"],["dining","🍽️","Food & dining"],["shopping","🛍️","Shopping"],
 ["gentle","🎠","Gentle rides"],["play","🧩","Free play & hands-on fun"],["princess","👑","Princesses"],
 ["pixar","🧸","Toy Story & Pixar"],["starwars","🌌","Star Wars"],["culture","🌍","World cultures"],["walking","👟","Less walking & compact parks"],["budget","💵","Lower ticket cost"]
] as const;
export type DisneyInterest=typeof disneyInterests[number][0];
export type DisneyChild={age:number;height?:number};
export type DisneyMatchPark=typeof disneyMatchParks[number];
// Normalize each interest against the largest documented count, preventing large parks or categories from dominating. Age fit is a modest
// bonus so adults' selected interests still matter. Free play is a separate
// bonus, greatest for toddlers and preschoolers, decreasing as children age.
export function normalizedInterestPoints(count:number,bestCount:number,priority=false){return Math.round(20*count/Math.max(1,bestCount))*(priority?2:1);}
export function scoreDisneyParks(selected:DisneyInterest[], children:DisneyChild[],priority?:DisneyInterest|"") {
 const eligible=(park:DisneyMatchPark,child:DisneyChild)=>park.thrills.filter(ride=>!child.height||child.height>=ride.height).length;
 const ageFit=(park:DisneyMatchPark,child:DisneyChild)=>child.age<6?park.gentle.length:child.age<13?park.gentle.length+eligible(park,child):eligible(park,child);
 const playWeight=(age:number)=>age<6?5:age<10?3:age<13?1:0;
 const maxPlay=Math.max(1,...disneyMatchParks.map(p=>p.play.length));
 const countFor=(park:DisneyMatchPark,key:DisneyInterest)=>key==="walking"?walkingEase(park.slug):key==="budget"?0:key==="dining"||key==="shopping"?park[key]:park[key].length;
 const now=Date.now(),quotes=new Map(disneyMatchParks.map(p=>[p.slug,comparableAdmission(p.slug,now)]));
 const lowest=Math.min(...[...quotes.values()].flatMap(q=>q?[q.amount]:[]));
 const categoryBest=new Map(selected.map(key=>[key,Math.max(1,...disneyMatchParks.map(p=>countFor(p,key)))]));
 const average=(f:(child:DisneyChild)=>number)=>children.length?Math.round(children.reduce((sum,child)=>sum+f(child),0)/children.length):0;
 return disneyMatchParks.map(park=>{
  const counts=selected.map(key=>{const count=countFor(park,key),best=key==="walking"?4:categoryBest.get(key)??1,price=quotes.get(park.slug)?.amount;return {key,count,points:key==="budget"?affordabilityPoints(price,lowest,key===priority):normalizedInterestPoints(count,best,key===priority),detail:key==="budget"?price?estimateLabel(price):"No current comparable price":key==="walking"?walkingLabel(park.slug):count+" listed"};});
  const ageEligible=selected.length===0||counts.some(c=>c.points>0);
  const agePoints=ageEligible?average(child=>6*ageFit(park,child)/Math.max(1,...disneyMatchParks.map(p=>ageFit(p,child)))):0;
  const playPoints=ageEligible?average(child=>playWeight(child.age)*park.play.length/maxPlay):0;
  const walkPoints=ageEligible?average(child=>walkingAgePoints(park.slug,child.age)):0;
  return {park,counts,agePoints,playPoints,walkPoints,ageDetails:children.map(child=>({age:child.age,count:ageFit(park,child),heightProvided:child.height!==undefined})),price:quotes.get(park.slug),total:counts.reduce((sum,c)=>sum+c.points,0)+agePoints+playPoints+walkPoints};
 }).sort((a,b)=>b.total-a.total);
}
