import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CloudRain,
  Sun,
  Wind,
  Droplets,
  AlertTriangle,
  CloudSun,
  MapPin
} from "lucide-react";
import { VoiceSuggestion } from "./VoiceSuggestion";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export const WeatherAlerts = () => {
  const [city, setCity] = useState("Hyderabad");
  const [currentWeather, setCurrentWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);

  const fetchWeather = async () => {
    try {
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      const currentData = await currentRes.json();

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();

      setCurrentWeather({
        temp: Math.round(currentData.main.temp),
        humidity: currentData.main.humidity,
        wind: Math.round(currentData.wind.speed * 3.6),
        rainfall: currentData.rain?.["3h"] || 0,
        condition: currentData.weather[0].description,
        country: currentData.sys.country,
      });

      const daily = forecastData.list.filter((_: any, i: number) => i % 8 === 0);
      setForecast(
        daily.map((d: any) => ({
          day: new Date(d.dt_txt).toLocaleDateString("en-US", { weekday: "short" }),
          temp: Math.round(d.main.temp),
          rain: `${Math.round(d.pop * 100)}%`,
          icon: d.weather[0].main.includes("Rain") ? CloudRain : Sun,
        }))
      );

      const alertList = [];
      if (currentData.main.humidity > 70) {
        alertList.push({
          type: "warning",
          title: "High Humidity Alert",
          desc: "High humidity may cause fungal diseases. Ensure proper drainage.",
        });
      }
      if (forecastData.list.some((d: any) => d.pop > 0.6)) {
        alertList.push({
          type: "warning",
          title: "Rainfall Expected",
          desc: "Rain likely in coming days. Avoid pesticide spraying.",
        });
      }

      setAlerts(alertList);
    } catch (err) {
      console.error("Weather API Error", err);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  useEffect(() => {
    if (!currentWeather) return;

    const reportData = JSON.parse(localStorage.getItem("farmerReportData") || "{}");
    reportData.weatherAlerts = {
      city,
      temperature: currentWeather.temp,
      humidity: currentWeather.humidity,
      rainfall: `${currentWeather.rainfall} mm`,
      alerts: alerts.map(a => a.title),
    };
    localStorage.setItem("farmerReportData", JSON.stringify(reportData));
  }, [currentWeather, alerts, city]);

  const getSpeechLang = () => {
    const map: Record<string, string> = {
      IN: "hi-IN",
      US: "en-US",
      GB: "en-GB",
      FR: "fr-FR",
      ES: "es-ES",
      DE: "de-DE",
    };
    return map[currentWeather?.country] || "en-US";
  };

  const getVoiceText = () => {
    if (!currentWeather) return "";

    return `
Weather update for ${city}.
Temperature ${currentWeather.temp} degrees Celsius.
Humidity ${currentWeather.humidity} percent.
Wind speed ${currentWeather.wind} kilometers per hour.
${alerts.length ? alerts.map(a => a.title).join(". ") : "No weather alerts currently."}
`;
  };

  if (!currentWeather) return null;

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
              <CloudRain className="w-8 h-8 text-primary" /> Weather Alerts
            </h1>
            <p className="text-muted-foreground">Real-time weather monitoring for your farm</p>
          </div>
          <VoiceSuggestion text={getVoiceText()} lang={getSpeechLang()} />
        </div>

        <div className="mt-4 flex items-center gap-2 max-w-sm">
          <MapPin className="w-5 h-5 text-primary" />
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            placeholder="Enter city name"
            className="w-full px-3 py-2 rounded-lg bg-secondary/40 outline-none"
          />
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <motion.div className="lg:col-span-2 glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-muted-foreground text-sm">Current Weather</p>
              <p className="text-5xl font-display font-bold">{currentWeather.temp}°C</p>
              <p className="text-muted-foreground capitalize">{currentWeather.condition}</p>
            </div>
            <CloudSun className="w-20 h-20 text-primary opacity-80" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-secondary/50 rounded-xl text-center">
              <Droplets className="w-6 h-6 mx-auto mb-2 text-blue-400" />
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="font-semibold">{currentWeather.humidity}%</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-xl text-center">
              <Wind className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
              <p className="text-xs text-muted-foreground">Wind</p>
              <p className="font-semibold">{currentWeather.wind} km/h</p>
            </div>
            <div className="p-4 bg-secondary/50 rounded-xl text-center">
              <CloudRain className="w-6 h-6 mx-auto mb-2 text-indigo-400" />
              <p className="text-xs text-muted-foreground">Rainfall</p>
              <p className="font-semibold">{currentWeather.rainfall} mm</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="glass-card p-6 rounded-2xl">
          <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning" /> Active Alerts
          </h3>
          <div className="space-y-3">
            {alerts.length === 0 && (
              <p className="text-sm text-muted-foreground">No alerts currently</p>
            )}
            {alerts.map((a, i) => (
              <div key={i} className="p-3 rounded-lg border bg-warning/10 border-warning/30">
                <p className="text-sm font-medium text-warning">{a.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{a.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div className="glass-card p-6 rounded-2xl">
        <h3 className="font-display font-semibold mb-4">5-Day Forecast</h3>
        <div className="grid grid-cols-5 gap-4">
          {forecast.map((day, i) => (
            <motion.div key={i} className="text-center p-4 bg-secondary/30 rounded-xl">
              <p className="text-sm text-muted-foreground mb-2">{day.day}</p>
              <day.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
              <p className="font-semibold">{day.temp}°C</p>
              <p className="text-xs text-muted-foreground">{day.rain}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
