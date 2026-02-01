import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, Loader2, AlertTriangle, CheckCircle2, Bug, Shield, Leaf, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { VoiceSuggestion } from "./VoiceSuggestion";

interface DiseaseResult {
  disease_detected: boolean;
  disease_name: string;
  confidence: number;
  severity: string;
  symptoms: string[];
  causes: string[];
  treatment: {
    immediate: string[];
    preventive: string[];
    organic_options: string[];
    chemical_options: string[];
  };
  affected_crops: string[];
  spread_risk: string;
  recovery_time: string;
  additional_notes: string;
}

export const DiseaseDetection = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload an image less than 10MB",
          variant: "destructive",
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setAnalyzing(true);
    
    try {
      const response = await fetch(
  `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/analyze-disease`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ imageBase64: image }),
  }
);


      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to analyze image");
      }

      const data = await response.json();
      setResult(data);
      
      // Save to localStorage for report
      const reportData = JSON.parse(localStorage.getItem("farmerReportData") || "{}");
      reportData.diseaseDetection = {
        diseaseName: data.disease_name,
        severity: data.severity,
        confidence: data.confidence,
        treatment: data.treatment?.immediate || [],
      };
      localStorage.setItem("farmerReportData", JSON.stringify(reportData));
      
      toast({
        title: "Analysis Complete",
        description: data.disease_detected ? `Detected: ${data.disease_name}` : "No disease detected!",
      });
    } catch (error) {
      console.error("Analysis error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Unable to analyze the image",
        variant: "destructive",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case "low": return "text-green-500 bg-green-500/10";
      case "medium": return "text-yellow-500 bg-yellow-500/10";
      case "high": return "text-orange-500 bg-orange-500/10";
      case "critical": return "text-red-500 bg-red-500/10";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getVoiceText = () => {
    if (!result) return "";
    if (!result.disease_detected) {
      return "Great news! Your plant appears healthy with no visible disease symptoms. Continue with regular care and monitoring.";
    }
    return `Disease detected: ${result.disease_name}. Severity is ${result.severity}. Confidence level: ${result.confidence}%. Symptoms include: ${result.symptoms.join(", ")}. Recommended immediate actions: ${result.treatment.immediate.join(". ")}. For organic treatment, you can use: ${result.treatment.organic_options.join(", ")}.`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Bug className="w-8 h-8 text-primary" /> Disease Detection
        </h1>
        <p className="text-muted-foreground">Upload a leaf image to detect plant diseases using AI</p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div className="glass-card p-6 rounded-2xl" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" /> Upload Leaf Image
          </h3>
          
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="hidden"
          />
          
          {image ? (
            <div className="relative">
              <img src={image} alt="Uploaded leaf" className="w-full h-64 object-cover rounded-xl mb-4" />
              <Button variant="outline" size="sm" className="absolute top-2 right-2" onClick={() => { setImage(null); setResult(null); }}>
                Change
              </Button>
            </div>
          ) : (
            <div 
              className="border-2 border-dashed border-border rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                Click to upload or drag and drop<br />
                <span className="text-sm">PNG, JPG up to 10MB</span>
              </p>
            </div>
          )}
          
          <Button 
            className="w-full mt-4" 
            onClick={analyzeImage} 
            disabled={!image || analyzing}
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Analyzing...
              </>
            ) : (
              <>
                <Leaf className="w-4 h-4 mr-2" /> Analyze Leaf
              </>
            )}
          </Button>
        </motion.div>

        <AnimatePresence mode="wait">
          {result && (
            <motion.div 
              className="glass-card p-6 rounded-2xl"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold flex items-center gap-2">
                  {result.disease_detected ? (
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  )}
                  Analysis Result
                </h3>
                <VoiceSuggestion text={getVoiceText()} />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">{result.disease_name}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(result.severity)}`}>
                    {result.severity}
                  </span>
                </div>

                <div className="flex gap-4">
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Confidence</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-500" 
                          style={{ width: `${result.confidence}%` }} 
                        />
                      </div>
                      <span className="font-bold text-primary">{result.confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Spread Risk</p>
                    <p className={`font-medium ${result.spread_risk === "High" ? "text-red-500" : result.spread_risk === "Medium" ? "text-yellow-500" : "text-green-500"}`}>
                      {result.spread_risk}
                    </p>
                  </div>
                </div>

                {result.symptoms.length > 0 && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Symptoms</p>
                    <div className="flex flex-wrap gap-2">
                      {result.symptoms.map((symptom, i) => (
                        <span key={i} className="px-2 py-1 bg-muted rounded-lg text-xs">{symptom}</span>
                      ))}
                    </div>
                  </div>
                )}

                {result.treatment && (
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                        <Shield className="w-4 h-4" /> Immediate Actions
                      </p>
                      <ul className="space-y-1">
                        {result.treatment.immediate.map((action, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <span className="text-primary mt-1">•</span> {action}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Organic Options</p>
                        <ul className="text-xs space-y-1">
                          {result.treatment.organic_options.map((opt, i) => (
                            <li key={i} className="text-green-500">• {opt}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Chemical Options</p>
                        <ul className="text-xs space-y-1">
                          {result.treatment.chemical_options.map((opt, i) => (
                            <li key={i} className="text-orange-500">• {opt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-border">
                  <p className="text-sm text-muted-foreground">Recovery Time: <span className="text-foreground">{result.recovery_time}</span></p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
