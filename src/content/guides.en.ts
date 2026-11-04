import type { GuideArticle } from './types';

export const guidesEn: GuideArticle[] = [
  {
    slug: 'food',
    path: 'food',
    kind: 'hub',
    children: [
      { href: '/food/pingtung-meatballs/', tag: 'Ba-wan', title: 'Pingtung Night Market meatballs: steamed ba-wan and ordering checks', text: 'Listed as a must-order staple in the official handbook; how to find steamed ba-wan, portion sizes and what to ask before ordering.' },
      { href: '/food/chicken-rice/', tag: 'Chicken rice', title: 'Pingtung Night Market chicken rice', text: 'Listed by the Pingtung City Office as one of the signature snacks on Minzu Road; how to sort out seating, sharing and side dishes.' },
      { href: '/food/shantou-hotpot/', tag: 'Shantou hot pot', title: 'Pingtung Night Market Shantou hot pot', text: 'A meal that needs sitting down for; how to plan waiting, party size and the trip back together.' },
      { href: '/food/mushroom-pork-soup/', tag: 'Mushroom pork thick soup', title: 'Pingtung Night Market mushroom pork thick soup', text: 'What to ask about thickening, ingredients and allergies in thick soup, and what to confirm before takeaway.' },
      { href: '/food/aiyu-and-desserts/', tag: 'Aiyu jelly ice', title: 'Pingtung Night Market aiyu jelly ice and ice desserts', text: 'Listed by the official source as a must-order; portion size, ice level and takeaway planning for dessert.' },
      { href: '/food/late-night-food/', tag: 'Late-night food', title: 'How to check late-night food at Pingtung Night Market', text: 'The difference between the official district listing and each shop\'s own hours, and what to ask in the evening and at night.' },
      { href: '/food/pingtung-night-markets/', tag: 'Market list', title: 'Pingtung night markets list: townships and operating days', text: 'The official "Pingtung is Great" list of Pingtung City Tourist Night Market and the township markets, with their locations and operating days.' },
      { href: '/food/wandan-night-market/', tag: 'Wandan', title: 'Wandan Night Market: operating days and location', text: 'The official list\'s operating days and location for Wandan Night Market, compared with the Xinzhuang and Shepi markets in the same township.' },
      { href: '/food/vegetarian-and-dietary/', tag: 'Dietary needs', title: 'Vegetarian and dietary needs at Pingtung Night Market', text: 'You cannot judge it from a dish name; broth, fillings, sauces and shared utensils must be asked about shop by shop.' },
      { href: '/food/eating-on-a-budget/', tag: 'Budget', title: 'Budgeting a meal at Pingtung Night Market', text: 'There is no official menu price; check unit prices and portions first, then decide according to your own budget.' },
      { href: '/food/first-visit-order/', tag: 'First visit', title: 'First visit to Pingtung Night Market: what to order first', text: 'Use the official must-order types as a clue, and decide first between tasting snacks and sitting down for a meal.' }
    ],
    title: 'Pingtung Night Market Food Guide: Signature Snacks and Ordering Checks',
    description: 'Get to know steamed ba-wan, mushroom pork thick soup, Shantou hot pot and aiyu jelly ice from the Pingtung County Government travel introduction; ordering, portions, allergies and each vendor\'s opening must be confirmed shop by shop.',
    breadcrumb: 'Must-eat food',
    kicker: 'Must-eat list',
    h1: 'Pingtung Night Market Food Guide: Signature Snacks and Ordering Checks',
    lead: 'Start by separating "which kind of food you want" from "which shop to go to". The county government travel page introduces the district\'s signature foods; this guide offers ways to choose and order, and lists no unverified shop rankings or menu prices.',
    sections: [
      {
        heading: 'The four kinds of food introduced officially',
        paragraphs: [
          'Steamed ba-wan, mushroom pork thick soup, Shantou hot pot and aiyu jelly ice are all food types explicitly listed in the county government\'s night market introduction. They can be a clue for a first visit, but that does not mean every shop offers these four items, nor that they are available at any hour.'
        ]
      },
      {
        heading: 'First decide: taste snacks, or sit down for a meal',
        paragraphs: [
          'If you want to try several kinds, check portion sizes first and budget your appetite; if you plan to have hot pot, factor waiting and dining time into your trip back. Whether sharing, splitting portions or takeaway can be arranged is up to each shop.'
        ]
      },
      {
        heading: 'With dietary restrictions, ask down to the ingredients',
        paragraphs: [
          'Vegetarian and allergy needs cannot be judged from a dish name alone. Ask the shop about the broth, meat filling, sauces, thickening, utensils and cross-contact; if you cannot get a clear answer, choose something else you can confirm.'
        ]
      },
      {
        heading: 'Finally, check hours, prices and payment',
        paragraphs: [
          'Once you have found your target shop, confirm that day\'s opening, last order time and whether items have sold out. Check unit prices, portions and payment methods on site, and do not treat the district\'s opening listing or this guide as a shop\'s promise of supply.'
        ]
      }
    ],
    tips: [
      {
        title: 'Leave some appetite',
        text: 'Order one suitable portion first, then decide whether to add more; that is more flexible than buying everything on a list.'
      },
      {
        title: 'Do not judge ingredients from images',
        text: 'The images on this site are geometric illustrations; they cannot prove actual recipes, portions or allergens.'
      }
    ],
    faqs: [
      {
        q: 'Is there a fixed ranking of must-eat shops?',
        a: 'No. This guide organises food types based on official introductions and has no verified list of that day\'s vendors sufficient for a recommendation.'
      },
      {
        q: 'Can I judge vegetarian food from the dish name?',
        a: 'No. The broth, fillings and sauces still need to be asked about shop by shop, and you should also confirm shared utensils and cross-contact.'
      },
      {
        q: 'Do I need to budget a single meal cost in advance?',
        a: 'There is no unified menu price; look at each shop\'s unit prices and portions first, then decide according to your own budget.'
      }
    ],
    related: [
      {
        href: '/transport/',
        label: 'Pingtung Night Market transport and parking guide',
        note: 'Confirm transport, legal parking and the trip back based on your actual starting point.'
      },
      {
        href: '/hours/',
        label: 'Pingtung Night Market opening hours and best times to visit',
        note: 'Official hours, crowd rhythms and a rainy-day plan in one place.'
      },
      {
        href: '/#eat',
        label: 'Back to home · What to eat',
        note: 'See the homepage version of the food overview and the full district introduction.'
      }
    ],
    bodyNote: 'Sources checked 26 October 2026. Opening and access conditions may change; please confirm with official sources and your target shops before you set out.'
  },
  {
    slug: 'transport',
    path: 'transport',
    kind: 'hub',
    children: [
      { href: '/transport/pingtung-station-walk/', tag: 'Walking', title: 'Pingtung Station to Pingtung Night Market', text: 'The official addresses of the station and the bus terminal, exits and accessible facilities, and how to look up the route.' },
      { href: '/transport/parking-guide/', tag: 'Parking', title: 'Pingtung Night Market parking guide', text: 'A summary of the public off-street car park names, spaces and rates announced by the county government, and what still needs to be confirmed on site.' },
      { href: '/transport/from-kaohsiung/', tag: 'Intercity', title: 'Kaohsiung to Pingtung Night Market', text: 'Official information on TRA, intercity buses and THSR transfers, plus common route misunderstandings.' },
      { href: '/transport/thsr-zuoying-transfer/', tag: 'THSR transfer', title: 'THSR Zuoying transfer to TRA for Pingtung', text: 'The official page\'s Zuoying Station address, business hours and transfer note for Xinzuoying, plus the frequency this site has not verified.' },
      { href: '/transport/pingtung-city-bus/', tag: 'City bus', title: 'Pingtung city bus: the 32 routes', text: 'The 32 routes and 2 operators as compiled on the official page, plus the frequency details officials do not provide.' },
      { href: '/transport/pingtung-transfer-station/', tag: 'Bus terminal', title: 'Pingtung Transfer Station: address and service hours', text: 'The Pingtung Bus counter at No. 45 Guangfu Road, its telephone and weekday/holiday hours, and the platform details that could not be confirmed.' },
      { href: '/transport/from-kaohsiung-airport/', tag: 'Airport', title: 'From Kaohsiung Airport to Pingtung Night Market', text: 'The official MRT, TRA and intercity bus transfer combinations, plus the journey times this site has not verified.' },
      { href: '/transport/scooter-and-bike/', tag: 'Scooter & bike', title: 'Scooters and bikes near Pingtung Night Market', text: 'The county government\'s official scooter spaces and public bike information; parking around the market still needs on-site confirmation.' },
      { href: '/transport/drop-off-and-pickup/', tag: 'Drop-off', title: 'Drop-off and pick-up at Pingtung Night Market', text: 'There is no officially designated drop-off point; how to stop legally under road traffic rules and registered car park guidance.' }
    ],
    title: 'Pingtung Night Market Transport and Parking: A Pre-trip Check Guide',
    description: 'Transport planning for the night market at No. 36, Minzu Road, Pingtung City: confirm station exits, schedules, legal parking and drop-off points, and plan around your actual starting point and mobility needs.',
    breadcrumb: 'Getting there & parking',
    kicker: 'Getting there',
    h1: 'Pingtung Night Market Transport and Parking: A Pre-trip Check Guide',
    lead: 'The destination is the tourist night market at No. 36, Minzu Road, Jinquan Village, Pingtung City. Decide your own starting point and how you will get back first, then plan the route; this guide does not treat the location coordinates as a car park or a vehicle entrance.',
    sections: [
      {
        heading: 'First confirm it is the one on Minzu Road in Pingtung City',
        paragraphs: [
          'The map location coordinates are 22.6698878, 120.4898724, and the Plus Code is MF9Q+XW. When searching for navigation, verify Pingtung City and No. 36, Minzu Road so you do not set another night market in the county as your destination.'
        ]
      },
      {
        heading: 'Plan from Pingtung Station or your accommodation',
        paragraphs: [
          'Build that day\'s route from your actual exit or street address, and check intersections, pedestrian paths, luggage and mobility needs. Do not replace your actual starting point with a fixed "number of minutes", and no segment of the route is guaranteed to be accessible.'
        ]
      },
      {
        heading: 'Taking the railway, buses or intercity transfers',
        paragraphs: [
          'Check that day\'s services, transfer locations and last trains or buses with each operator; the night market address is not a station name. If a THSR transfer is needed, count the connections and waiting times for each leg separately.'
        ]
      },
      {
        heading: 'Driving, drop-offs and legal parking',
        paragraphs: [
          'This guide has no verified specific car park, rate or free space it can recommend. Check the operator and on-site notices first, and agree on a permitted drop-off point; do not stop temporarily in front of shops or in narrow lanes. Cyclists and scooter riders must also follow on-site instructions.'
        ]
      }
    ],
    tips: [
      {
        title: 'Remember your return conditions',
        text: 'Check the last service or your pick-up arrangement before setting out, so you do not find after eating that you cannot connect.'
      },
      {
        title: 'Navigation is not parking permission',
        text: 'Even if a map can reach a point, you still need to confirm whether vehicles may enter, stop or park there.'
      }
    ],
    faqs: [
      {
        q: 'How long is the walk from the train station?',
        a: 'It varies with your actual exit, intersections and walking needs; estimate from that day\'s route rather than using a single fixed time.'
      },
      {
        q: 'Which car parks have been verified?',
        a: 'There is currently no verified data on specific car parks, rates and free spaces sufficient to recommend here; please check legal car parks and on-site notices directly.'
      },
      {
        q: 'Can I just drive to the coordinates and get out?',
        a: 'Not necessarily. The coordinates indicate the night market\'s location, not a verified vehicle entrance or a legal drop-off spot.'
      }
    ],
    related: [
      {
        href: '/hours/',
        label: 'Pingtung Night Market opening hours and best times to visit',
        note: 'Knowing when it opens lets your transport plans line up.'
      },
      {
        href: '/food/',
        label: 'Pingtung Night Market must-eat food recommendations',
        note: 'Once you are there, check the list and decide which bowl to start with.'
      },
      {
        href: '/#map',
        label: 'Back to home · Map',
        note: 'See the Google Maps location and surrounding streets directly.'
      }
    ],
    bodyNote: 'Sources checked 26 October 2026. Opening and access conditions may change; please confirm with official sources and your target shops before you set out.'
  },
  {
    slug: 'hours',
    path: 'hours',
    kind: 'hub',
    children: [
      { href: '/visit/best-time-to-visit/', tag: 'Timing', title: 'Go in the daytime or at night?', text: 'Decide your timing by food type, crowds and return conditions, not by a single set of opening hours.' },
      { href: '/visit/how-long-to-stay/', tag: 'How long', title: 'How long to spend at Pingtung Night Market', text: 'There is no stall-wide official schedule; estimate from food types, return conditions and mobility needs.' },
      { href: '/visit/rainy-day-plan/', tag: 'Rainy day', title: 'Pingtung Night Market rainy-day plan', text: 'Officially published indoor sights in the city and how to adjust for rain; the market-side details the officials do not provide.' },
      { href: '/visit/accessibility-and-needs/', tag: 'Accessibility', title: 'Accessibility and special needs at Pingtung Night Market', text: 'Officially listed station-side facilities and county transport resources for special needs; off-station stretches need on-site checks.' }
    ],
    title: 'Pingtung Night Market Opening Hours: How to Read Official and Map Listings',
    description: 'Explaining the Pingtung Night Market official travel page\'s 10:30–00:00 and the Google Maps 24-hour listing separately; distinguishing the district, vendors, shop closures and pre-trip checks for rain.',
    breadcrumb: 'Opening hours',
    kicker: 'Opening hours',
    h1: 'Pingtung Night Market Opening Hours: How to Read Official and Map Listings',
    lead: '"What time does Pingtung Night Market open?" has two layers: how the district is labelled in the data, and when the shop you want to visit serves food today. Look at the difference between these two sources first, then confirm your target shop, so you do not mistake a location\'s hours for a guarantee of a meal.',
    sections: [
      {
        heading: 'Two sources, and how each one words it',
        paragraphs: [
          'The Pingtung County Government\'s "Pingtung Travel" page lists 10:30–00:00. The Google Maps location snapshot checked on 26 October 2026 shows 24 hours, seven days a week. This guide keeps both sources and their difference, and does not merge them into a single unified vendor timetable.'
        ]
      },
      {
        heading: 'Daytime, night-time and individual shop closures',
        paragraphs: [
          'If you have a specific target, confirm with that shop its opening, days off, last order time and whether items have sold out. With no verified timetable for all vendors, you cannot assume which time band offers the fullest choice; a location showing "open" also does not prove that a particular shop is serving food.'
        ]
      },
      {
        heading: 'On holidays or in bad weather, check which layer of information',
        paragraphs: [
          'During festivals or special events, check official notices first; whether a shop is serving is a question for the shop. When there is a weather warning, check local government and transport operator information as well, and do not assume that access, dining or the trip back is unaffected just because a map still shows the place as open.'
        ]
      },
      {
        heading: 'Keep your itinerary flexible',
        paragraphs: [
          'Keep your main dining goal fixed and treat other foods or a stroll as optional additions. Waiting, dining and transport connections all affect how long you stay, so there is no need to set a target number of hours to eat your way through the whole street.'
        ]
      }
    ],
    tips: [
      {
        title: 'Ask about last order first',
        text: 'Closing time is not necessarily when last orders are taken or food runs out; asking your target shop directly is clearest.'
      },
      {
        title: 'Keep the two times separate',
        text: 'Note down the shop\'s hours and your last service home, and do not use the district listing as a substitute for either.'
      }
    ],
    faqs: [
      {
        q: 'Google shows 24 hours, so can I eat there in the early morning?',
        a: 'You cannot judge from that alone. The 24-hour entry is the location listing at the time it was checked; first confirm whether the shop you want serves food in the early morning.'
      },
      {
        q: 'The official source says until 00:00 — do all shops close together?',
        a: 'There is no such confirmation. The official travel page lists night market information; each shop\'s days off, last order time and sold-out situation must be asked separately.'
      },
      {
        q: 'Which time band is guaranteed to be the most complete?',
        a: 'There is currently no verified timetable for all vendors, so no single best time that suits everyone can be guaranteed.'
      }
    ],
    related: [
      {
        href: '/food/',
        label: 'Pingtung Night Market must-eat food recommendations',
        note: 'This piece has tips on what to eat when things flow best.'
      },
      {
        href: '/transport/',
        label: 'Pingtung Night Market transport and parking guide',
        note: 'Before deciding what time to set out, see how to get there and where to park.'
      },
      {
        href: '/#plan',
        label: 'Back to home · How to explore',
        note: 'See the four-step suggested walking route.'
      }
    ],
    bodyNote: 'Sources checked 26 October 2026. Opening and access conditions may change; please confirm with official sources and your target shops before you set out.'
  }
];
