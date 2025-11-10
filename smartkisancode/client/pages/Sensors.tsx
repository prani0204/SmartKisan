import { useState } from "react";
import Layout from "@/components/Layout";
import { Activity, Thermometer, Droplets, Wind, Zap, AlertCircle } from "lucide-react";

interface Sensor {
  name: string;
  nameHi: string;
  icon: React.ReactNode;
  value: string;
  unit: string;
  status: "normal" | "warning" | "critical";
  min: string;
  max: string;
  ideal: string;
}

export default function Sensors() {
  const [isHindi, setIsHindi] = useState(false);

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  const sensors: Sensor[] = [
    {
      name: "Soil pH",
      nameHi: "मिट्टी का pH",
      icon: <Thermometer className="w-6 h-6" />,
      value: "7.2",
      unit: "",
      status: "normal",
      min: "6.5",
      max: "7.5",
      ideal: "7.0",
    },
    {
      name: "Soil Moisture",
      nameHi: "मिट्टी की नमी",
      icon: <Droplets className="w-6 h-6" />,
      value: "65",
      unit: "%",
      status: "normal",
      min: "40%",
      max: "75%",
      ideal: "60%",
    },
    {
      name: "Temperature",
      nameHi: "तापमान",
      icon: <Thermometer className="w-6 h-6" />,
      value: "28",
      unit: "°C",
      status: "normal",
      min: "15°C",
      max: "35°C",
      ideal: "25°C",
    },
    {
      name: "Humidity",
      nameHi: "आर्द्रता",
      icon: <Wind className="w-6 h-6" />,
      value: "78",
      unit: "%",
      status: "warning",
      min: "40%",
      max: "70%",
      ideal: "55%",
    },
    {
      name: "Nitrogen (N)",
      nameHi: "नाइट्रोजन",
      icon: <Zap className="w-6 h-6" />,
      value: "45",
      unit: "ppm",
      status: "critical",
      min: "80",
      max: "120",
      ideal: "100",
    },
    {
      name: "Phosphorus (P)",
      nameHi: "फॉस्फोरस",
      icon: <Activity className="w-6 h-6" />,
      value: "28",
      unit: "ppm",
      status: "normal",
      min: "20",
      max: "40",
      ideal: "30",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-success/10 text-success border-success/20";
      case "warning":
        return "bg-warning/10 text-warning border-warning/20";
      case "critical":
        return "bg-danger/10 text-danger border-danger/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return "✓";
      case "warning":
        return "⚠";
      case "critical":
        return "!";
      default:
        return "−";
    }
  };

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("Live Sensor Feed", "लाइव सेंसर फीड")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "Real-time soil and environmental data from your farm sensors",
            "आपके खेत के सेंसर से रियल-टाइम मिट्टी और पर्या��रणीय डेटा"
          )}
        </p>
      </div>

      {/* Active Alerts */}
      <div className="mb-8 p-6 rounded-xl bg-danger/5 border border-danger/20">
        <div className="flex gap-4">
          <AlertCircle className="w-6 h-6 text-danger flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-foreground mb-2">
              {t("Active Alerts", "सक्रिय सतर्कता")}
            </p>
            <p className="text-sm text-muted-foreground mb-3">
              {t(
                "Soil nitrogen is critically low. Immediate fertilizer application recommended.",
                "मिट्टी में नाइट्रोजन गंभीर रूप से कम है। तत्काल उर्वरक लागू करने की सिफारिश की गई है।"
              )}
            </p>
            <button className="text-sm font-semibold text-danger hover:underline">
              {t("Take Action", "कार्रवाई करें")} →
            </button>
          </div>
        </div>
      </div>

      {/* Sensor Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {sensors.map((sensor, idx) => (
          <div key={idx} className={`card-soft p-6 border-l-4 ${
            sensor.status === "normal" ? "border-success" :
            sensor.status === "warning" ? "border-warning" :
            "border-danger"
          }`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                sensor.status === "normal" ? "bg-success/10 text-success" :
                sensor.status === "warning" ? "bg-warning/10 text-warning" :
                "bg-danger/10 text-danger"
              }`}>
                {sensor.icon}
              </div>
              <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(sensor.status)}`}>
                {getStatusIcon(sensor.status)}
              </span>
            </div>

            <p className="text-sm text-muted-foreground mb-2">
              {t(sensor.name, sensor.nameHi)}
            </p>

            <div className="mb-4">
              <p className="text-3xl font-bold text-primary">
                {sensor.value}
                <span className="text-lg text-muted-foreground">{sensor.unit}</span>
              </p>
            </div>

            {/* Mini Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>{t("Min", "न्यून")}: {sensor.min}</span>
                <span>{t("Max", "अधिकतम")}: {sensor.max}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className={`h-2 rounded-full w-2/3 ${
                  sensor.status === "normal" ? "bg-success" :
                  sensor.status === "warning" ? "bg-warning" :
                  "bg-danger"
                }`}></div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {t("Ideal", "आदर्श")}: {sensor.ideal}
              </p>
            </div>

            <p className={`text-xs font-medium ${
              sensor.status === "normal" ? "text-success" :
              sensor.status === "warning" ? "text-warning" :
              "text-danger"
            }`}>
              {sensor.status === "normal"
                ? t("Within normal range", "सामान्य सीमा के भीतर")
                : sensor.status === "warning"
                ? t("Approaching limit", "सीमा के कर���ब")
                : t("Immediate action needed", "तत्काल कार्रवाई आवश्यक")}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Soil Moisture Trend */}
        <div className="card-soft p-6">
          <h3 className="font-bold text-foreground mb-4">
            {t("Soil Moisture Trend (24 hours)", "मिट्टी की नमी प्रवृत्ति (24 घंटे)")}
          </h3>
          <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center text-muted-foreground">
            {t("Moisture chart", "नमी चार्ट")}
          </div>
        </div>

        {/* Temperature Trend */}
        <div className="card-soft p-6">
          <h3 className="font-bold text-foreground mb-4">
            {t("Temperature Trend (24 hours)", "तापमान प्रवृत्ति (24 घंटे)")}
          </h3>
          <div className="h-64 bg-muted/20 rounded-lg flex items-center justify-center text-muted-foreground">
            {t("Temperature chart", "तापमान चार्ट")}
          </div>
        </div>
      </div>

      {/* Historical Data Table */}
      <div className="card-soft p-6 mb-8">
        <h3 className="font-bold text-foreground mb-4">
          {t("Historical Data (Last 7 Days)", "ऐतिहासिक डेटा (पिछले 7 दिन)")}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Date", "तारीख")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Moisture", "नमी")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Temp", "तापमान")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("Humidity", "आर्द्रता")}
                </th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-foreground">
                  {t("pH", "pH")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { date: "Today", moisture: "65%", temp: "28°C", humidity: "78%", ph: "7.2" },
                { date: "Yesterday", moisture: "62%", temp: "26°C", humidity: "72%", ph: "7.1" },
                { date: "2 days ago", moisture: "68%", temp: "29°C", humidity: "75%", ph: "7.2" },
                { date: "3 days ago", moisture: "70%", temp: "27°C", humidity: "80%", ph: "7.0" },
                { date: "4 days ago", moisture: "64%", temp: "25°C", humidity: "68%", ph: "7.1" },
                { date: "5 days ago", moisture: "61%", temp: "24°C", humidity: "65%", ph: "7.0" },
                { date: "6 days ago", moisture: "58%", temp: "26°C", humidity: "70%", ph: "7.2" },
              ].map((row, idx) => (
                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                  <td className="py-4 px-4 text-foreground font-medium">{t(row.date, row.date)}</td>
                  <td className="py-4 px-4 text-right font-semibold text-primary">{row.moisture}</td>
                  <td className="py-4 px-4 text-right text-foreground">{row.temp}</td>
                  <td className="py-4 px-4 text-right text-foreground">{row.humidity}</td>
                  <td className="py-4 px-4 text-right text-foreground">{row.ph}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Device Status */}
      <div className="card-soft p-6">
        <h3 className="font-bold text-foreground mb-4">
          {t("Sensor Device Status", "सेंसर डिवाइस स्थिति")}
        </h3>

        <div className="space-y-3">
          {[
            { name: "Main Sensor Unit", nameHi: "मुख्य सेंसर यूनिट", battery: "92%", status: "Active", lastSync: "2 min ago" },
            { name: "Soil NPK Sensor", nameHi: "मिट्टी NPK सेंसर", battery: "45%", status: "Active", lastSync: "5 min ago" },
            { name: "Weather Station", nameHi: "मौसम स्टेशन", battery: "78%", status: "Active", lastSync: "1 min ago" },
            { name: "Moisture Probe", nameHi: "नमी जांच", battery: "12%", status: "Low Battery", lastSync: "15 min ago" },
          ].map((device, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-border hover:shadow-soft transition-all">
              <div>
                <p className="font-medium text-foreground">
                  {t(device.name, device.nameHi)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("Last synced", "अंतिम सिंक")}: {device.lastSync}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {t("Battery", "बैटरी")}
                  </p>
                  <div className="w-20 bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        parseInt(device.battery) > 50 ? "bg-success" :
                        parseInt(device.battery) > 20 ? "bg-warning" :
                        "bg-danger"
                      }`}
                      style={{ width: device.battery }}
                    ></div>
                  </div>
                  <p className="text-xs font-semibold text-foreground mt-1">{device.battery}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  device.status === "Active" 
                    ? "bg-success/10 text-success" 
                    : "bg-warning/10 text-warning"
                }`}>
                  {t(device.status, device.status)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
