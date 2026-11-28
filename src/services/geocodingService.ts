import { LocationData } from '../types';

export async function searchCities(query: string): Promise<LocationData[]> {
  if (!query || query.trim().length < 2) return [];

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      query.trim()
    )}&count=8&language=en&format=json`;

    const res = await fetch(url);
    if (!res.ok) throw new Error('Geocoding request failed');
    const data = await res.json();

    if (!data.results || !Array.isArray(data.results)) {
      return [];
    }

    return data.results.map((item: any) => ({
      name: item.name,
      state: item.admin1 || item.admin2 || '',
      country: item.country || '',
      lat: item.latitude,
      lon: item.longitude,
    }));
  } catch (err) {
    console.warn('Geocoding search error, using local fallback if matching:', err);
    // Common fallback presets for Indian metros if network throttles
    const indianMetros: LocationData[] = [
      { name: 'New Delhi', state: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090 },
      { name: 'Hyderabad', state: 'Telangana', country: 'India', lat: 17.3850, lon: 78.4867 },
      { name: 'Bengaluru', state: 'Karnataka', country: 'India', lat: 12.9716, lon: 77.5946 },
      { name: 'Mumbai', state: 'Maharashtra', country: 'India', lat: 19.0760, lon: 72.8777 },
      { name: 'Kolkata', state: 'West Bengal', country: 'India', lat: 22.5726, lon: 88.3639 },
      { name: 'Shimla', state: 'Himachal Pradesh', country: 'India', lat: 31.1048, lon: 77.1734 },
    ];
    return indianMetros.filter((m) =>
      m.name.toLowerCase().includes(query.toLowerCase())
    );
  }
}

export async function reverseGeocodeGps(lat: number, lon: number): Promise<LocationData> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;
    const res = await fetch(url, { headers: { 'User-Agent': 'AirGuard-AI-Platform/1.0' } });
    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      const cityName = addr.city || addr.town || addr.municipality || addr.village || addr.suburb || 'Current Location';
      return {
        name: cityName,
        state: addr.state || '',
        country: addr.country || '',
        lat,
        lon,
      };
    }
  } catch (e) {
    console.warn('Reverse geocode fallback:', e);
  }
  return {
    name: 'Detected Location',
    country: '',
    lat,
    lon,
  };
}

