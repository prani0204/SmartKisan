import { useState } from "react";
import Layout from "@/components/Layout";
import {
  Upload,
  Camera,
  AlertCircle,
  CheckCircle,
  Leaf,
  Zap,
  TrendingDown,
} from "lucide-react";

export default function CropHealth() {
  const [isHindi, setIsHindi] = useState(false);

  const t = (english: string, hindi: string) => (isHindi ? hindi : english);

  return (
    <Layout isHindi={isHindi} onLanguageToggle={() => setIsHindi(!isHindi)}>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
          {t("Crop Health Monitor", "फसल स्वास्थ्य निगरानी")}
        </h2>
        <p className="text-muted-foreground">
          {t(
            "Detect diseases and monitor crop health with AI-powered image analysis",
            "एआई-संचालित छवि विश्लेषण के साथ रोग का पता लगाएं और फसल स्वास्थ्य की निगरानी करें"
          )}
        </p>
      </div>

      {/* Upload Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <div className="card-soft p-8">
            <h3 className="text-xl font-bold text-foreground mb-6">
              {t("Upload Plant Image", "पौधे की छवि अपलोड करें")}
            </h3>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-border rounded-2xl p-12 text-center hover:border-primary transition-colors">
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-2">
                    {t("Drag and drop your image", "अपनी छवि क�� ड्रैग और ड्रॉप करें")}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("or click to browse", "या ब्राउज़ करने के लिए क्लिक करें")}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-4 text-center">
              {t(
                "Supported formats: JPG, PNG | Max size: 10MB",
                "समर्थित प्रारूप: JPG, PNG | अधिकतम आकार: 10MB"
              )}
            </p>

            <div className="mt-8 border-t border-border pt-8">
              <h4 className="font-semibold text-foreground mb-4">
                {t("Or use Camera", "या कैमरा का उपयोग करें")}
              </h4>
              <button className="w-full py-3 rounded-lg border border-border hover:bg-muted transition-colors flex items-center justify-center gap-2">
                <Camera className="w-5 h-5" />
                {t("Capture from Camera", "कैमरे से कैप्चर करें")}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="card-soft p-6">
          <h3 className="font-bold text-foreground mb-4">
            {t("Capture Tips", "कैप्चर टिप्स")}
          </h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>{t("Clear, well-lit images", "स्पष्ट, अच्छी रोशनी वाली छवियां")}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>{t("Focus on affected area", "प्रभावित क्षेत्र पर ध्यान दें")}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>{t("Avoid shadows and glare", "छाया और चमक से बचें")}</span>
            </li>
            <li className="flex gap-3">
              <span className="text-primary font-bold">✓</span>
              <span>{t("Multiple angles for accuracy", "सटीकता के लिए कई कोणों से")}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Recent Analysis */}
      <div className="card-soft p-8 mb-8">
        <h3 className="text-xl font-bold text-foreground mb-6">
          {t("Recent Analysis", "हाल की विश्लेषण")}
        </h3>

        <div className="space-y-4">
          {/* Analysis 1 - Healthy */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-soft transition-all">
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="w-full md:w-32 h-32 bg-gradient-to-br from-primary-100 to-success-100 flex items-center justify-center">
                <Leaf className="w-12 h-12 text-success" />
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">
                      {t("Wheat - Healthy", "गेहूं - स्वस्थ")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t("Analyzed 2 hours ago", "2 घंटे पहले विश्लेषण किया गया")}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    {t("Healthy", "स्वस्थ")}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t(
                    "Plant shows excellent growth with no visible signs of disease. Continue regular irrigation.",
                    "पौधा उत्कृष्ट वृद्धि दिखाता है और कोई दृश्य रोग नहीं है। नियमित सिंचाई जारी रखें।"
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Analysis 2 - Warning */}
          <div className="border border-border rounded-xl overflow-hidden hover:shadow-soft transition-all">
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="w-full md:w-32 h-32 bg-gradient-to-br from-warning-100 to-orange-100 flex items-center justify-center">
                <AlertCircle className="w-12 h-12 text-warning" />
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">
                      {t("Rice - Fungal Spot Risk", "चावल - फंगल धब्बा जोखिम")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t("Analyzed 5 hours ago", "5 घंटे पहले विश्लेषण किया गया")}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-warning/10 text-warning text-sm font-medium">
                    <AlertCircle className="w-4 h-4" />
                    {t("Needs Care", "देखभाल की आवश्यकता है")}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t(
                    "Early fungal infection detected. Apply fungicide spray and reduce humidity. Monitor closely.",
                    "शुरुआती फं��ल संक्रमण का पता चला। कवकनाशी स्प्रे लागू करें और आर्द्रता कम करें।"
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Analysis 3 - Critical */}
          <div className="border border-danger/20 rounded-xl overflow-hidden hover:shadow-soft transition-all bg-danger/5">
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="w-full md:w-32 h-32 bg-gradient-to-br from-danger-100 to-orange-100 flex items-center justify-center">
                <TrendingDown className="w-12 h-12 text-danger" />
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">
                      {t("Maize - Pest Infestation", "मक्का - कीट संक्रमण")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t("Analyzed 1 day ago", "1 दिन पहले विश्लेषण किया ग��ा")}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-danger/10 text-danger text-sm font-medium">
                    <Zap className="w-4 h-4" />
                    {t("Critical", "गंभीर")}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t(
                    "Significant stem borer infestation detected. Immediate pesticide treatment required. Contact expert.",
                    "महत्वपूर्ण तना बेधक संक्रमण का पता चला। तत्काल कीटनाशक उपचार की आवश्यकता है।"
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Health Score Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-soft p-6">
          <p className="text-sm text-muted-foreground mb-2">
            {t("Overall Farm Health", "समग्र खेत स्वास्थ्य")}
          </p>
          <p className="text-4xl font-bold text-primary mb-4">88%</p>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full w-11/12"></div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            {t("Good condition - 2 crops monitored", "अच्छी स्थिति - 2 फसलें निगरानी में")}
          </p>
        </div>

        <div className="card-soft p-6">
          <p className="text-sm text-muted-foreground mb-2">
            {t("Diseases Detected", "रोग पता चला")}
          </p>
          <p className="text-4xl font-bold text-warning mb-4">1</p>
          <p className="text-sm font-semibold text-warning mb-2">
            {t("Fungal infection on rice", "चावल पर फंगल संक्रमण")}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("Monitor daily, apply treatment", "दैनिक निगरानी करें, उपचार लागू करें")}
          </p>
        </div>

        <div className="card-soft p-6">
          <p className="text-sm text-muted-foreground mb-2">
            {t("Pest Alerts", "कीट सतर्कता")}
          </p>
          <p className="text-4xl font-bold text-danger mb-4">1</p>
          <p className="text-sm font-semibold text-danger mb-2">
            {t("Stem borers on maize", "मक्का पर स्टेम बोरर्स")}
          </p>
          <p className="text-xs text-muted-foreground">
            {t("Requires immediate action", "तत्काल कार्रवाई की आवश्यकता है")}
          </p>
        </div>
      </div>
    </Layout>
  );
}
