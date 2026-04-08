import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Bill } from "../types";
import { GoogleGenAI } from "@google/genai";
import { 
  ChevronLeft, 
  Calendar, 
  Users, 
  TrendingUp, 
  AlertCircle, 
  FileText, 
  MessageSquare,
  Share2,
  ExternalLink,
  BookOpen,
  Info,
  Bell,
  ThumbsUp,
  ThumbsDown,
  CheckCircle2,
  Languages,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { TestimonyDrafter } from "../components/TestimonyDrafter";
import { TestimonySection } from "../components/TestimonySection";
import { useAuth } from "../contexts/AuthContext";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const NYC_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Español (Spanish)" },
  { code: "zh", name: "中文 (Chinese)" },
  { code: "ru", name: "Русский (Russian)" },
  { code: "bn", name: "বাংলা (Bengali)" },
  { code: "ht", name: "Kreyòl Ayisyen (Haitian Creole)" },
  { code: "ko", name: "한국어 (Korean)" },
  { code: "ar", name: "العربية (Arabic)" },
  { code: "ur", name: "اردو (Urdu)" },
  { code: "fr", name: "Français (French)" }
];

export function BillDetail() {
  const { id } = useParams();
  const { user, signIn } = useAuth();
  const [bill, setBill] = useState<Bill | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDrafter, setShowDrafter] = useState(false);
  const [userVote, setUserVote] = useState<string | null>(null);
  const [shareSuccess, setShareSuccess] = useState(false);
  
  const [selectedLang, setSelectedLang] = useState("en");
  const [translatedSummary, setTranslatedSummary] = useState("");
  const [translating, setTranslating] = useState(false);

  useEffect(() => {
    fetch(`/api/bills/${id}`)
      .then(res => res.json())
      .then(data => {
        setBill(data);
        setTranslatedSummary(data.plain_language.plain_language_summary);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (!bill || selectedLang === "en") {
      if (bill) setTranslatedSummary(bill.plain_language.plain_language_summary);
      return;
    }

    async function translate() {
      setTranslating(true);
      try {
        const langName = NYC_LANGUAGES.find(l => l.code === selectedLang)?.name || "the selected language";
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Translate the following NYC legislation summary into ${langName}. 
          Keep the tone professional and clear for residents.
          
          Summary: ${bill?.plain_language.plain_language_summary}`,
          config: {
            systemInstruction: "You are a professional translator for the City of New York. Your goal is to provide accurate, culturally sensitive, and easy-to-understand translations of government documents."
          }
        });
        setTranslatedSummary(response.text || "Translation failed.");
      } catch (error) {
        console.error("Translation error:", error);
        setTranslatedSummary("An error occurred during translation.");
      } finally {
        setTranslating(false);
      }
    }

    translate();
  }, [selectedLang, bill]);

  const handleVote = async (sentiment: 'support' | 'oppose') => {
    if (!user) {
      signIn();
      return;
    }
    // For demo without Firebase, we just update local state
    setUserVote(userVote === sentiment ? null : sentiment);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `CivicPulse: ${bill?.bill_name}`,
          text: bill?.plain_language.one_sentence_summary,
          url: window.location.href,
        });
      } catch (error) {
        console.error("Error sharing:", error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 2000);
    }
  };

  if (loading) return <div className="p-20 text-center">Loading bill details...</div>;
  if (!bill) return <div className="p-20 text-center">Bill not found.</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-civic-blue mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-civic-blue/10 text-civic-blue text-xs font-bold rounded-full">
                {bill.matter_type_name}
              </span>
              <span className="text-sm font-mono text-slate-500">{bill.bill_file}</span>
            </div>
            <h1 className="text-3xl md:text-4xl mb-6 leading-tight">{bill.bill_name}</h1>
            
            <div className="glass-card p-6 bg-blue-50/50 border-blue-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h3 className="flex items-center gap-2 text-civic-blue font-bold">
                  <BookOpen className="w-5 h-5" />
                  Plain Language Summary
                </h3>
                
                <div className="flex items-center gap-2 bg-white border border-blue-100 rounded-xl px-3 py-1.5 shadow-sm">
                  <Languages className="w-4 h-4 text-slate-400" />
                  <select 
                    value={selectedLang}
                    onChange={(e) => setSelectedLang(e.target.value)}
                    className="text-xs font-bold text-slate-600 bg-transparent border-none focus:ring-0 outline-none cursor-pointer"
                  >
                    {NYC_LANGUAGES.map(lang => (
                      <option key={lang.code} value={lang.code}>{lang.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedLang}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "text-slate-700 leading-relaxed mb-4 min-h-[80px]",
                      translating && "opacity-50 grayscale blur-[1px]"
                    )}
                  >
                    {translatedSummary}
                  </motion.div>
                </AnimatePresence>
                
                {translating && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg border border-blue-50 flex items-center gap-2">
                      <Loader2 className="w-4 h-4 text-civic-blue animate-spin" />
                      <span className="text-xs font-bold text-civic-blue">Translating...</span>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-slate-600 text-sm leading-relaxed italic border-t border-blue-100 pt-4 mt-4">
                {bill.plain_language.one_sentence_summary}
              </p>
            </div>
          </section>

          <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h2 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              Civic Sentiment
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => handleVote('support')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl text-lg font-bold transition-all border-2",
                  userVote === 'support' 
                    ? "bg-green-600 text-white border-green-600 shadow-lg shadow-green-200" 
                    : "bg-white text-slate-600 border-slate-100 hover:border-green-600 hover:text-green-600"
                )}
              >
                <ThumbsUp className="w-6 h-6" />
                I Support This
              </button>
              <button 
                onClick={() => handleVote('oppose')}
                className={cn(
                  "flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl text-lg font-bold transition-all border-2",
                  userVote === 'oppose' 
                    ? "bg-red-600 text-white border-red-600 shadow-lg shadow-red-200" 
                    : "bg-white text-slate-600 border-slate-100 hover:border-red-600 hover:text-red-600"
                )}
              >
                <ThumbsDown className="w-6 h-6" />
                I Oppose This
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-slate-400">
              Your sentiment helps us track community momentum and is shared anonymously with representatives.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-2xl flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-civic-blue" />
              Impact Analysis
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200">
                <div className="text-xs font-bold text-slate-400 uppercase mb-2">Residents Affected</div>
                <div className="text-lg font-display font-bold text-civic-blue">
                  {bill.impact.population_estimate.toLocaleString()} residents
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-slate-200">
                <div className="text-xs font-bold text-slate-400 uppercase mb-2">Impact Score</div>
                <div className="flex items-center gap-2">
                  <div className="text-lg font-display font-bold text-red-600">{bill.impact.impact_score}/10</div>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500" 
                      style={{ width: `${bill.impact.impact_score * 10}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-2xl bg-green-50 border border-green-100">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-green-900">Who Benefits?</h4>
                  <p className="text-sm text-green-800">{bill.plain_language.who_benefits}</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-2xl bg-orange-50 border border-orange-100">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-bold text-orange-900">Who Pays?</h4>
                  <p className="text-sm text-orange-800">{bill.plain_language.who_may_pay}</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
              <span className="font-bold">Impact Reason:</span> {bill.impact.impact_reason}
            </div>
          </section>

          <TestimonySection billId={bill.bill_id} />

          <section className="space-y-4">
            <h2 className="text-2xl flex items-center gap-2">
              <Info className="w-6 h-6 text-civic-blue" />
              Jargon Explainer
            </h2>
            <div className="grid gap-3">
              {bill.plain_language.jargon_terms.map((j, i) => (
                <div key={i} className="p-4 bg-white border border-slate-200 rounded-xl">
                  <span className="font-bold text-civic-blue">{j.term}:</span>
                  <span className="ml-2 text-slate-600 text-sm">{j.definition}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="glass-card p-6 sticky top-24">
            <div className="mb-6">
              <div className="text-xs font-bold text-slate-400 uppercase mb-4">Current Status</div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span className="font-bold text-slate-700">{bill.matter_status_name}</span>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Introduced</span>
                <span className="font-medium">{bill.intro_date}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Next Event</span>
                <span className="font-medium text-civic-blue">{bill.snapshot.next_event_date || "TBD"}</span>
              </div>
              <div className="text-xs text-slate-400 text-right italic">
                {bill.snapshot.next_event_body_name}
              </div>
              <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-100">
                <span className="text-slate-500">Sponsors</span>
                <span className="font-medium">{bill.snapshot.sponsor_count}</span>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => setShowDrafter(true)}
                className="w-full py-3 bg-civic-blue text-white rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Draft Testimony
              </button>
              <button className="w-full py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                <Bell className="w-4 h-4" />
                Track this Bill
              </button>
              <div className="flex gap-2">
                <button 
                  onClick={handleShare}
                  className="flex-1 py-2 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold flex items-center justify-center gap-1"
                >
                  {shareSuccess ? <CheckCircle2 className="w-3 h-3 text-green-600" /> : <Share2 className="w-3 h-3" />}
                  {shareSuccess ? "Copied!" : "Share"}
                </button>
                <button className="flex-1 py-2 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
                  <ExternalLink className="w-3 h-3" /> Legistar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showDrafter && (
          <TestimonyDrafter 
            bill={bill} 
            onClose={() => setShowDrafter(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
