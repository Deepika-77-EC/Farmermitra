import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, TrendingUp, TrendingDown, Minus, MapPin, Search, Loader2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { VoiceSuggestion } from "./VoiceSuggestion";
import { marketMockData } from "@/data/marketMockData";

export const MarketPrices = () => {
  const [cropName, setCropName] = useState("");
  const [cropData, setCropData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const searchCrop = () => {
    if (!cropName.trim()) return;

    setLoading(true);
    const data = marketMockData[cropName.trim().toLowerCase()];
    setTimeout(() => { // simulate loading
      if (data) setCropData(data);
      else setCropData(null);
      setLoading(false);
    }, 300);
  };

  const getVoiceText = () => {
    if (!cropData) return "";
    const mandi = cropData.mandis?.[0];
    return `
Current market price of ${cropData.crop} is ${cropData.currentPrice} rupees per ${cropData.unit}.
Market trend is ${cropData.forecast?.trend || "stable"}.
Expected price is ${cropData.forecast?.prediction || "not available"} rupees.
Best selling time is ${cropData.bestTime}.
Top mandi is ${mandi?.name || "local mandi"} with price ${mandi?.price || cropData.currentPrice} rupees.
`;
  };

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-primary" /> Market Prices
        </h1>
        <p className="text-muted-foreground">Offline demo with mock prices for top 10 crops</p>
      </motion.div>

      <div className="glass-card p-6 rounded-2xl mb-6 flex gap-4">
        <Input
          placeholder="Enter crop name (Tomato, Onion, Rice...)"
          value={cropName}
          onChange={(e) => setCropName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchCrop()}
          className="flex-1"
        />
        <Button onClick={searchCrop} disabled={loading}>
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Search className="w-4 h-4 mr-2" /> Search</>}
        </Button>
      </div>

      {cropData ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">{cropData.crop}</h2>
            <VoiceSuggestion text={getVoiceText()} />
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <div className="glass-card p-4 rounded-xl">
              <p className="text-sm text-muted-foreground">Current Price</p>
              <p className="text-3xl font-bold text-primary">₹{cropData.currentPrice}/{cropData.unit}</p>
            </div>

            <div className="glass-card p-4 rounded-xl">
              <p className="text-sm text-muted-foreground">Trend</p>
              <p className="flex items-center gap-2 font-bold">
                {cropData.forecast.trend === "up" ? <TrendingUp className="text-green-500" /> :
                 cropData.forecast.trend === "down" ? <TrendingDown className="text-red-500" /> : <Minus />}
                {cropData.forecast.trend.toUpperCase()}
              </p>
            </div>

            <div className="glass-card p-4 rounded-xl">
              <p className="text-sm text-muted-foreground">Predicted Price</p>
              <p className="text-xl font-bold">₹{cropData.forecast.prediction}</p>
              <p className="text-xs text-muted-foreground">{cropData.forecast.confidence}% confidence</p>
            </div>

            <div className="glass-card p-4 rounded-xl">
              <p className="text-sm text-muted-foreground">Best Time</p>
              <p className="text-sm">{cropData.bestTime}</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl mb-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><MapPin className="w-4 h-4" /> Mandi Prices</h3>
            {cropData.mandis.map((mandi: any, i: number) => (
              <div key={i} className="flex justify-between items-center p-3 bg-muted/30 rounded-lg mb-2">
                <div>
                  <p className="font-medium">{mandi.name}</p>
                  <p className="text-xs text-muted-foreground">Arrival: {mandi.arrival}</p>
                </div>
                <p className="text-lg font-bold text-primary">₹{mandi.price}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold mb-4">Price History (6 Months)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={cropData.history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                  <Line type="monotone" dataKey="price" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      ) : (
        cropName && !loading && <p className="text-red-500 mt-2">Crop not found. Try: Tomato, Onion, Rice...</p>
      )}
    </div>
  );
};
