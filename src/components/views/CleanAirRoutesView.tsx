import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import {
  Route,
  Navigation,
  Car,
  Bike,
  Footprints,
  Shield,
  Clock,
  Sparkles,
  ArrowRight,
  TrendingDown,
  Info,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { searchCities } from '../../services/geocodingService';
import { calculateRouteAlternatives } from '../../services/routeService';
import { RouteAlternative } from '../../types';
import { calculateCigaretteEquivalent } from '../../utils/formulas';

export const CleanAirRoutesView: React.FC = () => {
  const { currentLocation, airData, setFormulaModalOpen } = useApp();

  const [mode, setMode] = useState<'driving' | 'walking' | 'cycling'>('driving');
  const [startQuery, setStartQuery] = useState(`${currentLocation.name} Central`);
  const [destQuery, setDestQuery] = useState(`${currentLocation.name} Tech Park`);

  const [routes, setRoutes] = useState<RouteAlternative[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<string>('clean_air');
  const [isCalculating, setIsCalculating] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const polylineLayerGroupRef = useRef<L.LayerGroup | null>(null);

  // Compute routes
  const handleCalculateRoutes = async () => {
    setIsCalculating(true);
    try {
      const startLat = currentLocation.lat;
      const startLon = currentLocation.lon;
      const endLat = currentLocation.lat + 0.055;
      const endLon = currentLocation.lon + 0.048;

      const results = await calculateRouteAlternatives({
        startLat,
        startLon,
        endLat,
        endLon,
        mode,
        baselinePm25: airData.pm25,
      });

      setRoutes(results);
      if (results.length > 0) {
        setSelectedRouteId(results[0].id);
      }
    } catch (e) {
      console.warn('Routing error:', e);
    } finally {
      setIsCalculating(false);
    }
  };

  useEffect(() => {
    handleCalculateRoutes();
  }, [currentLocation, mode]);

  // Leaflet Map Rendering
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [currentLocation.lat + 0.025, currentLocation.lon + 0.025],
        zoom: 12,
      });
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19,
      }).addTo(map);

      polylineLayerGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;
    const layerGroup = polylineLayerGroupRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    if (routes.length === 0) return;

    const bounds = L.latLngBounds([]);

    // Draw all routes
    routes.forEach((r) => {
      const isSelected = r.id === selectedRouteId;
      const isClean = r.tag === 'clean_air';
      const isFast = r.tag === 'fastest';

      const color = isClean ? '#16A36A' : isFast ? '#3B82F6' : '#F59E0B';
      const weight = isSelected ? 6 : 3.5;
      const opacity = isSelected ? 0.95 : 0.45;

      const polyline = L.polyline(r.pathCoordinates, {
        color,
        weight,
        opacity,
        dashArray: isClean && !isSelected ? '6, 6' : undefined,
      }).addTo(layerGroup);

      polyline.on('click', () => setSelectedRouteId(r.id));
      polyline.bindTooltip(`<b>${r.name}</b><br/>Exposure: ${r.totalExposureScore} µg·min`, {
        sticky: true,
      });

      r.pathCoordinates.forEach((coord) => bounds.extend(coord));

      // Draw waypoints with sampled AQI
      if (isSelected && r.aqiWaypoints) {
        r.aqiWaypoints.forEach((wp) => {
          const wpMarker = L.circleMarker([wp.lat, wp.lon], {
            radius: 6,
            color: '#FFFFFF',
            fillColor: color,
            fillOpacity: 1,
            weight: 2,
          }).addTo(layerGroup);

          wpMarker.bindTooltip(
            `<b>${wp.label || 'Waypoint'}</b><br/>Sampled AQI: ${wp.aqi}<br/>PM2.5: ${wp.pm25} µg/m³`,
            { direction: 'top' }
          );
        });
      }
    });

    if (bounds.isValid()) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [routes, selectedRouteId]);

  const activeRoute = routes.find((r) => r.id === selectedRouteId) || routes[0];
  const fastestRoute = routes.find((r) => r.tag === 'fastest') || routes[1];

  const exposureSavings =
    fastestRoute && activeRoute
      ? Math.max(0, fastestRoute.totalExposureScore - activeRoute.totalExposureScore)
      : 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900 dark:text-white tracking-tight">
              AI Clean Air Route Planner
            </h1>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-forest-800 text-emerald-800 dark:text-mint-100">
              Low-Emission Pathfinding
            </span>
          </div>
          <p className="text-xs sm:text-sm text-forest-700/80 dark:text-gray-400 mt-1">
            Samples real-time air pollution across road corridors to minimize cumulative respiratory dosage.
          </p>
        </div>

        <button
          onClick={() => setFormulaModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-white dark:bg-surface-dark-card text-xs font-semibold hover:bg-forest-50 dark:hover:bg-forest-800/40"
        >
          <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Exposure Formula</span>
        </button>
      </div>

      {/* Controls Bar: Origin, Destination, Transit Mode */}
      <div className="rounded-3xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-5 shadow-card space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          {/* Origin */}
          <div className="md:col-span-4 relative">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Start Point (Origin)
            </label>
            <input
              type="text"
              value={startQuery}
              onChange={(e) => setStartQuery(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark text-forest-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
            />
          </div>

          {/* Destination */}
          <div className="md:col-span-4 relative">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Destination
            </label>
            <input
              type="text"
              value={destQuery}
              onChange={(e) => setDestQuery(e.target.value)}
              className="w-full px-3.5 py-2 text-xs rounded-xl border border-surface-light-border dark:border-surface-dark-border bg-gray-50 dark:bg-surface-dark text-forest-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-medium"
            />
          </div>

          {/* Transport Mode Switcher */}
          <div className="md:col-span-4 flex items-end gap-2">
            <div className="flex-1 bg-gray-100 dark:bg-forest-900/60 p-1 rounded-xl flex items-center justify-between">
              {[
                { id: 'driving', label: 'Driving', icon: <Car className="w-3.5 h-3.5" /> },
                { id: 'cycling', label: 'Cycling', icon: <Bike className="w-3.5 h-3.5" /> },
                { id: 'walking', label: 'Walking', icon: <Footprints className="w-3.5 h-3.5" /> },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id as any)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                    mode === m.id
                      ? 'bg-white dark:bg-surface-dark-card text-emerald-700 dark:text-emerald-300 shadow-sm'
                      : 'text-gray-500 hover:text-gray-800 dark:hover:text-white'
                  }`}
                >
                  {m.icon}
                  <span className="hidden sm:inline">{m.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleCalculateRoutes}
              disabled={isCalculating}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors shrink-0"
            >
              {isCalculating ? 'Computing...' : 'Recalculate'}
            </button>
          </div>
        </div>

        {/* Disclaimer Note */}
        <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-forest-950/40 p-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border">
          <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>
            <strong>Scientific Note:</strong> Route exposure values are rigorous spatial estimates derived from ambient grid sampling and road proximity dispersion gradients. They are modeled projections, not personal wearable dosimetry.
          </span>
        </div>
      </div>

      {/* Map and Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Map */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-surface-light-border dark:border-surface-dark-border shadow-elevated bg-white dark:bg-surface-dark-card relative h-[480px]">
          <div ref={mapContainerRef} className="w-full h-full" />

          {/* Map Legend */}
          <div className="absolute top-4 right-4 z-20 p-2.5 rounded-xl bg-white/95 dark:bg-surface-dark-card/95 border border-surface-light-border dark:border-surface-dark-border shadow-card backdrop-blur-md text-[11px] space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-3 h-1 bg-[#16A36A] rounded-full" />
              <span className="font-semibold text-emerald-800 dark:text-emerald-300">Clean Air Corridor</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-1 bg-[#3B82F6] rounded-full" />
              <span>Fastest Arterial</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-1 bg-[#F59E0B] rounded-full" />
              <span>Direct Shortest</span>
            </div>
          </div>
        </div>

        {/* Route Cards & AI Tradeoff Analysis */}
        <div className="lg:col-span-5 space-y-3">
          {routes.map((r) => {
            const isSelected = r.id === selectedRouteId;
            const isClean = r.tag === 'clean_air';
            const isFast = r.tag === 'fastest';

            return (
              <div
                key={r.id}
                onClick={() => setSelectedRouteId(r.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? isClean
                      ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-500 shadow-md ring-1 ring-emerald-500'
                      : 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 shadow-md ring-1 ring-blue-500'
                    : 'bg-white dark:bg-surface-dark-card border-surface-light-border dark:border-surface-dark-border hover:border-gray-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        isClean ? 'bg-emerald-500' : isFast ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                    />
                    <h3 className="font-bold text-xs sm:text-sm text-forest-900 dark:text-white">
                      {r.name}
                    </h3>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      isClean
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-forest-800 dark:text-mint-100'
                        : isFast
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    }`}
                  >
                    {r.tag.replace('_', ' ')}
                  </span>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-4 gap-2 py-2 text-center text-xs border-y border-surface-light-border/60 dark:border-surface-dark-border/60 my-2">
                  <div>
                    <span className="text-[10px] text-gray-400 block">Distance</span>
                    <span className="font-extrabold text-forest-900 dark:text-white tabular-nums">
                      {r.distanceKm} km
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">Time</span>
                    <span className="font-extrabold text-forest-900 dark:text-white tabular-nums">
                      {r.durationMinutes} min
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">Avg PM2.5</span>
                    <span className="font-extrabold text-forest-900 dark:text-white tabular-nums">
                      {r.averagePm25} µg
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">Exposure Dose</span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                      {r.totalExposureScore}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-forest-700/90 dark:text-gray-300 leading-relaxed">
                  {r.tradeoffExplanation}
                </p>
              </div>
            );
          })}

          {/* AI Tradeoff Assessment Box */}
          {activeRoute && (
            <div className="p-4 rounded-2xl bg-emerald-950 text-white border border-emerald-800/60 shadow-card space-y-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  AI Route Tradeoff Summary
                </span>
              </div>
              <p className="text-xs text-gray-200 leading-relaxed">
                Choosing the <strong>{activeRoute.name}</strong> delivers a total particulate inhalation score of{' '}
                <strong>{activeRoute.totalExposureScore} µg/m³·min</strong>.
                {exposureSavings > 0
                  ? ` This protects your respiratory system by avoiding ~${exposureSavings} µg/m³·min of diesel soot compared to the arterial highway.`
                  : ' Note that this route has high diesel particulate exposure; ensure vehicle AC recirculation is on.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

