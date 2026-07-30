import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "hi";
export type Bi = { en: string; hi: string };

const KEY = "astrea.lang";

const dict: Record<string, Bi> = {
  "brand.tagline": { en: "Stay Prepared, Stay Safe.", hi: "तैयार रहें, सुरक्षित रहें।" },
  "brand.org": {
    en: "Gujarat State Disaster Management Authority",
    hi: "गुजरात राज्य आपदा प्रबंधन प्राधिकरण",
  },

  "nav.overview": { en: "Overview", hi: "अवलोकन" },
  "nav.map": { en: "Live Map", hi: "लाइव मानचित्र" },
  "nav.reports": { en: "Reports", hi: "रिपोर्ट" },
  "nav.resources": { en: "Resources", hi: "संसाधन" },
  "nav.volunteers": { en: "Volunteers", hi: "स्वयंसेवक" },
  "nav.community": { en: "Community", hi: "समुदाय" },
  "nav.ai": { en: "AI Commander", hi: "एआई कमांडर" },
  "nav.settings": { en: "Settings", hi: "सेटिंग्स" },
  "nav.collapse": { en: "Collapse sidebar", hi: "साइडबार छोटा करें" },
  "nav.expand": { en: "Expand sidebar", hi: "साइडबार बड़ा करें" },

  "top.notifications": { en: "Notifications", hi: "सूचनाएँ" },
  "top.language": { en: "Language", hi: "भाषा" },
  "top.theme": { en: "Theme", hi: "थीम" },
  "top.light": { en: "Light", hi: "उजला" },
  "top.dark": { en: "Dark", hi: "गहरा" },
  "top.role": { en: "District Disaster Officer", hi: "जिला आपदा अधिकारी" },
  "top.profile": { en: "Profile", hi: "प्रोफ़ाइल" },
  "top.signout": { en: "Sign out", hi: "साइन आउट" },
  "top.markAllRead": { en: "Mark all read", hi: "सभी पढ़ा हुआ चिह्नित करें" },

  "feed.live": { en: "Live feed", hi: "लाइव फ़ीड" },
  "feed.stale": { en: "Feed interrupted — showing last known data", hi: "फ़ीड बाधित — अंतिम ज्ञात डेटा दिखाया जा रहा है" },
  "feed.retry": { en: "Retry connection", hi: "पुनः कनेक्ट करें" },
  "feed.simulate": { en: "Simulate feed drop", hi: "फ़ीड बाधा अनुकरण" },
  "feed.lastSync": { en: "Last sync", hi: "अंतिम सिंक" },
  "feed.syncing": { en: "Syncing…", hi: "सिंक हो रहा है…" },

  "kpi.activeSos": { en: "Active SOS", hi: "सक्रिय एसओएस" },
  "kpi.criticalCases": { en: "Critical Cases", hi: "गंभीर मामले" },
  "kpi.availableTeams": { en: "Available Teams", hi: "उपलब्ध टीमें" },
  "kpi.hospital": { en: "Hospital Occupancy", hi: "अस्पताल अधिभोग" },
  "kpi.shelter": { en: "Shelter Occupancy", hi: "आश्रय अधिभोग" },
  "kpi.trend": { en: "vs last hour", hi: "पिछले घंटे की तुलना में" },

  "sev.critical": { en: "Critical", hi: "अत्यंत गंभीर" },
  "sev.high": { en: "High", hi: "उच्च" },
  "sev.medium": { en: "Medium", hi: "मध्यम" },
  "sev.low": { en: "Low", hi: "कम" },

  "st.new": { en: "New", hi: "नया" },
  "st.assigned": { en: "Assigned", hi: "सौंपा गया" },
  "st.inprogress": { en: "In Progress", hi: "प्रगति पर" },
  "st.resolved": { en: "Resolved", hi: "समाधानित" },

  "layer.shelters": { en: "Shelters", hi: "आश्रय स्थल" },
  "layer.hospitals": { en: "Hospitals", hi: "अस्पताल" },
  "layer.teams": { en: "Teams", hi: "टीमें" },
  "layer.incidents": { en: "Incidents", hi: "घटनाएँ" },

  "map.title": { en: "Live Incident Map", hi: "लाइव घटना मानचित्र" },
  "map.filters": { en: "Filters", hi: "फ़िल्टर" },
  "map.layers": { en: "Map layers", hi: "मानचित्र परतें" },
  "map.severity": { en: "Severity", hi: "गंभीरता" },
  "map.type": { en: "Incident type", hi: "घटना प्रकार" },
  "map.range": { en: "Date range", hi: "तिथि सीमा" },
  "map.search": { en: "Search location or incident ID", hi: "स्थान या घटना आईडी खोजें" },
  "map.reset": { en: "Reset filters", hi: "फ़िल्टर रीसेट करें" },
  "map.showing": { en: "Showing", hi: "दिखा रहे हैं" },
  "map.of": { en: "of", hi: "में से" },
  "map.markers": { en: "markers", hi: "मार्कर" },
  "map.clickHint": { en: "Click a marker for case details", hi: "विवरण हेतु मार्कर पर क्लिक करें" },
  "map.last24": { en: "Last 24 hours", hi: "पिछले 24 घंटे" },
  "map.last7": { en: "Last 7 days", hi: "पिछले 7 दिन" },
  "map.last30": { en: "Last 30 days", hi: "पिछले 30 दिन" },

  "case.details": { en: "Case details", hi: "मामले का विवरण" },
  "case.type": { en: "Type", hi: "प्रकार" },
  "case.location": { en: "Location", hi: "स्थान" },
  "case.severity": { en: "Severity", hi: "गंभीरता" },
  "case.team": { en: "Assigned team", hi: "नियुक्त टीम" },
  "case.time": { en: "Reported at", hi: "रिपोर्ट किया गया" },
  "case.people": { en: "People affected", hi: "प्रभावित लोग" },
  "case.actions": { en: "Quick actions", hi: "त्वरित कार्रवाई" },
  "case.assign": { en: "Assign team", hi: "टीम नियुक्त करें" },
  "case.resolve": { en: "Mark resolved", hi: "समाधानित करें" },
  "case.escalate": { en: "Escalate", hi: "आगे बढ़ाएँ" },
  "case.unassigned": { en: "Unassigned", hi: "अनियुक्त" },
  "case.triage": { en: "AI triage score", hi: "एआई ट्राइएज स्कोर" },
  "case.close": { en: "Close", hi: "बंद करें" },

  "ai.title": { en: "AI Commander Brief", hi: "एआई कमांडर ब्रीफ" },
  "ai.decisionSupport": {
    en: "Decision support — AI recommends, a human officer authorizes.",
    hi: "निर्णय सहायता — एआई सुझाव देता है, मानव अधिकारी अनुमोदन करता है।",
  },
  "ai.generated": { en: "Generated", hi: "तैयार किया गया" },
  "ai.refresh": { en: "Refresh brief", hi: "ब्रीफ ताज़ा करें" },
  "ai.confidence": { en: "Confidence", hi: "विश्वास स्तर" },
  "ai.recency": { en: "Data recency", hi: "डेटा नवीनता" },
  "ai.viewFull": { en: "View Full Report", hi: "पूरी रिपोर्ट देखें" },
  "ai.ask": { en: "Ask the AI Commander…", hi: "एआई कमांडर से पूछें…" },
  "ai.send": { en: "Send", hi: "भेजें" },
  "ai.history": { en: "Brief history", hi: "ब्रीफ इतिहास" },
  "ai.recommendations": { en: "Actionable recommendations", hi: "कार्रवाई योग्य सिफ़ारिशें" },
  "ai.approve": { en: "Approve & Execute", hi: "अनुमोदित कर लागू करें" },
  "ai.pending": { en: "Pending approval", hi: "अनुमोदन लंबित" },
  "ai.executing": { en: "Executing…", hi: "क्रियान्वयन हो रहा है…" },
  "ai.deployed": { en: "Deployed", hi: "तैनात" },
  "ai.chat": { en: "Officer chat", hi: "अधिकारी चैट" },
  "ai.thinking": { en: "Analysing live feeds…", hi: "लाइव फ़ीड का विश्लेषण…" },
  "ai.suggested": { en: "Suggested questions", hi: "सुझाए गए प्रश्न" },

  "rep.title": { en: "Incident Reports", hi: "घटना रिपोर्ट" },
  "rep.subtitle": { en: "All reported incidents across districts", hi: "सभी जिलों की रिपोर्ट की गई घटनाएँ" },
  "rep.search": { en: "Search by ID, location or type", hi: "आईडी, स्थान या प्रकार से खोजें" },
  "rep.id": { en: "ID", hi: "आईडी" },
  "rep.district": { en: "District", hi: "जिला" },
  "rep.status": { en: "Status", hi: "स्थिति" },
  "rep.actions": { en: "Actions", hi: "कार्रवाई" },
  "rep.view": { en: "View", hi: "देखें" },
  "rep.allSeverity": { en: "All severities", hi: "सभी गंभीरताएँ" },
  "rep.allStatus": { en: "All statuses", hi: "सभी स्थितियाँ" },
  "rep.allDistricts": { en: "All districts", hi: "सभी जिले" },
  "rep.none": { en: "No reports match your filters.", hi: "आपके फ़िल्टर से कोई रिपोर्ट मेल नहीं खाती।" },
  "rep.sortBy": { en: "Sort by", hi: "क्रमबद्ध करें" },
  "rep.sortTriage": { en: "AI triage score", hi: "एआई ट्राइएज स्कोर" },
  "rep.sortTime": { en: "Most recent", hi: "सबसे नया" },
  "rep.sortSeverity": { en: "Severity", hi: "गंभीरता" },
  "rep.attachments": { en: "Attachments", hi: "संलग्नक" },
  "rep.photo": { en: "Photo from reporter", hi: "रिपोर्टर की तस्वीर" },
  "rep.voice": { en: "Voice note", hi: "वॉइस नोट" },
  "rep.activity": { en: "Activity log", hi: "गतिविधि लॉग" },
  "rep.recent": { en: "Recent Reports", hi: "हालिया रिपोर्ट" },
  "rep.reporter": { en: "Reported by", hi: "रिपोर्टकर्ता" },

  "res.title": { en: "Resource Allocation", hi: "संसाधन आवंटन" },
  "res.subtitle": { en: "Deployment status across the state", hi: "राज्य भर में तैनाती स्थिति" },
  "res.available": { en: "Available", hi: "उपलब्ध" },
  "res.deployed": { en: "Deployed", hi: "तैनात" },
  "res.total": { en: "Total", hi: "कुल" },
  "res.reassign": { en: "Reassign", hi: "पुनः नियुक्त करें" },
  "res.breakdown": { en: "District-level breakdown", hi: "जिला-स्तरीय विवरण" },
  "res.category": { en: "Category", hi: "श्रेणी" },
  "res.reassigned": { en: "Reassignment request queued", hi: "पुनर्नियुक्ति अनुरोध कतार में" },

  "vol.title": { en: "Volunteer Management", hi: "स्वयंसेवक प्रबंधन" },
  "vol.subtitle": { en: "Registered and verified responders", hi: "पंजीकृत एवं सत्यापित उत्तरदाता" },
  "vol.search": { en: "Search volunteers by name or area", hi: "नाम या क्षेत्र से स्वयंसेवक खोजें" },
  "vol.skills": { en: "Skills & expertise", hi: "कौशल एवं विशेषज्ञता" },
  "vol.allSkills": { en: "All skills", hi: "सभी कौशल" },
  "vol.allAvailability": { en: "All availability", hi: "सभी उपलब्धता" },
  "vol.available": { en: "Available", hi: "उपलब्ध" },
  "vol.onAssignment": { en: "On Assignment", hi: "कार्य पर" },
  "vol.offline": { en: "Offline", hi: "ऑफ़लाइन" },
  "vol.vehicle": { en: "Vehicle", hi: "वाहन" },
  "vol.noVehicle": { en: "No vehicle", hi: "वाहन नहीं" },
  "vol.area": { en: "District / Area", hi: "जिला / क्षेत्र" },
  "vol.viewProfile": { en: "View Profile", hi: "प्रोफ़ाइल देखें" },
  "vol.verified": { en: "Verified", hi: "सत्यापित" },
  "vol.pending": { en: "Pending Verification", hi: "सत्यापन लंबित" },
  "vol.window": { en: "Availability window", hi: "उपलब्धता समय" },
  "vol.history": { en: "Assignment history", hi: "नियुक्ति इतिहास" },
  "vol.current": { en: "Current assignment", hi: "वर्तमान नियुक्ति" },
  "vol.noCurrent": { en: "No active assignment", hi: "कोई सक्रिय नियुक्ति नहीं" },
  "vol.assign": { en: "Assign to Incident", hi: "घटना पर नियुक्त करें" },
  "vol.contact": { en: "Contact Volunteer", hi: "स्वयंसेवक से संपर्क करें" },
  "vol.markUnavailable": { en: "Mark Unavailable", hi: "अनुपलब्ध चिह्नित करें" },
  "vol.markAvailable": { en: "Mark Available", hi: "उपलब्ध चिह्नित करें" },
  "vol.verify": { en: "Verify Volunteer", hi: "स्वयंसेवक सत्यापित करें" },
  "vol.revoke": { en: "Revoke Verification", hi: "सत्यापन वापस लें" },
  "vol.adminOnly": { en: "Admin only", hi: "केवल प्रशासक" },
  "vol.privacy": {
    en: "Volunteer data is only shared with verified authorities.",
    hi: "स्वयंसेवक डेटा केवल सत्यापित अधिकारियों के साथ साझा किया जाता है।",
  },
  "vol.back": { en: "Back to volunteers", hi: "स्वयंसेवकों पर वापस" },
  "vol.pickIncident": { en: "Select an open incident", hi: "एक खुली घटना चुनें" },
  "vol.assigned": { en: "Volunteer assigned", hi: "स्वयंसेवक नियुक्त" },
  "vol.count": { en: "volunteers", hi: "स्वयंसेवक" },
  "vol.notFound": { en: "Volunteer not found", hi: "स्वयंसेवक नहीं मिला" },

  "skill.medical": { en: "Medical", hi: "चिकित्सा" },
  "skill.rescue": { en: "Rescue", hi: "बचाव" },
  "skill.logistics": { en: "Logistics", hi: "रसद" },
  "skill.food": { en: "Food", hi: "भोजन" },
  "skill.transport": { en: "Transport", hi: "परिवहन" },
  "skill.counseling": { en: "Counseling", hi: "परामर्श" },
  "skill.other": { en: "Other", hi: "अन्य" },

  "com.title": { en: "Community Check-ins", hi: "सामुदायिक चेक-इन" },
  "com.subtitle": { en: "Aggregated citizen status reports", hi: "नागरिक स्थिति रिपोर्ट का समग्र दृश्य" },
  "com.summary": { en: "Community Summary", hi: "सामुदायिक सारांश" },
  "com.safe": { en: "Safe", hi: "सुरक्षित" },
  "com.supplies": { en: "Need Supplies", hi: "आपूर्ति चाहिए" },
  "com.rescue": { en: "Need Rescue", hi: "बचाव चाहिए" },
  "com.medical": { en: "Medical Emergency", hi: "चिकित्सा आपातकाल" },
  "com.shelter": { en: "Offer Shelter", hi: "आश्रय प्रस्ताव" },
  "com.volunteer": { en: "Available to Volunteer", hi: "स्वयंसेवा हेतु उपलब्ध" },
  "com.sheltersAvailable": { en: "Shelters Available", hi: "उपलब्ध आश्रय" },
  "com.checkins": { en: "Individual check-ins", hi: "व्यक्तिगत चेक-इन" },
  "com.search": { en: "Search by name or district", hi: "नाम या जिले से खोजें" },
  "com.allStatuses": { en: "All statuses", hi: "सभी स्थितियाँ" },
  "com.people": { en: "people", hi: "लोग" },
  "com.none": { en: "No check-ins match your filters.", hi: "आपके फ़िल्टर से कोई चेक-इन मेल नहीं खाता।" },

  "area.title": { en: "Area Health Score", hi: "क्षेत्र स्वास्थ्य स्कोर" },
  "area.stable": { en: "Stable", hi: "स्थिर" },
  "area.observation": { en: "Under Observation", hi: "निगरानी में" },
  "area.highrisk": { en: "High Risk", hi: "उच्च जोखिम" },
  "area.critical": { en: "Critical", hi: "अत्यंत गंभीर" },

  "set.title": { en: "Settings", hi: "सेटिंग्स" },
  "set.appearance": { en: "Language & Appearance", hi: "भाषा एवं रूप" },
  "set.notifications": { en: "Notification preferences", hi: "सूचना प्राथमिकताएँ" },
  "set.roles": { en: "User role management", hi: "उपयोगकर्ता भूमिका प्रबंधन" },
  "set.org": { en: "Organization info", hi: "संगठन जानकारी" },
  "set.privacy": { en: "Data & privacy", hi: "डेटा एवं गोपनीयता" },
  "set.sos": { en: "Critical SOS alerts", hi: "गंभीर एसओएस अलर्ट" },
  "set.sosDesc": { en: "Audible alarm for every new critical SOS", hi: "हर नए गंभीर एसओएस पर श्रव्य अलार्म" },
  "set.email": { en: "Email digests", hi: "ईमेल सारांश" },
  "set.emailDesc": { en: "Hourly situational summary to your inbox", hi: "हर घंटे स्थिति सारांश आपके इनबॉक्स में" },
  "set.aiPush": { en: "AI recommendation alerts", hi: "एआई सिफ़ारिश अलर्ट" },
  "set.aiPushDesc": { en: "Notify when the AI Commander posts a new recommendation", hi: "एआई कमांडर की नई सिफ़ारिश पर सूचित करें" },
  "set.shareVol": { en: "Share volunteer data with verified authorities only", hi: "स्वयंसेवक डेटा केवल सत्यापित अधिकारियों से साझा करें" },
  "set.retention": { en: "Retain citizen check-in data for 90 days", hi: "नागरिक चेक-इन डेटा 90 दिन तक रखें" },
  "set.anon": { en: "Anonymise data in exported reports", hi: "निर्यातित रिपोर्ट में डेटा अनाम करें" },
  "set.role": { en: "Role", hi: "भूमिका" },
  "set.member": { en: "Member", hi: "सदस्य" },
  "set.orgName": { en: "Organization name", hi: "संगठन का नाम" },
  "set.orgDistrict": { en: "Primary district", hi: "प्राथमिक जिला" },
  "set.contact": { en: "Control room contact", hi: "नियंत्रण कक्ष संपर्क" },
  "set.save": { en: "Save changes", hi: "परिवर्तन सहेजें" },
  "set.saved": { en: "Settings saved", hi: "सेटिंग्स सहेजी गईं" },

  "common.overview": { en: "Situation Overview", hi: "स्थिति अवलोकन" },
  "common.updated": { en: "Updated", hi: "अपडेट" },
  "common.viewAll": { en: "View all", hi: "सभी देखें" },
  "common.sector": { en: "Sector", hi: "सेक्टर" },
  "common.people": { en: "people", hi: "लोग" },
  "common.cancel": { en: "Cancel", hi: "रद्द करें" },
  "common.confirm": { en: "Confirm", hi: "पुष्टि करें" },
  "common.ago": { en: "ago", hi: "पहले" },
  "common.min": { en: "min", hi: "मिनट" },
  "common.hr": { en: "hr", hi: "घंटा" },
};

type I18nCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
  t: (key: string) => string;
  b: (v: Bi) => string;
};

const Ctx = createContext<I18nCtx>({
  lang: "en",
  setLang: () => {},
  toggle: () => {},
  t: (k) => k,
  b: (v) => v.en,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.sessionStorage.getItem(KEY) as Lang | null;
    if (stored === "en" || stored === "hi") setLang(stored);
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem(KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const value: I18nCtx = {
    lang,
    setLang,
    toggle: () => setLang((l) => (l === "en" ? "hi" : "en")),
    t: (key) => dict[key]?.[lang] ?? key,
    b: (v) => (v ? v[lang] : ""),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

export function formatNum(n: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "hi" ? "hi-IN" : "en-IN").format(n);
}
