import type { Bi } from "./i18n";

export type ChatMsg = { id: string; role: "user" | "ai"; text: string };

const canned: { match: RegExp; reply: Bi }[] = [
  {
    match: /sector b|boat|rescue boat|सेक्टर बी|नाव/i,
    reply: {
      en: "Nearest to Sector B: 2 rescue boats idle at Vadodara depot (38 min ETA), NDRF Team 4 already on site, and 6 available volunteers within 12 km. Recommend releasing both boats now — awaiting your authorization.",
      hi: "सेक्टर बी के निकट: वडोदरा डिपो में 2 बचाव नावें खाली (38 मिनट), एनडीआरएफ टीम 4 पहले से स्थल पर, और 12 किमी के भीतर 6 उपलब्ध स्वयंसेवक। दोनों नावें अभी भेजने का सुझाव — आपके अनुमोदन की प्रतीक्षा।",
    },
  },
  {
    match: /evacuat|sector c|निकासी|सेक्टर सी/i,
    reply: {
      en: "Draft evacuation plan for Sector C (Rander, Surat): 3 assembly points at Adajan Community Hall, Rander School and Pal Ground; 268 shelter beds free; route via Adajan Road (Rander Road submerged). Estimated 4 hours for ~1,200 residents with 2 buses and 4 boats. This is a recommendation — please review before authorizing.",
      hi: "सेक्टर सी (रांदेर, सूरत) हेतु निकासी योजना का मसौदा: अडाजण सामुदायिक हॉल, रांदेर स्कूल और पाल ग्राउंड पर 3 एकत्रीकरण स्थल; 268 आश्रय बिस्तर खाली; मार्ग अडाजण रोड से (रांदेर रोड जलमग्न)। 2 बसों और 4 नावों से लगभग 1,200 निवासियों हेतु अनुमानित 4 घंटे। यह एक सुझाव है — अनुमोदन से पूर्व समीक्षा करें।",
    },
  },
  {
    match: /hospital|bed|अस्पताल|बिस्तर/i,
    reply: {
      en: "Hospital load: Ahmedabad Civil 82%, Surat New Civil 76%, SSG Vadodara 61%, PDU Rajkot 58%. Ahmedabad is projected to exceed capacity in ~5 hours. Recommend opening the PDU Rajkot overflow ward (+120 beds).",
      hi: "अस्पताल भार: अहमदाबाद सिविल 82%, सूरत न्यू सिविल 76%, एसएसजी वडोदरा 61%, पीडीयू राजकोट 58%। अहमदाबाद के लगभग 5 घंटे में क्षमता पार करने का अनुमान। पीडीयू राजकोट में अतिरिक्त वार्ड (+120 बिस्तर) खोलने का सुझाव।",
    },
  },
  {
    match: /volunteer|स्वयंसेवक/i,
    reply: {
      en: "4 volunteers are Available right now: Rohit Desai (Rescue, Transport — Surat), Anjali Sharma (Logistics, Food — Agra), Kiran Solanki (Food, Logistics, Transport — Rajkot), Sana Vohra (Medical, Rescue — Surat). 2 are on assignment and 2 offline.",
      hi: "इस समय 4 स्वयंसेवक उपलब्ध हैं: रोहित देसाई (बचाव, परिवहन — सूरत), अंजलि शर्मा (रसद, भोजन — आगरा), किरण सोलंकी (भोजन, रसद, परिवहन — राजकोट), साना वोहरा (चिकित्सा, बचाव — सूरत)। 2 कार्य पर और 2 ऑफ़लाइन हैं।",
    },
  },
  {
    match: /food|supply|ration|भोजन|आपूर्ति|राशन/i,
    reply: {
      en: "Food packs: 18,500 total, 11,200 deployed. Kutch will drop below 12-hour cover tonight while Surat holds a 31% surplus. Recommend moving 4,000 packs Surat → Kutch before 21:00.",
      hi: "भोजन पैकेट: कुल 18,500, तैनात 11,200। कच्छ आज रात 12 घंटे के स्तर से नीचे आ जाएगा जबकि सूरत में 31% अधिशेष है। 21:00 से पहले 4,000 पैकेट सूरत → कच्छ भेजने का सुझाव।",
    },
  },
];

const fallback: Bi = {
  en: "I can only recommend, not act. Based on the last sync (15:38) the highest-priority items are: Sector B flood escalation, the Mandvi jetty extraction window, and Ahmedabad hospital capacity. Ask me about resources, evacuation planning, hospitals, volunteers or supply levels.",
  hi: "मैं केवल सुझाव दे सकता हूँ, कार्रवाई नहीं। अंतिम सिंक (15:38) के आधार पर सर्वोच्च प्राथमिकताएँ हैं: सेक्टर बी बाढ़ वृद्धि, मांडवी घाट निकासी समय-सीमा, और अहमदाबाद अस्पताल क्षमता। संसाधनों, निकासी योजना, अस्पतालों, स्वयंसेवकों या आपूर्ति स्तर के बारे में पूछें।",
};

export function aiReply(question: string, lang: "en" | "hi") {
  const hit = canned.find((c) => c.match.test(question));
  return (hit?.reply ?? fallback)[lang];
}

export const suggestedQuestions: Bi[] = [
  { en: "What resources are near Sector B?", hi: "सेक्टर बी के पास कौन से संसाधन हैं?" },
  { en: "Generate evacuation plan for Sector C", hi: "सेक्टर सी हेतु निकासी योजना बनाएँ" },
  { en: "Which hospitals are near capacity?", hi: "कौन से अस्पताल क्षमता के निकट हैं?" },
  { en: "Which volunteers are available now?", hi: "अभी कौन से स्वयंसेवक उपलब्ध हैं?" },
];
