import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const TOP_CROPS = [
  "Tomato",
  "Onion",
  "Rice",
  "Wheat",
  "Cotton",
  "Maize",
  "Ragi",
  "Sugarcane",
  "Groundnut",
  "Chilli"
];

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { cropName, state = "Karnataka" } = await req.json();

    if (!cropName) {
      return new Response(
        JSON.stringify({ error: "Crop name required", available: TOP_CROPS }),
        { headers: corsHeaders }
      );
    }

    if (!TOP_CROPS.map(c => c.toLowerCase()).includes(cropName.toLowerCase())) {
      return new Response(
        JSON.stringify({
          error: "Crop not supported",
          available: TOP_CROPS
        }),
        { headers: corsHeaders }
      );
    }

    const API_KEY = Deno.env.get("AGMARKET_API_KEY");

    const url =
      `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070` +
      `?api-key=${API_KEY}` +
      `&format=json` +
      `&filters[commodity]=${cropName}` +
      `&filters[state]=${state}`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.records || data.records.length === 0) {
      return new Response(
        JSON.stringify({ error: "No live market data available" }),
        { headers: corsHeaders }
      );
    }

    const records = data.records.slice(0, 5);

    const mandis = records.map((r: any) => ({
      name: r.market,
      price: Number(r.modal_price),
      arrival: r.arrivals || "Moderate"
    }));

    const avgPrice =
      mandis.reduce((sum, m) => sum + m.price, 0) / mandis.length;

    return new Response(
      JSON.stringify({
        crop: cropName,
        currentPrice: Math.round(avgPrice),
        unit: "Quintal",
        mandis,
        history: [],
        forecast: {
          trend: "stable",
          prediction: Math.round(avgPrice * 1.05),
          confidence: 65
        },
        bestTime: "Morning auction hours (9 AM – 12 PM)",
        lastUpdated: new Date().toISOString(),
        source: "AGMARKNET – Govt of India"
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch market prices" }),
      { status: 500, headers: corsHeaders }
    );
  }
});
