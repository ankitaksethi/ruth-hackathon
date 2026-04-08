import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Tag, ThumbsUp, ThumbsDown } from "lucide-react";
import { Bill } from "../types";
import { cn } from "../lib/utils";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";

interface BillCardProps {
  bill: Bill;
}

export function BillCard({ bill }: BillCardProps) {
  const { user, signIn } = useAuth();
  const [userVote, setUserVote] = useState<string | null>(null);

  const handleVote = async (sentiment: 'support' | 'oppose') => {
    if (!user) {
      signIn();
      return;
    }
    // For demo without Firebase, we just update local state
    setUserVote(userVote === sentiment ? null : sentiment);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="glass-card p-6 flex flex-col h-full group"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
          {bill.bill_file}
        </span>
        <div className={cn(
          "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border",
          bill.snapshot.momentum_score >= 8 ? "momentum-fast" : "momentum-active"
        )}>
          {bill.snapshot.momentum_score >= 8 ? "fast-moving" : "active"}
        </div>
      </div>

      <h3 className="text-lg font-display font-bold mb-2 group-hover:text-civic-blue transition-colors">
        {bill.bill_name}
      </h3>

      <p className="text-sm text-slate-600 line-clamp-2 mb-4">
        {bill.plain_language.one_sentence_summary}
      </p>

      <div className="flex items-center gap-2 mb-6">
        <button 
          onClick={() => handleVote('support')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all border",
            userVote === 'support' 
              ? "bg-green-600 text-white border-green-600" 
              : "bg-white text-slate-600 border-slate-200 hover:border-green-600 hover:text-green-600"
          )}
        >
          <ThumbsUp className="w-3.5 h-3.5" />
          Support
        </button>
        <button 
          onClick={() => handleVote('oppose')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold transition-all border",
            userVote === 'oppose' 
              ? "bg-red-600 text-white border-red-600" 
              : "bg-white text-slate-600 border-slate-200 hover:border-red-600 hover:text-red-600"
          )}
        >
          <ThumbsDown className="w-3.5 h-3.5" />
          Oppose
        </button>
      </div>

      <div className="mt-auto space-y-3">
        <div className="flex flex-wrap gap-2">
          {bill.topics.map(t => (
            <span key={t.topic} className="flex items-center gap-1 text-[10px] font-medium text-civic-blue bg-blue-50 px-2 py-0.5 rounded-full">
              <Tag className="w-3 h-3" />
              {t.topic}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>Next: {bill.snapshot.next_event_date || "TBD"}</span>
          </div>
          <Link 
            to={`/bill/${bill.bill_id}`}
            className="text-xs font-bold text-civic-blue flex items-center gap-1 hover:underline"
          >
            Details
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
