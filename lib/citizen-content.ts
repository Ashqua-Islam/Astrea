import type { Locale } from './translations';

// Structured / mock content for the Citizen App, provided in every supported
// language. Pages read `citizenContent[locale]` and map string IDs to icons so
// that no user-facing English remains visible when another language is active.

export interface AlertItem {
  id: number;
  severity: 'emergency' | 'warning' | 'info';
  title: string;
  description: string;
  location: string;
  timestamp: string;
  read: boolean;
}

export interface MapIncident {
  id: string;
  name: string;
  location: string;
  severity: 'emergency' | 'warning';
}

export interface MapShelter {
  id: string;
  name: string;
  distance: string;
  capacity: string;
}

export interface UpdateWeather {
  id: number;
  title: string;
  description: string;
  time: string;
}

export interface UpdateAnnouncement {
  id: number;
  title: string;
  description: string;
  source: string;
  time: string;
}

export interface UpdateNews {
  id: number;
  image: string;
  title: string;
  description: string;
  time: string;
}

export interface ToolkitCategory {
  id: string;
  label: string;
}

export interface ToolkitArticle {
  title: string;
  description: string;
  tips: string[];
}

export interface GoBagItem {
  key: string;
  label: string;
  icon: string;
}

export interface VolunteerOption {
  id: string;
  label: string;
}

export interface ShelterItem {
  id: string;
  name: string;
  location: string;
  distance: string;
  capacity: string;
  currentCapacity: number;
  maxCapacity: number;
  status: 'open' | 'full';
  phone: string;
  amenities: string[];
}

export interface CitizenContent {
  alerts: AlertItem[];
  mapIncidents: MapIncident[];
  mapShelters: MapShelter[];
  updates: {
    weather: UpdateWeather[];
    announcements: UpdateAnnouncement[];
    news: UpdateNews[];
  };
  toolkit: {
    categories: ToolkitCategory[];
    articles: Record<string, ToolkitArticle[]>;
    goBag: GoBagItem[];
  };
  volunteer: {
    skills: VolunteerOption[];
    languages: string[];
    resources: VolunteerOption[];
  };
  shelters: ShelterItem[];
}

const en: CitizenContent = {
  alerts: [
    {
      id: 1,
      severity: 'emergency',
      title: 'Immediate Evacuation Order',
      description:
        'Flash flooding detected in North District. All residents must evacuate immediately.',
      location: 'North District',
      timestamp: '2 minutes ago',
      read: false,
    },
    {
      id: 2,
      severity: 'warning',
      title: 'Infrastructure Damage',
      description:
        'Multiple utility lines damaged in Downtown Core. Power outages expected for 4-6 hours.',
      location: 'Downtown Core',
      timestamp: '15 minutes ago',
      read: false,
    },
    {
      id: 3,
      severity: 'info',
      title: 'Shelter Opening',
      description:
        'Central Community Center is now accepting evacuees with capacity of 500 people.',
      location: 'Community Center',
      timestamp: '28 minutes ago',
      read: true,
    },
    {
      id: 4,
      severity: 'warning',
      title: 'Road Closure',
      description:
        'Main Street and 5th Avenue are closed due to flooding. Use alternative routes.',
      location: 'Downtown',
      timestamp: '45 minutes ago',
      read: true,
    },
    {
      id: 5,
      severity: 'info',
      title: 'Medical Assistance Available',
      description:
        'Red Cross field hospital established at Central Park. Free medical services available.',
      location: 'Central Park',
      timestamp: '1 hour ago',
      read: true,
    },
  ],
  mapIncidents: [
    { id: '1', name: 'Flash Flooding', location: 'North District', severity: 'emergency' },
    { id: '2', name: 'Building Damage', location: 'Downtown', severity: 'warning' },
  ],
  mapShelters: [
    { id: '1', name: 'Central Community Center', distance: '0.8 km', capacity: '340/500' },
    { id: '2', name: 'Central Park Pavilion', distance: '1.2 km', capacity: '215/300' },
  ],
  updates: {
    weather: [
      {
        id: 1,
        title: 'Heavy Rainfall Alert',
        description: 'Expect 50-80mm rainfall in the next 6 hours. Wind speeds up to 40 km/h.',
        time: '2 hours ago',
      },
      {
        id: 2,
        title: 'Temperature Drop',
        description: 'Temperature expected to drop to 12°C by evening. Stay warm.',
        time: '4 hours ago',
      },
    ],
    announcements: [
      {
        id: 1,
        title: 'Evacuation Centers Opened',
        description:
          'Relief operations at 5 locations across the city. Free meals and shelter available.',
        source: 'District Administration',
        time: '1 hour ago',
      },
      {
        id: 2,
        title: 'Road Closures',
        description:
          'North Highway closed for repairs. Use alternate routes. Expected reopening: tomorrow 10 AM.',
        source: 'Police Department',
        time: '3 hours ago',
      },
      {
        id: 3,
        title: 'Medical Camp Started',
        description:
          'Free medical camps operational at 3 community centers. Pediatricians available.',
        source: 'Health Department',
        time: '5 hours ago',
      },
    ],
    news: [
      {
        id: 1,
        image: '📰',
        title: 'Relief Operations Enter Day 3',
        description: 'Over 5000 people rescued so far. More teams deployed to remote areas.',
        time: '1 hour ago',
      },
      {
        id: 2,
        image: '🌍',
        title: 'NGOs Join Emergency Response',
        description:
          'International NGOs coordinate with local authorities for rescue and rehabilitation.',
        time: '3 hours ago',
      },
      {
        id: 3,
        image: '🏗️',
        title: 'Infrastructure Assessment Underway',
        description:
          'Authorities assess damage to roads, bridges, and utilities. Restoration timeline to be announced.',
        time: '5 hours ago',
      },
    ],
  },
  toolkit: {
    categories: [
      { id: 'flood', label: 'Flood' },
      { id: 'fire', label: 'Fire' },
      { id: 'earthquake', label: 'Earthquake' },
      { id: 'cyclone', label: 'Cyclone' },
      { id: 'landslide', label: 'Landslide' },
      { id: 'collapse', label: 'Building Collapse' },
      { id: 'accident', label: 'Road Accident' },
      { id: 'medical', label: 'Medical Emergency' },
    ],
    articles: {
      flood: [
        {
          title: 'During the Flood',
          description: 'Move to higher ground immediately. Avoid walking in flood water.',
          tips: ['Stay indoors if possible', 'Keep away from power lines', 'Do not drive through flooded areas'],
        },
        {
          title: 'After the Flood',
          description: 'Wait for safety confirmation before returning. Clean and sanitize.',
          tips: ['Check for structural damage', 'Boil water before drinking', 'Dispose of contaminated food'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Police: 100', 'Ambulance: 102', 'Disaster Helpline: 1070'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Locations to evacuate to',
          tips: ['Central Community Center (0.8 km)', 'Central Park Pavilion (1.2 km)', 'City Hospital (1.5 km)'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Pack these essentials',
          tips: ['Water bottles (1L per person)', 'First aid kit', 'Flashlight and batteries', 'Important documents', 'Phone charger'],
        },
      ],
      fire: [
        {
          title: 'During the Fire',
          description: 'Evacuate immediately. Alert others. Do not use elevators.',
          tips: ['Use stairs only', 'Stay low to avoid smoke', 'Close doors behind you'],
        },
        {
          title: 'After the Fire',
          description: 'Do not re-enter until authorities confirm safety.',
          tips: ['Check for gas leaks', 'Wear protective gear', 'Document damage'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Fire Department: 101', 'Police: 100', 'Ambulance: 102'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Assembly points for evacuation',
          tips: ['Open Ground near City Park', 'Community Center (2 km)', 'Stadium (3 km)'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Essential items for fire evacuation',
          tips: ['Breathing mask', 'Wet cloth', 'Medications', 'Important documents', 'Emergency supplies'],
        },
      ],
      earthquake: [
        {
          title: 'During the Earthquake',
          description: 'Take cover immediately. Drop, Cover, and Hold On.',
          tips: ['Drop to hands and knees', 'Cover your head and neck', 'Hold on until shaking stops'],
        },
        {
          title: 'After the Earthquake',
          description: 'Assess injuries. Avoid aftershocks. Leave if building is damaged.',
          tips: ['Check for injuries', 'Exit building carefully', 'Be prepared for aftershocks'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Emergency: 911', 'Police: 100', 'Disaster Helpline: 1070'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Evacuation centers',
          tips: ['Open grounds around city', 'Community centers', 'Schools and colleges'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Earthquake survival kit',
          tips: ['Water and food', 'First aid supplies', 'Sturdy shoes', 'Flashlight', 'Important documents'],
        },
      ],
      cyclone: [
        {
          title: 'During the Cyclone',
          description: 'Stay indoors. Secure loose objects. Avoid windows.',
          tips: ['Seek shelter immediately', 'Stay away from windows', 'Secure outdoor items'],
        },
        {
          title: 'After the Cyclone',
          description: 'Wait for all-clear signal. Check for hazards.',
          tips: ['Do not go out unnecessarily', 'Avoid damaged areas', 'Report injuries to authorities'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Disaster Helpline: 1070', 'Police: 100', 'Ambulance: 102'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Designated shelters',
          tips: ['Community centers', 'Government schools', 'Relief camps'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Cyclone survival essentials',
          tips: ['Non-perishable food', 'Fresh water', 'Medicines', 'Identification documents', 'Battery-powered radio'],
        },
      ],
      landslide: [
        {
          title: 'During the Landslide',
          description: 'Move away from slope. Move upslope if possible.',
          tips: ['Run perpendicular to slope', 'Move uphill', 'Avoid valley bottoms'],
        },
        {
          title: 'After the Landslide',
          description: 'Wait for assessment. Check for secondary slides.',
          tips: ['Do not disturb area', 'Report to authorities', 'Avoid affected zones'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Police: 100', 'Ambulance: 102', 'Disaster Helpline: 1070'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Safe evacuation locations',
          tips: ['Community centers', 'Schools in stable areas', 'Government offices'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Landslide emergency kit',
          tips: ['Water bottles', 'Rope and harness', 'First aid kit', 'Important papers', 'Communication device'],
        },
      ],
      collapse: [
        {
          title: 'During the Collapse',
          description: 'Do not use elevators. Evacuate using stairs.',
          tips: ['Move away quickly', 'Use stairs only', 'Do not use elevators'],
        },
        {
          title: 'After the Collapse',
          description: 'Do not re-enter. Wait for structural assessment.',
          tips: ['Await official clearance', 'Report location of trapped people', 'Cooperate with rescue teams'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Fire: 101', 'Police: 100', 'Ambulance: 102'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Assembly areas',
          tips: ['Open grounds', 'Community centers', 'Relief camps'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Collapse evacuation kit',
          tips: ['Important documents', 'Medications', 'Phone charger', 'Flashlight', 'First aid supplies'],
        },
      ],
      accident: [
        {
          title: 'During the Accident',
          description: 'Call emergency services immediately. Ensure your safety first.',
          tips: ['Move to safe location', 'Call 102 for ambulance', 'Call 100 for police'],
        },
        {
          title: 'After the Accident',
          description: 'Provide assistance to others. Wait for authorities.',
          tips: ['Stay at scene', 'Provide first aid if trained', 'Collect witness information'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Ambulance: 102', 'Police: 100', 'Fire: 101'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Nearest hospitals',
          tips: ['City Hospital (1.5 km)', 'District Hospital (3 km)', 'Private Clinics (0.5 km)'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Road accident kit',
          tips: ['First aid box', 'Safety vests', 'Flashlight', 'Insurance documents', 'Emergency contact list'],
        },
      ],
      medical: [
        {
          title: 'During the Emergency',
          description: 'Call 102 for ambulance. Provide basic first aid if trained.',
          tips: ['Call emergency immediately', 'Do not move patient', 'Provide information clearly'],
        },
        {
          title: 'After the Emergency',
          description: 'Follow medical advice. Keep records of treatment.',
          tips: ['Follow doctor instructions', 'Take prescribed medicines', 'Attend follow-up appointments'],
        },
        {
          title: 'Emergency Contacts',
          description: 'Important numbers to keep handy',
          tips: ['Ambulance: 102', 'Hospital: XXX-XXXX', 'Doctor: XXX-XXXX'],
        },
        {
          title: 'Nearby Safe Spaces',
          description: 'Nearby medical facilities',
          tips: ['City Hospital (1.5 km)', 'Health Center (0.5 km)', 'Doctor Clinic (1 km)'],
        },
        {
          title: 'Emergency Bag Checklist',
          description: 'Medical emergency kit',
          tips: ['First aid supplies', 'Medications', 'Medical records', 'Insurance card', 'Emergency contact list'],
        },
      ],
    },
    goBag: [
      { key: 'water', label: 'Water & Hydration (2L bottles)', icon: '💧' },
      { key: 'food', label: 'Non-perishable Food (energy bars, nuts)', icon: '🍫' },
      { key: 'medications', label: 'Essential Medications & Prescriptions', icon: '💊' },
      { key: 'documents', label: 'Important Documents (ID, insurance)', icon: '📄' },
      { key: 'flashlight', label: 'Flashlight with Extra Batteries', icon: '🔦' },
      { key: 'firstAid', label: 'First Aid Kit', icon: '🩹' },
      { key: 'clothes', label: 'Change of Clothes & Sturdy Shoes', icon: '👕' },
      { key: 'phone', label: 'Phone Charger & Power Bank', icon: '🔋' },
    ],
  },
  volunteer: {
    skills: [
      { id: 'medical', label: 'Medical Support' },
      { id: 'rescue', label: 'Search & Rescue' },
      { id: 'swimming', label: 'Swimming' },
      { id: 'transportation', label: 'Transportation' },
      { id: 'distribution', label: 'Resource Distribution' },
      { id: 'logistics', label: 'Logistics & Coordination' },
      { id: 'electrical', label: 'Electrical Repair' },
      { id: 'mechanical', label: 'Mechanical Repair' },
      { id: 'cooking', label: 'Cooking' },
      { id: 'childcare', label: 'Child Care' },
      { id: 'elderly', label: 'Elderly Assistance' },
      { id: 'animal', label: 'Animal Rescue' },
      { id: 'psychological', label: 'Psychological Support' },
      { id: 'general', label: 'General Volunteer' },
    ],
    languages: [
      'English',
      'हिन्दी (Hindi)',
      'বাংলা (Bengali)',
      'తెలుగు (Telugu)',
      'मराठी (Marathi)',
      'தமிழ் (Tamil)',
      'ગુજરાતી (Gujarati)',
      'ಕನ್ನಡ (Kannada)',
      'മലയാളം (Malayalam)',
      'ਪੰਜਾਬੀ (Punjabi)',
      'اُردُو (Urdu)',
      'Odia',
      'Assamese',
      'Konkani',
      'Kashmiri',
      'Manipuri',
      'Nepali',
      'Sanskrit',
      'Other',
    ],
    resources: [
      { id: 'food', label: 'Food' },
      { id: 'water', label: 'Water' },
      { id: 'medicines', label: 'Medicines' },
      { id: 'blankets', label: 'Blankets' },
      { id: 'shelter', label: 'Shelter Space' },
      { id: 'generator', label: 'Generator' },
      { id: 'powerbank', label: 'Power Bank' },
      { id: 'torch', label: 'Torch' },
      { id: 'lifejacket', label: 'Life Jacket' },
      { id: 'rescuetools', label: 'Rescue Tools' },
    ],
  },
  shelters: [
    {
      id: '1',
      name: 'Central Community Center',
      location: '123 Main St, Downtown',
      distance: '0.8 km',
      capacity: '340/500',
      currentCapacity: 340,
      maxCapacity: 500,
      status: 'open',
      phone: '+1-555-0101',
      amenities: ['Beds', 'Food', 'Medical'],
    },
    {
      id: '2',
      name: 'Central Park Pavilion',
      location: 'Central Park, North Section',
      distance: '1.2 km',
      capacity: '215/300',
      currentCapacity: 215,
      maxCapacity: 300,
      status: 'open',
      phone: '+1-555-0102',
      amenities: ['Beds', 'Water', 'Security'],
    },
    {
      id: '3',
      name: 'High School Gymnasium',
      location: '456 Education Ave, East Side',
      distance: '1.8 km',
      capacity: '290/400',
      currentCapacity: 290,
      maxCapacity: 400,
      status: 'open',
      phone: '+1-555-0103',
      amenities: ['Beds', 'Food', 'Sports Facility'],
    },
    {
      id: '4',
      name: 'Convention Center',
      location: '789 Conference Blvd, Downtown',
      distance: '2.1 km',
      capacity: '485/500',
      currentCapacity: 485,
      maxCapacity: 500,
      status: 'full',
      phone: '+1-555-0104',
      amenities: ['Beds', 'Food', 'Medical', 'WiFi'],
    },
    {
      id: '5',
      name: 'Church Assembly Hall',
      location: '321 Faith Rd, West District',
      distance: '2.5 km',
      capacity: '120/200',
      currentCapacity: 120,
      maxCapacity: 200,
      status: 'open',
      phone: '+1-555-0105',
      amenities: ['Beds', 'Prayer Spaces'],
    },
  ],
};

const hi: CitizenContent = {
  alerts: [
    {
      id: 1,
      severity: 'emergency',
      title: 'तत्काल निकासी आदेश',
      description:
        'उत्तरी जिले में अचानक बाढ़ का पता चला है। सभी निवासी तुरंत निकल जाएं।',
      location: 'उत्तरी जिला',
      timestamp: '2 मिनट पहले',
      read: false,
    },
    {
      id: 2,
      severity: 'warning',
      title: 'बुनियादी ढांचे को नुकसान',
      description:
        'डाउनटाउन कोर में कई बिजली लाइनें क्षतिग्रस्त। 4-6 घंटे तक बिजली कटौती की संभावना।',
      location: 'डाउनटाउन कोर',
      timestamp: '15 मिनट पहले',
      read: false,
    },
    {
      id: 3,
      severity: 'info',
      title: 'आश्रय खुला',
      description:
        'सेंट्रल कम्युनिटी सेंटर अब 500 लोगों की क्षमता के साथ विस्थापितों को स्वीकार कर रहा है।',
      location: 'कम्युनिटी सेंटर',
      timestamp: '28 मिनट पहले',
      read: true,
    },
    {
      id: 4,
      severity: 'warning',
      title: 'सड़क बंद',
      description:
        'बाढ़ के कारण मेन स्ट्रीट और 5वीं एवेन्यू बंद हैं। वैकल्पिक मार्गों का उपयोग करें।',
      location: 'डाउनटाउन',
      timestamp: '45 मिनट पहले',
      read: true,
    },
    {
      id: 5,
      severity: 'info',
      title: 'चिकित्सा सहायता उपलब्ध',
      description:
        'सेंट्रल पार्क में रेड क्रॉस फील्ड अस्पताल स्थापित। निःशुल्क चिकित्सा सेवाएं उपलब्ध।',
      location: 'सेंट्रल पार्क',
      timestamp: '1 घंटा पहले',
      read: true,
    },
  ],
  mapIncidents: [
    { id: '1', name: 'अचानक बाढ़', location: 'उत्तरी जिला', severity: 'emergency' },
    { id: '2', name: 'भवन क्षति', location: 'डाउनटाउन', severity: 'warning' },
  ],
  mapShelters: [
    { id: '1', name: 'सेंट्रल कम्युनिटी सेंटर', distance: '0.8 किमी', capacity: '340/500' },
    { id: '2', name: 'सेंट्रल पार्क पवेलियन', distance: '1.2 किमी', capacity: '215/300' },
  ],
  updates: {
    weather: [
      {
        id: 1,
        title: 'भारी वर्षा की चेतावनी',
        description: 'अगले 6 घंटों में 50-80 मिमी वर्षा की संभावना। हवा की गति 40 किमी/घंटा तक।',
        time: '2 घंटे पहले',
      },
      {
        id: 2,
        title: 'तापमान में गिरावट',
        description: 'शाम तक तापमान 12°C तक गिरने की संभावना। गर्म रहें।',
        time: '4 घंटे पहले',
      },
    ],
    announcements: [
      {
        id: 1,
        title: 'निकासी केंद्र खोले गए',
        description:
          'शहर भर में 5 स्थानों पर राहत कार्य। निःशुल्क भोजन और आश्रय उपलब्ध।',
        source: 'जिला प्रशासन',
        time: '1 घंटा पहले',
      },
      {
        id: 2,
        title: 'सड़क बंद',
        description:
          'मरम्मत के लिए नॉर्थ हाईवे बंद। वैकल्पिक मार्गों का उपयोग करें। पुनः खुलने की संभावना: कल सुबह 10 बजे।',
        source: 'पुलिस विभाग',
        time: '3 घंटे पहले',
      },
      {
        id: 3,
        title: 'चिकित्सा शिविर शुरू',
        description:
          '3 सामुदायिक केंद्रों पर निःशुल्क चिकित्सा शिविर संचालित। बाल रोग विशेषज्ञ उपलब्ध।',
        source: 'स्वास्थ्य विभाग',
        time: '5 घंटे पहले',
      },
    ],
    news: [
      {
        id: 1,
        image: '📰',
        title: 'राहत कार्य तीसरे दिन में प्रवेश',
        description: 'अब तक 5000 से अधिक लोगों को बचाया गया। दूरदराज के क्षेत्रों में और टीमें तैनात।',
        time: '1 घंटा पहले',
      },
      {
        id: 2,
        image: '🌍',
        title: 'एनजीओ आपातकालीन प्रतिक्रिया में शामिल',
        description:
          'अंतरराष्ट्रीय एनजीओ बचाव और पुनर्वास के लिए स्थानीय अधिकारियों के साथ समन्वय कर रहे हैं।',
        time: '3 घंटे पहले',
      },
      {
        id: 3,
        image: '🏗️',
        title: 'बुनियादी ढांचे का आकलन जारी',
        description:
          'अधिकारी सड़कों, पुलों और सुविधाओं को हुए नुकसान का आकलन कर रहे हैं। बहाली की समय-सीमा की घोषणा की जाएगी।',
        time: '5 घंटे पहले',
      },
    ],
  },
  toolkit: {
    categories: [
      { id: 'flood', label: 'बाढ़' },
      { id: 'fire', label: 'आग' },
      { id: 'earthquake', label: 'भूकंप' },
      { id: 'cyclone', label: 'चक्रवात' },
      { id: 'landslide', label: 'भूस्खलन' },
      { id: 'collapse', label: 'भवन का ढहना' },
      { id: 'accident', label: 'सड़क दुर्घटना' },
      { id: 'medical', label: 'चिकित्सा आपातकाल' },
    ],
    articles: {
      flood: [
        {
          title: 'बाढ़ के दौरान',
          description: 'तुरंत ऊंची जगह पर जाएं। बाढ़ के पानी में चलने से बचें।',
          tips: ['यदि संभव हो तो घर के अंदर रहें', 'बिजली की लाइनों से दूर रहें', 'बाढ़ वाले क्षेत्रों से वाहन न चलाएं'],
        },
        {
          title: 'बाढ़ के बाद',
          description: 'लौटने से पहले सुरक्षा की पुष्टि की प्रतीक्षा करें। सफाई और स्वच्छता करें।',
          tips: ['संरचनात्मक क्षति की जांच करें', 'पीने से पहले पानी उबालें', 'दूषित भोजन को फेंक दें'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['पुलिस: 100', 'एम्बुलेंस: 102', 'आपदा हेल्पलाइन: 1070'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'निकासी के लिए स्थान',
          tips: ['सेंट्रल कम्युनिटी सेंटर (0.8 किमी)', 'सेंट्रल पार्क पवेलियन (1.2 किमी)', 'सिटी अस्पताल (1.5 किमी)'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'ये आवश्यक वस्तुएं पैक करें',
          tips: ['पानी की बोतलें (प्रति व्यक्ति 1 लीटर)', 'प्राथमिक चिकित्सा किट', 'टॉर्च और बैटरी', 'महत्वपूर्ण दस्तावेज', 'फ़ोन चार्जर'],
        },
      ],
      fire: [
        {
          title: 'आग के दौरान',
          description: 'तुरंत निकल जाएं। दूसरों को सचेत करें। लिफ्ट का उपयोग न करें।',
          tips: ['केवल सीढ़ियों का उपयोग करें', 'धुएं से बचने के लिए नीचे रहें', 'अपने पीछे दरवाजे बंद करें'],
        },
        {
          title: 'आग के बाद',
          description: 'अधिकारियों द्वारा सुरक्षा की पुष्टि तक दोबारा प्रवेश न करें।',
          tips: ['गैस रिसाव की जांच करें', 'सुरक्षात्मक गियर पहनें', 'नुकसान का दस्तावेजीकरण करें'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['अग्निशमन विभाग: 101', 'पुलिस: 100', 'एम्बुलेंस: 102'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'निकासी के लिए एकत्रीकरण स्थल',
          tips: ['सिटी पार्क के पास खुला मैदान', 'कम्युनिटी सेंटर (2 किमी)', 'स्टेडियम (3 किमी)'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'आग से निकासी के लिए आवश्यक वस्तुएं',
          tips: ['श्वास मास्क', 'गीला कपड़ा', 'दवाइयां', 'महत्वपूर्ण दस्तावेज', 'आपातकालीन आपूर्ति'],
        },
      ],
      earthquake: [
        {
          title: 'भूकंप के दौरान',
          description: 'तुरंत सुरक्षित स्थान लें। झुकें, ढकें और पकड़ें।',
          tips: ['हाथों और घुटनों के बल झुकें', 'अपने सिर और गर्दन को ढकें', 'झटके रुकने तक पकड़े रहें'],
        },
        {
          title: 'भूकंप के बाद',
          description: 'चोटों का आकलन करें। झटकों से बचें। यदि भवन क्षतिग्रस्त है तो बाहर निकलें।',
          tips: ['चोटों की जांच करें', 'सावधानी से भवन से बाहर निकलें', 'झटकों के लिए तैयार रहें'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['आपातकाल: 911', 'पुलिस: 100', 'आपदा हेल्पलाइन: 1070'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'निकासी केंद्र',
          tips: ['शहर के आसपास खुले मैदान', 'सामुदायिक केंद्र', 'स्कूल और कॉलेज'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'भूकंप उत्तरजीविता किट',
          tips: ['पानी और भोजन', 'प्राथमिक चिकित्सा आपूर्ति', 'मजबूत जूते', 'टॉर्च', 'महत्वपूर्ण दस्तावेज'],
        },
      ],
      cyclone: [
        {
          title: 'चक्रवात के दौरान',
          description: 'घर के अंदर रहें। ढीली वस्तुओं को सुरक्षित करें। खिड़कियों से बचें।',
          tips: ['तुरंत आश्रय लें', 'खिड़कियों से दूर रहें', 'बाहरी वस्तुओं को सुरक्षित करें'],
        },
        {
          title: 'चक्रवात के बाद',
          description: 'ऑल-क्लियर संकेत की प्रतीक्षा करें। खतरों की जांच करें।',
          tips: ['अनावश्यक रूप से बाहर न जाएं', 'क्षतिग्रस्त क्षेत्रों से बचें', 'चोटों की सूचना अधिकारियों को दें'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['आपदा हेल्पलाइन: 1070', 'पुलिस: 100', 'एम्बुलेंस: 102'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'निर्दिष्ट आश्रय',
          tips: ['सामुदायिक केंद्र', 'सरकारी स्कूल', 'राहत शिविर'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'चक्रवात उत्तरजीविता आवश्यक वस्तुएं',
          tips: ['न खराब होने वाला भोजन', 'ताज़ा पानी', 'दवाइयां', 'पहचान दस्तावेज', 'बैटरी चालित रेडियो'],
        },
      ],
      landslide: [
        {
          title: 'भूस्खलन के दौरान',
          description: 'ढलान से दूर जाएं। यदि संभव हो तो ऊपर की ओर जाएं।',
          tips: ['ढलान के लंबवत दौड़ें', 'ऊपर की ओर जाएं', 'घाटी के तल से बचें'],
        },
        {
          title: 'भूस्खलन के बाद',
          description: 'आकलन की प्रतीक्षा करें। द्वितीयक भूस्खलन की जांच करें।',
          tips: ['क्षेत्र को न छेड़ें', 'अधिकारियों को सूचित करें', 'प्रभावित क्षेत्रों से बचें'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['पुलिस: 100', 'एम्बुलेंस: 102', 'आपदा हेल्पलाइन: 1070'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'सुरक्षित निकासी स्थान',
          tips: ['सामुदायिक केंद्र', 'स्थिर क्षेत्रों में स्कूल', 'सरकारी कार्यालय'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'भूस्खलन आपातकालीन किट',
          tips: ['पानी की बोतलें', 'रस्सी और हार्नेस', 'प्राथमिक चिकित्सा किट', 'महत्वपूर्ण कागजात', 'संचार उपकरण'],
        },
      ],
      collapse: [
        {
          title: 'ढहने के दौरान',
          description: 'लिफ्ट का उपयोग न करें। सीढ़ियों का उपयोग करके निकलें।',
          tips: ['जल्दी से दूर जाएं', 'केवल सीढ़ियों का उपयोग करें', 'लिफ्ट का उपयोग न करें'],
        },
        {
          title: 'ढहने के बाद',
          description: 'दोबारा प्रवेश न करें। संरचनात्मक आकलन की प्रतीक्षा करें।',
          tips: ['आधिकारिक मंजूरी की प्रतीक्षा करें', 'फंसे हुए लोगों के स्थान की सूचना दें', 'बचाव दल के साथ सहयोग करें'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['अग्निशमन: 101', 'पुलिस: 100', 'एम्बुलेंस: 102'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'एकत्रीकरण क्षेत्र',
          tips: ['खुले मैदान', 'सामुदायिक केंद्र', 'राहत शिविर'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'ढहने से निकासी किट',
          tips: ['महत्वपूर्ण दस्तावेज', 'दवाइयां', 'फ़ोन चार्जर', 'टॉर्च', 'प्राथमिक चिकित्सा आपूर्ति'],
        },
      ],
      accident: [
        {
          title: 'दुर्घटना के दौरान',
          description: 'तुरंत आपातकालीन सेवाओं को कॉल करें। पहले अपनी सुरक्षा सुनिश्चित करें।',
          tips: ['सुरक्षित स्थान पर जाएं', 'एम्बुलेंस के लिए 102 पर कॉल करें', 'पुलिस के लिए 100 पर कॉल करें'],
        },
        {
          title: 'दुर्घटना के बाद',
          description: 'दूसरों को सहायता प्रदान करें। अधिकारियों की प्रतीक्षा करें।',
          tips: ['घटनास्थल पर रहें', 'प्रशिक्षित हों तो प्राथमिक चिकित्सा दें', 'गवाहों की जानकारी एकत्र करें'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['एम्बुलेंस: 102', 'पुलिस: 100', 'अग्निशमन: 101'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'निकटतम अस्पताल',
          tips: ['सिटी अस्पताल (1.5 किमी)', 'जिला अस्पताल (3 किमी)', 'निजी क्लीनिक (0.5 किमी)'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'सड़क दुर्घटना किट',
          tips: ['प्राथमिक चिकित्सा बॉक्स', 'सुरक्षा जैकेट', 'टॉर्च', 'बीमा दस्तावेज', 'आपातकालीन संपर्क सूची'],
        },
      ],
      medical: [
        {
          title: 'आपातकाल के दौरान',
          description: 'एम्बुलेंस के लिए 102 पर कॉल करें। प्रशिक्षित हों तो बुनियादी प्राथमिक चिकित्सा दें।',
          tips: ['तुरंत आपातकाल पर कॉल करें', 'रोगी को न हिलाएं', 'जानकारी स्पष्ट रूप से दें'],
        },
        {
          title: 'आपातकाल के बाद',
          description: 'चिकित्सा सलाह का पालन करें। उपचार का रिकॉर्ड रखें।',
          tips: ['डॉक्टर के निर्देशों का पालन करें', 'निर्धारित दवाइयां लें', 'फॉलो-अप अपॉइंटमेंट में जाएं'],
        },
        {
          title: 'आपातकालीन संपर्क',
          description: 'पास रखने योग्य महत्वपूर्ण नंबर',
          tips: ['एम्बुलेंस: 102', 'अस्पताल: XXX-XXXX', 'डॉक्टर: XXX-XXXX'],
        },
        {
          title: 'पास के सुरक्षित स्थान',
          description: 'पास की चिकित्सा सुविधाएं',
          tips: ['सिटी अस्पताल (1.5 किमी)', 'स्वास्थ्य केंद्र (0.5 किमी)', 'डॉक्टर क्लीनिक (1 किमी)'],
        },
        {
          title: 'आपातकालीन बैग चेकलिस्ट',
          description: 'चिकित्सा आपातकालीन किट',
          tips: ['प्राथमिक चिकित्सा आपूर्ति', 'दवाइयां', 'चिकित्सा रिकॉर्ड', 'बीमा कार्ड', 'आपातकालीन संपर्क सूची'],
        },
      ],
    },
    goBag: [
      { key: 'water', label: 'पानी और जलयोजन (2 लीटर बोतलें)', icon: '💧' },
      { key: 'food', label: 'न खराब होने वाला भोजन (एनर्जी बार, मेवे)', icon: '🍫' },
      { key: 'medications', label: 'आवश्यक दवाइयां और नुस्खे', icon: '💊' },
      { key: 'documents', label: 'महत्वपूर्ण दस्तावेज (पहचान पत्र, बीमा)', icon: '📄' },
      { key: 'flashlight', label: 'अतिरिक्त बैटरी के साथ टॉर्च', icon: '🔦' },
      { key: 'firstAid', label: 'प्राथमिक चिकित्सा किट', icon: '🩹' },
      { key: 'clothes', label: 'कपड़े और मजबूत जूते', icon: '👕' },
      { key: 'phone', label: 'फ़ोन चार्जर और पावर बैंक', icon: '🔋' },
    ],
  },
  volunteer: {
    skills: [
      { id: 'medical', label: 'चिकित्सा सहायता' },
      { id: 'rescue', label: 'खोज और बचाव' },
      { id: 'swimming', label: 'तैराकी' },
      { id: 'transportation', label: 'परिवहन' },
      { id: 'distribution', label: 'संसाधन वितरण' },
      { id: 'logistics', label: 'रसद और समन्वय' },
      { id: 'electrical', label: 'विद्युत मरम्मत' },
      { id: 'mechanical', label: 'यांत्रिक मरम्मत' },
      { id: 'cooking', label: 'खाना पकाना' },
      { id: 'childcare', label: 'बाल देखभाल' },
      { id: 'elderly', label: 'बुजुर्गों की सहायता' },
      { id: 'animal', label: 'पशु बचाव' },
      { id: 'psychological', label: 'मनोवैज्ञानिक सहायता' },
      { id: 'general', label: 'सामान्य स्वयंसेवक' },
    ],
    languages: [
      'अंग्रेज़ी (English)',
      'हिन्दी (Hindi)',
      'बंगाली (Bengali)',
      'तेलुगु (Telugu)',
      'मराठी (Marathi)',
      'तमिल (Tamil)',
      'गुजराती (Gujarati)',
      'कन्नड़ (Kannada)',
      'मलयालम (Malayalam)',
      'पंजाबी (Punjabi)',
      'उर्दू (Urdu)',
      'ओड़िया (Odia)',
      'असमिया (Assamese)',
      'कोंकणी (Konkani)',
      'कश्मीरी (Kashmiri)',
      'मणिपुरी (Manipuri)',
      'नेपाली (Nepali)',
      'संस्कृत (Sanskrit)',
      'अन्य',
    ],
    resources: [
      { id: 'food', label: 'भोजन' },
      { id: 'water', label: 'पानी' },
      { id: 'medicines', label: 'दवाइयां' },
      { id: 'blankets', label: 'कंबल' },
      { id: 'shelter', label: 'आश्रय स्थान' },
      { id: 'generator', label: 'जनरेटर' },
      { id: 'powerbank', label: 'पावर बैंक' },
      { id: 'torch', label: 'टॉर्च' },
      { id: 'lifejacket', label: 'लाइफ जैकेट' },
      { id: 'rescuetools', label: 'बचाव उपकरण' },
    ],
  },
  shelters: [
    {
      id: '1',
      name: 'सेंट्रल कम्युनिटी सेंटर',
      location: '123 मेन स्ट्रीट, डाउनटाउन',
      distance: '0.8 किमी',
      capacity: '340/500',
      currentCapacity: 340,
      maxCapacity: 500,
      status: 'open',
      phone: '+1-555-0101',
      amenities: ['बिस्तर', 'भोजन', 'चिकित्सा'],
    },
    {
      id: '2',
      name: 'सेंट्रल पार्क पवेलियन',
      location: 'सेंट्रल पार्क, उत्तरी खंड',
      distance: '1.2 किमी',
      capacity: '215/300',
      currentCapacity: 215,
      maxCapacity: 300,
      status: 'open',
      phone: '+1-555-0102',
      amenities: ['बिस्तर', 'पानी', 'सुरक्षा'],
    },
    {
      id: '3',
      name: 'हाई स्कूल जिमनैजियम',
      location: '456 एजुकेशन एवेन्यू, ईस्ट साइड',
      distance: '1.8 किमी',
      capacity: '290/400',
      currentCapacity: 290,
      maxCapacity: 400,
      status: 'open',
      phone: '+1-555-0103',
      amenities: ['बिस्तर', 'भोजन', 'खेल सुविधा'],
    },
    {
      id: '4',
      name: 'कन्वेंशन सेंटर',
      location: '789 कॉन्फ्रेंस बुलेवार्ड, डाउनटाउन',
      distance: '2.1 किमी',
      capacity: '485/500',
      currentCapacity: 485,
      maxCapacity: 500,
      status: 'full',
      phone: '+1-555-0104',
      amenities: ['बिस्तर', 'भोजन', 'चिकित्सा', 'वाईफ़ाई'],
    },
    {
      id: '5',
      name: 'चर्च असेंबली हॉल',
      location: '321 फेथ रोड, वेस्ट डिस्ट्रिक्ट',
      distance: '2.5 किमी',
      capacity: '120/200',
      currentCapacity: 120,
      maxCapacity: 200,
      status: 'open',
      phone: '+1-555-0105',
      amenities: ['बिस्तर', 'प्रार्थना स्थल'],
    },
  ],
};

export const citizenContent: Record<Locale, CitizenContent> = { en, hi };
