// Central park and ticket registry. Groupon destination checks: December 24, 2026.
export type ParkOffer = { label: string; href: string; note: string; affiliate: boolean };
export type ParkGuide = { slug: string; name: string; priority: number; group: string; offers: ParkOffer[]; tips: string[]; stroller: boolean; featured: {id:string;title:string} | null; playlist: {id:string;title:string} | null };
export const parkGuides: ParkGuide[] = [
  {
    "slug": "peppa-pig",
    "name": "Peppa Pig Theme Park",
    "priority": 1,
    "group": "Winter Haven",
    "offers": [
      {
        "label": "Peppa Pig tickets & passes",
        "href": "https://www.peppapigthemepark.com/florida/tickets-passes/tickets/",
        "note": "Children age 2 and older require admission; compare Peppa-only and eligible combo tickets.",
        "affiliate": false
      },
      {
        "label": "Compare LEGOLAND resort tickets",
        "href": "https://www.jdoqocy.com/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Flegoland-florida-resort%2F",
        "note": "Undercover Tourist is one of our go-to places to look for discounted attraction tickets. If you're visiting LEGOLAND, Peppa Pig or the water park, make sure the ticket you choose includes the places your family wants to visit. It's also worth comparing eligible hotel and ticket bundles for your trip.",
        "affiliate": true
      },
      {
        "label": "CityPASS — LEGOLAND + SEA LIFE + Peppa Pig",
        "href": "https://www.anrdoezrs.net/click-100656272-14557052",
        "note": "Select this exact three-attraction combo in the Orlando CityPASS ticket listing. It is not a Peppa Pig-only ticket.",
        "affiliate": true
      }
    ],
    "tips": [
      "Preschoolers are the focus; check height requirements.",
      "Only buy a combo or pass that explicitly includes Peppa Pig.",
      "Compare parking and hotel packages."
    ],
    "stroller": true,
    "featured": {
      "id": "U168ruPumuU",
      "title": "Ultimate Tour | Everything You Need to Know"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqzhXJL-gSjV-IrGj899MP0g",
      "title": "Peppa Pig Theme Park Florida"
    }
  },
  {
    "slug": "disney-world",
    "name": "Walt Disney World",
    "priority": 1,
    "group": "Walt Disney World",
    "offers": [
      {
        "label": "Compare Undercover Tourist tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fwalt-disney-world-resort%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets. With Undercover Tourist, you can often save the most when you bundle your park and attraction tickets with hotel stays, car rentals, and other eligible travel expenses.",
        "affiliate": true
      },
      {
        "label": "Disney official ticket pricing",
        "href": "https://disneyworld.disney.go.com/admission/tickets/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "CityPASS — Disney World 3-day base ticket",
        "href": "https://www.anrdoezrs.net/click-100656272-14557052",
        "note": "Open the Orlando CityPASS ticket listing and choose Walt Disney World and the 3-day base ticket. This is a multi-day option, not a one-day admission price.",
        "affiliate": true
      }
    ],
    "tips": [
      "Compare date-based one-park-per-day tickets and Park Hopper tickets.",
      "Children under 3 do not need theme park admission; check age-based rates for older children.",
      "Budget separately for parking, food, optional Lightning Lane and stroller rental."
    ],
    "stroller": true,
    "featured": {
      "id": "zCC5cnTvR4U",
      "title": "Which Disney World Park Should I Go To?"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwg096GlE8FciTt2Qc50lZz",
      "title": "Walt Disney World Resort Florida"
    }
  },
  {
    "slug": "magic-kingdom",
    "name": "Magic Kingdom",
    "priority": 1,
    "group": "Walt Disney World",
    "offers": [
      {
        "label": "Compare Undercover Tourist tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fwalt-disney-world-resort%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets. With Undercover Tourist, you can often save the most when you bundle your park and attraction tickets with hotel stays, car rentals, and other eligible travel expenses.",
        "affiliate": true
      },
      {
        "label": "Disney official ticket pricing",
        "href": "https://disneyworld.disney.go.com/admission/tickets/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare date-based one-park-per-day tickets and Park Hopper tickets.",
      "Children under 3 do not need theme park admission; check age-based rates for older children.",
      "Budget separately for parking, food, optional Lightning Lane and stroller rental.",
      "Allow time for the trip from parking to the gates."
    ],
    "stroller": true,
    "featured": {
      "id": "qLzfJ69i-Iw",
      "title": "Magic Kingdom with a toddler"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwZcVNpZCWJbTXoCO-oWKLJ",
      "title": "Disney World With a Toddler"
    }
  },
  {
    "slug": "legoland",
    "name": "LEGOLAND Florida",
    "priority": 1,
    "group": "Winter Haven",
    "offers": [
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.kqzyfj.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-legoland-florida-resort-14",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "Compare LEGOLAND resort tickets",
        "href": "https://www.jdoqocy.com/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Flegoland-florida-resort%2F",
        "note": "Undercover Tourist is one of our go-to places to look for discounted attraction tickets. If you're visiting LEGOLAND, Peppa Pig or the water park, make sure the ticket you choose includes the places your family wants to visit. It's also worth comparing eligible hotel and ticket bundles for your trip.",
        "affiliate": true
      },
      {
        "label": "LEGOLAND official ticket & pass pricing",
        "href": "https://www.legoland.com/florida/tickets-passes/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "CityPASS — LEGOLAND + SEA LIFE",
        "href": "https://www.anrdoezrs.net/click-100656272-14557052",
        "note": "Open the Orlando CityPASS ticket listing and select the LEGOLAND Florida Resort & SEA LIFE one-day ticket.",
        "affiliate": true
      }
    ],
    "tips": [
      "Compare theme park with multi-park tickets specifically including the water park or Peppa Pig.",
      "Children ages 2 and older require admission.",
      "Compare pass tiers and parking benefits."
    ],
    "stroller": true,
    "featured": {
      "id": "L6JmZ3zQg14",
      "title": "Genius Tips for Visiting Legoland Resort in Florida"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqzp_uvpRVtuH5bZ8wSul_xa",
      "title": "Legoland Florida Resort"
    }
  },
  {
    "slug": "seaworld-orlando",
    "name": "SeaWorld Orlando",
    "priority": 1,
    "group": "United Parks",
    "offers": [
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.tkqlhce.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-seaworld-orlando-54",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "SeaWorld tickets and bundles",
        "href": "https://www.kqzyfj.com/click-100656272-14533359",
        "note": "Compare single-day and multi-park tickets and dining bundles.",
        "affiliate": true
      },
      {
        "label": "Undercover Tourist — single-day + meal",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
        "note": "Compare the date-selected ticket and included meal voucher with ordinary admission. Restrictions and availability vary.",
        "affiliate": true
      },
      {
        "label": "SeaWorld annual passes",
        "href": "https://www.tkqlhce.com/click-100656272-14533359?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fannual-pass%2F",
        "note": "Compare parking, guest tickets, park access and renewal terms.",
        "affiliate": true
      },
      {
        "label": "SeaWorld dining & encounters",
        "href": "https://www.anrdoezrs.net/click-100656272-14533359?url=https%3A%2F%2Fseaworld.com%2Forlando%2Fupgrades%2F",
        "note": "Compare optional All-Day Dining, animal encounters and other add-ons.",
        "affiliate": true
      },
      {
        "label": "CityPASS — SeaWorld one-day ticket",
        "href": "https://www.anrdoezrs.net/click-100656272-14557052",
        "note": "Select SeaWorld Orlando in the Orlando CityPASS ticket listing. This option is admission only, not a meal bundle.",
        "affiliate": true
      }
    ],
    "tips": [
      "Compare daily admission, multi-park tickets, Fun Card and annual pass depending on planned visits.",
      "Compare dining packages against individual meals and read eligible restaurants and redemption intervals.",
      "Check pass tier for parking, guest benefits and encounter eligibility."
    ],
    "stroller": true,
    "featured": {
      "id": "lfSXpKXYph8",
      "title": "Genius Tips for Visiting SeaWorld Orlando, Florida"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwkcpa6V6QDcQYGkbJiy4mD",
      "title": "SeaWorld Orlando Florida"
    }
  },
  {
    "slug": "epcot",
    "name": "EPCOT",
    "priority": 1,
    "group": "Walt Disney World",
    "offers": [
      {
        "label": "Compare Undercover Tourist tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fwalt-disney-world-resort%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets. With Undercover Tourist, you can often save the most when you bundle your park and attraction tickets with hotel stays, car rentals, and other eligible travel expenses.",
        "affiliate": true
      },
      {
        "label": "Disney official ticket pricing",
        "href": "https://disneyworld.disney.go.com/admission/tickets/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare date-based one-park-per-day tickets and Park Hopper tickets.",
      "Children under 3 do not need theme park admission; check age-based rates for older children.",
      "Budget separately for parking, food, optional Lightning Lane and stroller rental.",
      "Budget for festival food separately."
    ],
    "stroller": true,
    "featured": {
      "id": "bT1gyw07k0w",
      "title": "EPCOT | Best Rides and Things to Do With a Toddler"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwZcVNpZCWJbTXoCO-oWKLJ",
      "title": "Disney World With a Toddler"
    }
  },
  {
    "slug": "animal-kingdom",
    "name": "Animal Kingdom",
    "priority": 1,
    "group": "Walt Disney World",
    "offers": [
      {
        "label": "Compare Undercover Tourist tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fwalt-disney-world-resort%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets. With Undercover Tourist, you can often save the most when you bundle your park and attraction tickets with hotel stays, car rentals, and other eligible travel expenses.",
        "affiliate": true
      },
      {
        "label": "Disney official ticket pricing",
        "href": "https://disneyworld.disney.go.com/admission/tickets/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare date-based one-park-per-day tickets and Park Hopper tickets.",
      "Children under 3 do not need theme park admission; check age-based rates for older children.",
      "Budget separately for parking, food, optional Lightning Lane and stroller rental.",
      "Allow time for animal viewing and family breaks."
    ],
    "stroller": true,
    "featured": {
      "id": "HYxZsuz5OKA",
      "title": "Best Things to do with a Toddler at Animal Kingdom"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwKR7eNhw7JAganDkDxUNpy",
      "title": "Animal Kingdom Adventures"
    }
  },
  {
    "slug": "hollywood-studios",
    "name": "Hollywood Studios",
    "priority": 1,
    "group": "Walt Disney World",
    "offers": [
      {
        "label": "Compare Undercover Tourist tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fwalt-disney-world-resort%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets. With Undercover Tourist, you can often save the most when you bundle your park and attraction tickets with hotel stays, car rentals, and other eligible travel expenses.",
        "affiliate": true
      },
      {
        "label": "Disney official ticket pricing",
        "href": "https://disneyworld.disney.go.com/admission/tickets/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare date-based one-park-per-day tickets and Park Hopper tickets.",
      "Children under 3 do not need theme park admission; check age-based rates for older children.",
      "Budget separately for parking, food, optional Lightning Lane and stroller rental.",
      "Check ride height limits and show times."
    ],
    "stroller": true,
    "featured": {
      "id": "sumc0PPscoY",
      "title": "Hollywood Studios with a Toddler"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwZcVNpZCWJbTXoCO-oWKLJ",
      "title": "Disney World With a Toddler"
    }
  },
  {
    "slug": "busch-gardens-tampa",
    "name": "Busch Gardens Tampa Bay",
    "priority": 1,
    "group": "United Parks",
    "offers": [
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.kqzyfj.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-busch-gardens-tampa-14",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "Busch Gardens ticket pricing",
        "href": "https://www.jdoqocy.com/click-100656272-13030689?url=https%3A%2F%2Fbuschgardens.com%2Ftampa%2Ftickets%2Ftheme-park-tickets%2F",
        "note": "Compare single-day and multi-park tickets.",
        "affiliate": true
      },
      {
        "label": "Undercover Tourist — single-day + meal",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
        "note": "Compare the date-selected ticket and included meal voucher with ordinary admission. Restrictions and availability vary.",
        "affiliate": true
      },
      {
        "label": "Busch Gardens annual passes",
        "href": "https://buschgardens.com/tampa/annual-pass/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "Dining and upgrades",
        "href": "https://buschgardens.com/tampa/upgrades/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare daily tickets, Fun Card and annual pass by visits and parking cost.",
      "Verify multi-park pass includes the desired parks.",
      "Dining and encounters may cost extra; check height restrictions."
    ],
    "stroller": false,
    "featured": {
      "id": "MAnbuHIQFKw",
      "title": "Busch Gardens with a Toddler"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwPPpbMON8CMWj2liLgMKpA",
      "title": "Busch Gardens Tampa Bay"
    }
  },
  {
    "slug": "universal-orlando",
    "name": "Universal Orlando Resort",
    "priority": 1,
    "group": "Universal Orlando",
    "offers": [
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-universal-orlando-59",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "Compare Universal tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Funiversal-orlando-resort%2F",
        "note": "Undercover Tourist is a great place to start comparing discounted Universal tickets and vacation packages. If you want to visit more than one Universal park, choose a ticket that includes each park on your list. You may also find better value by bundling your tickets with your hotel stay.",
        "affiliate": true
      },
      {
        "label": "Universal official ticket pricing",
        "href": "https://www.universalorlando.com/web/en/us/tickets-packages/park-tickets",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "CityPASS — Universal 2-day base ticket",
        "href": "https://www.anrdoezrs.net/click-100656272-14557052",
        "note": "Select Universal Orlando in the Orlando CityPASS ticket listing. The 2-day base option covers Universal Studios Florida or Islands of Adventure only, one park per day.",
        "affiliate": true
      }
    ],
    "tips": [
      "Compare one-park-per-day and Park-to-Park admission on the same dates.",
      "Hogwarts Express requires admission permitting same-day access to Universal Studios Florida and Islands of Adventure.",
      "Check height limits and budget for parking and optional Express."
    ],
    "stroller": true,
    "featured": {
      "id": "fJvte9U7pd4",
      "title": "Universal’s Islands of Adventure with a Preschooler, Toddler, or Small Child"
    },
    "playlist": null
  },
  {
    "slug": "aquatica-orlando",
    "name": "Aquatica Orlando",
    "priority": 1,
    "group": "United Parks",
    "offers": [
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-aquatica-orlando-11",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "Aquatica tickets and multi-park pricing",
        "href": "https://aquatica.com/orlando/tickets/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "Undercover Tourist — single-day + meal",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
        "note": "Compare the date-selected ticket and included meal voucher with ordinary admission. Restrictions and availability vary.",
        "affiliate": true
      },
      {
        "label": "Aquatica annual passes",
        "href": "https://aquatica.com/orlando/annual-pass/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Confirm opening dates, weather policies and height rules.",
      "Compare single-day and multi-park options if visiting more than once.",
      "Budget for lockers, parking and meals; check what is included."
    ],
    "stroller": true,
    "featured": {
      "id": "vF4VdR3eSRc",
      "title": "Our First Time at Aquatica with Kids"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwkcpa6V6QDcQYGkbJiy4mD",
      "title": "SeaWorld Orlando Florida (includes Aquatica)"
    }
  },
  {
    "slug": "islands-of-adventure",
    "name": "Islands of Adventure",
    "priority": 2,
    "group": "Universal Orlando",
    "offers": [
      {
        "label": "Compare Universal offers",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-universal-orlando-59",
        "note": "Confirm Islands of Adventure is included.",
        "affiliate": true
      },
      {
        "label": "Compare Universal tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Funiversal-orlando-resort%2F",
        "note": "Undercover Tourist is a great place to start comparing discounted Universal tickets and vacation packages. If you want to visit more than one Universal park, choose a ticket that includes each park on your list. You may also find better value by bundling your tickets with your hotel stay.",
        "affiliate": true
      },
      {
        "label": "Universal official ticket pricing",
        "href": "https://www.universalorlando.com/web/en/us/tickets-packages/park-tickets",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare one-park-per-day and Park-to-Park admission on the same dates.",
      "Hogwarts Express requires admission permitting same-day access to Universal Studios Florida and Islands of Adventure.",
      "Check height limits and budget for parking and optional Express."
    ],
    "stroller": true,
    "featured": {
      "id": "fJvte9U7pd4",
      "title": "Universal’s Islands of Adventure with a Preschooler, Toddler, or Small Child"
    },
    "playlist": null
  },
  {
    "slug": "universal-studios-florida",
    "name": "Universal Studios Florida",
    "priority": 2,
    "group": "Universal Orlando",
    "offers": [
      {
        "label": "Compare Universal offers",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-universal-orlando-59",
        "note": "Confirm Universal Studios Florida is included.",
        "affiliate": true
      },
      {
        "label": "Compare Universal tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Funiversal-orlando-resort%2F",
        "note": "Undercover Tourist is a great place to start comparing discounted Universal tickets and vacation packages. If you want to visit more than one Universal park, choose a ticket that includes each park on your list. You may also find better value by bundling your tickets with your hotel stay.",
        "affiliate": true
      },
      {
        "label": "Universal official ticket pricing",
        "href": "https://www.universalorlando.com/web/en/us/tickets-packages/park-tickets",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare one-park-per-day and Park-to-Park admission on the same dates.",
      "Hogwarts Express requires admission permitting same-day access to Universal Studios Florida and Islands of Adventure.",
      "Check height limits and budget for parking and optional Express."
    ],
    "stroller": true,
    "featured": null,
    "playlist": null
  },
  {
    "slug": "epic-universe",
    "name": "Universal Epic Universe",
    "priority": 2,
    "group": "Universal Orlando",
    "offers": [
      {
        "label": "Compare Universal tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Funiversal-orlando-resort%2F",
        "note": "Undercover Tourist is a great place to start comparing discounted Universal tickets and vacation packages. If you want to visit more than one Universal park, choose a ticket that includes each park on your list. You may also find better value by bundling your tickets with your hotel stay.",
        "affiliate": true
      },
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-universal-orlando-59",
        "note": "Select a one-day Epic Universe ticket or a multi-day ticket expressly including Epic Universe.",
        "affiliate": true
      },
      {
        "label": "Universal official ticket pricing",
        "href": "https://www.universalorlando.com/web/en/us/tickets-packages/park-tickets",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Select a ticket that explicitly includes Epic Universe.",
      "Compare date and included parks.",
      "Check ride height limits and optional paid upgrades."
    ],
    "stroller": true,
    "featured": null,
    "playlist": null
  },
  {
    "slug": "volcano-bay",
    "name": "Volcano Bay",
    "priority": 2,
    "group": "Universal Orlando",
    "offers": [
      {
        "label": "Compare Universal tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Funiversal-orlando-resort%2F",
        "note": "Undercover Tourist is a great place to start comparing discounted Universal tickets and vacation packages. If you want to visit more than one Universal park, choose a ticket that includes each park on your list. You may also find better value by bundling your tickets with your hotel stay.",
        "affiliate": true
      },
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-universal-orlando-59",
        "note": "Select a future-dated four-park ticket including Volcano Bay and verify reopening.",
        "affiliate": true
      },
      {
        "label": "Universal official ticket pricing",
        "href": "https://www.universalorlando.com/web/en/us/tickets-packages/park-tickets",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Universal lists Volcano Bay as closed for maintenance, with reopening planned by April 1, 2027; confirm current opening status and ticket inclusion before booking.",
      "Confirm opening dates, weather policies and height rules.",
      "Compare single-day and multi-park options if visiting more than once.",
      "Budget for lockers, parking and meals; check what is included."
    ],
    "stroller": false,
    "featured": null,
    "playlist": null
  },
  {
    "slug": "legoland-water-park",
    "name": "LEGOLAND Water Park",
    "priority": 2,
    "group": "Winter Haven",
    "offers": [
      {
        "label": "Compare LEGOLAND resort tickets",
        "href": "https://www.jdoqocy.com/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Flegoland-florida-resort%2F",
        "note": "Undercover Tourist is one of our go-to places to look for discounted attraction tickets. If you're visiting LEGOLAND, Peppa Pig or the water park, make sure the ticket you choose includes the places your family wants to visit. It's also worth comparing eligible hotel and ticket bundles for your trip.",
        "affiliate": true
      },
      {
        "label": "LEGOLAND official ticket & pass pricing",
        "href": "https://www.legoland.com/florida/tickets-passes/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "CityPASS — LEGOLAND + SEA LIFE + Water Park",
        "href": "https://www.anrdoezrs.net/click-100656272-14557052",
        "note": "Select this exact three-attraction combo in the Orlando CityPASS ticket listing; confirm the water park is open on your chosen date.",
        "affiliate": true
      }
    ],
    "tips": [
      "Choose tickets expressly including LEGOLAND Water Park.",
      "Confirm opening dates, weather policies and height rules.",
      "Compare single-day and multi-park options if visiting more than once.",
      "Budget for lockers, parking and meals; check what is included."
    ],
    "stroller": true,
    "featured": {
      "id": "e83dBQK4fGE",
      "title": "The Perfect Day at Legoland Water Park"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqzp_uvpRVtuH5bZ8wSul_xa",
      "title": "Legoland Florida Resort"
    }
  },
  {
    "slug": "typhoon-lagoon",
    "name": "Disney’s Typhoon Lagoon",
    "priority": 2,
    "group": "Walt Disney World",
    "offers": [
      {
        "label": "Disney water park pricing",
        "href": "https://disneyworld.disney.go.com/tickets/water-parks/",
        "note": "Confirm which water park is open and any blockout dates.",
        "affiliate": false
      },
      {
        "label": "Undercover Tourist – 1-day water park (blockout dates)",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2F1-day-disney-water-park-with-blockout-dates-ticket%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets, including water park tickets. This option lets you visit one Disney water park (whichever is open), but some summer dates in 2027 are excluded. If you're planning a summer vacation, check your dates before you buy.",
        "affiliate": true
      },
      {
        "label": "Undercover Tourist – 1-day water park (no blockout dates)",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2F1-day-disney-water-park-ticket%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets. This water park option has no blockout dates and gives you admission to one open Disney water park for the day, not both. Check the park's opening calendar before planning your visit.",
        "affiliate": true
      }
    ],
    "tips": [
      "Confirm opening dates, weather policies and height rules.",
      "Compare single-day and multi-park options if visiting more than once.",
      "Budget for lockers, parking and meals; check what is included."
    ],
    "stroller": false,
    "featured": {
      "id": "aRNcqQVzVpI",
      "title": "Visiting Disney World’s Typhoon Lagoon With a Small Child"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqwDiNqd2VgWL2owZUYxT9Jl",
      "title": "Florida Water Parks"
    }
  },
  {
    "slug": "blizzard-beach",
    "name": "Disney’s Blizzard Beach",
    "priority": 2,
    "group": "Walt Disney World",
    "offers": [
      {
        "label": "Disney water park pricing",
        "href": "https://disneyworld.disney.go.com/tickets/water-parks/",
        "note": "Confirm which water park is open and any blockout dates.",
        "affiliate": false
      },
      {
        "label": "Undercover Tourist – 1-day water park (blockout dates)",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2F1-day-disney-water-park-with-blockout-dates-ticket%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets, including water park tickets. This option lets you visit one Disney water park (whichever is open), but some summer dates in 2027 are excluded. If you're planning a summer vacation, check your dates before you buy.",
        "affiliate": true
      },
      {
        "label": "Undercover Tourist – 1-day water park (no blockout dates)",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2F1-day-disney-water-park-ticket%2F",
        "note": "Undercover Tourist is our favorite source for discounted Disney World tickets. This water park option has no blockout dates and gives you admission to one open Disney water park for the day, not both. Check the park's opening calendar before planning your visit.",
        "affiliate": true
      }
    ],
    "tips": [
      "Confirm opening dates, weather policies and height rules.",
      "Compare single-day and multi-park options if visiting more than once.",
      "Budget for lockers, parking and meals; check what is included."
    ],
    "stroller": false,
    "featured": null,
    "playlist": {
      "id": "PLEQb1SPMFOqwDiNqd2VgWL2owZUYxT9Jl",
      "title": "Florida Water Parks"
    }
  },
  {
    "slug": "discovery-cove",
    "name": "Discovery Cove",
    "priority": 2,
    "group": "United Parks",
    "offers": [
      {
        "label": "Discovery Cove package pricing",
        "href": "https://www.dpbolvw.net/click-100656272-13030697?url=https%3A%2F%2Fdiscoverycove.com%2Forlando%2Fpricing%2F",
        "note": "Choose date and compare day resort and dolphin swim packages.",
        "affiliate": true
      },
      {
        "label": "Undercover Tourist — Day Resort + 2 parks",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
        "note": "This option includes two additional parks; compare it with Discovery Cove-only admission and confirm your dates.",
        "affiliate": true
      },
      {
        "label": "Discovery Cove upgrades",
        "href": "https://discoverycove.com/orlando/pricing/upgrades/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Reservations are required; compare dates early.",
      "Many meals, drinks and gear are included in base admission; check paid upgrades.",
      "Check age restrictions for encounters."
    ],
    "stroller": true,
    "featured": null,
    "playlist": null
  },
  {
    "slug": "adventure-island",
    "name": "Adventure Island Tampa Bay",
    "priority": 2,
    "group": "United Parks",
    "offers": [
      {
        "label": "Adventure Island tickets",
        "href": "https://adventureisland.com/tickets/water-park-tickets/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "Undercover Tourist — single-day admission",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fseaworld-orlando%2F",
        "note": "Compare the date-selected ticket with the official park price and confirm checkout total.",
        "affiliate": true
      },
      {
        "label": "Busch Gardens annual passes",
        "href": "https://buschgardens.com/tampa/annual-pass/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Confirm opening dates, weather policies and height rules.",
      "Compare single-day and multi-park options if visiting more than once.",
      "Budget for lockers, parking and meals; check what is included.",
      "Check whether your chosen Busch Gardens pass includes Adventure Island."
    ],
    "stroller": false,
    "featured": null,
    "playlist": null
  },
  {
    "slug": "kennedy-space-center",
    "name": "Kennedy Space Center",
    "priority": 2,
    "group": "Other Florida attractions",
    "offers": [
      {
        "label": "Compare Groupon tickets",
        "href": "https://www.jdoqocy.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-kennedy-space-center-visitors-complex",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "Visitor Complex official admission",
        "href": "https://tickets.kennedyspacecenter.com/webstore/shop/viewitems.aspx?c=admission&cg=consumer",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      },
      {
        "label": "CityPASS — Kennedy Space Center one-day ticket",
        "href": "https://www.anrdoezrs.net/click-100656272-14557052",
        "note": "Open the Orlando CityPASS ticket listing and choose Kennedy Space Center one-day admission. Child rates differ; confirm the checkout total.",
        "affiliate": true
      }
    ],
    "tips": [
      "Compare one-day and two-day admission.",
      "Budget for separately priced tours; check launch-day rules.",
      "Compare age-based family admission."
    ],
    "stroller": false,
    "featured": {
      "id": "WGKbozMDKrc",
      "title": "Kennedy Space Center Tour & Titusville, Florida Adventure"
    },
    "playlist": null
  },
  {
    "slug": "wild-florida",
    "name": "Wild Florida",
    "priority": 2,
    "group": "Other Florida attractions",
    "offers": [
      {
        "label": "Compare safari offers",
        "href": "https://www.kqzyfj.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fwild-florida-4-8",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "Compare gator park & airboat options",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fwild-florida-5",
        "note": "Check whether airboat, gator park, food and extras are included.",
        "affiliate": true
      },
      {
        "label": "Browse current merchant offers",
        "href": "https://www.dpbolvw.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fbiz%2Fwild-florida",
        "note": "Select the exact experience you want.",
        "affiliate": true
      }
    ],
    "tips": [
      "Compare safari, gator park, airboat and combinations.",
      "Read offer inclusions; meals and transport are not guaranteed.",
      "Check age restrictions on airboat tours."
    ],
    "stroller": false,
    "featured": {
      "id": "5hvPZyIuNTg",
      "title": "Florida’s BEST ALL-AROUND Animal Experience!"
    },
    "playlist": null
  },
  {
    "slug": "fun-spot",
    "name": "Fun Spot America",
    "priority": 2,
    "group": "Other Florida attractions",
    "offers": [
      {
        "label": "Compare Fun Spot tickets",
        "href": "https://www.anrdoezrs.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Ffun-spot-america-orlando-kissimee-11",
        "note": "Select the correct Orlando or Kissimmee location.",
        "affiliate": true
      }
    ],
    "tips": [
      "Choose Orlando or Kissimmee.",
      "Compare unlimited-ride or individual options.",
      "Check exclusions and ride heights."
    ],
    "stroller": true,
    "featured": {
      "id": "jzD4jFg-H-c",
      "title": "Perfect Theme Park Alternative or AMUSEMENT PARK NIGHTMARE!?!?"
    },
    "playlist": {
      "id": "PLEQb1SPMFOqyqciQfvgli4XAESh4k5fKb",
      "title": "Fun Spot Orlando and Old Town Kissimmee"
    }
  },
  {
    "slug": "icon-park",
    "name": "ICON Park",
    "priority": 2,
    "group": "Other Florida attractions",
    "offers": [
      {
        "label": "Compare Orlando Eye tickets",
        "href": "https://www.dpbolvw.net/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgl-orlando-eye",
        "note": "Choose your date, check inclusion, taxes and restrictions before checkout.",
        "affiliate": true
      },
      {
        "label": "Compare multi-attraction passes",
        "href": "https://www.jdoqocy.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fgo-city-orlando-explorer-pass-3",
        "note": "Confirm attractions included in your pass.",
        "affiliate": true
      },
      {
        "label": "Official Orlando Eye information",
        "href": "https://iconparkorlando.com/attractions/the-orlando-eye-at-icon-park/",
        "note": "Check live prices for your dates and confirm exact inclusions.",
        "affiliate": false
      }
    ],
    "tips": [
      "Compare the Orlando Eye and individually ticketed attractions.",
      "Compare individual tickets against bundles.",
      "Check weather-related operations."
    ],
    "stroller": true,
    "featured": {
      "id": "xwGTJhs9H0M",
      "title": "ICON Park"
    },
    "playlist": null
  },
  {
    "slug": "ripleys",
    "name": "Ripley’s Believe It or Not!",
    "priority": 2,
    "group": "Other Florida attractions",
    "offers": [
      {
        "label": "Ripley’s Orlando",
        "href": "https://www.dpbolvw.net/click-100656272-11887516",
        "note": "Compare Orlando's single attractions and two- or three-attraction bundles. Check current official promotions before buying.",
        "affiliate": true
      },
      {
        "label": "Ripley’s St. Augustine",
        "href": "https://www.anrdoezrs.net/click-100656272-11887352",
        "note": "Check location and inclusions.",
        "affiliate": true
      },
      {
        "label": "Ripley’s Panama City Beach",
        "href": "https://www.anrdoezrs.net/click-100656272-11887505",
        "note": "Check location and inclusions.",
        "affiliate": true
      },
      {
        "label": "Groupon Orlando — child combo",
        "href": "https://www.kqzyfj.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fripley-s-believe-it-or-not-orlando",
        "note": "Ages 3–11; Ripley’s Believe It or Not! and Mirror Maze. Valid at Orlando only; check offer terms.",
        "affiliate": true
      },
      {
        "label": "Groupon Orlando — adult combo",
        "href": "https://www.kqzyfj.com/click-100656272-15736243?url=https%3A%2F%2Fwww.groupon.com%2Fdeals%2Fripley-s-believe-it-or-not-orlando",
        "note": "Ages 12+; admission to the same two Orlando attractions. Compare with any official seasonal promotion.",
        "affiliate": true
      },
      {
        "label": "Check Entertainment.com member offers",
        "href": "https://www.anrdoezrs.net/click-100656272-15482517",
        "note": "Paid membership may include museum and attraction deals. No current Ripley’s Florida-specific discount was publicly verified; search the location before purchasing a membership.",
        "affiliate": true
      }
    ],
    "tips": [
      "Choose your Florida location before buying.",
      "Compare single attraction versus combos.",
      "Check child prices and age rules."
    ],
    "stroller": false,
    "featured": {
      "id": "HQdj8rRPu1Y",
      "title": "Is Ripley’s Good for Small Children?"
    },
    "playlist": null
  },
  {
    "slug": "crayola-experience",
    "name": "Crayola Experience Orlando",
    "priority": 2,
    "group": "Other Florida attractions",
    "offers": [
      {
        "label": "Undercover Tourist – one-day admission",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Forlando%2Fcrayola-experience%2F",
        "note": "Undercover Tourist is another place to look for a deal on a fun, indoor family adventure at Crayola Experience. This is a general admission ticket for ages 3 and up; it's non-refundable and expires three months after purchase, so check your visit date and the final price before booking.",
        "affiliate": true
      },
      {
        "label": "Official Crayola Experience admission",
        "href": "https://www.crayolaexperience.com/orlando/buy-tickets",
        "note": "Ages 2 and under free; advance-date discount and package options may be offered.",
        "affiliate": false
      },
      {
        "label": "Official special offers & family packages",
        "href": "https://www.crayolaexperience.com/orlando/plan-your-visit/special-offers",
        "note": "Check family meal packages, late-day discounts and eligible special offers; terms vary.",
        "affiliate": false
      }
    ],
    "tips": [
      "An indoor, hands-on alternative to a major theme park, especially for young children and rainy or hot days.",
      "Ages 2 and under free; ages 3+ need admission. Compare final prices for every paying guest.",
      "Check token inclusions, optional classes and meal packages before purchasing."
    ],
    "stroller": false,
    "featured": {
      "id": "qg23oUVv9D4",
      "title": "We Tried Every Activity at Crayola Experience Orlando and This is What Happened!"
    },
    "playlist": null
  },
  {
    "slug": "lion-country-safari",
    "name": "Lion Country Safari",
    "priority": 2,
    "group": "Other Florida attractions",
    "offers": [
      {
        "label": "Official weekday child admission",
        "href": "https://www.lioncountrysafari.com/ticket-page",
        "note": "Ages 3–9, Monday–Thursday excluding select dates and special events.",
        "affiliate": false
      },
      {
        "label": "Official weekday regular admission",
        "href": "https://www.lioncountrysafari.com/ticket-page",
        "note": "Ages 10+, Monday–Thursday excluding select dates and special events.",
        "affiliate": false
      },
      {
        "label": "Official regular child admission",
        "href": "https://www.lioncountrysafari.com/ticket-page",
        "note": "Ages 3–9, regular rate; ages 2 and under free.",
        "affiliate": false
      },
      {
        "label": "Official regular admission",
        "href": "https://www.lioncountrysafari.com/ticket-page",
        "note": "Ages 10+, regular rate; check current hours and availability.",
        "affiliate": false
      },
      {
        "label": "Undercover Tourist – check ticket availability",
        "href": "https://www.anrdoezrs.net/click-100656272-11556282?url=https%3A%2F%2Fwww.undercovertourist.com%2Fmiami%2Flion-country-safari%2F",
        "note": "Undercover Tourist lists Lion Country Safari, so it's worth checking when you're planning a trip. We haven't been able to confirm a ticket available for purchase at the moment, so compare availability and the current price directly before you book.",
        "affiliate": true
      }
    ],
    "tips": [
      "In Loxahatchee in western Palm Beach County, near West Palm Beach.",
      "Admission includes the four-mile drive-through preserve and the walkable Gardens; animal encounters and some extras may cost more.",
      "Children age 2 and under are free; weekday value rates have date exclusions. The official site recommends 4–6 hours."
    ],
    "stroller": false,
    "featured": null,
    "playlist": null
  }
];
/** Disney's four theme parks use the shared Walt Disney World ticket comparison. */
export const disneyThemeParkSlugs = ["magic-kingdom","epcot","hollywood-studios","animal-kingdom"];
export const disneyWaterParkSlugs = ["typhoon-lagoon","blizzard-beach"];
export const isDisneyThemePark = (slug:string) => disneyThemeParkSlugs.includes(slug);
/** Universal’s three theme parks share the resort ticket comparison; its water park remains separately listed. */
export const universalThemeParkSlugs = ["universal-studios-florida","islands-of-adventure","epic-universe"];
export const universalWaterParkSlugs = ["volcano-bay"];
export const isUniversalThemePark = (slug:string) => universalThemeParkSlugs.includes(slug);
export const pricingGuides = parkGuides.filter(park=>!isDisneyThemePark(park.slug) && !isUniversalThemePark(park.slug) && park.slug !== "legoland-water-park");
export const getParkGuide = (slug: string) => parkGuides.find(park => park.slug === slug);
/** Original AikenAdventures photography, preferred over older imported thumbnails. */
export const parkCoverImages: Record<string,string> = { "aquatica-orlando": "/images/parks/aquatica-waterpark.webp", "typhoon-lagoon": "/images/parks/typhoon-lagoon.webp", "fun-spot": "/images/parks/fun-spot-park.webp", "ripleys": "/images/parks/ripleys-park-art.jpg" };
export const legacyParkSlugs: Record<string,string> = {"walt-disney-world":"disney-world", "busch-gardens-tampa-bay":"busch-gardens-tampa", "aquatica":"aquatica-orlando", "adventure-island-tampa-bay":"adventure-island", "ripley-s-believe-it-or-not":"ripleys"};
export const parkPath = (id: string) => `/parks/${legacyParkSlugs[id] ?? id}`;
