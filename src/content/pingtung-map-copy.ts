import type { Locale } from '../data/site';
import type { mapRoutes } from './pingtung-map';

type Stop = { name: string; stay: string; arrival: string; visit: string };
type Route = {
  name: string;
  time: string;
  fit: string;
  stops: Stop[];
  plan: string;
  booking: { text: string; label: string; href: string };
};
type MapCopy = {
  title: string;
  description: string;
  lead: string;
  city: string;
  county: string;
  north: string;
  sea: string;
  caption: string;
  index: string;
  dwell: string;
  gettingThere: string;
  visit: string;
  guide: string;
  source: string;
  tipsTitle: string;
  tips: { title: string; text: string; label?: string; href?: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  routes: Record<(typeof mapRoutes)[number]['id'], Route>;
};

const rail = 'https://tip.railway.gov.tw/tra-tip-web/tip';
const coastForecast = 'https://ocean.cwa.gov.tw/V2/rogue_waves';
const cityBus = 'https://www.ptbus.com.tw/product_info/0/1/506A?num=506A';
const donggangBus = 'https://www.ptbus.com.tw/product_info/0/1/8202?num=8202';
const liuduiVisit = 'https://thcdc.hakka.gov.tw/8269/8270/8275/9525/';
const bayBoats = 'https://www.dbnsa.gov.tw/zh-tw/PlanTrip/articles?a=518';
const wanjin = 'https://www.323pt.org.tw/';
const entry = 'https://www.boca.gov.tw/cp-149-4486-7785a-1.html';

export const mapCopy: Record<Locale, MapCopy> = {
  zh: {
    title: '屏東旅遊地圖｜夜市出發的五條主題路線',
    description: '用屏東旅遊地圖選人文、生態、濱海、親子或鄉野路線。對照編號找景點，查接駁、停留時間與預約，再安排行程。',
    lead: '只有半天，就走勝利星村到民族路夜市；帶孩子可從總圖出發，穿過屏東公園再去屏菸。想看濕地、潟湖或客家聚落，請另外留半天到一天。先用編號選線，再查最後一段交通，避免把東港或萬巒排進屏東市的步行行程。',
    city: '屏東市區',
    county: '屏東平原與東港',
    north: '北',
    sea: '臺灣海峽',
    caption: '原創方位示意圖，虛線表示到訪順序。市區與縣域分開繪製，比例不同。實際移動請依道路、站牌與當日公告。',
    index: '路線與景點索引',
    dwell: '建議停留',
    gettingThere: '怎麼到',
    visit: '到訪安排',
    guide: '站內指南',
    source: '官方資料',
    tipsTitle: '出發前確認',
    tips: [
      { title: '用時間範圍安排接駁', text: '文中的停留與接駁是規劃估算。步行按市區街廓與路口留緩衝，跨鄉鎮以一般路況的短程車段估算。公車候車、叫車與活動塞車需另留時間。屏東與潮州的進出班次可先用臺鐵查詢。', label: '查臺鐵班次', href: rail },
      { title: '從屏東市去東港', text: '搭屏東客運 8202 系列前，先確認該班次停靠的市區站與東港下車點。路線總時間從東港起算，來回跨城交通與等車另計。', label: '查屏東客運 8202 班次與站點', href: donggangBus },
      { title: '海邊與濕地先看風雨', text: '夏季戶外點排早上，午後預留室內備案。冬季海邊有風也可能影響遊船。出發前看沿海預報；遇封閉、雷雨或強風，就把沙灘改成遊客中心或市區館舍。', label: '中央氣象署沿海預報', href: coastForecast },
      { title: '出發前確認預約與證件', text: '先排有休館日、特展或團體導覽的站。要搭船就先問當日開航、集合碼頭與取消規則。境外旅客請依護照查入境規定，離線存下車票、住宿與保險聯絡方式。', label: '外交部領事事務局入境資訊', href: entry },
      { title: '備好回程、現金與離線地圖', text: '夜市、魚市與小店備新臺幣現金，刷卡或行動支付先問各店。先存下車站與上車點。臺灣常見 110V 電源，出發前查裝置和插頭。進寺廟或教堂前看現場攝影與服裝指示；報警 110，消防與救護 119。', label: '官方緊急聯絡電話', href: 'https://www.travel.taipei/zh-tw/information/phone' }
    ],
    faqTitle: '常見問題',
    faqs: [
      { q: '第一次來屏東，半天走哪條最順？', a: '選人文線，下午從勝利星村往市區步行，最後到民族路吃晚餐。若館舍休館或攤商營業較晚，可把美術館留到另一天，先確認想吃的店何時供餐。' },
      { q: '沒開車能去東港或萬巒嗎？', a: '東港可用公車進鎮，再為青洲及大鵬灣遊客中心預排接駁。萬巒可先搭臺鐵到潮州，再約好往五溝水和萬金的車與回潮州的上車時間。' },
      { q: '親子遇雨或週一休館怎麼改？', a: '雨天先確認總圖或屏菸當日開館，再選一館安排長停留。週一行前先核休館日；如果兩館都休館，天氣許可時只留屏東公園，再把室內行程換日。' },
      { q: '大鵬灣遊船需要先買票嗎？', a: '岸上路線可直接走；有固定出發日期、多人同行或假日想搭船，先向管理處所列業者確認班次、集合碼頭與預約方式。青洲看海和搭潟湖遊船是兩個不同安排。' }
    ],
    routes: {
      culture: {
        name: '人文線',
        time: '約 3–4 小時 · 以步行為主',
        fit: '勝利星村出發，民族路夜市收尾。適合第一次來屏東市、想在同一個下午看老屋、美術館與廟街的人。',
        stops: [
          { name: '勝利星村創意生活園區', stay: '45–60 分鐘', arrival: '下午從青島街進園區；由屏東車站出發，先留約 15–25 分鐘步行。', visit: '街廓可自由散步；遊客中心與個別店家時段分開查。想做手作，先向店家詢問。' },
          { name: '屏東美術館', stay: '30–45 分鐘', arrival: '由勝利星村沿市區街廓往中正路，步行約 10–20 分鐘。', visit: '排在下午前段，先查當期展覽、休館日和活動登記。' },
          { name: '慈鳳宮', stay: '15–25 分鐘', arrival: '由中正路一帶往車站側的中山路，步行約 10–15 分鐘。', visit: '傍晚看廟埕與屋脊剪黏；一般參拜可按現場動線，活動日預留人潮時間。' },
          { name: '屏東觀光夜市', stay: '45–75 分鐘', arrival: '由慈鳳宮轉往民族路 36 號，步行約 5–10 分鐘。', visit: '把晚餐留在最後。餐飲依店家計價；先問營業、候位或最後點餐。' }
        ],
        plan: '先確定展館與晚餐店家，再決定下午起走時間。少走一站時可從慈鳳宮直接去夜市，返程走回屏東車站。',
        booking: { text: '步行線可自行走；想搭假日觀光公車接近起點時，先看行駛日期與停靠站。', label: '查屏東客運 506A', href: cityBus }
      },
      ecology: {
        name: '生態線',
        time: '約 3.5–5 小時 · 市區加跨鄉鎮車程',
        fit: '從屏東市殺蛇溪水岸往麟洛，再到內埔六堆園區。適合想看工業遺構、水鳥與不同水域的人。',
        stops: [
          { name: '屏東縣民公園', stay: '45–60 分鐘', arrival: '早上從工業六路一側入園；從屏東車站搭車約 10–20 分鐘。', visit: '沿殺蛇溪水岸走一段，再看紙漿廠遺構。戶外散步可自由安排，設施啟用依現場公告。' },
          { name: '麟洛濕地公園', stay: '30–45 分鐘', arrival: '從縣民公園往麟洛新田一帶，開車或預約計程車約 15–25 分鐘。', visit: '午前沿開放步道觀察。一般散步可自行安排；留在步道，勿進水域，也別餵鳥。' },
          { name: '六堆客家文化園區', stay: '60–90 分鐘', arrival: '由濕地往內埔園區安排同車接送，約 5–15 分鐘。', visit: '近中午可逛園區生態空間與室內展館。先查休園日；團體導覽請依園方方式預約。' }
        ],
        plan: '短距離也先確認入口和人行路況。若沒有包車，把 8230 當成屏東站與六堆園區的選項，濕地一段另外安排接送並確認回程班距。',
        booking: { text: '一般園區散步可自助；想聽解說或與團體同行，再查園方預約方式及名額。', label: '查六堆園區參觀及導覽規則', href: liuduiVisit }
      },
      coast: {
        name: '濱海線',
        time: '約 4–5.5 小時 · 自東港鎮內起算',
        fit: '從東港漁市走到東隆宮，再往青洲海口與大鵬灣。適合想吃海鮮、看港口和潟湖的人。',
        stops: [
          { name: '華僑市場（東港漁港漁產品直銷中心）', stay: '45–75 分鐘', arrival: '近中午從東琉線碼頭旁的市場開始；由東港轉運站先留一段市區接駁。', visit: '先問海鮮計價與代客料理費。管理處列有清潔公休日，餐位與供應依店家而異。' },
          { name: '東隆宮', stay: '20–30 分鐘', arrival: '從市場穿過舊市區往東隆街，步行約 10–20 分鐘。', visit: '午後看廟埕與牌樓；一般參拜依現場動線，祭典封路或攝影限制以公告為準。' },
          { name: '青洲濱海遊憩區', stay: '35–60 分鐘', arrival: '從東隆宮往出海口，計程車或自駕約 10–20 分鐘。', visit: '下午留一段海岸散步。官方列有免預約的公共遊憩設施；下水與否依旗號、海況及場方公告。' },
          { name: '大鵬灣遊客中心', stay: '20–40 分鐘', arrival: '由青洲沿灣區道路前往大潭路 169 號，車程約 10–20 分鐘。', visit: '官方資料列 09:00–17:00。下午先確認當日開放，可看潟湖資料、問路況與搭船位置；要搭船請另留時間。' }
        ],
        plan: '海邊兩段先安排好接送，跨海大橋活動或路段封閉時預留改道時間。回屏東市請另抓跨城車程與候車，並先查回程。',
        booking: { text: '沿岸公共步道可免費自助散步。想加遊船時，可向管理處所列業者確認開航、集合碼頭與天候取消規則。', label: '查大鵬灣管理處遊船資訊', href: bayBoats }
      },
      family: {
        name: '親子線',
        time: '約 3–4.5 小時 · 可按體力混搭步行與短程車',
        fit: '從屏東總圖往屏東公園，再去屏菸 1936。用兩個室內選項夾一段戶外走動，適合帶孩子半日遊。',
        stops: [
          { name: '屏東縣立圖書館總館', stay: '45–60 分鐘', arrival: '早上從大連路入館；自屏東車站搭車約 10–20 分鐘。', visit: '先逛兒童閱讀空間；一般閱覽可到館，借閱或活動另查各自規則。出發前確認休館日。' },
          { name: '屏東公園', stay: '25–45 分鐘', arrival: '從總圖往中華路一帶，步行約 15–25 分鐘；推車也可改搭短程車。', visit: '午前走林蔭步道、找朝陽門，讓孩子放鬆。一般公園散步可自行安排。' },
          { name: '屏菸 1936 文化基地', stay: '60–90 分鐘', arrival: '由屏東公園往東南，計程車約 5–15 分鐘；步行約 20–30 分鐘。', visit: '下午先查室內展覽票制與最後入場，再逛戶外空間。特展及活動依當期辦法購票或登記。' }
        ],
        plan: '天熱時縮短公園，預留上廁所、點心和叫車時間。雨天只選一間開館的室內場館，避免全家在兩館之間趕路。',
        booking: { text: '想看的展覽先查票種與最後入場時間；只走公園和總圖的一般開放空間，可依當日開放自行安排。', label: '查屏菸開放與展館資訊', href: 'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D' }
      },
      countryside: {
        name: '鄉野線',
        time: '約 3.5–5 小時 · 自潮州站起算，含返回潮州',
        fit: '臺鐵到潮州後，沿平原往五溝水、萬金。適合想看老屋、客家聚落與教堂的人；跨村段請先安排車。',
        stops: [
          { name: '潮州日式歷史建築文化園區', stay: '40–60 分鐘', arrival: '上午在潮州車站下車，步行約 10–20 分鐘到延平路。', visit: '看修復的日式宿舍及當期展示。室內展區與旅遊服務時段先查館方公告。' },
          { name: '五溝水聚落', stay: '35–60 分鐘', arrival: '從潮州市區往萬巒客庄，預約計程車或自駕約 15–25 分鐘。', visit: '白天沿公共道路看水圳與伙房外觀，自助走訪毋須預約。遇私人院落請止步，想聽解說先向主辦方詢問。' },
          { name: '萬金聖母聖殿', stay: '30–45 分鐘', arrival: '由五溝水往萬興路，車程約 5–15 分鐘。', visit: '午後看外觀及聚落，進堂前先查禮儀與開放安排。彌撒中安靜停留，進入與攝影依現場指示。' }
        ],
        plan: '在潮州先約好兩段接駁與萬金回程；萬金回潮州站可留約 20–30 分鐘車程另加等候。聖誕季請查教會與地方交通公告。',
        booking: { text: '可自助看聚落和教堂外觀。想入堂或在禮儀時段到訪，請先向堂方確認。', label: '查萬金聖母聖殿公告', href: wanjin }
      }
    }
  },
  en: {
    title: 'Pingtung Travel Map | Five Routes from the Night Market',
    description: 'Choose one of five Pingtung routes, from city heritage to the coast. Use the numbered map to plan travel, stop lengths and bookings.',
    lead: 'With half a day, walk from Victory Star Village to Minzu Road for dinner. With kids, start at the main library and make time for the park and the old tobacco factory. Set aside a separate half day or more for the wetlands, coast or Hakka villages. Pick a numbered route first, then check the last connection out of town.',
    city: 'Pingtung City',
    county: 'Pingtung Plain & Donggang',
    north: 'N',
    sea: 'Taiwan Strait',
    caption: 'Original schematic map. Dashed lines show stop order. The city and county panels use different scales. Check current roads, stops and access before travelling.',
    index: 'Route and stop index',
    dwell: 'Time at the stop',
    gettingThere: 'Getting there',
    visit: 'When and how to visit',
    guide: 'Site guide',
    source: 'Official information',
    tipsTitle: 'Before you go',
    tips: [
      { title: 'Allow time for connections', text: 'Stop lengths and transfers are planning ranges. City walks allow for street crossings, and drives assume ordinary road conditions. Add time for buses, taxis and event queues. Check Taiwan Railway for trains in and out of Pingtung and Chaozhou.', label: 'Check Taiwan Railway trains', href: rail },
      { title: 'Getting from Pingtung City to Donggang', text: 'For a Pingtung Bus 8202 service, check your specific departure’s city boarding stop and Donggang drop-off. Add time for travel from Pingtung and for the return. The route estimate starts in Donggang.', label: 'Check Pingtung Bus 8202 departures and stops', href: donggangBus },
      { title: 'Check the coast and wetlands forecast', text: 'In summer, put outdoor stops first and save an indoor option for the afternoon. Winter winds can also affect boat trips. Check the coastal forecast. If there are closures, thunderstorms or strong winds, use a visitor centre or a city museum instead of the beach.', label: 'Central Weather Administration coastal forecast', href: coastForecast },
      { title: 'Check bookings and travel documents in advance', text: 'Plan around museum closures, exhibitions and group tours first. For boat trips, confirm the departure, pier and cancellation terms. International visitors should check entry rules for their passport and save offline copies of tickets, lodging details and insurance contacts.', label: 'Taiwan entry guidance', href: entry },
      { title: 'Save your pickup points and carry cash', text: 'Carry NT dollars for markets and small shops and ask before relying on cards or mobile payments. Save station and pickup locations offline. Taiwan generally uses 110V power, so check your device and plug. Follow photography and dress notices at worship sites. Police are on 110, and fire or medical emergencies on 119.', label: 'Official emergency numbers', href: 'https://www.travel.taipei/en/information/phone' }
    ],
    faqTitle: 'Frequently asked questions',
    faqs: [
      { q: 'Which route works best for a first half-day visit?', a: 'Take the heritage walk from Victory Star Village through central Pingtung and finish at the night market on Minzu Road. If the museum is closed or your dinner vendor opens later, save the museum for another day and check the vendor’s serving hours.' },
      { q: 'Can I reach Donggang or Wanluan without a car?', a: 'Take a bus into Donggang and arrange onward rides for Qingzhou and the Dapeng Bay Visitor Center. For Wanluan, take the train to Chaozhou and arrange rides to Wugoushui and Wanjin, including a confirmed pickup back to the station.' },
      { q: 'How should I adapt the family route for rain or Monday closures?', a: 'In rain, check the library and the museum and spend longer at whichever one is open. Check Monday opening before leaving. If both are closed, keep Pingtung Park for fair weather and move the indoor stops to another day.' },
      { q: 'Should I book a Dapeng Bay boat in advance?', a: 'The shore itinerary works as a self-guided trip. For a fixed date, weekend or group sailing, check departures, the meeting pier and booking instructions with an operator listed by the scenic area. Qingzhou beach and the lagoon cruises are separate stops.' }
    ],
    routes: {
      culture: {
        name: 'Heritage walk',
        time: 'About 3–4 hours · mostly on foot',
        fit: 'Start at Victory Star Village and finish on Minzu Road. This is the easiest afternoon for first-time visitors who want old houses, art and a temple street before dinner.',
        stops: [
          { name: 'Victory Star Village Creative Life Park', stay: '45–60 min', arrival: 'Start on Qingdao Street in the afternoon. Allow about 15–25 min to walk from Pingtung Station.', visit: 'Walk the residential blocks independently. Check hours for the visitor centre and each shop. Ask the studio directly about workshops.' },
          { name: 'Pingtung Art Museum', stay: '30–45 min', arrival: 'Walk through the city blocks towards Zhongzheng Road, about 10–20 min.', visit: 'Visit earlier in the afternoon. Check current exhibitions, closing days and event registration.' },
          { name: 'Ci Feng Temple', stay: '15–25 min', arrival: 'Walk towards the station side of Zhongshan Road, about 10–15 min.', visit: 'In late afternoon, look for the courtyard and cut-ceramic roof decoration. Follow the way marked for visitors and allow extra time on festival days.' },
          { name: 'Pingtung Night Market', stay: '45–75 min', arrival: 'Walk to No. 36 Minzu Road, about 5–10 min from the temple.', visit: 'Make this the dinner stop. Prices, queues, opening hours and last orders depend on the vendor.' }
        ],
        plan: 'Confirm the museum and your dinner vendor first, then decide when to start. To shorten the route, walk straight to the market after the temple and return on foot to Pingtung Station.',
        booking: { text: 'The walk is self-guided. If you want the weekend sightseeing bus to reach the start, check its operating dates and stops.', label: 'Check Pingtung Bus 506A', href: cityBus }
      },
      ecology: {
        name: 'Waterways and wetlands',
        time: 'About 3.5–5 hours · city and township transfers',
        fit: 'Follow the restored waterfront in Pingtung City, then head through Linluo to the Liudui park in Neipu. Choose this route for industrial remains, waterbirds and different freshwater habitats.',
        stops: [
          { name: 'Pingtung County Park', stay: '45–60 min', arrival: 'Begin in the morning at the Gongye 6th Road side, about 10–20 min by car from Pingtung Station.', visit: 'Walk alongside Shashe Creek and see the paper-mill remains. The outdoor walk is self-guided. Check on-site notices for individual facilities.' },
          { name: 'Linluo Wetland Park', stay: '30–45 min', arrival: 'Head towards Xintian in Linluo, about 15–25 min by car or prearranged taxi.', visit: 'Use open paths before midday. Stay on the trail, keep out of the water and give birds space.' },
          { name: 'Liudui Hakka Cultural Park', stay: '60–90 min', arrival: 'Keep the same ride for the last leg into Neipu, about 5–15 min.', visit: 'Around midday, combine the landscaped grounds and indoor exhibits. Check park closing days and reserve group tours with the park.' }
        ],
        plan: 'Check gates and walking conditions even for short hops. Bus 8230 connects Pingtung Station and Liudui park, but plan a separate ride for the wetland and check how long you will wait for the trip back.',
        booking: { text: 'Explore the grounds independently or ask the park about group touring and availability if you want interpretation.', label: 'Check Liudui visitor and tour information', href: liuduiVisit }
      },
      coast: {
        name: 'Coast and lagoon',
        time: 'About 4–5.5 hours · starting in Donggang',
        fit: 'Visit Donggang’s fish market and temple before heading to the beach and Dapeng Bay. This route makes time for seafood and two different coastal settings.',
        stops: [
          { name: 'Huaqiao Fish Market', stay: '45–75 min', arrival: 'Begin near midday by the Donggang ferry pier. Allow an extra local transfer from the town’s bus station.', visit: 'Ask about seafood prices and cooking fees. The scenic area lists a regular cleaning closure, and food and seating vary by vendor.' },
          { name: 'Donglong Temple', stay: '20–30 min', arrival: 'Walk through the old town towards Donglong Street, about 10–20 min from the market.', visit: 'Early afternoon suits the gateway and courtyard. Follow notices for ceremonies, photography and festival detours.' },
          { name: 'Qingzhou Coastal Recreation Area', stay: '35–60 min', arrival: 'Take a taxi or drive towards the lagoon mouth, about 10–20 min from the temple.', visit: 'Spend part of the afternoon on the shore. Public facilities listed by the scenic area do not require booking. Follow on-site flags and sea conditions before entering the water.' },
          { name: 'Dapeng Bay Visitor Center', stay: '20–40 min', arrival: 'Follow the bay roads to 169 Datan Road, about 10–20 min by car from Qingzhou.', visit: 'The Tourism Administration lists 9 am–5 pm. Check for changes before your afternoon visit. Ask about lagoon conditions and boat departure points and allow separate time for a cruise.' }
        ],
        plan: 'Arrange rides for both coastal legs. Allow for detours if an event affects the bridge or access roads. Check your return connection and add travel and waiting time if you are based in Pingtung City.',
        booking: { text: 'Walk the public shore paths for free. For an optional cruise, ask an operator listed by the scenic area about sailing, the meeting pier and weather cancellations.', label: 'Check official Dapeng Bay boat information', href: bayBoats }
      },
      family: {
        name: 'Family half-day',
        time: 'About 3–4.5 hours · walking and short rides',
        fit: 'Start at the main library, take an outdoor break in Pingtung Park and finish at the former tobacco factory. The two indoor stops give families room to adapt the route.',
        stops: [
          { name: 'Pingtung Main Library', stay: '45–60 min', arrival: 'Enter from Dalian Road in the morning, about 10–20 min by car from Pingtung Station.', visit: 'Start in the children’s reading area. Check closing days and separate borrowing or event registration rules.' },
          { name: 'Pingtung Park', stay: '25–45 min', arrival: 'Walk towards Zhonghua Road, about 15–25 min from the library. Take a short ride if easier with a stroller.', visit: 'Before lunch, look for the old Chaoyang Gate and take a shaded break. Walk through the public park independently.' },
          { name: 'Pingtung 1936 Cultural Base', stay: '60–90 min', arrival: 'Head southeast from the park: about 5–15 min by taxi or 20–30 min on foot.', visit: 'Check exhibition tickets and last admission before you put this in the afternoon. Individual exhibitions and events have their own booking rules.' }
        ],
        plan: 'In heat, shorten the park stop and budget time for toilets, snacks and taxis. In rain, choose one indoor venue that is open and spend longer there.',
        booking: { text: 'Check ticket types and last admission for your chosen exhibition. The public library and park can be visited independently during their open hours.', label: 'Check Pingtung 1936 exhibition and opening information', href: 'https://www.cultural.pthg.gov.tw/pt1936/Content_List.aspx?n=596F5E2F291F0A0D' }
      },
      countryside: {
        name: 'Villages and countryside',
        time: 'About 3.5–5 hours · from Chaozhou Station, including return',
        fit: 'Take the train to Chaozhou and continue across the plain to Wugoushui and Wanjin. Choose this for restored houses, a Hakka village and a church, with rides prearranged between towns.',
        stops: [
          { name: 'Chaozhou Japanese Historical Building Park', stay: '40–60 min', arrival: 'Get off at Chaozhou Station in the morning and walk about 10–20 min to Yanping Road.', visit: 'Visit the restored Japanese-era buildings and any current exhibition. Confirm visitor and gallery hours before leaving.' },
          { name: 'Wugoushui Hakka Settlement', stay: '35–60 min', arrival: 'Head towards Wanluan from central Chaozhou, about 15–25 min by car or prebooked taxi.', visit: 'In daylight, follow public lanes past waterways and traditional courtyard houses. The street walk needs no booking. Ask the organiser ahead about guided visits, and respect private courtyards.' },
          { name: 'Wanjin Basilica', stay: '30–45 min', arrival: 'Continue from Wugoushui to Wanxing Road, about 5–15 min by car.', visit: 'See the church exterior and village in the afternoon. Check before going inside, respect services and follow local photography instructions.' }
        ],
        plan: 'Arrange both village legs and the return pickup before leaving Chaozhou. Allow about 20–30 min driving from Wanjin to the station, plus waiting time. Check church and local traffic notices around Christmas.',
        booking: { text: 'Walk the public lanes and see the church exterior independently. Ask the parish about access if you want to enter or are visiting during a service.', label: 'Check Wanjin parish notices', href: wanjin }
      }
    }
  }
};
