import { Link } from "react-router-dom";
import { Search, Bell, User, Landmark, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export function Navbar() {
  const { user, signIn, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-civic-blue rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Landmark className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-display font-bold text-civic-blue">CivicPulse</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/dashboard" className="text-sm font-medium text-slate-600 hover:text-civic-blue transition-colors">Legislation</Link>
            <Link to="/events" className="text-sm font-medium text-slate-600 hover:text-civic-blue transition-colors">Events</Link>
            <Link to="/map" className="text-sm font-medium text-slate-600 hover:text-civic-blue transition-colors">My District</Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <img src={user.photoURL || ""} alt={user.displayName || ""} className="w-8 h-8 rounded-full border border-slate-200" />
                  <span className="hidden sm:inline text-sm font-medium text-slate-700">{user.displayName}</span>
                </div>
                <button 
                  onClick={logout}
                  className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={signIn}
                className="flex items-center gap-2 px-3 py-1.5 bg-civic-blue text-white rounded-full text-sm font-medium hover:bg-opacity-90 transition-all"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
