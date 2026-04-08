import { motion } from "motion/react";
import { ArrowRight, Shield, Bell, Zap, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#003559_0%,transparent_50%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-civic-gold/10 text-civic-blue text-sm font-bold mb-6 border border-civic-gold/20">
              <Zap className="w-4 h-4 fill-civic-gold" />
              Now tracking 1,240 active NYC bills
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-civic-blue mb-6 leading-tight">
              Democracy in <span className="text-transparent bg-clip-text bg-gradient-to-r from-civic-blue to-blue-500">Action.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 leading-relaxed">
              CivicPulse translates complex legislation into clear summaries, tracks local impact, and alerts you before the vote happens.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-civic-blue text-white rounded-2xl font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                Explore Legislation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <div className="w-full sm:w-auto flex items-center bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-civic-blue transition-all">
                <MapPin className="text-slate-400 w-5 h-5 mr-2" />
                <input 
                  type="text" 
                  placeholder="Enter your ZIP code" 
                  className="bg-transparent border-none focus:ring-0 text-slate-900 placeholder:text-slate-400 w-full"
                />
                <Link to="/map" className="ml-2 text-civic-blue font-bold text-sm">Find Rep</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Closing the loop on local government.</h2>
            <p className="text-slate-500 max-w-xl mx-auto">We use AI to bridge the gap between dense legalese and the residents it affects every day.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: "Plain Language Summaries",
                desc: "No more dense legal jargon. Get 3-sentence breakdowns of every bill, hearing, and vote."
              },
              {
                icon: Bell,
                title: "Smart Alerts",
                desc: "Pick topics you care about. Get notified via SMS or Email days before a floor vote happens."
              },
              {
                icon: Zap,
                title: "AI Impact Scoring",
                desc: "See exactly how many people in your borough are affected and who benefits from the change."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-civic-gray border border-slate-100 hover:border-civic-blue/20 transition-colors"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <feature.icon className="w-6 h-6 text-civic-blue" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
