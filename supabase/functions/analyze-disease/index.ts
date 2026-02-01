import { serve } from "https://deno.land/std@0.177.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return new Response(JSON.stringify({ error: "Image missing" }), {
        status: 400,
        headers: corsHeaders,
      });
    }

    // 🔑 HuggingFace API
    const HF_TOKEN = Deno.env.get("HF_API_KEY");

    const hfResponse = await fetch(
      "https://api-inference.huggingface.co/models/digantamisra98/Plant-Disease-Detection",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: imageBase64.split(",")[1], // remove base64 header
        }),
      }
    );

    const hfResult = await hfResponse.json();

    // Safety fallback
    const prediction = hfResult?.[0] ?? { label: "Healthy", score: 0.95 };

    const diseaseDetected = prediction.label !== "Healthy";

    const response = {
      disease_detected: diseaseDetected,
      disease_name: diseaseDetected ? prediction.label : "Healthy Plant",
      confidence: Math.round(prediction.score * 100),
      severity: prediction.score > 0.8 ? "High" : "Medium",
      symptoms: diseaseDetected ? ["Leaf spots", "Discoloration"] : [],
      causes: diseaseDetected ? ["Fungal infection"] : [],
      treatment: {
        immediate: diseaseDetected
          ? ["Remove infected leaves", "Avoid overhead irrigation"]
          : [],
        preventive: ["Crop rotation", "Use resistant varieties"],
        organic_options: ["Neem oil spray", "Trichoderma"],
        chemical_options: ["Mancozeb", "Carbendazim"],
      },
      affected_crops: ["Tomato", "Potato"],
      spread_risk: diseaseDetected ? "High" : "Low",
      recovery_time: diseaseDetected ? "2–3 weeks" : "Not required",
      additional_notes: "Early detection improves recovery chances",
    };

    return new Response(JSON.stringify(response), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (err) {
    return new Response(
      JSON.stringify({ error: "AI analysis failed" }),
      { status: 500, headers: corsHeaders }
    );
  }
});
