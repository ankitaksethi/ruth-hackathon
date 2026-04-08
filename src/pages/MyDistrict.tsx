import { useState, useEffect, useRef, FormEvent } from "react";
import { motion } from "motion/react";
import { MapPin, Search, Tag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import * as d3 from "d3";
import { Bill } from "../types";
import { cn } from "../lib/utils";

export function MyDistrict() {
  const [selectedBorough, setSelectedBorough] = useState<string | null>(null);
  const [zipCode, setZipCode] = useState("");
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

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
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = 400;
    const height = 400;

    // More detailed representation of NYC Boroughs
    const boroughs = [
      { id: "Manhattan", path: "M 155 110 L 165 95 L 185 85 L 195 100 L 205 140 L 195 180 L 185 240 L 170 260 L 155 240 L 165 180 Z", color: "#003559" },
      { id: "Bronx", path: "M 185 85 L 210 70 L 240 60 L 270 75 L 260 110 L 230 130 L 205 140 L 195 100 Z", color: "#003559" },
      { id: "Queens", path: "M 205 140 L 230 130 L 260 110 L 300 120 L 340 160 L 360 220 L 340 280 L 300 310 L 260 290 L 220 260 L 205 240 L 195 180 Z", color: "#003559" },
      { id: "Brooklyn", path: "M 170 260 L 205 240 L 220 260 L 260 290 L 300 310 L 280 350 L 240 380 L 190 370 L 160 340 L 150 300 Z", color: "#003559" },
      { id: "Staten Island", path: "M 60 290 L 100 280 L 140 300 L 150 330 L 130 370 L 90 385 L 50 360 L 45 320 Z", color: "#003559" }
    ];

    const tooltip = d3.select("body").append("div")
      .attr("class", "absolute hidden bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold pointer-events-none z-50 shadow-xl")
      .style("opacity", 0);

    svg.selectAll("path")
      .data(boroughs)
      .enter()
      .append("path")
      .attr("d", d => d.path)
      .attr("fill", d => selectedBorough === d.id ? "#FFB800" : d.color)
      .attr("stroke", "#fff")
      .attr("stroke-width", 1.5)
      .attr("class", "cursor-pointer transition-all duration-300")
      .on("mouseover", function(event, d) {
        d3.select(this)
          .attr("fill", selectedBorough === d.id ? "#FFB800" : "#00A8E8")
          .attr("transform", "scale(1.02)")
          .attr("style", "filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.1))");
        
        tooltip.transition().duration(200).style("opacity", .9).style("display", "block");
        tooltip.html(d.id)
          .style("left", (event.pageX + 10) + "px")
          .style("top", (event.pageY - 28) + "px");
      })
      .on("mouseout", function(event, d) {
        d3.select(this)
          .attr("fill", selectedBorough === d.id ? "#FFB800" : d.color)
          .attr("transform", "scale(1)")
          .attr("style", "filter: none");
        
        tooltip.transition().duration(500).style("opacity", 0).style("display", "none");
      })
      .on("click", (event, d) => {
        setSelectedBorough(d.id);
        setZipCode("");
      });

    svg.selectAll("text")
      .data(boroughs)
      .enter()
      .append("text")
      .attr("x", d => getCentroid(d.path)[0])
      .attr("y", d => getCentroid(d.path)[1])
      .attr("text-anchor", "middle")
      .attr("fill", "#fff")
      .attr("font-size", "9px")
      .attr("font-weight", "600")
      .attr("pointer-events", "none")
      .attr("class", "select-none")
      .text(d => d.id);

    return () => {
      tooltip.remove();
    };

  }, [selectedBorough]);

  // Helper to get a rough center for labels
  function getCentroid(path: string) {
    const points = path.replace(/[MLZ]/g, "").trim().split(/\s+/).map(Number);
    let x = 0, y = 0;
    for (let i = 0; i < points.length; i += 2) {
      x += points[i];
      y += points[i + 1];
    }
    return [x / (points.length / 2), y / (points.length / 2)];
  }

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
            <div className="flex justify-center bg-slate-50/50 rounded-3xl p-4">
              <svg 
                ref={svgRef} 
                width="400" 
                height="400" 
                viewBox="0 0 400 400"
                className="max-w-full h-auto drop-shadow-2xl"
              />
            </div>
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
