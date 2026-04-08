import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { Loader2, Send, Wand2, Copy, Check } from "lucide-react";
import { Bill } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface TestimonyDrafterProps {
  bill: Bill;
  onClose: () => void;
}

export function TestimonyDrafter({ bill, onClose }: TestimonyDrafterProps) {
  const [role, setRole] = useState("");
  const [perspective, setPerspective] = useState("");
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function generateDraft() {
    if (!role || !perspective) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Draft a 2-minute public testimony for NYC Council regarding bill ${bill.bill_file}: "${bill.bill_name}".
        
        My Role: ${role}
        My Perspective: ${perspective}
        
        The testimony should be professional, personal, and clear. Include an introduction, the specific impact on me/my community, and a clear "Support" or "Oppose" stance.`,
        config: {
          systemInstruction: "You are a civic engagement assistant helping NYC residents draft public testimony for City Council hearings. Keep it under 300 words. Use a respectful but firm tone."
        }
      });
      setDraft(response.text || "Failed to generate draft.");
    } catch (error) {
      console.error("AI Error:", error);
      setDraft("An error occurred while generating the draft. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-civic-blue text-white">
          <div>
            <h2 className="text-xl font-display font-bold">AI Testimony Drafter</h2>
            <p className="text-blue-100 text-xs">{bill.bill_file}</p>
          </div>
          <button onClick={onClose} className="text-blue-100 hover:text-white transition-colors">
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {!draft ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Who are you?</label>
                <input 
                  type="text" 
                  placeholder="e.g., A parent in Queens, a small business owner in the Bronx..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-civic-blue outline-none"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">What's your stance and why?</label>
                <textarea 
                  placeholder="e.g., I support this because my neighborhood lacks green space and I'm worried about my kids' health..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-civic-blue outline-none h-32 resize-none"
                  value={perspective}
                  onChange={(e) => setPerspective(e.target.value)}
                />
              </div>
              <button 
                onClick={generateDraft}
                disabled={loading || !role || !perspective}
                className="w-full py-4 bg-civic-blue text-white rounded-2xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
                Generate Draft
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 font-serif text-slate-800 leading-relaxed whitespace-pre-wrap">
                {draft}
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={copyToClipboard}
                  className="flex-1 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
                >
                  {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied!" : "Copy to Clipboard"}
                </button>
                <button 
                  onClick={() => setDraft("")}
                  className="px-6 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
                >
                  Edit Inputs
                </button>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
                <Send className="w-5 h-5 text-civic-blue shrink-0" />
                <p className="text-xs text-blue-800">
                  Ready to submit? <a href="#" className="font-bold underline">Click here</a> to go to the NYC Council testimony portal for this bill.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
