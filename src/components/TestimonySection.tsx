import { useState, useEffect, FormEvent } from "react";
import { MessageSquare, ThumbsUp, ThumbsDown, User, Send, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Testimony } from "../types";
import { useAuth } from "../contexts/AuthContext";
import { cn } from "../lib/utils";

interface TestimonySectionProps {
  billId: number;
}

export function TestimonySection({ billId }: TestimonySectionProps) {
  const { user, signIn } = useAuth();
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);
  const [content, setContent] = useState("");
  const [position, setPosition] = useState<"support" | "oppose" | "neutral">("neutral");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/bills/${billId}/testimonies`)
      .then(res => res.json())
      .then(data => {
        setTestimonies(data);
        setLoading(false);
      });
  }, [billId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) {
      signIn();
      return;
    }
    if (!content.trim()) return;

    setSubmitting(true);
    try {
      const response = await fetch(`/api/bills/${billId}/testimonies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_name: user.displayName || "Anonymous",
          user_photo: user.photoURL,
          content,
          position
        })
      });

      if (response.ok) {
        const newTestimony = await response.json();
        setTestimonies([newTestimony, ...testimonies]);
        setContent("");
        setPosition("neutral");
      }
    } catch (error) {
      console.error("Error posting testimony:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-bold flex items-center gap-2">
          <MessageSquare className="w-6 h-6 text-civic-blue" />
          Public Testimony
        </h2>
        <span className="text-sm text-slate-500 font-medium">{testimonies.length} testimonies</span>
      </div>

      {/* Testimony Form */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        {user ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <img src={user.photoURL || ""} alt={user.displayName || ""} className="w-8 h-8 rounded-full border border-slate-200" />
              <span className="text-sm font-bold text-slate-700">Posting as {user.displayName}</span>
            </div>
            
            <div className="flex gap-2 mb-4">
              {(["support", "neutral", "oppose"] as const).map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setPosition(pos)}
                  className={cn(
                    "flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all border",
                    position === pos 
                      ? pos === "support" ? "bg-green-50 text-green-700 border-green-200" :
                        pos === "oppose" ? "bg-red-50 text-red-700 border-red-200" :
                        "bg-slate-50 text-slate-700 border-slate-200"
                      : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                  )}
                >
                  {pos}
                </button>
              ))}
            </div>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your perspective on this bill..."
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:ring-2 focus:ring-civic-blue outline-none min-h-[120px] transition-all"
            />
            
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submitting || !content.trim()}
                className="px-6 py-2.5 bg-civic-blue text-white rounded-xl text-sm font-bold hover:bg-opacity-90 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {submitting ? "Posting..." : "Post Testimony"}
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          <div className="py-8 text-center">
            <p className="text-slate-500 mb-4">Sign in to share your testimony on this bill.</p>
            <button 
              onClick={signIn}
              className="px-6 py-2.5 bg-civic-blue text-white rounded-xl text-sm font-bold hover:bg-opacity-90 transition-all"
            >
              Sign In to Comment
            </button>
          </div>
        )}
      </div>

      {/* Testimony List */}
      <div className="space-y-6">
        {loading ? (
          <div className="py-12 text-center text-slate-400">Loading testimonies...</div>
        ) : testimonies.length > 0 ? (
          <AnimatePresence initial={false}>
            {testimonies.map((testimony) => (
              <motion.div
                key={testimony.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <img src={testimony.user_photo || ""} alt={testimony.user_name} className="w-10 h-10 rounded-full border border-slate-200" />
                    <div>
                      <div className="text-sm font-bold text-slate-900">{testimony.user_name}</div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        <Clock className="w-3 h-3" />
                        {new Date(testimony.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border",
                    testimony.position === "support" ? "bg-green-50 text-green-700 border-green-100" :
                    testimony.position === "oppose" ? "bg-red-50 text-red-700 border-red-100" :
                    "bg-slate-50 text-slate-600 border-slate-200"
                  )}>
                    {testimony.position}
                  </span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">
                  {testimony.content}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        ) : (
          <div className="py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <p className="text-slate-400 text-sm">No testimonies shared yet. Be the first to speak up!</p>
          </div>
        )}
      </div>
    </section>
  );
}
