import type { GuideArticle } from '../types';

export const transportEn: GuideArticle[] = [
  {
    slug: 'pingtung-station-walk',
    path: 'transport/pingtung-station-walk',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'How to walk from Pingtung Station to Pingtung Night Market | Confirming exits and routes',
    description:
      'Official information on TRA Pingtung Station, the Pingtung Bus Terminal and the night market location point — why this site does not state a walking time, and which coordinate to use to plan a route before you set off.',
    breadcrumb: 'Station walking route',
    kicker: 'From Pingtung Station',
    h1: 'Pingtung Station to Pingtung Night Market: confirming exits and routes',
    lead:
      'Walking from Pingtung Station to the night market is not about memorising a number of minutes; it is about first confirming which exit you come out of, which side you walk on, and whether there is construction or traffic control that day. This page gathers the official information that can be verified.',
    sections: [
      {
        heading: 'Start by confirming two official locations',
        paragraphs: [
          'The official information for TRA Pingtung Station is: address "No. 62, Gongyong Rd., Jianguo Vil., Pingtung City, Pingtung County 900-011", opening hours 04:50 to 00:40, telephone 08-7515140.',
          'For the Pingtung Bus Terminal, the officially marked location of the Pingtung Bus counter is "No. 45, Guangfu Rd., Pingtung City, Pingtung County". The bus terminal and the railway station have different street addresses; if you are transferring to a bus, first check their relative positions.'
        ]
      },
      {
        heading: 'The location point at the night market end',
        paragraphs: [
          'The night market appears on Google Maps as "屏東觀光夜市" (Pingtung Tourist Night Market), with the address shown as No. 36, Minzu Rd., Pingtung City. This street number is a tourist-spot location point; it does not mean every shop shares the same number, nor is it a vehicle entrance.',
          'When navigating, check that you have "Pingtung City" and "Minzu Rd." to avoid being taken to a night market of the same name in another township of Pingtung County.'
        ]
      },
      {
        heading: 'Why this site does not state a walking time',
        paragraphs: [
          'The public pages of Taiwan Railways, the Pingtung County Government and the Pingtung City Office do not provide a walking distance or time from the station to the night market; the minute figures circulating online come from different sources, and it cannot be verified which exit or which route they refer to.',
          'A more reliable approach is: first confirm your exit and the mobility needs of the people with you, build a route with that day map, and cross-check the junctions and pedestrian passages on site.'
        ]
      },
      {
        heading: 'Accessibility and station facilities',
        paragraphs: [
          'Pingtung County Government tourism information states that TRA Pingtung Station has an accessible ramp on the left side of the south second gate, service bells on the right side of each main gate and on the right of window No. 4 at the ticket office, and lifts on floors 1 to 3; the station customer service telephone is (08)751-5140, service hours 06:00 to 24:00.',
          'Facilities inside the station do not mean the whole journey is accessible. The road surface, arcades and junctions between the station and the night market vary and need to be checked on the day; if you have specific needs, we suggest asking the station in advance and allowing extra time.'
        ]
      }
    ],
    tips: [
      { title: 'Remember the street numbers, not the landmarks', text: 'The station is No. 62, Gongyong Rd., the bus terminal is No. 45, Guangfu Rd., and the night market location is No. 36, Minzu Rd.' },
      { title: 'Confirm your exit first', text: 'Different exits lead to different streets — decide which exit you will use before you set off.' }
    ],
    faqs: [
      {
        q: 'How many minutes does it take to walk from the station to the night market?',
        a: 'Official pages do not provide this figure, and the minutes quoted online come from different sources. Estimate for yourself based on your exit and that day route.'
      },
      {
        q: 'Can I drive directly to No. 36, Minzu Rd.?',
        a: 'Not necessarily. No. 36 is a tourist-spot location point, not a verified vehicle entrance or a legal drop-off point.'
      },
      {
        q: 'Is the whole route from the station to the night market accessible?',
        a: 'The station has ramps, lifts and service bells, but conditions outside the station vary; this site has no verified information that the whole route is accessible.'
      }
    ],
    related: [
      { href: '/transport/', label: 'Getting there & parking overview', note: 'The full way to check from your starting point and schedules to legal parking.' },
      { href: '/transport/parking-guide/', label: 'Parking guide', note: 'Car park names and rates announced by the county government.' },
      { href: '/transport/from-kaohsiung/', label: 'From Kaohsiung', note: 'Official information on TRA, bus and THSR transfers.' }
    ],
    sources: [
      {
        label: 'Taiwan Railways · Pingtung Station and nearby information (address, opening hours, telephone)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      },
      {
        label: 'Pingtung Bus Company · service locations (Pingtung Bus Terminal, No. 45, Guangfu Rd.)',
        href: 'https://www.ptbus.com.tw/intro/0/0?status=12'
      },
      {
        label: 'Pingtung County Government tourism information · Pingtung transport (accessible ramp, service bell, station customer service)',
        href: 'https://www.i-pingtung.com/pingtungtransportation'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Station facilities, exits and road conditions may change; please confirm with the station and on-site signage before you set off.'
  },
  {
    slug: 'parking-guide',
    path: 'transport/parking-guide',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'Pingtung Night Market parking guide | County-announced car parks and rates',
    description:
      'A compilation of the names, spaces and rates of public and private off-street car parks announced by the Pingtung County Government Department of Transportation and Tourism, an explanation of on-street parking charges, and which information still needs to be confirmed on site.',
    breadcrumb: 'Parking guide',
    kicker: 'Parking',
    h1: 'Pingtung Night Market parking guide: county-announced car parks and rates',
    lead:
      'This page only compiles the car park names and rates published by the Pingtung County Government Department of Transportation and Tourism, and does not recommend any particular site. Rates and space counts may change, so please check the official page and on-site notices again before you set off.',
    sections: [
      {
        heading: 'Public off-street car parks announced by the county government',
        paragraphs: [
          'The names and rates below are taken from the Pingtung County Government Department of Transportation and Tourism page announcing public and private off-street car parks. That page does not list the address of each site, so search the name in your navigation to find the actual location, and confirm the direction of the entrance.'
        ],
        table: {
          head: ['Car park', 'Spaces (county announcement)', 'Rate (county announcement)'],
          rows: [
            ['Minsheng Rd. multi-storey car park', '622 car spaces (including 14 women-and-children spaces, 13 accessible spaces and 20 EV spaces)', 'NT$20 per hour; weekday daily maximum NT$150, national holiday daily maximum NT$200'],
            ['Zhonghua multi-storey car park', '286 car spaces; 216 motorcycle spaces (including 6 accessible spaces)', 'Cars NT$20 per hour, daily maximum NT$120; motorcycles NT$30 per entry'],
            ['Xingfu Park car park', 'Not listed on that page', 'NT$20 per hour, daily maximum NT$160'],
            ['Xinyi Rd. multi-storey car park', 'Not listed on that page', 'NT$20 per hour, daily maximum NT$160'],
            ['Pingtung Park Ren\'ai Rd. underground car park', 'Not listed on that page', 'NT$20 per hour, daily maximum NT$160'],
            ['Pingtung County Government multi-storey car park', 'Not listed on that page', 'NT$20 per hour, daily maximum NT$100'],
            ['Pingtung 1936 Cultural Base multi-storey car park', 'Not listed on that page', 'NT$20 per hour, daily maximum NT$100']
          ]
        }
      },
      {
        heading: 'What the announcement says about monthly passes and local-resident discounts',
        paragraphs: [
          'The same county announcement lists monthly-pass information, for example Minsheng Rd. multi-storey car park at NT$1,500 per month and Zhonghua multi-storey car park at NT$500 per month, and states that the local-resident discount covers Jinchuan Village and Nanshu Village. The night market is located in Jinchuan Village, but the eligibility conditions and how to apply are still subject to the county government and on-site announcements.',
          'That page does not list the address of each car park, so this announcement alone cannot tell you which one is closest to the night market. Please judge for yourself by navigation distance and on-site signage.'
        ]
      },
      {
        heading: 'How on-street parking is charged',
        paragraphs: [
          'Under the rate standard announced by the Pingtung County Government, timed spaces cost NT$20 per hour for small vehicles and NT$40 per hour for large vehicles; per-entry spaces cost NT$30 per entry for small vehicles and NT$60 per entry for large vehicles; charging hours are 08:00 to 22:00 every day, and parking for less than 5 minutes is not charged.',
          'The county government also announced that from 15 August 2019 (ROC year 108) new on-street paid parking sections were added, including Gongyuan East Rd. (Ziyou Rd. to Shuiyuan St.), Ziyou Rd. (Wancang St. to Ziyou West Rd.) and Zhongshan Rd. (Shengli Rd. to Lanzhou St.), all charged per entry. Whether these sections relate to your route depends on comparing the actual locations.'
        ]
      },
      {
        heading: 'What this compilation does not tell you',
        bullets: [
          'The names, addresses and rates of specific car parks around Minzu Rd. and Minquan Rd. cannot be found on official pages, and this site will not add guessed information.',
          'Real-time availability, holiday controls and temporary closures have no public data; you can only check on site or read each car park announcement.',
          'The direction of each car park entrance and pedestrian routes still need to be confirmed on site; being reachable by navigation does not mean you can park temporarily.'
        ]
      }
    ],
    tips: [
      { title: 'Note the car park names first', text: 'The county announcement gives names and rates; navigating by name is more accurate than navigating by the night market street number.' },
      { title: 'Read the on-site rate board', text: 'Announced rates may change, so check the on-site signage and charging method before entering.' }
    ],
    faqs: [
      {
        q: 'Is there a car park next to the night market?',
        a: 'Official pages do not announce car parks on Minzu Rd. or Minquan Rd., so this site cannot confirm distances or sites. Please judge by navigation and on-site signage.'
      },
      {
        q: 'How are parking fees calculated?',
        a: 'Most public car parks announced by the county government charge NT$20 per hour with a daily maximum; on-street timed spaces are also NT$20 per hour, or NT$30 per entry. The on-site announcement prevails.'
      },
      {
        q: 'Are parking fees charged at night?',
        a: 'The county government announces on-street charging hours of 08:00 to 22:00 daily. Overnight parking must still follow road markings and on-site controls.'
      }
    ],
    related: [
      { href: '/transport/', label: 'Getting there & parking overview', note: 'Plan a route and legal parking from your actual starting point.' },
      { href: '/transport/pingtung-station-walk/', label: 'Station walking route', note: 'How to confirm exits and routes when you are not driving.' },
      { href: '/food/late-night-food/', label: 'How to check late-night hours', note: 'Return trips and parking points to note when visiting at night.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government Department of Transportation and Tourism · public and private off-street car parks (space and rate announcements)',
        href: 'https://www.pthg.gov.tw/traffic/cp.aspx?n=C37BB41135EC2410&s=BE2CC6044D14729A'
      },
      {
        label: 'Pingtung County Government · on-street parking rates and charging hours (08:00 to 22:00, no charge under 5 minutes)',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=528607F80E455D7F&s=45207325E50ABB92&sms=9F3D64DC575DFEEC'
      },
      {
        label: 'Pingtung County Government · new on-street paid parking sections from 15 August 2019 (ROC year 108)',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=528607F80E455D7F&s=66C2DD1AFEA266D7&sms=9F3D64DC575DFEEC'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Rates, space counts and charged road sections may change; please refer to the county government and on-site announcements before you set off.'
  },
  {
    slug: 'from-kaohsiung',
    path: 'transport/from-kaohsiung',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'How to get from Kaohsiung to Pingtung Night Market | TRA, bus and THSR transfers',
    description:
      'Official information on TRA Kaohsiung Station and Xinzuoying Station, the Kaohsiung Bus routes and the stops of the Pingtung Bus Kenting Express, plus clarification of common misunderstandings such as the Kenting Express not passing through Pingtung City.',
    breadcrumb: 'From Kaohsiung',
    kicker: 'From Kaohsiung',
    h1: 'Kaohsiung to Pingtung Night Market: TRA, bus and THSR transfers',
    lead:
      'From Kaohsiung to Pingtung City, the TRA train is the most direct way; with the THSR you must first transfer to TRA at Zuoying. Bus routes each have their own stopping ranges, and choosing the wrong one means a long detour, so this page sets out the official information separately.',
    sections: [
      {
        heading: 'By TRA: from Kaohsiung Station or Xinzuoying Station',
        paragraphs: [
          'The official information for TRA Kaohsiung Station is: address "No. 318, Jianguo 2nd Rd., Gangxi Vil., Sanmin Dist., Kaohsiung City 807-001", opening hours 04:33 to 00:30 for the east ticket gate and 07:00 to 21:45 for the west ticket gate, telephone 07-2352376.',
          'The official information for TRA Xinzuoying Station is: address "No. 1, Zhanqian North Rd., Weibei Vil., Zuoying Dist., Kaohsiung City 813-014", opening hours 04:52 to 00:19, telephone 07-5887825. The official real-time information for both stations shows stops by Tze-Chiang, local trains and fast local trains.',
          'This site has no verified information on the headways or timetables of individual services; please rely on the official timetable query on your day of travel.'
        ]
      },
      {
        heading: 'Transferring from THSR Zuoying Station to TRA',
        paragraphs: [
          'The official notice for TRA Xinzuoying Station mentions that passengers entering or leaving this station outside the business hours of THSR Zuoying Station and Kaohsiung Metro Zuoying Station should use Zhanqian North Rd. or the lift at the car park on the THSR road end. This note reflects that Xinzuoying Station is connected to THSR Zuoying Station and Metro Zuoying Station, but the actual transfer route should follow on-site signage.',
          'This site has no verified data on transfer walking times; we suggest checking the TRA timetable for that day first and then allowing time for moving within the station.'
        ]
      },
      {
        heading: 'Highway bus routes and a common misunderstanding',
        paragraphs: [
          'Kaohsiung Bus route 8048 is officially labelled "MRT Metropolitan Park Station – Fengshan – Pingtung"; its stop sequence includes "Pingtung" and "West Pingtung", fares are calculated by distance, and you must tap in and out.',
          'Pingtung Bus route 9189, the Kenting Express, departs from THSR Zuoying Station; the official description says it stops only at six stations: Fangliao, Checheng Farmers Association, the National Museum of Marine Biology and Aquarium transfer station, Hengchun Bus Terminal, Nanwan and Xiaowan. This route does not pass through Pingtung City, so if you are heading to Pingtung Tourist Night Market, do not treat it as an option for entering Pingtung City.'
        ]
      },
      {
        heading: 'After arriving in Pingtung',
        paragraphs: [
          'The officially marked location of the Pingtung Bus counter at Pingtung Bus Terminal is "No. 45, Guangfu Rd., Pingtung City, Pingtung County". For moving within the station, your choice of exit and the walking route after arriving in Pingtung, continue with the walking route guide.',
          'Pingtung city buses are overseen by the Pingtung County Government, and the official description says there are 32 routes in total, of which 25 are operated by Pingtung Bus and 7 by Kaohsiung Bus. For actual routes and schedules, please rely on the official query.'
        ]
      }
    ],
    tips: [
      { title: 'The THSR needs a TRA transfer', text: 'The THSR does not run directly to Pingtung City, so you must transfer to TRA at Zuoying; check the schedules first.' },
      { title: 'The Kenting Express does not enter Pingtung City', text: '9189 stops at Fangliao, Hengchun and other places, unlike the Pingtung City routes.' }
    ],
    faqs: [
      {
        q: 'How long does the TRA take from Kaohsiung to Pingtung?',
        a: 'This site has no verified travel time or headway data; please check the official timetable for your day of travel.'
      },
      {
        q: 'Can the THSR reach Pingtung directly?',
        a: 'THSR Zuoying Station is next to TRA Xinzuoying Station, so you need to transfer to TRA to continue to Pingtung; follow on-site signage for the actual route.'
      },
      {
        q: 'Is there a bus that goes right to the night market entrance?',
        a: 'Official route information is given by stop names and does not provide the distance to the night market. This site cannot confirm that any route stops at the night market entrance.'
      }
    ],
    related: [
      { href: '/transport/', label: 'Getting there & parking overview', note: 'The full way to check from your starting point and schedules to legal parking.' },
      { href: '/transport/pingtung-station-walk/', label: 'Station walking route', note: 'Confirming exits and routes after arriving in Pingtung.' },
      { href: '/food/', label: 'Must-eat food', note: 'You are here now, so start with the representative snacks listed officially.' }
    ],
    sources: [
      {
        label: 'Taiwan Railways · Kaohsiung Station and nearby information (address, opening hours)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/4400'
      },
      {
        label: 'Taiwan Railways · Xinzuoying Station and nearby information (address, opening hours and transfer notice)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/4340'
      },
      {
        label: 'Kaohsiung Bus · route 8048 (MRT Metropolitan Park Station – Fengshan – Pingtung)',
        href: 'https://www.ksbus.com.tw/bus_info.asp?id=160'
      },
      {
        label: 'Pingtung Bus · 9189 Kenting Express (stops and operating description)',
        href: 'https://www.ptbus.com.tw/news_info/0/1/118?status=5'
      },
      {
        label: 'Pingtung County Government Department of Transportation and Tourism · bus system (number of Pingtung city bus routes)',
        href: 'https://www.pthg.gov.tw/traffic/cp.aspx?n=F994233739EDA57D'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Schedules, timetables and routes may change; please rely on the official timetable queries of each operator before you set off.'
  },
  {
    slug: 'best-time-to-visit',
    path: 'visit/best-time-to-visit',
    kind: 'article',
    hubHref: '/hours/',
    hubLabel: 'Opening hours',
    title: 'Pingtung Night Market: daytime or night? Choosing and confirming a time slot',
    description:
      'The official listing marks it as open every day, 24 hours, noting that hours vary by shop; this page helps you choose a time slot using four conditions: food type, crowds, the return trip and the weather.',
    breadcrumb: 'Daytime or night',
    kicker: 'When to go',
    h1: 'Pingtung Night Market: daytime or night? Choosing and confirming a time slot',
    lead:
      'There is no standard answer to "what time is best", because the official information only marks the district as a whole and gives no timetable for all the vendors. What is certain: your time slot should match the type of food you want, your return-trip conditions and the weather.',
    sections: [
      {
        heading: 'First, distinguish two kinds of time labelling',
        paragraphs: [
          'The Pingtung County Government "Amazing Pingtung" night market directory marks Pingtung City Tourist Night Market as "open every day, 24 hours (hours vary by individual shop)"; a county publication also labels it as "24 hours". These are both district-level labels.',
          'A district label and the actual service hours of a shop are two different things. This site opening hours guide already sets out the differences between official and map labels, so they are not repeated here.'
        ]
      },
      {
        heading: 'Use the food type to decide your time slot',
        bullets: [
          'Sit-down main meals such as hot pot or chicken rice usually need a full stretch of time and queuing on site.',
          'Tasting-style snacks such as Taiwanese meatballs or thick soup are good for arranging as you walk, but ask when they sell out.',
          'Shaved ice and desserts usually come last, and choices are affected when the weather is cooler or rainy.'
        ]
      },
      {
        heading: 'Crowds, the return trip and weather',
        paragraphs: [
          'Crowds differ markedly on holidays, long weekends and during local events, affecting queues and routes. For the return trip, the officially marked opening hours of TRA Pingtung Station are 04:50 to 00:40, so think through how you will get around after the last train.',
          'If you drive, the on-street parking charging hours announced by the Pingtung County Government are 08:00 to 22:00 every day, with separate parking and control rules at night.'
        ]
      },
      {
        heading: 'If you arrive in the daytime, how to plan the city',
        paragraphs: [
          'If you arrive in Pingtung City during the day, you can spend the time on city sights first and return to the night market for dinner in the evening. Among the official routes published by the Pingtung City Office is one that starts at Pingtung 1936 Cultural Base and ends at Pingtung Tourist Night Market.',
          'Actual opening hours, transport and distances still need to be checked separately; do not simply copy someone else itinerary.'
        ]
      }
    ],
    tips: [
      { title: 'Decide what kind of food first', text: 'Main meals and tasting snacks suit different time slots; decide the type, then pick the time.' },
      { title: 'Work out your return trip first', text: 'The last train and your pick-up time decide how long you can stay; confirm before you set off.' }
    ],
    faqs: [
      {
        q: 'Is there anything to eat if I go in the daytime?',
        a: 'The official listing says open every day, 24 hours, noting that hours vary by individual shop. This site has no timetable for all vendors and cannot guarantee choices at any specific time slot.'
      },
      {
        q: 'When are the fewest people there?',
        a: 'This site has no crowd statistics and cannot offer time-slot advice; on holidays and during events, please allow more time.'
      },
      {
        q: 'Is it still worth visiting in the rain?',
        a: 'Weather affects walking and seating arrangements. Before you set off, check local government and transport operator announcements, and confirm each shop situation that day.'
      }
    ],
    related: [
      { href: '/hours/', label: 'How to read opening hours', note: 'A summary of the differences between official and map labels.' },
      { href: '/itineraries/pingtung-half-day/', label: 'Pingtung City half-day trip', note: 'How to plan the city by day and the night market by night.' },
      { href: '/food/late-night-food/', label: 'How to check late-night hours', note: 'Three things to confirm when visiting at night.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government "Amazing Pingtung" night market directory (open every day, 24 hours, hours vary by individual shop)',
        href: 'https://www.amazing-pingtung.com/bzr'
      },
      {
        label: 'Taiwan Railways · Pingtung Station and nearby information (opening hours 04:50 to 00:40)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      },
      {
        label: 'Pingtung County Government · on-street parking rates and charging hours',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=528607F80E455D7F&s=45207325E50ABB92&sms=9F3D64DC575DFEEC'
      }
    ],
    bodyNote: 'Sources checked 3 November 2026. Opening, transport and weather information may change; please refer to on-site and official announcements before you set off.'
  },
  {
    slug: 'thsr-zuoying-transfer',
    path: 'transport/thsr-zuoying-transfer',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'THSR Zuoying transfer to TRA for Pingtung | Route and timing checks',
    description:
      'A compilation of the Taiwan High Speed Rail official page for THSR Zuoying Station: the address, business hours and the official note on transferring to TRA Xinzuoying Station, covering the transfer route, the out-of-hours connection and the frequency and walking times this site has not verified.',
    breadcrumb: 'THSR Zuoying transfer',
    kicker: 'THSR Zuoying transfer',
    h1: 'THSR Zuoying transfer to TRA for Pingtung: route and timing checks',
    lead:
      'There is no direct high-speed rail service to Pingtung City, so the usual way is to transfer to TRA at THSR Zuoying Station. This guide follows the THSR official note on the transfer route and hours, and marks what officials do not provide.',
    sections: [
      {
        heading: 'Official information for THSR Zuoying Station',
        paragraphs: [
          'The Taiwan High Speed Rail official page lists the address as "No. 105, Gaotie Rd., Zuoying District, Kaohsiung City"; business hours are 05:25 to 24:00, and ticket sales are from 05:25 to the last train departure time.',
          'This is station-level official information; for individual train times, refer to THSR official enquiries.'
        ]
      },
      {
        heading: 'How officials describe the TRA transfer',
        paragraphs: [
          'The THSR transfer note reads: "Passengers can take the central walkway on the 2nd floor of THSR Zuoying Station to Xinzuoying Railway Station, and transfer to TRA services north towards Nanzi, Qiaotou, Gangshan and other stations, or south towards Kaohsiung, Pingtung and other stations."',
          'In other words, the Pingtung direction requires a TRA transfer at Xinzuoying Station. This official wording gives a direction and a path, not TRA timetables.'
        ]
      },
      {
        heading: 'The connection outside business hours',
        paragraphs: [
          'The THSR note also says: "Please use the connecting walkway beside the car park on the 2nd floor of THSR Zuoying Station to reach TRA Xinzuoying Station." This is the official instruction for the out-of-hours period.',
          'This site has no verified walking-time or in-station route-length data. It is best to check the TRA timetable first, then allow for in-station movement.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'The frequency, journey time and last train from TRA Xinzuoying Station to Pingtung Station: refer to TRA official timetable enquiries.',
          'The official pages do not mention a "MRT Zuoying Station" transfer: this site does not add an unverified metro route.',
          'The live status of THSR Zuoying entrances and car parks: confirm on site.'
        ]
      }
    ],
    tips: [
      { title: 'Look for "Xinzuoying Station"', text: 'The official transfer note refers to TRA Xinzuoying Station, not TRA Zuoying (Old City) Station.' },
      { title: 'Budget the transfer time', text: 'Officials give the route but not a walking time, so allow for it in your plan.' }
    ],
    faqs: [
      {
        q: 'Does the high-speed rail go directly to Pingtung?',
        a: 'No. The THSR official transfer note says to take the central walkway on the 2nd floor of THSR Zuoying Station to Xinzuoying Railway Station, then transfer to TRA south towards Pingtung.'
      },
      {
        q: 'How long does the transfer take?',
        a: 'Officials do not provide a walking time. Allow for it based on that day TRA timetable and in-station signage.'
      },
      {
        q: 'Is there a connection after hours?',
        a: 'The THSR note states that outside business hours, use the connecting walkway beside the car park on the 2nd floor of THSR Zuoying Station to reach TRA Xinzuoying Station.'
      }
    ],
    related: [
      { href: '/transport/from-kaohsiung/', label: 'From Kaohsiung', note: 'The overall picture for TRA, coach and THSR transfers.' },
      { href: '/transport/pingtung-transfer-station/', label: 'Pingtung Transfer Station', note: 'Counter information for onward coach transfers once in Pingtung.' },
      { href: '/transport/pingtung-station-walk/', label: 'Station walking route', note: 'Exit and route checks after arriving at Pingtung Station.' }
    ],
    sources: [
      {
        label: 'Taiwan High Speed Rail · THSR Zuoying Station (address, business hours and TRA transfer note)',
        href: 'https://www.thsrc.com.tw/ArticleContent/f2519629-5973-4d08-913b-479cce78a356'
      },
      {
        label: 'TRA · Xinzuoying Station information (transfer notice)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/4340'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Business hours, services and in-station routes may change; please refer to each operator official enquiries before you set off.'
  },
  {
    slug: 'pingtung-city-bus',
    path: 'transport/pingtung-city-bus',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'Pingtung city bus | The 32 routes and how the operators break down',
    description:
      'A compilation of the Pingtung County Government Department of Transportation and Tourism page: 32 city bus routes run by 2 operators, with 25 routes for Pingtung Bus and 7 for Kaohsiung Bus, plus Pingtung Bus internal categories and the frequency details officials do not provide.',
    breadcrumb: 'Pingtung city bus',
    kicker: 'Pingtung city bus',
    h1: 'Pingtung city bus: the 32 routes and operator breakdown',
    lead:
      'The Pingtung city bus network is administered by the Pingtung County Government, and officials list 32 routes across 2 operators. This guide sets out the official figures and categories, and notes that frequency and stops still need checking with the operators.',
    sections: [
      {
        heading: 'The scale officials publish',
        paragraphs: [
          'The Pingtung County Government Department of Transportation and Tourism page reads: "Pingtung city buses: 32 routes in total, administered by the Pingtung County Government and run by 2 operators".',
          'The two operators are listed as "Pingtung Bus: 25 routes" and "Kaohsiung Bus: 7 routes". These are route counts, not service frequency.'
        ]
      },
      {
        heading: 'How Pingtung Bus categorises its routes',
        paragraphs: [
          'Within the 25 Pingtung Bus routes, officials further divide them into three groups: "inter-city express 1, community service 16, sightseeing bus 8".',
          'The "sightseeing bus" group includes routes with limited operating days (such as the 506A Pingtung City holiday sightseeing bus), so check whether it runs that day before you set off.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'The frequency, first and last buses and timetables of each route: the official page does not list them; refer to each operator official enquiries.',
          'Stop locations and the distance from each stop to the night market: officials do not provide them, and this site does not guess.',
          'Live information on route changes or temporary diversions: check operator announcements.'
        ]
      },
      {
        heading: 'How to use it for a night market trip',
        paragraphs: [
          'If Pingtung Night Market is your goal, first check whether the route you want stops at a relevant city stop, then plan around that day timetable; do not treat "the route exists" as "frequent service".',
          'Pingtung Transfer Station is a key node for city coaches, so once in Pingtung you can check onward routes there first.'
        ]
      }
    ],
    tips: [
      { title: 'Route count is not frequency', text: 'Officials publish 32 routes, but that does not mean a dense service at every hour.' },
      { title: 'Check the operating day', text: 'Sightseeing buses mostly run at weekends, so find another route on weekdays.' }
    ],
    faqs: [
      {
        q: 'How many Pingtung city bus routes are there?',
        a: 'According to the Pingtung County Government Department of Transportation and Tourism page, there are 32 city bus routes: 25 for Pingtung Bus and 7 for Kaohsiung Bus.'
      },
      {
        q: 'How often do the buses run?',
        a: 'The official page does not list frequency or timetables. Refer to each operator official enquiries.'
      },
      {
        q: 'Is there a bus to Pingtung Night Market?',
        a: 'Officials label routes by stop name and do not provide the distance to the night market. This site cannot confirm any route stops at the night market entrance.'
      }
    ],
    related: [
      { href: '/transport/', label: 'Getting there & parking overview', note: 'The full check of start point, services and lawful parking.' },
      { href: '/transport/pingtung-transfer-station/', label: 'Pingtung Transfer Station', note: 'Official counter information for the city coach node.' },
      { href: '/nearby/pingtung-main-library/', label: 'Pingtung Main Library', note: 'Officials mark routes 8227, 8228 and 8229 as serving it.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government Department of Transportation and Tourism · bus system (32 city routes, operators and categories)',
        href: 'https://www.pthg.gov.tw/traffic/cp.aspx?n=F994233739EDA57D'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Route counts, operators and operating days may change; please refer to official enquiries before you set off.'
  },
  {
    slug: 'pingtung-transfer-station',
    path: 'transport/pingtung-transfer-station',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'Pingtung Transfer Station | Address, counter telephone and service hours',
    description:
      'A compilation of the Pingtung Bus official service point page for the Pingtung Bus counter at Pingtung Transfer Station: No. 45 Guangfu Road, telephone 08-7324103 and the weekday/holiday service hours, plus the platform and schedule details this site could not confirm.',
    breadcrumb: 'Pingtung Transfer Station',
    kicker: 'Pingtung Transfer Station',
    h1: 'Pingtung Transfer Station: address, counter telephone and service hours',
    lead:
      'Pingtung Transfer Station is the node for onward coach transfers once you arrive in Pingtung. Officials publish only the Pingtung Bus counter location, telephone and service hours; platforms and schedules still need checking with the operators.',
    sections: [
      {
        heading: 'The counter location and telephone officials list',
        paragraphs: [
          'The Pingtung Bus service point page lists the "Pingtung Bus counter at Pingtung Transfer Station", with the address "No. 45, Guangfu Rd., Pingtung City, Pingtung County" and telephone 08-7324103.',
          'The transfer station and TRA Pingtung Station have different street numbers (the station is No. 62 Gongyong Road), so if you are transferring to a coach, first confirm how the two relate.'
        ]
      },
      {
        heading: 'Service hours',
        paragraphs: [
          'The official counter service hours are "weekdays and holidays 08:00–11:00 & 14:00–18:00".',
          'Counter service hours are not the same as coach operating hours. If you arrive outside those hours, you still need to arrange things around each operator schedule and platform information.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'The number and location of each coach platform: the official service point page does not list them.',
          'The timetable of each route within the station: refer to each operator enquiries.',
          'The distance or walking time between the transfer station and the night market: officials do not provide it.'
        ]
      },
      {
        heading: 'How to use it for a night market trip',
        paragraphs: [
          'If you arrive by coach, confirm which platform and direction you are on, then plan your move towards the night market; for the related station exit and route checks, continue with the walking route guide.',
          'The city bus network is administered by the county government, and the official figure is 32 routes; for actual routes and services, refer to official enquiries.'
        ]
      }
    ],
    tips: [
      { title: 'Check which station it is', text: 'The transfer station is No. 45 Guangfu Road; TRA Pingtung Station is No. 62 Gongyong Road. Different numbers.' },
      { title: 'Counter hours are not service hours', text: '08:00–11:00 and 14:00–18:00 are counter hours; coach services are counted separately.' }
    ],
    faqs: [
      {
        q: 'Where is Pingtung Transfer Station?',
        a: 'The Pingtung Bus official page marks the counter at No. 45, Guangfu Rd., Pingtung City, Pingtung County.'
      },
      {
        q: 'When is the counter open?',
        a: 'The official label is weekdays and holidays 08:00–11:00 and 14:00–18:00. This is not coach operating time.'
      },
      {
        q: 'How long does it take to walk from the transfer station to the night market?',
        a: 'Officials do not provide a distance or walking time. Assess it with that day map.'
      }
    ],
    related: [
      { href: '/transport/pingtung-station-walk/', label: 'Station walking route', note: 'The street-number difference between the station and the transfer station, and route checks.' },
      { href: '/transport/pingtung-city-bus/', label: 'Pingtung city bus', note: 'Route numbers and operators of the city bus network.' },
      { href: '/transport/thsr-zuoying-transfer/', label: 'THSR Zuoying transfer', note: 'How to reach Pingtung via a high-speed rail to TRA transfer.' }
    ],
    sources: [
      {
        label: 'Pingtung Bus · service points (Pingtung Bus counter at Pingtung Transfer Station: address, telephone and service hours)',
        href: 'https://www.ptbus.com.tw/intro/0/0?status=12'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Counter hours and services may change; please refer to operator official enquiries before you set off.'
  },
  {
    slug: 'from-kaohsiung-airport',
    path: 'transport/from-kaohsiung-airport',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'From Kaohsiung Airport to Pingtung Night Market',
    description:
      'Official information from Kaohsiung International Airport, Kaohsiung Metro, Taiwan Railways and Pingtung Bus on transferring from the airport into Pingtung City, plus the journey times officials do not provide and what this site could not confirm.',
    breadcrumb: 'From Kaohsiung Airport',
    kicker: 'From Kaohsiung Airport',
    h1: 'Kaohsiung Airport to Pingtung Night Market: official transfer information',
    lead:
      'There is no official direct route from Kaohsiung Airport to Pingtung Night Market; the usual approach is to leave the airport by metro and then transfer to TRA for Pingtung. This page gathers only the routes published by Kaohsiung International Airport, Kaohsiung Metro and Taiwan Railways, and gives no unverified journey times.',
    sections: [
      {
        heading: 'At the airport: first decide how you will transfer',
        paragraphs: [
          'The official transport information of Kaohsiung International Airport states that the airport has Kaohsiung Metro "Kaohsiung International Airport Station" (Red Line R4), with operating hours 06:00 to 24:00. MRT Exit 2 leads to the domestic terminal and Exit 6 to the international terminal; other exits lie within the airport car park area.',
          'The same official page states that metro headways are 4 to 6 minutes at peak times and no more than 8 minutes off-peak; to change to the Orange Line, officials direct passengers to transfer at Formosa Boulevard Station (O5, R10).'
        ]
      },
      {
        heading: 'Metro then TRA: the transfer point officials mark',
        paragraphs: [
          'Kaohsiung Metro station information shows that R4 Kaohsiung International Airport and R16 Zuoying are both on the Red Line. Zuoying Station exits are labelled: Exit 1 to THSR Zuoying Station, Exit 2 to TRA New Zuoying Station.',
          'The official information for TRA New Zuoying Station is: address "No. 1, Zhanqian North Rd., Weibei Vil., Zuoying Dist., Kaohsiung City 813-014", opening hours 04:52 to 00:19, telephone 07-5887825. The station notice also states that passengers entering or leaving outside the business hours of THSR Zuoying Station and Kaohsiung Metro Zuoying Station should use Zhanqian North Rd. or the lift at the car park on the THSR road end.',
          'For confirming the street number and exits once you reach Pingtung, continue with the station walking route guide; this site has no verified in-station walking time or headway data.'
        ]
      },
      {
        heading: 'Airport coaches: the official counter and route range',
        paragraphs: [
          'The official information of Kaohsiung International Airport lists southbound coaches, including 9117 (Kaohsiung – Provincial Highway 17 – Kenting), 9117A (Kaohsiung – Provincial Highway 17 – Fangliao) and 9117B Kenting Airport Express. Officials mark the airport ticket counter in the international terminal ground-floor arrivals hall (Pingtung Bus counter, near Gate 5).',
          'The Pingtung Bus service point page lists the "Kenting Airport Express counter", located at "Kaohsiung International Airport, International Terminal, 1F Arrivals Hall, Exit 5", telephone 07-8032123, service hours weekdays and holidays 10:00 to 18:30 (closed on some days without notice).',
          'The airport official listing for 9117B is (Kaohsiung Zili Station – Kaohsiung International Airport – Dongliu Line Pier Stop – Kenting). The official stops for this route do not include Pingtung City, so if your destination is Pingtung Tourist Night Market, do not treat it as a direct way into Pingtung City.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'The journey time from the airport to the night market and the transfer walking times: official pages do not provide them, and this site does not guess.',
          'TRA headways, first and last trains and actual timetables: refer to the official TRA timetable query on your day of travel.',
          'The live routes of the airport terminals, car parks and metro station exits: confirm on site.'
        ]
      }
    ],
    tips: [
      { title: 'The metro is the officially marked option', text: 'The official operating hours of R4 Airport Station are 06:00 to 24:00; Exit 2 leads to the domestic terminal and Exit 6 to the international terminal.' },
      { title: 'Transfer to TRA at Zuoying for Pingtung', text: 'Exit 2 of Metro Zuoying Station (R16) leads to TRA New Zuoying Station for onward trains to Pingtung.' },
      { title: 'Do not take the airport coach the wrong way', text: 'The official stops of the 9117B Kenting Airport Express do not include Pingtung City.' }
    ],
    faqs: [
      {
        q: 'How long does it take from Kaohsiung Airport to Pingtung Night Market?',
        a: 'Official pages do not provide a journey time, and this site has no verified data. Please plan around the metro and TRA timetables on your day of travel.'
      },
      {
        q: 'Is there a direct coach from the airport to Pingtung City?',
        a: 'The airport coaches officials list, the 9117 series, run towards Donggang, Fangliao and Kenting; the stops of the 9117B Kenting Airport Express do not include Pingtung City.'
      },
      {
        q: 'Can I still travel if I arrive late at night?',
        a: 'The official operating hours of the airport metro station are 06:00 to 24:00; TRA New Zuoying Station is open 04:52 to 00:19. Check the last train before a late-night transfer.'
      }
    ],
    related: [
      { href: '/transport/', label: 'Getting there & parking overview', note: 'The full way to check from your starting point and schedules to legal parking.' },
      { href: '/transport/thsr-zuoying-transfer/', label: 'THSR Zuoying transfer', note: 'The transfer notes for the high-speed rail and TRA New Zuoying Station.' },
      { href: '/transport/pingtung-station-walk/', label: 'Station walking route', note: 'Exit and route checks after arriving at Pingtung Station.' }
    ],
    sources: [
      {
        label: 'Kaohsiung International Airport · transport information (metro R4, exits, headways and airport coaches)',
        href: 'https://www.kia.gov.tw/TRANS.html'
      },
      {
        label: 'Kaohsiung International Airport · home page (metro station operating hours, taxis)',
        href: 'https://www.kia.gov.tw/index.html'
      },
      {
        label: 'Kaohsiung Metro · Kaohsiung International Airport Station R4 (Red Line, entrances and exits)',
        href: 'https://www.krtc.com.tw/Guide/station_info?n=R4'
      },
      {
        label: 'Kaohsiung Metro · Zuoying Station R16 (Red Line, exits to THSR and TRA New Zuoying)',
        href: 'https://www.krtc.com.tw/eng/Guide/station_info?n=R16'
      },
      {
        label: 'Taiwan Railways · New Zuoying Station information (address, opening hours and transfer notice)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/4340'
      },
      {
        label: 'Taiwan Railways · Pingtung Station information (address, opening hours)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      },
      {
        label: 'Pingtung Bus Company · service locations (Kenting Airport Express counter location, telephone and hours)',
        href: 'https://www.ptbus.com.tw/intro/0/0?status=12'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Metro and TRA services, timetables, counter hours and in-station routes may change; please rely on the official enquiries of each operator before you set off.'
  },
  {
    slug: 'scooter-and-bike',
    path: 'transport/scooter-and-bike',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'Scooters and bikes near Pingtung Night Market',
    description:
      'Official parking announcements from the Pingtung County Government and Pingtung YouBike information: motorcycle spaces in Pingtung City, how to check a car park is licensed, and how to rent a public bicycle, plus what this site could not confirm.',
    breadcrumb: 'Scooters and bikes',
    kicker: 'Scooters and bikes',
    h1: 'Pingtung Night Market: scooters and bikes, parking and public bicycles',
    lead:
      'When you ride a scooter or bicycle to Pingtung Night Market, the key question is where you may legally park. This page gathers the motorcycle spaces announced by the Pingtung County Government, how to identify a licensed car park, and official information on the Pingtung public bicycle YouBike.',
    sections: [
      {
        heading: 'Motorcycle spaces announced by officials',
        paragraphs: [
          'The parking information of the Pingtung County Government Department of Transportation and Tourism lists the spaces and rates of the public multi-storey car parks. In Pingtung City, Zhonghua multi-storey car park has 216 motorcycle spaces (including 6 accessible spaces), charged at NT$30 per entry.',
          'In the same county announcement, the other public multi-storey car parks in Pingtung City list only car spaces and no motorcycle spaces; the only other car park with motorcycle spaces is Hengchun multi-storey car park (249 spaces), in a different location from Pingtung City.'
        ]
      },
      {
        heading: 'How to check a scooter car park is licensed',
        paragraphs: [
          'According to public notes from the Pingtung County Government Department of Transportation and Tourism, an off-street public car park must, before opening, have its operator set management rules and report them to the local competent authority for approval, and may only operate lawfully after obtaining a car park registration certificate (Articles 25 and 26 of the Parking Lot Act).',
          'The county government has found the "Fanfeng scooter car park" behind the railway station operating without a car park registration certificate, which is unlawful operation, and penalised it under Article 37 of the Parking Lot Act. The Department of Transportation and Tourism website provides a list of "registered public and private off-street car parks" that can be used to check whether an operator is registered.'
        ]
      },
      {
        heading: 'The public bicycle YouBike',
        paragraphs: [
          'The Pingtung County Government Department of Transportation and Tourism announces that Pingtung public bicycle YouBike has operated officially since February 2023 (ROC year 112), and by February 2026 (ROC year 115) had reached 170 stations in total; the county also says it expects to pass 200 stations before the end of 2026 (ROC year 115).',
          'The same official announcement states that riding YouBike 2.0 in Pingtung is free for the first 30 minutes, with the offer continuing to the end of 2026 (ROC year 115), and that TPASS schemes also include the first 30 minutes free. For rate and rental questions, officials direct the public to the YouBike official website or the 24-hour customer service line 08-8849-888.'
        ]
      },
      {
        heading: 'What this site could not confirm',
        bullets: [
          'Whether there is a YouBike station around the night market: official static pages do not list a fixed night market station; refer to the official station map and on-site signage.',
          'The names, space counts and rates of scooter car parks around Minzu Rd. and Minquan Rd.: not found on official pages, and this site will not add guessed information.',
          'Real-time availability and on-site controls for each motorcycle space: no public data, confirm on site.'
        ]
      }
    ],
    tips: [
      { title: 'Look first at Zhonghua multi-storey car park', text: 'In the county announcement, it is the only Pingtung City car park listing motorcycle spaces (216 spaces, NT$30 per entry).' },
      { title: 'Look for the car park registration certificate', text: 'A lawful operator should hold a certificate; check it against the county list of registered public and private off-street car parks.' },
      { title: 'YouBike is free for the first 30 minutes', text: 'The official offer runs to the end of 2026 (ROC year 115); use the official stations for renting and returning.' }
    ],
    faqs: [
      {
        q: 'Is there a scooter car park near the night market?',
        a: 'Among the public multi-storey car parks announced by the county, only Zhonghua multi-storey car park in Pingtung City lists motorcycle spaces (216 spaces, NT$30 per entry). For other sites and their distance from the night market, judge by navigation and on-site signage.'
      },
      {
        q: 'If I ride a scooter, how do I tell whether a car park is licensed?',
        a: 'Officials state that an off-street public car park may only operate after obtaining a car park registration certificate; check against the Department of Transportation and Tourism list of registered public and private off-street car parks.'
      },
      {
        q: 'Can I rent and return a YouBike near the night market?',
        a: 'Officials announce 170 YouBike stations across Pingtung County, but static pages do not list specific stations near the night market; refer to the official station map and on-site information.'
      }
    ],
    related: [
      { href: '/transport/', label: 'Getting there & parking overview', note: 'The full way to check from your starting point and schedules to legal parking.' },
      { href: '/transport/parking-guide/', label: 'Parking guide', note: 'Car park names and rates announced by the county government.' },
      { href: '/transport/drop-off-and-pickup/', label: 'Drop-off and pick-up', note: 'How to confirm a lawful drop-off and pick-up place.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government Department of Transportation and Tourism · parking information (public multi-storey car park spaces and rates, car park registration certificate)',
        href: 'https://www.pthg.gov.tw/traffic/cp.aspx?n=C37BB41135EC2410&s=BE2CC6044D14729A'
      },
      {
        label: 'Pingtung County Government · "Fanfeng scooter car park" found operating without a car park registration certificate (Parking Lot Act Articles 25, 26, 37)',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=EC690F93E81FF22D&s=0D45E389B86E892D'
      },
      {
        label: 'Pingtung County Government · Pingtung YouBike passes five million rides, 170 stations (first 30 minutes free, customer service line)',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=EC690F93E81FF22D&s=E3415A1E2B37D906'
      },
      {
        label: 'Pingtung County Government · public bicycle system expected to pass 200 stations before the end of 2026 (ROC year 115)',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=EC690F93E81FF22D&s=B0D08EA91072E1EF'
      },
      {
        label: 'YouBike · Pingtung County (stations and rental information)',
        href: 'https://www.youbike.com.tw/region/pthg/'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Spaces, rates, offers and station counts may change; please refer to the county government and YouBike official announcements before you set off.'
  },
  {
    slug: 'drop-off-and-pickup',
    path: 'transport/drop-off-and-pickup',
    kind: 'article',
    hubHref: '/transport/',
    hubLabel: 'Getting there & parking',
    title: 'Drop-off and pick-up at Pingtung Night Market',
    description:
      'Using Pingtung County Government parking announcements and the Road Traffic Management and Penalty Act, this page explains that no night market drop-off point is designated, how to confirm a lawful stopping place with registered car parks and road markings, and what this site could not confirm.',
    breadcrumb: 'Drop-off and pick-up',
    kicker: 'Drop-off & pick-up',
    h1: 'Pingtung Night Market: drop-off and pick-up, how to confirm a lawful stopping place',
    lead:
      'For drivers picking up or dropping off family at the night market, the usual question is where you may stop briefly. Officials have not announced a designated drop-off point for the night market, so this page gathers only verifiable car park announcements and road rules to explain how to confirm a lawful place.',
    sections: [
      {
        heading: 'Officials have not designated a night market drop-off point',
        paragraphs: [
          'The parking information and related road announcements of the Pingtung County Government Department of Transportation and Tourism do not designate a drop-off or pick-up location around Minzu Rd. or Minquan Rd. This site does not recommend any unverified temporary parking method.',
          'A more reliable approach is to first fix on a car park that appears on the official registration list as the pick-up point, and let your companions walk the short distance; the route and on-site movement still need to be checked on the day.'
        ]
      },
      {
        heading: 'Parking Lot Act: a commercial car park needs a registration certificate',
        paragraphs: [
          'According to public notes from the Pingtung County Government, an urban-planning car park or off-street public car park must, before opening, have its operator set management rules and report them to the local competent authority for approval, and may only operate lawfully after obtaining a car park registration certificate (Articles 25 and 26 of the Parking Lot Act).',
          'The county government has found the "Fanfeng scooter car park" behind the railway station operating without a registration certificate and penalised it under Article 37 of the Parking Lot Act. The Department of Transportation and Tourism website provides a list of "registered public and private off-street car parks" that can be used to choose a lawful pick-up site.'
        ]
      },
      {
        heading: 'What the road rules say about temporary stopping',
        paragraphs: [
          'Under Article 55 of the Road Traffic Management and Penalty Act, a driver who temporarily stops in any of the following situations is fined between NT$300 and NT$600: stopping on a bridge, in a tunnel, on a roundabout, opposite an obstacle, on a pavement, on a pedestrian crossing or on a fast lane; stopping within ten metres of a junction or bus stop or within five metres of a fire-engine entrance; stopping where a no-temporary-stopping sign or marking is installed; and failing to stop in the direction of travel, close to the right-hand side, or stopping in a double-parked position.',
          'The same article provides that for picking up or setting down children under seven or people with limited mobility, temporary stopping is not subject to the three-minute limit. Article 56 provides that stopping where temporary stopping is prohibited, or in front of the entrance of a public place such as a market, is fined between NT$600 and NT$1,200.'
        ]
      },
      {
        heading: 'How to confirm a lawful drop-off place',
        bullets: [
          'First check the county list of registered public and private off-street car parks and choose a registered car park as the pick-up point.',
          'Check the signs and markings on site: do not stop where a no-temporary-stopping sign or marking is installed, or on a pavement, pedestrian crossing, at a junction or within ten metres of a bus stop.',
          'Do not stop in front of the entrance of a public place such as a market, so as not to block pedestrians and traffic.',
          'If children or people with limited mobility are with you, you may state the need under the rules, but you must still obey the other no-temporary-stopping rules.'
        ]
      }
    ],
    tips: [
      { title: 'No designated drop-off point', text: 'The county parking and road announcements do not designate a night market drop-off point; confirm on site.' },
      { title: 'A licensed car park is the safest pick-up point', text: 'Arrange it using the county list of registered public and private off-street car parks.' },
      { title: 'Read the signs and markings', text: 'Stopping where temporary stopping is prohibited can be fined under Article 55 of the Road Traffic Management and Penalty Act.' }
    ],
    faqs: [
      {
        q: 'Is there a lawful drop-off point at Pingtung Night Market?',
        a: 'Official announcements do not designate a drop-off point on Minzu Rd. or Minquan Rd., and this site does not recommend any particular temporary parking; follow on-site signs and markings and registered car parks.'
      },
      {
        q: 'Can I stop beside a bus stop to pick up family?',
        a: 'Under Article 55 of the Road Traffic Management and Penalty Act, temporary stopping within ten metres of a bus stop can be fined NT$300 to NT$600.'
      },
      {
        q: 'Are there limits for picking up young children or people with limited mobility?',
        a: 'The same article provides that when picking up or setting down children under seven or people with limited mobility, temporary stopping is not subject to the three-minute limit, but you must still obey the other no-temporary-stopping rules.'
      }
    ],
    related: [
      { href: '/transport/', label: 'Getting there & parking overview', note: 'The full way to check from your starting point and schedules to legal parking.' },
      { href: '/transport/parking-guide/', label: 'Parking guide', note: 'Car park names and rates announced by the county government.' },
      { href: '/transport/scooter-and-bike/', label: 'Scooters and bikes', note: 'Official information on scooter parking and public bicycles.' }
    ],
    sources: [
      {
        label: 'Laws and Regulations Database · Road Traffic Management and Penalty Act Article 55 (temporary stopping and the three-minute limit)',
        href: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=K0040012&flno=55'
      },
      {
        label: 'Laws and Regulations Database · Road Traffic Management and Penalty Act Article 56 (situations of unlawful parking)',
        href: 'https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=K0040012&flno=56'
      },
      {
        label: 'Pingtung County Government Department of Transportation and Tourism · parking information (registered public and private off-street car parks)',
        href: 'https://www.pthg.gov.tw/traffic/cp.aspx?n=C37BB41135EC2410&s=BE2CC6044D14729A'
      },
      {
        label: 'Pingtung County Government · scooter car park found without a car park registration certificate (Parking Lot Act Articles 25, 26, 37)',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=EC690F93E81FF22D&s=0D45E389B86E892D'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Laws, announcements and on-site controls may change; please follow official announcements and on-site signs and markings before you set off.'
  }
];
