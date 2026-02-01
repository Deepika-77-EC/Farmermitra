import { motion } from "framer-motion";
import { User } from "@supabase/supabase-js";
import { Sprout, CloudRain, BarChart3, Lightbulb, TrendingUp, AlertTriangle } from "lucide-react";

type ActiveSection = "home" | "crop" | "weather" | "market" | "tips" | "profile";

interface DashboardHomeProps {
  user: User | null;
  onNavigate: (section: ActiveSection) => void;
}

export const DashboardHome = ({ user, onNavigate }: DashboardHomeProps) => {
  const cards = [
    { id: "crop" as const, title: "Crop Advisory", icon: Sprout, color: "from-emerald-500 to-green-600", desc: "Get AI recommendations" },
    { id: "weather" as const, title: "Weather Alerts", icon: CloudRain, color: "from-blue-500 to-cyan-600", desc: "Real-time forecasts" },
    { id: "market" as const, title: "Market Prices", icon: BarChart3, color: "from-amber-500 to-orange-600", desc: "Live commodity rates" },
    { id: "tips" as const, title: "Smart Tips", icon: Lightbulb, color: "from-purple-500 to-pink-600", desc: "Daily farming insights" },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-display font-bold mb-2">
          Welcome, <span className="gradient-text">{user?.user_metadata?.full_name || "Farmer"}</span>
        </h1>
        <p className="text-muted-foreground">Your smart farming companion is ready to help.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, i) => (
          <motion.button
            key={card.id}
            onClick={() => onNavigate(card.id)}
            className="glass-card-hover p-6 rounded-2xl text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4`}>
              <card.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-1">{card.title}</h3>
            <p className="text-sm text-muted-foreground">{card.desc}</p>
          </motion.button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold">Today's Highlights</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg">
              <span className="text-sm">Tomato Price</span>
              <span className="text-primary font-semibold">₹45/kg ↑</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-secondary/50 rounded-lg">
              <span className="text-sm">Rice (Paddy)</span>
              <span className="text-muted-foreground font-semibold">₹22/kg →</span>
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <h3 className="font-display font-semibold">Active Alerts</h3>
          </div>
          <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg">
            <p className="text-sm font-medium text-warning">Moderate rainfall expected</p>
            <p className="text-xs text-muted-foreground mt-1">Plan irrigation accordingly for next 3 days</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
