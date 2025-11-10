import { useState } from "react";
import Layout from "@/components/Layout";
import {
  Cloud,
  Bug,
  Droplet,
  AlertCircle,
  CheckCircle,
  Info,
  Trash2,
  Filter,
} from "lucide-react";

interface Notification {
  id: string;
  title: string;
  titleHi: string;
  message: string;
  messageHi: string;
  type: "info" | "warning" | "critical" | "success";
  icon: React.ReactNode;
  timestamp: string;
  read: boolean;
}

export default function Notifications() {
  const [isHindi, setIsHindi] = useState(false);
  const [filter, setFilter] = useState("all");
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Heavy Rain Alert",
      titleHi: "भारी वर्षा सतर्कता",
      message: "Heavy rainfall (40-60mm) expected in next 6-8 hours. Plan irrigation accordingly.",
      messageHi: "अगले 6-8 घंटे में भारी वर्षा (40-60 मिमी) की उम्मीद है।",
      type: "warning",
      icon: <Cloud className="w-5 h-5" />,
      timestamp: "2 minutes ago",
      read: false,
    },
    {
      id: "2",
      title: "Pest Risk High",
      titleHi: "कीट जोखिम अधिक",
      message: "Humidity levels are high. Aphid infestation risk detected on rice field.",
      messageHi: "आर्द्रता स्तर अधिक है। चावल के खेत में एफिड्स का जोखिम पता चला।",
      type: "critical",
      icon: <Bug className="w-5 h-5" />,
      timestamp: "45 minutes ago",
      read: false,
    },
    {
      id: "3",
      title: "Low Water Level",
      titleHi: "कम जल स्तर",
      message: "Water tank level is below 30%. Refill recommended.",
      messageHi: "पानी की टंकी का स्तर 30% से नीचे है।",
      type: "warning",
      icon: <Droplet className="w-5 h-5" />,
      timestamp: "2 hours ago",
      read: true,
    },
    {
      id: "4",
      title: "Fertilizer Applied",
      titleHi: "उर्वरक लागू किया गया",
      message: "Nitrogen fertilizer application scheduled for tomorrow 5:00 AM.",
      messageHi: "नाइट्रोजन उर्वरक कल सुबह 5:00 बजे लागू होगा।",
      type: "info",
      icon: <Info className="w-5 h-5" />,
      timestamp: "3 hours ago",
      read: true,
    },
    {
      id: "5",
      title: "Crop Health Improved",
      titleHi: "फसल स्वास्थ्य में सुधार",
      message: "Wheat crop health score improved from 85% to 90% after last treatment.",
      messageHi: "गेहूं की फसल का स्वास्थ्य पिछले उपचार के बाद 85% से 90% हो गया।",
      type: "success",
      icon: <CheckCircle className="w-5 h-5" />,
      timestamp: "5 hours ago",
      read: true,
    },
    {
      id: "6",
      title: "Soil pH Alert",
      titleHi: "मिट्टी का pH सतर्कता",
      message: "Soil pH is increasing. Lime application may be needed soon.",
      messageHi: "मिट्टी का pH बढ़ रहा है। जल्द ही चूना लागू किया जा सकता है।",
      type: "warning",
      icon: <AlertCircle className="w-5 h-5" />,
      timestamp: "6 hours ago",
      read: true,
    },
    {
      id: "7",
      title: "Market Price Update",
      titleHi: "बाजार मूल्य अपडेट",
      message: "Wheat prices increased by 3.5%. Best selling window is next 48 hours.",
      messageHi: "गेहूं की कीमतें 3.5% बढ़ी हैं।",
      type: "success",
      icon: <CheckCircle className="w-5 h-5" />,
      timestamp: "1 day ago",
      read: true,
    },
    {
      id: "8",
      title: "Irrigation Scheduled",
      titleHi: "सिंचाई निर्धारित",
      message: "Auto irrigation scheduled for tonight at 10:00 PM (3 hour duration).",
      messageHi: "आज रात 10:00 बजे स्वचालित सिंचाई निर्धारित है।",
      type: "info",
      icon: <Info className="w-5 h-5" />,
      timestamp: "1 day ago",
      read: true,
    },
  ]);

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === "unread") return !notif.read;
    if (filter === "critical") return notif.type === "critical";
    if (filter === "warning") return notif.type === "warning";
    return true;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case "critical":
        return "bg-danger/10 text-danger border-danger/20";
      case "warning":
        return "bg-warning/10 text-warning border-warning/20";
      case "success":
        return "bg-success/10 text-success border-success/20";
      case "info":
        return "bg-primary/10 text-primary border-primary/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("Notifications", "सूचनाएं")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "Stay updated with farm alerts and important reminders",
            "खेत की सतर्कता और महत्वपूर्ण अनुस्मारक के साथ अपडेट रहें"
          )}
        </p>
      </div>

      {/* Control Bar */}
      <div className="card-soft p-6 mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">
                {t("Filter by:", "द्वारा फ़िल्टर करें:")}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === "all"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  {t("All", "सभी")}
                </button>
                <button
                  onClick={() => setFilter("unread")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                    filter === "unread"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  {t("Unread", "न पढ़े")}
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-danger text-white text-xs flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setFilter("critical")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === "critical"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  {t("Critical", "गंभीर")}
                </button>
                <button
                  onClick={() => setFilter("warning")}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === "warning"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  {t("Warnings", "सेचेतावनियां")}
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={clearAll}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors"
          >
            {t("Mark all as read", "सभी को पढ़ी हुई के रूप में चिह्नित करें")}
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {filteredNotifications.length === 0 ? (
          <div className="card-soft p-12 text-center">
            <p className="text-muted-foreground">
              {t("No notifications", "कोई सूचना नहीं")}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`card-soft p-6 border-l-4 transition-all hover:shadow-soft ${
                notification.type === "critical"
                  ? "border-danger"
                  : notification.type === "warning"
                  ? "border-warning"
                  : notification.type === "success"
                  ? "border-success"
                  : "border-primary"
              } ${!notification.read ? "bg-primary/2" : ""}`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${getTypeColor(
                    notification.type
                  )}`}
                >
                  {notification.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <p className={`font-semibold ${!notification.read ? "text-primary" : "text-foreground"}`}>
                        {t(notification.title, notification.titleHi)}
                        {!notification.read && (
                          <span className="ml-2 w-2 h-2 rounded-full bg-primary inline-block"></span>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {notification.timestamp}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4">
                    {t(notification.message, notification.messageHi)}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        {t("Mark as read", "पढ़ी हुई के रूप में चिह्नित करें")}
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-xs font-semibold text-muted-foreground hover:text-danger transition-colors"
                    >
                      {t("Delete", "हटाएं")}
                    </button>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => deleteNotification(notification.id)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors flex-shrink-0"
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Notification Settings */}
      <div className="card-soft p-8 mt-12">
        <h3 className="text-xl font-bold text-foreground mb-6">
          {t("Notification Preferences", "सूचना वरीयताएं")}
        </h3>

        <div className="space-y-4">
          {[
            { name: "Weather Alerts", nameHi: "मौसम सतर्कता", enabled: true },
            { name: "Pest & Disease Warnings", nameHi: "कीट और रोग चेतावनियां", enabled: true },
            { name: "Irrigation Reminders", nameHi: "सिंचाई अनुस्मारक", enabled: true },
            { name: "Market Price Updates", nameHi: "बाजार मूल्य अपडेट", enabled: false },
            { name: "Sensor Alerts", nameHi: "सेंसर सतर्कता", enabled: true },
            { name: "Fertilizer Recommendations", nameHi: "उर्वरक सुझाव", enabled: true },
          ].map((pref, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-4 rounded-lg border border-border hover:shadow-soft transition-all"
            >
              <span className="font-medium text-foreground">
                {t(pref.name, pref.nameHi)}
              </span>
              <button
                className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors ${
                  pref.enabled ? "bg-success" : "bg-muted"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    pref.enabled ? "translate-x-9" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
