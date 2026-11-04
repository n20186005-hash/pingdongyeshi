import type { GuideArticle } from '../types';

export const foodEn: GuideArticle[] = [
  {
    slug: 'pingtung-meatballs',
    path: 'food/pingtung-meatballs',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Pingtung Night Market Meatballs | Steamed Ba-wan Guide',
    description:
      'Both the Pingtung City Office and the county handbook mention the ba-wan on Minzu Road; this guide explains what the official sources actually say, how to find steamed ba-wan, portion sizes and what to ask about sauce allergies, and why this site does not list shop rankings.',
    breadcrumb: 'Ba-wan',
    kicker: 'Steamed ba-wan',
    h1: 'Pingtung Night Market Meatballs: How to Order and Check Steamed Ba-wan',
    lead:
      'If you want to eat ba-wan at Pingtung Night Market, first be clear that what you are looking for is the "steamed" style the official sources write about, then ask whether it is available today and whether it has sold out. This piece lays out what the official material actually says and does not say, plus four things to ask before ordering.',
    sections: [
      {
        heading: 'How the official material describes ba-wan',
        paragraphs: [
          'The Pingtung City Office tourism attraction page describes Minzu Road as "gathering a hundred or so food stalls, with ba-wan, chicken rice, zongzi, Shantou hot pot, tea drinks, ice desserts and more all available", and lists the night market address as No. 36, Minzu Road, Pingtung City.',
          'The "Pingtung Travel" handbook published by the Pingtung County Government lists "steamed" ba-wan as a must-order staple at Pingtung Night Market, alongside aiyu jelly ice, mushroom pork thick soup and Shantou hot pot. Both official sources mention ba-wan, and neither names a particular shop.'
        ]
      },
      {
        heading: 'Steamed ba-wan: a different name, a different thing to look for',
        paragraphs: [
          'The official handbook uses the name "steamed" ba-wan. Ba-wan made in different ways may differ in texture, sauce and hours of availability, so asking directly "do you have steamed ba-wan?" is usually more likely to get you the kind you want than just saying "ba-wan".',
          'This site has no verified data on any shop\'s recipe or taste, so it does not describe a particular shop\'s skin, filling or sauce. The actual method is always what you see and ask about in the shop that day.'
        ]
      },
      {
        heading: 'Four things to ask before ordering',
        bullets: [
          'Whether ba-wan is available today, and whether the stall closes early once it sells out.',
          'How many pieces per portion and the unit price (this site lists no unverified prices).',
          'Whether the sauce and toppings contain garlic, coriander, seafood or other common allergens.',
          'Eat in or take away; and for takeaway, whether the sauce is packed separately.'
        ]
      },
      {
        heading: 'Vegetarian and allergies: ask down to the ingredients, do not go by the name',
        paragraphs: [
          'A ba-wan\'s skin, filling and sauce may all contain animal or seafood ingredients, and shared utensils can also cause cross-contact. If you have dietary restrictions, confirm the filling, sauce and utensils item by item with the shop; if you cannot get a clear answer, choose something else you can confirm.'
        ]
      }
    ],
    tips: [
      { title: 'Use "steamed" as your keyword', text: 'The official handbook says steamed ba-wan; asking for steamed directly is more precise than just asking for ba-wan.' },
      { title: 'Order one portion first, then decide', text: 'Ba-wan is a tasting-type snack; leave some appetite for the other stalls along the same road.' }
    ],
    faqs: [
      {
        q: 'Are there any recommended ba-wan shops?',
        a: 'The official material currently names no shop, and this site does not substitute blog or rating lists; go by on-site information and shop notices.'
      },
      {
        q: 'Is all the ba-wan at Pingtung Night Market steamed?',
        a: 'The official handbook lists "steamed" ba-wan. Whether other methods exist is up to each shop and is not verified by this site.'
      },
      {
        q: 'Can ba-wan be taken away?',
        a: 'It is up to each shop. Ask about the container and whether the sauce is separate, and how soon after takeaway it should be eaten.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/food/mushroom-pork-soup/', label: 'How to order mushroom pork thick soup', note: 'Also an officially listed thick-soup snack, with similar allergy points to ask about.' },
      { href: '/hours/', label: 'How to read opening hours', note: 'Hours differ by shop, so check once before you set out.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourism attractions (lists ba-wan and other snacks, and No. 36, Minzu Road)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, Japanese edition (lists steamed ba-wan as a must-order)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_jp.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, English edition',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_en.pdf'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Official pages and handbooks may be updated; for availability, opening hours and prices, please go by on-site information and shop notices.'
  },
  {
    slug: 'chicken-rice',
    path: 'food/chicken-rice',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Pingtung Night Market Chicken Rice | A Minzu Road Dining and Side-dish Guide',
    description:
      'The Pingtung City Office lists chicken rice as one of the signature snacks on Minzu Road; this guide explains the official wording, how to order a one-bowl meal, seating and sharing arrangements, and how to check the accompanying soup and sliced cold cuts.',
    breadcrumb: 'Chicken rice',
    kicker: 'Chicken rice',
    h1: 'Pingtung Night Market Chicken Rice: Dining and Side Dishes on Minzu Road',
    lead:
      'Chicken rice is one of the Minzu Road snacks listed by the Pingtung City Office. It is usually a one-bowl meal, which also decides your seating, accompanying soup and side dishes; the planning is different from tasting snacks you eat while walking.',
    sections: [
      {
        heading: 'How the official material mentions chicken rice',
        paragraphs: [
          'The Pingtung City Office tourism attraction page describes Minzu Road as "gathering a hundred or so food stalls, with ba-wan, chicken rice, zongzi, Shantou hot pot, tea drinks, ice desserts and more all available".',
          'When introducing market snacks, a Pingtung County Government publication also puts "chicken rice" and soups in the same dining context. Neither official source names a particular shop, nor describes portions or taste in more detail.'
        ]
      },
      {
        heading: 'How to plan a one-bowl meal',
        paragraphs: [
          'Chicken rice is usually the main dish, and ordering it also decides whether to add soup, side dishes or freshly sliced hei-bai-qie (mixed cold cuts). Look at the shop\'s portions and on-site prices first, then decide how many items to order; this makes it easier to control your budget and appetite than ordering everything on a list.',
          'An official publication uses combinations like "ba-wan with hei-bai-qie". Hei-bai-qie is a freshly sliced side dish; the items offered, portions and pricing are all decided by the shop, so ask clearly before ordering.'
        ]
      },
      {
        heading: 'Seating, sharing and takeaway',
        bullets: [
          'First check whether there is seating for eating in, and whether you order at the counter first or find a seat first.',
          'When several people are sharing, ask whether side dishes can be split or divided into several portions.',
          'For takeaway, ask about the container type, whether the broth is packed separately, and how transport time affects the texture.'
        ]
      },
      {
        heading: 'Accompanying soup and allergies',
        paragraphs: [
          'The soup base, meat preparation and sauces of an accompanying soup may all contain common allergens, and vegetarian needs cannot be judged from the dish name alone. If you have dietary restrictions, ask item by item, including shared utensils and cross-contact.'
        ]
      }
    ],
    tips: [
      { title: 'Check the portion before ordering soup', text: 'The main dish portion decides how much you can still eat; see how big a bowl is before deciding on side dishes.' },
      { title: 'If it is a full meal, allow time', text: 'Sitting down for a meal takes up time you could spend exploring the night market, so plan what comes next in advance.' }
    ],
    faqs: [
      {
        q: 'Is chicken rice the signature of Pingtung Night Market?',
        a: 'The Pingtung City Office lists it as one of the snacks on Minzu Road. The official material does not mark it as the only signature, and this site does not rank them.'
      },
      {
        q: 'How much is a portion?',
        a: 'This site lists no unverified prices. Please go by the shop\'s on-site signs or that day\'s notices.'
      },
      {
        q: 'Can I take away just one bowl?',
        a: 'It is up to each shop. Check the container, whether you need to wait, and the recommended time to eat it after takeaway.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/food/pingtung-meatballs/', label: 'How to order ba-wan', note: 'An official publication once described market snack combinations as ba-wan with hei-bai-qie.' },
      { href: '/transport/', label: 'Getting there & parking', note: 'For a sit-down meal, plan your trip back and parking together.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourism attractions (lists chicken rice and other snacks)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Pingtung County Government publication (mentions chicken rice and soups in market snack wording)',
        href: 'https://www-ws.pthg.gov.tw/Upload/2015pthg/33/relfile/7937/12052/f3a1cfa1-434a-45f1-b02a-f857eec11b52.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Haohao" night market directory (night market extent and opening listing)',
        href: 'https://www.amazing-pingtung.com/bzr'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Official pages and publications may be updated; for availability, opening hours and prices, please go by on-site information and shop notices.'
  },
  {
    slug: 'shantou-hotpot',
    path: 'food/shantou-hotpot',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Pingtung Night Market Shantou Hot Pot | Waiting, Sharing and the Trip Back',
    description:
      'Both the official handbook and the Pingtung City Office list Shantou hot pot as a signature snack on Minzu Road; this guide explains that it is a sit-down meal, and how to plan waiting, party size, time and transport together.',
    breadcrumb: 'Shantou hot pot',
    kicker: 'Shantou hot pot',
    h1: 'Pingtung Night Market Shantou Hot Pot: Waiting, Sharing and the Trip Back',
    lead:
      'Shantou hot pot is listed in the official handbook as one of the must-order items at Pingtung Night Market, and it is one of the few things here that requires sitting down and taking a while to finish. You cannot plan it by "is it open" alone; you also need to factor in waiting and the trip back.',
    sections: [
      {
        heading: 'How the official material describes Shantou hot pot',
        paragraphs: [
          'The Pingtung County Government "Pingtung Travel" handbook lists Shantou hot pot as a must-order staple at Pingtung Night Market, alongside aiyu jelly ice, mushroom pork thick soup and steamed ba-wan.',
          'The Pingtung City Office tourism attraction page puts Shantou hot pot in its list of Minzu Road snacks. Neither official source names a shop, nor lists prices or what the broth contains.'
        ]
      },
      {
        heading: 'This is a sit-down meal',
        paragraphs: [
          'Hot pot takes longer to eat than a tasting snack, and the number of people also affects whether a pot can be started and whether you share one. First confirm that day\'s serving method, any minimum spend or shared-pot rules, then decide whether to put this meal into your itinerary.',
          'This site has no verified shop data, so it does not provide broth details, prices or a recommended list. The actual rules are always what the shop announces that day.'
        ]
      },
      {
        heading: 'Count waiting and the trip back together',
        bullets: [
          'Waiting times may get longer around holidays; ask on site how long the wait is.',
          'Add dining time to your trip-back plan, and note down your last service or pick-up time first.',
          'If you drive there, consider parking location and dining time together.'
        ]
      },
      {
        heading: 'Shared pots, vegetarian and allergies',
        paragraphs: [
          'When a hot pot is shared, the broth, meat and seafood affect one another, and vegetarian needs are usually the hardest to solve just by swapping dishes. Before ordering, ask about the broth ingredients, whether a separate pot is possible, and the sauce and topping list.'
        ]
      }
    ],
    tips: [
      { title: 'Ask about the wait before planning your itinerary', text: 'Hot pot waiting times are not fixed; ask first, then decide whether to wait.' },
      { title: 'Mention vegetarian first', text: 'Sharing a pot affects vegetarian restrictions the most, so ask clearly before you sit down.' }
    ],
    faqs: [
      {
        q: 'Are there any recommended Shantou hot pot shops?',
        a: 'The official material names no shop, and this site does not recommend via blog or rating lists. Please go by on-site information.'
      },
      {
        q: 'Can one person eat there?',
        a: 'It is up to each shop. Some shops may have a minimum number of people to start a pot or portion limits, so ask before sitting down.'
      },
      {
        q: 'How much time should I allow?',
        a: 'This site has no verified dining-time data. Please estimate for yourself based on that day\'s wait and your return conditions.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/transport/parking-guide/', label: 'Parking guide', note: 'Driving to eat hot pot, plan parking and time together.' },
      { href: '/food/late-night-food/', label: 'How to check late-night hours', note: 'Before going in the evening, confirm that day\'s opening with the shop.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, Japanese edition (lists Shantou hot pot as a must-order)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_jp.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, English edition',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_en.pdf'
      },
      {
        label: 'Pingtung City Office · Tourism attractions (lists Shantou hot pot and other snacks)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Official pages and handbooks may be updated; for availability, opening hours and prices, please go by on-site information and shop notices.'
  },
  {
    slug: 'mushroom-pork-soup',
    path: 'food/mushroom-pork-soup',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Pingtung Night Market Mushroom Pork Thick Soup | Ordering and Allergy Checks',
    description:
      'Both the official handbook and the county publication mention mushroom pork thick soup; this guide explains the thickening and ingredients to ask about in thick soups, the staple options often paired with them, and what to watch for with takeaway.',
    breadcrumb: 'Mushroom pork thick soup',
    kicker: 'Mushroom pork thick soup',
    h1: 'Pingtung Night Market Mushroom Pork Thick Soup: Ordering and Allergy Checks',
    lead:
      'Mushroom pork thick soup appears in both the Pingtung County Government\'s travel handbook and its publication, a type the official sources mention repeatedly. Thick soup involves thickening, ingredients and staple pairings, so the way to ask is a little different from other snacks.',
    sections: [
      {
        heading: 'How the official material describes mushroom pork thick soup',
        paragraphs: [
          'The Pingtung County Government "Pingtung Travel" handbook lists mushroom pork thick soup as one of the must-order items at Pingtung Night Market, alongside aiyu jelly ice, Shantou hot pot and steamed ba-wan.',
          'Another Pingtung County Government publication on the market theme describes market snacks with "the fried rice inside a bowl of mushroom pork thick soup". The official material can show the context in which this dish is mentioned, but it names no shop and gives no recipe or portion.'
        ]
      },
      {
        heading: 'What you really need to ask about in thick soup: thickening and ingredients',
        paragraphs: [
          'A thick soup gets its consistency from thickening, and the ingredients may include meat, bamboo shoots, mushrooms and seafood. None of this can be judged from the dish name and needs to be confirmed directly with the shop, especially for anyone concerned about gluten, seafood or specific meats.'
        ]
      },
      {
        heading: 'Paired staples and portions',
        bullets: [
          'First ask whether the shop has staple options to go with it, and whether they are ordered separately or come as a fixed combination.',
          'Confirm the portion size of one bowl, then decide whether to order other snacks as well.',
          'If you want it as a meal, look at the on-site prices and portions first; this site lists no unverified prices.'
        ]
      },
      {
        heading: 'Takeaway and eating time',
        paragraphs: [
          'The texture of thickened foods changes over time after takeaway, and the longer the transport and wait, the more noticeable it is. Before taking away, ask whether the container is sealed and whether the soup and ingredients are packed separately, and confirm the shop\'s recommended eating time.'
        ]
      }
    ],
    tips: [
      { title: 'Ask about ingredients, not the dish name', text: 'You cannot judge the contents of a thick soup from its name; ask directly which bamboo shoots, mushrooms and meats it has.' },
      { title: 'Eat takeaway sooner rather than later', text: 'Thickening thins or clumps if left too long; check the transport time before deciding.' }
    ],
    faqs: [
      {
        q: 'Is mushroom pork thick soup vegetarian?',
        a: 'You cannot judge from the dish name. Pork thick soup usually contains meat, so for vegetarian needs ask the shop directly about the broth and ingredients.'
      },
      {
        q: 'How much is a bowl?',
        a: 'This site lists no unverified prices; please go by the shop\'s on-site signs.'
      },
      {
        q: 'Can I buy just the soup without a staple?',
        a: 'It is up to each shop; ask whether there is an order-alone option or portion limit.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/food/pingtung-meatballs/', label: 'How to order ba-wan', note: 'The official handbook lists ba-wan and thick soup together as must-order types.' },
      { href: '/visit/best-time-to-visit/', label: 'Go in the daytime or at night', note: 'The hours when thick soup is served may differ from what you expect.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, Japanese edition (lists mushroom pork thick soup as a must-order)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_jp.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, English edition',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_en.pdf'
      },
      {
        label: 'Pingtung County Government publication (market snack description mentioning mushroom pork thick soup and fried rice)',
        href: 'https://www-ws.pthg.gov.tw/Upload/2015pthg/33/relfile/7937/12052/f3a1cfa1-434a-45f1-b02a-f857eec11b52.pdf'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Official pages and publications may be updated; for availability, opening hours and prices, please go by on-site information and shop notices.'
  },
  {
    slug: 'aiyu-and-desserts',
    path: 'food/aiyu-and-desserts',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Pingtung Night Market Aiyu Jelly Ice and Desserts | How to Plan After-meal Sweets',
    description:
      'The official handbook lists aiyu jelly ice as one of the must-order items at Pingtung Night Market, and the Pingtung City Office also mentions tea drinks and ice desserts; this guide explains portion sizes, ice levels, takeaway and allergy checks for after-meal sweets.',
    breadcrumb: 'Aiyu jelly ice & sweets',
    kicker: 'Aiyu jelly & sweets',
    h1: 'Pingtung Night Market Aiyu Jelly Ice and Desserts: How to Plan After-meal Sweets',
    lead:
      'Aiyu jelly ice is one of the must-order items listed in the official handbook, and the Pingtung City Office\'s snack list also mentions tea drinks and ice desserts. Sweets are usually the last stop of your itinerary, and the planning is different from a main meal.',
    sections: [
      {
        heading: 'How the official material describes aiyu jelly ice and ice desserts',
        paragraphs: [
          'The Pingtung County Government "Pingtung Travel" handbook lists aiyu jelly ice as one of the must-order staples at Pingtung Night Market, alongside mushroom pork thick soup, Shantou hot pot and steamed ba-wan.',
          'When describing the snacks on Minzu Road, the Pingtung City Office tourism attraction page also mentions "tea drinks, ice desserts". Neither official source names a shop, nor lists toppings or prices.'
        ]
      },
      {
        heading: 'Where to place it in your itinerary',
        paragraphs: [
          'Ice desserts and sweets usually come after savoury food. If you plan to eat at several stalls, leave a little appetite for dessert; that is more practical than finding at the end that you cannot eat any more.'
        ]
      },
      {
        heading: 'Ask clearly about ice level, sweetness and toppings',
        bullets: [
          'Whether the ice level and sweetness can be adjusted is usually best asked when ordering.',
          'Whether the toppings contain nuts, dairy or particular fruits; anyone with allergies should confirm item by item.',
          'For vegetarian or fully plant-based needs, ask down to the toppings and shared utensils.'
        ]
      },
      {
        heading: 'Takeaway and weather',
        paragraphs: [
          'Ice desserts melt quickly after takeaway, so ask about the container type and the shop\'s recommended eating time. If it rains or the weather is poor, also check indoor seating and takeaway options first; for related planning, see the timing guide.'
        ]
      }
    ],
    tips: [
      { title: 'Save the last bit of appetite', text: 'Dessert is the last stop, so do not fill up completely on the main dishes first.' },
      { title: 'Mention the ice level first', text: 'Ice level, sweetness and toppings can often be adjusted when ordering; ask before you order.' }
    ],
    faqs: [
      {
        q: 'Is aiyu jelly ice unique to Pingtung Night Market?',
        a: 'Aiyu is a common dessert in Taiwan; the official handbook lists aiyu jelly ice as one of the must-order items at Pingtung Night Market, but this site does not claim it is unique to here.'
      },
      {
        q: 'Can I adjust the sweetness or ice level?',
        a: 'It is up to each shop. Asking directly when ordering is most accurate.'
      },
      {
        q: 'Are there any recommended dessert shops?',
        a: 'The official material names no shop, and this site does not recommend via blog or rating lists.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/food/late-night-food/', label: 'How to check late-night hours', note: 'The hours when desserts are served are not necessarily the same as for main meals.' },
      { href: '/visit/best-time-to-visit/', label: 'Go in the daytime or at night', note: 'Weather and timing affect how you plan ice desserts.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, Japanese edition (lists aiyu jelly ice as a must-order)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_jp.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, English edition',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_en.pdf'
      },
      {
        label: 'Pingtung City Office · Tourism attractions (mentions tea drinks, ice desserts)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Official pages and handbooks may be updated; for availability, opening hours and prices, please go by on-site information and shop notices.'
  },
  {
    slug: 'late-night-food',
    path: 'food/late-night-food',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Pingtung Night Market Late-night Guide | How to Check Evening and Night Hours',
    description:
      'The Pingtung County Government night market directory lists the Pingtung City tourist night market as open every day, 24 hours, and notes that hours vary by each shop; this guide explains what to confirm before going at night.',
    breadcrumb: 'Late-night hours',
    kicker: 'Late-night food',
    h1: 'Pingtung Night Market Late-night Guide: How to Check Evening and Night Hours',
    lead:
      'The official directory says "open every day, 24 hours (varies by each shop\'s own hours)". This has two layers of meaning: a district listing does not mean every stall is open, and going at night still requires checking shop by shop.',
    sections: [
      {
        heading: 'What the official listing actually says',
        paragraphs: [
          'The Pingtung County Government "Pingtung Haohao" night market directory lists the Pingtung City tourist night market as "the Minzu Road and Minquan Road section, Pingtung City", with the opening listing "open every day, 24 hours (varies by each shop\'s own hours)". Another Pingtung County Government publication also labels the Pingtung tourist night market as "24 hours".',
          'This listing is about the district, not a timetable for all vendors. The official sources publish no schedule per shop, nor any fixed weekly closing day.'
        ]
      },
      {
        heading: '"24 hours" does not mean every stall is open',
        bullets: [
          'First confirm whether the shop you have in mind is open that day.',
          'Ask about the last order time and whether items may sell out early.',
          'Do not treat the district listing as proof that a shop is currently serving food.'
        ]
      },
      {
        heading: 'Three things to confirm together when going at night',
        bullets: [
          'Getting back: the official opening hours for TRA Pingtung Station are 04:50 to 00:40, so think in advance about how to get around after the last train.',
          'Parking: the roadside parking charge hours announced by the Pingtung County Government are 08:00 to 22:00 daily, with separate parking rules and on-site controls at night.',
          'Pedestrian and traffic flow: lighting and foot traffic at night differ from daytime, so take extra care when walking and crossing the road.'
        ]
      },
      {
        heading: 'Weather and safety',
        paragraphs: [
          'During a weather warning or a special event, check local government and transport operator notices first. If it is already late after eating, prefer routes that are well lit and busier, and avoid lingering for long in unfamiliar alleys.'
        ]
      }
    ],
    tips: [
      { title: 'Lock in one shop first', text: 'Night-time choices are fewer, so deciding your main target before heading out is more efficient than searching as you walk.' },
      { title: 'Put getting back first', text: 'Confirm the last service and pick-up time first, then decide how long to eat.' }
    ],
    faqs: [
      {
        q: 'Is there definitely food in the early morning?',
        a: 'You cannot reason that way. The official listing is the district\'s opening hours, and notes that they vary by each shop, so confirm your target shop first.'
      },
      {
        q: 'Does the night market have a fixed weekly closing day?',
        a: 'The official directory lists it as open every day and does not list a fixed closing day; individual shop closures must be confirmed directly with the shop.'
      },
      {
        q: 'Is there a parking charge at night?',
        a: 'The roadside parking charge hours announced by the Pingtung County Government are 08:00 to 22:00 daily. Night-time parking is still subject to on-site markings and control rules.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/visit/best-time-to-visit/', label: 'Go in the daytime or at night', note: 'Decide your timing by food type and return conditions.' },
      { href: '/transport/parking-guide/', label: 'Parking guide', note: 'A summary of night-time parking and roadside charging rules.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Pingtung Haohao" night market directory (Minzu Road and Minquan Road section; open every day, 24 hours, varies by each shop\'s own hours)',
        href: 'https://www.amazing-pingtung.com/bzr'
      },
      {
        label: 'TRA · Pingtung Station station and surrounding information (opening hours 04:50–00:40)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      },
      {
        label: 'Pingtung County Government · roadside parking rates and charging hours explanation',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=528607F80E455D7F&s=45207325E50ABB92&sms=9F3D64DC575DFEEC'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Official pages may be updated; for opening, charges and transport schedules, please go by on-site information and official notices.'
  },
  {
    slug: 'pingtung-night-markets',
    path: 'food/pingtung-night-markets',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Pingtung night markets list | Township markets and their operating days',
    description:
      'A compilation of the Pingtung County Government "Pingtung is Great" official night market list: the official locations and operating days for Pingtung City Tourist Night Market and the Wandan-area markets, the other township markets the list includes, and the details the official list does not provide.',
    breadcrumb: 'Pingtung night markets list',
    kicker: 'Pingtung night market list',
    h1: 'Pingtung night markets list: township markets and operating days',
    lead:
      'Pingtung County has more than just the Minzu Road market in Pingtung City. The county government "Pingtung is Great" official list records several markets across the county with their locations and operating days; this guide sets out what can be verified and marks what has no itemised detail.',
    sections: [
      {
        heading: 'Pingtung City and Wandan-area markets in the list',
        paragraphs: [
          'The locations and operating labels below are taken from the Pingtung County Government "Pingtung is Great" night market list. The list is an official collection of markets, and actual opening may still change with each vendor and the weather.'
        ],
        table: {
          head: ['Night market', 'Official listed location', 'Official listed operating time'],
          rows: [
            ['Pingtung City Tourist Night Market', 'Minzu Rd. and Minquan Rd. section, Pingtung City', 'Daily, 24 hours (varies by each shop\'s own hours)'],
            ['Wandan Night Market', 'Beside Sihwei Elementary School, Chenggong St. Sec. 2, Wandan Township', 'Tuesdays, Thursdays and Sundays, evening'],
            ['Wandan Xinzhuang Night Market', 'Near Xinzhu Rd. and Xinxing Rd., Wandan Township', 'Fridays, evening'],
            ['Wandan Shepi Night Market', 'Square beside Sanqing Temple, Shepi Village, Wandan Township', 'Wednesdays, evening']
          ]
        }
      },
      {
        heading: 'Other townships the list includes',
        paragraphs: [
          'Besides the markets above with more complete stall information, the official list also names markets in other Pingtung County townships, including Jiuru, Ligang, Yanpu, Gaoshu, Chaozhou, Changzhi, Linluo, Wanluan, Neipu, Zhutian, Xinput, Laiyi, Donggang, Hengchun, Kenting Street, Fangliao, Xinyuan, Linbian, Nanzhou, Jiadong, Checheng, Fangshan and Chunri.',
          'This site has not verified the precise location and operating days of each of these township markets, so it does not list them here; please refer to the original official list page.'
        ]
      },
      {
        heading: 'How to use this list to plan a trip',
        bullets: [
          'First confirm which township your market is in; Pingtung County has several markets with similar names.',
          'Read the official operating days carefully: Wandan-area markets run a fixed one to three days a week, not every day.',
          'The "24 hours" label for Pingtung City Tourist Night Market is district-level and notes that it varies by each shop\'s own hours.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'The number of stalls, vendor lists and per-shop hours for each market: the official list does not provide them.',
          'Distances, transport or parking between markets: the official list does not provide them.',
          'Street addresses for markets outside Pingtung City: the list describes locations by landmark or road section, without street numbers.'
        ]
      }
    ],
    tips: [
      { title: 'Check the operating days', text: 'Wandan-area markets run a fixed number of days a week, so check whether yours opens that day.' },
      { title: 'Confirm the township', text: 'Pingtung County markets are spread across townships, so check the administrative area when navigating.' }
    ],
    faqs: [
      {
        q: 'Is there only one night market in Pingtung County?',
        a: 'No. The county government "Pingtung is Great" official list records several markets across the county; Pingtung City Tourist Night Market is just one of them.'
      },
      {
        q: 'Is Wandan Night Market open every day?',
        a: 'The official list marks Wandan Night Market as Tuesdays, Thursdays and Sundays, evening; Xinzhuang Night Market in the same township is Fridays, and Shepi Night Market is Wednesdays.'
      },
      {
        q: 'Are there detailed addresses for each market?',
        a: 'The official list mostly describes locations by landmark or road section, without itemised street numbers. This site does not add unverified addresses.'
      }
    ],
    related: [
      { href: '/food/wandan-night-market/', label: 'Wandan Night Market', note: 'Operating days and location of the Wandan-area markets.' },
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'The official signature snacks of Pingtung City Tourist Night Market.' },
      { href: '/food/late-night-food/', label: 'How to check late-night food', note: 'Three things to confirm before going at night.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Pingtung is Great" night market list (township market locations and operating days)',
        href: 'https://www.amazing-pingtung.com/bzr'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Market locations, operating days and vendor details may change; please refer to the official list and on-site notices before you set off.'
  },
  {
    slug: 'wandan-night-market',
    path: 'food/wandan-night-market',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Wandan Night Market | Operating days, location and the Wandan-area markets',
    description:
      'A compilation of the Pingtung County Government "Pingtung is Great" night market list for Wandan Night Market\'s location and operating days, covering the Xinzhuang and Shepi markets in the same township and the transport and vendor details the official list does not provide.',
    breadcrumb: 'Wandan Night Market',
    kicker: 'Wandan night market',
    h1: 'Wandan Night Market: operating days, location and the Wandan-area markets',
    lead:
      'Wandan Township is one of the areas in Pingtung County where night markets cluster. The county government official list records three markets in Wandan, each with different operating days; this guide lays out the official labels.',
    sections: [
      {
        heading: 'The official listing for Wandan Night Market',
        paragraphs: [
          'The Pingtung County Government "Pingtung is Great" night market list marks Wandan Night Market at "beside Sihwei Elementary School, Chenggong St. Sec. 2, Wandan Township", with operating hours "Tuesdays, Thursdays and Sundays, evening".',
          'The official list describes locations by landmark and road section, without street addresses. When navigating, you can search for Sihwei Elementary School in Wandan Township first, then match the stall layout on site.'
        ]
      },
      {
        heading: 'Two other markets in the same township',
        paragraphs: [
          'The same official list records two more markets in Wandan Township, each with different operating days:'
        ],
        bullets: [
          'Wandan Xinzhuang Night Market: located "near Xinzhu Rd. and Xinxing Rd., Wandan Township", operating "Fridays, evening".',
          'Wandan Shepi Night Market: located at the "square beside Sanqing Temple, Shepi Village, Wandan Township", operating "Wednesdays, evening".'
        ]
      },
      {
        heading: 'How it differs from Pingtung City Tourist Night Market',
        paragraphs: [
          'Pingtung City Tourist Night Market is on the Minzu Rd. and Minquan Rd. section of Pingtung City, officially labelled "daily, 24 hours (varies by each shop\'s own hours)". The three Wandan-area markets run a fixed number of days a week in the evening.',
          'The township, operating days and hours all differ. If your trip centres on Pingtung City, factor the drive and the operating day into any Wandan plan.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'The number of stalls and vendor lists for each market: the official list does not provide them.',
          'The distance, transport or parking between Wandan Night Market and Pingtung City: the official list does not provide them.',
          'Street addresses for each market: the list describes locations by landmark and road section, without street numbers.'
        ]
      }
    ],
    tips: [
      { title: 'Treat it as three markets', text: 'Wandan Township has three markets on three different days; do not treat them as one.' },
      { title: 'Use the school as a landmark', text: 'Wandan Night Market is officially listed beside Sihwei Elementary School, so navigate to the school first.' }
    ],
    faqs: [
      {
        q: 'When does Wandan Night Market open?',
        a: 'According to the Pingtung County Government "Pingtung is Great" official list, Wandan Night Market runs Tuesdays, Thursdays and Sundays, evening.'
      },
      {
        q: 'Is Wandan Night Market the same as Wandan Xinzhuang Night Market?',
        a: 'No. The official list separates them: Wandan Night Market is beside Sihwei Elementary School on Tue/Thu/Sun; Xinzhuang Night Market is near Xinzhu Rd. and Xinxing Rd. on Fridays.'
      },
      {
        q: 'How do I get to Wandan Night Market from Pingtung City?',
        a: 'The official list does not provide a distance or transport. Plan the route with that day map.'
      }
    ],
    related: [
      { href: '/food/pingtung-night-markets/', label: 'Pingtung night markets list', note: 'The official list of township markets across the county.' },
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'The official signature snacks of Pingtung City Tourist Night Market.' },
      { href: '/transport/from-kaohsiung/', label: 'From Kaohsiung', note: 'Official information for cross-city transport.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Pingtung is Great" night market list (Wandan, Xinzhuang and Shepi market locations and operating days)',
        href: 'https://www.amazing-pingtung.com/bzr'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Market locations, operating days and vendor details may change; please refer to the official list and on-site notices before you set off.'
  },
  {
    slug: 'vegetarian-and-dietary',
    path: 'food/vegetarian-and-dietary',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Vegetarian and dietary needs at Pingtung Night Market',
    description:
      'The official sources list the signature snacks at Pingtung Night Market only by dish name, with no vegetarian list or ingredient labelling; this guide explains why you cannot judge by the dish name, and the broth, filling, sauce, thickening and cross-contact points to ask about shop by shop.',
    breadcrumb: 'Vegetarian & dietary needs',
    kicker: 'Vegetarian & dietary needs',
    h1: 'Vegetarian and dietary needs at Pingtung Night Market',
    lead:
      'The official sources list the signature snacks of Pingtung Night Market by dish name, but they provide no vegetarian shop list and no ingredient or allergen labelling. If you have dietary restrictions, the only reliable approach is to ask shop by shop; this guide sets out what to ask.',
    sections: [
      {
        heading: 'The official material lists dishes, not dietary labels',
        paragraphs: [
          'The Pingtung City Office tourism attraction page describes Minzu Road as "gathering a hundred or so food stalls, with ba-wan, chicken rice, zongzi, Shantou hot pot, tea drinks, ice desserts and more all available".',
          'The Pingtung County Government "Pingtung Travel" handbook lists aiyu jelly ice, mushroom pork thick soup, Shantou hot pot and "steamed" ba-wan as must-order staples. These official sources describe which types of food are here; they do not list vegetarian shops, ingredient tables or allergen labelling.'
        ]
      },
      {
        heading: 'Why you cannot judge by the dish name',
        paragraphs: [
          'Names such as pork thick soup, Shantou hot pot and ba-wan may themselves involve meat, seafood or animal ingredients; a thick soup gets its consistency from thickening, and the broth and sauce often contain things you cannot see from the name. The same dish name may use a different recipe at different shops.',
          'So vegetarian, fully plant-based or specific-allergen needs cannot be inferred from the dish name; you must confirm item by item with the shop, including cross-contact from shared utensils.'
        ]
      },
      {
        heading: 'Five things to ask at each shop',
        bullets: [
          'Broth: whether it is made from vegetables, bones or seafood, and whether it contains animal ingredients.',
          'Filling: what ingredients are in the filling of ba-wan, pork thick soup and similar items.',
          'Sauce: whether it contains garlic, fish sauce, shrimp or other common allergens.',
          'Thickening: the source of the consistency and whether it contains gluten.',
          'Shared utensils and cross-contact: whether the same pot, chopping board or fryer is shared with meat dishes.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'A list of shops for vegetarian or specific dietary needs: the official sources do not provide one.',
          'Ingredient, allergen and nutrition labelling for each shop: the official sources do not provide it.',
          'Each shop\'s recipe and cooking method: the official sources do not provide them, and this site does not add unverified details.'
        ]
      }
    ],
    tips: [
      { title: 'Start with the broth', text: 'The broth usually decides whether a dish is suitable at all, so ask about it before the toppings.' },
      { title: 'Ask down to the utensils', text: 'Shared pots, boards and fryers can all cause cross-contact, so do not stop at the ingredients.' }
    ],
    faqs: [
      {
        q: 'Is there a vegetarian shop list for Pingtung Night Market?',
        a: 'The official sources provide no vegetarian shop list, and this site does not substitute blog or rating lists. Please confirm directly with each shop.'
      },
      {
        q: 'If a dish name looks vegetable-based, is it safe to eat?',
        a: 'No. The broth, sauce and thickening may contain animal or seafood ingredients, so you must confirm item by item with the shop.'
      },
      {
        q: 'Do the official sources label allergens?',
        a: 'The official sources provide no allergen or ingredient labelling for each shop; go by the shop\'s on-site explanation for the actual content.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/food/shantou-hotpot/', label: 'How to plan Shantou hot pot', note: 'A shared pot affects vegetarian and allergy needs the most.' },
      { href: '/food/mushroom-pork-soup/', label: 'How to order mushroom pork thick soup', note: 'Thick soups need questions about thickening and ingredients, in a similar way.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourism attractions (lists ba-wan, chicken rice, Shantou hot pot and other snacks, and No. 36, Minzu Road)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, English edition (lists aiyu jelly ice, mushroom pork thick soup, Shantou hot pot and steamed ba-wan as must-order)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_en.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, Japanese edition (lists "steamed" ba-wan and other must-order items)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_jp.pdf'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Official pages and handbooks may be updated; for vegetarian, ingredient and allergen information, please go by the shop\'s on-site explanation.'
  },
  {
    slug: 'eating-on-a-budget',
    path: 'food/eating-on-a-budget',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'Budgeting a meal at Pingtung Night Market',
    description:
      'The official sources list the signature snacks at Pingtung Night Market but publish no menu prices; this guide explains why this site lists no unverified prices, and how to budget a meal by checking the unit price and portion size first.',
    breadcrumb: 'Eating on a budget',
    kicker: 'Eating on a budget',
    h1: 'Budgeting a meal at Pingtung Night Market',
    lead:
      'The official sources tell you which signature snacks are at Pingtung Night Market, but they publish no menu prices at all. Rather than copying someone else\'s figure, use the method of checking unit price and portion size first, and leave the budget to on-site information.',
    sections: [
      {
        heading: 'The official material is about dishes, not prices',
        paragraphs: [
          'The Pingtung City Office tourism attraction page lists ba-wan, chicken rice, zongzi, Shantou hot pot, tea drinks and ice desserts as the signature snacks on Minzu Road, and gives the night market address as No. 36, Minzu Road, Pingtung City.',
          'The Pingtung County Government "Pingtung Travel" handbook lists aiyu jelly ice, mushroom pork thick soup, Shantou hot pot and "steamed" ba-wan as must-order staples. None of these official sources publishes menu prices, average spending or portion standards.'
        ]
      },
      {
        heading: 'This site lists no unverified prices',
        paragraphs: [
          'Prices change with the shop, the portion and the time, and the official sources have published no price list. This site therefore lists no unverified prices or "how much to eat your fill" figures, so you do not arrive with numbers that do not match.'
        ]
      },
      {
        heading: 'How to budget: check the unit price and portion size first',
        bullets: [
          'Read the on-site prices: most shops show them on the stall or menu, and on-site signs are what count.',
          'Ask about one portion: the same snack can vary a lot in size, so check before deciding how many to order.',
          'Order one portion to taste: if unsure about taste or size, order one, then decide whether to order more.',
          'Count sit-down meals and snacks separately: Shantou hot pot and chicken rice are sit-down meals, so estimate them separately from tasting snacks you eat while walking.',
          'Include transport and parking: if you drive there, add parking costs to the day\'s spending.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'Menu prices and price lists for each shop: the official sources do not provide them.',
          'Average spending or a per-person budget suggestion: the official sources do not provide them.',
          'Portion standards and set combinations for each shop: the official sources do not provide them, and this site does not add unverified details.'
        ]
      }
    ],
    tips: [
      { title: 'Go by on-site prices', text: 'There is no official price list, so knowing in advance to read on-site signs keeps you from comparing against outdated figures.' },
      { title: 'Portion size matters more than price', text: 'The same amount of money can buy very different amounts of food, so ask about the portion before deciding how many items to order.' }
    ],
    faqs: [
      {
        q: 'How much does a meal at Pingtung Night Market cost?',
        a: 'The official sources publish no prices, and this site gives no unverified figures. Please go by each shop\'s on-site signs.'
      },
      {
        q: 'How should I order on a limited budget?',
        a: 'Check the unit price and portion first, then start with tasting snacks (such as ba-wan or mushroom pork thick soup), and decide later whether to add a sit-down meal.'
      },
      {
        q: 'Is there an official price list to refer to?',
        a: 'No. The official sources provide no prices for each shop; go by on-site signs or that day\'s shop notices.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/food/first-visit-order/', label: 'What to order first on a first visit', note: 'Plan the order of your first meal using the official must-order types.' },
      { href: '/itineraries/pingtung-one-day/', label: 'Pingtung one-day itinerary', note: 'Fit dining time and your budget into a full day\'s plan.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourism attractions (lists ba-wan, chicken rice, Shantou hot pot and other snacks, and No. 36, Minzu Road)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, English edition (lists must-order snack types)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_en.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Haohao" night market directory (Pingtung City tourist night market location and opening listing)',
        href: 'https://www.amazing-pingtung.com/bzr'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. The official sources publish no prices; for actual prices, please go by on-site signs and that day\'s shop notices.'
  },
  {
    slug: 'first-visit-order',
    path: 'food/first-visit-order',
    kind: 'article',
    hubHref: '/food/',
    hubLabel: 'Must-eat food',
    title: 'First visit to Pingtung Night Market: what to order first',
    description:
      'On a first visit to Pingtung Night Market, use the must-order types the official sources list as your clue: steamed ba-wan, mushroom pork thick soup, Shantou hot pot and aiyu jelly ice. This guide explains the two ways to start, tasting snacks first or a sit-down meal first.',
    breadcrumb: 'First-visit order',
    kicker: 'First-visit order',
    h1: 'First visit to Pingtung Night Market: what to order first',
    lead:
      'On a first visit to Pingtung Night Market, the most common question is what to eat first. The official travel material actually lists a set of must-order types; treat it as your starting point, then decide whether to taste snacks while walking or sit down for a meal.',
    sections: [
      {
        heading: 'The must-order types the official sources list',
        paragraphs: [
          'The Pingtung County Government "Pingtung Travel" handbook lists aiyu jelly ice, mushroom pork thick soup, Shantou hot pot and "steamed" ba-wan as must-order staples at Pingtung Night Market.',
          'The Pingtung City Office tourism attraction page lists ba-wan, chicken rice, zongzi, Shantou hot pot, tea drinks and ice desserts as the signature snacks on Minzu Road, and gives the night market address as No. 36, Minzu Road, Pingtung City. The official sources name no shop and give no ranking.'
        ]
      },
      {
        heading: 'Two ways to start: taste snacks first, or sit down for a meal first',
        paragraphs: [
          'The first is to taste snacks first: ba-wan and mushroom pork thick soup are smaller items, good to eat while walking; order one of each to check the taste, then decide whether to continue.',
          'The second is to sit down for a meal first: Shantou hot pot and chicken rice are meals that take up a seat and need time, so allow for waiting and ask about the party size at the table. Which way you start decides the route and timing for the rest of your visit.'
        ]
      },
      {
        heading: 'A possible order for a first visit',
        bullets: [
          'Open with one tasting snack, such as the ba-wan or mushroom pork thick soup the official sources list.',
          'If you want a sit-down meal, choose the Shantou hot pot or chicken rice the official sources list, and check the wait and portion first.',
          'Save aiyu jelly ice or another ice dessert for the end, as dessert.',
          'Portion and appetite vary, so ordering one at a time is easier to adjust than ordering everything at once.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'Shop rankings or a recommended list: the official sources do not provide them, and this site does not substitute blog or rating lists.',
          'Opening hours and weekly closing days for each shop: the official sources do not provide them; go by on-site and shop notices.',
          'Menu prices and portion standards: the official sources do not provide them.'
        ]
      }
    ],
    tips: [
      { title: 'Open with the official must-order list', text: 'When unsure what to eat, pick one of the types the official sources list as your first stop.' },
      { title: 'Save dessert for last', text: 'Putting aiyu jelly ice and other ice desserts at the end is easier to plan than eating ice at the start.' }
    ],
    faqs: [
      {
        q: 'What should I eat first on a first visit?',
        a: 'The official sources give no ranking. You can start with one tasting snack (such as ba-wan or mushroom pork thick soup) from the official must-order types, then decide your next stop by appetite.'
      },
      {
        q: 'Should I eat snacks first or hot pot first?',
        a: 'It depends how much time you have and how many people are with you. Shantou hot pot is a sit-down meal that involves waiting and time; tasting snacks can be eaten while walking.'
      },
      {
        q: 'Is there a recommended order of shops?',
        a: 'The official sources name no shop, and this site gives no ranking or route recommendation. Please go by on-site information.'
      }
    ],
    related: [
      { href: '/food/', label: 'Pingtung Night Market food guide', note: 'Back to the food overview to see all the signature snacks the official sources list.' },
      { href: '/food/pingtung-meatballs/', label: 'How to order ba-wan', note: 'A tasting snack the official handbook lists as a must-order.' },
      { href: '/food/shantou-hotpot/', label: 'How to plan Shantou hot pot', note: 'Waiting and timing when you want a sit-down meal.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, Japanese edition (lists aiyu jelly ice, mushroom pork thick soup, Shantou hot pot and steamed ba-wan as must-order)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_jp.pdf'
      },
      {
        label: 'Pingtung County Government "Pingtung Travel" handbook Vol.4, English edition (lists must-order snack types)',
        href: 'https://www.pingtungtour.com.tw/files/download/04_ptg_en.pdf'
      },
      {
        label: 'Pingtung City Office · Tourism attractions (lists ba-wan, chicken rice, zongzi, Shantou hot pot and other snacks, and No. 36, Minzu Road)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. The official sources give no shop rankings, opening hours or prices; for actual conditions, please go by on-site and shop notices.'
  }
];
