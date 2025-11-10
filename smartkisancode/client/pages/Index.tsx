import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import api from "@/lib/apis"; // ✅ axios instance already configured
import {
  Cloud,
  Droplet,
  Leaf,
  TrendingUp,
  Zap,
  CheckCircle,
  MessageCircle,
} from "lucide-react";

export default function Index() {
  const [isHindi, setIsHindi] = useState(false);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  // ✅ Fetch dashboard data from backend
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/dashboard");
      setData(res.data);
      setError(null);
    } catch (err) {
      console.error("Dashboard API error:", err);
      setError("⚠️ Backend Offline");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    const timer = setInterval(fetchDashboard, 10_000); // auto-refresh every 10 sec
    return () => clearInterval(timer);
  }, []);

  const live = data || {
    soilMoisture: "--",
    temperature: "--",
    humidity: "--",
    waterUsed: "--",
    cropHealth: "--",
  };

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* ✅ API Status */}
      <div className="mb-4">
        {loading && <p className="text-sm text-muted-foreground">⏳ Loading live data...</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}
        {!loading && !error && (
          <p className="text-sm text-green-600">✅ Live Data Connected (Auto-refreshing)</p>
        )}
      </div>

      {/* ✅ Welcome Section */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("Welcome back, Farmer! 👋", "स्वागत है, किसान! 👋")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "Your farm's real-time status and smart recommendations",
            "आपके खेत की रियल-टाइम स्थिति और स्मार्ट सुझाव"
          )}
        </p>
      </div>

      {/* ✅ LIVE Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Soil Moisture */}
        <div className="card-soft p-6 hover:shadow-medium transition-shadow group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {t("Soil Moisture", "मिट्टी की नमी")}
              </p>
              <p className="text-3xl font-bold text-primary mt-2">{live.soilMoisture}%</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Droplet className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        {/* Temperature */}
        <div className="card-soft p-6 hover:shadow-medium transition-shadow group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {t("Temperature", "तापमान")}
              </p>
              <p className="text-3xl font-bold text-accent mt-2">{live.temperature}°C</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Cloud className="w-6 h-6 text-accent" />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            {live.weather?.summary} — {live.weather?.next3h}
          </p>
        </div>

        {/* Crop Health */}
        <div className="card-soft p-6 hover:shadow-medium transition-shadow group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {t("Crop Health", "फसल स्वास्थ्य")}
              </p>
              <p className="text-3xl font-bold text-success mt-2">{live.cropHealth}%</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Leaf className="w-6 h-6 text-success" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-success" />
            <p className="text-xs text-success font-medium">
              {t("Excellent condition", "उत्कृष्ट स्थिति")}
            </p>
          </div>
        </div>

        {/* Water Usage */}
        <div className="card-soft p-6 hover:shadow-medium transition-shadow group">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {t("Water Used", "पानी उपयोग")}
              </p>
              <p className="text-3xl font-bold text-secondary mt-2">{live.waterUsed}L</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-secondary" />
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Rest of page (unchanged) */}
      {/* Recommended Actions + AI Chat + Feature Cards ... */}

    </Layout>
  );
}
