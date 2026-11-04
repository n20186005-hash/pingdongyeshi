import type { GuideArticle } from '../types';

export const visitEn: GuideArticle[] = [
  {
    slug: 'how-long-to-stay',
    path: 'visit/how-long-to-stay',
    kind: 'article',
    hubHref: '/hours/',
    hubLabel: 'Opening hours',
    title: 'How long to spend at Pingtung Night Market',
    description:
      'The official sources only publish the night market district and its food types, not an overall stall schedule. This page shows how to estimate your stay from what you want to eat, your return journey and the mobility needs of your group, and flags what the official sources do not provide.',
    breadcrumb: 'How long to stay',
    kicker: 'How long to stay',
    h1: 'How long to spend at Pingtung Night Market',
    lead:
      'There is no standard answer to how long you should stay, because the official sources only cover the district level and publish no stall-wide opening schedule. What you can pin down is that your stay depends on which kinds of food you plan to eat, how you travel back, and the mobility needs of the people with you.',
    sections: [
      {
        heading: 'The district and food types the officials publish',
        paragraphs: [
          'The Pingtung City Office tourist attractions page describes the night market as follows: it is a gathering place of many long-established food brands in Pingtung City, with around a hundred food stalls packed along the two-hundred-plus metre stretch of Minzu Road, offering ba-wan, chicken rice, zongzi, Shantou hot pot, tea drinks and shaved ice, and the address is given as No. 36, Minzu Rd., Pingtung City.',
          'The Pingtung County Government "Amazing Pingtung" night market list marks the Pingtung Tourist Night Market as "Minzu Rd. and Minquan Rd., Pingtung City", with hours shown as "every day, open 24 hours (subject to the opening hours of each shop)".'
        ]
      },
      {
        heading: 'Factor one: which kinds of food you want',
        bullets: [
          'A sit-down meal such as Shantou hot pot or chicken rice usually needs a full stretch of time, and you may have to wait for a table.',
          'Tasting-style snacks such as ba-wan and zongzi suit eating while walking, but you still need to ask when they sell out that day.',
          'Tea drinks and shaved ice are also on this road, and usually come last.'
        ]
      },
      {
        heading: 'Factor two: work out your return journey first',
        paragraphs: [
          'The official information for TRA Pingtung Station is: address "No. 62, Gongyong Rd., Jianguo Vil., Pingtung City, Pingtung County 900-011", opening hours 04:50 to 00:40. If you leave by train, the last service directly limits how late you can stay.',
          'If you drive, the on-street parking charging hours announced by the Pingtung County Government run from 08:00 to 22:00 daily. There are also night-time parking and control rules, which again limit how long you can stay.'
        ]
      },
      {
        heading: 'Factor three: the mobility needs of your group',
        paragraphs: [
          'The night market is an open street district, so the passages and road surface need to be checked on the day. If anyone with you has mobility needs, you can check the station-side accessible facilities beforehand; those are gathered on the accessibility and special needs page.'
        ]
      },
      {
        heading: 'What this site cannot find',
        bullets: [
          'An overall stall opening schedule: the official sources do not publish one, and this site gives no fixed hours.',
          'Each shop sell-out time and temporary closing that day: only the shop on site knows.',
          'Footfall statistics by time slot: the official sources do not provide them, and this site gives no time recommendations.'
        ]
      }
    ],
    tips: [
      { title: 'Decide the food types first', text: 'A sit-down meal and tasting snacks are timed differently, so pick the types before deciding how long to stay.' },
      { title: 'Work out the return journey', text: 'TRA Pingtung Station runs 04:50 to 00:40, and on-street parking is charged until 22:00.' },
      { title: 'There is no fixed figure', text: 'The officials publish no stall-wide schedule, so this site does not state how many hours a full loop takes.' }
    ],
    faqs: [
      {
        q: 'How long does it take to walk around Pingtung Night Market?',
        a: 'The official sources publish no stall-wide opening schedule, so this site gives no fixed hours. Estimate from the food types you want, your return journey and the people with you.'
      },
      {
        q: 'Is a daytime visit the same length as an evening one?',
        a: 'The official list shows every day, open 24 hours (subject to the opening hours of each shop). How long you can actually browse still depends on which shops are open that day.'
      },
      {
        q: 'Roughly what time should I leave?',
        a: 'That depends on how you travel back. TRA Pingtung Station officially runs 04:50 to 00:40; if you drive, on-street parking is charged until 22:00.'
      }
    ],
    related: [
      { href: '/visit/rainy-day-plan/', label: 'Rainy-day plan', note: 'How to adjust when the weather changes your stay.' },
      { href: '/visit/accessibility-and-needs/', label: 'Accessibility and special needs', note: 'What to check when someone with you has mobility needs.' },
      { href: '/transport/pingtung-station-walk/', label: 'Station walking route', note: 'Confirming exits and routes when you are not driving.' }
    ],
    sources: [
      {
        label: 'Pingtung City Office · tourist attractions (district size and food types, No. 36, Minzu Rd.)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      },
      {
        label: 'Pingtung County Government "Amazing Pingtung" night market list (every day, 24 hours, subject to each shop)',
        href: 'https://www.amazing-pingtung.com/bzr'
      },
      {
        label: 'Taiwan Railways · Pingtung Station and nearby information (address, hours 04:50~00:40)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      },
      {
        label: 'Pingtung County Government · on-street parking rates and charging hours (08:00 to 22:00)',
        href: 'https://www.pthg.gov.tw/News_Content.aspx?n=528607F80E455D7F&s=45207325E50ABB92&sms=9F3D64DC575DFEEC'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Night market opening, transport and parking rules may change; please confirm on site and with official notices before you set off.'
  },
  {
    slug: 'rainy-day-plan',
    path: 'visit/rainy-day-plan',
    kind: 'article',
    hubHref: '/hours/',
    hubLabel: 'Opening hours',
    title: 'Pingtung Night Market rainy-day plan: indoor options and adjusting the day',
    description:
      'A compilation of indoor spots in the city that the Pingtung County Government and the City Office publish: Pingtung 1936 Cultural Base, Pingtung Art Museum and the Pingtung County Main Library, plus how to adjust the day when it rains and what the official sources do not provide on the night market side.',
    breadcrumb: 'Rainy-day plan',
    kicker: 'Rainy-day plan',
    h1: 'Pingtung Night Market rainy-day plan: indoor options and adjusting the day',
    lead:
      'Rain does not have to mean cancelling the day, but you should know what the official sources do and do not provide. The night market itself is an open street district and the officials issue no rain-specific notice; the city does have several indoor spots that are officially published and can take its place.',
    sections: [
      {
        heading: 'First, the official information on the night market side',
        paragraphs: [
          'The Pingtung County Government "Amazing Pingtung" night market list marks the Pingtung Tourist Night Market as "Minzu Rd. and Minquan Rd., Pingtung City", with hours shown as "every day, open 24 hours (subject to the opening hours of each shop)".',
          'This is a district-level listing; the official sources do not provide information on whether shops open as usual in the rain or whether stalls are rearranged. Please rely on the on-site situation and each shop notice.'
        ]
      },
      {
        heading: 'Indoor city spots the officials publish',
        bullets: [
          'Pingtung 1936 Cultural Base: indoor halls Tuesday to Sunday 09:00 to 18:00 (last ticket sales 17:00), outdoor grounds Tuesday to Sunday 09:00 to 21:00; open as usual on national holidays, with closures announced separately.',
          'Pingtung Art Museum: address No. 74, Zhongzheng Rd., Pingtung City, opening hours 09:00 to 17:30, closed on Mondays and national holidays.',
          'Pingtung County Main Library: Tuesday to Sunday 09:00 to 21:00, closed on Mondays and national holidays, officially described as "the only forest-style library in Taiwan".'
        ]
      },
      {
        heading: 'How to adjust when it rains',
        bullets: [
          'Put the indoor halls in the heaviest rain and leave the outdoor spots and the night market for the breaks.',
          'Avoid the closure days first: the Art Museum and the Main Library are closed on Mondays and national holidays.',
          'The indoor halls at Pingtung 1936 have a last ticket time of 17:00, earlier than the outdoor grounds closing time.',
          'The library officially notes that there are no steps inside or around it and that the internal walkways use universal design, so it can serve as a stop in poor weather.'
        ]
      },
      {
        heading: 'What this site cannot find',
        bullets: [
          'Whether night market stalls open in the rain or close temporarily: the official sources do not provide this.',
          'The distance or walking time between each indoor spot and the night market: the official sources do not provide it.',
          'Temporary rain closures or event changes: each venue announces these separately, and this site does not republish unverified changes.'
        ]
      }
    ],
    tips: [
      { title: 'Skip Mondays first', text: 'The Art Museum and the Main Library are officially closed on Mondays and national holidays.' },
      { title: 'Watch the last ticket time', text: 'The indoor halls at Pingtung 1936 sell last tickets at 17:00, earlier than closing.' },
      { title: 'No official rain info for the market', text: 'The officials only mark every day, 24 hours (subject to the opening hours of each shop).' }
    ],
    faqs: [
      {
        q: 'Is Pingtung Night Market open when it rains?',
        a: 'The official listing shows every day, open 24 hours (subject to the opening hours of each shop), but provides no information on whether shops open as usual in the rain. Please rely on the on-site situation and shop notices.'
      },
      {
        q: 'Which city spots can I visit in the rain?',
        a: 'The indoor spots the officials publish include Pingtung 1936 Cultural Base, Pingtung Art Museum and the Pingtung County Main Library, all with published opening hours and closure days.'
      },
      {
        q: 'How far are these indoor spots from the night market?',
        a: 'The official sources do not provide the distance or walking time between each spot and the night market. Please plan with that day map.'
      }
    ],
    related: [
      { href: '/visit/how-long-to-stay/', label: 'How long to stay', note: 'Re-estimate your stay when the weather changes the plan.' },
      { href: '/nearby/pingtung-1936/', label: 'Pingtung 1936 Cultural Base', note: 'A city spot with both indoor halls and outdoor grounds.' },
      { href: '/nearby/pingtung-main-library/', label: 'Pingtung County Main Library', note: 'Officially closed on Mondays and national holidays.' }
    ],
    sources: [
      {
        label: 'Pingtung County Government Department of Cultural Affairs · Pingtung 1936 Cultural Base (hours, address, telephone)',
        href: 'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D'
      },
      {
        label: 'Pingtung Art Museum official site · location (No. 74, Zhongzheng Rd., hours 09:00~17:30)',
        href: 'https://ptam.ptcg.gov.tw/location.php'
      },
      {
        label: 'Pingtung Art Museum official site · FAQ (hours and closure days)',
        href: 'https://ptam.ptcg.gov.tw/question.php'
      },
      {
        label: 'Pingtung County Government Department of Cultural Affairs · Pingtung County Main Library (opening information and official description)',
        href: 'https://www.cultural.pthg.gov.tw/library/default.aspx'
      },
      {
        label: 'Pingtung County Government "Amazing Pingtung" night market list (every day, 24 hours, subject to each shop)',
        href: 'https://www.amazing-pingtung.com/bzr'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Opening hours, closure days and weather information may change; please check each venue official notice before you set off.'
  },
  {
    slug: 'accessibility-and-needs',
    path: 'visit/accessibility-and-needs',
    kind: 'article',
    hubHref: '/hours/',
    hubLabel: 'Opening hours',
    title: 'Accessibility and special needs at Pingtung Night Market',
    description:
      'The accessible facilities published for TRA Pingtung Station, its accessibility services and the county tourism accessible minibus; the passages between station and market must be checked on the day, and the officials give no whole-route accessibility guarantee.',
    breadcrumb: 'Accessibility and special needs',
    kicker: 'Accessibility and needs',
    h1: 'Accessibility and special needs at Pingtung Night Market',
    lead:
      'The officials publish the station-side accessible facilities and also provide transport resources for special needs; but the night market itself is an open street district, and the officials give no whole-route accessibility guarantee. This page separates the verifiable information from what you must confirm on the day.',
    sections: [
      {
        heading: 'At the station: the officially published accessible facilities',
        paragraphs: [
          'The TRA Pingtung Station information lists several accessible facilities, including accessible ticket machines, an accessible ramp, an accessible lift, an accessible ticket window, a service bell, a nursing room and a platform lift.',
          'The "Pingtung Railway Station" section of the Pingtung County Government tourism information adds: there is an accessible ramp on the left side of the south second gate, service bells on the right side of each main gate and on the right of window No. 4 at the ticket office, an accessible toilet in the public restrooms, lifts on floors 1 to 3, accessible public telephones on floors 1 and 2, and manual wheelchairs with wheelchair ramps on hand.'
        ]
      },
      {
        heading: 'Official ticketing and boarding services',
        paragraphs: [
          'According to the county tourism information, passengers who need a wheelchair space ticket can call the customer service centre on 0800-765-888 or the station on 08-7515140 to reserve a wheelchair space ticket (telephone booking is not accepted on the day of travel).',
          'The Pingtung Station customer service telephone is (08)751-5140, service hours 06:00 to 24:00.'
        ]
      },
      {
        heading: 'Between the station and the market: to be checked on the day',
        paragraphs: [
          'The official location point of the night market is No. 36, Minzu Rd., Pingtung City, officially described as a district of Minzu Road just over two hundred metres long. The officials do not provide information on the road gradient, the clear width of the arcades or the junctions between the station and the market.',
          'In other words, there are ramps, lifts and service bells inside the station, but whether the roads outside suit the way you move must be checked on the day; the officials give no whole-route accessibility guarantee.'
        ]
      },
      {
        heading: 'Special-needs transport provided by the county government',
        paragraphs: [
          'The Pingtung County Government tourism information also lists a tourism accessible minibus: users include people holding a disability certificate, booking hours are Monday to Friday 08:00 to 17:30, and the booking lines are 08-7887433 and 08-7890608.',
          'The same page also provides an official link to the Pingtung County universal (accessible) taxi; please rely on the county page and the operator for actual bookings and service areas.'
        ]
      },
      {
        heading: 'What this site cannot find',
        bullets: [
          'How accessible the night market district passages are: the official sources do not provide this assessment.',
          'Whether there is an accessible toilet within the night market area: it cannot be found on the official pages.',
          'The distance or walking time from station to market: the official sources do not provide it.'
        ]
      }
    ],
    tips: [
      { title: 'Ask the station first', text: 'Pingtung Station customer service is (08)751-5140, service hours 06:00 to 24:00.' },
      { title: 'Reserve the wheelchair space early', text: 'Call 0800-765-888 or the station on 08-7515140; telephone booking is not accepted on the day of travel.' },
      { title: 'No official guarantee at the market', text: 'The officials give no accessibility information for the market district; passages and surfaces must be checked on the day.' }
    ],
    faqs: [
      {
        q: 'Does Pingtung Night Market have accessible passages?',
        a: 'The official sources do not provide accessibility information for the market district, and this site has no verified data that the whole route is accessible. Passages and surfaces need to be checked on the day.'
      },
      {
        q: 'How can someone with reduced mobility get to Pingtung Night Market?',
        a: 'TRA Pingtung Station has an accessible ramp, lifts and service bells; the county government also provides a tourism accessible minibus (08-7887433, 08-7890608) and universal taxis, with conditions set out on the official page.'
      },
      {
        q: 'Is the road from the station to the market easy to walk?',
        a: 'The official sources do not provide this. Conditions outside the station vary and need to be checked on the day.'
      }
    ],
    related: [
      { href: '/visit/how-long-to-stay/', label: 'How long to stay', note: 'Mobility needs of your group affect how you plan the stay.' },
      { href: '/transport/pingtung-station-walk/', label: 'Station walking route', note: 'Confirming exits and routes after arriving in Pingtung.' },
      { href: '/visit/rainy-day-plan/', label: 'Rainy-day plan', note: 'Indoor alternatives for poor weather.' }
    ],
    sources: [
      {
        label: 'Taiwan Railways · Pingtung Station and nearby information (list of accessible facilities)',
        href: 'https://www.railway.gov.tw/tra-tip-web/tip/tip00H/tipH41/viewStaInfo/5000'
      },
      {
        label: 'Pingtung County Government tourism information · Pingtung transport (station accessibility services, tourism accessible minibus, universal taxi)',
        href: 'https://www.i-pingtung.com/pingtungtransportation'
      },
      {
        label: 'Pingtung City Office · tourist attractions (night market location point, No. 36, Minzu Rd.)',
        href: 'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA'
      }
    ],
    bodyNote: 'Sources checked 4 November 2026. Station facilities, transport services and on-site road conditions may change; please confirm with the station and the relevant units before you set off.'
  }
];
