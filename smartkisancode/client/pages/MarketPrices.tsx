import { useState } from "react";
import Layout from "@/components/Layout";
import { TrendingUp, TrendingDown, Calendar, Target } from "lucide-react";

export default function MarketPrices() {
  const [isHindi, setIsHindi] = useState(false);

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("Market Price Predictor", "बाजार मूल्य भविष्यवाणी")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "Real-time market trends and AI-powered selling recommendations",
            "रियल-टाइम बाजार रुझान और एआई-संचालित विक्रय सुझाव"
          )}
        </p>
      </div>

      {/* Price Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Wheat */}
        <div className="card-soft p-8 border-l-4 border-primary">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {t("Wheat (Durum)", "गेहूं (ड्यूरम)")}
              </p>
              <p className="text-4xl font-bold text-primary mt-2">₹2,420</p>
              <p className="text-xs text-muted-foreground mt-1">
                {t("per quintal", "प्रति क्विंटल")}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold text-success">+2.5%</span>
            <span className="text-xs text-muted-foreground">
              {t("vs last week", "पिछल��� सप्ताह की तुलना में")}
            </span>
          </div>
          <button className="w-full btn-primary text-sm">
            {t("Sell Now", "अभी बेचें")}
          </button>
        </div>

        {/* Rice */}
        <div className="card-soft p-8 border-l-4 border-secondary">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {t("Rice (Basmati)", "चावल (बासमती)")}
              </p>
              <p className="text-4xl font-bold text-secondary mt-2">₹4,850</p>
              <p className="text-xs text-muted-foreground mt-1">
                {t("per quintal", "प्रति क्विंटल")}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-warning" />
            </div>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold text-warning">-1.2%</span>
            <span className="text-xs text-muted-foreground">
              {t("vs last week", "पि��ले सप्ताह की तुलना में")}
            </span>
          </div>
          <button className="w-full btn-secondary text-sm">
            {t("Hold & Monitor", "प्रतीक्षा करें")}
          </button>
        </div>

        {/* Sugarcane */}
        <div className="card-soft p-8 border-l-4 border-accent">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {t("Sugarcane", "गन्ना")}
              </p>
              <p className="text-4xl font-bold text-accent mt-2">₹360</p>
              <p className="text-xs text-muted-foreground mt-1">
                {t("per quintal", "प्रति क्विंटल")}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-success" />
            </div>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-semibold text-success">+4.1%</span>
            <span className="text-xs text-muted-foreground">
              {t("vs last week", "पि��ले सप्ताह की तुलना में")}
            </span>
          </div>
          <button className="w-full btn-accent text-sm">
            {t("Sell Soon", "शीघ्र बेचें")}
          </button>
        </div>
      </div>

      {/* Price Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Trend Chart */}
        <div className="card-soft p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">
              {t("30-Day Price Trend", "30 दिन की कीमत प्रवृत्ति")}
            </h3>
            <select className="px-3 py-1 rounded-lg border border-border bg-background text-sm">
              <option>{t("Wheat", "गेहूं")}</option>
              <option>{t("Rice", "चावल")}</option>
              <option>{t("Sugarcane", "गन्ना")}</option>
            </select>
          </div>
          <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center text-muted-foreground">
            {t("Price trend chart", "कीमत प्रवृत्ति चार्ट")}
          </div>
        </div>

        {/* Key Insights */}
        <div className="card-soft p-6">
          <h3 className="font-bold text-foreground mb-4">
            {t("Market Insights", "बाजार अंतर्दृष्टि")}
          </h3>
          <div className="space-y-4">
            {[
              {
                title: "Wheat prices rising",
                titleHi: "गेहूं की कीमतें बढ़ रही हैं",
                desc: "Good time to sell your wheat stock",
                descHi: "आपके गेहूं स्टॉक को बेचने का अच्छा समय",
                icon: TrendingUp,
                color: "success",
              },
              {
                title: "Rice market softening",
                titleHi: "चावल बाजार कमजोर पड़ रहा है",
                desc: "Wait for price recovery before selling",
                descHi: "बेचने से पहले कीमत ठीक होने का इंतजार करें",
                icon: TrendingDown,
                color: "warning",
              },
              {
                title: "Sugarcane demand high",
                titleHi: "गन्ने की मांग अधिक है",
                desc: "Mills are buying at premium prices",
                descHi: "मिलें प्रीमियम कीमतों पर खरीद रहे हैं",
                icon: TrendingUp,
                color: "success",
              },
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div key={idx} className="flex gap-4 p-4 rounded-lg bg-muted/20">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      item.color === "success"
                        ? "bg-success/10"
                        : "bg-warning/10"
                    }`}
                  >
                    <IconComponent
                      className={`w-5 h-5 ${
                        item.color === "success" ? "text-success" : "text-warning"
                      }`}
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {t(item.title, item.titleHi)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {t(item.desc, item.descHi)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Price History Table */}
      <div className="card-soft p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-foreground">
            {t("Price History", "कीमत इतिहास")}
          </h3>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-sm">
              {t("7 Days", "7 दिन")}
            </button>
            <button className="px-3 py-1 rounded-lg hover:bg-muted text-sm">
              {t("30 Days", "30 दिन")}
            </button>
            <button className="px-3 py-1 rounded-lg hover:bg-muted text-sm">
              {t("1 Year", "1 साल")}
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Crop", "फसल")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Today", "आज")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Change", "परिवर्तन")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("High", "उच्च")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Low", "निम्न")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { name: "Wheat", nameHi: "गेहूं", today: 2420, change: "+2.5%", high: 2450, low: 2380 },
                { name: "Rice", nameHi: "चावल", today: 4850, change: "-1.2%", high: 4950, low: 4800 },
                { name: "Sugarcane", nameHi: "गन्ना", today: 360, change: "+4.1%", high: 365, low: 345 },
                { name: "Maize", nameHi: "मक्का", today: 1950, change: "+0.8%", high: 1980, low: 1920 },
                { name: "Cotton", nameHi: "कपास", today: 5850, change: "-2.3%", high: 6100, low: 5800 },
              ].map((item, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="py-4 px-4 font-medium text-foreground">
                    {t(item.name, item.nameHi)}
                  </td>
                  <td className="text-right py-4 px-4 text-primary font-bold">
                    ₹{item.today}
                  </td>
                  <td
                    className={`text-right py-4 px-4 font-semibold ${
                      item.change.startsWith("+") ? "text-success" : "text-warning"
                    }`}
                  >
                    {item.change}
                  </td>
                  <td className="text-right py-4 px-4 text-foreground">
                    ₹{item.high}
                  </td>
                  <td className="text-right py-4 px-4 text-foreground">
                    ₹{item.low}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Forecast Section */}
      <div className="card-soft p-8">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-6 h-6 text-primary" />
          <h3 className="text-xl font-bold text-foreground">
            {t("7-Day Price Forecast", "7 दिन की कीमत पूर्वानुमान")}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { crop: "Wheat", cropHi: "गेहूं", predicted: "₹2,480", direction: "↑", confidence: "87%" },
            { crop: "Rice", cropHi: "चावल", predicted: "₹4,900", direction: "↑", confidence: "72%" },
            { crop: "Sugarcane", cropHi: "गन्ना", predicted: "₹375", direction: "↑", confidence: "91%" },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-lg border border-border hover:shadow-soft transition-all">
              <p className="text-sm text-muted-foreground mb-2">
                {t(item.crop, item.cropHi)}
              </p>
              <div className="flex items-baseline gap-2 mb-3">
                <p className="text-2xl font-bold text-primary">{item.predicted}</p>
                <span className="text-lg font-bold text-success">{item.direction}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {t("Confidence", "आत्मविश्वास")}: <span className="font-semibold">{item.confidence}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
