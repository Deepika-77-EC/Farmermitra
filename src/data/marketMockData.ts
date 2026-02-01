export const marketMockData: Record<string, any> = {
  tomato: {
    crop: "Tomato",
    currentPrice: 45,
    unit: "kg",
    mandis: [
      { name: "Bangalore", price: 48, arrival: "Heavy" },
      { name: "Hubli", price: 42, arrival: "Moderate" },
      { name: "Mysore", price: 46, arrival: "Heavy" }
    ],
    history: [
      { date: "2024-07", price: 38 },
      { date: "2024-08", price: 42 },
      { date: "2024-09", price: 35 },
      { date: "2024-10", price: 40 },
      { date: "2024-11", price: 48 },
      { date: "2024-12", price: 45 }
    ],
    forecast: { trend: "stable", prediction: 47, confidence: 78 },
    bestTime: "Morning auction hours (9 AM – 12 PM)"
  },
  onion: {
    crop: "Onion",
    currentPrice: 32,
    unit: "kg",
    mandis: [
      { name: "Bangalore", price: 35, arrival: "Moderate" },
      { name: "Hubli", price: 30, arrival: "Heavy" },
      { name: "Chitradurga", price: 28, arrival: "Heavy" }
    ],
    history: [
      { date: "2024-07", price: 28 },
      { date: "2024-08", price: 35 },
      { date: "2024-09", price: 40 },
      { date: "2024-10", price: 38 },
      { date: "2024-11", price: 30 },
      { date: "2024-12", price: 32 }
    ],
    forecast: { trend: "up", prediction: 38, confidence: 72 },
    bestTime: "Store and sell in August-October for premium"
  },
  rice: {
    crop: "Rice",
    currentPrice: 22,
    unit: "kg",
    mandis: [
      { name: "Bangalore", price: 24, arrival: "Heavy" },
      { name: "Mandya", price: 22, arrival: "Very Heavy" },
      { name: "Raichur", price: 21, arrival: "Heavy" }
    ],
    history: [
      { date: "2024-07", price: 21 },
      { date: "2024-08", price: 22 },
      { date: "2024-09", price: 21 },
      { date: "2024-10", price: 22 },
      { date: "2024-11", price: 22 },
      { date: "2024-12", price: 22 }
    ],
    forecast: { trend: "stable", prediction: 23, confidence: 85 },
    bestTime: "Government procurement offers best rates"
  },
  wheat: {
    crop: "Wheat",
    currentPrice: 28,
    unit: "kg",
    mandis: [
      { name: "Bangalore", price: 30, arrival: "Moderate" },
      { name: "Bijapur", price: 27, arrival: "Heavy" },
      { name: "Raichur", price: 28, arrival: "Moderate" }
    ],
    history: [
      { date: "2024-07", price: 25 },
      { date: "2024-08", price: 26 },
      { date: "2024-09", price: 27 },
      { date: "2024-10", price: 27 },
      { date: "2024-11", price: 28 },
      { date: "2024-12", price: 28 }
    ],
    forecast: { trend: "up", prediction: 30, confidence: 80 },
    bestTime: "Sell in October-December for better rates"
  },
  cotton: {
    crop: "Cotton",
    currentPrice: 65,
    unit: "kg",
    mandis: [
      { name: "Hubli", price: 68, arrival: "Heavy" },
      { name: "Raichur", price: 64, arrival: "Very Heavy" },
      { name: "Dharwad", price: 66, arrival: "Heavy" }
    ],
    history: [
      { date: "2024-07", price: 55 },
      { date: "2024-08", price: 58 },
      { date: "2024-09", price: 60 },
      { date: "2024-10", price: 62 },
      { date: "2024-11", price: 68 },
      { date: "2024-12", price: 65 }
    ],
    forecast: { trend: "up", prediction: 70, confidence: 75 },
    bestTime: "Sell in November-January for premium prices"
  },
  maize: {
    crop: "Maize",
    currentPrice: 18,
    unit: "kg",
    mandis: [
      { name: "Davangere", price: 19, arrival: "Very Heavy" },
      { name: "Haveri", price: 17, arrival: "Heavy" },
      { name: "Belgaum", price: 18, arrival: "Heavy" }
    ],
    history: [
      { date: "2024-07", price: 16 },
      { date: "2024-08", price: 17 },
      { date: "2024-09", price: 15 },
      { date: "2024-10", price: 17 },
      { date: "2024-11", price: 19 },
      { date: "2024-12", price: 18 }
    ],
    forecast: { trend: "stable", prediction: 19, confidence: 75 },
    bestTime: "Contract with feed mills for stable income"
  },
  ragi: {
    crop: "Ragi",
    currentPrice: 35,
    unit: "kg",
    mandis: [
      { name: "Bangalore", price: 38, arrival: "Moderate" },
      { name: "Mysore", price: 34, arrival: "Heavy" },
      { name: "Hassan", price: 35, arrival: "Heavy" }
    ],
    history: [
      { date: "2024-07", price: 32 },
      { date: "2024-08", price: 33 },
      { date: "2024-09", price: 34 },
      { date: "2024-10", price: 35 },
      { date: "2024-11", price: 36 },
      { date: "2024-12", price: 35 }
    ],
    forecast: { trend: "up", prediction: 38, confidence: 82 },
    bestTime: "Urban markets offer premium year-round"
  },
  sugarcane: {
    crop: "Sugarcane",
    currentPrice: 3.5,
    unit: "kg",
    mandis: [
      { name: "Mandya", price: 3.6, arrival: "Very Heavy" },
      { name: "Belgaum", price: 3.4, arrival: "Heavy" },
      { name: "Bijapur", price: 3.5, arrival: "Heavy" }
    ],
    history: [
      { date: "2024-07", price: 3.2 },
      { date: "2024-08", price: 3.3 },
      { date: "2024-09", price: 3.4 },
      { date: "2024-10", price: 3.4 },
      { date: "2024-11", price: 3.5 },
      { date: "2024-12", price: 3.5 }
    ],
    forecast: { trend: "stable", prediction: 3.6, confidence: 90 },
    bestTime: "Early crushing season offers better prices"
  },
  chilli: {
    crop: "Chilli",
    currentPrice: 120,
    unit: "kg",
    mandis: [
      { name: "Byadgi", price: 135, arrival: "Heavy" },
      { name: "Hubli", price: 115, arrival: "Moderate" },
      { name: "Dharwad", price: 118, arrival: "Moderate" }
    ],
    history: [
      { date: "2024-07", price: 100 },
      { date: "2024-08", price: 110 },
      { date: "2024-09", price: 105 },
      { date: "2024-10", price: 115 },
      { date: "2024-11", price: 125 },
      { date: "2024-12", price: 120 }
    ],
    forecast: { trend: "up", prediction: 140, confidence: 70 },
    bestTime: "Byadgi variety commands premium year-round"
  }
};
