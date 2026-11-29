export type AQILevel = 'good' | 'moderate' | 'poor' | 'unhealthy' | 'severe';

export type Language = 'en' | 'hi' | 'te';

export type ActiveView = 
  | 'landing'
  | 'overview'
  | 'live'
  | 'map'
  | 'assistant'
  | 'routes'
  | 'family'
  | 'forecast'
  | 'simulator'
  | 'indoor'
  | 'reports'
  | 'eco'
  | 'settings';

export interface LocationData {
  name: string;
  state?: string;
  country: string;
  lat: number;
  lon: number;
}

export interface HourlyReading {
  time: string;
  hourLabel: string;
  aqi: number;
  pm25: number;
  pm10: number;
  temp: number;
  humidity: number;
  windSpeed: number;
  level: AQILevel;
}

export interface DailyReading {
  date: string;
  dayLabel: string;
  avgAqi: number;
  minAqi: number;
  maxAqi: number;
  condition: string;
  level: AQILevel;
}

export interface AirQualityData {
  aqi: number;
  pm25: number;
  pm10: number;
  co: number;
  no2: number;
  o3: number;
  so2: number;
  temperature: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  pressure: number;
  time: string;
  level: AQILevel;
  primaryPollutant: string;
  isInversion: boolean;
  stagnationScore: number;
  inversionReason: string;
  isDemo?: boolean;
  demoCityName?: string;
  hourlyForecast: HourlyReading[];
  dailyForecast: DailyReading[];
}

export type FamilyRole = 
  | 'child'
  | 'infant'
  | 'elder'
  | 'pregnant'
  | 'asthma_copd'
  | 'healthy_adult'
  | 'outdoor_worker';

export interface FamilyMember {
  id: string;
  name: string;
  role: FamilyRole;
  age: number;
  customAqiThreshold: number;
  notes?: string;
}

export type CommuteMode = 'metro' | 'bus' | 'walk' | 'bicycle' | 'car' | 'two_wheeler' | 'work_from_home';
export type CookingFuel = 'lpg' | 'induction' | 'wood' | 'biomass';
export type HomeType = 'apartment_high' | 'apartment_low' | 'independent_house' | 'slum_settlement';

export interface LifestyleProfile {
  commuteMode: CommuteMode;
  commuteDistanceKm: number;
  cookingFuel: CookingFuel;
  homeType: HomeType;
  windowsOpenHours: number;
  hasAirPurifier: boolean;
  hasPets: boolean;
  smokerAtHome: boolean;
}

export interface PerMemberAdvice {
  member_id: string;
  member_name: string;
  advisory: string;
  safe_hours: string;
  mask_required: boolean;
  threshold_alert?: boolean;
}

export interface RoutineTimelineItem {
  hour: string;
  activity: string;
  category: 'ventilate' | 'exercise' | 'commute' | 'school' | 'cook' | 'indoor';
  advice: string;
  impact_reason: string;
}

export interface IndoorHackItem {
  title: string;
  action: string;
  why_this_helps: string;
  quantified_impact: string;
}

export interface SustainableSwapItem {
  swap: string;
  benefit: string;
  quantified_co2_pm: string;
}

export interface GenAiPlan {
  summary: string;
  risk_level: 'Low' | 'Moderate' | 'High' | 'Severe' | 'Critical';
  per_member_advice: PerMemberAdvice[];
  routine_timeline: RoutineTimelineItem[];
  indoor_hacks: IndoorHackItem[];
  sustainable_swaps: SustainableSwapItem[];
  avoid_list: string[];
  confidence_note: string;
  rawPrompt?: string;
  injectedData?: any;
}

export interface RouteAlternative {
  id: string;
  name: string;
  tag: 'fastest' | 'shortest' | 'clean_air';
  distanceKm: number;
  durationMinutes: number;
  averagePm25: number;
  totalExposureScore: number; // avg PM2.5 * minutes
  pathCoordinates: [number, number][];
  aqiWaypoints: Array<{ lat: number; lon: number; aqi: number; pm25: number; label?: string }>;
  tradeoffExplanation: string;
}

export type ReportType = 'garbage_burning' | 'construction_dust' | 'industrial_smoke' | 'vehicle_emissions' | 'road_dust';

export interface CommunityReport {
  id: string;
  type: ReportType;
  description: string;
  lat: number;
  lon: number;
  locationName: string;
  imageUrl?: string;
  aiConfidence?: number;
  aiIdentifiedSource?: string;
  status: 'submitted' | 'under_review' | 'verified';
  timestamp: string;
  upvotes: number;
}

export interface NeighborhoodPledge {
  id: string;
  title: string;
  category: string;
  pm25SavedPerPersonPerDay: number;
  co2SavedPerPersonKg: number;
  activeCount: number;
  userPledged: boolean;
}

export interface EcoChallenge {
  id: string;
  title: string;
  description: string;
  points: number;
  category: 'transit' | 'indoor' | 'community' | 'lifestyle';
  completed: boolean;
  streakDays: number;
}

export interface UserProfile {
  name: string;
  avatarText: string;
  email: string;
  role: string;
  city: string;
}

export type AiConnectionStatus =
  | 'not_tested'
  | 'connected'
  | 'missing_key'
  | 'authentication_failed'
  | 'quota_issue'
  | 'rate_limited'
  | 'api_unavailable'
  | 'backend_offline';

export interface BackendAiStatus {
  configured: boolean;
  model: string;
  provider?: string;
  backendSecure?: boolean;
  checking: boolean;
  status: AiConnectionStatus;
  label: string;
  message: string;
}


