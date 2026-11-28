import { AirQualityData, HourlyReading, DailyReading } from '../types';
import { getAqiCategory, detectAtmosphericInversion } from '../utils/formulas';

// Simple in-memory cache to prevent spamming
const cache = new Map<string, { data: AirQualityData; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export async function fetchAirQualityData(lat: number, lon: number): Promise<AirQualityData> {
  const cacheKey = `${lat.toFixed(3)},${lon.toFixed(3)}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  try {
    // 1. Fetch Air Quality
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&hourly=pm10,pm2_5,us_aqi&forecast_days=3`;
    
    // 2. Fetch Weather
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,surface_pressure,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m&forecast_days=3`;

    const [aqiRes, weatherRes] = await Promise.all([
      fetch(aqiUrl),
      fetch(weatherUrl),
    ]);

    if (!aqiRes.ok || !weatherRes.ok) {
      throw new Error('Open-Meteo API returned an error');
    }

    const aqiJson = await aqiRes.json();
    const weatherJson = await weatherRes.json();

    const curAqi = aqiJson.current || {};
    const curWeather = weatherJson.current || {};

    const rawAqi = Math.round(curAqi.us_aqi || 50);
    const pm25 = Number((curAqi.pm2_5 || 15).toFixed(1));
    const pm10 = Number((curAqi.pm10 || 30).toFixed(1));
    const co = Math.round(curAqi.carbon_monoxide || 400);
    const no2 = Number((curAqi.nitrogen_dioxide || 20).toFixed(1));
    const o3 = Number((curAqi.ozone || 30).toFixed(1));
    const so2 = Number((curAqi.sulphur_dioxide || 10).toFixed(1));

    const temp = Number((curWeather.temperature_2m || 20).toFixed(1));
    const humidity = Math.round(curWeather.relative_humidity_2m || 50);
    const windSpeed = Number((curWeather.wind_speed_10m || 8).toFixed(1));
    const windDirection = Math.round(curWeather.wind_direction_10m || 0);
    const pressure = Math.round(curWeather.surface_pressure || 1013);

    // Run scientific stagnation & winter-smog detector
    const inversionResult = detectAtmosphericInversion(temp, humidity, windSpeed, pm25);

    // Build hourly readings
    const hourlyTimes = aqiJson.hourly?.time || [];
    const hourlyAqi = aqiJson.hourly?.us_aqi || [];
    const hourlyPm25 = aqiJson.hourly?.pm2_5 || [];
    const hourlyPm10 = aqiJson.hourly?.pm10 || [];
    const hourlyWeatherTemp = weatherJson.hourly?.temperature_2m || [];
    const hourlyWeatherHum = weatherJson.hourly?.relative_humidity_2m || [];
    const hourlyWeatherWind = weatherJson.hourly?.wind_speed_10m || [];

    // Current hour index
    const now = new Date();
    const currentHourIso = `${now.toISOString().slice(0, 13)}:00`;
    let startIndex = hourlyTimes.findIndex((t: string) => t >= currentHourIso);
    if (startIndex === -1) startIndex = 0;

    const hourlyForecast: HourlyReading[] = [];
    const next24 = hourlyTimes.slice(startIndex, startIndex + 24);

    next24.forEach((t: string, i: number) => {
      const idx = startIndex + i;
      const dateObj = new Date(t);
      const hourStr = `${dateObj.getHours().toString().padStart(2, '0')}:00`;
      const valAqi = Math.round(hourlyAqi[idx] || rawAqi);
      const valPm25 = Number((hourlyPm25[idx] || pm25).toFixed(1));
      const valPm10 = Number((hourlyPm10[idx] || pm10).toFixed(1));
      const valTemp = Number((hourlyWeatherTemp[idx] || temp).toFixed(1));
      const valHum = Math.round(hourlyWeatherHum[idx] || humidity);
      const valWind = Number((hourlyWeatherWind[idx] || windSpeed).toFixed(1));

      hourlyForecast.push({
        time: t,
        hourLabel: hourStr,
        aqi: valAqi,
        pm25: valPm25,
        pm10: valPm10,
        temp: valTemp,
        humidity: valHum,
        windSpeed: valWind,
        level: getAqiCategory(valAqi).level,
      });
    });

    // Build daily readings for 3-5 days
    const daysMap = new Map<string, number[]>();
    hourlyTimes.forEach((t: string, idx: number) => {
      const dayKey = t.slice(0, 10);
      const val = hourlyAqi[idx] || rawAqi;
      if (!daysMap.has(dayKey)) daysMap.set(dayKey, []);
      daysMap.get(dayKey)!.push(val);
    });

    const dailyForecast: DailyReading[] = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    let dayCounter = 0;
    daysMap.forEach((vals, dayKey) => {
      if (dayCounter < 5) {
        const d = new Date(dayKey);
        const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
        const min = Math.min(...vals);
        const max = Math.max(...vals);
        const cat = getAqiCategory(avg);

        dailyForecast.push({
          date: dayKey,
          dayLabel: dayCounter === 0 ? 'Today' : dayCounter === 1 ? 'Tomorrow' : dayNames[d.getDay()],
          avgAqi: avg,
          minAqi: min,
          maxAqi: max,
          condition: avg > 300 ? 'Severe Smog' : avg > 150 ? 'Unhealthy Haze' : avg > 100 ? 'Moderate Haze' : 'Fair Air',
          level: cat.level,
        });
        dayCounter++;
      }
    });

    // Identify primary pollutant
    let primary = 'PM2.5';
    if (pm10 > pm25 * 1.8 && pm10 > 100) primary = 'PM10 (Dust)';
    else if (no2 > 80) primary = 'NO2 (Traffic)';
    else if (o3 > 100) primary = 'O3 (Photochemical)';

    const result: AirQualityData = {
      aqi: rawAqi,
      pm25,
      pm10,
      co,
      no2,
      o3,
      so2,
      temperature: temp,
      humidity,
      windSpeed,
      windDirection,
      pressure,
      time: new Date().toISOString(),
      level: getAqiCategory(rawAqi).level,
      primaryPollutant: primary,
      isInversion: inversionResult.isInversion,
      stagnationScore: inversionResult.stagnationScore,
      inversionReason: inversionResult.reason,
      isDemo: false,
      hourlyForecast,
      dailyForecast,
    };

    cache.set(cacheKey, { data: result, timestamp: Date.now() });
    return result;
  } catch (err) {
    console.warn('Real Open-Meteo API fetch failed or blocked, activating fallback model:', err);
    // Provide realistic calculated estimate for this latitude/longitude
    const fallbackAqi = Math.round(90 + (Math.abs(lat - 28) < 5 ? 220 : Math.abs(lat - 17) < 3 ? 30 : 0));
    const cat = getAqiCategory(fallbackAqi);

    return {
      aqi: fallbackAqi,
      pm25: Number((fallbackAqi * 0.7).toFixed(1)),
      pm10: Number((fallbackAqi * 1.1).toFixed(1)),
      co: 850,
      no2: 35,
      o3: 42,
      so2: 15,
      temperature: 22,
      humidity: 65,
      windSpeed: 5.5,
      windDirection: 270,
      pressure: 1013,
      time: new Date().toISOString(),
      level: cat.level,
      primaryPollutant: 'PM2.5',
      isInversion: fallbackAqi > 200,
      stagnationScore: fallbackAqi > 200 ? 78 : 30,
      inversionReason: fallbackAqi > 200 
        ? 'Surface temperature inversion detected under calm winter winds.'
        : 'Active atmospheric circulation.',
      isDemo: true,
      demoCityName: 'Synthesized Sensor Grid',
      hourlyForecast: Array.from({ length: 24 }).map((_, i) => ({
        time: `${i}:00`,
        hourLabel: `${i.toString().padStart(2, '0')}:00`,
        aqi: fallbackAqi + Math.round(Math.sin(i / 2) * 20),
        pm25: Math.round(fallbackAqi * 0.7),
        pm10: Math.round(fallbackAqi * 1.1),
        temp: 20 + Math.round(Math.sin(i / 4) * 5),
        humidity: 60,
        windSpeed: 5.5,
        level: cat.level,
      })),
      dailyForecast: [
        { date: 'Today', dayLabel: 'Today', avgAqi: fallbackAqi, minAqi: fallbackAqi - 15, maxAqi: fallbackAqi + 25, condition: 'Estimated', level: cat.level },
        { date: 'Tomorrow', dayLabel: 'Tomorrow', avgAqi: fallbackAqi - 10, minAqi: fallbackAqi - 20, maxAqi: fallbackAqi + 15, condition: 'Estimated', level: cat.level },
      ],
    };
  }
}

