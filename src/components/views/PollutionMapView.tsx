import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  MapPin,
  Layers,
  Hospital,
  GraduationCap,
  Trees,
  Home,
  AlertTriangle,
  Info,
  Sliders,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getAqiCategory } from '../../utils/formulas';

export const PollutionMapView: React.FC = () => {
  const { currentLocation, airData, setActiveView } = useApp();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const [activeFilter, setActiveFilter] = useState<'all' | 'schools' | 'hospitals' | 'hotspots'>('all');
  const [selectedPoi, setSelectedPoi] = useState<any | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Clean up existing map if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const lat = currentLocation.lat;
    const lon = currentLocation.lon;

    // Initialize map
    const map = L.map(mapContainerRef.current, {
      center: [lat, lon],
      zoom: 13,
      zoomControl: true,
    });
    mapInstanceRef.current = map;

    // OSM CartoDB Positron / OpenStreetMap Tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);

    // Create nearby POIs and hotspots around the selected city
    const pois = [
      {
        id: 'poi-1',
        name: `${currentLocation.name} City Central Hospital`,
        type: 'hospitals',
        lat: lat + 0.012,
        lon: lon + 0.015,
        aqi: Math.round(airData.aqi * 0.95),
        pm25: Math.round(airData.pm25 * 0.95),
        notes: 'Inpatient pulmonary ward. High air filtration active inside.',
        advice: 'Keep patient room windows sealed against road dust.',
      },
      {
        id: 'poi-2',
        name: 'St. Mary Green Valley Primary School',
        type: 'schools',
        lat: lat - 0.014,
        lon: lon + 0.008,
        aqi: Math.round(airData.aqi * 1.05),
        pm25: Math.round(airData.pm25 * 1.05),
        notes: 'School playground adjacent to arterial corridor.',
        advice: airData.aqi > 200 ? 'Cancel outdoor physical education classes.' : 'Safe for monitored outdoor play.',
      },
      {
        id: 'poi-3',
        name: 'Municipal Biodiversity Botanical Park',
        type: 'parks',
        lat: lat + 0.018,
        lon: lon - 0.016,
        aqi: Math.round(airData.aqi * 0.65),
        pm25: Math.round(airData.pm25 * 0.65),
        notes: 'Dense tree canopy creates micro-climate particulate trap.',
        advice: 'Cleanest outdoor recreation corridor in a 5km radius.',
      },
      {
        id: 'poi-4',
        name: 'Heavy Freight Industrial Bypass Junction',
        type: 'hotspots',
        lat: lat - 0.022,
        lon: lon - 0.018,
        aqi: Math.round(airData.aqi * 1.35),
        pm25: Math.round(airData.pm25 * 1.4),
        notes: 'Severe diesel freight congestion and road dust resuspension.',
        advice: 'Avoid transit through this corridor if walking or cycling.',
      },
      {
        id: 'poi-5',
        name: 'Lakeside Residential Sector 7',
        type: 'residential',
        lat: lat + 0.005,
        lon: lon - 0.022,
        aqi: Math.round(airData.aqi * 0.82),
        pm25: Math.round(airData.pm25 * 0.8),
        notes: 'Buffer zone with low vehicular throughput.',
        advice: 'Ideal window ventilation zone during afternoon hours.',
      },
    ];

    // Add main city center pulse marker
    const cat = getAqiCategory(airData.aqi);
    const centerCircle = L.circle([lat, lon], {
      color: cat.color,
      fillColor: cat.color,
      fillOpacity: 0.25,
      radius: 1200,
      weight: 2,
    }).addTo(map);

    centerCircle.bindPopup(`
      <div style="font-family: Inter, sans-serif; padding: 4px;">
        <h4 style="font-weight: 800; margin: 0 0 4px 0; font-size: 14px;">${currentLocation.name} Center</h4>
        <p style="margin: 0; font-size: 12px; color: ${cat.color}; font-weight: 700;">Live AQI: ${airData.aqi} (${cat.label})</p>
        <p style="margin: 4px 0 0 0; font-size: 11px; color: #666;">PM2.5: ${airData.pm25} µg/m³</p>
      </div>
    `);

    // Add POIs
    pois.forEach((poi) => {
      const poiCat = getAqiCategory(poi.aqi);

      const marker = L.circleMarker([poi.lat, poi.lon], {
        radius: 10,
        fillColor: poiCat.color,
        color: '#FFFFFF',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.9,
      }).addTo(map);

      marker.on('click', () => {
        setSelectedPoi(poi);
      });

      marker.bindTooltip(`<b>${poi.name}</b><br/>AQI ${poi.aqi} • ${poi.type}`, {
        direction: 'top',
        offset: [0, -10],
      });
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [currentLocation, airData]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
            Urban Pollution Heatmap & Hotspots
          </h1>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Spatial monitoring of emission plumes, green buffers, schools, and healthcare facilities.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-1 rounded-2xl shadow-subtle">
          {[
            { id: 'all', label: 'All Markers' },
            { id: 'schools', label: 'Schools' },
            { id: 'hospitals', label: 'Hospitals' },
            { id: 'hotspots', label: 'Hotspots' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                activeFilter === f.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-forest-50 dark:hover:bg-forest-800/40'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Container & Inspection Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Leaflet Map Card */}
        <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-surface-light-border dark:border-surface-dark-border shadow-elevated bg-white dark:bg-surface-dark-card relative h-[520px]">
          <div ref={mapContainerRef} className="w-full h-full" />

          {/* Severity Legend Overlay */}
          <div className="absolute bottom-5 left-5 z-20 p-3 rounded-2xl bg-white/95 dark:bg-surface-dark-card/95 border border-surface-light-border dark:border-surface-dark-border shadow-card backdrop-blur-md text-[11px] space-y-1.5">
            <span className="font-bold text-forest-900 dark:text-white block uppercase tracking-wider text-[10px]">
              AQI Severity Scale
            </span>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#16A36A]" />
              <span>Good (0–50)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EAB308]" />
              <span>Moderate (51–100)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#F97316]" />
              <span>Poor (101–200)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
              <span>Very Poor (201–300)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#881337]" />
              <span>Severe (300+)</span>
            </div>
          </div>
        </div>

        {/* Selected POI Inspector Panel */}
        <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 pb-3 border-b border-surface-light-border dark:border-surface-dark-border mb-4">
              <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-bold text-sm text-forest-900 dark:text-white">
                Location Analysis Inspector
              </h3>
            </div>

            {selectedPoi ? (
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                    {selectedPoi.type}
                  </span>
                  <h4 className="text-base font-bold text-forest-900 dark:text-white">{selectedPoi.name}</h4>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40">
                    <span className="text-[10px] text-gray-400 block uppercase">Sampled AQI</span>
                    <span className="text-xl font-extrabold text-forest-900 dark:text-white">{selectedPoi.aqi}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-forest-50 dark:bg-forest-950/40 border border-forest-100 dark:border-forest-800/40">
                    <span className="text-[10px] text-gray-400 block uppercase">PM2.5 Level</span>
                    <span className="text-xl font-extrabold text-forest-900 dark:text-white">{selectedPoi.pm25} µg/m³</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-surface-dark border border-surface-light-border dark:border-surface-dark-border space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Environmental Context</span>
                  <p className="text-xs text-forest-800 dark:text-gray-300 leading-relaxed">{selectedPoi.notes}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/50 dark:border-emerald-800/40 space-y-1">
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 uppercase">
                    AI Safeguard Recommendation
                  </span>
                  <p className="text-xs text-emerald-900 dark:text-emerald-200 leading-relaxed">{selectedPoi.advice}</p>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400 space-y-2">
                <MapPin className="w-8 h-8 mx-auto opacity-40 text-emerald-500" />
                <p className="text-xs">Click any marker or hotspot on the map to inspect micro-climate pollution data and tailored health advisories.</p>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-surface-light-border dark:border-surface-dark-border">
            <button
              onClick={() => setActiveView('routes')}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-sm text-center"
            >
              Plan Clean Route to this Area
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

