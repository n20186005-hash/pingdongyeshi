export const mapPath = 'travel-map';

export const mapRoutes = [
  {
    id: 'culture',
    code: 'A',
    color: '#ffb65c',
    area: 'city',
    markers: [[74, 91], [174, 133], [155, 218], [268, 211]],
    links: ['nearby/shengli-star-village', 'nearby/pingtung-art-museum', 'nearby/ci-feng-temple', ''],
    sources: [
      'https://www.taiwan.net.tw/m1.aspx?id=A12-00501&sNo=0001122',
      'https://ptam.ptcg.gov.tw/location.php',
      'https://media.taiwan.net.tw/en-us/portal/travel/details/attraction_376530000a_000023',
      'https://south.taiwan.net.tw/pwa/zh-tw/attraction/361/'
    ]
  },
  {
    id: 'ecology',
    code: 'B',
    color: '#81e2a5',
    area: 'county',
    markers: [[147, 94], [206, 137], [267, 128]],
    links: ['nearby/pingtung-county-park', null, null],
    sources: [
      'https://media.taiwan.net.tw/zh-tw/portal/travel/details/attraction_376530000a_000002',
      'https://www.taiwan.nps.gov.tw/home/zh-tw/wetlands/21799.html',
      'https://thcdc.hakka.gov.tw/8269/8270/8275/9525/'
    ]
  },
  {
    id: 'coast',
    code: 'C',
    color: '#80d8fd',
    area: 'county',
    markers: [[77, 282], [134, 307], [151, 365], [234, 336]],
    links: [null, null, null, 'nearby/dapeng-bay'],
    sources: [
      'https://www.dbnsa.gov.tw/zh-tw/attraction/AttractionPage?a=256',
      'https://www.dbnsa.gov.tw/zh-TW/attraction/AttractionPage?a=181',
      'https://www.dbnsa.gov.tw/attraction/AttractionPage?a=260',
      'https://media.taiwan.net.tw/en-us/portal/travel/details/tourismservicesite_a15010000h_000075'
    ]
  },
  {
    id: 'family',
    code: 'D',
    color: '#f5a8d7',
    area: 'city',
    markers: [[357, 59], [292, 152], [359, 253]],
    links: ['nearby/pingtung-main-library', 'nearby/pingtung-park', 'nearby/pingtung-1936'],
    sources: [
      'https://plisnet.nlpi.edu.tw/Frontend/LibraryFamily/LibraryDetail?LIID=Lib0000435',
      'https://www.ptcg.gov.tw/News6.aspx?n=8F0F466575AFDA7D&sms=A1780484A06A7ACA',
      'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D'
    ]
  },
  {
    id: 'countryside',
    code: 'E',
    color: '#c4b5fd',
    area: 'county',
    markers: [[239, 244], [318, 210], [363, 171]],
    links: ['nearby/chaozhou-town', null, 'nearby/wanjin-basilica'],
    sources: [
      'https://media.taiwan.net.tw/zh-tw/portal/travel/details/tourismservicesite_a15010000h_000792',
      'https://cloud.hakka.gov.tw/Details?p=70702&pid=280237',
      'https://taiwangods.moi.gov.tw/Religious_Culture/html/landscape/1_0011.aspx?i=24'
    ]
  }
] as const;

export const mapGuidePaths = new Set<string>([
  'transport',
  ...mapRoutes.flatMap<string | null>((route) => route.links).filter((path) => path !== null && path !== '')
]);
