export type CampaignVisual={src:string;alt:string;caption:string;width?:number;height?:number};
// Carefully selected imagery from the original campaign archives. Video frames are labeled as stills, not photographs.
export const caseVisuals: Record<string,CampaignVisual[]> = {
  "western-rise": [
    {src:"/images/portfolio/western-rise-apparel.webp",width:780,height:1040,alt:"Anthony wearing light Western Rise trousers and a blue shirt among the outdoor wedding venue seating",caption:"Original lifestyle apparel photography, September 6, 2024."},
    {src:"/images/portfolio/western-rise-bench.webp",width:780,height:1040,alt:"Anthony demonstrating the fit of the trousers with one foot on a wooden bench",caption:"An alternate fashion pose showing the trousers in a dressed-up outdoor setting."},
    {src:"/images/portfolio/western-rise-stretch.jpg",width:720,height:1280,alt:"Close-up of Anthony demonstrating the stretch of the Western Rise trousers",caption:"Still from the original product demonstration footage."},
    {src:"/images/portfolio/western-rise-swing.jpg",width:720,height:1280,alt:"Anthony swinging Pierce around on the lawn while wearing Western Rise trousers",caption:"Still from the original Reel footage showing comfortable movement in a family setting."},
    {src:"/images/portfolio/western-rise-family.webp",width:780,height:1040,alt:"Anthony and Pierce smiling together on the lawn",caption:"Original lifestyle portrait from the Virginia apparel shoot."},
    {src:"/images/portfolio/western-rise-family-portrait.webp",width:780,height:1040,alt:"Anthony wearing Western Rise trousers alongside Alaina, Vivian and Pierce at the rehearsal venue",caption:"Original family lifestyle portrait, September 6, 2024."}
  ],
  "daytona-beach": [
    {
      "src": "/images/portfolio/daytona-canva-collage.webp",
      "width": 1600,
      "height": 900,
      "alt": "Original Daytona Beach campaign photography collage showing the lighthouse, family activities, speedway, Bass Pro Shops, The Daytona hotel and destination signage",
      "caption": "Original edited photographs from the February 23–25, 2023 Daytona Beach campaign, as assembled in the original Canva report."
    },
    {
      "src": "/images/case-study-daytona.jpg",
      "alt": "Daytona Beach at sunset",
      "caption": "Original Daytona Beach campaign photography."
    }
  ],
  "imag-history-science-center": [
    {
      "src": "/images/portfolio/imag-family.webp",
      "width": 1400,
      "height": 1050,
      "alt": "Anthony, Alaina and Vivian smiling together at IMAG History & Science Center",
      "caption": "The Aikens at IMAG during the original August 4, 2022 hosted visit."
    },
    {
      "src": "/images/portfolio/imag-exterior.webp",
      "width": 1400,
      "height": 1050,
      "alt": "IMAG History & Science Center entrance with palms, flags and blue Florida sky",
      "caption": "The science center photographed on the original campaign day."
    }
  ],
  "carson-springs": [
    {
      "src": "/images/portfolio/carson-rhino.webp",
      "width": 1400,
      "height": 1050,
      "alt": "Anthony and Vivian observing a rhinoceros at Carson Springs Wildlife Conservation Foundation",
      "caption": "A wildlife encounter photographed during the August 11, 2022 hosted visit."
    },
    {
      "src": "/images/portfolio/carson-wildlife.webp",
      "width": 1400,
      "height": 1050,
      "alt": "A spotted big cat in the conservation center's outdoor enclosure",
      "caption": "Original wildlife photography from the Carson Springs campaign day."
    }
  ],
  "kanapaha-botanical-gardens": [
    {
      "src": "/images/portfolio/kanapaha-family.webp",
      "width": 1400,
      "height": 1050,
      "alt": "The Aiken family together on a shady garden path at Kanapaha Botanical Gardens",
      "caption": "Original family photography from the August 12, 2022 hosted visit."
    },
    {
      "src": "/images/portfolio/kanapaha-gazebo.webp",
      "width": 1400,
      "height": 1050,
      "alt": "A white gazebo surrounded by foliage and red flowers at Kanapaha Botanical Gardens",
      "caption": "Flowers and landscaped garden spaces on the campaign day."
    },
    {
      "src": "/images/portfolio/kanapaha-lilies.webp",
      "width": 1400,
      "height": 1050,
      "alt": "A white bridge and giant lily pads across the garden pond",
      "caption": "Botanical gardens photographed during the original visit."
    }
  ],
  "dvc-rental-store": [
    {
      "src": "/images/portfolio/dvc-rental-lodge-family.webp",
      "width": 900,
      "height": 1200,
      "alt": "The Aiken family under the Animal Kingdom Lodge lobby chandeliers",
      "caption": "Original photograph from the October 15, 2024 hosted stay."
    },
    {
      "src": "/images/portfolio/dvc-rental-lodge-kids.webp",
      "width": 900,
      "height": 1200,
      "alt": "Vivian and Pierce beside lush resort landscaping",
      "caption": "Original resort photography from October 15, 2024."
    }
  ],
  "rapids-waterpark": [
    {
      "src": "/images/portfolio/rapids-couple-slide.webp",
      "width": 1200,
      "height": 900,
      "alt": "Anthony and Alaina smiling in front of yellow rafts and water slides",
      "caption": "Original Rapids Waterpark campaign photograph, April 4, 2024."
    },
    {
      "src": "/images/portfolio/rapids-entrance-family.webp",
      "width": 900,
      "height": 1200,
      "alt": "Alaina and the children below the Rapids Waterpark sign",
      "caption": "Original photograph from the April 4, 2024 visit."
    },
    {
      "src": "/images/portfolio/rapids-lazy-river.webp",
      "width": 1031,
      "height": 711,
      "alt": "Anthony and the children on colorful tubes in the lazy river",
      "caption": "Original April 2024 campaign image."
    }
  ],
  "united-parks-seaworld": [
      {
          "src": "/images/portfolio/seaworld-festival-lighthouse.webp",
          "width": 900,
          "height": 1200,
          "alt": "Alaina and Pierce beside the SeaWorld lighthouse",
          "caption": "Original March 20, 2026 campaign photograph."
      },
      {
          "src": "/images/portfolio/seaworld-festival-carousel.webp",
          "width": 900,
          "height": 1200,
          "alt": "The children riding a marine-themed carousel",
          "caption": "Original March 20, 2026 campaign photograph."
      },
      {
          "src": "/images/portfolio/seaworld-festival-stingray.webp",
          "width": 640,
          "height": 853,
          "alt": "Vivian smiling while reaching into the stingray touch pool",
          "caption": "Original March 20, 2026 SeaWorld festival visit photograph."
      },
      {
          "src": "/images/portfolio/seaworld-festival-family.webp",
          "width": 1200,
          "height": 900,
          "alt": "Smiling Aiken family at the Seven Seas Food Festival",
          "caption": "Original hosted festival visit photograph, March 20, 2026."
      }
  ],
  "clearwater-marine-aquarium": [
    {
      "src": "/images/portfolio/clearwater-aquarium-dolphins.webp",
      "width": 1200,
      "height": 900,
      "alt": "Vivian and Pierce observing a dolphin through the aquarium viewing window",
      "caption": "Original January 17, 2025 aquarium visit photograph."
    },
    {
      "src": "/images/portfolio/clearwater-aquarium-rain-curtain.webp",
      "width": 900,
      "height": 1200,
      "alt": "Vivian and Pierce playing in the aquarium rain curtain installation",
      "caption": "Original aquarium visit photograph, January 17, 2025."
    }
  ],
  "weeki-wachee": [
    {
      "src": "/images/portfolio/weeki-springs-editorial.jpg",
      "width": 1600,
      "height": 1200,
      "alt": "Weeki Wachee Springs and Buccaneer Bay framed by Florida greenery",
      "caption": "Original March 25, 2024 hosted campaign photograph of the springs."
    },
    {
      "src": "/images/portfolio/weeki-wachee-family.webp",
      "width": 1200,
      "height": 900,
      "alt": "The Aiken family smiling together in the outdoor amphitheater",
      "caption": "Original hosted visit photograph, March 25, 2024."
    },
    {
      "src": "/images/portfolio/weeki-wachee-fountain.webp",
      "width": 900,
      "height": 1200,
      "alt": "The park's outdoor fountain beside the visitor building",
      "caption": "Original Weeki Wachee photograph, March 25, 2024."
    },
    {
      "src": "/images/portfolio/weeki-wachee-mermaid-show.webp",
      "width": 1200,
      "height": 900,
      "alt": "Underwater mermaids performing in the theater",
      "caption": "Original March 25, 2024 hosted visit photograph."
    }
  ],
  "groupon": [
    {src:"/images/portfolio/groupon-seaworld-experience.webp",width:600,height:1066,alt:"SeaWorld sea lion and roller coaster during the original branded Groupon creative",caption:"Original campaign video still from the Groupon SeaWorld holiday creative."},
    {src:"/images/portfolio/groupon-alaina-phone.webp",width:600,height:1066,alt:"Alaina in the original Groupon Orlando Explorer Pass campaign video",caption:"Original campaign video still from the Orlando Explorer Pass creative."},
    {
      "src": "/images/campaign-groupon-family.jpg",
      "alt": "Anthony and Pierce at a family attraction",
      "caption": "Still from the original December 2024 sponsored Groupon video."
    },
    {
      "src": "/images/campaign-groupon-seaworld.jpg",
      "alt": "Original branded Groupon SeaWorld footage",
      "caption": "Still from the March 2025 sponsored SeaWorld video."
    }
  ],
  "tozo": [
    {
      "src": "/images/campaign-tozo-demo.jpg",
      "alt": "Anthony demonstrating the gifted TOZO earbuds",
      "caption": "Still from original November 2024 campaign footage."
    },
    {
      "src": "/images/campaign-tozo-product.jpg",
      "alt": "TOZO earbuds and charging case",
      "caption": "Original product demonstration video still."
    }
  ],
  "b-duck": [
    {
      "src": "/images/campaign-duck-family.jpg",
      "alt": "Vivian and Pierce modeling the yellow b.Duck backpacks",
      "caption": "Original November 2024 campaign photo shoot."
    },
    {
      "src": "/images/campaign-duck-product.jpg",
      "alt": "Original yellow b.Duck product packaging",
      "caption": "Original campaign product photograph."
    }
  ],
  "labebe": [
    {
      "src": "/images/campaign-labebe-family.jpg",
      "alt": "Pierce enjoying the Labebe rocking alpaca",
      "caption": "Original November 2024 campaign photography."
    },
    {
      "src": "/images/campaign-labebe-product.jpg",
      "alt": "The Labebe rocking alpaca",
      "caption": "Second original campaign product photograph."
    }
  ],
  "airport-lanes": [
    {
      "src": "/images/portfolio/airport-lanes-bowling.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Anthony holding Pierce on the refreshed bowling lanes",
      "caption": "Original February 2, 2024 hosted venue visit photograph."
    },
    {
      "src": "/images/portfolio/airport-lanes-ribbon.webp",
      "width": 788,
      "height": 1400,
      "alt": "Guests and venue team at the ribbon cutting",
      "caption": "Original February 2, 2024 event photograph."
    }
  ],
  "bulk-n-natural": [
    {
      "src": "/images/portfolio/bulk-n-natural-product.webp",
      "width": 1400,
      "height": 788,
      "alt": "Vivian examining a packaged product in the Bulk N Natural shop",
      "caption": "Still from the original June 19, 2026 campaign footage."
    },
    {
      "src": "/images/portfolio/bulk-n-natural-storefront.webp",
      "width": 1400,
      "height": 788,
      "alt": "The Bulk N Natural storefront in Sarasota",
      "caption": "Still from original campaign footage."
    }
  ],
  "kekes-breakfast-cafe": [
    {
      "src": "/images/portfolio/kekes-family-breakfast.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Alaina and Vivian smiling together in the restaurant booth",
      "caption": "Original July 20, 2026 hosted breakfast photography."
    },
    {
      "src": "/images/portfolio/kekes-breakfast-plate.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Breakfast entrée with a Keke's branded drink",
      "caption": "Original July 20, 2026 hosted visit food photograph."
    }
  ],
  "shibumi-shade": [
    {
      "src": "/images/portfolio/shibumi-beach-shade.webp",
      "width": 788,
      "height": 1400,
      "alt": "Blue Shibumi Shade sheltering the family on Hollywood Beach",
      "caption": "Original edited April 4, 2025 beach campaign photograph."
    },
    {
      "src": "/images/portfolio/shibumi-parkvista-installed.webp",
      "width": 788,
      "height": 1400,
      "alt": "Completed Shibumi Park Vista shade pitched on grass",
      "caption": "Still from the original May 30, 2026 gifted-product campaign."
    },
    {
      "src": "/images/portfolio/shibumi-parkvista-setup.webp",
      "width": 788,
      "height": 1400,
      "alt": "Anthony holding the folded Park Vista shade at the family outing",
      "caption": "Still from the May 30, 2026 outdoor setup demonstration."
    }
  ],
  "wekiva-island": [
    {
      "src": "/images/portfolio/wekiva-family-santa.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Aiken family meeting Santa and Mrs. Claus at Winter Wonderland",
      "caption": "Original December 15, 2023 hosted visit photo."
    },
    {
      "src": "/images/portfolio/wekiva-christmas-lights.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Pierce admiring illuminated Christmas trees",
      "caption": "Original December 15, 2023 campaign photograph."
    }
  ],
  "kiwifotos": [
    {
      "src": "/images/portfolio/kiwifotos-grip-demo.webp",
      "width": 1400,
      "height": 788,
      "alt": "Anthony demonstrating the magnetic KIWIFOTOS phone camera grip inside Clearwater Marine Aquarium",
      "caption": "Still from the original January 17, 2025 product-review footage, used in the February 14, 2025 video."
    },
    {
      "src": "/images/portfolio/kiwifotos-grip-remote.webp",
      "width": 1400,
      "height": 788,
      "alt": "Anthony presenting the detachable Bluetooth shutter remote for the magnetic phone grip",
      "caption": "Still from the original January 17, 2025 campaign footage."
    }
  ],
  "insta360": [
    {
      "src": "/images/portfolio/insta360-go3-review.webp",
      "width": 1400,
      "height": 788,
      "alt": "Anthony holding the Insta360 GO 3 action camera during the hands-on review",
      "caption": "Still from the original April 15, 2024 review footage."
    },
    {
      "src": "/images/portfolio/insta360-camera-screen.webp",
      "width": 788,
      "height": 1400,
      "alt": "Close-up of the camera screen during initial product testing",
      "caption": "April 5, 2024 archived campaign video still."
    }
  ],
  "floridas-historic-coast": [
    {
      "src": "/images/portfolio/staug-2023-family-portrait.jpg",
      "width": 1200,
      "height": 900,
      "alt": "Aiken family smiling beneath a wooden veranda",
      "caption": "Aiken family smiling beneath a wooden veranda. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-2023-pirate-vivian.jpg",
      "width": 900,
      "height": 1200,
      "alt": "Vivian wearing an eye patch and holding a souvenir sword outside the Pirate Museum",
      "caption": "Vivian wearing an eye patch and holding a souvenir sword outside the Pirate Museum. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-2023-local-welcome-mural.jpg",
      "width": 900,
      "height": 1200,
      "alt": "Alaina at the pink Welcome to St. Augustine mural at The Local",
      "caption": "Alaina at the pink Welcome to St. Augustine mural at The Local. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-2023-local-pool-family.jpg",
      "width": 900,
      "height": 1200,
      "alt": "Alaina and children beneath the striped pool umbrella at The Local",
      "caption": "Alaina and children beneath the striped pool umbrella at The Local. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-2023-local-tropical-lobby.jpg",
      "width": 1200,
      "height": 900,
      "alt": "Alaina holding her son beside tropical wallpaper and pink neon at The Local",
      "caption": "Alaina holding her son beside tropical wallpaper and pink neon at The Local. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-2023-local-alaina.jpg",
      "width": 899,
      "height": 1200,
      "alt": "Alaina seated in a pink chair at The Local",
      "caption": "Alaina seated in a pink chair at The Local. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-flamingo.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Vivian floating on the pink flamingo at The Local St. Augustine motel",
      "caption": "The family's May 16, 2023 hosted stay at The Local."
    },
    {
      "src": "/images/portfolio/staug-2023-historic-downtown.jpg",
      "width": 1200,
      "height": 900,
      "alt": "Historic pedestrian street in downtown St. Augustine",
      "caption": "Historic pedestrian street in downtown St. Augustine. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-2023-flagler-college.jpg",
      "width": 1200,
      "height": 900,
      "alt": "Historic Flagler College architecture and landscaped courtyard",
      "caption": "Historic Flagler College architecture and landscaped courtyard. Original campaign photograph, May 17, 2023."
    },
    {
      "src": "/images/portfolio/staug-2023-castillo.jpg",
      "width": 1200,
      "height": 900,
      "alt": "Castillo de San Marcos with green lawn and blue sky",
      "caption": "Castillo de San Marcos with green lawn and blue sky. Original campaign photograph, May 17, 2023."
    }
  ],
  "sample-mcdougald-house": [
    {
      "src": "/images/portfolio/sample-house-exterior.webp",
      "width": 1400,
      "height": 788,
      "alt": "Historic white Sample-McDougald House with a landscaped front garden and blue sky",
      "caption": "Exterior still from the original March 17, 2023 hosted visit footage."
    },
    {
      "src": "/images/portfolio/sample-house-interior.webp",
      "width": 1400,
      "height": 788,
      "alt": "Period living room at Sample-McDougald House with historic furnishings and wood floors",
      "caption": "Interior still from the original hosted visit footage."
    }
  ],
  "busch-gardens": [
    {
      "src": "/images/portfolio/busch-gardens-colorful-tower.webp",
      "width": 1200,
      "height": 900,
      "alt": "Brightly colored landmark tower at Busch Gardens Tampa Bay",
      "caption": "Original March 3, 2023 hosted campaign photograph; this landmark also appears in the original social report artwork."
    },
    {
      "src": "/images/portfolio/busch-gardens-family-entrance.webp",
      "width": 640,
      "height": 853,
      "alt": "Alaina and the children at the Busch Gardens entrance sign",
      "caption": "Original March 3, 2023 campaign photograph."
    },
    {
      "src": "/images/portfolio/busch-gardens-family-walk.webp",
      "width": 640,
      "height": 853,
      "alt": "Anthony holding hands with the children as they explore Busch Gardens",
      "caption": "Original March 3, 2023 campaign photograph."
    }
  ],
  "panama-city-beach": [
    {
      "src": "/images/portfolio/pcb-skywheel-editorial.jpg",
      "width": 1600,
      "height": 1200,
      "alt": "SkyWheel Panama City Beach framed by blue skies",
      "caption": "Original March 10, 2025 campaign photograph of the SkyWheel entrance."
    },
    {
      "src": "/images/portfolio/pcb-gulf-view.jpg",
      "width": 1600,
      "height": 1200,
      "alt": "Panama City Beach skyline and Gulf viewed from the SkyWheel",
      "caption": "Original March 10, 2025 campaign photograph from the SkyWheel."
    },
    {
      "src": "/images/portfolio/pcb-campaign.webp",
      "width": 1400,
      "height": 1050,
      "alt": "All four Aikens riding the SkyWheel in Panama City Beach",
      "caption": "Original March 10, 2025 hosted campaign photograph."
    },
    {
      "src": "/images/portfolio/pcb-ripleys.webp",
      "width": 1400,
      "height": 1050,
      "alt": "The ship-shaped Ripley’s Believe It or Not! attraction in Panama City Beach",
      "caption": "Original Ripley’s exterior photography from the March 10, 2025 hosted visit."
    },
    {
      "src": "/images/portfolio/pcb-wonderworks.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Vivian creating a giant bubble at an interactive WonderWorks exhibit",
      "caption": "The family explores WonderWorks during the original March 10, 2025 campaign."
    },
    {
      "src": "/images/portfolio/pcb-minigolf.webp",
      "width": 1050,
      "height": 1400,
      "alt": "Pierce preparing for a miniature-golf putt while Vivian watches",
      "caption": "Original family photography at miniature golf from the March 10, 2025 campaign."
    }
  ],
  "this-magic-moment-travel-planners": [
    {
      "src": "/images/portfolio/magic-moment-disney-castle.webp",
      "width": 1200,
      "height": 675,
      "alt": "Cinderella Castle as shown in the sponsored Disney park comparison",
      "caption": "Still from the original sponsored Disney park comparison video at 0:10."
    },
    {
      "src": "/images/portfolio/magic-moment-character-encounter.webp",
      "width": 1200,
      "height": 675,
      "alt": "Vivian being hugged by Belle during an EPCOT character encounter",
      "caption": "Still from the original sponsored Disney park comparison at 2:40."
    },
    {
      "src": "/images/portfolio/magic-moment-sponsor-opening.webp",
      "width": 1200,
      "height": 675,
      "alt": "This Magic Moment Travel Planner sponsorship opening graphic",
      "caption": "Original sponsored Disney park comparison video opening at 0:02."
    },
    {
      "src": "/images/portfolio/magic-moment-park-scenery.webp",
      "width": 1200,
      "height": 675,
      "alt": "EPCOT’s Spaceship Earth amid flowers",
      "caption": "Still from the original sponsored Disney park comparison video at 0:13."
    }
  ],
  "dvc-reservations": [
    {
      "src": "/images/portfolio/dvc-reservations-boardwalk-family.webp",
      "width": 1200,
      "height": 900,
      "alt": "All four Aikens smiling during their Disney BoardWalk Inn stay",
      "caption": "Original October 5, 2023 resort collaboration photograph."
    },
    {
      "src": "/images/portfolio/dvc-reservations-boardwalk-entrance.webp",
      "width": 800,
      "height": 800,
      "alt": "Vibrant red flowers and the BoardWalk arch",
      "caption": "Original October 5, 2023 BoardWalk resort collaboration photograph."
    },
    {
      "src": "/images/portfolio/dvc-reservations-riviera-mickey.webp",
      "width": 640,
      "height": 853,
      "alt": "Pierce meeting Mickey at a character breakfast",
      "caption": "Original October 3, 2022 Riviera Resort collaboration photograph."
    },
    {
      "src": "/images/portfolio/dvc-reservations-riviera-daisy.webp",
      "width": 800,
      "height": 1067,
      "alt": "Pierce hugging Daisy at character breakfast",
      "caption": "Original October 3, 2022 resort collaboration photograph."
    },
    {
      "src": "/images/portfolio/dvc-reservations-animal-kingdom-breakfast.webp",
      "width": 640,
      "height": 853,
      "alt": "Vivian smiling over her Animal Kingdom Lodge resort breakfast",
      "caption": "Original November 18, 2022 resort collaboration photograph."
    },
    {
      "src": "/images/portfolio/dvc-reservations-animal-kingdom-pool.webp",
      "width": 1200,
      "height": 900,
      "alt": "The resort's outdoor pool surrounded by palms",
      "caption": "Original November 18, 2022 resort collaboration photograph."
    }
  ]
};
