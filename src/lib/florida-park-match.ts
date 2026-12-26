import {walkingEase,walkingLabel,walkingAgePoints,comparableAdmission,estimateLabel,affordabilityPoints} from "@/lib/park-match-preferences";
// Florida park planning inventory: named, operator-documented experiences as of Dec 26, 2026.
import {disneyInterests,normalizedInterestPoints,type DisneyChild} from "@/lib/disney-park-match";
export const floridaInterests=[...disneyInterests,["potter","⚡","Harry Potter"],["nintendo","🎮","Super Nintendo"],["lego","🧱","LEGO building"],["preschool","🧸","Preschool favorites"],["water","💦","Water rides & splash play"]] as const;
export type FloridaInterest=typeof floridaInterests[number][0];
export type FloridaMatchPark={slug:string;pricingSlug:string;name:string;region:string;kind:"theme"|"water"|"animal";blurb:string;dining:number;shopping:number;animals:string[];thrills:{name:string;height:number|null}[];shows:string[];characters:string[];gentle:string[];play:string[];princess:string[];pixar:string[];starwars:string[];culture:string[];potter:string[];nintendo:string[];lego:string[];preschool:string[];water:string[];sources:string[];videos:{id:string;title:string}[];articles:{slug:string;title:string;image?:string}[];hero:string;relatedMedia:boolean};
export const floridaMatchParks:FloridaMatchPark[]=[
  {
    "slug": "magic-kingdom",
    "name": "Magic Kingdom",
    "blurb": "Classic Disney magic, gentle rides, characters and plenty of little-kid favorites.",
    "hero": "https://i.ytimg.com/vi/qLzfJ69i-Iw/hqdefault.jpg",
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
    ],
    "pricingSlug": "magic-kingdom",
    "region": "Lake Buena Vista",
    "kind": "theme",
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Dumbo",
      "The Many Adventures of Winnie the Pooh",
      "Casey Jr. Splash ’N’ Soak",
      "Peter Pan’s Flight",
      "Under the Sea"
    ],
    "water": [
      "Casey Jr. Splash ’N’ Soak",
      "Tiana’s Bayou Adventure"
    ],
    "sources": [
      "https://disneyworld.disney.go.com/attractions/magic-kingdom/",
      "https://disneyworld.disney.go.com/dining/magic-kingdom/",
      "https://disneyworld.disney.go.com/shops/magic-kingdom/",
      "https://disneyworld.disney.go.com/faq/parks/height-requirements/"
    ],
    "relatedMedia": false
  },
  {
    "slug": "epcot",
    "name": "EPCOT",
    "blurb": "Explore the world, try new foods, meet princesses and discover hands-on experiences.",
    "hero": "/images/parks/epcot-park-match.jpg",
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
    ],
    "pricingSlug": "epcot",
    "region": "Lake Buena Vista",
    "kind": "theme",
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "The Seas with Nemo & Friends",
      "Journey of Water",
      "Turtle Talk With Crush"
    ],
    "water": [
      "Journey of Water"
    ],
    "sources": [
      "https://disneyworld.disney.go.com/attractions/epcot/",
      "https://disneyworld.disney.go.com/dining/epcot/",
      "https://disneyworld.disney.go.com/shops/epcot/",
      "https://disneyworld.disney.go.com/faq/parks/height-requirements/"
    ],
    "relatedMedia": false
  },
  {
    "slug": "hollywood-studios",
    "name": "Hollywood Studios",
    "blurb": "Big thrills, Star Wars, Toy Story and spectacular stage shows.",
    "hero": "https://i.ytimg.com/vi/sumc0PPscoY/hqdefault.jpg",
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
    ],
    "pricingSlug": "hollywood-studios",
    "region": "Lake Buena Vista",
    "kind": "theme",
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Disney Jr. Mickey Mouse Clubhouse Live",
      "Toy Story Mania!",
      "Olaf"
    ],
    "water": [],
    "sources": [
      "https://disneyworld.disney.go.com/attractions/hollywood-studios/",
      "https://disneyworld.disney.go.com/dining/hollywood-studios/",
      "https://disneyworld.disney.go.com/shops/hollywood-studios/",
      "https://disneyworld.disney.go.com/faq/parks/height-requirements/"
    ],
    "relatedMedia": true
  },
  {
    "slug": "animal-kingdom",
    "name": "Animal Kingdom",
    "blurb": "Animals, nature trails, unforgettable shows and adventurous rides.",
    "hero": "https://i.ytimg.com/vi/HYxZsuz5OKA/hqdefault.jpg",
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
    ],
    "pricingSlug": "animal-kingdom",
    "region": "Lake Buena Vista",
    "kind": "theme",
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Bluey’s Wild World",
      "Jumping Junction",
      "Finding Nemo: The Big Blue"
    ],
    "water": [
      "Kali River Rapids"
    ],
    "sources": [
      "https://disneyworld.disney.go.com/attractions/animal-kingdom/",
      "https://disneyworld.disney.go.com/dining/animal-kingdom/",
      "https://disneyworld.disney.go.com/shops/animal-kingdom/",
      "https://disneyworld.disney.go.com/faq/parks/height-requirements/"
    ],
    "relatedMedia": false
  },
  {
    "slug": "universal-studios-florida",
    "name": "Universal Studios Florida",
    "pricingSlug": "universal-studios-florida",
    "region": "Orlando",
    "kind": "theme",
    "blurb": "Movie worlds, DreamWorks playgrounds, Minions and spectacular live entertainment.",
    "dining": 26,
    "shopping": 25,
    "animals": [
      "Animal Actors on Location!"
    ],
    "thrills": [
      {
        "name": "Revenge of the Mummy",
        "height": 48
      },
      {
        "name": "TRANSFORMERS",
        "height": 40
      },
      {
        "name": "Race Through New York",
        "height": 40
      },
      {
        "name": "Fast & Furious – Supercharged",
        "height": 40
      },
      {
        "name": "Escape from Gringotts",
        "height": 42
      },
      {
        "name": "MEN IN BLACK Alien Attack",
        "height": 42
      },
      {
        "name": "The Simpsons Ride",
        "height": 40
      }
    ],
    "shows": [
      "The Blues Brothers",
      "¡Vamos! Báilalo",
      "Beat Builders",
      "The Tales of Beedle the Bard",
      "Celestina Warbeck and the Banshees",
      "DreamWorks Imagination Celebration",
      "Po Live!",
      "CineSational",
      "Animal Actors on Location!",
      "Universal Mega Movie Parade",
      "Marilyn and the Diamond Bellas",
      "Horror Make-Up Show",
      "The Bourne Stuntacular"
    ],
    "characters": [
      "Illumination Theater",
      "Meet the Transformers",
      "DreamWorks Character Zone",
      "Shrek’s Swamp Meet",
      "Meet SpongeBob and Friends",
      "Character Party Zone",
      "Hollywood Character Zone",
      "Knight Bus"
    ],
    "gentle": [
      "Villain-Con Minion Blast",
      "Minion Mayhem",
      "Kang & Kodos’ Twirl ’n’ Hurl",
      "Trolls Trollercoaster",
      "E.T. Adventure"
    ],
    "play": [
      "King Harold’s Swamp Symphony",
      "Mama Luna Feline Fiesta",
      "Poppy’s Playground",
      "Po’s Kung Fu Training Camp",
      "Shrek’s Swamp for Little Ogres"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [
      "Escape from Gringotts",
      "Knight Bus",
      "Ollivanders",
      "Gringotts Money Exchange",
      "The Tales of Beedle the Bard",
      "Celestina Warbeck",
      "Diagon Alley"
    ],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Minion Mayhem",
      "Poppy’s Playground",
      "Shrek’s Swamp for Little Ogres",
      "DreamWorks Character Zone",
      "Po Live!",
      "DreamWorks Imagination Celebration"
    ],
    "water": [],
    "sources": [
      "https://www.universalorlando.com/contentdata/uor/en/us/files/Documents/universal-studios-florida-park-map_EN.pdf",
      "https://www.universalorlando.com/web/en/us/plan-your-visit/hours-information/package-pick-up",
      "https://www.universalorlando.com/web/en/us/theme-parks/universal-studios-florida"
    ],
    "videos": [
      {
        "id": "fJvte9U7pd4",
        "title": "Universal’s Islands of Adventure with a Preschooler, Toddler, or Small Child"
      }
    ],
    "articles": [
      {
        "slug": "visiting-universal-studios-with-disabilities",
        "title": "A Quick Guide for Visiting Universal Studios With Disabilities",
        "image": "/images/posts/2022-10-21-17.23.54.webp"
      },
      {
        "slug": "what-can-you-do-in-orlando-besides-theme-parks",
        "title": "What Can You Do In Orlando Besides Theme Parks?",
        "image": "/images/posts/things-to-do-other-than-theme-parks.webp"
      }
    ],
    "hero": "",
    "relatedMedia": true
  },
  {
    "slug": "islands-of-adventure",
    "name": "Universal Islands of Adventure",
    "pricingSlug": "islands-of-adventure",
    "region": "Orlando",
    "kind": "theme",
    "blurb": "Marvel heroes, Jurassic Park, Harry Potter’s Hogsmeade and Seuss Landing.",
    "dining": 22,
    "shopping": 24,
    "animals": [],
    "thrills": [
      {
        "name": "Incredible Hulk Coaster",
        "height": 54
      },
      {
        "name": "Doctor Doom’s Fearfall",
        "height": 52
      },
      {
        "name": "Amazing Adventures of Spider-Man",
        "height": 40
      },
      {
        "name": "Popeye & Bluto’s Bilge-Rat Barges",
        "height": 42
      },
      {
        "name": "Dudley Do-Right’s Ripsaw Falls",
        "height": 44
      },
      {
        "name": "Skull Island: Reign of Kong",
        "height": 36
      },
      {
        "name": "Jurassic Park River Adventure",
        "height": 42
      },
      {
        "name": "VelociCoaster",
        "height": 51
      },
      {
        "name": "Harry Potter and the Forbidden Journey",
        "height": 48
      },
      {
        "name": "Hagrid’s Motorbike Adventure",
        "height": 48
      }
    ],
    "shows": [
      "Frog Choir",
      "Triwizard Spirit Rally",
      "Oh! The Stories You’ll Hear!",
      "Ollivanders wand experience"
    ],
    "characters": [
      "Meet the Marvel Super Heroes",
      "Classic Comic Strip Characters",
      "Raptor Encounter",
      "Dr. Seuss Character Zone"
    ],
    "gentle": [
      "Storm Force Accelatron",
      "Pteranodon Flyers",
      "Flight of the Hippogriff",
      "High in the Sky Seuss Trolley",
      "Caro-Seuss-el",
      "One Fish Two Fish Red Fish Blue Fish",
      "Cat in the Hat"
    ],
    "play": [
      "Me Ship, The Olive",
      "Camp Jurassic",
      "Jurassic Park Discovery Center",
      "If I Ran The Zoo"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [
      "Forbidden Journey",
      "Hagrid’s Motorbike Adventure",
      "Flight of the Hippogriff",
      "Hogsmeade",
      "Frog Choir",
      "Triwizard Spirit Rally",
      "Ollivanders"
    ],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Caro-Seuss-el",
      "One Fish Two Fish",
      "Cat in the Hat",
      "If I Ran The Zoo",
      "Dr. Seuss Character Zone"
    ],
    "water": [
      "Popeye & Bluto’s Bilge-Rat Barges",
      "Dudley Do-Right’s Ripsaw Falls",
      "Jurassic Park River Adventure",
      "Me Ship, The Olive"
    ],
    "sources": [
      "https://www.universalorlando.com/webdata/k2/en/us/files/Documents/islands-of-adventure-park-map-english.pdf",
      "https://www.universalorlando.com/web/en/us/plan-your-visit/hours-information/package-pick-up",
      "https://www.universalorlando.com/web/en/us/theme-parks/islands-of-adventure"
    ],
    "videos": [
      {
        "id": "fJvte9U7pd4",
        "title": "Universal’s Islands of Adventure with a Preschooler, Toddler, or Small Child"
      }
    ],
    "articles": [
      {
        "slug": "visiting-universal-studios-with-disabilities",
        "title": "A Quick Guide for Visiting Universal Studios With Disabilities",
        "image": "/images/posts/2022-10-21-17.23.54.webp"
      }
    ],
    "hero": "https://i.ytimg.com/vi/fJvte9U7pd4/hqdefault.jpg",
    "relatedMedia": false
  },
  {
    "slug": "epic-universe",
    "name": "Universal Epic Universe",
    "pricingSlug": "epic-universe",
    "region": "Orlando",
    "kind": "theme",
    "blurb": "Five immersive worlds, from Super Nintendo World to Isle of Berk and wizarding Paris.",
    "dining": 28,
    "shopping": 19,
    "animals": [],
    "thrills": [
      {
        "name": "Stardust Racers",
        "height": 48
      },
      {
        "name": "Mario Kart Bowser’s Challenge",
        "height": 40
      },
      {
        "name": "Mine-Cart Madness",
        "height": 40
      },
      {
        "name": "Monsters Unchained",
        "height": 48
      },
      {
        "name": "Curse of the Werewolf",
        "height": 40
      },
      {
        "name": "Harry Potter and the Battle at the Ministry",
        "height": 40
      },
      {
        "name": "Hiccup’s Wing Gliders",
        "height": 40
      },
      {
        "name": "Dragon Racer’s Rally",
        "height": 48
      }
    ],
    "shows": [
      "Le Cirque Arcanus",
      "The Untrainable Dragon"
    ],
    "characters": [
      "Mario & Luigi",
      "Princess Peach",
      "Toad",
      "Donkey Kong",
      "Dark Universe characters",
      "Toothless and Friends"
    ],
    "gentle": [
      "Constellation Carousel",
      "Yoshi’s Adventure",
      "Fyre Drill"
    ],
    "play": [
      "Astronomica",
      "Viking Training Camp"
    ],
    "princess": [
      "Princess Peach"
    ],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [
      "Battle at the Ministry",
      "Le Cirque Arcanus",
      "Ministry of Magic",
      "Cosme Acajor Baguettes Magique"
    ],
    "nintendo": [
      "Mario Kart",
      "Mine-Cart Madness",
      "Yoshi’s Adventure",
      "Mario & Luigi",
      "Princess Peach",
      "Toad",
      "Donkey Kong",
      "Super Nintendo World"
    ],
    "lego": [],
    "preschool": [],
    "water": [
      "Astronomica",
      "Fyre Drill"
    ],
    "sources": [
      "https://www.universalorlando.com/contentdata/uor/en/us/files/Documents/Universal-Epic-Universe-Park-Directory-Map-ENG-RGB_508.pdf",
      "https://www.universalorlando.com/web/en/us/plan-your-visit/hours-information/package-pick-up",
      "https://www.universalorlando.com/web/en/us/theme-parks/epic-universe"
    ],
    "videos": [
      {
        "id": "fJvte9U7pd4",
        "title": "Universal’s Islands of Adventure with a Preschooler, Toddler, or Small Child"
      }
    ],
    "articles": [
      {
        "slug": "visiting-universal-studios-with-disabilities",
        "title": "A Quick Guide for Visiting Universal Studios With Disabilities",
        "image": "/images/posts/2022-10-21-17.23.54.webp"
      }
    ],
    "hero": "",
    "relatedMedia": true
  },
  {
    "slug": "seaworld-orlando",
    "name": "SeaWorld Orlando",
    "pricingSlug": "seaworld-orlando",
    "region": "Orlando",
    "kind": "theme",
    "blurb": "Marine life, animal presentations, Sesame Street fun and Orlando’s coaster lineup.",
    "dining": 14,
    "shopping": 19,
    "animals": [
      "Dolphin Nursery",
      "Dolphin Cove",
      "Manta Aquarium",
      "Shark Encounter",
      "Shark Shallows",
      "Stingray Lagoon",
      "Pacific Point Preserve",
      "Antarctica penguin habitat",
      "Expedition Odyssey animal habitat",
      "Manatee rehabilitation area",
      "Orca Encounter",
      "Dolphin Adventures",
      "Flipper’s Facts & Fun"
    ],
    "thrills": [
      {
        "name": "Mako",
        "height": 54
      },
      {
        "name": "Manta",
        "height": 54
      },
      {
        "name": "Kraken",
        "height": 54
      },
      {
        "name": "Ice Breaker",
        "height": 48
      },
      {
        "name": "Pipeline",
        "height": 54
      },
      {
        "name": "Infinity Falls",
        "height": 42
      },
      {
        "name": "Journey to Atlantis",
        "height": 42
      },
      {
        "name": "Penguin Trek",
        "height": 42
      },
      {
        "name": "Expedition Odyssey Fire & Ice",
        "height": 39
      }
    ],
    "shows": [
      "Orca Encounter",
      "Dolphin Adventures",
      "Flipper’s Facts & Fun",
      "Sesame Street Party Parade"
    ],
    "characters": [
      "Sesame Street character meet and greets"
    ],
    "gentle": [
      "Sunny Day Carousel",
      "Abby’s Flower Tower",
      "Big Bird’s Twirl ’n’ Whirl",
      "Elmo’s Choo Choo Train",
      "Cookie Drop",
      "Slimey’s Slider",
      "Super Grover’s Box Car Derby"
    ],
    "play": [
      "Rubber Duckie Water Works",
      "Sesame Street interactive neighborhood"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Sesame Street character greetings",
      "Sesame Street Party Parade",
      "Sunny Day Carousel",
      "Elmo’s Choo Choo Train",
      "Rubber Duckie Water Works",
      "Abby’s Flower Tower"
    ],
    "water": [
      "Journey to Atlantis",
      "Infinity Falls",
      "Rubber Duckie Water Works"
    ],
    "sources": [
      "https://seaworld.com/orlando/rides/",
      "https://seaworld.com/orlando/shows/",
      "https://seaworld.com/orlando/dining/",
      "https://seaworld.com/orlando/shopping/",
      "https://seaworld.com/orlando/sesame-street/attractions/",
      "https://seaworld.com/orlando/animal-experiences/stingray-lagoon/",
      "https://seaworld.com/orlando/animal-experiences/expedition-odyssey-animal-habitat/"
    ],
    "videos": [
      {
        "id": "lfSXpKXYph8",
        "title": "Genius Tips for Visiting SeaWorld Orlando, Florida"
      },
      {
        "id": "WFNO9eLgYik",
        "title": "SeaWorld with a Toddler | Orlando, Florida"
      },
      {
        "id": "cVvzYZvf2Lg",
        "title": "What is there to do at SeaWorld in Orlando?"
      },
      {
        "id": "28q4zwifsZ8",
        "title": "A Typical Day at SeaWorld with Small Kids"
      }
    ],
    "articles": [
      {
        "slug": "how-to-do-seaworld-orlando-in-one-day",
        "title": "How to Do SeaWorld Orlando in One Day: Our Family’s Show-First Itinerary",
        "image": "/images/portfolio/seaworld-festival-orca.jpg"
      },
      {
        "slug": "seaworld-orlando-with-a-toddler-best-things-to-do",
        "title": "SeaWorld Orlando With a Toddler: Animals, Rides and Our Best Tips",
        "image": "https://i.ytimg.com/vi/WFNO9eLgYik/hqdefault.jpg"
      },
      {
        "slug": "read-this-before-going-to-seaworld",
        "title": "What We Wish We Had Known Before Going to SeaWorld",
        "image": "/images/posts/pexels-soly-moses-9355603.webp"
      },
      {
        "slug": "ultimate-guide-to-seaworld-pricing-aquatica",
        "title": "Ultimate Pricing Guide To SeaWorld, Aquatica, and Discovery Cove",
        "image": "/images/posts/seaworld-pricing-guide.webp"
      }
    ],
    "hero": "https://i.ytimg.com/vi/lfSXpKXYph8/hqdefault.jpg",
    "relatedMedia": false
  },
  {
    "slug": "busch-gardens-tampa",
    "name": "Busch Gardens Tampa Bay",
    "pricingSlug": "busch-gardens-tampa",
    "region": "Tampa",
    "kind": "theme",
    "blurb": "Big coasters, expansive animal habitats and Sesame Street and Wild Oasis play areas.",
    "dining": 16,
    "shopping": 16,
    "animals": [
      "Serengeti Plain",
      "Gorilla & Chimpanzee habitat",
      "Kangaloom",
      "Lory Landing",
      "Tiger and Orangutan habitats",
      "Asian elephants",
      "Animal Care Center",
      "Animal Connections",
      "Penguin Point",
      "Hippo and Meerkat habitats",
      "Cheetah Run",
      "Lion & Hyena Ridge",
      "Habitat Hideaway",
      "Serengeti Express Train"
    ],
    "thrills": [
      {
        "name": "Iron Gwazi",
        "height": 48
      },
      {
        "name": "SheiKra",
        "height": 54
      },
      {
        "name": "Montu",
        "height": 54
      },
      {
        "name": "Kumba",
        "height": 54
      },
      {
        "name": "Tigris",
        "height": 54
      },
      {
        "name": "Cheetah Hunt",
        "height": 48
      },
      {
        "name": "Cobra’s Curse",
        "height": 42
      },
      {
        "name": "Phoenix Rising",
        "height": 42
      },
      {
        "name": "Falcon’s Fury",
        "height": 54
      },
      {
        "name": "Serengeti Flyer",
        "height": 48
      },
      {
        "name": "Congo River Rapids",
        "height": 42
      },
      {
        "name": "Stanley Falls Flume",
        "height": 46
      },
      {
        "name": "Treetop Drop",
        "height": 38
      }
    ],
    "shows": [
      "Animal Tales",
      "Storytime at Sesame Street",
      "Happy Happenings",
      "Rhythm of Nature"
    ],
    "characters": [
      "Sesame Street character greetings"
    ],
    "gentle": [
      "Elmo’s Safari Go-Round",
      "Count’s Zambezi Rally",
      "Big Bird’s Whirly Birdie",
      "Snuffy’s Elephant Romp",
      "Grover’s Plane",
      "Air Grover",
      "Rosita’s Djembe Fly-Away",
      "Sesame Street Hippos of the Nile",
      "Classic Carousel",
      "Serengeti Express"
    ],
    "play": [
      "Canopy Climb",
      "Enchanted Falls",
      "Elmo’s Treehouse Trek",
      "Cookie Monster Cloud Bounce",
      "Bert & Ernie’s Water Adventure"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Sesame Street character greetings",
      "Elmo’s Safari Go-Round",
      "Big Bird’s Whirly Birdie",
      "Elmo’s Treehouse Trek",
      "Cookie Monster Cloud Bounce",
      "Bert & Ernie’s Water Adventure",
      "Enchanted Falls"
    ],
    "water": [
      "Congo River Rapids",
      "Stanley Falls Flume",
      "Enchanted Falls",
      "Bert & Ernie’s Water Adventure"
    ],
    "sources": [
      "https://buschgardens.com/tampa/rides/",
      "https://buschgardens.com/tampa/shopping/",
      "https://buschgardens.com/tampa/dining/",
      "https://buschgardens.com/tampa/kid-friendly/wild-oasis/",
      "https://buschgardens.com/tampa/kid-friendly/sesame-street-safari-of-fun/",
      "https://buschgardens.com/tampa/zoo/animals/",
      "https://buschgardens.com/tampa/shows/"
    ],
    "videos": [
      {
        "id": "CTJDEay-13M",
        "title": "Genius Tips for Visiting Busch Gardens Tampa Bay!"
      },
      {
        "id": "MAnbuHIQFKw",
        "title": "Busch Gardens with a Toddler | Tampa Bay, Florida"
      },
      {
        "id": "9eMJevyqnDo",
        "title": "How much can you do in ONE DAY at Busch Gardens?"
      },
      {
        "id": "qp6sqclVhJc",
        "title": "Riding and Ranking Every Roller Coaster at Busch Gardens Tampa Bay"
      }
    ],
    "articles": [
      {
        "slug": "visiting-busch-gardens-with-a-disability",
        "title": "A Quick Guide for Visiting Busch Gardens With a Disability",
        "image": "/images/posts/jesse-adair-sank_xon7hw-unsplash-1.webp"
      },
      {
        "slug": "ultimate-guide-to-seaworld-pricing-aquatica",
        "title": "Ultimate Pricing Guide To SeaWorld, Aquatica, and Discovery Cove",
        "image": "/images/posts/seaworld-pricing-guide.webp"
      }
    ],
    "hero": "https://i.ytimg.com/vi/CTJDEay-13M/hqdefault.jpg",
    "relatedMedia": false
  },
  {
    "slug": "legoland",
    "name": "LEGOLAND Florida",
    "pricingSlug": "legoland",
    "region": "Winter Haven",
    "kind": "theme",
    "blurb": "The LEGO world comes to life with family coasters, building stations, and creative play for children.",
    "dining": 14,
    "shopping": 6,
    "animals": [],
    "thrills": [
      {
        "name": "Galacticoaster",
        "height": 36
      },
      {
        "name": "Coastersaurus",
        "height": 42
      },
      {
        "name": "The Dragon",
        "height": 40
      },
      {
        "name": "Great LEGO Race",
        "height": 42
      },
      {
        "name": "Mia’s Riding Adventure",
        "height": 48
      },
      {
        "name": "Masters of Flight",
        "height": 40
      },
      {
        "name": "Unikitty’s Disco Drop",
        "height": 40
      },
      {
        "name": "Aquazone Wave Racers",
        "height": 40
      }
    ],
    "shows": [
      "LEGO City 4D: Officer in Pursuit",
      "LEGO DREAMZzz 4D: Z-Blob Rescue Rush",
      "LEGO Friends 4D Alien Invasion"
    ],
    "characters": [
      "LEGO Galaxy meet and greet",
      "Fun Town meet and greet",
      "LEGO NINJAGO meet and greet"
    ],
    "gentle": [
      "DUPLO Tractor",
      "DUPLO Train",
      "NINJAGO The Ride",
      "Grand Carousel",
      "Pirate River Quest",
      "Coast Guard Academy",
      "Jr Driving School",
      "Driving School",
      "Rescue Academy",
      "Lost Kingdom Adventure",
      "Safari Trek",
      "Royal Joust",
      "Merlin’s Challenge",
      "Beetle Bounce",
      "Technicycle",
      "Kid Power Towers"
    ],
    "play": [
      "Junior Astronaut Training Zone",
      "Benny’s Play Ship",
      "DUPLO Valley Schoolhouse",
      "DUPLO Splash & Play",
      "Heartlake Stepping Tones Fountain",
      "Imagination Zone",
      "LEGO Ferrari Build & Race",
      "NINJAGO World activities",
      "Pharaoh’s Revenge",
      "MINILAND USA",
      "Cypress Botanical Gardens"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [
      "Galacticoaster",
      "Junior Astronaut Training Zone",
      "Benny’s Play Ship",
      "Imagination Zone",
      "Ferrari Build & Race",
      "NINJAGO The Ride",
      "NINJAGO World",
      "MINILAND USA",
      "Coast Guard Academy",
      "Driving School",
      "Jr Driving School",
      "The Dragon",
      "Great LEGO Race",
      "DUPLO Valley Schoolhouse",
      "DUPLO Train",
      "DUPLO Tractor",
      "DUPLO Splash & Play",
      "The LEGOLAND Story"
    ],
    "preschool": [
      "DUPLO Schoolhouse",
      "DUPLO Tractor",
      "DUPLO Train",
      "DUPLO Splash & Play",
      "Junior Astronaut Training Zone",
      "Benny’s Play Ship",
      "Jr Driving School",
      "Grand Carousel",
      "Heartlake Fountain"
    ],
    "water": [
      "Aquazone Wave Racers",
      "DUPLO Splash & Play"
    ],
    "sources": [
      "https://www.legoland.com/florida/things-to-do/theme-park/rides-attractions/",
      "https://www.legoland.com/florida/things-to-do/theme-park/shows-activities/",
      "https://www.legoland.com/florida/things-to-do/theme-park/dining/",
      "https://www.legoland.com/florida/things-to-do/theme-park/shopping/"
    ],
    "videos": [
      {
        "id": "L6JmZ3zQg14",
        "title": "Genius Tips for Visiting Legoland Resort in Florida"
      },
      {
        "id": "mRU3fD9ubjw",
        "title": "Best Things to do with a Toddler | Legoland Florida"
      },
      {
        "id": "Cr4ltURPfLA",
        "title": "Typical Day at Legoland with Small Children"
      },
      {
        "id": "poy89it-DmY",
        "title": "Our Perfect Family Day at Legoland"
      }
    ],
    "articles": [
      {
        "slug": "genius-tips-for-visiting-legoland-florida-with-kids",
        "title": "8 Things We Wish We'd Known Before Visiting LEGOLAND Florida With Kids",
        "image": "https://i.ytimg.com/vi/L6JmZ3zQg14/hqdefault.jpg"
      },
      {
        "slug": "visiting-legoland-or-peppa-pig-theme-park-with-disabilities",
        "title": "A Quick Guide for Visiting Legoland or Peppa Pig Theme Park with Disabilities",
        "image": "/images/posts/2022-02-11-12.15.58.webp"
      },
      {
        "slug": "best-restaurants-near-legoland-florida",
        "title": "5 Family-Friendly Restaurants Near LEGOLAND Florida: Our Favorite Places to Eat",
        "image": "https://i.ytimg.com/vi/3fyROHYFSXI/hqdefault.jpg"
      }
    ],
    "hero": "https://i.ytimg.com/vi/L6JmZ3zQg14/hqdefault.jpg",
    "relatedMedia": false
  },
  {
    "slug": "peppa-pig",
    "name": "Peppa Pig Theme Park",
    "pricingSlug": "peppa-pig",
    "region": "Winter Haven",
    "kind": "theme",
    "blurb": "Designed just for preschoolers: a compact, easier-to-tour park with imaginative free play, gentle rides and Muddy Puddles.",
    "dining": 1,
    "shopping": 1,
    "animals": [],
    "thrills": [],
    "shows": [
      "Cinema",
      "Mr. Potato’s Showtime Arena"
    ],
    "characters": [
      "Peppa and friends at Showtime Arena",
      "Meet Baby Evie"
    ],
    "gentle": [
      "Daddy Pig’s Roller Coaster",
      "Grampy Rabbit’s Dinosaur Adventure",
      "Grandad Dog’s Pirate Boat Ride",
      "Mr. Bull’s High Striker",
      "Peppa Pig’s Balloon Ride"
    ],
    "play": [
      "Fun Fair",
      "George’s Fort",
      "Grandpa Pig’s Greenhouse",
      "Madame Gazelle’s Nature Trail",
      "Muddy Puddles Splash Pad",
      "Peppa’s Pedal Bike Tour and George’s Tricycle Trail",
      "Peppa Pig’s Treehouse",
      "Pirate Island Sand Play",
      "Rebecca Rabbit’s Playground"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [
      "Daddy Pig’s Roller Coaster",
      "Grampy Rabbit’s Dinosaur Adventure",
      "Grandad Dog’s Pirate Boat Ride",
      "Mr. Bull’s High Striker",
      "Peppa Pig’s Balloon Ride",
      "Fun Fair",
      "George’s Fort",
      "Grandpa Pig’s Greenhouse",
      "Nature Trail",
      "Muddy Puddles",
      "Pedal Bike and Tricycle Trail",
      "Treehouse",
      "Pirate Island Sand Play",
      "Rebecca Rabbit’s Playground",
      "Cinema",
      "Mr. Potato’s Showtime Arena",
      "Meet Baby Evie"
    ],
    "water": [
      "Muddy Puddles Splash Pad"
    ],
    "sources": [
      "https://www.peppapigthemepark.com/florida/things-to-do/theme-park/rides-attractions/",
      "https://www.peppapigthemepark.com/florida/things-to-do/theme-park/dining-experiences/",
      "https://www.peppapigthemepark.com/florida/things-to-do/theme-park/mr-fox-s-shop/",
      "https://www.peppapigthemepark.com/florida/our-company/blog/4-hour-itinerary-five-year-old/"
    ],
    "videos": [
      {
        "id": "U168ruPumuU",
        "title": "Peppa Pig Theme Park Florida Ultimate Tour | Everything You Need to Know"
      },
      {
        "id": "m8oUiQRNaEk",
        "title": "Perfect Day at Peppa Pig Theme Park"
      },
      {
        "id": "42AXYiGL7Hw",
        "title": "Genius Tips for Visiting Peppa Pig Theme Park"
      },
      {
        "id": "xU_TXRPDDxE",
        "title": "Why Vivian and Pierce Can't Get Enough of Peppa Pig Theme Park"
      }
    ],
    "articles": [
      {
        "slug": "peppa-pig-theme-park-with-a-preschooler",
        "title": "Peppa Pig Theme Park With a Preschooler: What Our First Visit Taught Us",
        "image": "https://i.ytimg.com/vi/U168ruPumuU/hqdefault.jpg"
      },
      {
        "slug": "visiting-legoland-or-peppa-pig-theme-park-with-disabilities",
        "title": "A Quick Guide for Visiting Legoland or Peppa Pig Theme Park with Disabilities",
        "image": "/images/posts/2022-02-11-12.15.58.webp"
      }
    ],
    "hero": "https://i.ytimg.com/vi/U168ruPumuU/hqdefault.jpg",
    "relatedMedia": false
  },
  {
    "slug": "fun-spot-orlando",
    "name": "Fun Spot America Orlando",
    "pricingSlug": "fun-spot",
    "region": "Orlando",
    "kind": "theme",
    "blurb": "Classic amusement rides, go-karts and a casual family day near International Drive.",
    "dining": 9,
    "shopping": 0,
    "animals": [
      "Gator Spot (check separate admission)"
    ],
    "thrills": [
      {
        "name": "White Lightning",
        "height": 46
      },
      {
        "name": "Freedom Flyer",
        "height": 38
      },
      {
        "name": "Firecracker",
        "height": null
      },
      {
        "name": "Rip Curl",
        "height": null
      },
      {
        "name": "Hang Time",
        "height": null
      },
      {
        "name": "Headrush 360",
        "height": null
      },
      {
        "name": "Scramblur",
        "height": null
      },
      {
        "name": "Thrasher go-karts",
        "height": null
      },
      {
        "name": "Quad Helix go-karts",
        "height": null
      },
      {
        "name": "Commander go-karts",
        "height": null
      },
      {
        "name": "Conquest go-karts",
        "height": null
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Ferris Wheel",
      "Carousel",
      "Bumper Kars",
      "Sea Serpent",
      "Happy Swing",
      "Tea Cups",
      "Super Trucks",
      "Kiddie Swings",
      "Bumper Boats",
      "Fun Slide"
    ],
    "play": [
      "Funhouse"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [
      "Bumper Boats"
    ],
    "sources": [
      "https://fun-spot.com/orlando/plan-your-visit/",
      "https://fun-spot.com/orlando-dining/",
      "https://fun-spot.com/orlando/gatorspot/"
    ],
    "videos": [
      {
        "id": "ngTR0MgVuls",
        "title": "Our First Time at Fun Spot America with a TODDLER | International Drive Orlando, Florida"
      },
      {
        "id": "hJ54dFjKo3M",
        "title": "Has our 6 year old outgrown Fun Spot?"
      }
    ],
    "articles": [
      {
        "slug": "what-can-you-do-in-orlando-besides-theme-parks",
        "title": "What Can You Do In Orlando Besides Theme Parks?",
        "image": "/images/posts/things-to-do-other-than-theme-parks.webp"
      }
    ],
    "hero": "/images/parks/fun-spot-park.webp",
    "relatedMedia": false
  },
  {
    "slug": "fun-spot-kissimmee",
    "name": "Fun Spot America Kissimmee",
    "pricingSlug": "fun-spot",
    "region": "Kissimmee",
    "kind": "theme",
    "blurb": "Go-karts, family amusement rides, and an Old Town outing.",
    "dining": 3,
    "shopping": 0,
    "animals": [],
    "thrills": [
      {
        "name": "Galaxy Spin",
        "height": null
      },
      {
        "name": "Screaming Eagles",
        "height": null
      },
      {
        "name": "Headrush 360",
        "height": null
      },
      {
        "name": "Hang Time",
        "height": null
      },
      {
        "name": "Hot Seat",
        "height": null
      },
      {
        "name": "Hurricane",
        "height": null
      },
      {
        "name": "Vortex Go Kart Track",
        "height": null
      },
      {
        "name": "Chaos Go Kart Track",
        "height": null
      },
      {
        "name": "Paratrooper",
        "height": null
      },
      {
        "name": "Up and Overboard",
        "height": null
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Swing Around",
      "Sea Serpent",
      "Bumper Kars",
      "Frog Hopper",
      "Happy Swing",
      "Ferris Wheel",
      "Carousel",
      "Fun Slide",
      "Baron Planes"
    ],
    "play": [
      "America Fun House"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [],
    "sources": [
      "https://fun-spot.com/kissimmee/plan-your-visit/",
      "https://fun-spot.com/kissimmee-dining/"
    ],
    "videos": [
      {
        "id": "MeNSftRFIIA",
        "title": "First Time Taking our Toddler to Fun Spot and Old Town Kissimmee"
      },
      {
        "id": "6kh551dCDv4",
        "title": "Christmas at Old Town and Fun Spot | Kissimmee, FL | 25 Nights of Lights 9 of 25"
      }
    ],
    "articles": [],
    "hero": "https://i.ytimg.com/vi/MeNSftRFIIA/hqdefault.jpg",
    "relatedMedia": false
  },
  {
    "slug": "volcano-bay",
    "name": "Universal Volcano Bay",
    "pricingSlug": "volcano-bay",
    "region": "Orlando",
    "kind": "water",
    "blurb": "A tropical water theme park with high-speed slides and kids’ splash areas. Seasonal maintenance closure through spring 2027 is currently listed; verify your dates before booking.",
    "dining": 7,
    "shopping": 1,
    "animals": [],
    "thrills": [
      {
        "name": "Kala and Tai Nui Body Slides",
        "height": 48
      },
      {
        "name": "Ohyah Drop Slide",
        "height": 48
      },
      {
        "name": "Ohno Drop Slide",
        "height": 48
      },
      {
        "name": "Maku",
        "height": 42
      },
      {
        "name": "Puhi",
        "height": 42
      },
      {
        "name": "TeAwa Fearless River",
        "height": 42
      },
      {
        "name": "Taniwha Tubes",
        "height": 42
      },
      {
        "name": "Punga Racers",
        "height": 42
      },
      {
        "name": "Krakatau Aqua Coaster",
        "height": 42
      },
      {
        "name": "Honu",
        "height": 48
      },
      {
        "name": "ika Moana",
        "height": 42
      },
      {
        "name": "Ko’okiri Body Plunge",
        "height": 48
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Puka Uli Lagoon",
      "Kopiko Wai Winding River",
      "The Reef",
      "Waturi Beach"
    ],
    "play": [
      "Runamukka Reef",
      "Tot Tiki Reef"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [
      "Kala and Tai Nui Body Slides",
      "Ohyah Drop Slide",
      "Ohno Drop Slide",
      "Maku",
      "Puhi",
      "TeAwa Fearless River",
      "Taniwha Tubes",
      "Punga Racers",
      "Krakatau Aqua Coaster",
      "Honu",
      "ika Moana",
      "Ko’okiri Body Plunge",
      "Puka Uli Lagoon",
      "Kopiko Wai Winding River",
      "The Reef",
      "Waturi Beach",
      "Runamukka Reef",
      "Tot Tiki Reef"
    ],
    "sources": [
      "https://www.universalorlando.com/contentdata/uor/es/us/files/Documents/uvb-park-map.pdf",
      "https://www.universalorlando.com/web/en/us/plan-your-visit/hours-information/package-pick-up",
      "https://www.universalorlando.com/web/en/us/theme-parks/volcano-bay"
    ],
    "videos": [],
    "articles": [],
    "hero": "",
    "relatedMedia": true
  },
  {
    "slug": "aquatica-orlando",
    "name": "Aquatica Orlando",
    "pricingSlug": "aquatica-orlando",
    "region": "Orlando",
    "kind": "water",
    "blurb": "Thrill slides, lazy rivers, wave pools and kid-focused splash playgrounds.",
    "dining": 4,
    "shopping": 2,
    "animals": [
      "Marine life along Reef Plunge",
      "Loggerhead Lane aquarium"
    ],
    "thrills": [
      {
        "name": "Ihu’s Breakaway Falls",
        "height": 48
      },
      {
        "name": "Tassie’s Underwater Twist",
        "height": 48
      },
      {
        "name": "KareKare Curl",
        "height": 48
      },
      {
        "name": "Whanau Way",
        "height": 42
      },
      {
        "name": "Reef Plunge",
        "height": 42
      },
      {
        "name": "Omaka Rocka",
        "height": 42
      },
      {
        "name": "Riptide Race",
        "height": 42
      },
      {
        "name": "Walhalla Wave",
        "height": 42
      },
      {
        "name": "Ray Rush",
        "height": 42
      },
      {
        "name": "Taumata Racer",
        "height": 42
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Loggerhead Lane",
      "Cutback Cove",
      "Big Surf Shores"
    ],
    "play": [
      "Walkabout Waters",
      "Turi’s Kid Cove"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [
      "Ihu’s Breakaway Falls",
      "Tassie’s Underwater Twist",
      "KareKare Curl",
      "Whanau Way",
      "Reef Plunge",
      "Omaka Rocka",
      "Riptide Race",
      "Walhalla Wave",
      "Ray Rush",
      "Taumata Racer",
      "Roa’s Rapids",
      "Loggerhead Lane",
      "Cutback Cove",
      "Big Surf Shores",
      "Walkabout Waters",
      "Turi’s Kid Cove"
    ],
    "sources": [
      "https://aquatica.com/orlando/blog/aquatica-orlando-ride-height-requirements-guide-2026/",
      "https://aquatica.com/orlando/dining/",
      "https://aquatica.com/orlando/shopping/"
    ],
    "videos": [
      {
        "id": "vF4VdR3eSRc",
        "title": "Our First Time at Aquatica with Kids"
      }
    ],
    "articles": [
      {
        "slug": "ultimate-guide-to-seaworld-pricing-aquatica",
        "title": "Ultimate Pricing Guide To SeaWorld, Aquatica, and Discovery Cove",
        "image": "/images/posts/seaworld-pricing-guide.webp"
      }
    ],
    "hero": "/images/parks/aquatica-waterpark.webp",
    "relatedMedia": false
  },
  {
    "slug": "adventure-island",
    "name": "Adventure Island Tampa Bay",
    "pricingSlug": "adventure-island",
    "region": "Tampa",
    "kind": "water",
    "blurb": "Tampa’s family water park with raft slides, splash zones and a winding lazy river.",
    "dining": 8,
    "shopping": 1,
    "animals": [],
    "thrills": [
      {
        "name": "Rapids Racer",
        "height": 42
      },
      {
        "name": "Wahoo Remix",
        "height": null
      },
      {
        "name": "Solar Vortex",
        "height": null
      },
      {
        "name": "Vanishing Point",
        "height": null
      },
      {
        "name": "Colossal Curl",
        "height": null
      },
      {
        "name": "Caribbean Corkscrew",
        "height": null
      },
      {
        "name": "Riptide",
        "height": null
      },
      {
        "name": "Water Moccasin",
        "height": null
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Endless Surf",
      "Rambling Bayou",
      "Paradise Lagoon",
      "Wahoo Remix"
    ],
    "play": [
      "Castaway Falls",
      "Shaka-Laka Shores"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [
      "Rapids Racer",
      "Wahoo Remix",
      "Solar Vortex",
      "Vanishing Point",
      "Colossal Curl",
      "Caribbean Corkscrew",
      "Riptide",
      "Water Moccasin",
      "Endless Surf",
      "Rambling Bayou",
      "Paradise Lagoon",
      "Castaway Falls",
      "Shaka-Laka Shores"
    ],
    "sources": [
      "https://adventureisland.com/water-slides/",
      "https://adventureisland.com/pools/",
      "https://adventureisland.com/dining/",
      "https://adventureisland.com/shopping/"
    ],
    "videos": [],
    "articles": [],
    "hero": "",
    "relatedMedia": true
  },
  {
    "slug": "typhoon-lagoon",
    "name": "Disney’s Typhoon Lagoon",
    "pricingSlug": "typhoon-lagoon",
    "region": "Lake Buena Vista",
    "kind": "water",
    "blurb": "A tropical shipwreck theme, huge surf pool and family waterways. Check seasonal operating dates.",
    "dining": 3,
    "shopping": 2,
    "animals": [],
    "thrills": [
      {
        "name": "Crush ’n’ Gusher",
        "height": 48
      },
      {
        "name": "Humunga Kowabunga",
        "height": 48
      },
      {
        "name": "Storm Slides",
        "height": null
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Castaway Creek",
      "Gangplank Falls",
      "Keelhaul Falls",
      "Mayday Falls",
      "Typhoon Lagoon Surf Pool"
    ],
    "play": [
      "Ketchakiddee Creek",
      "Bay Slides"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [
      "Crush ’n’ Gusher",
      "Humunga Kowabunga",
      "Storm Slides",
      "Castaway Creek",
      "Gangplank Falls",
      "Keelhaul Falls",
      "Mayday Falls",
      "Typhoon Lagoon Surf Pool",
      "Ketchakiddee Creek",
      "Bay Slides"
    ],
    "sources": [
      "https://disneyworld.disney.go.com/en_CA/attractions/typhoon-lagoon/",
      "https://disneyworld.disney.go.com/faq/parks/height-requirements/",
      "https://disneyworld.disney.go.com/dining/typhoon-lagoon/",
      "https://disneyworld.disney.go.com/en_CA/shops/typhoon-lagoon/"
    ],
    "videos": [
      {
        "id": "aRNcqQVzVpI",
        "title": "What We Loved and Hated About Typhoon Lagoon"
      }
    ],
    "articles": [
      {
        "slug": "visiting-disney-worlds-typhoon-lagoon-with-a-small-child",
        "title": "Visiting Disney World’s Typhoon Lagoon With a Small Child",
        "image": "/images/posts/typhoon-lagoon-with-a-toddler-or-preschooler.webp"
      }
    ],
    "hero": "/images/parks/typhoon-lagoon.webp",
    "relatedMedia": false
  },
  {
    "slug": "blizzard-beach",
    "name": "Disney’s Blizzard Beach",
    "pricingSlug": "blizzard-beach",
    "region": "Lake Buena Vista",
    "kind": "water",
    "blurb": "A snowy Florida water-park fantasy with dramatic slides and junior ski-patrol pools. Check seasonal opening dates.",
    "dining": 2,
    "shopping": 2,
    "animals": [],
    "thrills": [
      {
        "name": "Downhill Double Dipper",
        "height": 48
      },
      {
        "name": "Slush Gusher",
        "height": 48
      },
      {
        "name": "Summit Plummet",
        "height": 48
      },
      {
        "name": "Snow Stormers",
        "height": null
      },
      {
        "name": "Toboggan Racers",
        "height": null
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Cross Country Creek",
      "Melt-Away Bay",
      "Runoff Rapids",
      "Teamboat Springs",
      "Chairlift"
    ],
    "play": [
      "Ski Patrol Training Camp",
      "Tike’s Peak"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [
      "Downhill Double Dipper",
      "Slush Gusher",
      "Summit Plummet",
      "Snow Stormers",
      "Toboggan Racers",
      "Cross Country Creek",
      "Melt-Away Bay",
      "Runoff Rapids",
      "Teamboat Springs",
      "Ski Patrol Training Camp",
      "Tike’s Peak"
    ],
    "sources": [
      "https://disneyworld.disney.go.com/attractions/blizzard-beach/",
      "https://disneyworld.disney.go.com/faq/parks/height-requirements/",
      "https://disneyworld.disney.go.com/dining/blizzard-beach/",
      "https://disneyworld.disney.go.com/en_CA/shops/blizzard-beach/"
    ],
    "videos": [
      {
        "id": "aRNcqQVzVpI",
        "title": "What We Loved and Hated About Typhoon Lagoon"
      }
    ],
    "articles": [
      {
        "slug": "visiting-disney-worlds-typhoon-lagoon-with-a-small-child",
        "title": "Visiting Disney World’s Typhoon Lagoon With a Small Child",
        "image": "/images/posts/typhoon-lagoon-with-a-toddler-or-preschooler.webp"
      }
    ],
    "hero": "",
    "relatedMedia": true
  },
  {
    "slug": "legoland-water-park",
    "name": "LEGOLAND Water Park",
    "pricingSlug": "legoland-water-park",
    "region": "Winter Haven",
    "kind": "water",
    "blurb": "A kid-focused water park with LEGO building, lazy-river fun and family slides.",
    "dining": 3,
    "shopping": 1,
    "animals": [],
    "thrills": [
      {
        "name": "Splash Out",
        "height": 48
      },
      {
        "name": "Twin Chasers",
        "height": 42
      }
    ],
    "shows": [],
    "characters": [],
    "gentle": [
      "Build-a-Raft Lazy River",
      "LEGO Wave Pool"
    ],
    "play": [
      "Joker Soaker",
      "Build-A-Boat",
      "DUPLO Splash Safari"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [
      "Build-A-Boat",
      "Build-a-Raft Lazy River",
      "DUPLO Splash Safari",
      "Joker Soaker"
    ],
    "preschool": [
      "DUPLO Splash Safari",
      "Build-A-Boat",
      "LEGO Wave Pool"
    ],
    "water": [
      "Splash Out",
      "Twin Chasers",
      "Build-a-Raft Lazy River",
      "LEGO Wave Pool",
      "Joker Soaker",
      "Build-A-Boat",
      "DUPLO Splash Safari"
    ],
    "sources": [
      "https://www.legoland.com/florida/things-to-do/water-park/rides-and-attractions/",
      "https://www.legoland.com/florida/plan-your-visit/planning-tools/park-map/"
    ],
    "videos": [
      {
        "id": "e83dBQK4fGE",
        "title": "The Perfect Day at Legoland Water Park"
      },
      {
        "id": "dFN2ZLTaL60",
        "title": "ULTIMATE Legoland Florida Waterpark Tour Video"
      },
      {
        "id": "SXj6xdph_fg",
        "title": "First Time at Legoland Waterpark"
      }
    ],
    "articles": [
      {
        "slug": "genius-tips-for-visiting-legoland-florida-with-kids",
        "title": "8 Things We Wish We'd Known Before Visiting LEGOLAND Florida With Kids",
        "image": "https://i.ytimg.com/vi/L6JmZ3zQg14/hqdefault.jpg"
      }
    ],
    "hero": "https://i.ytimg.com/vi/e83dBQK4fGE/hqdefault.jpg",
    "relatedMedia": false
  },
  {
    "slug": "discovery-cove",
    "name": "Discovery Cove",
    "pricingSlug": "discovery-cove",
    "region": "Orlando",
    "kind": "animal",
    "blurb": "An all-inclusive, reservation-based animal and water resort, rather than a coaster park. Dolphin programs have separate package and age requirements.",
    "dining": 1,
    "shopping": 0,
    "animals": [
      "Grand Reef",
      "Freshwater Oasis",
      "Explorer’s Aviary"
    ],
    "thrills": [],
    "shows": [],
    "characters": [],
    "gentle": [
      "Wind-Away River",
      "Serenity Bay",
      "Grand Reef"
    ],
    "play": [
      "Explorer’s Aviary",
      "Freshwater Oasis"
    ],
    "princess": [],
    "pixar": [],
    "starwars": [],
    "culture": [],
    "potter": [],
    "nintendo": [],
    "lego": [],
    "preschool": [],
    "water": [
      "Wind-Away River",
      "Serenity Bay",
      "Grand Reef",
      "Freshwater Oasis"
    ],
    "sources": [
      "https://discoverycove.com/orlando/park-info/",
      "https://discoverycove.com/orlando/experiences/grand-reef/",
      "https://discoverycove.com/orlando/experiences/freshwater-oasis/",
      "https://discoverycove.com/orlando/experiences/explorers-aviary/",
      "https://discoverycove.com/orlando/experiences/dolphin-lagoon/"
    ],
    "videos": [],
    "articles": [
      {
        "slug": "ultimate-guide-to-seaworld-pricing-aquatica",
        "title": "Ultimate Pricing Guide To SeaWorld, Aquatica, and Discovery Cove",
        "image": "/images/posts/seaworld-pricing-guide.webp"
      }
    ],
    "hero": "",
    "relatedMedia": true
  }
];
export type ParkType="theme"|"water"|"all";
export function parksForScope(scope:ParkType){return floridaMatchParks.filter(p=>scope==="all"||(scope==="theme"?p.kind==="theme"||p.kind==="animal":p.kind==="water"));}
export function scoreFloridaParks(selected:FloridaInterest[],children:DisneyChild[],scope:ParkType,priority?:FloridaInterest|""){
 const parks=parksForScope(scope);
 const ageFit=(p:FloridaMatchPark,c:DisneyChild)=>c.age<6?Math.max(p.gentle.length,p.preschool.length):c.age<13?p.gentle.length+p.thrills.filter(r=>!c.height||r.height!==null&&c.height>=r.height).length:p.thrills.filter(r=>!c.height||r.height!==null&&c.height>=r.height).length;
 const playWeight=(a:number)=>a<6?5:a<10?3:a<13?1:0;
 const maxPlay=Math.max(1,...parks.map(p=>p.play.length));
 const countFor=(park:FloridaMatchPark,key:FloridaInterest)=>key==="walking"?walkingEase(park.slug):key==="budget"?0:key==="dining"||key==="shopping"?park[key]:park[key].length;
 const now=Date.now(),quotes=new Map(parks.map(p=>[p.slug,comparableAdmission(p.pricingSlug,now)]));
 const lowest=Math.min(...[...quotes.values()].flatMap(q=>q?[q.amount]:[]));
 const categoryBest=new Map(selected.map(key=>[key,Math.max(1,...parks.map(p=>countFor(p,key)))]));
 const average=(f:(c:DisneyChild)=>number)=>children.length?Math.round(children.reduce((s,c)=>s+f(c),0)/children.length):0;
 return parks.map(park=>{
 const counts=selected.map(key=>{const count=countFor(park,key),best=key==="walking"?4:categoryBest.get(key)??1,price=quotes.get(park.slug)?.amount;return {key,count,points:key==="budget"?affordabilityPoints(price,lowest,key===priority):normalizedInterestPoints(count,best,key===priority),detail:key==="budget"?price?estimateLabel(price):"No current comparable price":key==="walking"?walkingLabel(park.slug):count+" listed"};});
 const ageEligible=selected.length===0||counts.some(c=>c.points>0);
  const agePoints=ageEligible?average(c=>6*ageFit(park,c)/Math.max(1,...parks.map(p=>ageFit(p,c)))):0;
 const playPoints=ageEligible?average(c=>playWeight(c.age)*park.play.length/maxPlay):0;
 const walkPoints=ageEligible?average(child=>walkingAgePoints(park.slug,child.age)):0;
 return {park,counts,agePoints,playPoints,walkPoints,ageDetails:children.map(child=>({age:child.age,count:ageFit(park,child),heightProvided:child.height!==undefined})),price:quotes.get(park.slug),total:counts.reduce((s,c)=>s+c.points,0)+agePoints+playPoints+walkPoints};
 }).sort((a,b)=>b.total-a.total);
}
export function floridaPricingHref(p:FloridaMatchPark){if(["magic-kingdom","epcot","hollywood-studios","animal-kingdom"].includes(p.pricingSlug))return "/parks/disney-world?park="+p.pricingSlug+"#tickets";if(["universal-studios-florida","islands-of-adventure","epic-universe","volcano-bay"].includes(p.pricingSlug))return "/parks/universal-orlando#"+(p.pricingSlug==="volcano-bay"?"water-parks":p.pricingSlug);if(p.pricingSlug==="legoland-water-park")return "/parks/legoland#water-parks";return "/parks/"+p.pricingSlug+"#tickets";}
