import type { GuideArticle } from '../types';

export const itinerariesEn: GuideArticle[] = [
  {
    slug: 'pingtung-half-day',
    path: 'itineraries/pingtung-half-day',
    kind: 'article',
    hubHref: '/#plan',
    hubLabel: 'How to visit',
    title: 'Half a Day in Pingtung City | How to Plan City Sights and the Pingtung Night Market',
    description:
      'A summary of the city routes published by the Pingtung City Office and the official opening hours of city sights, explaining how a half-day trip can be combined, along with the distances, dwell times, and closing days that this site has not verified.',
    breadcrumb: 'Half a Day in Pingtung City',
    kicker: 'Half-day in Pingtung City',
    h1: 'Half a Day in Pingtung City: How to Plan City Sights and the Night Market',
    lead:
      'The point of a half-day trip is not to cram in as many sights as possible, but to first confirm the opening hours and closing days of each place, and then put the night market last. This article plans only according to officially published routes and sight information, and does not add unverified timetables.',
    sections: [
      {
        heading: 'How the official route links the city sights together',
        paragraphs: [
          'The Pingtung City Office tourist sights page publishes a city route, in which the sequence of Route 1 is "Pingtung 1936 Cultural Base → Guilai Citian Temple → Pingtung County People\'s Park → Pingtung Sugar Factory Ice Shop → Pingtung Night Market".',
          'The Tourism Administration, MOTC, and the Cultural Affairs Department of the Pingtung County Government separately provide the addresses and opening hours of the Victory Star Village Creative Life Park and the Pingtung 1936 Cultural Base. All of the above are official materials; this site has not added dwell times or transportation methods of its own.'
        ]
      },
      {
        heading: 'Three half-day combinations — check closing days first, then choose',
        paragraphs: [
          'The combinations below use only officially published sights, and do not include unverified shops or events.'
        ],
        bullets: [
          'Cultural sights + night market: Victory Star Village (visitor center 9:00–17:00, closed every Tuesday) or Pingtung 1936 (Tuesday to Sunday 09:00–18:00, last tickets sold 17:00), then move on to the night market in the evening.',
          'Park stroll + night market: Pingtung Park and the county-designated historic site Chaoyang Gate inside it, with more flexible timing; the official sources do not announce opening hours for the park itself.',
          'Market + night market: the Pingtung West Market and the night market are both places for "eating", but they differ in format and hours; the official sources do not announce the West Market\'s business hours.'
        ]
      },
      {
        heading: 'Movement and time: no verified data on this site',
        paragraphs: [
          'The Pingtung City Office route lists only the order, and does not provide the distance, transportation method, or dwell time for each stop. The Tourism Administration, MOTC, states that Victory Star Village is 1.08 km in a straight line from Pingtung Railway Station, and Pingtung 1936 is 2.16 km in a straight line from Pingtung Railway Station; both are straight-line distances, not walking or driving distances.',
          'This site does not provide a "what time to set off, what time to arrive" timetable. Please plan according to your starting point, transportation, and the conditions of the day, and confirm whether each sight is open that day before you set off.'
        ]
      },
      {
        heading: 'Four things to confirm before setting off',
        bullets: [
          'Closing days: the Victory Star Village visitor center is closed every Tuesday; Pingtung 1936 officially states that it opens as normal on national holidays, with closure days announced separately.',
          'Last entry or ticket time: the last ticket time for Pingtung 1936\'s indoor halls is 17:00.',
          'Whether night market shops are open that day: the official district listing states it is open every day, 24 hours, but notes that hours vary by each shop\'s own schedule.',
          'Parking and the return trip: the parking lot rates and roadside charging hours announced by the county government, as well as the officially stated business hours of Pingtung Railway Station, 04:50–00:40.'
        ]
      }
    ],
    tips: [
      { title: 'Plan the ones with closing days first', text: 'Put places with fixed opening hours or closing days first, and put places with flexible hours such as parks and the night market later.' },
      { title: 'Don\'t treat straight-line distance as walking distance', text: 'The official figure is a straight-line distance, not the actual walking or driving distance.' }
    ],
    faqs: [
      {
        q: 'Can you walk through all these sights on a half-day trip?',
        a: 'This site has no verified data on dwell times or travel times, so it cannot judge. Please arrange according to each sight\'s opening hours and your own pace.'
      },
      {
        q: 'Can the night market be placed last on a half-day trip?',
        a: 'Yes, but the shops in the night market have different hours. The official district listing states it is open every day, 24 hours, and notes that hours vary by each shop\'s own schedule, so please confirm your target shops before setting off.'
      },
      {
        q: 'Is there a bus between these sights?',
        a: 'Pingtung Bus 506A is a weekend Pingtung City sightseeing bus; its official stops include the Pingtung Main Library, Happiness Park, Victory Star Village, Pingtung West Market, and Pingtung Transfer Station, among others, and it runs on Saturdays, Sundays, national holidays, and make-up holidays. Please look up other transportation options on weekdays.'
      }
    ],
    related: [
      { href: '/itineraries/pingtung-one-day/', label: 'One Day in Pingtung City', note: 'The full way to link up official Route 1.' },
      { href: '/nearby/shengli-star-village/', label: 'Victory Star Village', note: 'Opening hours and the closure every Tuesday.' },
      { href: '/nearby/pingtung-1936/', label: 'Pingtung 1936 Cultural Base', note: 'Indoor and outdoor opening hours and the last ticket time.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourist sights (official city route and night market address)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Tourism Administration, MOTC · Victory Star Village Creative Life Park (opening hours and straight-line distance)',
        href: 'https://www.taiwan.net.tw/m1.aspx?id=A12-00501&sNo=0001122'
      },
      {
        label: 'Cultural Affairs Department, Pingtung County Government · Pingtung 1936 Cultural Base (opening hours)',
        href: 'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D'
      },
      {
        label: 'Pingtung County Government "Pingtung Good" night market directory (open every day, 24 hours, hours vary by each shop)',
        href: 'https://www.amazing-pingtung.com/bzr'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Opening hours, closing days, and route details may change; please rely on official announcements before setting off.'
  },
  {
    slug: 'pingtung-one-day',
    path: 'itineraries/pingtung-one-day',
    kind: 'article',
    hubHref: '/#plan',
    hubLabel: 'How to visit',
    title: 'One Day in Pingtung City | The Official City Route and the Pingtung Night Market',
    description:
      'Based on the city route published by the Pingtung City Office, explaining how a one-day trip can fit cultural sights, parks, and the Pingtung Night Market into the same day, along with the transportation and timing that still need to be verified on your own.',
    breadcrumb: 'One Day in Pingtung City',
    kicker: 'One day in Pingtung City',
    h1: 'One Day in Pingtung City: The Official City Route and the Night Market',
    lead:
      'The Pingtung City Office has published a city route that links cultural sights all the way to the Pingtung Night Market. This article follows the officially listed order and marks the parts that the official sources do not provide and that you need to confirm yourself.',
    sections: [
      {
        heading: 'The official city route',
        paragraphs: [
          'Among the routes published on the Pingtung City Office tourist sights page, the sequence of Route 1 is "Pingtung 1936 Cultural Base → Guilai Citian Temple → Pingtung County People\'s Park → Pingtung Sugar Factory Ice Shop → Pingtung Night Market", mainly official sights, ending at the night market.',
          'This site has not verified the opening hours, addresses, or transportation methods of Guilai Citian Temple, Pingtung County People\'s Park, and the Pingtung Sugar Factory Ice Shop, so it does not add details about these places; for related information, please rely on the official pages and on-site announcements.'
        ]
      },
      {
        heading: 'Breaking the route into three periods',
        paragraphs: [
          'The official source provides only the order, with no timetable. In practice, you can think of it as cultural sights in the morning, parks and the city center in the afternoon, and the night market after evening falls, but each place has different opening hours, so the order still needs to be adjusted according to the conditions of the day.'
        ],
        bullets: [
          'Morning: Pingtung 1936 Cultural Base, indoor halls 09:00–18:00, last tickets sold 17:00.',
          'Afternoon: the official park and city-center stops; this site has no opening hours data for these places.',
          'After evening falls: the Pingtung Night Market, with different hours for each shop.'
        ]
      },
      {
        heading: 'Transportation, parking, and the return trip',
        paragraphs: [
          'If you drive there, the parking lots announced by the Transportation and Tourism Department of the Pingtung County Government include the "Pingtung 1936 Cultural Base Multistory Parking Lot", with a rate of NT$20 per hour and a daily maximum of NT$100; the on-site announcement shall prevail in practice.',
          'When using public transportation, Pingtung Bus 506A is a weekend Pingtung City sightseeing bus; the officially stated business hours of Pingtung Railway Station are 04:50–00:40, so you should think in advance about how to move after the last train.'
        ]
      },
      {
        heading: 'Four things to confirm first for a one-day trip',
        bullets: [
          'The closing days and last entry times of each sight (Pingtung 1936 is open Tuesday to Sunday, last tickets sold 17:00).',
          'The transportation methods and time needed between sights (not provided by the official sources).',
          'Whether your target night market shops are open that day (the official listing notes that hours vary by each shop).',
          'The last bus for the return trip or your pickup arrangements (Pingtung Railway Station business hours 04:50–00:40).'
        ]
      }
    ],
    tips: [
      { title: 'Follow the official order', text: 'The endpoint of official Route 1 is exactly the night market, which makes a fitting end to the day.' },
      { title: 'Look it up when data is missing', text: 'For information on places the official source does not list, check that place\'s official page directly before setting off.' }
    ],
    faqs: [
      {
        q: 'Can you finish this route in one day?',
        a: 'This site has no verified data on dwell times or travel times for each stop, so it cannot judge. Please arrange it yourself according to each sight\'s opening hours.'
      },
      {
        q: 'Do the other sights on the route have opening hours?',
        a: 'This site has not verified the official opening hours of Guilai Citian Temple, Pingtung County People\'s Park, and the Pingtung Sugar Factory Ice Shop; please rely on each venue\'s announcements.'
      },
      {
        q: 'Can you do only the cultural sights and skip the night market?',
        a: 'Yes. The night market is the endpoint of the official route, but you do not have to complete the whole thing; you can freely pick and choose among the sights according to the conditions of the day.'
      }
    ],
    related: [
      { href: '/itineraries/pingtung-half-day/', label: 'Half a Day in Pingtung City', note: 'An alternative arrangement when time is limited.' },
      { href: '/nearby/pingtung-1936/', label: 'Pingtung 1936 Cultural Base', note: 'Opening hours and parking information for the route\'s starting point.' },
      { href: '/transport/parking-guide/', label: 'Parking Guide', note: 'A summary of the parking lot rates announced by the county government.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourist sights (official city route)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Cultural Affairs Department, Pingtung County Government · Pingtung 1936 Cultural Base (opening hours)',
        href: 'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D'
      },
      {
        label: 'Transportation and Tourism Department, Pingtung County Government · Public and private off-street parking lots (Pingtung 1936 Cultural Base multistory parking lot rates)',
        href: 'https://www.pthg.gov.tw/traffic/cp.aspx?n=C37BB41135EC2410&s=BE2CC6044D14729A'
      },
      {
        label: 'Taiwan Railways · Pingtung Station and surrounding information (business hours 04:50–00:40)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Route details, opening hours, and schedules may change; please rely on official announcements before setting off.'
  },
  {
    slug: 'pingtung-two-day',
    path: 'itineraries/pingtung-two-day',
    kind: 'article',
    hubHref: '/#plan',
    hubLabel: 'Visit plan',
    title: 'Pingtung two-day itinerary: city and surroundings',
    description:
      'Using the Pingtung City Office city Route 1 and Route 2 and official information from the Tourism Administration and the Cultural Affairs Department, this explains how a two-day trip can link cultural sights, parks, and the night market, and what the official sources do not provide.',
    breadcrumb: 'Pingtung two-day itinerary',
    kicker: 'Pingtung two-day itinerary',
    h1: 'Pingtung Two-day Itinerary: City and Surroundings',
    lead:
      'The point of a two-day itinerary is to split the officially published routes across two days, confirm each sight\'s opening hours and closing days first, and then put the night market at the end of each day. This article uses only officially published routes and sight information, and does not add unverified timetables.',
    sections: [
      {
        heading: 'Two official city routes — read each one clearly first',
        paragraphs: [
          'The Pingtung City Office tourist sights page publishes the city routes. The sequence of Route 1 is "Pingtung 1936 Cultural Base → Guilai Citian Temple → Pingtung County People\'s Park → Pingtung Sugar Factory Ice Shop → Pingtung Night Market", ending at the Pingtung Night Market.',
          'The sequence of Route 2 is "Pingtung Academy Park → A-hou City Gate (Chaoyang Gate) → Pingtung Martial Arts Hall → Pingtung Art Museum → Ci-Feng Temple → Victory⋯"; the official page text is truncated at Victory Star Village, so this site cannot confirm the full endpoint and does not add unverified segments.'
        ]
      },
      {
        heading: 'How to split two days: one official route per day',
        paragraphs: [
          'The official source provides only the route order, with no day-count suggestion or timetable. Given the differences in the routes\' themes, you can think of it as "cultural sights and parks one day, another stretch of the city the next", but this is how this site organises it, not an official rule.'
        ],
        bullets: [
          'Day one: Route 1. The starting point, Pingtung 1936 Cultural Base, has indoor halls open Tuesday to Sunday 09:00–18:00 with the last tickets sold at 17:00, and an outdoor area open Tuesday to Sunday 09:00–21:00; the endpoint, the Pingtung Night Market, has different hours for each shop.',
          'Day two: Route 2. This route centres on city stops such as Pingtung Academy Park, the Pingtung Martial Arts Hall, the Pingtung Art Museum, and Ci-Feng Temple; this site has not verified the official opening hours of these places, so check each official page before setting off.',
          'If you want to end both days at the night market, note that the official district listing marks it as open every day, 24 hours, but notes that hours vary by each shop\'s own schedule.'
        ]
      },
      {
        heading: 'Movement and time: no verified data on this site',
        paragraphs: [
          'The Pingtung City Office route lists only the order, and does not provide the distance, transportation method, or dwell time for each stop. The Tourism Administration, MOTC, states that Victory Star Village is 1.08 km in a straight line from Pingtung Railway Station, and Pingtung 1936 is 2.16 km in a straight line from Pingtung Railway Station; both are straight-line distances, not walking or driving distances.',
          'This site does not provide a "what time to set off, what time to arrive" timetable. Please plan according to your starting point, transportation, and the conditions of the day, and confirm whether each sight is open that day before you set off.'
        ]
      },
      {
        heading: 'Four things to confirm first for a two-day trip',
        bullets: [
          'Closing days: the Victory Star Village visitor center is closed every Tuesday; Pingtung 1936 officially states that it opens as normal on national holidays, with closure days announced separately.',
          'Last entry or ticket time: the last ticket time for Pingtung 1936\'s indoor halls is 17:00.',
          'Accommodation and the return trip: the officially stated business hours of Pingtung Railway Station are 04:50–00:40; please look up accommodation yourself.',
          'Parking: the parking lots announced by the Transportation and Tourism Department of the Pingtung County Government include the "Pingtung 1936 Cultural Base Multistory Parking Lot", with a rate of NT$20 per hour and a daily maximum of NT$100; the on-site announcement shall prevail in practice.'
        ]
      }
    ],
    tips: [
      { title: 'One official route per day', text: 'There are two official city routes; splitting them across two days makes it easier to match opening hours than cramming them into one.' },
      { title: 'Plan the ones with closing days first', text: 'Put places with fixed opening hours or closing days first, and put places with flexible hours such as parks and the night market later.' }
    ],
    faqs: [
      {
        q: 'Can you finish both official routes in two days?',
        a: 'This site has no verified data on dwell times or travel times, so it cannot judge. Please arrange according to each sight\'s opening hours and your own pace.'
      },
      {
        q: 'Where does Route 2 end?',
        a: 'The Pingtung City Office tourist sights page text is truncated at Victory Star Village, so this site cannot confirm the full endpoint of Route 2 and does not add unverified content.'
      },
      {
        q: 'Is there a bus between the two days?',
        a: 'Pingtung Bus 506A is a weekend Pingtung City sightseeing bus; its official stops include the Pingtung Main Library, Happiness Park, Victory Star Village, Pingtung West Market, and Pingtung Transfer Station, among others, and it runs on Saturdays, Sundays, national holidays, and make-up holidays. Please look up other transportation options on weekdays.'
      }
    ],
    related: [
      { href: '/itineraries/pingtung-one-day/', label: 'One Day in Pingtung City', note: 'The full way to link up official Route 1.' },
      { href: '/nearby/shengli-star-village/', label: 'Victory Star Village', note: 'Opening hours and the closure every Tuesday.' },
      { href: '/visit/how-long-to-stay/', label: 'How long to stay', note: 'Estimating the length of a stay from official opening hours.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourist sights (official city Route 1 and Route 2)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Tourism Administration, MOTC · Victory Star Village Creative Life Park (opening hours and straight-line distance)',
        href: 'https://www.taiwan.net.tw/m1.aspx?id=A12-00501&sNo=0001122'
      },
      {
        label: 'Cultural Affairs Department, Pingtung County Government · Pingtung 1936 Cultural Base (address, phone, opening hours)',
        href: 'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D'
      },
      {
        label: 'Transportation and Tourism Department, Pingtung County Government · Public and private off-street parking lots (Pingtung 1936 Cultural Base multistory parking lot rates)',
        href: 'https://www.pthg.gov.tw/traffic/cp.aspx?n=C37BB41135EC2410&s=BE2CC6044D14729A'
      },
      {
        label: 'Taiwan Railways · Pingtung Station and surrounding information (business hours 04:50–00:40)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Route details, opening hours, and parking rates may change; please rely on official announcements before setting off.'
  },
  {
    slug: 'kaohsiung-day-trip',
    path: 'itineraries/kaohsiung-day-trip',
    kind: 'article',
    hubHref: '/#plan',
    hubLabel: 'Visit plan',
    title: 'Kaohsiung day trip to Pingtung Night Market',
    description:
      'A summary of official information from Taiwan Railways\' Kaohsiung and Xinzuoying stations, THSR Zuoying Station, and the Kaohsiung and Pingtung bus operators, explaining how a day trip from Kaohsiung to the Pingtung Night Market can be planned, and the travel times and headways the official sources do not provide.',
    breadcrumb: 'Kaohsiung day trip',
    kicker: 'Kaohsiung day trip',
    h1: 'Kaohsiung Day Trip to Pingtung Night Market: How to Plan It',
    lead:
      'For a day trip from Kaohsiung to the Pingtung Night Market, the key is to first decide which mode of transport to use and when the last return service runs, and then arrange the city sights and the night market. This article organises only officially published station and route information, and does not provide unverified travel times.',
    sections: [
      {
        heading: 'The official transport options',
        paragraphs: [
          'The official information for Taiwan Railways\' Kaohsiung Station is: address "No. 318, Jianguo 2nd Road, Gangxi Village, Sanmin District, Kaohsiung City 807-001", business hours east ticket window 04:33–00:30, west ticket window 7:00–21:45, phone 07-2352376.',
          'The official information for Taiwan Railways\' Xinzuoying Station is: address "No. 1, Zhanqian North Road, Weibei Village, Zuoying District, Kaohsiung City 813-014", business hours 04:52–00:19, phone 07-5887825. THSR Zuoying Station\'s officially stated address is "No. 105, Gaotie Road, Zuoying District, Kaohsiung City", with business hours 05:25–24:00 and ticket sales 05:25–last train departure time.',
          'All of the above is station-level official information; this site has no verified data on headways or travel times, so please rely on the official timetable on the day of travel.'
        ]
      },
      {
        heading: 'Planning the day: set the return trip first, then the night market',
        paragraphs: [
          'Official sources provide station hours and route information, not a "set off at this time, arrive at that time" itinerary. In practice, you can decide the return trip first and then work out the city sights and the night market around it, but confirm each sight\'s opening day before you go.'
        ],
        bullets: [
          'By Taiwan Railways: both Kaohsiung and Xinzuoying stations are official boarding points, and both stations\' official real-time information lists stopping services such as Tze-chiang, Local, and Local Express trains. This site has no verified data on headways or travel times from Xinzuoying or Kaohsiung to Pingtung; check the official timetable on the day.',
          'By THSR: Taiwan High Speed Rail does not serve Pingtung City itself; the official announcement for Taiwan Railways\' Xinzuoying Station states that passengers entering or leaving that station outside the business hours of THSR Zuoying Station and Kaohsiung Metro Zuoying Station should use Zhanqian North Road or the Gaotie Road-end parking lot elevators, which reflects that Xinzuoying Station is adjacent to THSR Zuoying Station. The actual transfer route and walking time should follow on-site signs.',
          'By intercity bus: Kaohsiung Bus Route 8048 is officially listed as "Metro Metropolitan Park Station – Fengshan – Pingtung", with stops including "Pingtung" and "West Pingtung", charged by distance with tap-on and tap-off. Pingtung Bus Route 9189 (Kenting Express) departs from THSR Zuoying Station and officially stops only at six places — Fangliao, Checheng Farmers\' Association, the National Museum of Marine Biology transfer stop, Hengchun Transfer Station, Nanwan, and Xiaowan — and does not pass through the city of Pingtung.'
        ]
      },
      {
        heading: 'The last return service and late-night movement',
        paragraphs: [
          'Pingtung Railway Station\'s officially stated business hours are 04:50–00:40, and it notes the last train at 00:40. This is station-level information; the actual last train for your return leg should be checked on the official timetable for the day of travel.',
          'This site has no verified data on the headways or last-service times towards Kaohsiung, so please look them up and think in advance about how to move after the last train.'
        ]
      },
      {
        heading: 'Four things to confirm first',
        bullets: [
          'The last return service: Pingtung Railway Station is officially listed as 04:50–00:40, with the last train at 00:40.',
          'How to transfer for the THSR: the THSR does not reach Pingtung City, so confirm in advance how to transfer to Taiwan Railways.',
          'Whether your target night market shops are open that day (the official listing notes that hours vary by each shop).',
          'The walking route from the station to the night market: the official sources do not provide a distance or walking time.'
        ]
      }
    ],
    tips: [
      { title: 'Set the last service first', text: 'Pingtung Railway Station\'s official hours run to 00:40; work out your last return service before deciding how long to stay.' },
      { title: 'The THSR needs a transfer', text: 'The THSR does not reach Pingtung City; you transfer to Taiwan Railways, so check the timetable in advance.' },
      { title: 'The Kenting Express skips Pingtung City', text: 'Route 9189 stops at Fangliao, Hengchun, and elsewhere, and is not a way into the city of Pingtung.' }
    ],
    faqs: [
      {
        q: 'How long does the train from Kaohsiung to Pingtung take?',
        a: 'This site has no verified data on travel times or headways; please rely on the official timetable on the day of travel.'
      },
      {
        q: 'Does the THSR reach Pingtung directly?',
        a: 'No. THSR Zuoying Station is adjacent to Taiwan Railways\' Xinzuoying Station, and you transfer to Taiwan Railways to continue to Pingtung; follow on-site signs for the actual route.'
      },
      {
        q: 'Does any bus stop at the Pingtung Night Market entrance?',
        a: 'Official route information marks stops by name and does not give distances to the night market. This site cannot confirm that any route stops at the night market entrance.'
      }
    ],
    related: [
      { href: '/transport/from-kaohsiung/', label: 'From Kaohsiung', note: 'The full arrangement of Taiwan Railways, buses, and the THSR transfer.' },
      { href: '/transport/thsr-zuoying-transfer/', label: 'THSR Zuoying transfer', note: 'The route and boundary of the transfer to Taiwan Railways.' },
      { href: '/transport/pingtung-station-walk/', label: 'Walking from Pingtung Station', note: 'Confirming exits and routes after arriving.' }
    ],
    sources: [
      {
        label: 'Taiwan Railways · Kaohsiung Station and surrounding information (address, business hours)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/4400'
      },
      {
        label: 'Taiwan Railways · Xinzuoying Station and surrounding information (address, business hours, transfer announcement)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/4340'
      },
      {
        label: 'Taiwan High Speed Rail · THSR Zuoying Station (address, business hours)',
        href: 'https://www.thsrc.com.tw/ArticleContent/f2519629-5973-4d08-913b-479cce78a356'
      },
      {
        label: 'Kaohsiung Bus · Route 8048 (Metro Metropolitan Park Station – Fengshan – Pingtung)',
        href: 'https://www.ksbus.com.tw/bus_info.asp?id=160'
      },
      {
        label: 'Pingtung Bus · Route 9189 Kenting Express (stops and service description)',
        href: 'https://www.ptbus.com.tw/news_info/0/1/118?status=5'
      },
      {
        label: 'Taiwan Railways · Pingtung Station and surrounding information (business hours 04:50–00:40)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Business hours, schedules, and routes may change; please rely on each operator\'s official lookup before setting off.'
  },
  {
    slug: 'family-with-kids',
    path: 'itineraries/family-with-kids',
    kind: 'article',
    hubHref: '/#plan',
    hubLabel: 'Visit plan',
    title: 'Family itinerary in Pingtung City: parks and the night market',
    description:
      'A summary of the park-type sights and indoor venues published by the Pingtung City Office, the Pingtung County Government, and its Cultural Affairs Department, explaining how a family itinerary can be arranged around opening hours, and marking what the official sources do not provide.',
    breadcrumb: 'Family itinerary in Pingtung City',
    kicker: 'Family itinerary',
    h1: 'Family Itinerary in Pingtung City: Parks and the Night Market',
    lead:
      'When planning with children, the key things are the opening hours and closing days of parks and indoor venues, and the weather. This article uses only officially published sight information, and states plainly the parts the official sources do not provide.',
    sections: [
      {
        heading: 'Officially published park-type sights',
        paragraphs: [
          'The Pingtung City Office tourist sights page lists several parks and play areas, described officially as follows (all of the below are official descriptions).'
        ],
        bullets: [
          'Pingtung County People\'s Park: officially described as Taiwan\'s first large park combining an industrial heritage site with a waterfront landscape, with children\'s play areas, five landscape ponds, and paper-mill remains, suitable for the whole family.',
          'Pingtung City Fuxing Park: officially described as a 6.8-hectare waterfront park with a honeycomb-themed children\'s play area, good for parents and children to play together.',
          'Yongda Inclusive Park: officially described as Pingtung\'s first large park combining a sandpit with play equipment.',
          'Heping Park: officially described as Pingtung\'s largest inclusive park, with play equipment in eight themes.',
          'Pingtung Park: contains the county-designated historic site Chaoyang Gate (A-hou City Gate); the official source provides only the historic site\'s address description and does not announce opening hours for the park itself.'
        ]
      },
      {
        heading: 'Indoor fallbacks: Pingtung 1936 and the Main Library',
        paragraphs: [
          'When the weather is poor, indoor venues are the main option. The Cultural Affairs Department of the Pingtung County Government states that Pingtung 1936 Cultural Base\'s indoor halls are open Tuesday to Sunday 09:00–18:00 with the last tickets sold at 17:00, and the outdoor area is open Tuesday to Sunday 09:00–21:00, opening as normal on national holidays with closure days announced separately; the address is No. 1, Yancheng Road, Pingtung City, phone 08-7210234.',
          'The Cultural Affairs Department\'s library page states that the Pingtung County Main Library is open Tuesday to Sunday 09:00–21:00 and closed on Mondays and national holidays; it officially describes the library as "the only forest-style library in Taiwan", with a grounds area of nearly 5 hectares.'
        ]
      },
      {
        heading: 'How to arrange it around opening hours',
        paragraphs: [
          'The official sources do not provide a timetable or day-count suggestion for family itineraries, so this only gives ordering principles, not "arrive at this time, stay this long".'
        ],
        bullets: [
          'In the morning or when the weather is fine, put outdoor parks first and keep indoor venues as a weather fallback; the opening hours of most parks themselves are not announced officially, so follow on-site signs.',
          'For venues with fixed closing days and last-entry times (such as Pingtung 1936, Tuesday to Sunday with the last tickets at 17:00, and the Main Library, closed Mondays and national holidays), confirm the dates first.',
          'Night market shops have different hours; the official district listing marks it as open every day, 24 hours, and notes that hours vary by each shop, so confirm your shops yourself when visiting with children.'
        ]
      },
      {
        heading: 'What the official sources do not provide',
        bullets: [
          'The daily opening hours and closing days of most parks: the official pages do not list them item by item; follow on-site signs.',
          'The Main Library\'s street address: the official library page does not list a street number, so this site does not quote an unverified address.',
          'The suitable age, maintenance, or temporary closure status of each play facility: no official item-by-item announcement.',
          'Distances or walking times between the parks, venues, and the night market: not provided officially.'
        ]
      }
    ],
    tips: [
      { title: 'Keep indoor venues as the fallback', text: 'Plan outdoor parks first, and switch to Pingtung 1936 or the Pingtung County Main Library if the weather turns.' },
      { title: 'Check the closing days', text: 'Pingtung 1936 is open Tuesday to Sunday and the Main Library is closed on Mondays; check the dates before arranging.' }
    ],
    faqs: [
      {
        q: 'Do the parks have opening hours?',
        a: 'The official pages do not list daily opening periods for most parks item by item. This site does not quote unverified hours; please follow on-site signs.'
      },
      {
        q: 'Where can we go with children when it rains?',
        a: 'Consider indoor venues with fixed opening hours, such as Pingtung 1936 Cultural Base (indoor halls Tuesday to Sunday 09:00–18:00) and the Pingtung County Main Library (Tuesday to Sunday 09:00–21:00).'
      },
      {
        q: 'How many days should a family itinerary take?',
        a: 'The official sources give no day-count or timetable suggestion. Please arrange it yourself according to each sight\'s opening hours and how your children are doing.'
      }
    ],
    related: [
      { href: '/nearby/pingtung-county-park/', label: 'Pingtung County People\'s Park', note: 'An officially described industrial heritage waterfront park with children\'s play areas.' },
      { href: '/nearby/pingtung-main-library/', label: 'Pingtung County Main Library', note: 'Official opening hours and closing days.' },
      { href: '/visit/rainy-day-plan/', label: 'Rainy day plan', note: 'Indoor arrangements when the weather is poor.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · Tourist sights (official descriptions of park-type sights)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Cultural Affairs Department, Pingtung County Government · Pingtung 1936 Cultural Base (opening hours and address)',
        href: 'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D'
      },
      {
        label: 'Cultural Affairs Department, Pingtung County Government · Pingtung County Main Library (opening hours and closing days)',
        href: 'https://www.cultural.pthg.gov.tw/library/default.aspx'
      },
      {
        label: 'Pingtung County Government "Pingtung on Film" · Pingtung County People\'s Park (opening date, park scale, and facilities)',
        href: 'https://www.pthg.gov.tw/film/Photo_Content.aspx?n=1635F69C7777535B&s=CF6C48CEFB93A5EE'
      },
      {
        label: 'Pingtung County Government news · description of the century-old Pingtung Park',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=EC690F93E81FF22D&s=A5E0107F9431E791'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Opening hours, closing days, and facility status may change; please rely on official announcements and on-site signs before setting off.'
  }
];
