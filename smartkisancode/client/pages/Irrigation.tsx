import { useState } from "react";
import Layout from "@/components/Layout";
import { Zap, Clock, Droplet, AlertCircle, CheckCircle, Settings } from "lucide-react";

export default function Irrigation() {
  const [isHindi, setIsHindi] = useState(false);
  const [mainPumpActive, setMainPumpActive] = useState(true);
  const [zonePumpActive, setZonePumpActive] = useState(false);

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("Irrigation Control Panel", "सिंचाई नियंत्रण पैनल")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "Smart automated irrigation with weather-based scheduling",
            "मौसम-आधारित शेड्यूलिंग के साथ स्मार्ट स्वचालित सिंचाई"
          )}
        </p>
      </div>

      {/* Main Control Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Left: Pump Controls */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Pump */}
          <div className="card-soft p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {t("Main Pump (Field 1-3)", "मुख्य पंप (खेत 1-3)")}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("Coverage: 15 acres, Discharge: 1200 LPH", "कवरेज: 15 एकड़, डिस्चार्ज: 1200 LPH")}
                </p>
              </div>
              <div
                className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${
                  mainPumpActive
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <span className={`w-3 h-3 rounded-full ${mainPumpActive ? "bg-success animate-pulse" : "bg-muted-foreground"}`}></span>
                {mainPumpActive ? t("Active", "सक्रिय") : t("Inactive", "निष्क्रिय")}
              </div>
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 mb-4">
              <span className="font-medium text-foreground">
                {t("Pump Status", "पंप स्थिति")}
              </span>
              <button
                onClick={() => setMainPumpActive(!mainPumpActive)}
                className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                  mainPumpActive ? "bg-success" : "bg-muted"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    mainPumpActive ? "translate-x-9" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3 rounded-lg bg-primary-50">
                <p className="text-xs text-muted-foreground mb-1">
                  {t("Runtime", "रनटाइम")}
                </p>
                <p className="text-lg font-bold text-primary">4h 32m</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary-50">
                <p className="text-xs text-muted-foreground mb-1">
                  {t("Water Used", "पानी उपयोग")}
                </p>
                <p className="text-lg font-bold text-secondary">5,420L</p>
              </div>
              <div className="p-3 rounded-lg bg-accent-50">
                <p className="text-xs text-muted-foreground mb-1">
                  {t("Power Consumed", "बिजली खपत")}
                </p>
                <p className="text-lg font-bold text-accent">13.6 kWh</p>
              </div>
            </div>
          </div>

          {/* Zone Pump */}
          <div className="card-soft p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {t("Zone Pump (Field 4)", "जोन पंप (खेत 4)")}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("Coverage: 5 acres, Discharge: 600 LPH", "कवरेज: 5 एकड़, डिस्चार्ज: 600 LPH")}
                </p>
              </div>
              <div
                className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${
                  zonePumpActive
                    ? "bg-success/10 text-success"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <span className={`w-3 h-3 rounded-full ${zonePumpActive ? "bg-success animate-pulse" : "bg-muted-foreground"}`}></span>
                {zonePumpActive ? t("Active", "सक्रिय") : t("Inactive", "निष्क्रिय")}
              </div>
            </div>

            {/* Toggle Switch */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 mb-4">
              <span className="font-medium text-foreground">
                {t("Pump Status", "पंप स्थिति")}
              </span>
              <button
                onClick={() => setZonePumpActive(!zonePumpActive)}
                className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                  zonePumpActive ? "bg-success" : "bg-muted"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    zonePumpActive ? "translate-x-9" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="p-3 rounded-lg bg-primary-50">
                <p className="text-xs text-muted-foreground mb-1">
                  {t("Runtime", "रनटाइम")}
                </p>
                <p className="text-lg font-bold text-primary">2h 15m</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary-50">
                <p className="text-xs text-muted-foreground mb-1">
                  {t("Water Used", "पानी उपयोग")}
                </p>
                <p className="text-lg font-bold text-secondary">1,350L</p>
              </div>
              <div className="p-3 rounded-lg bg-accent-50">
                <p className="text-xs text-muted-foreground mb-1">
                  {t("Power Consumed", "बिजली ���पत")}
                </p>
                <p className="text-lg font-bold text-accent">3.4 kWh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Smart Scheduling */}
        <div className="card-soft p-6">
          <h3 className="font-bold text-foreground mb-4">
            {t("Smart Scheduling", "स्मार्ट शेड्यूलिंग")}
          </h3>

          <div className="space-y-4 mb-6">
            {/* Recommendation */}
            <div className="p-4 rounded-xl bg-primary-50 border border-primary-200">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {t("AI Recommendation", "एआई सुझाव")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t(
                      "Turn off Zone Pump. Rain expected in 12-14 hours.",
                      "जोन पंप बंद करें। 12-14 घंटे में बारिश की उम्मीद है।"
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Alert */}
            <div className="p-4 rounded-xl bg-warning-50 border border-warning-200">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {t("Caution", "सावधानी")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t(
                      "Main pump has been running for 4.5 hours. Consider a break.",
                      "मुख्य पंप 4.5 घंटे से चल रहा है। एक ब्रेक पर विचार करें।"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button className="w-full btn-primary mb-4">
            {t("View Full Schedule", "पूरा शेड्यूल देखें")}
          </button>

          <button className="w-full btn-ghost">
            {t("Create Custom Schedule", "कस्टम शेड्यूल बनाएं")}
          </button>
        </div>
      </div>

      {/* Scheduling Grid */}
      <div className="card-soft p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-foreground">
            {t("Weekly Schedule", "साप्ताहिक शेड्यूल")}
          </h3>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Settings className="w-5 h-5 text-foreground" />
          </button>
        </div>

        <div className="space-y-3">
          {[
            { day: "Monday", start: "05:00 AM", duration: "4h", status: "Completed" },
            { day: "Tuesday", start: "04:30 AM", duration: "5h", status: "Scheduled" },
            { day: "Wednesday", start: "06:00 AM", duration: "4h 30m", status: "Scheduled" },
            { day: "Thursday", start: "03:00 AM", duration: "3h", status: "Scheduled" },
            { day: "Friday", start: "Skip", duration: "-", status: "Weather" },
            { day: "Saturday", start: "05:30 AM", duration: "4h", status: "Scheduled" },
            { day: "Sunday", start: "04:00 AM", duration: "5h 30m", status: "Scheduled" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted transition-colors">
              <div className="flex-1">
                <p className="font-medium text-foreground">{t(item.day, item.day)}</p>
                <p className="text-xs text-muted-foreground">
                  {item.day === "Friday"
                    ? t("No irrigation (rain expected)", "कोई सिंचाई नहीं (बारिश की उम्मीद)")
                    : `${t("Start", "शुरुआत")}: ${item.start} | ${t("Duration", "अवधि")}: ${item.duration}`}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                item.status === "Completed" ? "bg-success/10 text-success" :
                item.status === "Weather" ? "bg-warning/10 text-warning" :
                "bg-primary/10 text-primary"
              }`}>
                {t(item.status, item.status)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Water Usage Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card-soft p-6">
          <h3 className="font-bold text-foreground mb-4">
            {t("Daily Water Usage", "दैनिक जल उपयोग")}
          </h3>
          <div className="h-48 bg-muted/20 rounded-lg flex items-center justify-center text-muted-foreground">
            {t("Chart placeholder", "चार्ट प्लेसहोल्डर")}
          </div>
        </div>

        <div className="card-soft p-6">
          <h3 className="font-bold text-foreground mb-4">
            {t("Water Budget", "जल बजट")}
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">
                  {t("This Week Used", "इस सप्ताह उपयोग")}
                </span>
                <span className="text-sm font-bold text-primary">18,500 L</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-3/4"></div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {t("of 25,000 L available", "25,000 एल उपलब्ध में से")}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">
                  {t("This Month Used", "इस महीने उपयोग")}
                </span>
                <span className="text-sm font-bold text-primary">68,000 L</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full w-11/12"></div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {t("of 75,000 L available", "75,000 एल उपलब्ध में से")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
