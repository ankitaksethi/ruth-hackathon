import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Dashboard } from "./pages/Dashboard";
import { BillDetail } from "./pages/BillDetail";
import { MyDistrict } from "./pages/MyDistrict";
import { EventsCalendar } from "./pages/EventsCalendar";
import { AuthProvider } from "./contexts/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/bill/:id" element={<BillDetail />} />
              <Route path="/map" element={<MyDistrict />} />
              <Route path="/events" element={<EventsCalendar />} />
            </Routes>
          </main>
          <footer className="bg-white border-t border-slate-200 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-civic-blue rounded flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">CP</span>
                  </div>
                  <span className="font-display font-bold text-civic-blue">CivicPulse NYC</span>
                </div>
                <div className="flex gap-8 text-sm text-slate-500">
                  <a href="#" className="hover:text-civic-blue transition-colors">About</a>
                  <a href="https://council.nyc.gov/legislation/api/" target="_blank" rel="noopener noreferrer" className="hover:text-civic-blue transition-colors">Data Sources</a>
                  <a href="#" className="hover:text-civic-blue transition-colors">Privacy</a>
                  <a href="#" className="hover:text-civic-blue transition-colors">API</a>
                </div>
                <p className="text-xs text-slate-400">
                  © 2026 CivicPulse. Powered by AI and Open Data.
                </p>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}
