import type { Bi } from "./i18n";

export type Severity = "critical" | "high" | "medium" | "low";
export type IncidentStatus = "new" | "assigned" | "inprogress" | "resolved";

export type Incident = {
  id: string;
  type: Bi;
  typeKey: string;
  icon: string;
  location: Bi;
  district: string;
  sector: string;
  lat: number;
  lng: number;
  severity: Severity;
  status: IncidentStatus;
  team: string | null;
  reportedAt: string;
  minutesAgo: number;
  triage: number;
  affected: number;
  reporter: Bi;
  description: Bi;
  hasPhoto: boolean;
  hasVoice: boolean;
  log: { time: string; text: Bi }[];
};

export const districts = [
  "Ahmedabad",
  "Surat",
  "Rajkot",
  "Vadodara",
  "Kutch",
  "Agra",
] as const;

export const districtLabels: Record<string, Bi> = {
  Ahmedabad: { en: "Ahmedabad", hi: "अहमदाबाद" },
  Surat: { en: "Surat", hi: "सूरत" },
  Rajkot: { en: "Rajkot", hi: "राजकोट" },
  Vadodara: { en: "Vadodara", hi: "वडोदरा" },
  Kutch: { en: "Kutch", hi: "कच्छ" },
  Agra: { en: "Agra", hi: "आगरा" },
};

export const incidentTypes: { key: string; label: Bi; icon: string }[] = [
  { key: "flood", label: { en: "Flood", hi: "बाढ़" }, icon: "Waves" },
  { key: "medical", label: { en: "Medical Emergency", hi: "चिकित्सा आपातकाल" }, icon: "HeartPulse" },
  { key: "collapse", label: { en: "Building Collapse", hi: "भवन गिरना" }, icon: "Building2" },
  { key: "fire", label: { en: "Fire", hi: "आग" }, icon: "Flame" },
  { key: "landslide", label: { en: "Landslide", hi: "भूस्खलन" }, icon: "Mountain" },
  { key: "trapped", label: { en: "People Trapped", hi: "लोग फँसे" }, icon: "Users" },
  { key: "power", label: { en: "Power Outage", hi: "बिजली कटौती" }, icon: "Zap" },
  { key: "supply", label: { en: "Supply Shortage", hi: "आपूर्ति की कमी" }, icon: "Package" },
];

const t = (k: string) => incidentTypes.find((x) => x.key === k)!;

function mk(
  id: string,
  typeKey: string,
  loc: Bi,
  district: string,
  sector: string,
  lat: number,
  lng: number,
  severity: Severity,
  status: IncidentStatus,
  team: string | null,
  minutesAgo: number,
  triage: number,
  affected: number,
  desc: Bi,
): Incident {
  const ty = t(typeKey);
  const d = new Date(Date.UTC(2026, 6, 30, 15, 40) - minutesAgo * 60000);
  return {
    id,
    typeKey,
    type: ty.label,
    icon: ty.icon,
    location: loc,
    district,
    sector,
    lat,
    lng,
    severity,
    status,
    team,
    reportedAt: d.toISOString(),
    minutesAgo,
    triage,
    affected,
    reporter: { en: "Citizen SOS app", hi: "नागरिक एसओएस ऐप" },
    description: desc,
    hasPhoto: triage % 3 !== 0,
    hasVoice: triage % 2 === 0,
    log: [
      { time: "T+0", text: { en: "Report received via citizen SOS", hi: "नागरिक एसओएस से रिपोर्ट प्राप्त" } },
      { time: "T+2", text: { en: "AI triage score assigned", hi: "एआई ट्राइएज स्कोर निर्धारित" } },
      team
        ? { time: "T+6", text: { en: `Dispatched to ${team}`, hi: `${team} को भेजा गया` } }
        : { time: "T+6", text: { en: "Awaiting team assignment", hi: "टीम नियुक्ति प्रतीक्षारत" } },
    ],
  };
}

export const incidents: Incident[] = [
  mk("AST-1042", "flood", { en: "Vasna Barrage, Sector B", hi: "वासना बैराज, सेक्टर बी" }, "Ahmedabad", "B", 23.0, 72.55, "critical", "inprogress", "NDRF Team 4", 12, 98, 240, { en: "Water level rose 1.8m in two hours; residential lanes submerged.", hi: "दो घंटे में जलस्तर 1.8 मीटर बढ़ा; आवासीय गलियाँ जलमग्न।" }),
  mk("AST-1041", "trapped", { en: "Rander Road, Sector C", hi: "रांदेर रोड, सेक्टर सी" }, "Surat", "C", 21.21, 72.79, "critical", "assigned", "SDRF Unit 2", 27, 96, 18, { en: "18 residents on rooftops awaiting boat evacuation.", hi: "18 निवासी छतों पर नाव से निकासी की प्रतीक्षा में।" }),
  mk("AST-1040", "medical", { en: "Civil Hospital Gate 3", hi: "सिविल अस्पताल गेट 3" }, "Ahmedabad", "A", 23.05, 72.6, "high", "inprogress", "Ambulance A-11", 34, 88, 3, { en: "Cardiac patient stuck in flooded approach road.", hi: "जलमग्न सड़क में हृदय रोगी फँसा।" }),
  mk("AST-1039", "collapse", { en: "Old Market Chowk", hi: "पुराना बाज़ार चौक" }, "Vadodara", "D", 22.31, 73.19, "critical", "new", null, 41, 94, 12, { en: "Two-storey structure collapsed after prolonged waterlogging.", hi: "लंबे जलभराव के बाद दो मंज़िला ढाँचा गिरा।" }),
  mk("AST-1038", "fire", { en: "Kalawad Road Godown", hi: "कालावड रोड गोदाम" }, "Rajkot", "E", 22.29, 70.77, "high", "assigned", "Fire Unit R-3", 58, 82, 6, { en: "Electrical fire in storage godown, spreading risk to adjacent units.", hi: "भंडारण गोदाम में विद्युत आग, आसपास फैलने का जोखिम।" }),
  mk("AST-1037", "flood", { en: "Bhuj Outer Ring", hi: "भुज बाहरी रिंग" }, "Kutch", "F", 23.24, 69.67, "medium", "assigned", "SDRF Unit 5", 66, 64, 80, { en: "Ring road partially submerged, traffic diverted.", hi: "रिंग रोड आंशिक जलमग्न, यातायात परिवर्तित।" }),
  mk("AST-1036", "landslide", { en: "Fatehabad Slope", hi: "फ़तेहाबाद ढलान" }, "Agra", "G", 27.16, 78.05, "high", "new", null, 74, 79, 22, { en: "Embankment slippage near residential colony.", hi: "आवासीय कॉलोनी के पास तटबंध खिसका।" }),
  mk("AST-1035", "supply", { en: "Naroda Relief Camp", hi: "नरोडा राहत शिविर" }, "Ahmedabad", "A", 23.07, 72.66, "medium", "inprogress", "Logistics L-2", 88, 58, 320, { en: "Drinking water stock below 12 hours of demand.", hi: "पेयजल भंडार 12 घंटे की माँग से कम।" }),
  mk("AST-1034", "power", { en: "Adajan Substation", hi: "अडाजण सबस्टेशन" }, "Surat", "C", 21.19, 72.79, "medium", "assigned", "Utility U-1", 95, 52, 1400, { en: "Substation shut down preventively due to water ingress.", hi: "जल प्रवेश के कारण सबस्टेशन एहतियातन बंद।" }),
  mk("AST-1033", "medical", { en: "Gondal Bypass", hi: "गोंडल बायपास" }, "Rajkot", "E", 21.96, 70.79, "high", "resolved", "Ambulance A-4", 130, 71, 2, { en: "Road accident casualties shifted to district hospital.", hi: "सड़क दुर्घटना घायल जिला अस्पताल भेजे गए।" }),
  mk("AST-1032", "flood", { en: "Karjan Riverbank", hi: "करजन नदी तट" }, "Vadodara", "D", 22.05, 73.12, "low", "resolved", "NDRF Team 1", 160, 34, 40, { en: "Minor overflow contained by sandbagging.", hi: "मामूली बहाव रेत की बोरियों से रोका गया।" }),
  mk("AST-1031", "trapped", { en: "Mandvi Fishing Jetty", hi: "मांडवी मछली घाट" }, "Kutch", "F", 22.83, 69.35, "critical", "inprogress", "Coast Rescue C-2", 21, 92, 9, { en: "Nine fishermen stranded after jetty access washed out.", hi: "घाट मार्ग बहने से नौ मछुआरे फँसे।" }),
  mk("AST-1030", "fire", { en: "Sadar Bazaar Lane 4", hi: "सदर बाज़ार गली 4" }, "Agra", "G", 27.19, 78.01, "medium", "assigned", "Fire Unit A-2", 112, 55, 4, { en: "Kitchen fire in commercial block, contained.", hi: "व्यावसायिक ब्लॉक में रसोई आग, नियंत्रित।" }),
  mk("AST-1029", "supply", { en: "Bopal Shelter 7", hi: "बोपल आश्रय 7" }, "Ahmedabad", "B", 23.03, 72.46, "low", "new", null, 140, 30, 210, { en: "Blanket and dry ration top-up requested.", hi: "कंबल और सूखा राशन पुनःपूर्ति अनुरोध।" }),
  mk("AST-1028", "flood", { en: "Sachin Industrial Estate", hi: "सचिन औद्योगिक क्षेत्र" }, "Surat", "C", 21.09, 72.88, "high", "inprogress", "NDRF Team 7", 47, 85, 500, { en: "Workers stranded in low-lying industrial sheds.", hi: "निचले औद्योगिक शेड में श्रमिक फँसे।" }),
  mk("AST-1027", "medical", { en: "Anjar PHC", hi: "अंजार पीएचसी" }, "Kutch", "F", 23.11, 70.02, "medium", "resolved", "Ambulance A-9", 190, 44, 5, { en: "Snakebite cases treated and discharged.", hi: "सर्पदंश मामलों का उपचार कर छुट्टी दी गई।" }),
  mk("AST-1026", "collapse", { en: "Morbi Old Bridge Approach", hi: "मोरबी पुराना पुल मार्ग" }, "Rajkot", "E", 22.81, 70.83, "high", "new", null, 18, 90, 15, { en: "Approach slab cracked; pedestrian access closed.", hi: "मार्ग स्लैब में दरार; पैदल आवागमन बंद।" }),
  mk("AST-1025", "power", { en: "Taj Ganj Feeder", hi: "ताजगंज फीडर" }, "Agra", "G", 27.16, 78.04, "low", "resolved", "Utility U-3", 220, 26, 900, { en: "Feeder restored after transformer swap.", hi: "ट्रांसफार्मर बदलने के बाद फीडर बहाल।" }),
];

export type Facility = {
  id: string;
  kind: "shelter" | "hospital" | "team";
  name: Bi;
  lat: number;
  lng: number;
  district: string;
  detail: Bi;
};

export const facilities: Facility[] = [
  { id: "SH-01", kind: "shelter", name: { en: "Naroda Relief Camp", hi: "नरोडा राहत शिविर" }, lat: 23.08, lng: 72.65, district: "Ahmedabad", detail: { en: "412 / 600 occupied", hi: "412 / 600 अधिभोग" } },
  { id: "SH-02", kind: "shelter", name: { en: "Adajan Community Hall", hi: "अडाजण सामुदायिक हॉल" }, lat: 21.2, lng: 72.78, district: "Surat", detail: { en: "268 / 350 occupied", hi: "268 / 350 अधिभोग" } },
  { id: "SH-03", kind: "shelter", name: { en: "Bhuj School Shelter", hi: "भुज विद्यालय आश्रय" }, lat: 23.25, lng: 69.66, district: "Kutch", detail: { en: "120 / 400 occupied", hi: "120 / 400 अधिभोग" } },
  { id: "SH-04", kind: "shelter", name: { en: "Fatehabad Rest House", hi: "फ़तेहाबाद विश्राम गृह" }, lat: 27.14, lng: 78.07, district: "Agra", detail: { en: "88 / 200 occupied", hi: "88 / 200 अधिभोग" } },
  { id: "HP-01", kind: "hospital", name: { en: "Civil Hospital Ahmedabad", hi: "सिविल अस्पताल अहमदाबाद" }, lat: 23.05, lng: 72.61, district: "Ahmedabad", detail: { en: "82% beds occupied", hi: "82% बिस्तर भरे" } },
  { id: "HP-02", kind: "hospital", name: { en: "New Civil Hospital Surat", hi: "नया सिविल अस्पताल सूरत" }, lat: 21.19, lng: 72.83, district: "Surat", detail: { en: "76% beds occupied", hi: "76% बिस्तर भरे" } },
  { id: "HP-03", kind: "hospital", name: { en: "SSG Hospital Vadodara", hi: "एसएसजी अस्पताल वडोदरा" }, lat: 22.3, lng: 73.18, district: "Vadodara", detail: { en: "61% beds occupied", hi: "61% बिस्तर भरे" } },
  { id: "HP-04", kind: "hospital", name: { en: "PDU Hospital Rajkot", hi: "पीडीयू अस्पताल राजकोट" }, lat: 22.3, lng: 70.8, district: "Rajkot", detail: { en: "58% beds occupied", hi: "58% बिस्तर भरे" } },
  { id: "TM-01", kind: "team", name: { en: "NDRF Team 4", hi: "एनडीआरएफ टीम 4" }, lat: 23.01, lng: 72.53, district: "Ahmedabad", detail: { en: "Deployed — Sector B flood", hi: "तैनात — सेक्टर बी बाढ़" } },
  { id: "TM-02", kind: "team", name: { en: "SDRF Unit 2", hi: "एसडीआरएफ यूनिट 2" }, lat: 21.22, lng: 72.8, district: "Surat", detail: { en: "Deployed — Sector C rescue", hi: "तैनात — सेक्टर सी बचाव" } },
  { id: "TM-03", kind: "team", name: { en: "Coast Rescue C-2", hi: "तटीय बचाव सी-2" }, lat: 22.84, lng: 69.36, district: "Kutch", detail: { en: "Deployed — Mandvi jetty", hi: "तैनात — मांडवी घाट" } },
  { id: "TM-04", kind: "team", name: { en: "NDRF Team 7", hi: "एनडीआरएफ टीम 7" }, lat: 21.1, lng: 72.87, district: "Surat", detail: { en: "Deployed — Sachin estate", hi: "तैनात — सचिन क्षेत्र" } },
  { id: "TM-05", kind: "team", name: { en: "Reserve Team R-9", hi: "रिज़र्व टीम आर-9" }, lat: 22.32, lng: 73.2, district: "Vadodara", detail: { en: "Standby — Vadodara depot", hi: "स्टैंडबाय — वडोदरा डिपो" } },
];

export type ResourceCat = {
  key: string;
  label: Bi;
  icon: string;
  total: number;
  deployed: number;
  byDistrict: Record<string, { total: number; deployed: number }>;
};

const split = (total: number, deployed: number): Record<string, { total: number; deployed: number }> => {
  const out: Record<string, { total: number; deployed: number }> = {};
  const w = [0.28, 0.22, 0.16, 0.14, 0.12, 0.08];
  districts.forEach((d, i) => {
    out[d] = { total: Math.round(total * w[i]), deployed: Math.round(deployed * w[i]) };
  });
  return out;
};

export const resources: ResourceCat[] = [
  { key: "ambulance", label: { en: "Ambulances", hi: "एम्बुलेंस" }, icon: "Ambulance", total: 148, deployed: 96, byDistrict: split(148, 96) },
  { key: "fire", label: { en: "Fire Trucks", hi: "दमकल वाहन" }, icon: "Truck", total: 62, deployed: 31, byDistrict: split(62, 31) },
  { key: "police", label: { en: "Police Units", hi: "पुलिस इकाइयाँ" }, icon: "ShieldCheck", total: 210, deployed: 172, byDistrict: split(210, 172) },
  { key: "heli", label: { en: "Rescue Helicopters", hi: "बचाव हेलिकॉप्टर" }, icon: "Plane", total: 9, deployed: 5, byDistrict: split(9, 5) },
  { key: "boat", label: { en: "Boats", hi: "नावें" }, icon: "Sailboat", total: 74, deployed: 58, byDistrict: split(74, 58) },
  { key: "medkit", label: { en: "Medical Kits", hi: "चिकित्सा किट" }, icon: "BriefcaseMedical", total: 2400, deployed: 1310, byDistrict: split(2400, 1310) },
  { key: "food", label: { en: "Food Packs", hi: "भोजन पैकेट" }, icon: "Package", total: 18500, deployed: 11200, byDistrict: split(18500, 11200) },
  { key: "team", label: { en: "Rescue Teams", hi: "बचाव टीमें" }, icon: "Users", total: 46, deployed: 32, byDistrict: split(46, 32) },
];

export type AreaHealth = { sector: string; name: Bi; district: string; status: "stable" | "observation" | "highrisk" | "critical"; score: number };

export const areaHealth: AreaHealth[] = [
  { sector: "B", name: { en: "Sector B — Vasna", hi: "सेक्टर बी — वासना" }, district: "Ahmedabad", status: "critical", score: 22 },
  { sector: "C", name: { en: "Sector C — Rander", hi: "सेक्टर सी — रांदेर" }, district: "Surat", status: "critical", score: 28 },
  { sector: "D", name: { en: "Sector D — Old Market", hi: "सेक्टर डी — पुराना बाज़ार" }, district: "Vadodara", status: "highrisk", score: 41 },
  { sector: "F", name: { en: "Sector F — Bhuj Outer", hi: "सेक्टर एफ — भुज बाहरी" }, district: "Kutch", status: "highrisk", score: 48 },
  { sector: "E", name: { en: "Sector E — Kalawad", hi: "सेक्टर ई — कालावड" }, district: "Rajkot", status: "observation", score: 63 },
  { sector: "G", name: { en: "Sector G — Fatehabad", hi: "सेक्टर जी — फ़तेहाबाद" }, district: "Agra", status: "observation", score: 66 },
  { sector: "A", name: { en: "Sector A — Naroda", hi: "सेक्टर ए — नरोडा" }, district: "Ahmedabad", status: "stable", score: 84 },
];

export type Skill = "medical" | "rescue" | "logistics" | "food" | "transport" | "counseling" | "other";
export type Availability = "available" | "onAssignment" | "offline";

export type Volunteer = {
  id: string;
  name: Bi;
  initials: string;
  phone: string;
  area: Bi;
  district: string;
  skills: Skill[];
  availability: Availability;
  vehicle: Bi | null;
  verified: boolean;
  window: Bi;
  current: { incidentId: string; task: Bi; location: Bi; status: Bi } | null;
  history: { date: string; type: Bi; location: Bi; outcome: Bi; ok: boolean }[];
};

const hist = (a: Bi, b: Bi, ok = true) => ({ date: "", type: a, location: b, outcome: { en: ok ? "Completed" : "Handed over", hi: ok ? "पूर्ण" : "सौंपा गया" }, ok });

export const volunteers: Volunteer[] = [
  {
    id: "V-201", name: { en: "Meera Patel", hi: "मीरा पटेल" }, initials: "MP", phone: "+91 98250 41122",
    area: { en: "Vasna, Ahmedabad", hi: "वासना, अहमदाबाद" }, district: "Ahmedabad",
    skills: ["medical", "counseling"], availability: "onAssignment",
    vehicle: { en: "Hatchback car", hi: "हैचबैक कार" }, verified: true,
    window: { en: "Mon–Sat, 07:00–19:00", hi: "सोम–शनि, 07:00–19:00" },
    current: { incidentId: "AST-1042", task: { en: "Field triage support", hi: "फ़ील्ड ट्राइएज सहायता" }, location: { en: "Vasna Barrage, Sector B", hi: "वासना बैराज, सेक्टर बी" }, status: { en: "On site", hi: "स्थल पर" } },
    history: [
      { ...hist({ en: "Flood", hi: "बाढ़" }, { en: "Bopal Shelter 7", hi: "बोपल आश्रय 7" }), date: "2026-07-14" },
      { ...hist({ en: "Medical Emergency", hi: "चिकित्सा आपातकाल" }, { en: "Naroda Camp", hi: "नरोडा शिविर" }), date: "2026-06-29" },
      { ...hist({ en: "Cyclone", hi: "चक्रवात" }, { en: "Mandvi, Kutch", hi: "मांडवी, कच्छ" }, false), date: "2026-05-11" },
    ],
  },
  {
    id: "V-202", name: { en: "Rohit Desai", hi: "रोहित देसाई" }, initials: "RD", phone: "+91 99042 77310",
    area: { en: "Rander, Surat", hi: "रांदेर, सूरत" }, district: "Surat",
    skills: ["rescue", "transport"], availability: "available",
    vehicle: { en: "Pickup truck", hi: "पिकअप ट्रक" }, verified: true,
    window: { en: "All days, 24×7 on-call", hi: "सभी दिन, 24×7 ऑन-कॉल" },
    current: null,
    history: [
      { ...hist({ en: "People Trapped", hi: "लोग फँसे" }, { en: "Adajan, Surat", hi: "अडाजण, सूरत" }), date: "2026-07-22" },
      { ...hist({ en: "Flood", hi: "बाढ़" }, { en: "Sachin Estate", hi: "सचिन क्षेत्र" }), date: "2026-07-02" },
    ],
  },
  {
    id: "V-203", name: { en: "Anjali Sharma", hi: "अंजलि शर्मा" }, initials: "AS", phone: "+91 97129 55401",
    area: { en: "Fatehabad, Agra", hi: "फ़तेहाबाद, आगरा" }, district: "Agra",
    skills: ["logistics", "food"], availability: "available",
    vehicle: null, verified: false,
    window: { en: "Weekends, 09:00–18:00", hi: "सप्ताहांत, 09:00–18:00" },
    current: null,
    history: [{ ...hist({ en: "Supply Shortage", hi: "आपूर्ति की कमी" }, { en: "Sadar Bazaar", hi: "सदर बाज़ार" }), date: "2026-06-18" }],
  },
  {
    id: "V-204", name: { en: "Imran Qureshi", hi: "इमरान क़ुरैशी" }, initials: "IQ", phone: "+91 90999 12034",
    area: { en: "Bhuj, Kutch", hi: "भुज, कच्छ" }, district: "Kutch",
    skills: ["rescue", "medical", "transport"], availability: "onAssignment",
    vehicle: { en: "4×4 utility vehicle", hi: "4×4 यूटिलिटी वाहन" }, verified: true,
    window: { en: "Mon–Fri, 06:00–22:00", hi: "सोम–शुक्र, 06:00–22:00" },
    current: { incidentId: "AST-1031", task: { en: "Boat evacuation support", hi: "नाव निकासी सहायता" }, location: { en: "Mandvi Fishing Jetty", hi: "मांडवी मछली घाट" }, status: { en: "En route", hi: "रास्ते में" } },
    history: [
      { ...hist({ en: "Cyclone", hi: "चक्रवात" }, { en: "Mandvi, Kutch", hi: "मांडवी, कच्छ" }), date: "2026-05-11" },
      { ...hist({ en: "Earthquake drill", hi: "भूकंप अभ्यास" }, { en: "Anjar, Kutch", hi: "अंजार, कच्छ" }), date: "2026-03-04" },
    ],
  },
  {
    id: "V-205", name: { en: "Priya Nair", hi: "प्रिया नायर" }, initials: "PN", phone: "+91 98795 33221",
    area: { en: "Alkapuri, Vadodara", hi: "अलकापुरी, वडोदरा" }, district: "Vadodara",
    skills: ["counseling", "medical"], availability: "offline",
    vehicle: null, verified: true,
    window: { en: "Tue–Sun, 10:00–16:00", hi: "मंगल–रवि, 10:00–16:00" },
    current: null,
    history: [{ ...hist({ en: "Building Collapse", hi: "भवन गिरना" }, { en: "Old Market Chowk", hi: "पुराना बाज़ार चौक" }), date: "2026-07-19" }],
  },
  {
    id: "V-206", name: { en: "Kiran Solanki", hi: "किरण सोलंकी" }, initials: "KS", phone: "+91 94260 87765",
    area: { en: "Kalawad Road, Rajkot", hi: "कालावड रोड, राजकोट" }, district: "Rajkot",
    skills: ["food", "logistics", "transport"], availability: "available",
    vehicle: { en: "Tempo van", hi: "टेम्पो वैन" }, verified: true,
    window: { en: "Mon–Sat, 08:00–20:00", hi: "सोम–शनि, 08:00–20:00" },
    current: null,
    history: [
      { ...hist({ en: "Fire", hi: "आग" }, { en: "Kalawad Godown", hi: "कालावड गोदाम" }), date: "2026-07-25" },
      { ...hist({ en: "Flood", hi: "बाढ़" }, { en: "Morbi, Rajkot", hi: "मोरबी, राजकोट" }), date: "2026-07-06" },
    ],
  },
  {
    id: "V-207", name: { en: "Devang Trivedi", hi: "देवांग त्रिवेदी" }, initials: "DT", phone: "+91 93777 20918",
    area: { en: "Naroda, Ahmedabad", hi: "नरोडा, अहमदाबाद" }, district: "Ahmedabad",
    skills: ["other", "logistics"], availability: "offline",
    vehicle: { en: "Motorcycle", hi: "मोटरसाइकिल" }, verified: false,
    window: { en: "Evenings, 18:00–23:00", hi: "शाम, 18:00–23:00" },
    current: null,
    history: [{ ...hist({ en: "Supply Shortage", hi: "आपूर्ति की कमी" }, { en: "Naroda Camp", hi: "नरोडा शिविर" }), date: "2026-06-30" }],
  },
  {
    id: "V-208", name: { en: "Sana Vohra", hi: "साना वोहरा" }, initials: "SV", phone: "+91 95584 66120",
    area: { en: "Adajan, Surat", hi: "अडाजण, सूरत" }, district: "Surat",
    skills: ["medical", "rescue"], availability: "available",
    vehicle: { en: "Ambulance (private)", hi: "एम्बुलेंस (निजी)" }, verified: true,
    window: { en: "All days, 08:00–20:00", hi: "सभी दिन, 08:00–20:00" },
    current: null,
    history: [{ ...hist({ en: "Flood", hi: "बाढ़" }, { en: "Rander Road", hi: "रांदेर रोड" }), date: "2026-07-28" }],
  },
];

export type CheckinStatus = "safe" | "supplies" | "rescue" | "medical" | "shelter" | "volunteer";

export type Checkin = { id: string; name: Bi; district: string; area: Bi; status: CheckinStatus; people: number; minutesAgo: number };

export const checkins: Checkin[] = [
  { id: "C-9001", name: { en: "Hiren Shah", hi: "हिरेन शाह" }, district: "Ahmedabad", area: { en: "Vasna", hi: "वासना" }, status: "rescue", people: 5, minutesAgo: 8 },
  { id: "C-9002", name: { en: "Rekha Bhatt", hi: "रेखा भट्ट" }, district: "Ahmedabad", area: { en: "Naroda", hi: "नरोडा" }, status: "safe", people: 4, minutesAgo: 14 },
  { id: "C-9003", name: { en: "Yusuf Memon", hi: "यूसुफ़ मेमन" }, district: "Surat", area: { en: "Rander", hi: "रांदेर" }, status: "medical", people: 1, minutesAgo: 6 },
  { id: "C-9004", name: { en: "Nisha Chauhan", hi: "निशा चौहान" }, district: "Surat", area: { en: "Adajan", hi: "अडाजण" }, status: "supplies", people: 6, minutesAgo: 22 },
  { id: "C-9005", name: { en: "Bharat Joshi", hi: "भरत जोशी" }, district: "Rajkot", area: { en: "Kalawad Road", hi: "कालावड रोड" }, status: "shelter", people: 12, minutesAgo: 31 },
  { id: "C-9006", name: { en: "Alpa Vyas", hi: "अल्पा व्यास" }, district: "Vadodara", area: { en: "Alkapuri", hi: "अलकापुरी" }, status: "volunteer", people: 1, minutesAgo: 40 },
  { id: "C-9007", name: { en: "Jagdish Rabari", hi: "जगदीश रबारी" }, district: "Kutch", area: { en: "Mandvi", hi: "मांडवी" }, status: "rescue", people: 9, minutesAgo: 11 },
  { id: "C-9008", name: { en: "Farida Sheikh", hi: "फ़रीदा शेख़" }, district: "Kutch", area: { en: "Bhuj", hi: "भुज" }, status: "safe", people: 3, minutesAgo: 55 },
  { id: "C-9009", name: { en: "Mohit Agarwal", hi: "मोहित अग्रवाल" }, district: "Agra", area: { en: "Fatehabad", hi: "फ़तेहाबाद" }, status: "supplies", people: 8, minutesAgo: 62 },
  { id: "C-9010", name: { en: "Sunita Yadav", hi: "सुनीता यादव" }, district: "Agra", area: { en: "Taj Ganj", hi: "ताजगंज" }, status: "safe", people: 5, minutesAgo: 70 },
  { id: "C-9011", name: { en: "Paresh Modi", hi: "परेश मोदी" }, district: "Vadodara", area: { en: "Karjan", hi: "करजन" }, status: "volunteer", people: 2, minutesAgo: 77 },
  { id: "C-9012", name: { en: "Kavita Parmar", hi: "कविता परमार" }, district: "Rajkot", area: { en: "Morbi", hi: "मोरबी" }, status: "medical", people: 2, minutesAgo: 19 },
  { id: "C-9013", name: { en: "Salim Ansari", hi: "सलीम अंसारी" }, district: "Surat", area: { en: "Sachin", hi: "सचिन" }, status: "supplies", people: 14, minutesAgo: 26 },
  { id: "C-9014", name: { en: "Dhara Mehta", hi: "धारा मेहता" }, district: "Ahmedabad", area: { en: "Bopal", hi: "बोपल" }, status: "shelter", people: 20, minutesAgo: 48 },
];

export const communityTotals: Record<CheckinStatus, number> = {
  safe: 12480,
  supplies: 1860,
  rescue: 342,
  medical: 176,
  shelter: 96,
  volunteer: 728,
};

export type Brief = { id: string; at: string; confidence: number; bullets: Bi[] };

export const briefs: Brief[] = [
  {
    id: "BR-118", at: "15:38", confidence: 87,
    bullets: [
      { en: "Flood conditions worsening in Sectors B and C — water up 1.8m in 2 hours.", hi: "सेक्टर बी और सी में बाढ़ की स्थिति बिगड़ रही — 2 घंटे में जलस्तर 1.8 मीटर बढ़ा।" },
      { en: "32 critical SOS calls pending assignment, 18 of them in Ahmedabad district.", hi: "32 गंभीर एसओएस कॉल नियुक्ति हेतु लंबित, जिनमें 18 अहमदाबाद जिले में।" },
      { en: "Recommend deploying 2 rescue boats from Vadodara reserve to Sector B.", hi: "सुझाव: वडोदरा रिज़र्व से 2 बचाव नावें सेक्टर बी भेजें।" },
      { en: "Civil Hospital Ahmedabad at 82% bed occupancy — prepare overflow at PDU Rajkot.", hi: "सिविल अस्पताल अहमदाबाद 82% बिस्तर अधिभोग — पीडीयू राजकोट में अतिरिक्त व्यवस्था करें।" },
      { en: "Mandvi jetty rescue (9 fishermen) is time-critical; tide peaks in 40 minutes.", hi: "मांडवी घाट बचाव (9 मछुआरे) समय-संवेदनशील; 40 मिनट में ज्वार चरम पर।" },
      { en: "Food pack stock in Kutch will fall below 12-hour cover by tonight.", hi: "कच्छ में भोजन पैकेट भंडार आज रात तक 12 घंटे के स्तर से नीचे आ जाएगा।" },
    ],
  },
  {
    id: "BR-117", at: "14:38", confidence: 84,
    bullets: [
      { en: "Rainfall intensity easing over Rajkot; Sector E downgraded to Under Observation.", hi: "राजकोट में वर्षा तीव्रता कम; सेक्टर ई निगरानी में डाउनग्रेड।" },
      { en: "NDRF Team 7 reached Sachin Industrial Estate; ~500 workers being moved.", hi: "एनडीआरएफ टीम 7 सचिन औद्योगिक क्षेत्र पहुँची; लगभग 500 श्रमिक स्थानांतरित।" },
      { en: "Adajan substation shutdown affects 1,400 households — restore ETA 4 hours.", hi: "अडाजण सबस्टेशन बंद से 1,400 परिवार प्रभावित — बहाली अनुमान 4 घंटे।" },
      { en: "Recommend pre-positioning 3 ambulances at Vadodara collapse site.", hi: "सुझाव: वडोदरा ढहने वाले स्थल पर 3 एम्बुलेंस पूर्व-तैनात करें।" },
    ],
  },
  {
    id: "BR-116", at: "13:38", confidence: 79,
    bullets: [
      { en: "Vasna Barrage discharge increased; downstream alert issued to Sector B.", hi: "वासना बैराज निकासी बढ़ी; सेक्टर बी को अनुप्रवाह चेतावनी जारी।" },
      { en: "Volunteer availability up 14% after morning mobilisation call.", hi: "सुबह की लामबंदी कॉल के बाद स्वयंसेवक उपलब्धता 14% बढ़ी।" },
      { en: "Recommend opening two additional shelters in Bopal and Naroda.", hi: "सुझाव: बोपल और नरोडा में दो अतिरिक्त आश्रय खोलें।" },
    ],
  },
];

export type Recommendation = {
  id: string;
  title: Bi;
  rationale: Bi;
  impact: Bi;
  priority: Severity;
};

export const recommendations: Recommendation[] = [
  { id: "R-01", priority: "critical", title: { en: "Deploy 2 rescue boats to Sector B (Vasna)", hi: "सेक्टर बी (वासना) में 2 बचाव नावें भेजें" }, rationale: { en: "240 residents affected, water rising 0.9m/hr, nearest boats idle at Vadodara depot.", hi: "240 निवासी प्रभावित, जलस्तर 0.9 मीटर/घंटा बढ़ रहा, निकटतम नावें वडोदरा डिपो में खाली।" }, impact: { en: "ETA 38 min · covers 240 people", hi: "अनुमानित समय 38 मिनट · 240 लोग कवर" } },
  { id: "R-02", priority: "critical", title: { en: "Prioritise Mandvi jetty extraction before tide peak", hi: "ज्वार चरम से पहले मांडवी घाट निकासी को प्राथमिकता दें" }, rationale: { en: "9 fishermen stranded; tide peaks in 40 minutes, access closes after that.", hi: "9 मछुआरे फँसे; 40 मिनट में ज्वार चरम, उसके बाद पहुँच बंद।" }, impact: { en: "Time window 40 min · 9 people", hi: "समय-सीमा 40 मिनट · 9 लोग" } },
  { id: "R-03", priority: "high", title: { en: "Open overflow ward at PDU Hospital Rajkot", hi: "पीडीयू अस्पताल राजकोट में अतिरिक्त वार्ड खोलें" }, rationale: { en: "Ahmedabad Civil at 82%; projected to exceed capacity within 5 hours.", hi: "अहमदाबाद सिविल 82% पर; 5 घंटे में क्षमता से अधिक होने का अनुमान।" }, impact: { en: "+120 beds · 5 hr lead time", hi: "+120 बिस्तर · 5 घंटे पूर्व-तैयारी" } },
  { id: "R-04", priority: "high", title: { en: "Move 4,000 food packs from Surat reserve to Kutch", hi: "सूरत रिज़र्व से 4,000 भोजन पैकेट कच्छ भेजें" }, rationale: { en: "Kutch stock falls below 12-hour cover tonight; Surat holds 31% surplus.", hi: "कच्छ भंडार आज रात 12 घंटे से नीचे; सूरत में 31% अधिशेष।" }, impact: { en: "Restores 36-hour cover", hi: "36 घंटे का भंडार बहाल" } },
  { id: "R-05", priority: "medium", title: { en: "Activate 12 available volunteers in Sector C", hi: "सेक्टर सी में 12 उपलब्ध स्वयंसेवक सक्रिय करें" }, rationale: { en: "Logistics load in Rander exceeds official staffing by 40%.", hi: "रांदेर में रसद भार आधिकारिक स्टाफ़ से 40% अधिक।" }, impact: { en: "Relieves 3 official teams", hi: "3 आधिकारिक टीमों को राहत" } },
];

export const sosTrend = [
  { t: "09:00", sos: 41, critical: 8 },
  { t: "10:00", sos: 58, critical: 12 },
  { t: "11:00", sos: 74, critical: 17 },
  { t: "12:00", sos: 96, critical: 21 },
  { t: "13:00", sos: 118, critical: 26 },
  { t: "14:00", sos: 134, critical: 29 },
  { t: "15:00", sos: 147, critical: 32 },
];

export const kpis = {
  activeSos: 147,
  activeSosTrend: 9,
  critical: 32,
  criticalTrend: 3,
  teams: 14,
  teamsTrend: -2,
  hospital: 78,
  hospitalTrend: 4,
  shelter: 66,
  shelterTrend: 6,
};

export const notifications: { id: string; text: Bi; severity: Severity; ago: Bi }[] = [
  { id: "N1", severity: "critical", text: { en: "New critical SOS — Vasna Barrage, Sector B", hi: "नया गंभीर एसओएस — वासना बैराज, सेक्टर बी" }, ago: { en: "2 min ago", hi: "2 मिनट पहले" } },
  { id: "N2", severity: "high", text: { en: "NDRF Team 7 reached Sachin Industrial Estate", hi: "एनडीआरएफ टीम 7 सचिन औद्योगिक क्षेत्र पहुँची" }, ago: { en: "11 min ago", hi: "11 मिनट पहले" } },
  { id: "N3", severity: "medium", text: { en: "Shelter occupancy crossed 65% statewide", hi: "राज्यभर में आश्रय अधिभोग 65% पार" }, ago: { en: "24 min ago", hi: "24 मिनट पहले" } },
  { id: "N4", severity: "low", text: { en: "Taj Ganj feeder restored in Agra", hi: "आगरा में ताजगंज फीडर बहाल" }, ago: { en: "1 hr ago", hi: "1 घंटा पहले" } },
];
