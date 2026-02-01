import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};


// Comprehensive fertilizer recommendation database
const fertilizerDatabase = {
  soilTypes: {
    "Red Soil": { ph: "5.5-6.5", organic_matter: "low", drainage: "good" },
    "Black Soil": { ph: "7.5-8.5", organic_matter: "high", drainage: "poor" },
    "Alluvial Soil": { ph: "6.5-7.5", organic_matter: "medium", drainage: "good" },
    "Laterite Soil": { ph: "5.0-6.0", organic_matter: "low", drainage: "excellent" },
    "Sandy Soil": { ph: "6.0-7.0", organic_matter: "very_low", drainage: "excessive" },
    "Clay Soil": { ph: "6.5-8.0", organic_matter: "high", drainage: "poor" },
    "Loamy Soil": { ph: "6.0-7.0", organic_matter: "medium", drainage: "good" },
  },
  npkRanges: {
    nitrogen: { low: [0, 280], medium: [280, 560], high: [560, 1000] },
    phosphorus: { low: [0, 10], medium: [10, 25], high: [25, 100] },
    potassium: { low: [0, 108], medium: [108, 280], high: [280, 500] },
  }
};

function getNutrientStatus(value: number, type: 'nitrogen' | 'phosphorus' | 'potassium'): string {
  const ranges = fertilizerDatabase.npkRanges[type];
  if (value <= ranges.low[1]) return "low";
  if (value <= ranges.medium[1]) return "medium";
  return "high";
}

function calculateFertilizerRecommendation(npk: { n: number; p: number; k: number }, soilType: string, cropType?: string) {
  const nStatus = getNutrientStatus(npk.n, 'nitrogen');
  const pStatus = getNutrientStatus(npk.p, 'phosphorus');
  const kStatus = getNutrientStatus(npk.k, 'potassium');

  const recommendations = {
    primary: [] as { name: string; dosage: string; timing: string; method: string }[],
    secondary: [] as { name: string; dosage: string; timing: string; method: string }[],
    organic: [] as { name: string; dosage: string; benefits: string }[],
  };

  // Nitrogen recommendations
  if (nStatus === "low") {
    recommendations.primary.push({
      name: "Urea (46-0-0)",
      dosage: "100-120 kg/hectare",
      timing: "Split application: 50% at sowing, 25% at tillering, 25% at flowering",
      method: "Broadcasting followed by light irrigation"
    });
    recommendations.primary.push({
      name: "Ammonium Sulphate (21-0-0-24S)",
      dosage: "80-100 kg/hectare",
      timing: "Basal application",
      method: "Soil incorporation"
    });
  } else if (nStatus === "medium") {
    recommendations.primary.push({
      name: "Urea (46-0-0)",
      dosage: "60-80 kg/hectare",
      timing: "Two split applications",
      method: "Broadcasting"
    });
  }

  // Phosphorus recommendations
  if (pStatus === "low") {
    recommendations.primary.push({
      name: "Single Super Phosphate (SSP) (0-16-0)",
      dosage: "150-200 kg/hectare",
      timing: "Full dose at sowing",
      method: "Drilling near seed zone"
    });
    recommendations.primary.push({
      name: "Di-Ammonium Phosphate (DAP) (18-46-0)",
      dosage: "80-100 kg/hectare",
      timing: "Basal application",
      method: "Placement 5cm below seed"
    });
  } else if (pStatus === "medium") {
    recommendations.secondary.push({
      name: "DAP (18-46-0)",
      dosage: "50-60 kg/hectare",
      timing: "At sowing",
      method: "Drilling"
    });
  }

  // Potassium recommendations
  if (kStatus === "low") {
    recommendations.primary.push({
      name: "Muriate of Potash (MOP) (0-0-60)",
      dosage: "80-100 kg/hectare",
      timing: "50% basal, 50% at flowering",
      method: "Broadcasting"
    });
    recommendations.primary.push({
      name: "Sulphate of Potash (SOP) (0-0-50)",
      dosage: "100-120 kg/hectare",
      timing: "Split application",
      method: "Soil application"
    });
  } else if (kStatus === "medium") {
    recommendations.secondary.push({
      name: "MOP (0-0-60)",
      dosage: "40-50 kg/hectare",
      timing: "At sowing",
      method: "Broadcasting"
    });
  }

  // Organic recommendations based on soil type
  const soilInfo = fertilizerDatabase.soilTypes[soilType as keyof typeof fertilizerDatabase.soilTypes];
  if (soilInfo) {
    if (soilInfo.organic_matter === "low" || soilInfo.organic_matter === "very_low") {
      recommendations.organic.push({
        name: "Farm Yard Manure (FYM)",
        dosage: "10-15 tonnes/hectare",
        benefits: "Improves soil structure, water retention, and microbial activity"
      });
      recommendations.organic.push({
        name: "Vermicompost",
        dosage: "3-5 tonnes/hectare",
        benefits: "Rich in nutrients, improves soil health"
      });
    }
    recommendations.organic.push({
      name: "Green Manure (Dhaincha/Sunhemp)",
      dosage: "Incorporate at 45-60 days",
      benefits: "Adds 60-80 kg N/hectare, improves soil structure"
    });
    recommendations.organic.push({
      name: "Neem Cake",
      dosage: "250-500 kg/hectare",
      benefits: "Pest repellent, slow-release nitrogen"
    });
  }

  return {
    nutrient_status: {
      nitrogen: { value: npk.n, status: nStatus, unit: "kg/ha" },
      phosphorus: { value: npk.p, status: pStatus, unit: "kg/ha" },
      potassium: { value: npk.k, status: kStatus, unit: "kg/ha" }
    },
    soil_analysis: soilInfo || { ph: "unknown", organic_matter: "unknown", drainage: "unknown" },
    recommendations,
    application_schedule: [
      { stage: "Land Preparation", fertilizers: ["FYM", "SSP (full dose)"], timing: "15-20 days before sowing" },
      { stage: "Sowing", fertilizers: ["DAP", "50% MOP", "50% Urea"], timing: "At sowing" },
      { stage: "Vegetative Growth", fertilizers: ["25% Urea"], timing: "25-30 days after sowing" },
      { stage: "Flowering", fertilizers: ["25% Urea", "50% MOP"], timing: "45-50 days after sowing" }
    ],
    precautions: [
      "Do not mix urea with SSP or DAP",
      "Apply fertilizers when soil has adequate moisture",
      "Avoid application during heavy rainfall",
      "Store fertilizers in dry place away from moisture",
      "Use recommended doses only - excess fertilizer is harmful"
    ],
    estimated_cost: {
      fertilizers: "₹8,000 - ₹12,000 per hectare",
      organic_inputs: "₹5,000 - ₹8,000 per hectare",
      total: "₹13,000 - ₹20,000 per hectare"
    }
  };
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { nitrogen, phosphorus, potassium, soilType, cropType } = await req.json();

    if (nitrogen === undefined || phosphorus === undefined || potassium === undefined) {
      throw new Error("NPK values are required");
    }

    if (!soilType) {
      throw new Error("Soil type is required");
    }

    const recommendation = calculateFertilizerRecommendation(
      { 
  n: Number(nitrogen),
  p: Number(phosphorus),
  k: Number(potassium),
},

      soilType,
      cropType
    );

   return new Response(JSON.stringify(recommendation), {
  status: 200,
  headers: { ...corsHeaders, "Content-Type": "application/json" },
});


  } catch (error) {
    console.error("Error in recommend-fertilizer:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
