import { Language } from '../types';

export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    brand_name: 'AirGuard AI',
    tagline: 'Breathe Smart. Stay Protected.',
    mission: 'Next-Generation Urban Air Quality Intelligence',
    
    // Nav
    nav_overview: 'Overview',
    nav_live: 'Live Air Quality',
    nav_map: 'Pollution Map',
    nav_assistant: 'AI Air Assistant',
    nav_routes: 'Clean Air Routes',
    nav_family: 'Family Air Guardian',
    nav_forecast: 'Pollution Forecast',
    nav_simulator: 'Impact Simulator',
    nav_indoor: 'Indoor Air Lab',
    nav_reports: 'Community Reports',
    nav_eco: 'Eco Challenges',
    nav_settings: 'Settings',

    // Hero & Overview
    breath_budget: 'Breath Budget',
    breath_budget_desc: 'Your personal clean air resilience score today',
    streak: 'Day Streak',
    daily_briefing: 'AI Environmental Briefing',
    smog_warning: 'Winter Smog & Inversion Alert',
    inversion_detected: 'Atmospheric Inversion Active',
    cigarettes_eq: 'Cigarettes Inhaled Equivalent',
    view_details: 'View Analysis',
    explore_routes: 'Explore Clean Routes',
    open_assistant: 'Ask AI Guardian',

    // Live Metrics
    aqi_good: 'Good',
    aqi_moderate: 'Moderate',
    aqi_poor: 'Poor',
    aqi_unhealthy: 'Very Poor',
    aqi_severe: 'Severe',
    pm25_desc: 'Fine inhalable combustion particles',
    pm10_desc: 'Coarse dust & mechanical particles',
    inversion_explainer: 'Cold surface air trapped under warm air cap, preventing pollutant dispersion.',

    // Route Planner
    route_planner_title: 'AI Clean Air Route Planner',
    route_planner_sub: 'Sample real-time pollution across road corridors to minimize respiratory exposure',
    fastest_route: 'Fastest Route',
    shortest_route: 'Shortest Distance',
    clean_air_route: 'Clean Air Route',
    estimated_exposure: 'Estimated PM2.5 Inhaled Dosage',
    time_vs_exposure: 'AI Tradeoff Assessment',

    // Family Guardian
    family_title: 'Family Air Guardian',
    add_member: 'Add Family Member',
    under_the_hood: 'Show AI Under The Hood',
    generate_plan: 'Regenerate Tailored Plan',
    sensitive_group: 'High Sensitivity Group',

    // Simulator
    simulator_title: 'What-If Impact Simulator',
    city_tab: 'City-Scale Interventions',
    home_tab: 'Household Choices',
    breath_budget_impact: 'Projected Breath Budget Effect',

    // Common
    search_city_placeholder: 'Search any city worldwide (e.g. Delhi, Hyderabad, London)...',
    use_location: 'Use My GPS Location',
    demo_mode: 'Demo Mode',
    live_data: 'Verified Live Data',
    not_medical_advice: 'Informational only. Not medical advice; consult a doctor for symptoms.',
    demo_switch: 'Try Preset Scenarios',
  },
  hi: {
    brand_name: 'एयरगार्ड एआई',
    tagline: 'सांस लें समझदारी से। रहें सुरक्षित।',
    mission: 'अगली पीढ़ी का शहरी वायु गुणवत्ता बुद्धिमत्ता मंच',
    
    // Nav
    nav_overview: 'अवलोकन',
    nav_live: 'लाइव वायु गुणवत्ता',
    nav_map: 'प्रदूषण मानचित्र',
    nav_assistant: 'एआई वायु सहायक',
    nav_routes: 'स्वच्छ वायु मार्ग',
    nav_family: 'परिवार वायु रक्षक',
    nav_forecast: 'प्रदूषण पूर्वानुमान',
    nav_simulator: 'प्रभाव सिम्युलेटर',
    nav_indoor: 'इनडोर वायु लैब',
    nav_reports: 'सामुदायिक रिपोर्ट',
    nav_eco: 'पर्यावरण चुनौतियां',
    nav_settings: 'सेटिंग्स',

    // Hero & Overview
    breath_budget: 'श्वास बजट',
    breath_budget_desc: 'आज आपका व्यक्तिगत स्वच्छ वायु लचीलापन स्कोर',
    streak: 'दिनों का क्रम',
    daily_briefing: 'एआई पर्यावरण ब्रीफिंग',
    smog_warning: 'शीतकालीन स्मॉग और इन्वर्शन चेतावनी',
    inversion_detected: 'वायुमंडलीय इन्वर्शन सक्रिय',
    cigarettes_eq: 'सिगरेट के बराबर धुआं',
    view_details: 'विश्लेषण देखें',
    explore_routes: 'स्वच्छ मार्ग खोजें',
    open_assistant: 'एआई से पूछें',

    // Live Metrics
    aqi_good: 'अच्छा',
    aqi_moderate: 'मध्यम',
    aqi_poor: 'खराब',
    aqi_unhealthy: 'बहुत खराब',
    aqi_severe: 'गंभीर',
    pm25_desc: 'फेफड़ों में जाने वाले सूक्ष्म कण',
    pm10_desc: 'धूल और मोटे कण',
    inversion_explainer: 'ठंडी सतह की हवा गर्म हवा के नीचे फंस गई है, जिससे धुआं बाहर नहीं निकल पा रहा है।',

    // Route Planner
    route_planner_title: 'एआई स्वच्छ वायु मार्ग योजनाकार',
    route_planner_sub: 'कम प्रदूषण वाले मार्गों का चयन करके श्वसन जोखिम कम करें',
    fastest_route: 'सबसे तेज़ मार्ग',
    shortest_route: 'सबसे छोटा मार्ग',
    clean_air_route: 'स्वच्छ वायु मार्ग',
    estimated_exposure: 'अनुमानित PM2.5 खुराक',
    time_vs_exposure: 'एआई समय बनाम जोखिम विश्लेषण',

    // Family Guardian
    family_title: 'परिवार वायु रक्षक',
    add_member: 'परिवार का सदस्य जोड़ें',
    under_the_hood: 'एआई के अंदर देखें (प्रॉम्प्ट और डेटा)',
    generate_plan: 'नई अनुकूलित योजना बनाएं',
    sensitive_group: 'संवेदनशील समूह',

    // Simulator
    simulator_title: 'क्या-अगर प्रभाव सिम्युलेटर',
    city_tab: 'शहर स्तर के उपाय',
    home_tab: 'घरेलू विकल्प',
    breath_budget_impact: 'अनुमानित श्वास बजट प्रभाव',

    // Common
    search_city_placeholder: 'दुनिया भर में कोई भी शहर खोजें (उदा. दिल्ली, हैदराबाद)...',
    use_location: 'मेरी जीपीएस लोकेशन का उपयोग करें',
    demo_mode: 'डेमो मोड',
    live_data: 'सत्यापित लाइव डेटा',
    not_medical_advice: 'केवल जानकारी के लिए। चिकित्सा सलाह नहीं है।',
    demo_switch: 'डेमो परिदृश्य आज़माएं',
  },
  te: {
    brand_name: 'ఎయిర్‌గార్డ్ AI',
    tagline: 'తెలివిగా శ్వాసించండి. సురక్షితంగా ఉండండి.',
    mission: 'నెక్స్ట్-జెనరేషన్ పట్టణ గాలి నాణ్యత ఇంటెలిజెన్స్',
    
    // Nav
    nav_overview: 'సమీక్ష',
    nav_live: 'ప్రత్యక్ష గాలి నాణ్యత',
    nav_map: 'కాలుష్య మ్యాప్',
    nav_assistant: 'AI ఎయిర్ అసిస్టెంట్',
    nav_routes: 'క్లీన్ ఎయిర్ మార్గాలు',
    nav_family: 'కుటుంబ ఎయిర్ గార్డియన్',
    nav_forecast: 'కాలుష్య సూచన',
    nav_simulator: 'ప్రభావ సిమ్యులేటర్',
    nav_indoor: 'ఇండోర్ ఎయిర్ ల్యాబ్',
    nav_reports: 'కమ్యూనిటీ నివేదికలు',
    nav_eco: 'పర్యావరణ సవాళ్లు',
    nav_settings: 'సెట్టింగ్‌లు',

    // Hero & Overview
    breath_budget: 'శ్వాస బడ్జెట్',
    breath_budget_desc: 'ఈ రోజు మీ వ్యక్తిగత స్వచ్ఛమైన గాలి స్కోరు',
    streak: 'రోజుల పరంపర',
    daily_briefing: 'AI పర్యావరణ వివరణ',
    smog_warning: 'శీతాకాల స్మోగ్ హెచ్చరిక',
    inversion_detected: 'వాతావరణ విలోమం క్రియాశీలకంగా ఉంది',
    cigarettes_eq: 'సిగరెట్ల సమాన పొగ',
    view_details: 'విశ్లేషణ చూడండి',
    explore_routes: 'శుభ్రమైన మార్గాలను కనుగొనండి',
    open_assistant: 'AI అసిస్టెంట్‌ని అడగండి',

    // Live Metrics
    aqi_good: 'మంచిది',
    aqi_moderate: 'మధ్యస్థం',
    aqi_poor: 'చెడు',
    aqi_unhealthy: 'చాలా చెడు',
    aqi_severe: 'తీవ్రమైనది',
    pm25_desc: 'ఊపిరితిత్తుల్లోకి చేరే సూక్ష్మ కణాలు',
    pm10_desc: 'ధూళి మరియు స్థూల కణాలు',
    inversion_explainer: 'చల్లటి ఉపరితల గాలి వెచ్చని గాలి మూత కింద చిక్కుకుంది, ఇది కాలుష్యాన్ని అడ్డుకుంటుంది.',

    // Route Planner
    route_planner_title: 'AI క్లీన్ ఎయిర్ రూట్ ప్లానర్',
    route_planner_sub: 'రహదారి మార్గాలలో తక్కువ కాలుష్యం ఉన్న మార్గాన్ని ఎంచుకోండి',
    fastest_route: 'వేగవంతమైన మార్గం',
    shortest_route: 'తక్కువ దూరం',
    clean_air_route: 'క్లీన్ ఎయిర్ రూట్',
    estimated_exposure: 'అంచనా వేసిన PM2.5 మోతాదు',
    time_vs_exposure: 'AI సమయం మరియు ఎక్స్‌పోజర్ విశ్లేషణ',

    // Family Guardian
    family_title: 'కుటుంబ ఎయిర్ గార్డియన్',
    add_member: 'సభ్యుడిని చేర్చండి',
    under_the_hood: 'AI హుడ్ లోపల చూడండి',
    generate_plan: 'కొత్త ప్రణాళికను రూపొందించండి',
    sensitive_group: 'సున్నితమైన సమూహం',

    // Simulator
    simulator_title: 'ఇంపాక్ట్ సిమ్యులేటర్',
    city_tab: 'నగర స్థాయి చర్యలు',
    home_tab: 'ఇంటి ఎంపికలు',
    breath_budget_impact: 'అంచనా వేసిన శ్వాస బడ్జెట్ ప్రభావం',

    // Common
    search_city_placeholder: 'ఏదైనా నగరాన్ని శోధించండి (ఉదా. ఢిల్లీ, హైదరాబాద్)...',
    use_location: 'నా GPS స్థానాన్ని ఉపయోగించండి',
    demo_mode: 'డెమో మోడ్',
    live_data: 'నిజమైన ప్రత్యక్ష డేటా',
    not_medical_advice: 'సమాచారం కోసం మాత్రమే. వైద్య సలహా కాదు.',
    demo_switch: 'డెమో దృశ్యాలను ప్రయత్నించండి',
  },
};

