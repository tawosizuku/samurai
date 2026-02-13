const B = import.meta.env.BASE_URL;

// 武道一覧データ
export const BUDO_LIST = [
  { id: "kendo",    jp: "剣道",       en: "Kendo",          icon: "⚔️",  img: `${B}images/booking/bookingImg_kendo.webp`,  desc: "The Way of the Sword",   color: "#3a4a5c" },
  { id: "judo",     jp: "柔道",       en: "Judo",           icon: "🥋",  img: `${B}images/booking/bookingImg_座学1.webp`, desc: "The Gentle Way",         color: "#4a5a3c" },
  { id: "kyudo",    jp: "弓道",       en: "Kyudo",          icon: "🏹",  img: `${B}images/booking/bookingImg_kyudo.webp`, desc: "The Way of the Bow",     color: "#5a4a3c" },
  { id: "sumo",     jp: "相撲",       en: "Sumo",           icon: "🤼",  img: `${B}images/booking/bookingImg_sumo.webp`,  desc: "Japan's National Sport",  color: "#4c3a3a" },
  { id: "karate",   jp: "空手",       en: "Karate",         icon: "🥊",  img: `${B}images/booking/bookingImg_karate.webp`, desc: "The Empty Hand",         color: "#3c4a4a" },
  { id: "naginata", jp: "なぎなた",   en: "Naginata",       icon: "🔱",  img: `${B}images/booking/bookingImg_座学1.webp`, desc: "Art of the Halberd",     color: "#4a3c5a" },
  { id: "aikido",   jp: "合気道",     en: "Aikido",         icon: "☯️",  img: `${B}images/booking/bookingImg_座学1.webp`, desc: "Way of Harmony",         color: "#3a5a4a" },
  { id: "shorinji", jp: "少林寺拳法", en: "Shorinji Kempo", icon: "👊",  img: `${B}images/booking/bookingImg_座学1.webp`, desc: "Moving Zen",             color: "#5a3c4a" },
  { id: "jukendo",  jp: "銃剣道",     en: "Jukendo",        icon: "🗡️", img: `${B}images/booking/bookingImg_kendo.webp`, desc: "Way of the Bayonet",     color: "#4a4a3c" },
];

// ツアー・体験データ
export const TOURS = [
  {
    id: 1,
    title: "武道はじめて満喫コース",
    titleEn: "Beginner Budo Experience",
    duration: "1泊2日",
    durationEn: "2 days",
    location: "東京・千代田区",
    locationEn: "Chiyoda, Tokyo",
    price: 70000,
    capacity: 10,
    tag: "人気",
    img: "#2c3e2e",
    budoImg: `${B}images/booking/bookingImg_kendo.webp`,
    desc: "短期間で複数の武道を実際に\u201C触って知る\u201D入門向けツアー。安全重視で、礼法や精神面も体験。観光要素も入れて、気軽に参加できる内容となっています。",
    descEn: "A beginner-friendly tour where you can experience multiple martial arts firsthand. Safety-focused, with etiquette and spiritual aspects included. Sightseeing elements make it easy to participate.",
    schedule: [
      {
        day: "1日目",
        dayEn: "Day 1",
        items: [
          { time: "10:00", label: "集合・オリエンテーション", labelEn: "Meeting & Orientation" },
          { time: "11:00", label: "道場見学＆武道の心得講座", labelEn: "Dojo Tour & Martial Arts Seminar" },
          { time: "12:00", label: "昼食（和食）", labelEn: "Lunch (Japanese cuisine)" },
          { time: "13:00", label: "武道体験（礼法・基本動作）", labelEn: "BUDOU Experience (Etiquette & Basics)" },
          { time: "16:00", label: "解散　自由時間", labelEn: "Dismissal / Free time" },
        ],
      },
      {
        day: "2日目",
        dayEn: "Day 2",
        items: [
          { time: "8:00", label: "朝食", labelEn: "Breakfast" },
          { time: "9:00", label: "武道体験", labelEn: "BUDOU Experience" },
          { time: "11:30", label: "振り返り・記念撮影・修了証授与", labelEn: "Reflection, Photo Session & Certificate" },
          { time: "12:00", label: "解散", labelEn: "Disbandment" },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "武道×和文化体験コース",
    titleEn: "Budo & Japanese Culture",
    duration: "2泊3日",
    durationEn: "3 days",
    location: "京都・嵐山",
    locationEn: "Arashiyama, Kyoto",
    price: 130000,
    capacity: 10,
    tag: "おすすめ",
    img: "#2e2c3a",
    budoImg: `${B}images/booking/bookingImg_宿泊.webp`,
    desc: "武道だけでなく、日本文化と組み合わせた\u201C没入型体験\u201D。海外向けや文化体験志向の人に最適。",
    descEn: "An immersive experience combining martial arts with Japanese culture. Ideal for international visitors and those seeking cultural immersion.",
    schedule: [
      {
        day: "1日目",
        dayEn: "Day 1",
        items: [
          { time: "13:00", label: "集合・オリエンテーション", labelEn: "Meeting & Orientation" },
          { time: "14:00", label: "道場見学＆武道の心得講座", labelEn: "Dojo Tour & Martial Arts Seminar" },
          { time: "14:00", label: "武道体験", labelEn: "BUDOU Experience" },
          { time: "17:00", label: "和装体験", labelEn: "Traditional Dress Experience" },
          { time: "19:00", label: "夕食", labelEn: "Dinner" },
        ],
      },
      {
        day: "2日目",
        dayEn: "Day 2",
        items: [
          { time: "8:00", label: "朝食", labelEn: "Breakfast" },
          { time: "9:30", label: "茶道体験", labelEn: "Tea Ceremony Experience" },
          { time: "11:30", label: "昼食", labelEn: "Lunch" },
          { time: "13:00", label: "武道体験", labelEn: "BUDOU Experience" },
          { time: "16:00", label: "武道見学", labelEn: "BUDOU Observation" },
          { time: "18:30", label: "夕食", labelEn: "Dinner" },
        ],
      },
      {
        day: "3日目",
        dayEn: "Day 3",
        items: [
          { time: "8:00", label: "朝食", labelEn: "Breakfast" },
          { time: "9:30", label: "武道演武見学", labelEn: "BUDOU Demonstration" },
          { time: "11:00", label: "記念撮影・振り返り", labelEn: "Photo Session & Reflection" },
          { time: "12:00", label: "解散", labelEn: "Disbandment" },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "長期１週間コース",
    titleEn: "1-Week Budo Master Course",
    duration: "6泊7日",
    durationEn: "7 days",
    location: "全国各地",
    locationEn: "Nationwide, Japan",
    price: 300000,
    capacity: 10,
    tag: "限定",
    img: "#2e3a3a",
    budoImg: `${B}images/booking/bookingImg_武道村.webp`,
    desc: "９つの武道を制覇できる\u201C武道家コース\u201D。1日目（午後）〜7日目（午前）の中で自分の好きな種目を２つ以上選び、担当と相談しながら自由にスケジュールを決めることができる。",
    descEn: "The ultimate Budo Master Course where you can conquer all 9 martial arts. Choose 2 or more disciplines and freely design your own schedule in consultation with your instructor.",
    schedule: [
      {
        day: "1日目〜7日目",
        dayEn: "Day 1 – Day 7",
        items: [
          { time: "", label: "自分の好きな種目を２つ以上選び、担当と相談しながら自由にスケジュールを決めることができます", labelEn: "Choose 2 or more disciplines and freely design your own schedule in consultation with your instructor" },
        ],
      },
    ],
  },
];

// eSIMプランデータ
export const SIM_PLANS = [
  {
    name: "Travel Basic",
    days: 7,
    data: "3GB",
    price: 1500,
    features: ["4G/5G対応", "テザリング可", "24h サポート"],
  },
  {
    name: "Budo Explorer",
    days: 14,
    data: "10GB",
    price: 2800,
    features: ["4G/5G対応", "テザリング可", "24h サポート", "道場ナビアプリ付き"],
  },
  {
    name: "Samurai Unlimited",
    days: 30,
    data: "無制限",
    price: 4500,
    features: ["4G/5G対応", "テザリング可", "24h サポート", "道場ナビアプリ付き", "翻訳アプリ付き", "緊急通訳サービス"],
  },
];

// 月名・曜日ラベル
export const MONTHS_JP = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
export const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];
