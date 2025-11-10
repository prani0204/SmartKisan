import { useState } from "react";
import Layout from "@/components/Layout";
import {
  Wifi,
  WifiOff,
  Battery,
  BatteryLow,
  BatteryCharging,
  Zap,
  Cloud,
  Droplet,
  AlertCircle,
  CheckCircle,
  MapPin,
  Clock,
  Settings,
  Plus,
  MoreVertical,
} from "lucide-react";

interface IoTDevice {
  id: string;
  name: string;
  nameHi: string;
  type: string;
  typeHi: string;
  location: string;
  locationHi: string;
  battery: number;
  signal: number;
  status: "active" | "warning" | "offline";
  lastSync: string;
  temperature?: string;
  data?: string;
  firmware: string;
  ipAddress: string;
}

export default function IoTDevices() {
  const [isHindi, setIsHindi] = useState(false);

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  const devices: IoTDevice[] = [
    {
      id: "1",
      name: "Main Soil Moisture Sensor",
      nameHi: "मुख्य मिट्टी नमी सेंसर",
      type: "Soil Moisture",
      typeHi: "मिट्टी की नमी",
      location: "Field 1-3, North section",
      locationHi: "खेत 1-3, उत्तर भाग",
      battery: 92,
      signal: 95,
      status: "active",
      lastSync: "2 minutes ago",
      temperature: "65%",
      data: "Optimal moisture levels",
      firmware: "v2.1.3",
      ipAddress: "192.168.1.101",
    },
    {
      id: "2",
      name: "Weather Station Pro",
      nameHi: "मौसम स्टेशन प्रो",
      type: "Weather Station",
      typeHi: "मौस�� स्टेशन",
      location: "Field 4, Central tower",
      locationHi: "खेत 4, केंद्रीय टावर",
      battery: 78,
      signal: 88,
      status: "active",
      lastSync: "1 minute ago",
      temperature: "28°C",
      data: "78% humidity, 12 km/h wind",
      firmware: "v3.0.1",
      ipAddress: "192.168.1.102",
    },
    {
      id: "3",
      name: "NPK Soil Analyzer",
      nameHi: "NPK मिट्टी विश्लेषक",
      type: "Soil NPK Sensor",
      typeHi: "मिट्टी NPK सेंसर",
      location: "Field 1, South section",
      locationHi: "खेत 1, दक्षिण भाग",
      battery: 45,
      signal: 72,
      status: "warning",
      lastSync: "5 minutes ago",
      temperature: "N-45, P-28, K-35",
      data: "Nitrogen levels low",
      firmware: "v1.8.5",
      ipAddress: "192.168.1.103",
    },
    {
      id: "4",
      name: "Water Level Monitor",
      nameHi: "जल स्तर मॉनिटर",
      type: "Water Level Sensor",
      typeHi: "जल स्तर सेंसर",
      location: "Main Tank, Northeast",
      locationHi: "मुख्य टंकी, उत्तर-पूर्व",
      battery: 12,
      signal: 45,
      status: "warning",
      lastSync: "15 minutes ago",
      temperature: "2850L",
      data: "Tank 28% full - Low!",
      firmware: "v2.0.0",
      ipAddress: "192.168.1.104",
    },
    {
      id: "5",
      name: "Humidity & Temperature Probe",
      nameHi: "आर्द्रता और तापमान जांच",
      type: "Environment Sensor",
      typeHi: "पर्यावरण सेंसर",
      location: "Field 2, Greenhouse A",
      locationHi: "खेत 2, ग्रीनहाउस A",
      battery: 88,
      signal: 92,
      status: "active",
      lastSync: "3 minutes ago",
      temperature: "26°C",
      data: "75% humidity - Normal",
      firmware: "v2.5.2",
      ipAddress: "192.168.1.105",
    },
    {
      id: "6",
      name: "Smart Pump Controller",
      nameHi: "स्मार्ट पंप नियंत्रक",
      type: "Pump Controller",
      typeHi: "पंप नियंत्रक",
      location: "Irrigation Head, West",
      locationHi: "सिंचाई हेड, पश्चिम",
      battery: 0,
      signal: 98,
      status: "active",
      lastSync: "Connected - AC Power",
      temperature: "3.2A",
      data: "Main pump running",
      firmware: "v3.2.1",
      ipAddress: "192.168.1.106",
    },
  ];

  const getBatteryColor = (battery: number) => {
    if (battery >= 50) return "text-success";
    if (battery >= 20) return "text-warning";
    return "text-danger";
  };

  const getBatteryIcon = (battery: number) => {
    if (battery >= 50) return <Battery className="w-5 h-5" />;
    if (battery >= 20) return <BatteryLow className="w-5 h-5" />;
    if (battery === 0) return <BatteryCharging className="w-5 h-5" />;
    return <BatteryLow className="w-5 h-5" />;
  };

  const getSignalColor = (signal: number) => {
    if (signal >= 80) return "text-success";
    if (signal >= 50) return "text-warning";
    return "text-danger";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/20";
      case "warning":
        return "bg-warning/10 text-warning border-warning/20";
      case "offline":
        return "bg-danger/10 text-danger border-danger/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="w-4 h-4" />;
      case "warning":
        return <AlertCircle className="w-4 h-4" />;
      case "offline":
        return <WifiOff className="w-4 h-4" />;
      default:
        return <Wifi className="w-4 h-4" />;
    }
  };

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("IoT Devices", "IoT डिवाइस")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "Manage and monitor all connected farm sensors and devices",
            "सभी जुड़े हुए खेत सेंसर और डिवाइस को प्रबंधित और निगरानी करें"
          )}
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card-soft p-6">
          <p className="text-sm text-muted-foreground mb-2">
            {t("Total Devices", "कुल डिवाइस")}
          </p>
          <p className="text-4xl font-bold text-primary">{devices.length}</p>
          <p className="text-xs text-muted-foreground mt-2">
            {devices.filter((d) => d.status === "active").length}{" "}
            {t("active", "सक्रिय")}
          </p>
        </div>

        <div className="card-soft p-6">
          <p className="text-sm text-muted-foreground mb-2">
            {t("Online", "ऑनलाइन")}
          </p>
          <p className="text-4xl font-bold text-success">
            {devices.filter((d) => d.status !== "offline").length}/
            {devices.length}
          </p>
          <p className="text-xs text-success mt-2">
            {Math.round(
              (devices.filter((d) => d.status !== "offline").length /
                devices.length) *
                100
            )}
            % {t("connectivity", "कनेक्टिविटी")}
          </p>
        </div>

        <div className="card-soft p-6">
          <p className="text-sm text-muted-foreground mb-2">
            {t("Low Battery", "कम बैटरी")}
          </p>
          <p className="text-4xl font-bold text-warning">
            {devices.filter((d) => d.battery > 0 && d.battery < 30).length}
          </p>
          <p className="text-xs text-warning mt-2">
            {t("Devices need charge", "डिवाइसों को चार्ज की आवश्यकता")}
          </p>
        </div>

        <div className="card-soft p-6">
          <p className="text-sm text-muted-foreground mb-2">
            {t("Alerts", "सतर्कता")}
          </p>
          <p className="text-4xl font-bold text-danger">
            {devices.filter((d) => d.status === "warning" || d.status === "offline").length}
          </p>
          <p className="text-xs text-danger mt-2">
            {t("Require attention", "ध्यान देने की आवश्यकता")}
          </p>
        </div>
      </div>

      {/* Add Device Button */}
      <div className="mb-8">
        <button className="inline-flex items-center gap-2 btn-primary">
          <Plus className="w-5 h-5" />
          {t("Add New Device", "नया डिवाइस जोड़ें")}
        </button>
      </div>

      {/* Devices Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {devices.map((device) => (
          <div key={device.id} className="card-soft p-6 hover:shadow-medium transition-shadow">
            {/* Header with Status */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(device.status)}`}>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(device.status)}
                      {device.status === "active"
                        ? t("Active", "सक्रिय")
                        : device.status === "warning"
                        ? t("Warning", "सेचेतावनी")
                        : t("Offline", "ऑफलाइन")}
                    </div>
                  </div>
                </div>
                <p className="font-bold text-foreground">
                  {t(device.name, device.nameHi)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {t(device.type, device.typeHi)}
                </p>
              </div>
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 mb-4 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-muted-foreground">
                {t(device.location, device.locationHi)}
              </span>
            </div>

            {/* Battery & Signal */}
            <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-muted/20 rounded-lg">
              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  {t("Battery", "बैटरी")}
                </p>
                <div className="flex items-center gap-2">
                  <span className={`${getBatteryColor(device.battery)}`}>
                    {getBatteryIcon(device.battery)}
                  </span>
                  <span className="font-bold text-foreground">
                    {device.battery > 0 ? `${device.battery}%` : "AC Power"}
                  </span>
                </div>
                {device.battery > 0 && device.battery < 30 && (
                  <p className="text-xs text-danger mt-1">
                    {t("Low battery", "कम बैटरी")}
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs text-muted-foreground mb-2">
                  {t("Signal", "संकेत")}
                </p>
                <div className="flex items-center gap-2">
                  <span className={`${getSignalColor(device.signal)}`}>
                    <Wifi className="w-5 h-5" />
                  </span>
                  <span className="font-bold text-foreground">{device.signal}%</span>
                </div>
              </div>
            </div>

            {/* Device Data */}
            <div className="mb-4 p-4 bg-primary-50 rounded-lg border border-primary-200">
              <p className="text-xs text-muted-foreground mb-1">
                {t("Current Data", "वर्तमान डेटा")}
              </p>
              <p className="font-semibold text-foreground">{device.temperature}</p>
              <p className="text-sm text-muted-foreground mt-1">{device.data}</p>
            </div>

            {/* Network & Sync Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("Last Sync", "अंतिम सिंक")}
                </span>
                <span className="font-medium text-foreground flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {device.lastSync}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("IP Address", "IP पता")}
                </span>
                <span className="font-mono text-foreground text-xs">
                  {device.ipAddress}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {t("Firmware", "फर्मवेयर")}
                </span>
                <span className="text-foreground text-xs">{device.firmware}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 pt-4 border-t border-border flex gap-2">
              <button className="flex-1 px-3 py-2 text-sm rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                {t("Configure", "कॉन्फ़िगर करें")}
              </button>
              <button className="flex-1 px-3 py-2 text-sm rounded-lg border border-border hover:bg-muted transition-colors">
                {t("View Data", "डेटा देखें")}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Device Health Report */}
      <div className="card-soft p-8">
        <h3 className="text-xl font-bold text-foreground mb-6">
          {t("Device Health Report", "डिवाइस स्वास्थ्य रिपोर्ट")}
        </h3>

        <div className="space-y-3">
          {[
            { name: "Connectivity", nameHi: "कनेक्टिविटी", score: 92, color: "success" },
            { name: "Battery Health", nameHi: "बैटरी स्वास्थ्य", score: 68, color: "warning" },
            { name: "Signal Strength", nameHi: "संकेत शक्ति", score: 86, color: "success" },
            { name: "Data Accuracy", nameHi: "डेटा सटीकता", score: 94, color: "success" },
            { name: "Firmware Status", nameHi: "फर्मवेयर स्थिति", score: 88, color: "success" },
          ].map((metric, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-foreground">
                    {t(metric.name, metric.nameHi)}
                  </p>
                  <span
                    className={`text-sm font-bold ${
                      metric.color === "success"
                        ? "text-success"
                        : "text-warning"
                    }`}
                  >
                    {metric.score}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      metric.color === "success" ? "bg-success" : "bg-warning"
                    }`}
                    style={{ width: `${metric.score}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
