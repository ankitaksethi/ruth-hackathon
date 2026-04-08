import { useState, useEffect } from "react";
import { Bill } from "../types";
import { BillCard } from "../components/BillCard";
import { Search, Filter, SlidersHorizontal } from "lucide-react";
import { motion } from "motion/react";

export function Dashboard() {
  const [bills, setBills] = useState<Bill[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/bills")
      .then(res => res.json())
      .then(data => {
        setBills(data);
        setLoading(false);
      });
  }, []);

  const filteredBills = bills.filter(b => 
    b.bill_name.toLowerCase().includes(search.toLowerCase()) ||
    b.bill_file.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl mb-2">Legislation Tracker</h1>
          <p className="text-slate-500">Real-time updates on NYC Council bills and resolutions.</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search by bill # or keyword..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-civic-blue outline-none transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-64 bg-slate-100 animate-pulse rounded-2xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBills.map(bill => (
            <div key={bill.bill_id}>
              <BillCard bill={bill} />
            </div>
          ))}
          {filteredBills.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <p className="text-slate-500">No bills found matching your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
