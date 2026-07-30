import type { Locale } from './translations';

// Structured / mock content for the Command Center, provided in every supported
// language. Pages read `commandCenterContent[locale]` and map string IDs to
// icons/colors so that no user-facing English remains when another language is
// active. Numeric values and codes are locale-independent and stay in the pages.

export interface CCKpi {
  id: string;
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
}

export interface CCQueueItem {
  id: string;
  type: 'sos' | 'incident';
  title: string;
  location: string;
  severity: 'emergency' | 'warning';
  details: string;
  status: string;
}

export interface CCActivity {
  time: string;
  message: string;
}

export interface CCVolunteerStat {
  id: string;
  role: string;
  count: number;
  available: number;
}

export interface CCInventoryItem {
  id: string;
  name: string;
  count: number;
  unit: string;
}

export interface CCChartRow {
  area: string;
  medical: number;
  food: number;
  water: number;
  shelter: number;
}

export interface CCIncident {
  id: string;
  title: string;
  location: string;
  severity: 'emergency' | 'warning';
  reported: string;
  affectedPeople: string;
  rescuedPeople: string;
  status: string;
}

export interface CCResource {
  id: string;
  name: string;
  available: number;
  total: number;
}

export interface CCTeam {
  id: string;
  name: string;
  members: number;
  active: number;
  role: string;
}

export interface CCStaff {
  id: string;
  name: string;
  role: string;
  team: string;
  status: 'active' | 'break';
  location: string;
}

export interface CommandCenterContent {
  kpis: CCKpi[];
  sosQueue: CCQueueItem[];
  activeIncidents: CCQueueItem[];
  recentActivity: CCActivity[];
  volunteerStats: CCVolunteerStat[];
  inventory: CCInventoryItem[];
  chart: { requested: CCChartRow[]; available: CCChartRow[] };
  incidents: CCIncident[];
  resources: CCResource[];
  teams: CCTeam[];
  staff: CCStaff[];
}

const en: CommandCenterContent = {
  kpis: [
    { id: 'sos', label: 'Active SOS', value: '24', trend: 'up', trendValue: '+3 this hour' },
    { id: 'reports', label: 'Incident Reports', value: '47', trend: 'down', trendValue: '-5 this hour' },
    { id: 'volunteers', label: 'Active Volunteers', value: '312', trend: 'up', trendValue: '+28 today' },
    { id: 'resources', label: 'Resources Available', value: '94%', trend: 'down', trendValue: '-3% capacity' },
    { id: 'shelter', label: 'Shelter Occupancy', value: '2,847', trend: 'up', trendValue: '+340 today' },
    { id: 'weather', label: 'Weather Status', value: 'Alert', trend: 'neutral', trendValue: 'Heavy rain 60mm/hr' },
  ],
  sosQueue: [
    {
      id: '1',
      type: 'sos',
      title: 'Medical Emergency - Critical',
      location: 'North District, Flood Zone A',
      severity: 'emergency',
      details: 'Family of 4 trapped in vehicle - Flash flooding. Elderly member with health conditions.',
      status: 'Dispatched',
    },
    {
      id: '2',
      type: 'sos',
      title: 'Rescue Request - Building Collapse',
      location: 'Central Avenue, Block 5',
      severity: 'emergency',
      details: 'Person trapped under debris - Commercial building. Multiple injuries reported.',
      status: 'En Route',
    },
    {
      id: '3',
      type: 'sos',
      title: 'Elderly Evacuation Needed',
      location: 'Riverside apartments',
      severity: 'warning',
      details: 'Elderly person unable to evacuate - Mobility issues. Need assistance immediately.',
      status: 'Pending',
    },
  ],
  activeIncidents: [
    {
      id: '1',
      type: 'incident',
      title: 'Flash Flooding Event',
      location: 'North District',
      severity: 'emergency',
      details: '45 properties affected, 8 people rescued',
      status: 'In Progress',
    },
    {
      id: '2',
      type: 'incident',
      title: 'Building Collapse',
      location: 'Downtown Core - Riverside Tower',
      severity: 'emergency',
      details: 'Partial structural failure on floors 3-5',
      status: 'Response Active',
    },
    {
      id: '3',
      type: 'incident',
      title: 'Utility Line Damage',
      location: 'Midtown Power Station',
      severity: 'warning',
      details: 'Major power outage affecting 50k residents',
      status: 'Monitoring',
    },
  ],
  recentActivity: [
    { time: '2:34 PM', message: 'SOS Signal received - North District' },
    { time: '2:28 PM', message: 'Shelter capacity updated - Central Community Center' },
    { time: '2:15 PM', message: 'Volunteer team deployed - Rescue Operations' },
    { time: '2:05 PM', message: 'Resource allocation updated - Medical supplies' },
    { time: '1:52 PM', message: 'New incident reported - Flooding Alert' },
  ],
  volunteerStats: [
    { id: 'rescue', role: 'Search & Rescue', count: 24, available: 18 },
    { id: 'medical', role: 'Medical Support', count: 16, available: 12 },
    { id: 'logistics', role: 'Logistics', count: 31, available: 28 },
    { id: 'comms', role: 'Communications', count: 9, available: 8 },
  ],
  inventory: [
    { id: 'medical', name: 'Medical Supplies', count: 94, unit: 'kits' },
    { id: 'food', name: 'Food Packages', count: 340, unit: 'units' },
    { id: 'water', name: 'Water Bottles', count: 847, unit: 'bottles' },
    { id: 'rescue', name: 'Rescue Equipment', count: 28, unit: 'sets' },
    { id: 'tents', name: 'Shelter Tents', count: 12, unit: 'tents' },
    { id: 'comms', name: 'Communication Devices', count: 156, unit: 'units' },
  ],
  chart: {
    requested: [
      { area: 'North District', medical: 45, food: 32, water: 58, shelter: 28 },
      { area: 'Downtown', medical: 38, food: 41, water: 45, shelter: 22 },
      { area: 'Riverside', medical: 52, food: 35, water: 48, shelter: 35 },
      { area: 'Midtown', medical: 28, food: 39, water: 40, shelter: 18 },
      { area: 'West Zone', medical: 35, food: 28, water: 42, shelter: 24 },
    ],
    available: [
      { area: 'North District', medical: 12, food: 28, water: 18, shelter: 8 },
      { area: 'Downtown', medical: 22, food: 15, water: 25, shelter: 14 },
      { area: 'Riverside', medical: 8, food: 20, water: 12, shelter: 6 },
      { area: 'Midtown', medical: 18, food: 32, water: 28, shelter: 16 },
      { area: 'West Zone', medical: 15, food: 25, water: 20, shelter: 12 },
    ],
  },
  incidents: [
    {
      id: '1',
      title: 'Flash Flooding Event',
      location: 'North District',
      severity: 'emergency',
      reported: '2:34 PM',
      affectedPeople: '45',
      rescuedPeople: '8',
      status: 'In Progress',
    },
    {
      id: '2',
      title: 'Building Collapse',
      location: 'Downtown Core - Riverside Tower',
      severity: 'emergency',
      reported: '1:12 PM',
      affectedPeople: '120',
      rescuedPeople: '32',
      status: 'Response Active',
    },
    {
      id: '3',
      title: 'Utility Line Damage',
      location: 'Midtown Power Station',
      severity: 'warning',
      reported: '12:45 PM',
      affectedPeople: '50000',
      rescuedPeople: '0',
      status: 'Monitoring',
    },
  ],
  resources: [
    { id: 'vehicles', name: 'Emergency Vehicles', available: 24, total: 35 },
    { id: 'personnel', name: 'Medical Personnel', available: 42, total: 58 },
    { id: 'supplies', name: 'Medical Supplies', available: 340, total: 400 },
    { id: 'shelter', name: 'Shelter Capacity', available: 1240, total: 2000 },
  ],
  teams: [
    { id: 'rescue', name: 'Search & Rescue', members: 24, active: 18, role: 'Field Operations' },
    { id: 'medical', name: 'Medical Support', members: 16, active: 12, role: 'Healthcare' },
    { id: 'logistics', name: 'Logistics', members: 31, active: 28, role: 'Supply Chain' },
    { id: 'comms', name: 'Communications', members: 9, active: 8, role: 'Coordination' },
  ],
  staff: [
    {
      id: '1',
      name: 'James Martinez',
      role: 'Field Commander',
      team: 'Search & Rescue',
      status: 'active',
      location: 'North District',
    },
    {
      id: '2',
      name: 'Sarah Chen',
      role: 'Medical Coordinator',
      team: 'Medical Support',
      status: 'active',
      location: 'Central Hospital',
    },
    {
      id: '3',
      name: 'David Brown',
      role: 'Logistics Manager',
      team: 'Logistics',
      status: 'break',
      location: 'Main Warehouse',
    },
    {
      id: '4',
      name: 'Emily Wilson',
      role: 'Communications Officer',
      team: 'Communications',
      status: 'active',
      location: 'Command Center',
    },
  ],
};

const hi: CommandCenterContent = {
  kpis: [
    { id: 'sos', label: 'सक्रिय एसओएस', value: '24', trend: 'up', trendValue: 'इस घंटे +3' },
    { id: 'reports', label: 'घटना रिपोर्ट', value: '47', trend: 'down', trendValue: 'इस घंटे -5' },
    { id: 'volunteers', label: 'सक्रिय स्वयंसेवक', value: '312', trend: 'up', trendValue: 'आज +28' },
    { id: 'resources', label: 'उपलब्ध संसाधन', value: '94%', trend: 'down', trendValue: '-3% क्षमता' },
    { id: 'shelter', label: 'आश्रय अधिभोग', value: '2,847', trend: 'up', trendValue: 'आज +340' },
    { id: 'weather', label: 'मौसम स्थिति', value: 'चेतावनी', trend: 'neutral', trendValue: 'भारी वर्षा 60 मिमी/घंटा' },
  ],
  sosQueue: [
    {
      id: '1',
      type: 'sos',
      title: 'चिकित्सा आपातकाल - गंभीर',
      location: 'उत्तरी जिला, बाढ़ क्षेत्र ए',
      severity: 'emergency',
      details: '4 लोगों का परिवार वाहन में फंसा - अचानक बाढ़। बुजुर्ग सदस्य स्वास्थ्य समस्याओं के साथ।',
      status: 'भेजा गया',
    },
    {
      id: '2',
      type: 'sos',
      title: 'बचाव अनुरोध - भवन का ढहना',
      location: 'सेंट्रल एवेन्यू, ब्लॉक 5',
      severity: 'emergency',
      details: 'व्यक्ति मलबे के नीचे फंसा - वाणिज्यिक भवन। कई चोटों की सूचना।',
      status: 'रास्ते में',
    },
    {
      id: '3',
      type: 'sos',
      title: 'बुजुर्ग निकासी आवश्यक',
      location: 'रिवरसाइड अपार्टमेंट',
      severity: 'warning',
      details: 'बुजुर्ग व्यक्ति निकलने में असमर्थ - गतिशीलता समस्याएं। तुरंत सहायता की आवश्यकता।',
      status: 'लंबित',
    },
  ],
  activeIncidents: [
    {
      id: '1',
      type: 'incident',
      title: 'अचानक बाढ़ की घटना',
      location: 'उत्तरी जिला',
      severity: 'emergency',
      details: '45 संपत्तियां प्रभावित, 8 लोग बचाए गए',
      status: 'प्रगति पर',
    },
    {
      id: '2',
      type: 'incident',
      title: 'भवन का ढहना',
      location: 'डाउनटाउन कोर - रिवरसाइड टावर',
      severity: 'emergency',
      details: '3-5 मंजिलों पर आंशिक संरचनात्मक विफलता',
      status: 'प्रतिक्रिया सक्रिय',
    },
    {
      id: '3',
      type: 'incident',
      title: 'बिजली लाइन क्षति',
      location: 'मिडटाउन पावर स्टेशन',
      severity: 'warning',
      details: '50 हजार निवासियों को प्रभावित करने वाली बड़ी बिजली कटौती',
      status: 'निगरानी',
    },
  ],
  recentActivity: [
    { time: '2:34 PM', message: 'एसओएस संकेत प्राप्त - उत्तरी जिला' },
    { time: '2:28 PM', message: 'आश्रय क्षमता अपडेट - सेंट्रल कम्युनिटी सेंटर' },
    { time: '2:15 PM', message: 'स्वयंसेवक टीम तैनात - बचाव कार्य' },
    { time: '2:05 PM', message: 'संसाधन आवंटन अपडेट - चिकित्सा आपूर्ति' },
    { time: '1:52 PM', message: 'नई घटना रिपोर्ट - बाढ़ चेतावनी' },
  ],
  volunteerStats: [
    { id: 'rescue', role: 'खोज और बचाव', count: 24, available: 18 },
    { id: 'medical', role: 'चिकित्सा सहायता', count: 16, available: 12 },
    { id: 'logistics', role: 'रसद', count: 31, available: 28 },
    { id: 'comms', role: 'संचार', count: 9, available: 8 },
  ],
  inventory: [
    { id: 'medical', name: 'चिकित्सा आपूर्ति', count: 94, unit: 'किट' },
    { id: 'food', name: 'भोजन पैकेज', count: 340, unit: 'इकाई' },
    { id: 'water', name: 'पानी की बोतलें', count: 847, unit: 'बोतलें' },
    { id: 'rescue', name: 'बचाव उपकरण', count: 28, unit: 'सेट' },
    { id: 'tents', name: 'आश्रय तंबू', count: 12, unit: 'तंबू' },
    { id: 'comms', name: 'संचार उपकरण', count: 156, unit: 'इकाई' },
  ],
  chart: {
    requested: [
      { area: 'उत्तरी जिला', medical: 45, food: 32, water: 58, shelter: 28 },
      { area: 'डाउनटाउन', medical: 38, food: 41, water: 45, shelter: 22 },
      { area: 'रिवरसाइड', medical: 52, food: 35, water: 48, shelter: 35 },
      { area: 'मिडटाउन', medical: 28, food: 39, water: 40, shelter: 18 },
      { area: 'वेस्ट ज़ोन', medical: 35, food: 28, water: 42, shelter: 24 },
    ],
    available: [
      { area: 'उत्तरी जिला', medical: 12, food: 28, water: 18, shelter: 8 },
      { area: 'डाउनटाउन', medical: 22, food: 15, water: 25, shelter: 14 },
      { area: 'रिवरसाइड', medical: 8, food: 20, water: 12, shelter: 6 },
      { area: 'मिडटाउन', medical: 18, food: 32, water: 28, shelter: 16 },
      { area: 'वेस्ट ज़ोन', medical: 15, food: 25, water: 20, shelter: 12 },
    ],
  },
  incidents: [
    {
      id: '1',
      title: 'अचानक बाढ़ की घटना',
      location: 'उत्तरी जिला',
      severity: 'emergency',
      reported: '2:34 PM',
      affectedPeople: '45',
      rescuedPeople: '8',
      status: 'प्रगति पर',
    },
    {
      id: '2',
      title: 'भवन का ढहना',
      location: 'डाउनटाउन कोर - रिवरसाइड टावर',
      severity: 'emergency',
      reported: '1:12 PM',
      affectedPeople: '120',
      rescuedPeople: '32',
      status: 'प्रतिक्रिया सक्रिय',
    },
    {
      id: '3',
      title: 'बिजली लाइन क्षति',
      location: 'मिडटाउन पावर स्टेशन',
      severity: 'warning',
      reported: '12:45 PM',
      affectedPeople: '50000',
      rescuedPeople: '0',
      status: 'निगरानी',
    },
  ],
  resources: [
    { id: 'vehicles', name: 'आपातकालीन वाहन', available: 24, total: 35 },
    { id: 'personnel', name: 'चिकित्सा कर्मी', available: 42, total: 58 },
    { id: 'supplies', name: 'चिकित्सा आपूर्ति', available: 340, total: 400 },
    { id: 'shelter', name: 'आश्रय क्षमता', available: 1240, total: 2000 },
  ],
  teams: [
    { id: 'rescue', name: 'खोज और बचाव', members: 24, active: 18, role: 'क्षेत्र संचालन' },
    { id: 'medical', name: 'चिकित्सा सहायता', members: 16, active: 12, role: 'स्वास्थ्य सेवा' },
    { id: 'logistics', name: 'रसद', members: 31, active: 28, role: 'आपूर्ति श्रृंखला' },
    { id: 'comms', name: 'संचार', members: 9, active: 8, role: 'समन्वय' },
  ],
  staff: [
    {
      id: '1',
      name: 'जेम्स मार्टिनेज़',
      role: 'फील्ड कमांडर',
      team: 'खोज और बचाव',
      status: 'active',
      location: 'उत्तरी जिला',
    },
    {
      id: '2',
      name: 'सारा चेन',
      role: 'चिकित्सा समन्वयक',
      team: 'चिकित्सा सहायता',
      status: 'active',
      location: 'सेंट्रल अस्पताल',
    },
    {
      id: '3',
      name: 'डेविड ब्राउन',
      role: 'रसद प्रबंधक',
      team: 'रसद',
      status: 'break',
      location: 'मुख्य गोदाम',
    },
    {
      id: '4',
      name: 'एमिली विल्सन',
      role: 'संचार अधिकारी',
      team: 'संचार',
      status: 'active',
      location: 'कमांड सेंटर',
    },
  ],
};

export const commandCenterContent: Record<Locale, CommandCenterContent> = { en, hi };
