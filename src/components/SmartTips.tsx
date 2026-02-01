import { motion } from "framer-motion";
import { Lightbulb, Bug, Droplets, Sun, Calendar, AlertCircle } from "lucide-react";

export const SmartTips = () => {
  const tips = [
    { icon: Droplets, title: "Irrigation Tip", desc: "Water your crops early morning or late evening to reduce evaporation losses by up to 30%.", category: "Water Management" },
    { icon: Bug, title: "Pest Alert", desc: "Watch for aphid infestations on cotton crops. Use neem-based organic pesticides for early control.", category: "Pest Control" },
    { icon: Sun, title: "Weather Advisory", desc: "Expected sunny week ahead. Good time for harvesting and drying grains.", category: "Weather" },
    { icon: Calendar, title: "Seasonal Reminder", desc: "Prepare land for Rabi sowing. Best time to plant wheat and chickpea is mid-November.", category: "Planning" },
  ];

  const alerts = [
    { severity: "high", title: "Fungal Disease Warning", desc: "High humidity levels favor fungal growth. Apply fungicide preventively on susceptible crops." },
    { severity: "medium", title: "Nutrient Deficiency", desc: "Yellow leaves indicate nitrogen deficiency. Consider foliar application of urea." },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Lightbulb className="w-8 h-8 text-primary" /> Smart Farming Tips
        </h1>
        <p className="text-muted-foreground">AI-generated insights and best practices for your farm</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {tips.map((tip, i) => (
          <motion.div key={i} className="glass-card-hover p-6 rounded-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <tip.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <span className="text-xs text-primary font-medium">{tip.category}</span>
                <h3 className="font-display font-semibold text-lg mt-1">{tip.title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{tip.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <h3 className="font-display font-semibold text-xl mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-warning" /> Disease & Pest Alerts
        </h3>
        <div className="space-y-4">
          {alerts.map((alert, i) => (
            <motion.div key={i} className={`p-4 rounded-xl border ${alert.severity === "high" ? "bg-destructive/10 border-destructive/30" : "bg-warning/10 border-warning/30"}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }}>
              <h4 className={`font-medium ${alert.severity === "high" ? "text-destructive" : "text-warning"}`}>{alert.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{alert.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
