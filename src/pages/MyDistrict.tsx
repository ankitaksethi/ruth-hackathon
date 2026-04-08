import { useState, useEffect, useRef, FormEvent } from "react";
import { motion } from "motion/react";
import { MapPin, Search, Tag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Bill } from "../types";
import { cn } from "../lib/utils";

declare global {
  interface Window {
    google?: any;
  }
}

type LatLng = {
  lat: number;
  lng: number;
};

type BoroughMapConfig = {
  center: LatLng;
  zoom: number;
  polygon: LatLng[];
  label: string;
};

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;

const BOROUGH_MAP_CONFIG: Record<string, BoroughMapConfig> = {
  Manhattan: {
    label: "Manhattan",
    center: { lat: 40.7831, lng: -73.9712 },
    zoom: 11,
    polygon: [
      { lat: 40.7015, lng: -74.0186 },
      { lat: 40.7205, lng: -74.0150 },
      { lat: 40.7428, lng: -74.0100 },
      { lat: 40.7645, lng: -74.0020 },
      { lat: 40.7890, lng: -73.9725 },
      { lat: 40.8150, lng: -73.9495 },
      { lat: 40.8505, lng: -73.9315 },
      { lat: 40.8788, lng: -73.9260 },
      { lat: 40.8725, lng: -73.9395 },
      { lat: 40.8460, lng: -73.9425 },
      { lat: 40.8115, lng: -73.9525 },
      { lat: 40.7775, lng: -73.9758 },
      { lat: 40.7450, lng: -73.9955 },
      { lat: 40.7150, lng: -74.0118 },
    ],
  },
  Bronx: {
    label: "Bronx",
    center: { lat: 40.8448, lng: -73.8648 },
    zoom: 11,
    polygon: [
      { lat: 40.7855, lng: -73.9330 },
      { lat: 40.8040, lng: -73.9075 },
      { lat: 40.8200, lng: -73.8820 },
      { lat: 40.8355, lng: -73.8400 },
      { lat: 40.8485, lng: -73.7880 },
      { lat: 40.8805, lng: -73.7800 },
      { lat: 40.9080, lng: -73.8075 },
      { lat: 40.9140, lng: -73.8650 },
      { lat: 40.9005, lng: -73.9155 },
      { lat: 40.8710, lng: -73.9300 },
      { lat: 40.8380, lng: -73.9330 },
      { lat: 40.8085, lng: -73.9330 },
    ],
  },
  Brooklyn: {
    label: "Brooklyn",
    center: { lat: 40.6782, lng: -73.9442 },
    zoom: 11,
    polygon: [
      { lat: 40.7395, lng: -74.0415 },
      { lat: 40.7115, lng: -74.0230 },
      { lat: 40.7005, lng: -74.0135 },
      { lat: 40.6905, lng: -73.9950 },
      { lat: 40.6950, lng: -73.9550 },
      { lat: 40.7075, lng: -73.9300 },
      { lat: 40.7290, lng: -73.9040 },
      { lat: 40.7295, lng: -73.8600 },
      { lat: 40.7085, lng: -73.8420 },
      { lat: 40.6800, lng: -73.8500 },
      { lat: 40.6460, lng: -73.8605 },
      { lat: 40.5995, lng: -73.9120 },
      { lat: 40.5750, lng: -73.9500 },
      { lat: 40.5665, lng: -74.0410 },
      { lat: 40.6030, lng: -74.0425 },
      { lat: 40.6505, lng: -74.0315 },
      { lat: 40.6860, lng: -74.0190 },
    ],
  },
  Queens: {
    label: "Queens",
    center: { lat: 40.7282, lng: -73.7949 },
    zoom: 10,
    polygon: [
      { lat: 40.8005, lng: -73.9620 },
      { lat: 40.7910, lng: -73.9090 },
      { lat: 40.7860, lng: -73.8670 },
      { lat: 40.7685, lng: -73.8300 },
      { lat: 40.7680, lng: -73.7810 },
      { lat: 40.7870, lng: -73.7440 },
      { lat: 40.8000, lng: -73.7005 },
      { lat: 40.7845, lng: -73.7000 },
      { lat: 40.7405, lng: -73.7080 },
      { lat: 40.7040, lng: -73.7095 },
      { lat: 40.6660, lng: -73.7290 },
      { lat: 40.6145, lng: -73.7640 },
      { lat: 40.5900, lng: -73.8190 },
      { lat: 40.5985, lng: -73.8580 },
      { lat: 40.6255, lng: -73.8620 },
      { lat: 40.6620, lng: -73.8450 },
      { lat: 40.7045, lng: -73.8375 },
      { lat: 40.7350, lng: -73.8750 },
      { lat: 40.7610, lng: -73.8990 },
      { lat: 40.7795, lng: -73.9385 },
    ],
  },
  "Staten Island": {
    label: "Staten Island",
    center: { lat: 40.5795, lng: -74.1502 },
    zoom: 11,
    polygon: [
      { lat: 40.6465, lng: -74.2555 },
      { lat: 40.6350, lng: -74.2165 },
      { lat: 40.6210, lng: -74.1800 },
      { lat: 40.6075, lng: -74.1500 },
      { lat: 40.5950, lng: -74.1100 },
      { lat: 40.5710, lng: -74.0750 },
      { lat: 40.5375, lng: -74.0550 },
      { lat: 40.5125, lng: -74.0950 },
      { lat: 40.5030, lng: -74.1370 },
      { lat: 40.5130, lng: -74.1885 },
      { lat: 40.5340, lng: -74.2265 },
      { lat: 40.5675, lng: -74.2530 },
      { lat: 40.6070, lng: -74.2525 },
    ],
  },
};

const DEFAULT_MAP_CENTER = { lat: 40.7128, lng: -73.9352 };

function getGoogleMapsEmbedUrl(selectedBorough: string | null) {
  const query = selectedBorough ? `${selectedBorough}, New York City` : "New York City boroughs";
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=10&output=embed`;
}

function loadGoogleMaps(apiKey: string) {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Window unavailable"));
  }

  if (window.google?.maps) {
    return Promise.resolve(window.google.maps);
  }

  return new Promise<any>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>('script[data-google-maps-loader="true"]');
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(window.google?.maps));
      existingScript.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
    script.async = true;
    script.defer = true;
    script.dataset.googleMapsLoader = "true";
    script.onload = () => resolve(window.google?.maps);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export function MyDistrict() {
  const [selectedBorough, setSelectedBorough] = useState<string | null>(null);
  const [zipCode, setZipCode] = useState("");
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const googleMapRef = useRef<any>(null);
  const boroughOverlaysRef = useRef<Record<string, any>>({});

  // Simple ZIP to Borough mapping for demo
  const zipToBorough: Record<string, string> = {
    "10001": "Manhattan", "10002": "Manhattan", "10003": "Manhattan",
    "11201": "Brooklyn", "11205": "Brooklyn", "11211": "Brooklyn",
    "11101": "Queens", "11102": "Queens", "11372": "Queens",
    "10451": "Bronx", "10452": "Bronx", "10453": "Bronx",
    "10301": "Staten Island", "10302": "Staten Island", "10303": "Staten Island"
  };

  useEffect(() => {
    fetch("/api/bills")
      .then(res => res.json())
      .then(data => {
        setBills(data);
        setLoading(false);
      });
  }, []);

  const handleZipSearch = (e: FormEvent) => {
    e.preventDefault();
    const borough = zipToBorough[zipCode];
    if (borough) {
      setSelectedBorough(borough);
    } else if (zipCode.length === 5) {
      // Fallback or alert if ZIP not in mock mapping
      alert("ZIP code not found in our demo mapping. Try 11201 (Brooklyn) or 10001 (Manhattan).");
    }
  };

  useEffect(() => {
    if (!GOOGLE_MAPS_API_KEY || !mapRef.current) return;

    let isMounted = true;

    loadGoogleMaps(GOOGLE_MAPS_API_KEY)
      .then((maps) => {
        if (!isMounted || !mapRef.current) return;

        if (!googleMapRef.current) {
          const map = new maps.Map(mapRef.current, {
            center: DEFAULT_MAP_CENTER,
            zoom: 10,
            mapTypeControl: false,
            streetViewControl: false,
            fullscreenControl: false,
            gestureHandling: "cooperative",
            styles: [
              { featureType: "administrative", elementType: "labels.text.fill", stylers: [{ color: "#334155" }] },
              { featureType: "poi", stylers: [{ visibility: "off" }] },
              { featureType: "transit", stylers: [{ visibility: "off" }] },
              { featureType: "water", stylers: [{ color: "#dbeafe" }] },
            ],
          });

          googleMapRef.current = map;

          Object.entries(BOROUGH_MAP_CONFIG).forEach(([boroughName, config]) => {
            const polygon = new maps.Polygon({
              paths: config.polygon,
              strokeColor: "#003559",
              strokeOpacity: 0.95,
              strokeWeight: 2,
              fillColor: "#003559",
              fillOpacity: 0.16,
            });

            polygon.setMap(map);
            polygon.addListener("click", () => {
              setSelectedBorough(boroughName);
              setZipCode("");
            });

            boroughOverlaysRef.current[boroughName] = polygon;
          });
        }

        setMapReady(true);
      })
      .catch(() => {
        if (isMounted) {
          setMapReady(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!mapReady || !googleMapRef.current || !window.google?.maps) return;

    const map = googleMapRef.current;
    const maps = window.google.maps;

    Object.entries(boroughOverlaysRef.current).forEach(([boroughName, polygon]) => {
      const overlay = polygon as any;
      overlay.setOptions({
        fillColor: selectedBorough === boroughName ? "#FFB81C" : "#003559",
        fillOpacity: selectedBorough === boroughName ? 0.34 : 0.16,
        strokeColor: selectedBorough === boroughName ? "#FFB81C" : "#003559",
        strokeWeight: selectedBorough === boroughName ? 3 : 2,
      });
    });

    if (selectedBorough) {
      const config = BOROUGH_MAP_CONFIG[selectedBorough];
      map.panTo(config.center);
      map.setZoom(config.zoom);
    } else {
      const bounds = new maps.LatLngBounds();
      Object.values(BOROUGH_MAP_CONFIG).forEach((config) => {
        config.polygon.forEach((point) => bounds.extend(point));
      });
      map.fitBounds(bounds, 24);
    }
  }, [mapReady, selectedBorough]);

  const filteredBills = bills.filter(bill => {
    if (!selectedBorough) return true;
    if (bill.impact.geography_type === "Citywide") return true;
    return bill.impact.geography_id.includes(selectedBorough);
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Left: Map and Search */}
        <div className="lg:w-5/12 lg:sticky lg:top-24 space-y-8">
          <div>
            <h1 className="text-4xl font-display font-bold text-civic-blue mb-4 tracking-tight">My District</h1>
            <p className="text-slate-600 text-lg leading-relaxed">
              Democracy is local. Select your borough or enter a ZIP code to see legislation affecting your immediate community.
            </p>
          </div>

          <form onSubmit={handleZipSearch} className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-civic-blue transition-colors" />
            <input 
              type="text" 
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              placeholder="Enter ZIP code (e.g. 11201)" 
              className="w-full pl-14 pr-4 py-5 bg-white border border-slate-200 rounded-3xl shadow-sm focus:ring-4 focus:ring-blue-50 focus:border-civic-blue outline-none transition-all text-lg"
            />
            <button type="submit" className="hidden">Search</button>
          </form>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50 blur-3xl"></div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">Interactive Borough Map</h3>
            <div className="bg-slate-50/50 rounded-3xl p-4">
              {GOOGLE_MAPS_API_KEY ? (
                <div
                  ref={mapRef}
                  className="w-full h-[420px] rounded-[1.75rem] overflow-hidden border border-slate-200"
                />
              ) : (
                <iframe
                  title="NYC borough map"
                  src={getGoogleMapsEmbedUrl(selectedBorough)}
                  className="w-full h-[420px] rounded-[1.75rem] border border-slate-200"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              )}
            </div>
            {!GOOGLE_MAPS_API_KEY && (
              <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                Add `GOOGLE_MAPS_API_KEY` to your `.env` to enable the fully interactive Google Map with borough overlays.
              </p>
            )}
            {GOOGLE_MAPS_API_KEY && !mapReady && (
              <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                Loading Google Maps...
              </p>
            )}
            {selectedBorough && (
              <div className="mt-5 rounded-2xl bg-blue-50 border border-blue-100 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-1">Map Focus</p>
                <p className="text-sm text-civic-blue font-semibold">
                  Highlighting {selectedBorough} on Google Maps.
                </p>
              </div>
            )}
            <div className="mt-8 flex flex-wrap gap-2">
              {["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"].map(b => (
                <button
                  key={b}
                  onClick={() => {
                    setSelectedBorough(b);
                    setZipCode("");
                  }}
                  className={cn(
                    "px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-300",
                    selectedBorough === b 
                      ? "bg-civic-blue text-white shadow-lg shadow-blue-200 scale-105" 
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  )}
                >
                  {b}
                </button>
              ))}
              {selectedBorough && (
                <button 
                  onClick={() => setSelectedBorough(null)}
                  className="px-4 py-2 rounded-2xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors"
                >
                  Clear Selection
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Bills List */}
        <div className="lg:w-7/12 w-full">
          <div className="flex items-end justify-between mb-10 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-2xl font-display font-bold text-slate-900">
                {selectedBorough ? `Legislation for ${selectedBorough}` : "Citywide Legislation"}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {selectedBorough 
                  ? `Showing bills specifically impacting ${selectedBorough} and citywide initiatives.`
                  : "Showing all active bills currently being tracked."}
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-display font-bold text-civic-blue">{filteredBills.length}</span>
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Bills Found</span>
            </div>
          </div>

          {loading ? (
            <div className="py-32 flex flex-col items-center justify-center text-slate-400">
              <div className="w-12 h-12 border-4 border-slate-100 border-t-civic-blue rounded-full animate-spin mb-4"></div>
              <p className="font-medium">Analyzing local impact...</p>
            </div>
          ) : filteredBills.length > 0 ? (
            <div className="grid gap-8">
              {filteredBills.map((bill, index) => (
                <motion.div
                  key={bill.bill_id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-civic-blue opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-civic-blue bg-blue-50 px-3 py-1.5 rounded-xl">
                        {bill.bill_file}
                      </span>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-xl">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                          {bill.impact.geography_type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-xl text-[10px] font-bold uppercase tracking-wider">
                      <Tag className="w-3 h-3" />
                      {bill.topics[0]?.topic}
                    </div>
                  </div>

                  <h3 className="text-2xl font-display font-bold mb-4 text-slate-900 group-hover:text-civic-blue transition-colors leading-tight">
                    {bill.bill_name}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                    {bill.plain_language.one_sentence_summary}
                  </p>

                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                    <div className="flex items-center gap-6">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Impact Area</span>
                        <span className="text-sm font-bold text-slate-700">{bill.impact.geography_id}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Impact Score</span>
                        <div className="flex items-center gap-1.5">
                          <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-civic-blue rounded-full" 
                              style={{ width: `${bill.impact.impact_score * 10}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-bold text-civic-blue">{bill.impact.impact_score}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Link 
                      to={`/bill/${bill.bill_id}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-civic-blue transition-all shadow-lg shadow-slate-200 hover:shadow-blue-200"
                    >
                      View Report
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-xl font-display font-bold text-slate-900 mb-2">No local bills found</h3>
              <p className="text-slate-500 max-w-xs mx-auto">Try selecting a different borough or searching for a broader area.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
