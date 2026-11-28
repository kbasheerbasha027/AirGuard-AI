import { AirQualityData, LocationData } from '../types';

export interface DemoPreset {
  id: string;
  name: string;
  tagline: string;
  location: LocationData;
  data: AirQualityData;
}

export const DEMO_PRESETS: DemoPreset[] = [
  {
    id: 'delhi-smog',
    name: 'Delhi NCR (Severe Winter Smog)',
    tagline: 'Severe temperature inversion, stagnation & PM2.5 surge',
    location: {
      name: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      lat: 28.6139,
      lon: 77.2090,
    },
    data: {
      aqi: 428,
      pm25: 384,
      pm10: 512,
      co: 3200,
      no2: 84,
      o3: 28,
      so2: 36,
      temperature: 13.2,
      humidity: 88,
      windSpeed: 3.4,
      windDirection: 310,
      pressure: 1018,
      time: new Date().toISOString(),
      level: 'severe',
      primaryPollutant: 'PM2.5 (Fine Combustion Particles)',
      isInversion: true,
      stagnationScore: 92,
      inversionReason: 'Severe cold-pool thermal inversion with sub-4 km/h winds has trapped farm residue fires and vehicular exhaust under 400m altitude.',
      isDemo: true,
      demoCityName: 'New Delhi (Severe Smog Preset)',
      hourlyForecast: Array.from({ length: 24 }).map((_, i) => {
        const hour = (new Date().getHours() + i) % 24;
        const hourFormatted = `${hour.toString().padStart(2, '0')}:00`;
        const aqiVal = Math.round(410 + Math.sin(i / 3) * 35 + (hour < 9 || hour > 20 ? 30 : -20));
        return {
          time: hourFormatted,
          hourLabel: hourFormatted,
          aqi: aqiVal,
          pm25: Math.round(aqiVal * 0.88),
          pm10: Math.round(aqiVal * 1.25),
          temp: Math.round(11 + (hour >= 12 && hour <= 16 ? 9 : 2)),
          humidity: Math.round(85 - (hour >= 12 && hour <= 16 ? 25 : 0)),
          windSpeed: 3.2,
          level: 'severe',
        };
      }),
      dailyForecast: [
        { date: 'Today', dayLabel: 'Today', avgAqi: 428, minAqi: 395, maxAqi: 465, condition: 'Severe Winter Smog', level: 'severe' },
        { date: 'Tomorrow', dayLabel: 'Tomorrow', avgAqi: 412, minAqi: 380, maxAqi: 440, condition: 'Persistent Stagnation', level: 'severe' },
        { date: 'Day 3', dayLabel: 'Sun', avgAqi: 360, minAqi: 320, maxAqi: 395, condition: 'Very Poor', level: 'severe' },
        { date: 'Day 4', dayLabel: 'Mon', avgAqi: 295, minAqi: 240, maxAqi: 330, condition: 'Wind Dispersion Incoming', level: 'unhealthy' },
        { date: 'Day 5', dayLabel: 'Tue', avgAqi: 240, minAqi: 210, maxAqi: 280, condition: 'Moderate Dispersion', level: 'unhealthy' },
      ],
    },
  },
  {
    id: 'hyderabad-moderate',
    name: 'Hyderabad (Moderate Urban)',
    tagline: 'Typical urban traffic corridors & construction activity',
    location: {
      name: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
      lat: 17.3850,
      lon: 78.4867,
    },
    data: {
      aqi: 118,
      pm25: 42.5,
      pm10: 88,
      co: 950,
      no2: 38,
      o3: 45,
      so2: 14,
      temperature: 26.5,
      humidity: 54,
      windSpeed: 11.2,
      windDirection: 140,
      pressure: 1012,
      time: new Date().toISOString(),
      level: 'poor',
      primaryPollutant: 'PM10 (Road & Construction Dust)',
      isInversion: false,
      stagnationScore: 28,
      inversionReason: 'Breezy conditions (11.2 km/h) maintain healthy atmospheric mixing. Ground concentrations are localized to traffic intersections.',
      isDemo: true,
      demoCityName: 'Hyderabad (Moderate Urban Preset)',
      hourlyForecast: Array.from({ length: 24 }).map((_, i) => {
        const hour = (new Date().getHours() + i) % 24;
        const hourFormatted = `${hour.toString().padStart(2, '0')}:00`;
        const aqiVal = Math.round(115 + Math.sin(i / 2) * 20);
        return {
          time: hourFormatted,
          hourLabel: hourFormatted,
          aqi: aqiVal,
          pm25: Math.round(aqiVal * 0.38),
          pm10: Math.round(aqiVal * 0.76),
          temp: Math.round(24 + (hour >= 12 && hour <= 16 ? 5 : -2)),
          humidity: 52,
          windSpeed: 10.8,
          level: aqiVal > 100 ? 'poor' : 'moderate',
        };
      }),
      dailyForecast: [
        { date: 'Today', dayLabel: 'Today', avgAqi: 118, minAqi: 95, maxAqi: 140, condition: 'Moderate Urban', level: 'poor' },
        { date: 'Tomorrow', dayLabel: 'Tomorrow', avgAqi: 110, minAqi: 90, maxAqi: 130, condition: 'Partly Cloudy', level: 'poor' },
        { date: 'Day 3', dayLabel: 'Sun', avgAqi: 105, minAqi: 85, maxAqi: 125, condition: 'Moderate Winds', level: 'poor' },
        { date: 'Day 4', dayLabel: 'Mon', avgAqi: 122, minAqi: 100, maxAqi: 145, condition: 'Weekday Traffic', level: 'poor' },
        { date: 'Day 5', dayLabel: 'Tue', avgAqi: 115, minAqi: 92, maxAqi: 138, condition: 'Moderate', level: 'poor' },
      ],
    },
  },
  {
    id: 'shimla-clean',
    name: 'Shimla (Clean Mountain Air)',
    tagline: 'Pristine Himalayan air, ideal for outdoor cardio & ventilation',
    location: {
      name: 'Shimla',
      state: 'Himachal Pradesh',
      country: 'India',
      lat: 31.1048,
      lon: 77.1734,
    },
    data: {
      aqi: 32,
      pm25: 7.8,
      pm10: 16.2,
      co: 280,
      no2: 8.5,
      o3: 35,
      so2: 4.1,
      temperature: 15.0,
      humidity: 48,
      windSpeed: 14.5,
      windDirection: 60,
      pressure: 1022,
      time: new Date().toISOString(),
      level: 'good',
      primaryPollutant: 'O3 (Natural Mountain Ozone)',
      isInversion: false,
      stagnationScore: 10,
      inversionReason: 'High altitude mountain valley airflow facilitates rapid ventilation and zero industrial accumulation.',
      isDemo: true,
      demoCityName: 'Shimla (Clean Mountain Air Preset)',
      hourlyForecast: Array.from({ length: 24 }).map((_, i) => {
        const hour = (new Date().getHours() + i) % 24;
        const hourFormatted = `${hour.toString().padStart(2, '0')}:00`;
        const aqiVal = Math.round(30 + Math.sin(i / 2) * 6);
        return {
          time: hourFormatted,
          hourLabel: hourFormatted,
          aqi: aqiVal,
          pm25: 7.5,
          pm10: 15,
          temp: Math.round(14 + (hour >= 12 && hour <= 16 ? 4 : -3)),
          humidity: 48,
          windSpeed: 14,
          level: 'good',
        };
      }),
      dailyForecast: [
        { date: 'Today', dayLabel: 'Today', avgAqi: 32, minAqi: 25, maxAqi: 40, condition: 'Clean Crisp Air', level: 'good' },
        { date: 'Tomorrow', dayLabel: 'Tomorrow', avgAqi: 30, minAqi: 24, maxAqi: 38, condition: 'Clear Sky', level: 'good' },
        { date: 'Day 3', dayLabel: 'Sun', avgAqi: 35, minAqi: 28, maxAqi: 42, condition: 'Sunny', level: 'good' },
        { date: 'Day 4', dayLabel: 'Mon', avgAqi: 34, minAqi: 26, maxAqi: 41, condition: 'Fresh Breezes', level: 'good' },
        { date: 'Day 5', dayLabel: 'Tue', avgAqi: 28, minAqi: 22, maxAqi: 35, condition: 'Alpine Clear', level: 'good' },
      ],
    },
  },
];

