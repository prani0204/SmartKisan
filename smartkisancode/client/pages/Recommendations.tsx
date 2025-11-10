import { useState } from "react";
import Layout from "@/components/Layout";
import { Send, MessageCircle, Lightbulb, Calendar, AlertCircle, CheckCircle } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "ai";
  text: string;
  timestamp: string;
}

export default function Recommendations() {
  const [isHindi, setIsHindi] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      text: "नमस्ते! मैं आपके खेत के लिए व्यक्तिगत सुझाव देने के लिए यहाँ हूँ। आप क्या जानना चाहते हैं?",
      timestamp: "10:30 AM",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([
        ...messages,
        {
          id: String(messages.length + 1),
          type: "user",
          text: inputValue,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setInputValue("");
    }
  };

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("Smart Recommendations", "स्मार्ट सुझाव")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "AI-powered farming advice based on your crops, weather, and soil conditions",
            "आपकी फसलों, मौसम और मिट्टी की स्थिति के आधार पर एआई-संचालित खेती सलाह"
          )}
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Recommendations List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Recommendations */}
          <div className="card-soft p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground">
                {t("Active Recommendations", "सक्रिय सुझाव")}
              </h3>
              <span className="bg-warning/10 text-warning text-xs font-medium px-3 py-1 rounded-full">
                {t("5 Total", "कुल 5")}
              </span>
            </div>

            <div className="space-y-4">
              {/* Recommendation 1 */}
              <div className="p-4 rounded-xl border border-border hover:shadow-soft transition-all cursor-pointer group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Lightbulb className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-foreground">
                        {t("Fertilizer Application", "उर्वरक लागू करने का समय")}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                        <span className="w-2 h-2 bg-success rounded-full"></span>
                        {t("High Priority", "उच्च प्राथमिकता")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {t(
                        "Wheat needs nitrogen boost. Apply 50kg/acre after rain.",
                        "गेहूं को नाइट्रोजन की जरूरत है। बारिश के बाद 50 किग्रा/एकड़ लागू करें।"
                      )}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {t("Best time: Next 3 days", "सर्वोत्तम समय: अगले 3 दिन")}
                      </span>
                      <button className="text-primary hover:underline font-medium">
                        {t("View Details", "विवरण देखें")} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation 2 */}
              <div className="p-4 rounded-xl border border-border hover:shadow-soft transition-all cursor-pointer group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-warning-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <AlertCircle className="w-6 h-6 text-warning" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-foreground">
                        {t("Pest Management Alert", "कीट नियंत्रण सतर्कता")}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-warning/10 text-warning text-xs font-medium">
                        <span className="w-2 h-2 bg-warning rounded-full animate-pulse"></span>
                        {t("Urgent", "तत्काल")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {t(
                        "High humidity detected. Aphid risk increasing. Scout your rice field.",
                        "उच्च आर्द्रता देखी गई। एफिड्स का जोखिम बढ़ रहा है। अपने चावल के खेत की जांच करें।"
                      )}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {t("Action needed today", "आज कार्रवाई की आवश्यकता")}
                      </span>
                      <button className="text-warning hover:underline font-medium">
                        {t("Get Tips", "सुझाव प्राप्त करें")} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation 3 */}
              <div className="p-4 rounded-xl border border-border hover:shadow-soft transition-all cursor-pointer group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-success-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <CheckCircle className="w-6 h-6 text-success" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-foreground">
                        {t("Optimal Harvest Window", "फसल कटाई का सर्वोत्तम समय")}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-success/10 text-success text-xs font-medium">
                        {t("Suggestion", "सुझाव")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {t(
                        "Sugarcane is ready for harvest. Optimal brix level detected. Arrange cutting equipment.",
                        "���न्ना कटाई के लिए तैयार है। इष्टतम शर्करा स्तर पता चला। कटाई उपकरण व्यवस्थित करें।"
                      )}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {t("Window: 10-15 days", "विंडो: 10-15 दिन")}
                      </span>
                      <button className="text-success hover:underline font-medium">
                        {t("Learn More", "और जानें")} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation 4 */}
              <div className="p-4 rounded-xl border border-border hover:shadow-soft transition-all cursor-pointer group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Lightbulb className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-foreground">
                        {t("Irrigation Schedule Optimization", "सिंचाई शेड्यूल अनुकूलन")}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {t("Savings", "बचत")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {t(
                        "Predicted rainfall will save 2,000L water. Reduce Zone pump duration by 1 hour.",
                        "अनुमानित वर्षा 2,000L पानी बचाएगी। जोन पंप की अवधि 1 घंटे से कम करें।"
                      )}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Lightbulb className="w-3 h-3" />
                        {t("Cost savings: ₹500+", "लागत बचत: ₹500+")}
                      </span>
                      <button className="text-primary hover:underline font-medium">
                        {t("Apply Now", "अभी लागू करें")} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendation 5 */}
              <div className="p-4 rounded-xl border border-border hover:shadow-soft transition-all cursor-pointer group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-accent-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Lightbulb className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <p className="font-semibold text-foreground">
                        {t("Market Timing Advice", "बाजार समय सलाह")}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium">
                        {t("Financial", "वित्तीय")}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {t(
                        "Wheat prices are at 3-month high. Sell now for best returns. Estimated profit: ₹180,000.",
                        "गेहूं की कीमतें 3 महीने के उच्च स्तर पर हैं। सर्वोत्तम रिटर्न के लिए अभी बेचें।"
                      )}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {t("Window closes in 2 days", "विंडो 2 दिन में बंद होती है")}
                      </span>
                      <button className="text-accent hover:underline font-medium">
                        {t("Sell Now", "अभी बेचें")} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI Chat */}
        <div className="card-soft flex flex-col overflow-hidden">
          {/* Chat Header */}
          <div className="p-6 border-b border-border bg-primary/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl">
                🤖
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {t("Kisan AI Assistant", "किसान एआई सहायक")}
                </p>
                <p className="text-xs text-success">
                  {t("Online", "ऑनलाइन")}
                </p>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-96">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-xl ${
                    msg.type === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs mt-1 opacity-70">{msg.timestamp}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-6 border-t border-border">
            <div className="flex gap-2 mb-4">
              <button className="px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 text-sm text-foreground transition-colors">
                {t("Fertilizer", "उर्वरक")}
              </button>
              <button className="px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 text-sm text-foreground transition-colors">
                {t("Pests", "कीट")}
              </button>
              <button className="px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 text-sm text-foreground transition-colors">
                {t("Irrigation", "सिंचाई")}
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder={t("Type your question...", "अपना प्रश्न टाइप करें...")}
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={handleSendMessage}
                className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary-600 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
