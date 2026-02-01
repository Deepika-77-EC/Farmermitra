import { useState } from "react";
import { motion } from "framer-motion";
import { Beaker, Loader2, Leaf, Droplets, FlaskConical, Calendar, AlertCircle, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { VoiceSuggestion } from "./VoiceSuggestion";

interface FertilizerResult {
  nutrient_status: {
    nitrogen: { value: number; status: string; unit: string };
    phosphorus: { value: number; status: string; unit: string };
    potassium: { value: number; status: string; unit: string };
  };
  soil_analysis: { ph: string; organic_matter: string; drainage: string };
  recommendations: {
    primary: { name: string; dosage: string; timing: string; method: string }[];
    secondary: { name: string; dosage: string; timing: string; method: string }[];
    organic: { name: string; dosage: string; benefits: string }[];
  };
  application_schedule: { stage: string; fertilizers: string[]; timing: string }[];
  precautions: string[];
  estimated_cost: { fertilizers: string; organic_inputs: string; total: string };
}

const soilTypes = [
  "Red Soil",
  "Black Soil", 
  "Alluvial Soil",
  "Laterite Soil",
  "Sandy Soil",
  "Clay Soil",
  "Loamy Soil"
];

export const FertilizerRecommendation = () => {
  const [nitrogen, setNitrogen] = useState("");
  const [phosphorus, setPhosphorus] = useState("");
  const [potassium, setPotassium] = useState("");
  const [soilType, setSoilType] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FertilizerResult | null>(null);
  const { toast } = useToast();

  const handleSubmit = async () => {
    if (!nitrogen || !phosphorus || !potassium || !soilType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all NPK values and select soil type",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
  `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/recommend-fertilizer`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nitrogen: Number(nitrogen),
      phosphorus: Number(phosphorus),
      potassium: Number(potassium),
      soilType,
    }),
  }
);

      if (!response.ok) {
        throw new Error("Failed to get recommendation");
      }

      const data = await response.json();
      setResult(data);
      
      // Save to localStorage for report
      const reportDataStore = JSON.parse(localStorage.getItem("farmerReportData") || "{}");
      reportDataStore.fertilizerPlan = {
        nitrogen: data.nutrient_status.nitrogen,
        phosphorus: data.nutrient_status.phosphorus,
        potassium: data.nutrient_status.potassium,
        soilType,
        recommendations: data.recommendations.primary.map((f: any) => f.name),
      };
      localStorage.setItem("farmerReportData", JSON.stringify(reportDataStore));
      
      toast({
        title: "Recommendation Ready",
        description: "Fertilizer plan generated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate recommendation",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "low": return "text-red-500";
      case "medium": return "text-yellow-500";
      case "high": return "text-green-500";
      default: return "text-muted-foreground";
    }
  };

  const getVoiceText = () => {
    if (!result) return "";
    const primary = result.recommendations.primary.map(f => `${f.name} at ${f.dosage}`).join(". ");
    const organic = result.recommendations.organic.map(f => `${f.name} at ${f.dosage}`).join(". ");
    return `Based on your soil analysis with ${soilType}, your nitrogen level is ${result.nutrient_status.nitrogen.status}, phosphorus is ${result.nutrient_status.phosphorus.status}, and potassium is ${result.nutrient_status.potassium.status}. Primary fertilizer recommendations are: ${primary}. For organic options: ${organic}. Estimated total cost is ${result.estimated_cost.total}.`;
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <FlaskConical className="w-8 h-8 text-primary" /> Fertilizer Recommendation
        </h1>
        <p className="text-muted-foreground">Enter your soil NPK values and type for personalized fertilizer plan</p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Beaker className="w-5 h-5 text-primary" /> NPK Values (kg/ha)
          </h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Nitrogen (N)</label>
              <Input
                type="number"
                placeholder="e.g., 250"
                value={nitrogen}
                onChange={(e) => setNitrogen(e.target.value)}
                className="bg-background/50"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Phosphorus (P)</label>
              <Input
                type="number"
                placeholder="e.g., 15"
                value={phosphorus}
                onChange={(e) => setPhosphorus(e.target.value)}
                className="bg-background/50"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-1 block">Potassium (K)</label>
              <Input
                type="number"
                placeholder="e.g., 180"
                value={potassium}
                onChange={(e) => setPotassium(e.target.value)}
                className="bg-background/50"
              />
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Droplets className="w-5 h-5 text-primary" /> Soil Type
          </h3>
          <Select value={soilType} onValueChange={setSoilType}>
            <SelectTrigger className="bg-background/50">
              <SelectValue placeholder="Select soil type" />
            </SelectTrigger>
            <SelectContent>
              {soilTypes.map((type) => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <div className="mt-6">
            <p className="text-sm text-muted-foreground mb-3">Quick NPK Guide:</p>
            <div className="space-y-2 text-xs">
              <p><span className="text-red-500">Low N:</span> &lt;280 kg/ha</p>
              <p><span className="text-red-500">Low P:</span> &lt;10 kg/ha</p>
              <p><span className="text-red-500">Low K:</span> &lt;108 kg/ha</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-card p-6 rounded-2xl flex flex-col justify-between" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-primary" /> Get Recommendation
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Our AI will analyze your soil data and provide a comprehensive fertilizer plan tailored for Karnataka region.
            </p>
          </div>
          <Button onClick={handleSubmit} disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...
              </>
            ) : (
              "Get Fertilizer Plan"
            )}
          </Button>
        </motion.div>
      </div>

      {result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-display font-bold">Your Fertilizer Plan</h2>
            <VoiceSuggestion text={getVoiceText()} />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {Object.entries(result.nutrient_status).map(([nutrient, data]) => (
              <div key={nutrient} className="glass-card p-4 rounded-xl">
                <p className="text-sm text-muted-foreground capitalize">{nutrient}</p>
                <p className="text-2xl font-bold">{data.value} <span className="text-sm font-normal">{data.unit}</span></p>
                <p className={`text-sm font-medium capitalize ${getStatusColor(data.status)}`}>{data.status}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="font-semibold mb-4 text-primary">Primary Fertilizers</h3>
              <div className="space-y-4">
                {result.recommendations.primary.map((fert, i) => (
                  <div key={i} className="border-b border-border pb-3 last:border-0">
                    <p className="font-medium">{fert.name}</p>
                    <p className="text-sm text-muted-foreground">Dosage: {fert.dosage}</p>
                    <p className="text-sm text-muted-foreground">Timing: {fert.timing}</p>
                    <p className="text-sm text-muted-foreground">Method: {fert.method}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <h3 className="font-semibold mb-4 text-green-500">Organic Options</h3>
              <div className="space-y-4">
                {result.recommendations.organic.map((fert, i) => (
                  <div key={i} className="border-b border-border pb-3 last:border-0">
                    <p className="font-medium">{fert.name}</p>
                    <p className="text-sm text-muted-foreground">Dosage: {fert.dosage}</p>
                    <p className="text-sm text-green-500/80">{fert.benefits}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" /> Application Schedule
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              {result.application_schedule.map((stage, i) => (
                <div key={i} className="bg-muted/30 p-4 rounded-xl">
                  <p className="font-medium text-primary">{stage.stage}</p>
                  <p className="text-sm text-muted-foreground mb-2">{stage.timing}</p>
                  <div className="space-y-1">
                    {stage.fertilizers.map((f, j) => (
                      <p key={j} className="text-xs bg-primary/10 px-2 py-1 rounded">{f}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-2xl">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-orange-500" /> Precautions
              </h3>
              <ul className="space-y-2">
                {result.precautions.map((p, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="text-orange-500 mt-1">⚠</span> {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 rounded-2xl">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <IndianRupee className="w-5 h-5 text-primary" /> Estimated Cost
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fertilizers:</span>
                  <span>{result.estimated_cost.fertilizers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Organic Inputs:</span>
                  <span>{result.estimated_cost.organic_inputs}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
                  <span>Total:</span>
                  <span className="text-primary">{result.estimated_cost.total}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
