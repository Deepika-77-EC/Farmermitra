import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Sprout, Leaf, Droplets, TrendingUp, Loader2 } from "lucide-react";
import { VoiceSuggestion } from "./VoiceSuggestion";

export const CropAdvisory = () => {
  const [soilType, setSoilType] = useState("");
  const [location, setLocation] = useState("");
  const [season, setSeason] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<null | { crop: string; yield: string; fertilizer: string; confidence: number }>(null);

  const handleSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      const recommendations: Record<string, { crop: string; yield: string; fertilizer: string; confidence: number }> = {
        "black-kharif": { crop: "Cotton", yield: "15-20 quintals/hectare", fertilizer: "NPK 20:10:10", confidence: 92 },
        "red-kharif": { crop: "Groundnut", yield: "12-15 quintals/hectare", fertilizer: "SSP + Gypsum", confidence: 88 },
        "alluvial-rabi": { crop: "Wheat", yield: "40-45 quintals/hectare", fertilizer: "Urea + DAP", confidence: 95 },
        "black-rabi": { crop: "Chickpea", yield: "18-22 quintals/hectare", fertilizer: "Rhizobium + SSP", confidence: 90 },
        "red-rabi": { crop: "Jowar", yield: "20-25 quintals/hectare", fertilizer: "DAP + Urea", confidence: 87 },
        "laterite-kharif": { crop: "Rice", yield: "30-35 quintals/hectare", fertilizer: "NPK 15:15:15", confidence: 91 },
        default: { crop: "Rice", yield: "25-30 quintals/hectare", fertilizer: "NPK 15:15:15", confidence: 85 },
      };
      const key = `${soilType}-${season}`;
      const recommendation = recommendations[key] || recommendations.default;
      setResult(recommendation);
      
      // Save to localStorage for report
      const reportData = JSON.parse(localStorage.getItem("farmerReportData") || "{}");
      reportData.cropAdvisory = {
        soilType: soilType.charAt(0).toUpperCase() + soilType.slice(1) + " Soil",
        location: location || "Karnataka",
        season: season.charAt(0).toUpperCase() + season.slice(1),
        recommendedCrop: recommendation.crop,
        expectedYield: recommendation.yield,
        confidence: recommendation.confidence,
      };
      localStorage.setItem("farmerReportData", JSON.stringify(reportData));
      
      setIsLoading(false);
    }, 1500);
  };

  const getVoiceText = () => {
    if (!result) return "";
    return `Based on your ${soilType} soil in ${location || "Karnataka"} during ${season} season, we recommend growing ${result.crop}. Expected yield is ${result.yield}. Use ${result.fertilizer} fertilizer for best results. Our confidence level is ${result.confidence}%.`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Sprout className="w-8 h-8 text-primary" /> Crop Advisory
        </h1>
        <p className="text-muted-foreground">Get AI-powered crop recommendations for your farm</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <h2 className="font-display font-semibold text-xl mb-6">Enter Farm Details</h2>
          <div className="space-y-5">
            <div>
              <Label>Soil Type</Label>
              <Select value={soilType} onValueChange={setSoilType}>
                <SelectTrigger className="mt-2"><SelectValue placeholder="Select soil type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="black">Black Soil</SelectItem>
                  <SelectItem value="red">Red Soil</SelectItem>
                  <SelectItem value="alluvial">Alluvial Soil</SelectItem>
                  <SelectItem value="laterite">Laterite Soil</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Location</Label>
              <Input className="mt-2" placeholder="e.g., Bangalore, Karnataka" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
              <Label>Season</Label>
              <Select value={season} onValueChange={setSeason}>
                <SelectTrigger className="mt-2"><SelectValue placeholder="Select season" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="kharif">Kharif (June-Oct)</SelectItem>
                  <SelectItem value="rabi">Rabi (Nov-Mar)</SelectItem>
                  <SelectItem value="zaid">Zaid (Mar-Jun)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="hero" className="w-full" onClick={handleSubmit} disabled={!soilType || !season || isLoading}>
              {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</> : "Get Recommendation"}
            </Button>
          </div>
        </motion.div>

        <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-semibold text-xl">Recommendation</h2>
            {result && <VoiceSuggestion text={getVoiceText()} />}
          </div>
          {result ? (
            <div className="space-y-4">
              <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                <div className="flex items-center gap-3 mb-2"><Leaf className="w-5 h-5 text-primary" /><span className="font-medium">Recommended Crop</span></div>
                <p className="text-2xl font-display font-bold text-primary">{result.crop}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <TrendingUp className="w-5 h-5 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground">Expected Yield</p>
                  <p className="font-semibold">{result.yield}</p>
                </div>
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <Droplets className="w-5 h-5 text-muted-foreground mb-2" />
                  <p className="text-xs text-muted-foreground">Fertilizer</p>
                  <p className="font-semibold">{result.fertilizer}</p>
                </div>
              </div>
              <div className="p-4 bg-secondary/50 rounded-xl">
                <p className="text-sm text-muted-foreground mb-2">Confidence Score</p>
                <Progress value={result.confidence} className="h-3" />
                <p className="text-right text-sm font-medium mt-1">{result.confidence}%</p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-muted-foreground">
              <p>Enter details to get recommendations</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
